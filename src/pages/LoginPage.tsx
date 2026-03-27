import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { BugPlay, Mail, Lock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { API_BASE_URL } from '../lib/config';
export function LoginPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [error, setError] = useState<string>('');

  // Save the login token in the browser so the user stays logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) navigate('/dashboard/tests', { replace: true });
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (!res.ok) {
        const body = await res.text().catch(() => '');
        throw new Error(body || `Login failed (${res.status})`);
      }

      const data = await res.json().catch(() => ({}));
      if (!data?.token) {
        throw new Error('Login failed: token not received');
      }

      localStorage.setItem('token', data.token);
      navigate('/dashboard/tests');
    } catch (err: any) {
      setError(err?.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="min-h-screen w-full bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <motion.div
            initial={{
              scale: 0.5,
              opacity: 0
            }}
            animate={{
              scale: 1,
              opacity: 1
            }}
            transition={{
              duration: 0.5
            }}
            className="inline-flex items-center justify-center p-3 bg-blue-600 rounded-xl shadow-lg mb-4">

            <BugPlay className="w-8 h-8 text-white" />

          </motion.div>
          <motion.h1
            initial={{
              y: 20,
              opacity: 0
            }}
            animate={{
              y: 0,
              opacity: 1
            }}
            transition={{
              delay: 0.1
            }}
            className="text-3xl font-bold text-slate-900 tracking-tight">

            Log in to Repath
          </motion.h1>
          <motion.p
            initial={{
              y: 20,
              opacity: 0
            }}
            animate={{
              y: 0,
              opacity: 1
            }}
            transition={{
              delay: 0.2
            }}
            className="text-slate-500 mt-2">

            Enter your credentials to access your testing dashboard
          </motion.p>
        </div>

        <Card className="shadow-xl border-slate-200/60 backdrop-blur-sm">
          <form onSubmit={handleLogin} className="space-y-5">
            <Input
              label="Email address"
              type="email"
              placeholder="name@company.com"
              icon={<Mail className="w-5 h-5" />}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required />


            <div>
              <Input
                label="Password"
                type="password"
                placeholder="••••••••"
                icon={<Lock className="w-5 h-5" />}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required />
            </div>

            {error && (
              <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg p-3">
                {error}
              </div>
            )}

            <Button
              type="submit"
              className="w-full"
              size="lg"
              isLoading={isLoading}
              rightIcon={!isLoading && <ArrowRight className="w-4 h-4" />}>

              Log In
            </Button>
          </form>
        </Card>

        <motion.p
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            delay: 0.4
          }}
          className="text-center mt-6 text-sm text-slate-500">

          Don't have an account?{' '}
          <Link to="/signup" className="font-medium text-blue-600 hover:text-blue-700">
            Sign In
          </Link>
        </motion.p>
      </div>
    </div>);

}