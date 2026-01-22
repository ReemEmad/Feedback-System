import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Loader2 } from 'lucide-react';
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title as ChartTitle, Tooltip, Legend } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Button } from '../components/ui/button';

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ChartTitle, Tooltip, Legend);

export default function ManagerDashboard() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [teamAnalytics, setTeamAnalytics] = useState<any>(null);
  const [overallStats, setOverallStats] = useState<any>(null);
  const [completionRates, setCompletionRates] = useState<any>(null);
  const [needsAttention, setNeedsAttention] = useState<any[]>([]);

  useEffect(() => {
    if (user) {
      fetchManagerData();
    }
  }, [user]);

  const fetchManagerData = async () => {
    try {
      setLoading(true);

      const [teamRes, statsRes, completionRes, attentionRes] = await Promise.all([
        api.get(`/analytics/team/${user?.id}`),
        api.get('/analytics/overall'),
        api.get('/analytics/completion-rates'),
        api.get('/analytics/needs-attention'),
      ]);

      setTeamAnalytics(teamRes.data);
      setOverallStats(statsRes.data);
      setCompletionRates(completionRes.data);
      setNeedsAttention(attentionRes.data.filter((emp: any) => emp.manager_id === user?.id));
    } catch (error) {
      console.error('Error fetching manager data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const sentimentData = {
    labels: ['Positive', 'Neutral', 'Negative'],
    datasets: [
      {
        data: [
          teamAnalytics?.team_stats?.positive_count || 0,
          teamAnalytics?.team_stats?.neutral_count || 0,
          teamAnalytics?.team_stats?.negative_count || 0,
        ],
        backgroundColor: ['#10b981', '#fbbf24', '#ef4444'],
      },
    ],
  };

  const teamMemberData = {
    labels: teamAnalytics?.individual_stats?.map((s: any) => s.employee_name) || [],
    datasets: [
      {
        label: 'Average Rating',
        data: teamAnalytics?.individual_stats?.map((s: any) => s.avg_rating) || [],
        backgroundColor: '#0078d4',
      },
    ],
  };

  return (
    <div className="container max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Manager Dashboard 👨‍💼</h2>
        <p className="text-gray-600 mt-1">Team insights and analytics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-gray-600 mb-2">Team Members</p>
            <p className="text-3xl font-bold text-primary-600">
              {teamAnalytics?.team_members?.length || 0}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-gray-600 mb-2">Total Feedback</p>
            <p className="text-3xl font-bold text-green-600">
              {teamAnalytics?.team_stats?.total_feedback || 0}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-gray-600 mb-2">Avg Team Rating</p>
            <p className="text-3xl font-bold text-yellow-600">
              {teamAnalytics?.team_stats?.avg_rating?.toFixed(1) || 'N/A'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-gray-600 mb-2">Completion Rate</p>
            <p className="text-3xl font-bold text-purple-600">
              {completionRates?.completion_rate?.toFixed(0) || 0}%
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="team">Team Members</TabsTrigger>
          <TabsTrigger value="attention">Needs Attention</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Sentiment Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="max-w-sm mx-auto">
                  <Doughnut data={sentimentData} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Team Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <Bar
                  data={teamMemberData}
                  options={{
                    scales: {
                      y: {
                        beginAtZero: true,
                        max: 5,
                      },
                    },
                  }}
                />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Team Members Tab */}
        <TabsContent value="team">
          <Card>
            <CardHeader>
              <CardTitle>Team Members</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {teamAnalytics?.individual_stats?.map((member: any) => (
                  <div key={member.employee_id} className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-900">{member.employee_name}</p>
                      <p className="text-sm text-gray-600">
                        Feedback Count: {member.feedback_count} • 
                        Avg Rating: {member.avg_rating?.toFixed(1) || 'N/A'} • 
                        Sentiment: {member.avg_sentiment?.toFixed(2) || 'N/A'}
                      </p>
                    </div>
                    <Button variant="outline" size="sm">View Details</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Needs Attention Tab */}
        <TabsContent value="attention">
          <Card>
            <CardHeader>
              <CardTitle>Employees Needing Attention</CardTitle>
            </CardHeader>
            <CardContent>
              {needsAttention.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-gray-600">No employees need immediate attention. Great! 🎉</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {needsAttention.map((employee: any) => (
                    <div key={employee.id} className="border-l-4 border-red-500 pl-4 p-4 bg-red-50 rounded">
                      <p className="font-semibold text-gray-900">{employee.name}</p>
                      <p className="text-sm text-gray-600 mt-1">
                        {employee.department} • {employee.role}
                      </p>
                      <p className="text-sm text-red-700 mt-2">
                        Avg Rating: {employee.avg_rating?.toFixed(1)} • 
                        Negative Feedback: {employee.negative_count}
                      </p>
                      <Button size="sm" className="mt-3">
                        Schedule 1-on-1
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
