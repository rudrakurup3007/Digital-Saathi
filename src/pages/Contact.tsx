import React from 'react';
import { Phone, User, Globe2, HeartHandshake } from 'lucide-react';
import { TEAM_MEMBERS, SUPPORTED_LANGUAGES } from '../data/lessons';

interface ContactProps {
  onOpenCallSaathi: () => void;
}

export const Contact: React.FC<ContactProps> = () => {
  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-16">
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        {/* Contact Header */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 bg-orange-100 text-[#EA580C] rounded-2xl flex items-center justify-center mx-auto shadow-2xs">
            <HeartHandshake size={34} />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
            Contact & Support
          </h1>
          <p className="text-slate-600 text-lg leading-relaxed">
            Need assistance? Our Digital Saathi team is happy to help you.
          </p>
        </div>

        {/* Team Members List */}
        <div className="space-y-4">
          <h2 className="text-2xl font-extrabold text-[#0F172A] px-1">Digital Saathi Team</h2>
          {TEAM_MEMBERS.map((member, index) => (
            <div 
              key={index}
              className="p-5 sm:p-6 bg-white border-2 border-slate-200 hover:border-orange-300 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs hover:shadow-md transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-100 text-orange-700 rounded-2xl flex items-center justify-center shrink-0">
                  <User size={26} strokeWidth={2.2} />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-xl font-extrabold text-[#0F172A]">{member.name}</h3>
                  <div className="flex items-center gap-2 text-slate-700 font-bold text-base">
                    <Phone size={16} className="text-[#EA580C]" fill="currentColor" />
                    <span>{member.phone}</span>
                  </div>
                </div>
              </div>

              <a
                href={member.tel}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#EA580C] hover:bg-[#D97706] active:scale-[0.98] text-white font-extrabold py-3 px-5 rounded-2xl text-base shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-orange-200"
              >
                <Phone size={18} fill="currentColor" />
                <span>Call</span>
              </a>
            </div>
          ))}
        </div>

        {/* Supported Languages */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-3 shadow-2xs">
          <div className="flex items-center gap-2 text-[#0F172A] font-bold text-xl">
            <Globe2 className="text-orange-600" />
            <h2>Supported Languages</h2>
          </div>
          <p className="text-slate-600 text-sm">Our patient team members can assist you in your native language:</p>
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
