import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Compass, ArrowLeft } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const NotFound = () => {
  return (
    <PageWrapper>
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 bg-gradient-to-br from-slate-50 via-primary-50/30 to-secondary-50/20 relative overflow-hidden">
        {/* Background Blobs */}
        <motion.div animate={{ scale: [1, 1.1, 1], rotate: [0, 15, 0] }} transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
          className="absolute top-24 right-24 w-72 h-72 bg-primary-200/30 rounded-full blur-3xl pointer-events-none" />
        <motion.div animate={{ scale: [1, 1.15, 1], rotate: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-24 left-24 w-80 h-80 bg-secondary-200/30 rounded-full blur-3xl pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-lg relative"
        >
          {/* 404 Giant Text */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          >
            <div className="text-[10rem] font-extrabold leading-none select-none"
              style={{
                fontFamily: 'Outfit, sans-serif',
                background: 'linear-gradient(135deg, #0ea5e9 0%, #8b5cf6 50%, #0ea5e9 100%)',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
              404
            </div>
          </motion.div>

          {/* Emoji */}
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className="text-5xl mb-6"
          >
            🗺️
          </motion.div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Destination Not Found
          </h1>
          <p className="text-slate-500 text-lg mb-10 leading-relaxed">
            Looks like this route is off the map. Let's get you back on track to your next adventure.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary !px-8 !py-3.5 shadow-xl shadow-primary-500/25"
              >
                <Home size={18} />
                Back to Home
              </motion.button>
            </Link>
            <Link to="/explore">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary !px-8 !py-3.5"
              >
                <Compass size={18} />
                Explore Travelers
              </motion.button>
            </Link>
          </div>

          {/* Fun Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12 bg-white rounded-3xl shadow-soft border border-slate-100 p-6 max-w-sm mx-auto"
          >
            <p className="text-slate-500 text-sm mb-3">While you're here — did you know?</p>
            <p className="text-slate-800 font-semibold text-sm leading-relaxed">
              🌏 There are 195 countries in the world. You've probably only visited a few — that's a LOT of adventures left!
            </p>
          </motion.div>
        </motion.div>
      </div>
    </PageWrapper>
  );
};

export default NotFound;
