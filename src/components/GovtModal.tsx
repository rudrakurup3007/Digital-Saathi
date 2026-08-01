import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Building, FileText, Home, Link, UserCheck, Heart, X, ArrowRight } from 'lucide-react';
import { Lesson } from '../types';

interface GovtModalProps {
  lesson: Lesson | null;
  onClose: () => void;
}

export const GovtModal: React.FC<GovtModalProps> = ({ lesson, onClose }) => {
  const navigate = useNavigate();

  if (!lesson) return null;

  const handleStartTopic = (topicRoute: string) => {
    onClose();
    navigate(`/tutorial/${topicRoute}`);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-white w-full max-w-xl rounded-t-[2.5rem] sm:rounded-[2.5rem] p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100 animate-in slide-in-from-bottom duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="flex items-center justify-between mb-4">
          <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center shadow-xs">
            <Building size={32} strokeWidth={2.2} />
          </div>
          <button 
            onClick={onClose}
            className="w-11 h-11 bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-600 rounded-full flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-slate-400"
            aria-label="Close modal"
          >
            <X size={24} />
          </button>
        </div>

        {/* Modal Title & Intro */}
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-2">
          Government Services
        </h2>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
          Learn how to use important online government services safely and easily from your smartphone or computer.
        </p>

        {/* Topics List */}
        <div className="space-y-4">
          {/* Card 1: Download Aadhaar Card */}
          <div className="p-6 border-2 border-purple-100 bg-purple-50/40 rounded-3xl space-y-3 hover:border-purple-200 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-purple-100 text-purple-700 rounded-xl">
                <FileText size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                🪪 Download Aadhaar Card
              </h3>
            </div>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Learn how to download a digital copy of your Aadhaar Card from the official UIDAI website.
            </p>
            <div className="pt-2">
              <button
                onClick={() => handleStartTopic('download-aadhaar')}
                className="w-full bg-purple-600 hover:bg-purple-700 active:scale-[0.98] text-white font-extrabold py-3.5 px-6 rounded-2xl text-lg sm:text-xl shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-purple-200"
              >
                <span>Start Tutorial</span>
                <ArrowRight size={22} />
              </button>
            </div>
          </div>

          {/* Card 2: Update Aadhaar Address */}
          <div className="p-6 border-2 border-purple-100 bg-purple-50/40 rounded-3xl space-y-3 hover:border-purple-200 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-purple-100 text-purple-700 rounded-xl">
                <Home size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                🏠 Update Aadhaar Address
              </h3>
            </div>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Learn how to update your residential address online using the official UIDAI portal.
            </p>
            <div className="pt-2">
              <button
                onClick={() => handleStartTopic('update-aadhaar-address')}
                className="w-full bg-purple-600 hover:bg-purple-700 active:scale-[0.98] text-white font-extrabold py-3.5 px-6 rounded-2xl text-lg sm:text-xl shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-purple-200"
              >
                <span>Start Tutorial</span>
                <ArrowRight size={22} />
              </button>
            </div>
          </div>

          {/* Card 3: Link Aadhaar with PAN */}
          <div className="p-6 border-2 border-purple-100 bg-purple-50/40 rounded-3xl space-y-3 hover:border-purple-200 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-purple-100 text-purple-700 rounded-xl">
                <Link size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                🔗 Link Aadhaar with PAN
              </h3>
            </div>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Learn how to link your Aadhaar and PAN Card using the Income Tax Department&apos;s official website.
            </p>
            <div className="pt-2">
              <button
                onClick={() => handleStartTopic('link-aadhaar-pan')}
                className="w-full bg-purple-600 hover:bg-purple-700 active:scale-[0.98] text-white font-extrabold py-3.5 px-6 rounded-2xl text-lg sm:text-xl shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-purple-200"
              >
                <span>Start Tutorial</span>
                <ArrowRight size={22} />
              </button>
            </div>
          </div>

          {/* Card 4: Senior Citizen Card */}
          <div className="p-6 border-2 border-purple-100 bg-purple-50/40 rounded-3xl space-y-3 hover:border-purple-200 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-purple-100 text-purple-700 rounded-xl">
                <UserCheck size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                👴 Senior Citizen Card
              </h3>
            </div>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Learn what a Senior Citizen Card is, its benefits, eligibility, and how to apply.
            </p>
            <div className="pt-2">
              <button
                onClick={() => handleStartTopic('senior-citizen-card')}
                className="w-full bg-purple-600 hover:bg-purple-700 active:scale-[0.98] text-white font-extrabold py-3.5 px-6 rounded-2xl text-lg sm:text-xl shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-purple-200"
              >
                <span>Start Tutorial</span>
                <ArrowRight size={22} />
              </button>
            </div>
          </div>

          {/* Card 5: Atal Vayo Abhyudaya Yojana (AVYAY) */}
          <div className="p-6 border-2 border-purple-100 bg-purple-50/40 rounded-3xl space-y-3 hover:border-purple-200 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-purple-100 text-purple-700 rounded-xl">
                <Heart size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                ❤️ Atal Vayo Abhyudaya Yojana (AVYAY)
              </h3>
            </div>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Learn about the Government of India&apos;s welfare scheme for senior citizens and the services available under it.
            </p>
            <div className="pt-2">
              <button
                onClick={() => handleStartTopic('avyay-scheme')}
                className="w-full bg-purple-600 hover:bg-purple-700 active:scale-[0.98] text-white font-extrabold py-3.5 px-6 rounded-2xl text-lg sm:text-xl shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-purple-200"
              >
                <span>Learn More</span>
                <ArrowRight size={22} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
