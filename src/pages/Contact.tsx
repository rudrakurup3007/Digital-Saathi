import React from 'react';
import { Phone, Mail, Clock, MapPin, HeartHandshake, Globe2 } from 'lucide-react';
import { HELPLINE_NUMBER, SUPPORTED_LANGUAGES } from '../data/lessons';

interface ContactProps {
  onOpenCallSaathi: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenCallSaathi }) => {
  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-16">
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        {/* Contact Header */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center mx-auto shadow-2xs">
            <Phone size={32} />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
            Contact & Support
          </h1>
          <p className="text-slate-600 text-lg leading-relaxed">
            We are always here to help you learn with confidence.
          </p>
        </div>

        {/* Direct Call Box */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-orange-200 shadow-sm text-center space-y-4">
          <span className="bg-orange-100 text-orange-800 font-extrabold px-3.5 py-1 rounded-full text-xs uppercase tracking-wide">
            Toll-Free Helpline
          </span>
          <h2 className="text-2xl font-bold text-slate-900">Speak to a Saathi Volunteer</h2>
          <a
            href={`tel:${HELPLINE_NUMBER.replace(/\s+/g, '')}`}
            className="text-3xl sm:text-4xl font-black text-blue-700 hover:text-blue-800 underline inline-block"
          >
            {HELPLINE_NUMBER}
          </a>
          <p className="text-slate-500 text-sm">Free assistance available daily 8 AM – 8 PM IST</p>

          <button
            onClick={onOpenCallSaathi}
            className="w-full bg-[#EA580C] hover:bg-[#D97706] text-white font-extrabold py-3.5 px-6 rounded-2xl text-lg shadow-sm"
          >
            Request Free Callback
          </button>
        </div>

        {/* Supported Languages */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-3">
          <div className="flex items-center gap-2 text-[#0F172A] font-bold text-xl">
            <Globe2 className="text-blue-600" />
            <h2>Supported Languages</h2>
          </div>
          <p className="text-slate-600 text-sm">Our patient volunteers can assist you in your native language:</p>
          <div className="flex flex-wrap gap-2 pt-1">
            {SUPPORTED_LANGUAGES.map(lang => (
              <span key={lang} className="bg-slate-100 text-slate-800 text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-xl">
                {lang}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
