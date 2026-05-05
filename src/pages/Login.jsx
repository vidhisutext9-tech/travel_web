import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plane, Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const Login = () => {
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });

  return (
    <PageWrapper>
      <div className="min-h-[calc(100vh-64px)] flex">
        {/* Left Panel - Decorative */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-900 via-primary-900 to-secondary-900 relative overflow-hidden items-center justify-center p-12">
          <div className="absolute inset-0 opacity-20"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503220317375-aaad61436b1b?q=80&w=1920&auto=format&fit=crop')", backgroundSize: 'cover', backgroundPosition: 'center' }} />

          <motion.div animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            className="absolute top-24 right-16 w-48 h-48 bg-primary-500/20 rounded-full blur-3xl" />
          <motion.div animate={{ y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            className="absolute bottom-24 left-12 w-56 h-56 bg-secondary-500/20 rounded-full blur-3xl" />

          <div className="relative text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 gradient-bg rounded-3xl shadow-2xl shadow-primary-500/40 mb-8">
              <Plane size={36} className="text-white" />
            </div>
            <h2 className="text-4xl font-extrabold text-white mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Welcome back,<br />Explorer! 🌍
            </h2>
            <p className="text-white/60 text-lg max-w-sm mx-auto leading-relaxed">
              Your next travel buddy is waiting. Log in and continue your adventure.
            </p>

            {/* Testimonial */}
            <div className="mt-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 text-left max-w-sm mx-auto">
              <p className="text-white/80 text-sm leading-relaxed italic">
                "Found my Iceland buddy through TravelBuddy. Best trip of my life — we're still close friends!"
              </p>
              <div className="flex items-center gap-3 mt-4">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=36&h=36&auto=format&fit=crop"
                  alt="Sarah" className="w-9 h-9 rounded-xl object-cover" />
                <div>
                  <p className="text-white font-semibold text-sm">Sarah Chen</p>
                  <p className="text-white/50 text-xs">Verified Traveler · ⭐ 5.0</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 bg-white">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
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

            <div className="mb-8">
              <h1 className="text-3xl font-extrabold text-slate-900 mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>Sign in</h1>
              <p className="text-slate-500">Don't have an account?{' '}
                <Link to="/signup" className="text-primary-600 font-semibold hover:underline">Sign up free</Link>
              </p>
            </div>

            {/* Social Login */}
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

            {/* Form */}
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email address</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-sm font-semibold text-slate-700">Password</label>
                  <a href="#" className="text-xs text-primary-600 font-medium hover:underline">Forgot password?</a>
                </div>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="input-field pl-10 pr-10"
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" id="remember" className="w-4 h-4 rounded accent-primary-600" />
                <label htmlFor="remember" className="text-sm text-slate-600">Remember me for 30 days</label>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full btn-primary !py-3.5 !rounded-2xl text-base shadow-xl shadow-primary-500/25 mt-2"
              >
                Sign in <ArrowRight size={17} />
              </motion.button>
            </form>

            <p className="text-xs text-slate-400 text-center mt-6 leading-relaxed">
              By signing in, you agree to our{' '}
              <a href="#" className="underline hover:text-primary-600">Terms of Service</a> and{' '}
              <a href="#" className="underline hover:text-primary-600">Privacy Policy</a>.
            </p>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Login;
