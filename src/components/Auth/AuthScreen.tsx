import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile
} from 'firebase/auth';
import { Microscope, Mail, Lock, User, ArrowRight, Loader2, Info } from 'lucide-react';
import { auth } from '../../lib/firebase';
import { cn } from '../../lib/utils';

type AuthMode = 'LOGIN' | 'REGISTER' | 'FORGOT';

export const AuthScreen: React.FC = () => {
  const [mode, setMode] = useState<AuthMode>('LOGIN');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      if (mode === 'LOGIN') {
        await signInWithEmailAndPassword(auth, email, password);
      } else if (mode === 'REGISTER') {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName: name });
      } else if (mode === 'FORGOT') {
        await sendPasswordResetEmail(auth, email);
        setMessage('Password reset email sent. Please check your inbox.');
        setMode('LOGIN');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface relative overflow-hidden dot-pattern px-4">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-primary-brand" />
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC6OltciF2LcD4IszTwjNd6T7I45ysGTpJBFpg7NRRbz4qVEvou_qvWcZtLtwMU-Lkb0YnW9nrYUwPLlMRfnLIADUcdQ6w-XIEE_qV99KBdZIv6L2rplJOwREe71hOrsQWHI6eDxWlWG5N7YQ7oIqTTc81_1ZWmHx2MjkO3zJkDh6gsX_U-wYa9Tobyx8xKRQrXQu5avmmucEqrKtE61ltzQh5kUZ7S8O8rvXjnTcoQ0fbHrIabwZsmaRAuSInEDbhpxeQJo9N2x52S')" }}
      />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-2xl p-8 relative z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="bg-primary-brand text-on-primary p-3 rounded-2xl shadow-xl mb-4">
            <Microscope size={32} />
          </div>
          <h1 className="text-[24px] font-display font-bold text-primary-brand tracking-tight">NeuralLab AI</h1>
          <p className="text-[13px] font-mono text-secondary uppercase tracking-widest mt-2">Laboratory Access Portal</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <AnimatePresence mode="wait">
            {mode === 'REGISTER' && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-2"
              >
                <label className="text-[11px] font-bold text-secondary uppercase tracking-widest pl-1">Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant" size={18} />
                  <input 
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Prof. Scholar"
                    className="w-full bg-surface-container-low border border-outline-variant rounded-xl pl-10 pr-4 py-3 outline-none focus:border-primary-brand focus:ring-4 focus:ring-primary-brand/5 transition-all font-sans text-sm"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-2">
            <label className="text-[11px] font-bold text-secondary uppercase tracking-widest pl-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant" size={18} />
              <input 
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="scholar@lab.edu"
                className="w-full bg-surface-container-low border border-outline-variant rounded-xl pl-10 pr-4 py-3 outline-none focus:border-primary-brand focus:ring-4 focus:ring-primary-brand/5 transition-all font-sans text-sm"
              />
            </div>
          </div>

          {mode !== 'FORGOT' && (
            <div className="space-y-2">
              <div className="flex justify-between items-center pl-1">
                <label className="text-[11px] font-bold text-secondary uppercase tracking-widest">Password</label>
                {mode === 'LOGIN' && (
                  <button 
                    type="button"
                    onClick={() => setMode('FORGOT')}
                    className="text-[11px] font-bold text-on-tertiary-container hover:underline uppercase tracking-tight"
                  >
                    Forgot?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant" size={18} />
                <input 
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-surface-container-low border border-outline-variant rounded-xl pl-10 pr-4 py-3 outline-none focus:border-primary-brand focus:ring-4 focus:ring-primary-brand/5 transition-all font-sans text-sm"
                />
              </div>
            </div>
          )}

          {error && (
            <div className="flex items-start gap-3 p-3.5 bg-error-container text-on-error-container rounded-xl text-[12px] font-medium leading-relaxed border border-error/20">
              <Info size={16} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {message && (
            <div className="flex items-start gap-3 p-3.5 bg-on-tertiary-container/10 text-on-tertiary-container rounded-xl text-[12px] font-medium leading-relaxed border border-on-tertiary-container/20">
              <Info size={16} className="shrink-0 mt-0.5" />
              <span>{message}</span>
            </div>
          )}

          <button 
            disabled={loading}
            className="w-full bg-primary-brand text-on-primary py-4 rounded-xl font-bold text-[13px] tracking-widest uppercase flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all shadow-xl shadow-primary-brand/20 disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <>
                {mode === 'LOGIN' ? 'Enter Laboratory' : mode === 'REGISTER' ? 'Create Account' : 'Send Reset Link'}
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-outline-variant text-center">
          <p className="text-[13px] text-secondary">
            {mode === 'LOGIN' ? "Don't have an account?" : "Already have an account?"}
            <button 
              onClick={() => setMode(mode === 'LOGIN' ? 'REGISTER' : 'LOGIN')}
              className="ml-2 font-bold text-primary-brand hover:underline"
            >
              {mode === 'LOGIN' ? 'Register here' : 'Sign in here'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
