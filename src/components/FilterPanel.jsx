import React from 'react';
import { motion } from 'framer-motion';
import { Filter, X } from 'lucide-react';

const destinations = ['All', 'Asia', 'Europe', 'Americas', 'Africa', 'Oceania'];
const budgets = ['All', 'Low', 'Medium', 'High'];

const FilterPanel = ({ filters, setFilters }) => {
  const handleReset = () => {
    setFilters({ destination: 'All', budget: 'All', date: '' });
  };

  const hasActiveFilters = filters.destination !== 'All' || filters.budget !== 'All' || filters.date;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="card"
    >
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="p-2 gradient-bg rounded-xl shadow-md shadow-primary-500/30">
            <Filter size={14} className="text-white" />
          </div>
          <h3 className="font-bold text-slate-900">Filters</h3>
        </div>
        {hasActiveFilters && (
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleReset}
            className="flex items-center gap-1 text-xs text-rose-500 hover:text-rose-700 font-medium px-2.5 py-1 bg-rose-50 rounded-lg transition-colors"
          >
            <X size={12} />
            Clear
          </motion.button>
        )}
      </div>

      {/* Destination Filter */}
      <div className="mb-6">
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
          Region
        </label>
        <div className="flex flex-wrap gap-2">
          {destinations.map((dest) => (
            <button
              key={dest}
              onClick={() => setFilters((prev) => ({ ...prev, destination: dest }))}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                filters.destination === dest
                  ? 'gradient-bg text-white shadow-md shadow-primary-500/30'
                  : 'bg-slate-100 text-slate-600 hover:bg-primary-50 hover:text-primary-600'
              }`}
            >
              {dest}
            </button>
          ))}
        </div>
      </div>

      {/* Budget Filter */}
      <div className="mb-6">
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
          Budget
        </label>
        <div className="flex flex-wrap gap-2">
          {budgets.map((b) => (
            <button
              key={b}
              onClick={() => setFilters((prev) => ({ ...prev, budget: b }))}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                filters.budget === b
                  ? 'gradient-bg text-white shadow-md shadow-primary-500/30'
                  : 'bg-slate-100 text-slate-600 hover:bg-primary-50 hover:text-primary-600'
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* Date Filter */}
      <div>
        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
          Travel Date
        </label>
        <input
          type="date"
          value={filters.date}
          onChange={(e) => setFilters((prev) => ({ ...prev, date: e.target.value }))}
          className="input-field text-sm"
        />
      </div>
    </motion.div>
  );
};

export default FilterPanel;
