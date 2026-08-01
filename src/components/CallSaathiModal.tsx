import React, { useEffect } from 'react';
import { Phone, X, User, Heart } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/lessons';

interface CallSaathiModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CallSaathiModal: React.FC<CallSaathiModalProps> = ({ isOpen, onClose }) => {
  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/75 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-white w-full max-w-xl rounded-t-[2.5rem] sm:rounded-[2.5rem] p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100 animate-in slide-in-from-bottom sm:zoom-in-95 duration-200 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 bg-orange-100 text-[#EA580C] rounded-2xl flex items-center justify-center shadow-xs shrink-0">
              <Heart size={30} fill="currentColor" />
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                Call a Saathi
              </h2>
              <p className="text-slate-600 text-base sm:text-lg font-medium leading-relaxed pt-1">
                Need assistance? Our Digital Saathi team is happy to help you.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-11 h-11 bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-600 rounded-full flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-slate-400 shrink-0"
            aria-label="Close modal"
          >
            <X size={24} />
          </button>
        </div>

        {/* Team Members List */}
        <div className="space-y-4 pt-1">
          {TEAM_MEMBERS.map((member, index) => (
            <div 
              key={index}
              className="p-5 sm:p-6 bg-slate-50/70 border-2 border-slate-200/90 hover:border-orange-300 hover:bg-orange-50/30 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs hover:shadow-md transition-all group"
            >
              {/* Left Side: Avatar, Name, Phone */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-orange-100 text-orange-700 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <User size={28} strokeWidth={2.2} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                    {member.name}
                  </h3>
                  <div className="flex items-center gap-2 text-slate-700 font-bold text-base sm:text-lg">
                    <Phone size={18} className="text-[#EA580C]" fill="currentColor" />
                    <span>{member.phone}</span>
                  </div>
                </div>
              </div>

              {/* Right Side: Direct Call Button */}
              <a
                href={member.tel}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#EA580C] hover:bg-[#D97706] active:scale-[0.98] text-white font-extrabold py-3.5 px-6 rounded-2xl text-lg shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-orange-200 shrink-0"
              >
                <Phone size={20} fill="currentColor" />
                <span>Call</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
