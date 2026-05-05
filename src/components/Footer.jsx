import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, Share2, Camera, Globe, ExternalLink, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-xl gradient-bg shadow-lg">
                <Plane size={18} className="text-white" />
              </div>
              <span className="text-xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>
                TravelBuddy
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              Connect with like-minded travelers. Explore the world together, safely and joyfully.
            </p>
            <div className="flex gap-3 mt-5">
              {[Share2, Camera, Globe, ExternalLink].map((Icon, i) => (
                <a key={i} href="#" className="p-2 rounded-xl bg-slate-800 hover:bg-primary-600 hover:text-white transition-all">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2.5 text-sm">
              {['Find Travelers', 'Create Trip', 'How It Works', 'Success Stories'].map(item => (
                <li key={item}><a href="#" className="hover:text-primary-400 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5 text-sm">
              {['About Us', 'Blog', 'Careers', 'Press Kit'].map(item => (
                <li key={item}><a href="#" className="hover:text-primary-400 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Support</h4>
            <ul className="space-y-2.5 text-sm">
              {['Help Center', 'Safety Tips', 'Privacy Policy', 'Terms of Service'].map(item => (
                <li key={item}><a href="#" className="hover:text-primary-400 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm">© 2024 TravelBuddy. All rights reserved.</p>
          <p className="text-sm flex items-center gap-1.5">
            Made with <Heart size={14} className="text-rose-500 fill-rose-500" /> for solo travelers
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
