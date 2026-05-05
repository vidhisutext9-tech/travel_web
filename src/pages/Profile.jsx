import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star, Edit3, Camera, Share2, Globe, CheckCircle } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { myTrips } from '../data/mockData';

const reviews = [
  { name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=48&h=48&auto=format&fit=crop', rating: 5, text: 'Amazing travel buddy! Super organized and fun.', date: 'March 2024' },
  { name: 'Marcus Thorne', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=48&h=48&auto=format&fit=crop', rating: 5, text: 'Great company. Would definitely travel together again!', date: 'Jan 2024' },
];

const Profile = () => {
  return (
    <PageWrapper>
      {/* Cover */}
      <div className="h-48 bg-gradient-to-r from-primary-600 via-secondary-600 to-primary-700 relative">
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1920&auto=format&fit=crop')", backgroundSize: 'cover' }} />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="relative -mt-16 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5">
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 200 }}>
              <img
                src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=120&h=120&auto=format&fit=crop"
                alt="Profile"
                className="w-28 h-28 rounded-3xl object-cover border-4 border-white shadow-xl"
              />
            </motion.div>
            <div className="flex-1 pb-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-extrabold text-slate-900" style={{ fontFamily: 'Outfit, sans-serif' }}>Alex Rivers</h1>
                    <CheckCircle size={18} className="text-primary-500 fill-primary-100" />
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 text-sm mt-1">
                    <MapPin size={13} /> <span>San Francisco, CA</span>
                    <span className="mx-1 text-slate-300">·</span>
                    <Star size={13} className="fill-amber-400 text-amber-400" />
                    <span className="font-semibold text-slate-700">4.8</span>
                    <span>(12 reviews)</span>
                  </div>
                </div>
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                  className="btn-secondary !py-2 !px-4 !text-sm sm:ml-auto">
                  <Edit3 size={14} /> Edit Profile
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-16">
          {/* Left column */}
          <div className="space-y-6">
            {/* Bio */}
            <div className="card">
              <h2 className="font-bold text-slate-900 mb-3">About Me</h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                Adventure seeker and photographer. I love discovering hidden gems, street food and meeting new people. Always looking for authentic travel experiences over tourist traps.
              </p>
              <div className="flex gap-3 mt-4">
                {[Camera, Share2, Globe].map((Icon, i) => (
                  <a key={i} href="#" className="p-2 bg-slate-100 rounded-xl hover:bg-primary-50 hover:text-primary-600 transition-colors text-slate-600">
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="card">
              <h2 className="font-bold text-slate-900 mb-4">Stats</h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Trips', value: '8' },
                  { label: 'Buddies', value: '14' },
                  { label: 'Countries', value: '12' },
                  { label: 'Reviews', value: '12' },
                ].map((s) => (
                  <div key={s.label} className="bg-slate-50 rounded-2xl p-3 text-center">
                    <div className="text-xl font-extrabold text-primary-600">{s.value}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="card">
              <h2 className="font-bold text-slate-900 mb-3">Travel Interests</h2>
              <div className="flex flex-wrap gap-2">
                {['Adventure', 'Photography', 'Hiking', 'Food', 'Culture'].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-semibold">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Trips Posted */}
            <div className="card">
              <h2 className="font-bold text-slate-900 mb-4">Trips Posted</h2>
              <div className="space-y-3">
                {myTrips.map((trip) => (
                  <div key={trip.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl hover:bg-primary-50 transition-colors group">
                    <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-md">
                      <MapPin size={16} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900 text-sm">{trip.destination}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{trip.date} · {trip.budget} budget · {trip.buddiesFound} buddy matched</p>
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${trip.status === 'Upcoming' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                      {trip.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="card">
              <h2 className="font-bold text-slate-900 mb-4">Reviews</h2>
              <div className="space-y-4">
                {reviews.map((review, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    className="flex gap-4 p-4 bg-slate-50 rounded-2xl">
                    <img src={review.avatar} alt={review.name} className="w-10 h-10 rounded-xl object-cover shrink-0" />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-slate-900 text-sm">{review.name}</span>
                        <div className="flex">
                          {Array.from({ length: review.rating }).map((_, j) => (
                            <Star key={j} size={11} className="fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                        <span className="text-xs text-slate-400 ml-auto">{review.date}</span>
                      </div>
                      <p className="text-sm text-slate-600">{review.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Profile;
