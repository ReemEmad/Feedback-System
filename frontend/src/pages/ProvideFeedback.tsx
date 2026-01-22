import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Label } from '../components/ui/label';
import { Alert, AlertDescription } from '../components/ui/alert';

export default function ProvideFeedback() {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const requestId = searchParams.get('requestId');

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [request, setRequest] = useState<any>(null);
  const [questions, setQuestions] = useState<any[]>([]);
  const [guidelines, setGuidelines] = useState<string[]>([]);
  const [formData, setFormData] = useState<any>({});
  const [errors, setErrors] = useState<string[]>([]);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (requestId && user) {
      fetchQuestionsAndRequest();
    } else {
      setLoading(false);
    }
  }, [requestId, user]);

  const fetchQuestionsAndRequest = async () => {
    try {
      const res = await api.get(`/feedback/requests/${requestId}/questions?providerId=${user?.id}`);
      setQuestions(res.data.questions);
      setRequest(res.data.request);
      setGuidelines(res.data.guidelines || []);
      
      const initialData: any = { is_anonymous: false };
      res.data.questions.forEach((q: any) => {
        if (q.type === 'rating') {
          initialData[q.id] = '3';
        } else {
          initialData[q.id] = '';
        }
      });
      setFormData(initialData);
    } catch (error) {
      console.error('Error fetching questions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);
    setSubmitting(true);

    try {
      const pendingReqs = await api.get(`/feedback/requests/pending?employeeId=${user?.id}`);
      const currentRequest = pendingReqs.data.find((r: any) => r.id === parseInt(requestId!));
      
      if (!currentRequest) {
        setErrors(['Request not found']);
        setSubmitting(false);
        return;
      }

      const submitData: any = {
        request_id: parseInt(requestId!),
        requester_id: currentRequest.requester_id,
        provider_id: user?.id,
        ...formData,
      };

      // Convert rating strings to numbers
      Object.keys(submitData).forEach(key => {
        const question = questions.find(q => q.id === key);
        if (question?.type === 'rating') {
          submitData[key] = parseInt(submitData[key]);
        }
      });

      const response = await api.post('/feedback/responses', submitData);

      if (response.data.validation && !response.data.validation.isValid) {
        setErrors(response.data.validation.issues);
        setSubmitting(false);
        return;
      }

      setSuccess(true);
      setTimeout(() => {
        navigate('/employee');
      }, 2000);
    } catch (error: any) {
      if (error.response?.data?.issues && Array.isArray(error.response.data.issues)) {
        setErrors(error.response.data.issues);
      } else {
        setErrors([error.response?.data?.error || 'Failed to submit feedback']);
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!request) {
    return (
      <div className="container max-w-4xl mx-auto px-4 py-8">
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-600">Request not found or already completed.</p>
            <Button onClick={() => navigate('/employee')} className="mt-4">
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (success) {
    return (
      <div className="container max-w-4xl mx-auto px-4 py-8">
        <Card>
          <CardContent className="pt-12 pb-12 text-center">
            <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Feedback Submitted Successfully!</h2>
            <p className="text-gray-600">Thank you for your valuable input.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Provide Feedback for {request.requester_name}</CardTitle>
          <CardDescription>{request.requester_department} • {request.requester_role}</CardDescription>
        </CardHeader>
        <CardContent>
          {guidelines.length > 0 && (
            <Alert className="mb-6">
              <AlertDescription>
                <p className="font-semibold mb-2">Guidelines:</p>
                <ul className="list-disc pl-5 space-y-1">
                  {guidelines.map((guideline, idx) => (
                    <li key={idx}>{guideline}</li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {questions.map((question) => (
              <div key={question.id} className="space-y-3">
                <Label className="text-base font-semibold">
                  {question.title}
                  {question.required && <span className="text-red-500 ml-1">*</span>}
                </Label>
                {question.description && (
                  <p className="text-sm text-gray-600">{question.description}</p>
                )}
                
                {question.type === 'rating' ? (
                  <RadioGroup
                    value={formData[question.id] || '3'}
                    onValueChange={(value) => 
                      setFormData({ ...formData, [question.id]: value })
                    }
                  >
                    {question.scale?.labels?.length > 0 ? (
                      <div className="space-y-2">
                        {question.scale.labels.map((label: string, idx: number) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <RadioGroupItem value={(idx + 1).toString()} id={`${question.id}-${idx}`} />
                            <Label htmlFor={`${question.id}-${idx}`} className="font-normal cursor-pointer">
                              {idx + 1} - {label}
                            </Label>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex space-x-4">
                        {Array.from({ length: question.scale?.max || 5 }, (_, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <RadioGroupItem value={(idx + 1).toString()} id={`${question.id}-${idx}`} />
                            <Label htmlFor={`${question.id}-${idx}`} className="font-normal cursor-pointer">
                              {idx + 1}
                            </Label>
                          </div>
                        ))}
                      </div>
                    )}
                  </RadioGroup>
                ) : (
                  <Textarea
                    value={formData[question.id] || ''}
                    onChange={(e) => 
                      setFormData({ ...formData, [question.id]: e.target.value })
                    }
                    rows={4}
                    required={question.required}
                    placeholder={question.placeholder}
                  />
                )}
              </div>
            ))}

            {errors.length > 0 && (
              <Alert variant="destructive">
                <AlertDescription>
                  <strong className="block mb-2">Please fix the following issues:</strong>
                  <ul className="list-disc pl-5 space-y-1">
                    {errors.map((error, index) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                </AlertDescription>
              </Alert>
            )}

            <div className="flex gap-3">
              <Button
                type="submit"
                disabled={submitting}
                size="lg"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Submit Feedback'
                )}
              </Button>
              
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/employee')}
                disabled={submitting}
                size="lg"
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
