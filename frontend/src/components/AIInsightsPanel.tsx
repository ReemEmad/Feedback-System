import { useState, useEffect } from 'react';
import { Sparkles, TrendingUp, AlertCircle, Lightbulb, Target, ArrowRight } from 'lucide-react';
import api from '../services/api';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface AIInsightsPanelProps {
  employeeId: number;
  type?: 'employee' | 'manager';
}

export default function AIInsightsPanel({ employeeId, type = 'employee' }: AIInsightsPanelProps) {
  const [insights, setInsights] = useState<any[]>([]);
  const [developmentPlan, setDevelopmentPlan] = useState<any>(null);
  const [predictions, setPredictions] = useState<any[]>([]);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAIInsights();
  }, [employeeId]);

  const fetchAIInsights = async () => {
    try {
      setLoading(true);
      
      // Fetch multiple AI agent insights in parallel
      const [insightsRes, devPlanRes, predictionsRes, recommendationsRes] = await Promise.all([
        api.get(`/agents/insights/employee/${employeeId}`).catch(() => ({ data: { insights: [] } })),
        api.get(`/agents/development/plan/${employeeId}`).catch(() => ({ data: null })),
        api.get(`/agents/predictions/employee/${employeeId}`).catch(() => ({ data: { predictions: [] } })),
        api.get(`/agents/actions/recommendations?employeeId=${employeeId}`).catch(() => ({ data: { recommendations: [] } })),
      ]);

      setInsights(insightsRes.data.insights || []);
      setDevelopmentPlan(devPlanRes.data);
      setPredictions(predictionsRes.data.predictions || []);
      setRecommendations(recommendationsRes.data.recommendations || []);
    } catch (error) {
      console.error('Failed to fetch AI insights:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin h-8 w-8 border-4 border-primary-500 border-t-transparent rounded-full"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'trend':
        return <TrendingUp className="h-5 w-5 text-green-500" />;
      case 'strength':
        return <Sparkles className="h-5 w-5 text-yellow-500" />;
      case 'improvement':
        return <Target className="h-5 w-5 text-blue-500" />;
      case 'anomaly':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Lightbulb className="h-5 w-5 text-purple-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* AI-Generated Insights */}
      {insights.length > 0 && (
        <Card className="border-l-4 border-l-purple-500">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-purple-500" />
              <CardTitle className="text-lg">AI-Generated Insights</CardTitle>
              <Badge variant="secondary" className="ml-auto">
                Powered by Insight Synthesis Agent
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {insights.map((insight, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200"
                >
                  <div className="flex items-start gap-3">
                    {getInsightIcon(insight.type)}
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">{insight.title}</h4>
                      <p className="text-sm text-gray-700 mb-2">{insight.description}</p>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {Math.round(insight.confidence * 100)}% confidence
                        </Badge>
                        {insight.actionable && (
                          <Badge variant="default" className="text-xs bg-green-500">
                            Actionable
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Performance Predictions */}
      {predictions.length > 0 && (
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-500" />
              <CardTitle className="text-lg">Performance Forecast</CardTitle>
              <Badge variant="secondary" className="ml-auto">
                Powered by Predictive Analytics Agent
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {predictions.map((pred, idx) => (
                <div key={idx} className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">{pred.metric}</h4>
                    <Badge 
                      variant={pred.trend === 'increasing' ? 'default' : pred.trend === 'decreasing' ? 'destructive' : 'secondary'}
                      className="capitalize"
                    >
                      {pred.trend}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Current:</span>
                      <span className="font-bold ml-1">{pred.currentValue.toFixed(1)}</span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-gray-400" />
                    <div>
                      <span className="text-gray-600">Predicted:</span>
                      <span className="font-bold ml-1 text-blue-600">{pred.predictedValue.toFixed(1)}</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mt-2">{pred.timeframe}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Development Plan */}
      {developmentPlan && (
        <Card className="border-l-4 border-l-green-500">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-green-500" />
              <CardTitle className="text-lg">Personalized Development Plan</CardTitle>
              <Badge variant="secondary" className="ml-auto">
                Powered by Development Coach Agent
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            {/* Strengths */}
            {developmentPlan.currentStrengths?.length > 0 && (
              <div className="mb-4">
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-yellow-500" />
                  Your Strengths
                </h4>
                <div className="flex flex-wrap gap-2">
                  {developmentPlan.currentStrengths.map((strength: string, idx: number) => (
                    <Badge key={idx} variant="default" className="bg-green-500">
                      {strength}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Focus Areas */}
            {developmentPlan.focusAreas?.length > 0 && (
              <div className="mb-4">
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <Target className="h-4 w-4 text-blue-500" />
                  Areas to Focus On
                </h4>
                <div className="flex flex-wrap gap-2">
                  {developmentPlan.focusAreas.map((area: string, idx: number) => (
                    <Badge key={idx} variant="outline">
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Recommendations */}
            {developmentPlan.recommendations?.length > 0 && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Recommended Actions</h4>
                <div className="space-y-3">
                  {developmentPlan.recommendations.slice(0, 3).map((rec: any, idx: number) => (
                    <div key={idx} className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h5 className="font-medium text-gray-900 text-sm">{rec.title}</h5>
                          <p className="text-xs text-gray-600 mt-1">{rec.description}</p>
                          {rec.resource && (
                            <p className="text-xs text-blue-600 mt-1">📚 {rec.resource}</p>
                          )}
                        </div>
                        <Badge 
                          variant={rec.priority === 'high' ? 'destructive' : rec.priority === 'medium' ? 'default' : 'secondary'}
                          className="capitalize text-xs"
                        >
                          {rec.priority}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-xs text-gray-600">
                <span className="font-semibold">Timeline:</span> {developmentPlan.timeline}
              </p>
              <p className="text-xs text-gray-600 mt-1">
                💡 This plan is automatically generated based on your recent feedback patterns
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Action Recommendations */}
      {recommendations.length > 0 && (
        <Card className="border-l-4 border-l-orange-500">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-orange-500" />
              <CardTitle className="text-lg">Recommended Actions</CardTitle>
              <Badge variant="secondary" className="ml-auto">
                Powered by Action Recommender Agent
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recommendations.slice(0, 3).map((rec: any, idx: number) => (
                <div key={idx} className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-gray-900 text-sm">{rec.title}</h4>
                    <Badge 
                      variant={rec.priority === 'high' ? 'destructive' : 'default'}
                      className="text-xs capitalize"
                    >
                      {rec.priority}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-700 mb-2">{rec.description}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <span className="font-semibold">Impact:</span>
                    <span>{rec.estimatedImpact}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Empty State */}
      {insights.length === 0 && predictions.length === 0 && !developmentPlan && recommendations.length === 0 && (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-8">
              <Sparkles className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Insights Coming Soon</h3>
              <p className="text-sm text-gray-600">
                Complete more feedback cycles to receive personalized AI-generated insights
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

