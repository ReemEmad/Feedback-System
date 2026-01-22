import { useState, useEffect } from 'react';
import { Activity, TrendingUp, AlertTriangle, Lightbulb, Target, Users, BarChart3 } from 'lucide-react';
import api from '../services/api';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import AgentStatus from '../components/AgentStatus';
import Layout from '../components/Layout';

interface AgentInsight {
  agent: string;
  insight: string;
  type: 'success' | 'warning' | 'info';
  timestamp: string;
}

export default function AgentDashboard() {
  const [insights, setInsights] = useState<AgentInsight[]>([]);
  const [loading, setLoading] = useState(true);
  const [recentActivity, setRecentActivity] = useState<any[]>([]);

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch recent activity
      const activityResponse = await api.get('/agents/activity?limit=10');
      setRecentActivity(activityResponse.data.activity);

      // Generate mock insights based on agent activity
      const mockInsights: AgentInsight[] = [
        {
          agent: 'Feedback Quality Coach',
          insight: 'Provided 23 quality suggestions in the last hour',
          type: 'success',
          timestamp: new Date().toISOString(),
        },
        {
          agent: 'Anomaly Detector',
          insight: 'Detected 2 potential issues requiring attention',
          type: 'warning',
          timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
        },
        {
          agent: 'Intelligent Scheduler',
          insight: 'Optimized 15 feedback request timings',
          type: 'info',
          timestamp: new Date(Date.now() - 10 * 60000).toISOString(),
        },
        {
          agent: 'Insight Synthesis',
          insight: 'Generated 8 new insights for managers',
          type: 'success',
          timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
        },
      ];
      setInsights(mockInsights);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
      setLoading(false);
    }
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <TrendingUp className="h-5 w-5 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      default:
        return <Lightbulb className="h-5 w-5 text-blue-500" />;
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">AI Agents Dashboard</h1>
          <p className="text-gray-600">
            Monitor and manage AI agents powering the feedback system
          </p>
        </div>

        <AgentStatus />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Recent Insights */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="h-5 w-5" />
              <h3 className="text-lg font-semibold">Recent Agent Insights</h3>
            </div>
            <div className="space-y-3">
              {insights.map((insight, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg"
                >
                  {getInsightIcon(insight.type)}
                  <div className="flex-1">
                    <p className="text-sm font-medium">{insight.agent}</p>
                    <p className="text-sm text-gray-600">{insight.insight}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(insight.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Activity */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="h-5 w-5" />
              <h3 className="text-lg font-semibold">Recent Activity</h3>
            </div>
            <div className="space-y-3">
              {recentActivity.slice(0, 5).map((activity, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="text-sm font-medium">{activity.agent}</p>
                    <p className="text-xs text-gray-600">
                      {activity.status === 'active' ? 'Active' : 'Inactive'}
                    </p>
                  </div>
                  <Badge variant={activity.status === 'active' ? 'default' : 'secondary'}>
                    {activity.lastActivity
                      ? new Date(activity.lastActivity).toLocaleTimeString()
                      : 'N/A'}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Agent Capabilities */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Agent Capabilities</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                name: 'Feedback Quality Coach',
                icon: Target,
                description: 'Real-time feedback quality suggestions',
                color: 'text-blue-500',
              },
              {
                name: 'Intelligent Scheduler',
                icon: Activity,
                description: 'Optimal timing for feedback requests',
                color: 'text-green-500',
              },
              {
                name: 'Insight Synthesis',
                icon: Lightbulb,
                description: 'Generate actionable insights from feedback',
                color: 'text-purple-500',
              },
              {
                name: 'Development Coach',
                icon: TrendingUp,
                description: 'Personalized development recommendations',
                color: 'text-orange-500',
              },
              {
                name: 'Anomaly Detector',
                icon: AlertTriangle,
                description: 'Detect concerning patterns early',
                color: 'text-red-500',
              },
              {
                name: 'Executive Summarizer',
                icon: BarChart3,
                description: 'Generate executive summaries',
                color: 'text-indigo-500',
              },
              {
                name: 'Action Recommender',
                icon: Target,
                description: 'Suggest follow-up actions',
                color: 'text-pink-500',
              },
              {
                name: 'Enhanced Peer Matcher',
                icon: Users,
                description: 'Optimize peer matching with diversity',
                color: 'text-teal-500',
              },
              {
                name: 'Conversational Enhancer',
                icon: Activity,
                description: 'Improve chatbot interactions',
                color: 'text-cyan-500',
              },
              {
                name: 'Predictive Analytics',
                icon: TrendingUp,
                description: 'Forecast trends and outcomes',
                color: 'text-yellow-500',
              },
              {
                name: 'Bias Detector',
                icon: AlertTriangle,
                description: 'Detect and mitigate biases',
                color: 'text-rose-500',
              },
            ].map((capability) => (
              <div
                key={capability.name}
                className="p-4 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <capability.icon className={`h-6 w-6 ${capability.color} mb-2`} />
                <h4 className="font-medium mb-1">{capability.name}</h4>
                <p className="text-sm text-gray-600">{capability.description}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Layout>
  );
}

