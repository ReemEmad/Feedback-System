import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { MessageSquare, ArrowRight, User } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Alert, AlertDescription } from '../components/ui/alert';

export default function Login() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      console.log('Attempting login with email:', email);
      const response = await api.post('/auth/login', { email });
      console.log('Login response:', response.data);
      
      login(response.data.employee, response.data.token);
      
      if (response.data.employee.is_manager) {
        navigate('/manager');
      } else {
        navigate('/employee');
      }
    } catch (err: any) {
      console.error('Login error:', err);
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = async (emailAddress: string) => {
    setEmail(emailAddress);
    setError('');
    setLoading(true);

    try {
      console.log('Quick login with email:', emailAddress);
      const response = await api.post('/auth/login', { email: emailAddress });
      console.log('Quick login response:', response.data);
      
      login(response.data.employee, response.data.token);
      
      if (response.data.employee.is_manager) {
        navigate('/manager');
      } else {
        navigate('/employee');
      }
    } catch (err: any) {
      console.error('Quick login error:', err);
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8 items-center">
        
        {/* Left Side - Branding */}
        <div className="hidden md:block space-y-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center">
              <MessageSquare className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Feedback System</h1>
              <p className="text-gray-600">AI-Powered Peer Feedback</p>
            </div>
          </div>
          
          <div className="space-y-4 mt-12">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-primary-600 font-semibold">1</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Conversational Feedback</h3>
                <p className="text-gray-600 text-sm">Chat with our AI assistant to provide thoughtful, structured feedback</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-primary-600 font-semibold">2</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Role-Based Questions</h3>
                <p className="text-gray-600 text-sm">Questions adapt to your relationship with your peers</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-primary-600 font-semibold">3</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Actionable Insights</h3>
                <p className="text-gray-600 text-sm">AI-powered sentiment analysis and growth recommendations</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <User className="text-white" size={32} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
              <p className="text-gray-600 mt-2">Sign in to continue to your dashboard</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john.doe@company.com"
                  required
                  disabled={loading}
                />
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full py-3 text-lg"
              >
                {loading ? (
                  <span>Signing in...</span>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="ml-2" size={20} />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">Quick Demo Login</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <Button
                  onClick={() => quickLogin('john.doe@company.com')}
                  disabled={loading}
                  variant="secondary"
                  size="sm"
                >
                  Employee Demo
                </Button>
                <Button
                  onClick={() => quickLogin('bob.johnson@company.com')}
                  disabled={loading}
                  variant="secondary"
                  size="sm"
                >
                  Manager Demo
                </Button>
              </div>
            </div>
          </div>

          <p className="text-center text-sm text-gray-600 mt-6">
            Demo mode - No password required
          </p>
        </div>
      </div>
    </div>
  );
}
