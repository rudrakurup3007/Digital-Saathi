import React from 'react';
import { Heart, Phone, ShieldCheck, HeartHandshake, ArrowUp } from 'lucide-react';
import { HELPLINE_NUMBER } from '../data/lessons';

interface FooterProps {
  onOpenCallSaathi: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCallSaathi }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-12 px-4 sm:px-6 mt-auto text-slate-800">
      <div className="max-w-xl mx-auto text-center space-y-6">
        {/* Brand Icon & Heading */}
        <div className="flex justify-center items-center gap-2">
          <div className="bg-[#F3A470] p-2 rounded-xl text-white shadow-sm">
            <Heart size={24} fill="currentColor" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
            Digital Saathi
          </h2>
        </div>

        <p className="text-slate-600 text-lg font-medium max-w-md mx-auto leading-relaxed">
          Making technology simple and safe for senior citizens.
        </p>

        {/* Call Helpline Card */}
        <div className="bg-blue-50/80 border-2 border-blue-100 rounded-3xl p-6 shadow-sm">
          <p className="text-slate-700 font-bold text-base mb-2">
            Need a hand? Call our helpline at
          </p>
          <a
            href={`tel:${HELPLINE_NUMBER.replace(/\s+/g, '')}`}
            className="text-2xl sm:text-3xl font-black text-blue-700 hover:text-blue-800 underline inline-flex items-center justify-center gap-2.5 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-xl px-3 py-1"
            aria-label={`Call helpline number ${HELPLINE_NUMBER}`}
          >
            <Phone size={26} className="text-blue-600 fill-blue-600" />
            <span>{HELPLINE_NUMBER}</span>
          </a>
          <p className="text-xs text-slate-500 mt-2">
            Free toll-free assistance in English, Hindi & regional languages
          </p>
        </div>

        {/* Key Values for Senior Users */}
        <div className="grid grid-cols-2 gap-3 text-left pt-2">
          <div className="flex items-center gap-2.5 bg-white p-3.5 rounded-2xl border border-slate-200">
            <ShieldCheck size={22} className="text-emerald-600 shrink-0" />
            <span className="text-sm font-semibold text-slate-700">100% Safe & Ad-Free</span>
          </div>
          <div className="flex items-center gap-2.5 bg-white p-3.5 rounded-2xl border border-slate-200">
            <HeartHandshake size={22} className="text-[#F3A470] shrink-0" />
            <span className="text-sm font-semibold text-slate-700">Patient Volunteers</span>
          </div>
        </div>

        {/* Scroll Back to Top Button */}
        <div className="pt-4 flex justify-center">
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-800 text-sm font-bold bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-slate-300"
            aria-label="Back to top of page"
          >
            <ArrowUp size={16} />
            <span>Back to top</span>
          </button>
        </div>

        {/* Copyright */}
        <p className="text-xs text-slate-400 font-medium pt-2">
          © {new Date().getFullYear()} Digital Saathi. Dedicated to senior empowerment.
        </p>
      </div>
    </footer>
  );
};
