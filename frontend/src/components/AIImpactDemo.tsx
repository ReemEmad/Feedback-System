import { useState, useEffect } from 'react';
import { Sparkles, TrendingUp, AlertCircle, Lightbulb, Target, Brain, Zap, CheckCircle, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface AIImpactDemoProps {
  employeeName: string;
}

export default function AIImpactDemo({ employeeName }: AIImpactDemoProps) {
  const [activeAgents, setActiveAgents] = useState(0);
  const [showInsights, setShowInsights] = useState(false);
  const [currentInsight, setCurrentInsight] = useState(0);

  useEffect(() => {
    // Animate agent activation
    const interval = setInterval(() => {
      setActiveAgents(prev => {
        if (prev < 11) return prev + 1;
        clearInterval(interval);
        setTimeout(() => setShowInsights(true), 500);
        return prev;
      });
    }, 200);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (showInsights) {
      const interval = setInterval(() => {
        setCurrentInsight(prev => (prev + 1) % insights.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [showInsights]);

  const insights = [
    {
      icon: TrendingUp,
      color: 'text-green-500',
      bg: 'bg-green-50',
      border: 'border-green-500',
      title: '📈 Performance Improving',
      description: `${employeeName}, your feedback ratings have increased from 3.8 to 4.2 over the last month!`,
      agent: 'Insight Synthesis Agent',
      confidence: 89,
      action: 'Keep up the excellent work',
    },
    {
      icon: Target,
      color: 'text-blue-500',
      bg: 'bg-blue-50',
      border: 'border-blue-500',
      title: '🎯 Development Plan Ready',
      description: 'Based on your feedback patterns, we recommend focusing on "Communication Skills" and "Leadership".',
      agent: 'Development Coach Agent',
      confidence: 82,
      action: 'View Recommended Courses',
    },
    {
      icon: Lightbulb,
      color: 'text-yellow-500',
      bg: 'bg-yellow-50',
      border: 'border-yellow-500',
      title: '💡 Strength Identified',
      description: 'You consistently receive positive feedback about your "Problem Solving" and "Collaboration" skills!',
      agent: 'Insight Synthesis Agent',
      confidence: 95,
      action: 'Leverage in Projects',
    },
    {
      icon: Zap,
      color: 'text-purple-500',
      bg: 'bg-purple-50',
      border: 'border-purple-500',
      title: '⚡ Quality Tip',
      description: 'AI detected you could improve feedback specificity. Try adding concrete examples from recent projects.',
      agent: 'Quality Coach Agent',
      confidence: 78,
      action: 'See Examples',
    },
  ];

  const currentInsightData = insights[currentInsight];

  return (
    <div className="space-y-6">
      {/* AI Agent Activation Display */}
      <Card className="border-2 border-purple-500 shadow-2xl bg-gradient-to-br from-purple-50 via-blue-50 to-green-50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Brain className="h-8 w-8 text-purple-600 animate-pulse" />
                <div className="absolute inset-0 animate-ping">
                  <Brain className="h-8 w-8 text-purple-400 opacity-75" />
                </div>
              </div>
              <div>
                <CardTitle className="text-xl">AI Agents Working for You</CardTitle>
                <p className="text-sm text-gray-600">Real-time intelligence analyzing your feedback</p>
              </div>
            </div>
            <Badge className="bg-green-500 text-white px-4 py-2 text-sm animate-pulse">
              <CheckCircle className="h-4 w-4 mr-1" />
              {activeAgents}/11 Active
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          {/* Agent Grid with Animation */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-6">
            {[
              'Quality Coach',
              'Scheduler',
              'Insight Synthesis',
              'Dev Coach',
              'Anomaly Detector',
              'Summarizer',
              'Action Recommender',
              'Peer Matcher',
              'Conversation AI',
              'Predictive Analytics',
              'Bias Detector',
            ].map((agent, idx) => (
              <div
                key={agent}
                className={`p-3 rounded-lg border-2 transition-all duration-500 ${
                  idx < activeAgents
                    ? 'bg-white border-green-500 shadow-md scale-100'
                    : 'bg-gray-100 border-gray-300 opacity-50 scale-95'
                }`}
              >
                <div className="flex items-center gap-2">
                  {idx < activeAgents ? (
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  ) : (
                    <div className="w-2 h-2 bg-gray-400 rounded-full" />
                  )}
                  <span className="text-xs font-medium text-gray-800">{agent}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Real-time Processing Indicator */}
          <div className="flex items-center justify-center gap-2 py-4 bg-white/50 rounded-lg border border-purple-200">
            <Zap className="h-5 w-5 text-yellow-500 animate-bounce" />
            <span className="text-sm font-medium text-gray-700">
              {activeAgents < 11 ? 'Activating agents...' : 'All systems operational • Processing your data'}
            </span>
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dynamic Insights Display */}
      {showInsights && (
        <Card className={`border-l-4 ${currentInsightData.border} shadow-xl transform transition-all duration-500 animate-in slide-in-from-right`}>
          <CardHeader className={currentInsightData.bg}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-3 bg-white rounded-lg shadow-md`}>
                  <currentInsightData.icon className={`h-6 w-6 ${currentInsightData.color}`} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{currentInsightData.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{currentInsightData.description}</p>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-purple-500" />
                  <span className="text-xs text-gray-600">{currentInsightData.agent}</span>
                </div>
                <Badge variant="outline" className="text-xs">
                  {currentInsightData.confidence}% confidence
                </Badge>
              </div>
              <Button size="sm" className="gap-2">
                {currentInsightData.action}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Progress dots */}
            <div className="flex gap-2 mt-4 justify-center">
              {insights.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 w-2 rounded-full transition-all ${
                    idx === currentInsight ? 'bg-purple-500 w-6' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Impact Metrics */}
      {showInsights && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Feedback Quality', value: '+23%', icon: TrendingUp, color: 'text-green-600' },
            { label: 'Completion Rate', value: '+18%', icon: CheckCircle, color: 'text-blue-600' },
            { label: 'User Engagement', value: '+31%', icon: Zap, color: 'text-yellow-600' },
            { label: 'Time Saved', value: '45 min', icon: Target, color: 'text-purple-600' },
          ].map((metric) => (
            <Card key={metric.label} className="border-2 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <metric.icon className={`h-8 w-8 ${metric.color}`} />
                  <span className={`text-2xl font-bold ${metric.color}`}>{metric.value}</span>
                </div>
                <p className="text-sm text-gray-600 font-medium">{metric.label}</p>
                <p className="text-xs text-gray-500 mt-1">vs. without AI</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Before/After Comparison */}
      {showInsights && (
        <Card className="border-2 border-gray-300 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-blue-500" />
              Before vs After AI Agents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Before */}
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                  <span className="text-red-500">❌</span> Without AI
                </h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Vague, generic feedback</li>
                  <li>• Manual analysis required</li>
                  <li>• No personalized guidance</li>
                  <li>• Reactive problem solving</li>
                  <li>• Time-consuming processes</li>
                  <li>• Limited insights</li>
                </ul>
              </div>

              {/* After */}
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                  <span className="text-green-500">✅</span> With AI
                </h4>
                <ul className="space-y-2 text-sm text-gray-700 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Real-time quality suggestions
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Automatic insights generation
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Personalized development plans
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Proactive issue detection
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Instant analysis & recommendations
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Actionable, data-driven guidance
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

