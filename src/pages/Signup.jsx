import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plane, Mail, Lock, Eye, EyeOff, User, ArrowRight, CheckCircle, Globe } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const perks = [
  { icon: '🌍', text: 'Access 50,000+ verified travel buddies' },
  { icon: '✈️', text: 'Smart destination matching algorithm' },
  { icon: '💬', text: 'Built-in real-time chat system' },
  { icon: '🛡️', text: 'Verified profiles for safe travel' },
];

const Signup = () => {
  const [showPass, setShowPass] = useState(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleNext = (e) => {
    e.preventDefault();
    setStep(2);
  };

  return (
    <PageWrapper>
      <div className="min-h-[calc(100vh-64px)] flex">
        {/* Left - Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 bg-white order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md"
          >
            {/* Mobile Logo */}
            <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
              <div className="p-2 gradient-bg rounded-xl shadow-lg">
                <Plane size={18} className="text-white" />
              </div>
              <span className="text-xl font-bold gradient-text" style={{ fontFamily: 'Outfit, sans-serif' }}>TravelBuddy</span>
            </div>

            {/* Progress */}
            <div className="flex items-center gap-2 mb-8">
              {[1, 2].map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                    step >= s ? 'gradient-bg text-white shadow-md shadow-primary-200' : 'bg-slate-100 text-slate-400'
                  }`}>
                    {step > s ? <CheckCircle size={16} /> : s}
                  </div>
                  {s < 2 && <div className={`h-px w-16 transition-all ${step > s ? 'bg-primary-500' : 'bg-slate-200'}`} />}
                </div>
              ))}
              <span className="ml-2 text-xs text-slate-400 font-medium">Step {step} of 2</span>
            </div>

            <div className="mb-8">
              <h1 className="text-3xl font-extrabold text-slate-900 mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>
                {step === 1 ? 'Create your account' : 'Almost there! 🎉'}
              </h1>
              <p className="text-slate-500">
                Already have an account?{' '}
                <Link to="/login" className="text-primary-600 font-semibold hover:underline">Sign in</Link>
              </p>
            </div>

            {step === 1 ? (
              <>
                {/* Social signup */}
                <div className="flex gap-3 mb-6">
                  {['Google', 'Facebook'].map((provider) => (
                    <button key={provider}
                      className="flex-1 flex items-center justify-center gap-2 py-3 border border-slate-200 rounded-2xl text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
                      {provider === 'Google' ? '🌐' : '📘'} {provider}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3 mb-6">
                  <div className="flex-1 h-px bg-slate-200" />
                  <span className="text-xs text-slate-400 font-medium">or with email</span>
                  <div className="flex-1 h-px bg-slate-200" />
                </div>

                <form onSubmit={handleNext} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name</label>
                    <div className="relative">
                      <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input required type="text" placeholder="Alex Rivers"
                        value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="input-field pl-10" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email address</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input required type="email" placeholder="you@example.com"
                        value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="input-field pl-10" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Password</label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input required type={showPass ? 'text' : 'password'} placeholder="Create a strong password"
                        value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                        className="input-field pl-10 pr-10" />
                      <button type="button" onClick={() => setShowPass(!showPass)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                        {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {/* Password strength bar */}
                    <div className="flex gap-1 mt-2">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className={`h-1 flex-1 rounded-full transition-all ${
                          form.password.length > i * 3 ? (i < 2 ? 'bg-rose-400' : i < 3 ? 'bg-amber-400' : 'bg-emerald-400') : 'bg-slate-200'
                        }`} />
                      ))}
                    </div>
                  </div>

                  <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    className="w-full btn-primary !py-3.5 !rounded-2xl text-base shadow-xl shadow-primary-500/25 mt-2">
                    Continue <ArrowRight size={17} />
                  </motion.button>
                </form>
              </>
            ) : (
              /* Step 2 - Travel preferences */
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Home City</label>
                    <div className="relative">
                      <Globe size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input type="text" placeholder="e.g., New York, USA" className="input-field pl-10" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">Travel Style</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['Adventure', 'Culture', 'Food & Dining', 'Nature', 'Photography', 'Budget Travel'].map((style) => (
                        <label key={style} className="flex items-center gap-2.5 p-3 border border-slate-200 rounded-2xl cursor-pointer hover:border-primary-300 hover:bg-primary-50 transition-all group has-[:checked]:border-primary-500 has-[:checked]:bg-primary-50">
                          <input type="checkbox" className="w-4 h-4 rounded accent-primary-600" />
                          <span className="text-sm font-medium text-slate-700">{style}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Bio (optional)</label>
                    <textarea rows={3} placeholder="Tell other travelers about yourself..."
                      className="input-field resize-none text-sm" />
                  </div>

                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    className="w-full btn-primary !py-3.5 !rounded-2xl text-base shadow-xl shadow-primary-500/25">
                    Create My Account 🚀
                  </motion.button>

                  <button onClick={() => setStep(1)} className="w-full text-sm text-slate-500 hover:text-slate-700 text-center mt-1">
                    ← Back
                  </button>
                </div>
              </motion.div>
            )}

            <p className="text-xs text-slate-400 text-center mt-6">
              By signing up, you agree to our{' '}
              <a href="#" className="underline hover:text-primary-600">Terms</a> and{' '}
              <a href="#" className="underline hover:text-primary-600">Privacy Policy</a>.
            </p>
          </motion.div>
        </div>

        {/* Right - Decorative */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-secondary-900 via-primary-900 to-slate-900 relative overflow-hidden items-center justify-center p-12 order-1 lg:order-2">
          <div className="absolute inset-0 opacity-15"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1920&auto=format&fit=crop')", backgroundSize: 'cover', backgroundPosition: 'center' }} />

          <motion.div animate={{ y: [0, -18, 0] }} transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
            className="absolute top-16 left-16 w-52 h-52 bg-secondary-500/20 rounded-full blur-3xl" />
          <motion.div animate={{ y: [0, 14, 0] }} transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut', delay: 1.5 }}
            className="absolute bottom-20 right-10 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl" />

          <div className="relative text-center max-w-md">
            <motion.div animate={{ rotate: [0, 5, -5, 0] }} transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              className="text-7xl mb-8">🌍</motion.div>
            <h2 className="text-4xl font-extrabold text-white mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Join 50,000+<br />Adventurers
            </h2>
            <p className="text-white/60 text-lg mb-10 leading-relaxed">
              Start your journey with a community that shares your passion for travel.
            </p>

            {/* Perks List */}
            <div className="space-y-3">
              {perks.map((perk, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 + 0.3 }}
                  className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-3 text-left">
                  <span className="text-xl">{perk.icon}</span>
                  <span className="text-white/80 text-sm font-medium">{perk.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Signup;
