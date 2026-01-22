import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { format } from 'date-fns';
import { Loader2, MessageCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export default function MyFeedback() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState<any>(null);

  useEffect(() => {
    if (user) {
      fetchFeedback();
    }
  }, [user]);

  const fetchFeedback = async () => {
    try {
      const res = await api.get(`/analytics/employee/${user?.id}`);
      setAnalytics(res.data);
    } catch (error) {
      console.error('Error fetching feedback:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading feedback...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">My Feedback</h2>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-gray-600 mb-2">Total Feedback</p>
            <p className="text-3xl font-bold text-gray-900">
              {analytics?.aggregated_metrics?.total_feedback || 0}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-gray-600 mb-2">Avg Overall Rating</p>
            <p className="text-3xl font-bold text-gray-900">
              {analytics?.aggregated_metrics?.avg_overall_rating?.toFixed(1) || 'N/A'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-gray-600 mb-2">Avg Collaboration</p>
            <p className="text-3xl font-bold text-gray-900">
              {analytics?.aggregated_metrics?.avg_collaboration_rating?.toFixed(1) || 'N/A'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-gray-600 mb-2">Avg Communication</p>
            <p className="text-3xl font-bold text-gray-900">
              {analytics?.aggregated_metrics?.avg_communication_rating?.toFixed(1) || 'N/A'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Feedback List */}
      <Card>
        <CardHeader>
          <CardTitle>All Feedback Received</CardTitle>
        </CardHeader>
        <CardContent>
          {!analytics?.feedback_received || analytics.feedback_received.length === 0 ? (
            <div className="py-12 text-center">
              <MessageCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No feedback received yet</p>
            </div>
          ) : (
            <div className="space-y-6">
              {analytics.feedback_received.map((feedback: any) => (
                <div key={feedback.id} className="border-l-4 border-primary-500 pl-4 py-2">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-semibold text-gray-900">
                        {feedback.is_anonymous ? 'Anonymous Feedback' : `From: ${feedback.provider_name}`}
                      </p>
                      <p className="text-sm text-gray-500">
                        {format(new Date(feedback.submitted_at), 'MMMM dd, yyyy')}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Badge variant={
                        feedback.sentiment_label === 'positive' ? 'success' :
                        feedback.sentiment_label === 'negative' ? 'destructive' : 'warning'
                      }>
                        {feedback.sentiment_label}
                      </Badge>
                      <Badge variant="outline">Rating: {feedback.overall_rating}/5</Badge>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-semibold text-green-700">✅ Strengths:</p>
                      <p className="text-sm text-gray-700 mt-1">{feedback.strengths}</p>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-yellow-700">💡 Areas for Improvement:</p>
                      <p className="text-sm text-gray-700 mt-1">{feedback.areas_for_improvement}</p>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-gray-700">📝 Specific Examples:</p>
                      <p className="text-sm text-gray-700 mt-1">{feedback.specific_examples}</p>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-primary-700">🎯 Actionable Suggestions:</p>
                      <p className="text-sm text-gray-700 mt-1">{feedback.actionable_suggestions}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
