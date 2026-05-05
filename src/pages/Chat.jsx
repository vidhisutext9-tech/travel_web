import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Search, MoreVertical, Phone, Video, Smile, Paperclip, Check, CheckCheck } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { messages } from '../data/mockData';

const conversations = [
  {
    id: 1,
    name: 'Alex Rivers',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=48&h=48&auto=format&fit=crop',
    lastMsg: 'Hey! Are you still looking for a Bali buddy?',
    time: '10:30 AM',
    unread: 2,
    online: true,
    destination: 'Bali, Indonesia',
  },
  {
    id: 2,
    name: 'Sarah Chen',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=48&h=48&auto=format&fit=crop',
    lastMsg: 'The Kyoto itinerary looks amazing! 🎋',
    time: 'Yesterday',
    unread: 0,
    online: true,
    destination: 'Kyoto, Japan',
  },
  {
    id: 3,
    name: 'Marcus Thorne',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=48&h=48&auto=format&fit=crop',
    lastMsg: "I've booked my flights for Iceland!",
    time: '2 days ago',
    unread: 0,
    online: false,
    destination: 'Reykjavik, Iceland',
  },
  {
    id: 4,
    name: 'Elena Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=48&h=48&auto=format&fit=crop',
    lastMsg: 'Are you on a tight budget for Greece?',
    time: '3 days ago',
    unread: 1,
    online: false,
    destination: 'Santorini, Greece',
  },
];

const mockChat = {
  1: [
    { id: 1, from: 'them', text: 'Hey! Are you still looking for a Bali buddy?', time: '10:28 AM', read: true },
    { id: 2, from: 'me', text: 'Yes! I\'m heading there June 15th. Are you going around the same time?', time: '10:30 AM', read: true },
    { id: 3, from: 'them', text: 'That\'s perfect! I\'ll be there June 13–22. We should team up! 🏄', time: '10:31 AM', read: true },
    { id: 4, from: 'me', text: 'Amazing! Have you booked accommodation yet?', time: '10:33 AM', read: false },
  ],
  2: [
    { id: 1, from: 'them', text: 'Hi! Saw you\'re going to Kyoto in July 🎋', time: 'Yesterday', read: true },
    { id: 2, from: 'me', text: 'Yes! Can\'t wait. The sakura season is over but the temples will be stunning.', time: 'Yesterday', read: true },
    { id: 3, from: 'them', text: 'The Kyoto itinerary looks amazing! Would love to explore together.', time: 'Yesterday', read: true },
  ],
};

