import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import TravelCard from '../components/TravelCard';
import FilterPanel from '../components/FilterPanel';
import { travelers } from '../data/mockData';

const Explore = () => {
  const [filters, setFilters] = useState({ destination: 'All', budget: 'All', date: '' });
  const [search, setSearch] = useState('');
  const [showFilter, setShowFilter] = useState(false);

  const filtered = travelers.filter((t) => {
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.destination.toLowerCase().includes(search.toLowerCase());
    const matchBudget = filters.budget === 'All' || t.budget === filters.budget;
    return matchSearch && matchBudget;
  });

  return (
    <PageWrapper>
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 via-primary-900 to-secondary-900 pt-16 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1920&auto=format&fit=crop')", backgroundSize: 'cover' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-extrabold text-white mb-3" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Explore Travelers
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-white/60 mb-8">
            Find your perfect travel companion from our community
          </motion.p>

          {/* Search */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="max-w-xl mx-auto flex gap-3">
            <div className="flex-1 flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3">
              <Search size={16} className="text-white/60" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or destination..."
                className="bg-transparent outline-none text-white text-sm placeholder-white/40 w-full"
              />
              {search && <button onClick={() => setSearch('')}><X size={14} className="text-white/60" /></button>}
            </div>
            <button onClick={() => setShowFilter(!showFilter)}
              className={`flex items-center gap-2 px-4 py-3 rounded-2xl border text-sm font-medium transition-all ${showFilter ? 'bg-white text-primary-700 border-white' : 'bg-white/10 text-white border-white/20 hover:bg-white/20'}`}>
              <SlidersHorizontal size={15} />
              <span className="hidden sm:inline">Filters</span>
            </button>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-6">
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <motion.aside
            initial={false}
            animate={{ width: showFilter ? 'auto' : 0, opacity: showFilter ? 1 : 0 }}
            className={`shrink-0 overflow-hidden transition-all duration-300 ${showFilter ? 'w-72 opacity-100' : 'w-0 opacity-0 pointer-events-none'}`}
          >
            <div className="w-72">
              <FilterPanel filters={filters} setFilters={setFilters} />
            </div>
          </motion.aside>

          {/* Travelers Grid */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-6">
              <p className="text-slate-500 text-sm font-medium">
                Showing <span className="text-slate-900 font-bold">{filtered.length}</span> travelers
              </p>
              <select className="text-sm text-slate-600 bg-white border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500/20">
                <option>Sort by: Recommended</option>
                <option>Sort by: Rating</option>
                <option>Sort by: Latest</option>
              </select>
            </div>

            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((traveler, i) => (
                  <TravelCard key={traveler.id} traveler={traveler} index={i} />
                ))}
              </div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
                <Search size={48} className="text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-700 mb-2">No travelers found</h3>
                <p className="text-slate-400">Try adjusting your search or filters</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Explore;
