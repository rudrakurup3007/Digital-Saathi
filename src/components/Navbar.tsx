import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Phone, Menu, X, HelpCircle, BookOpen, Info, PhoneCall } from 'lucide-react';
import { HELPLINE_NUMBER } from '../data/lessons';

interface NavbarProps {
  onOpenCallSaathi: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCallSaathi }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-[#0F172A] text-white sticky top-0 z-40 border-b border-slate-800 shadow-md">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
        {/* Brand Logo */}
        <Link 
          to="/" 
          aria-label="Digital Saathi Home"
          className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-orange-400 rounded-xl p-1"
        >
          <div className="bg-[#F3A470] p-2 rounded-xl text-white shadow-sm transition-transform group-hover:scale-105">
            <Heart size={22} fill="currentColor" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
            <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
              Digital Saathi
            </span>
            <span className="text-[10px] text-slate-300 font-medium tracking-wide uppercase hidden sm:inline">
              Tech Made Simple
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-6 text-base font-semibold">
          <Link 
            to="/" 
            className={`transition-colors hover:text-[#F3A470] py-1 px-2 rounded-lg ${
              isActive('/') ? 'text-[#F3A470] font-bold border-b-2 border-[#F3A470]' : 'text-slate-200'
            }`}
          >
            Home
          </Link>
          <Link 
            to="/learn" 
            className={`transition-colors hover:text-[#F3A470] py-1 px-2 rounded-lg ${
              isActive('/learn') ? 'text-[#F3A470] font-bold border-b-2 border-[#F3A470]' : 'text-slate-200'
            }`}
          >
            Learn
          </Link>
          <Link 
            to="/about" 
            className={`transition-colors hover:text-[#F3A470] py-1 px-2 rounded-lg ${
              isActive('/about') ? 'text-[#F3A470] font-bold border-b-2 border-[#F3A470]' : 'text-slate-200'
            }`}
          >
            About
          </Link>
          <Link 
            to="/contact" 
            className={`transition-colors hover:text-[#F3A470] py-1 px-2 rounded-lg ${
              isActive('/contact') ? 'text-[#F3A470] font-bold border-b-2 border-[#F3A470]' : 'text-slate-200'
            }`}
          >
            Contact
          </Link>
        </div>

        {/* Action Button: Call Saathi */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenCallSaathi}
            className="flex items-center gap-2 bg-[#F3A470] hover:bg-[#E8935C] active:scale-95 text-white font-bold px-4 py-2.5 rounded-full shadow-sm text-sm transition-all focus:outline-none focus:ring-2 focus:ring-orange-300"
            aria-label="Call a Saathi for live telephone help"
          >
            <Phone size={16} fill="currentColor" />
            <span>Call a Saathi</span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-slate-200 hover:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0F172A] border-t border-slate-800 px-4 py-4 space-y-3 animate-in slide-in-from-top duration-200">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 text-lg font-bold text-slate-100 p-3 rounded-xl hover:bg-slate-800"
          >
            <BookOpen size={20} className="text-[#F3A470]" />
            Home
          </Link>
          <Link
            to="/learn"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 text-lg font-bold text-slate-100 p-3 rounded-xl hover:bg-slate-800"
          >
            <HelpCircle size={20} className="text-[#F3A470]" />
            All Lessons
          </Link>
          <Link
            to="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 text-lg font-bold text-slate-100 p-3 rounded-xl hover:bg-slate-800"
          >
            <Info size={20} className="text-[#F3A470]" />
            About Us
          </Link>
          <Link
            to="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 text-lg font-bold text-slate-100 p-3 rounded-xl hover:bg-slate-800"
          >
            <PhoneCall size={20} className="text-[#F3A470]" />
            Contact & Helpline
          </Link>

          <div className="pt-2 border-t border-slate-800">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCallSaathi();
              }}
              className="w-full flex items-center justify-center gap-2.5 bg-[#F3A470] text-white font-bold py-3.5 px-4 rounded-2xl text-base shadow-sm"
            >
              <Phone size={18} fill="currentColor" />
              <span>Call Helpline ({HELPLINE_NUMBER})</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
