import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe, ShieldCheck, Users, Star, ArrowRight, Sparkles, MapPin, TrendingUp } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import SearchBar from '../components/SearchBar';
import TravelCard from '../components/TravelCard';
import { travelers } from '../data/mockData';

const stats = [
  { label: 'Happy Travelers', value: '50K+', icon: <Users size={20} /> },
  { label: 'Destinations', value: '120+', icon: <Globe size={20} /> },
  { label: 'Avg. Rating', value: '4.9★', icon: <Star size={20} /> },
  { label: 'Safe Trips', value: '98%', icon: <ShieldCheck size={20} /> },
];

const features = [
  {
    icon: <Users size={22} className="text-primary-600" />,
    title: 'Smart Matching',
    desc: 'Our algorithm matches you with travelers who share your destination, dates, and travel style.',
    bg: 'bg-primary-50',
  },
  {
    icon: <ShieldCheck size={22} className="text-secondary-600" />,
    title: 'Verified Profiles',
    desc: 'Every profile is verified. Travel with confidence knowing your buddy is who they say they are.',
    bg: 'bg-secondary-50',
  },
  {
    icon: <Globe size={22} className="text-emerald-600" />,
    title: '120+ Destinations',
    desc: 'From Bali beaches to Alpine hikes — find buddies for any corner of the world.',
    bg: 'bg-emerald-50',
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

const Home = () => {
  const featured = travelers.slice(0, 3);

  return (
    <PageWrapper>
      {/* ─── Hero ─── */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-primary-900 to-secondary-900" />
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1920&auto=format&fit=crop')", backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-50/10" />

        {/* Floating blobs */}
        <motion.div animate={{ y: [0, -18, 0] }} transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
          className="absolute top-32 right-16 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl pointer-events-none" />
        <motion.div animate={{ y: [0, 14, 0] }} transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-24 left-10 w-60 h-60 bg-secondary-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            {/* Badge */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm text-white/90 font-medium mb-6">
              <Sparkles size={14} className="text-amber-400" />
              The #1 Solo Travel Community
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6"
              style={{ fontFamily: 'Outfit, sans-serif' }}>
              Find Your Perfect<br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-300 to-secondary-300">
                Travel Buddy
              </span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.5 }}
              className="text-lg text-white/70 mb-10 leading-relaxed max-w-xl">
              Solo travel is great — but it's even better with the right person. Connect with verified travelers heading to the same destination.
            </motion.p>

            {/* Search */}
            <SearchBar />

            {/* Micro stats */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-6 mt-8">
              {['50K+ travelers', '120+ destinations', 'Verified profiles'].map((tag) => (
                <div key={tag} className="flex items-center gap-2 text-white/60 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-400" />
                  {tag}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Stats Bar ─── */}
      <section className="py-10 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={itemVariants} className="flex flex-col items-center text-center gap-1">
                <div className="p-2 bg-primary-50 rounded-xl text-primary-600 mb-1">{stat.icon}</div>
                <span className="text-2xl font-extrabold text-slate-900">{stat.value}</span>
                <span className="text-sm text-slate-500">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Featured Travelers ─── */}
      <section className="py-20 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp size={16} className="text-primary-500" />
                <span className="text-sm font-semibold text-primary-600 uppercase tracking-wider">Trending Now</span>
              </div>
              <h2 className="text-4xl font-extrabold text-slate-900">Featured Travelers</h2>
              <p className="text-slate-500 mt-2">Connect with top-rated buddies ready to explore</p>
            </div>
            <Link to="/explore" className="flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all group">
              View all <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((traveler, i) => (
              <TravelCard key={traveler.id} traveler={traveler} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── Features ─── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-14">
            <span className="text-sm font-semibold text-secondary-600 uppercase tracking-wider">Why TravelBuddy</span>
            <h2 className="text-4xl font-extrabold text-slate-900 mt-2">Travel smarter, not alone</h2>
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f) => (
              <motion.div key={f.title} variants={itemVariants}
                className="card flex flex-col gap-4 hover:border-primary-100 group">
                <div className={`w-12 h-12 ${f.bg} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  {f.icon}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg mb-1">{f.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24 bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-700 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary-500/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <MapPin size={40} className="text-white/40 mx-auto mb-6" />
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Your next adventure<br />awaits a buddy.
            </h2>
            <p className="text-white/70 text-lg mb-8">
              Join 50,000+ travelers already connecting and exploring the world together.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/signup" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-700 font-bold rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
                Join Now — It's Free
                <ArrowRight size={18} />
              </Link>
              <Link to="/explore" className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-2xl border border-white/20 hover:bg-white/20 transition-all backdrop-blur-sm">
                Browse Travelers
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default Home;
