import React from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, Calendar, Wallet, UserPlus } from 'lucide-react';

const budgetColors = {
  Low: 'bg-emerald-100 text-emerald-700',
  Medium: 'bg-amber-100 text-amber-700',
  High: 'bg-purple-100 text-purple-700',
};

const TravelCard = ({ traveler, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="card group cursor-pointer overflow-hidden"
    >
      {/* Top gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-1 gradient-bg opacity-0 group-hover:opacity-100 transition-opacity rounded-t-3xl" />

      {/* Header */}
      <div className="flex items-start gap-4 mb-4">
        <div className="relative">
          <img
            src={traveler.image}
            alt={traveler.name}
            className="w-14 h-14 rounded-2xl object-cover shadow-md ring-2 ring-white group-hover:ring-primary-200 transition-all"
          />
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 border-2 border-white rounded-full" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-slate-900 text-base truncate">{traveler.name}</h3>
          <div className="flex items-center gap-1 mt-0.5">
            <Star size={13} className="fill-amber-400 text-amber-400" />
            <span className="text-sm font-semibold text-slate-700">{traveler.rating}</span>
            <span className="text-xs text-slate-400">({traveler.reviews} reviews)</span>
          </div>
        </div>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${budgetColors[traveler.budget]}`}>
          {traveler.budget}
        </span>
      </div>

      {/* Destination & Date */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <div className="p-1.5 bg-primary-50 rounded-lg">
            <MapPin size={13} className="text-primary-600" />
          </div>
          <span className="font-medium truncate">{traveler.destination}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <div className="p-1.5 bg-secondary-50 rounded-lg">
            <Calendar size={13} className="text-secondary-600" />
          </div>
          <span>{traveler.date}</span>
        </div>
      </div>

      {/* Bio */}
      <p className="text-sm text-slate-500 line-clamp-2 mb-5 leading-relaxed">{traveler.bio}</p>

      {/* CTA */}
      <motion.button
        whileTap={{ scale: 0.97 }}
        className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl bg-primary-50 text-primary-600 font-semibold text-sm border border-primary-100 hover:bg-primary-600 hover:text-white hover:border-transparent transition-all group-hover:shadow-md"
      >
        <UserPlus size={15} />
        Connect
      </motion.button>
    </motion.div>
  );
};

export default TravelCard;
