import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, CheckCircle, XCircle, Send, Inbox, Plane, PlusCircle } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { Link } from 'react-router-dom';
import { myTrips } from '../data/mockData';

const requestsReceived = [
  { id: 1, name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=48&h=48&auto=format&fit=crop', trip: 'Swiss Alps, Switzerland', time: '2h ago', status: 'pending' },
  { id: 2, name: 'Marcus Thorne', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=48&h=48&auto=format&fit=crop', trip: 'Swiss Alps, Switzerland', time: '1d ago', status: 'pending' },
];

const requestsSent = [
  { id: 1, name: 'Elena Rodriguez', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=48&h=48&auto=format&fit=crop', trip: 'Santorini, Greece', time: '3h ago', status: 'accepted' },
  { id: 2, name: 'Mia Wong', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=48&h=48&auto=format&fit=crop', trip: 'Paris, France', time: '5d ago', status: 'pending' },
];

const tabs = ['My Trips', 'Requests Received', 'Requests Sent'];

const statusBadge = (status) => {
  const map = {
    pending: 'bg-amber-100 text-amber-700',
    accepted: 'bg-emerald-100 text-emerald-700',
    declined: 'bg-rose-100 text-rose-700',
  };
  return map[status] || map.pending;
};

const Dashboard = () => {
  const [tab, setTab] = useState('My Trips');

  return (
    <PageWrapper>
      <div className="bg-gradient-to-br from-slate-900 via-primary-900 to-secondary-900 py-16 relative">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1488085061387-422e29b40080?q=80&w=1920&auto=format&fit=crop')", backgroundSize: 'cover' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-white mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>Dashboard</h1>
              <p className="text-white/60 text-sm">Manage your trips and buddy connections</p>
            </div>
            <Link to="/create-trip" className="flex items-center gap-2 px-5 py-2.5 bg-white text-primary-700 font-semibold rounded-2xl shadow-xl text-sm hover:shadow-2xl hover:scale-105 transition-all">
              <PlusCircle size={16} /> New Trip
            </Link>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {[
              { label: 'Active Trips', value: '2', icon: <Plane size={18} />, color: 'from-primary-500 to-primary-600' },
              { label: 'Requests Received', value: '2', icon: <Inbox size={18} />, color: 'from-amber-500 to-orange-500' },
              { label: 'Requests Sent', value: '2', icon: <Send size={18} />, color: 'from-secondary-500 to-secondary-600' },
              { label: 'Buddies Matched', value: '3', icon: <CheckCircle size={18} />, color: 'from-emerald-500 to-emerald-600' },
            ].map((s) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4">
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white mb-3 shadow-lg`}>
                  {s.icon}
                </div>
                <div className="text-2xl font-extrabold text-white">{s.value}</div>
                <div className="text-white/60 text-xs mt-1">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-slate-100 rounded-2xl mb-8 w-fit">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                tab === t ? 'bg-white text-primary-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          {tab === 'My Trips' && (
            <div className="space-y-4">
              {myTrips.map((trip) => (
                <div key={trip.id} className="card flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="w-12 h-12 gradient-bg rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-primary-200">
                    <MapPin size={20} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900">{trip.destination}</h3>
                    <p className="text-sm text-slate-500 mt-0.5">{trip.date} · {trip.budget} budget</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-500">{trip.buddiesFound} buddy matched</span>
                    <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${trip.status === 'Upcoming' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                      {trip.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'Requests Received' && (
            <div className="space-y-4">
              {requestsReceived.map((req) => (
                <div key={req.id} className="card flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <img src={req.avatar} alt={req.name} className="w-12 h-12 rounded-2xl object-cover shrink-0" />
                  <div className="flex-1">
                    <p className="font-bold text-slate-900">{req.name}</p>
                    <p className="text-sm text-slate-500 mt-0.5">wants to join: <span className="font-medium text-slate-700">{req.trip}</span></p>
                    <p className="text-xs text-slate-400 mt-1 flex items-center gap-1"><Clock size={11} /> {req.time}</p>
                  </div>
                  <div className="flex gap-2">
                    <motion.button whileTap={{ scale: 0.95 }} className="flex items-center gap-1.5 px-4 py-2 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-sm font-semibold hover:bg-emerald-100 transition-colors">
                      <CheckCircle size={14} /> Accept
                    </motion.button>
                    <motion.button whileTap={{ scale: 0.95 }} className="flex items-center gap-1.5 px-4 py-2 bg-rose-50 text-rose-700 border border-rose-200 rounded-xl text-sm font-semibold hover:bg-rose-100 transition-colors">
                      <XCircle size={14} /> Decline
                    </motion.button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'Requests Sent' && (
            <div className="space-y-4">
              {requestsSent.map((req) => (
                <div key={req.id} className="card flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <img src={req.avatar} alt={req.name} className="w-12 h-12 rounded-2xl object-cover shrink-0" />
                  <div className="flex-1">
                    <p className="font-bold text-slate-900">{req.name}</p>
                    <p className="text-sm text-slate-500 mt-0.5">Trip to: <span className="font-medium text-slate-700">{req.trip}</span></p>
                    <p className="text-xs text-slate-400 mt-1 flex items-center gap-1"><Clock size={11} /> {req.time}</p>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1.5 rounded-full capitalize ${statusBadge(req.status)}`}>
                    {req.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </PageWrapper>
  );
};

export default Dashboard;
