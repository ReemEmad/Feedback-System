import { useState, useEffect } from 'react';
import { Activity, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import api from '../services/api';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface AgentStatus {
  name: string;
  isActive: boolean;
  lastActivity: string;
  [key: string]: any;
}

interface AgentMetrics {
  totalAgents: number;
  activeAgents: number;
  totalInteractions: number;
  avgUptime: string;
}

export default function AgentStatus() {
  const [agents, setAgents] = useState<AgentStatus[]>([]);
  const [metrics, setMetrics] = useState<AgentMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAgentStatus();
    const interval = setInterval(fetchAgentStatus, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchAgentStatus = async () => {
    try {
      const response = await api.get('/agents/status');
      setAgents(response.data.agents);
      setMetrics(response.data.metrics);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch agent status:', error);
      setLoading(false);
    }
  };

  const getStatusColor = (isActive: boolean, lastActivity: string) => {
    if (!isActive) return 'bg-gray-500';
    
    const lastActivityDate = new Date(lastActivity);
    const minutesAgo = (Date.now() - lastActivityDate.getTime()) / (1000 * 60);
    
    if (minutesAgo < 5) return 'bg-green-500';
    if (minutesAgo < 30) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const formatLastActivity = (lastActivity: string) => {
    const date = new Date(lastActivity);
    const minutesAgo = Math.floor((Date.now() - date.getTime()) / (1000 * 60));
    
    if (minutesAgo < 1) return 'Just now';
    if (minutesAgo < 60) return `${minutesAgo}m ago`;
    const hoursAgo = Math.floor(minutesAgo / 60);
    if (hoursAgo < 24) return `${hoursAgo}h ago`;
    const daysAgo = Math.floor(hoursAgo / 24);
    return `${daysAgo}d ago`;
  };

  if (loading) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-center">
          <Loader2 className="animate-spin h-6 w-6" />
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {metrics && (
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Activity className="h-5 w-5" />
              AI Agents Status
            </h3>
            <Badge variant={metrics.activeAgents === metrics.totalAgents ? 'default' : 'secondary'}>
              {metrics.activeAgents}/{metrics.totalAgents} Active
            </Badge>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-600">Total Agents</p>
              <p className="text-2xl font-bold">{metrics.totalAgents}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Active Agents</p>
              <p className="text-2xl font-bold text-green-600">{metrics.activeAgents}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Interactions</p>
              <p className="text-2xl font-bold">{metrics.totalInteractions.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Uptime</p>
              <p className="text-2xl font-bold">{metrics.avgUptime}</p>
            </div>
          </div>
        </Card>
      )}

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Agent Details</h3>
        <div className="space-y-3">
          {agents.map((agent) => (
            <div
              key={agent.name}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-3 flex-1">
                <div className={`w-3 h-3 rounded-full ${getStatusColor(agent.isActive, agent.lastActivity)}`} />
                <div className="flex-1">
                  <p className="font-medium">{agent.name}</p>
                  <p className="text-sm text-gray-600">
                    {formatLastActivity(agent.lastActivity)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {agent.isActive ? (
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-gray-400" />
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