const Chat = () => {
  const [selected, setSelected] = useState(conversations[0]);
  const [input, setInput] = useState('');
  const [chats, setChats] = useState(mockChat);
  const [searchUser, setSearchUser] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selected, chats]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMsg = { id: Date.now(), from: 'me', text: input, time: 'Now', read: false };
    setChats((prev) => ({
      ...prev,
      [selected.id]: [...(prev[selected.id] || []), newMsg],
    }));
    setInput('');
  };

  const filteredConversations = conversations.filter((c) =>
    c.name.toLowerCase().includes(searchUser.toLowerCase())
  );

  const currentChat = chats[selected.id] || [];

  return (
    <PageWrapper>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-3xl shadow-premium border border-slate-100 overflow-hidden" style={{ height: 'calc(100vh - 120px)', minHeight: '600px' }}>
          <div className="flex h-full">

            {/* ── Sidebar ── */}
            <div className="w-80 shrink-0 border-r border-slate-100 flex flex-col hidden sm:flex">
              {/* Header */}
              <div className="p-5 border-b border-slate-100">
                <h2 className="font-extrabold text-slate-900 text-lg mb-3" style={{ fontFamily: 'Outfit, sans-serif' }}>Messages</h2>
                <div className="flex items-center gap-2 bg-slate-50 rounded-2xl px-3 py-2.5 border border-slate-200">
                  <Search size={14} className="text-slate-400" />
                  <input
                    value={searchUser}
                    onChange={(e) => setSearchUser(e.target.value)}
                    placeholder="Search conversations..."
                    className="bg-transparent text-sm outline-none text-slate-700 placeholder-slate-400 w-full"
                  />
                </div>
              </div>

              {/* Conversation List */}
              <div className="flex-1 overflow-y-auto">
                {filteredConversations.map((conv) => (
                  <motion.button
                    key={conv.id}
                    whileHover={{ backgroundColor: '#f8fafc' }}
                    onClick={() => setSelected(conv)}
                    className={`w-full flex items-center gap-3 px-5 py-4 text-left transition-colors border-b border-slate-50 ${selected.id === conv.id ? 'bg-primary-50 border-l-2 border-l-primary-500' : ''}`}
                  >
                    {/* Avatar */}
                    <div className="relative shrink-0">
                      <img src={conv.avatar} alt={conv.name} className="w-11 h-11 rounded-2xl object-cover" />
                      {conv.online && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white" />
                      )}
                    </div>
                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-900 text-sm truncate">{conv.name}</span>
                        <span className="text-xs text-slate-400 shrink-0">{conv.time}</span>
                      </div>
                      <p className="text-xs text-slate-500 truncate mt-0.5">{conv.lastMsg}</p>
                    </div>
                    {conv.unread > 0 && (
                      <span className="w-5 h-5 gradient-bg text-white text-xs font-bold rounded-full flex items-center justify-center shrink-0">
                        {conv.unread}
                      </span>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* ── Chat Window ── */}
            <div className="flex-1 flex flex-col min-w-0">
              {/* Chat Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img src={selected.avatar} alt={selected.name} className="w-10 h-10 rounded-2xl object-cover" />
                    {selected.online && (
                      <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-white" />
                    )}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{selected.name}</p>
                    <p className="text-xs text-slate-400 flex items-center gap-1">
                      <span className={`w-1.5 h-1.5 rounded-full inline-block ${selected.online ? 'bg-emerald-400' : 'bg-slate-300'}`} />
                      {selected.online ? 'Online' : 'Offline'} · {selected.destination}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {[Phone, Video, MoreVertical].map((Icon, i) => (
                    <button key={i} className="p-2.5 rounded-xl hover:bg-slate-100 text-slate-500 hover:text-primary-600 transition-colors">
                      <Icon size={17} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-slate-50/50 to-white">
                {/* Date separator */}
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-slate-200" />
                  <span className="text-xs text-slate-400 font-medium px-3">Today</span>
                  <div className="flex-1 h-px bg-slate-200" />
                </div>

                <AnimatePresence initial={false}>
                  {currentChat.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.25 }}
                      className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}
                    >
                      {msg.from === 'them' && (
                        <img src={selected.avatar} alt="" className="w-7 h-7 rounded-xl object-cover mr-2 self-end shrink-0" />
                      )}
                      <div className={`max-w-xs lg:max-w-md ${msg.from === 'me' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                        <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                          msg.from === 'me'
                            ? 'gradient-bg text-white rounded-br-md'
                            : 'bg-white text-slate-800 border border-slate-100 rounded-bl-md'
                        }`}>
                          {msg.text}
                        </div>
                        <div className={`flex items-center gap-1 text-xs text-slate-400 ${msg.from === 'me' ? 'flex-row-reverse' : ''}`}>
                          <span>{msg.time}</span>
                          {msg.from === 'me' && (
                            msg.read
                              ? <CheckCheck size={12} className="text-primary-500" />
                              : <Check size={12} />
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                <div ref={bottomRef} />
              </div>

              {/* Input */}
              <div className="p-4 border-t border-slate-100 bg-white">
                <div className="flex items-center gap-3 bg-slate-50 rounded-2xl px-4 py-2.5 border border-slate-200 focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
                  <button className="text-slate-400 hover:text-primary-500 transition-colors">
                    <Smile size={20} />
                  </button>
                  <button className="text-slate-400 hover:text-primary-500 transition-colors">
                    <Paperclip size={18} />
                  </button>
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Type a message..."
                    className="flex-1 bg-transparent outline-none text-sm text-slate-800 placeholder-slate-400"
                  />
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={sendMessage}
                    disabled={!input.trim()}
                    className={`p-2 rounded-xl transition-all ${input.trim() ? 'gradient-bg text-white shadow-md shadow-primary-200' : 'bg-slate-200 text-slate-400'}`}
                  >
                    <Send size={15} />
                  </motion.button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Chat;
