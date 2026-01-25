import { useState, useEffect, useRef } from 'react';
import {
  MessageSquare,
  Send,
  X,
  ChevronDown,
  Lightbulb,
  CheckCircle,
  AlertCircle,
  Sparkles,
  ShieldAlert,
  AlertTriangle,
  Zap,
} from 'lucide-react';
import api from '../services/api';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';

interface Message {
  id: string;
  type: 'bot' | 'user';
  content: string;
  timestamp: Date;
  actions?: Action[];
  question?: Question;
}

interface Action {
  type: 'button';
  label: string;
  action: string;
}

interface Question {
  id: string;
  title: string;
  description: string;
  placeholder?: string;
  type?: 'text' | 'rating';
  scale?: { min: number; max: number; labels: string[] };
  required: boolean;
}

interface ChatWidgetProps {
  employeeId: number;
  employeeName: string;
  position?: 'bottom-right' | 'bottom-left';
  autoOpen?: boolean;
}

export default function ChatWidget({
  employeeId,
  employeeName: _,
  position = 'bottom-right',
  autoOpen = false,
}: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(autoOpen);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasRequests, setHasRequests] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<any[]>([]);
  const [dismissedSuggestions, setDismissedSuggestions] = useState<Set<number>>(new Set());
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [requesterRole, setRequesterRole] = useState<string>('General');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<number | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const resetChat = () => {
    setMessages([]);
    setInputValue('');
    setCurrentQuestion(null);
    setSessionId(null);
    setIsLoading(false);
    setHasRequests(false);
    setAiSuggestions([]);
    setDismissedSuggestions(new Set());
  };

  const handleClose = async () => {
    if (sessionId) {
      try {
        await api.post(`/chatbot/sessions/${sessionId}/cancel`);
      } catch (error) {
        console.error('Failed to cancel session:', error);
      }
    }
    
    resetChat();
    setIsOpen(false);
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      initializeChat();
    }
  }, [isOpen]);

  const initializeChat = async () => {
    setIsLoading(true);
    try {
      const response = await api.post('/chatbot/sessions/init', {
        employeeId,
      });

      const botMessage: Message = {
        id: `bot-${Date.now()}`,
        type: 'bot',
        content: response.data.message,
        timestamp: new Date(),
        actions: response.data.actions,
      };

      setMessages([botMessage]);
      setHasRequests(response.data.hasRequests);
      if (response.data.sessionId) {
        setSessionId(response.data.sessionId);
      }
      
      // Store requester role for AI suggestions
      if (response.data.request?.requesterRole) {
        setRequesterRole(response.data.request.requesterRole);
      }
    } catch (error) {
      console.error('Failed to initialize chat:', error);
      const errorMessage: Message = {
        id: `bot-${Date.now()}`,
        type: 'bot',
        content: 'Sorry, I encountered an error. Please try again later.',
        timestamp: new Date(),
      };
      setMessages([errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // AI Quality Coach - Analyze feedback as user types
  const analyzeWithAI = async (text: string, questionId: string) => {
    if (!text || text.length < 5) {
      setAiSuggestions([]);
      return;
    }

    setIsAnalyzing(true);
    try {
      const response = await api.post('/agents/quality-coach/analyze', {
        feedbackText: text,
        field: questionId,
        requesterRole: requesterRole,
      });

      setAiSuggestions(response.data.suggestions || []);
    } catch (error) {
      console.error('Failed to get AI suggestions:', error);
      setAiSuggestions([]);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Handle input change with AI analysis
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);

    // Debounce AI analysis
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    // Reset dismissed suggestions when user changes text significantly
    if (Math.abs(newValue.length - inputValue.length) > 5) {
      setDismissedSuggestions(new Set());
    }

    if (currentQuestion) {
      typingTimeoutRef.current = setTimeout(() => {
        analyzeWithAI(newValue, currentQuestion.id);
      }, 1000) as unknown as number; // Wait 1 second after user stops typing
    }
  };

  // Dismiss a suggestion
  const dismissSuggestion = (index: number) => {
    setDismissedSuggestions(prev => new Set([...prev, index]));
  };

  // Get icon for suggestion type
  const getSuggestionIcon = (type: string, severity: string) => {
    if (type === 'policy_violation') return <ShieldAlert className="h-4 w-4 text-red-600 flex-shrink-0" />;
    if (type === 'bias') return <Zap className="h-4 w-4 text-orange-600 flex-shrink-0" />;
    if (type === 'tone' && severity === 'high') return <AlertTriangle className="h-4 w-4 text-red-500 flex-shrink-0" />;
    if (severity === 'high' || severity === 'critical') return <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0" />;
    if (severity === 'medium') return <Lightbulb className="h-4 w-4 text-yellow-600 flex-shrink-0" />;
    return <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0" />;
  };

  // Get background color for suggestion
  const getSuggestionBg = (type: string, severity: string) => {
    if (type === 'policy_violation' || severity === 'critical') return 'bg-red-50 border-2 border-red-300';
    if (type === 'bias') return 'bg-orange-50 border border-orange-200';
    if (type === 'tone' && severity === 'high') return 'bg-red-50 border border-red-200';
    if (severity === 'high') return 'bg-red-50 border border-red-200';
    if (severity === 'medium') return 'bg-yellow-50 border border-yellow-200';
    return 'bg-blue-50 border border-blue-200';
  };

  // Get text color for suggestion
  const getSuggestionTextColor = (type: string, severity: string) => {
    if (type === 'policy_violation' || severity === 'critical') return 'text-red-900';
    if (type === 'bias') return 'text-orange-900';
    if (type === 'tone' && severity === 'high') return 'text-red-900';
    if (severity === 'high') return 'text-red-900';
    if (severity === 'medium') return 'text-yellow-900';
    return 'text-blue-900';
  };

  // Get title for suggestion type
  const getSuggestionTitle = (type: string) => {
    const titles: Record<string, string> = {
      'policy_violation': '⚠️ POLICY VIOLATION',
      'bias': '⚡ Bias Check',
      'tone': '🔥 Tone Alert',
      'specificity': '🎯 Be More Specific',
      'example': '📝 Add Examples',
      'constructive': '✨ Use Constructive Language',
      'balance': '⚖️ Balance Your Feedback',
      'actionable': '🚀 Make It Actionable',
    };
    return titles[type] || '💡 Suggestion';
  };

  const handleActionClick = async (action: string) => {
    if (!sessionId) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      type: 'user',
      content: action === 'start_feedback' ? "Yes, let's start!" : action.replace(/_/g, ' '),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);

    setIsLoading(true);
    try {
      const response = await api.post(`/chatbot/sessions/${sessionId}/message`, {
        action,
      });

      console.log('Chatbot response:', response.data);

      const botMessage: Message = {
        id: `bot-${Date.now()}`,
        type: 'bot',
        content: response.data.message || '',
        timestamp: new Date(),
        actions: response.data.actions,
        question: response.data.question,
      };

      console.log('Bot message:', botMessage);

      setMessages((prev) => [...prev, botMessage]);
      setCurrentQuestion(response.data.question || null);

      if (response.data.isComplete && response.data.actions?.length === 0) {
        setTimeout(() => {
          setIsMinimized(true);
        }, 3000);
      }
    } catch (error) {
      console.error('Failed to send action:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (value?: string) => {
    const messageValue = value || inputValue.trim();
    if (!messageValue || !sessionId || !currentQuestion) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      type: 'user',
      content: messageValue,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    
    const questionToSend = currentQuestion;
    setCurrentQuestion(null);

    setIsLoading(true);
    try {
      const response = await api.post(`/chatbot/sessions/${sessionId}/message`, {
        questionId: questionToSend.id,
        value: messageValue,
      });

      const botMessage: Message = {
        id: `bot-${Date.now()}`,
        type: 'bot',
        content: response.data.message,
        timestamp: new Date(),
        actions: response.data.actions,
        question: response.data.question,
      };

      setMessages((prev) => [...prev, botMessage]);
      setCurrentQuestion(response.data.question || null);
    } catch (error) {
      console.error('Failed to send message:', error);
      setCurrentQuestion(questionToSend);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRatingSelect = (value: string) => {
    handleSendMessage(value);
  };

  if (!isOpen) {
    return (
      <div className={`fixed z-50 ${position === 'bottom-right' ? 'bottom-6 right-6' : 'bottom-6 left-6'}`}>
        <Button
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 rounded-full shadow-lg hover:shadow-xl"
          size="icon"
        >
          <MessageSquare size={24} />
        </Button>
      </div>
    );
  }

  return (
    <div className={`fixed z-50 ${position === 'bottom-right' ? 'bottom-6 right-6' : 'bottom-6 left-6'} 
                    w-[400px] max-w-[calc(100vw-3rem)] 
                    ${isMinimized ? 'h-[60px]' : 'h-[600px]'} max-h-[calc(100vh-6rem)]
                    bg-white rounded-2xl shadow-2xl border border-gray-200 
                    flex flex-col overflow-hidden transition-all duration-300`}>
      
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white p-4 flex items-center justify-between cursor-pointer"
           onClick={() => setIsMinimized(!isMinimized)}>
        <div className="flex items-center space-x-3">
          <MessageSquare size={20} />
          <div>
            <p className="font-semibold">Feedback Assistant</p>
            <p className="text-xs opacity-80">
              {hasRequests ? 'Ready to help' : 'All caught up!'}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsMinimized(!isMinimized);
            }}
            className="p-1 hover:bg-white/20 rounded transition-colors"
          >
            <ChevronDown className={`transition-transform ${isMinimized ? 'rotate-180' : ''}`} size={20} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleClose();
            }}
            className="p-1 hover:bg-white/20 rounded transition-colors"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
            {messages.map((message) => (
              <div key={message.id} className={`mb-4 flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} transition-opacity duration-300 ease-in`}>
                <div className={`flex flex-col ${message.type === 'user' ? 'items-end' : 'items-start'} max-w-[85%]`}>
                  <div className={`rounded-2xl p-4 ${
                    message.type === 'user' 
                      ? 'bg-primary-500 text-white' 
                      : 'bg-white border border-gray-200 text-gray-900'
                  } shadow-sm`}>
                    <p className="whitespace-pre-wrap text-sm">{message.content}</p>

                    {/* Action buttons */}
                    {message.actions && message.actions.length > 0 && (
                      <div className="flex flex-col space-y-2 mt-3">
                        {message.actions.map((action, idx) => (
                          <Button
                            key={idx}
                            onClick={() => handleActionClick(action.action)}
                            disabled={isLoading}
                            size="sm"
                          >
                            {action.label}
                          </Button>
                        ))}
                      </div>
                    )}

                    {/* Rating question */}
                    {message.question && message.question.type === 'rating' && (
                      <div className="mt-3 space-y-2">
                        {message.question.scale?.labels?.length ? (
                          message.question.scale.labels.map((label, idx) => (
                            <Button
                              key={idx}
                              onClick={() => handleRatingSelect((idx + 1).toString())}
                              variant="outline"
                              className="w-full text-left justify-start"
                              size="sm"
                            >
                              {idx + 1} - {label}
                            </Button>
                          ))
                        ) : (
                          <div className="flex space-x-2">
                            {Array.from({ length: message.question.scale?.max || 5 }, (_, idx) => (
                              <Button
                                key={idx}
                                onClick={() => handleRatingSelect((idx + 1).toString())}
                                variant="outline"
                                className="flex-1"
                                size="sm"
                              >
                                {idx + 1}
                              </Button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start mb-4">
                <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          {currentQuestion && currentQuestion.type !== 'rating' && (
            <div className="p-4 bg-white border-t border-gray-200">
              {/* AI Quality Coach Suggestions */}
              {(aiSuggestions.filter((_, idx) => !dismissedSuggestions.has(idx)).length > 0 || isAnalyzing) && (
                <div className="mb-3 p-3 bg-gradient-to-r from-purple-50 to-blue-50 border-l-4 border-l-purple-500 rounded-lg space-y-2 max-h-80 overflow-y-auto">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-4 w-4 text-purple-600 animate-pulse" />
                    <span className="text-sm font-semibold text-purple-900">AI Quality Coach</span>
                    {isAnalyzing && (
                      <Badge variant="secondary" className="text-xs">Analyzing...</Badge>
                    )}
                  </div>
                  
                  {aiSuggestions
                    .filter((_, idx) => !dismissedSuggestions.has(idx))
                    .map((suggestion) => {
                      const actualIdx = aiSuggestions.findIndex((s, i) => 
                        !dismissedSuggestions.has(i) && 
                        aiSuggestions.filter((_, idx) => !dismissedSuggestions.has(idx)).indexOf(suggestion) === aiSuggestions.filter((_, idx) => !dismissedSuggestions.has(idx)).indexOf(s)
                      );
                      
                      return (
                        <div
                          key={actualIdx}
                          className={`p-2 rounded-md text-sm ${getSuggestionBg(suggestion.type, suggestion.severity)} relative`}
                        >
                          <div className="flex items-start gap-2">
                            {getSuggestionIcon(suggestion.type, suggestion.severity)}
                            <div className="flex-1 pr-6">
                              <p className={`font-medium ${getSuggestionTextColor(suggestion.type, suggestion.severity)}`}>
                                {getSuggestionTitle(suggestion.type)}
                              </p>
                              <p className="text-xs mt-1 text-gray-700">{suggestion.message}</p>
                            </div>
                            {suggestion.dismissible !== false && (
                              <button
                                onClick={() => dismissSuggestion(actualIdx)}
                                className="absolute top-2 right-2 p-0.5 hover:bg-gray-200 rounded transition-colors"
                                aria-label="Dismiss suggestion"
                              >
                                <X className="h-3 w-3 text-gray-500" />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  
                  {aiSuggestions.filter((_, idx) => !dismissedSuggestions.has(idx)).length === 0 && !isAnalyzing && inputValue.length >= 50 && (
                    <div className="flex items-center gap-2 text-sm text-green-700">
                      <CheckCircle className="h-4 w-4" />
                      <span>Great feedback! Keep going 👍</span>
                    </div>
                  )}
                </div>
              )}

              <Textarea
                value={inputValue}
                onChange={handleInputChange}
                placeholder={currentQuestion.placeholder || 'Type your response...'}
                rows={3}
                className="mb-2 resize-none"
              />
              
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs text-gray-500 flex items-center gap-1">
                  {inputValue.length > 0 && (
                    <>
                      <span>{inputValue.length} characters</span>
                      {inputValue.length >= 50 && (
                        <CheckCircle className="h-3 w-3 text-green-500" />
                      )}
                    </>
                  )}
                </div>
                <Button
                  onClick={() => handleSendMessage()}
                  disabled={(!inputValue.trim() && currentQuestion.required) || isLoading}
                  className="flex-shrink-0"
                >
                  <span>Send</span>
                  <Send className="ml-2" size={16} />
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
