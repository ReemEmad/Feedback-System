import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { format } from 'date-fns';
import ChatWidget from '../components/ChatWidget';
import AIInsightsPanel from '../components/AIInsightsPanel';
import AIImpactDemo from '../components/AIImpactDemo';
import {
  MessageSquare,
  MessageCircle,
  Calendar,
  Trophy,
  Smile,
  Sparkles,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export default function EmployeeDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [pendingRequests, setPendingRequests] = useState<any[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [showChat, setShowChat] = useState(false);
  const [agentStatus, setAgentStatus] = useState<any>(null);

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      const [requestsRes, analyticsRes, agentStatusRes] = await Promise.all([
        api.get(`/feedback/requests/pending?employeeId=${user?.id}`),
        api.get(`/analytics/employee/${user?.id}`),
        api.get('/agents/status').catch(() => null),
      ]);

      setPendingRequests(requestsRes.data);
      setAnalytics(analyticsRes.data);
      if (agentStatusRes) {
        setAgentStatus(agentStatusRes.data);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user?.name}! 👋</h1>
          <p className="text-gray-600 mt-1">Here's your feedback overview</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending Requests</p>
                  <p className="text-3xl font-bold text-red-600 mt-2">{pendingRequests.length}</p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <Calendar className="text-red-600" size={24} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Feedback Received</p>
                  <p className="text-3xl font-bold text-primary-600 mt-2">
                    {analytics?.aggregated_metrics?.total_feedback || 0}
                  </p>
                </div>
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <MessageCircle className="text-primary-600" size={24} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Average Rating</p>
                  <p className="text-3xl font-bold text-green-600 mt-2">
                    {analytics?.aggregated_metrics?.avg_overall_rating?.toFixed(1) || 'N/A'}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Trophy className="text-green-600" size={24} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Sentiment</p>
                  <p className="text-4xl mt-2">
                    {analytics?.aggregated_metrics?.avg_sentiment > 0 ? '😊' : 
                     analytics?.aggregated_metrics?.avg_sentiment < 0 ? '😐' : '😌'}
                  </p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Smile className="text-yellow-600" size={24} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Agents Activity Indicator */}
        {agentStatus && (
          <Card className="mb-8 border-primary-200 bg-gradient-to-r from-primary-50 to-blue-50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                    <Sparkles className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      AI Agents Active
                    </p>
                    <p className="text-xs text-gray-600">
                      {agentStatus.metrics?.activeAgents || 0} agents running • {agentStatus.metrics?.totalInteractions?.toLocaleString() || 0} interactions today
                    </p>
                  </div>
                </div>
                <Badge variant="default" className="bg-green-500">
                  All Systems Operational
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Feedback Requests Card */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Feedback Requests</CardTitle>
              <Badge variant={pendingRequests.length > 0 ? 'destructive' : 'success'}>
                {pendingRequests.length} pending
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            {pendingRequests.length === 0 ? (
              <div className="text-center py-12">
                <MessageSquare className="text-gray-400 mx-auto mb-4" size={64} />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">All caught up!</h3>
                <p className="text-gray-600">No pending feedback requests. Great job! 🎉</p>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="text-primary-600" size={40} />
                </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Time for your bi-weekly feedback session! 📅
              </h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                You have {pendingRequests.length} pending feedback request{pendingRequests.length > 1 ? 's' : ''}. Our AI assistant will guide you through one peer at a time.
              </p>
                <Button
                  onClick={() => setShowChat(true)}
                  size="lg"
                  className="inline-flex items-center space-x-2"
                >
                  <MessageSquare size={20} />
                  <span>Start Feedback Chat</span>
                </Button>
              
              <div className="mt-8 bg-gray-50 rounded-lg p-6 max-w-md mx-auto">
                <p className="text-sm font-semibold text-gray-700 mb-3">Your next feedback session:</p>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                    <span className="font-medium">{pendingRequests[0].requester_name} ({pendingRequests[0].requester_role})</span>
                  </div>
                  {pendingRequests.length > 1 && (
                    <p className="text-xs text-gray-500 italic mt-3">
                      📌 Note: We'll reach out for your next feedback session in 2 weeks
                    </p>
                  )}
                </div>
              </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Feedback Received */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Feedback Received</CardTitle>
          </CardHeader>
          <CardContent>
            {!analytics?.feedback_received || analytics.feedback_received.length === 0 ? (
              <div className="text-center py-12">
                <MessageCircle className="text-gray-400 mx-auto mb-4" size={64} />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No feedback yet</h3>
                <p className="text-gray-600">You'll see feedback from your peers here</p>
              </div>
            ) : (
              <div className="space-y-4">
                {analytics.feedback_received.slice(0, 5).map((feedback: any) => (
                  <div key={feedback.id} className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-semibold text-gray-900">
                          {feedback.is_anonymous ? 'Anonymous' : feedback.provider_name}
                        </p>
                        <p className="text-sm text-gray-500">
                          {format(new Date(feedback.submitted_at), 'MMM dd, yyyy')}
                        </p>
                      </div>
                      <Badge variant={
                        feedback.sentiment_label === 'positive' ? 'success' :
                        feedback.sentiment_label === 'negative' ? 'destructive' : 'warning'
                      }>
                        {feedback.sentiment_label}
                      </Badge>
                    </div>

                    <div className="mb-3">
                      <p className="text-sm font-medium text-gray-700 mb-1">Strengths:</p>
                      <p className="text-sm text-gray-600">{feedback.strengths?.substring(0, 150)}...</p>
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>Rating: {'⭐'.repeat(feedback.overall_rating)}</span>
                    </div>
                  </div>
                ))}

                <Button
                  onClick={() => navigate('/feedback/my')}
                  variant="ghost"
                  className="w-full mt-4"
                >
                  View All Feedback
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* AI Impact Demo - Shows Real Value */}
        {user && (
          <div className="mt-8">
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <Sparkles className="h-8 w-8 text-purple-500 animate-pulse" />
                AI Agents Transforming Your Experience
              </h2>
              <p className="text-gray-600 mt-2 text-lg">
                Watch AI agents analyze your feedback in real-time and provide intelligent insights
              </p>
            </div>
            <AIImpactDemo employeeName={user.name} />
          </div>
        )}

        {/* AI-Powered Insights & Recommendations */}
        {user && (
          <div className="mt-12">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-purple-500" />
                Detailed AI Analysis
              </h2>
              <p className="text-gray-600 mt-1">
                Personalized recommendations and insights powered by our AI agents
              </p>
            </div>
            <AIInsightsPanel employeeId={user.id} type="employee" />
          </div>
        )}
      </div>

      {/* Chat Widget */}
      {user && showChat && (
        <ChatWidget
          employeeId={user.id}
          employeeName={user.name}
          position="bottom-right"
          autoOpen={true}
        />
      )}
    </div>
  );
}
