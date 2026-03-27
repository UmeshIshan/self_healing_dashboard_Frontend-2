import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { BugPlay, ArrowRight, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';

// Welcome page , first page users see when they open the app.

export function WelcomeBackPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) navigate('/dashboard/tests', { replace: true });
  }, [navigate]);

  return (
    <div className="min-h-screen w-full bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center justify-center p-3 bg-blue-600 rounded-xl shadow-lg mb-4"
          >
            <BugPlay className="w-8 h-8 text-white" />
          </motion.div>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-3xl font-bold text-slate-900 tracking-tight"
          >
            Welcome to Repath
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 mt-2"
          >
            Sign in to continue, or start a free trial to create an account.
          </motion.p>
        </div>

        <Card className="shadow-xl border-slate-200/60 backdrop-blur-sm">
          <div className="space-y-4">
            <Button
              type="button"
              className="w-full"
              size="lg"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={() => navigate('/login')}
            >
              Log in
            </Button>

            <Button
              type="button"
              className="w-full"
              size="lg"
              variant="secondary"
              rightIcon={<Rocket className="w-4 h-4" />}
              onClick={() => navigate('/signup')}
            >
              Create a new account
            </Button>
          </div>
        </Card>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center mt-6 text-sm text-slate-500"
        >
          You can create an account in seconds and then log in.
        </motion.p>
      </div>
    </div>
  );
}
