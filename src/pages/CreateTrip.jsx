import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, CalendarDays, Wallet, Tag, Sparkles, CheckCircle } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const preferences = ['Adventure', 'Culture', 'Food & Dining', 'Photography', 'Nightlife', 'Backpacking', 'Luxury', 'Nature & Hiking'];

const CreateTrip = () => {
  const [selected, setSelected] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ destination: '', date: '', budget: '', notes: '' });

  const toggle = (pref) => {
    setSelected((prev) =>
      prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <PageWrapper>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-primary-50/30 to-secondary-50/30 py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
              <Sparkles size={14} />
              Create Your Trip
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Plan Your Adventure
            </h1>
            <p className="text-slate-500">Fill in the details and we'll find you the perfect travel buddy.</p>
          </motion.div>

          {/* Form Card */}
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="card shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Destination */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <span className="flex items-center gap-2"><MapPin size={15} className="text-primary-500" /> Destination</span>
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g., Bali, Indonesia"
                  value={form.destination}
                  onChange={(e) => setForm({ ...form, destination: e.target.value })}
                  className="input-field"
                />
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <span className="flex items-center gap-2"><CalendarDays size={15} className="text-secondary-500" /> Travel Date</span>
                </label>
                <input
                  required
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="input-field"
                />
              </div>

              {/* Budget */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <span className="flex items-center gap-2"><Wallet size={15} className="text-emerald-500" /> Budget Range</span>
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {['Low', 'Medium', 'High'].map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setForm({ ...form, budget: b })}
                      className={`py-3 rounded-2xl text-sm font-semibold border-2 transition-all ${
                        form.budget === b
                          ? 'border-primary-500 bg-primary-50 text-primary-700 shadow-md shadow-primary-100'
                          : 'border-slate-200 text-slate-600 hover:border-primary-300'
                      }`}
                    >
                      {b === 'Low' ? '💸 Budget' : b === 'Medium' ? '💰 Mid-range' : '💎 Luxury'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preferences */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <span className="flex items-center gap-2"><Tag size={15} className="text-amber-500" /> Travel Preferences</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {preferences.map((pref) => (
                    <button
                      key={pref}
                      type="button"
                      onClick={() => toggle(pref)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                        selected.includes(pref)
                          ? 'bg-primary-600 text-white border-primary-600 shadow-md shadow-primary-200'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-primary-300'
                      }`}
                    >
                      {pref}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Additional Notes</label>
                <textarea
                  rows={3}
                  placeholder="Tell potential buddies about yourself and what you're looking for..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="input-field resize-none"
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className={`w-full py-4 rounded-2xl font-bold text-lg transition-all shadow-xl ${
                  submitted
                    ? 'bg-emerald-500 text-white shadow-emerald-200'
                    : 'gradient-bg text-white shadow-primary-300'
                }`}
              >
                {submitted ? (
                  <span className="flex items-center justify-center gap-2">
                    <CheckCircle size={20} /> Trip Posted Successfully!
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Sparkles size={18} /> Post My Trip
                  </span>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default CreateTrip;
