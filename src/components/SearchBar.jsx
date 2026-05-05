import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, CalendarDays, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SearchBar = ({ compact = false }) => {
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/explore?destination=${destination}&date=${date}`);
  };

  return (
    <form onSubmit={handleSearch}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className={`flex flex-col sm:flex-row gap-3 glass rounded-3xl shadow-2xl shadow-slate-900/10 ${compact ? 'p-3' : 'p-4'}`}
      >
        {/* Destination Input */}
        <div className="flex items-center gap-3 bg-white rounded-2xl px-4 py-3 flex-1 border border-slate-100 shadow-sm">
          <MapPin size={18} className="text-primary-500 shrink-0" />
          <input
            type="text"
            placeholder="Where do you want to go?"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="bg-transparent outline-none w-full text-sm text-slate-800 placeholder-slate-400 font-medium"
          />
        </div>

        {/* Date Input */}
        <div className="flex items-center gap-3 bg-white rounded-2xl px-4 py-3 sm:w-52 border border-slate-100 shadow-sm">
          <CalendarDays size={18} className="text-secondary-500 shrink-0" />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="bg-transparent outline-none w-full text-sm text-slate-800 placeholder-slate-400 font-medium"
          />
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="btn-primary !rounded-2xl gap-2 sm:w-auto whitespace-nowrap"
        >
          <Search size={17} />
          Find Buddies
          <ArrowRight size={15} />
        </motion.button>
      </motion.div>
    </form>
  );
};

export default SearchBar;
