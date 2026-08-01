import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Smartphone, UserPlus, Download, Wifi, FolderOpen, X, ArrowRight } from 'lucide-react';
import { Lesson } from '../types';

interface SmartphoneModalProps {
  lesson: Lesson | null;
  onClose: () => void;
}

export const SmartphoneModal: React.FC<SmartphoneModalProps> = ({ lesson, onClose }) => {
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
          <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center shadow-xs">
            <Smartphone size={32} strokeWidth={2.2} />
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
          Smartphone Basics
        </h2>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
          Learn the essential skills needed to confidently use your smartphone every day.
        </p>

        {/* Topics List */}
        <div className="space-y-4">
          {/* Card 1: Save a New Contact */}
          <div className="p-6 border-2 border-orange-100 bg-orange-50/40 rounded-3xl space-y-3 hover:border-orange-200 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-orange-100 text-orange-700 rounded-xl">
                <UserPlus size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                Save a New Contact
              </h3>
            </div>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Learn how to save a person&apos;s phone number to your contacts.
            </p>
            <div className="pt-2">
              <button
                onClick={() => handleStartTopic('save-contact')}
                className="w-full bg-[#EA580C] hover:bg-[#D97706] active:scale-[0.98] text-white font-extrabold py-3.5 px-6 rounded-2xl text-lg sm:text-xl shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-orange-200"
              >
                <span>Start Tutorial</span>
                <ArrowRight size={22} />
              </button>
            </div>
          </div>

          {/* Card 2: Download an App */}
          <div className="p-6 border-2 border-orange-100 bg-orange-50/40 rounded-3xl space-y-3 hover:border-orange-200 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-orange-100 text-orange-700 rounded-xl">
                <Download size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                Download an App
              </h3>
            </div>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Learn how to safely install applications from your phone&apos;s official app store.
            </p>
            <div className="pt-2">
              <button
                onClick={() => handleStartTopic('download-app')}
                className="w-full bg-[#EA580C] hover:bg-[#D97706] active:scale-[0.98] text-white font-extrabold py-3.5 px-6 rounded-2xl text-lg sm:text-xl shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-orange-200"
              >
                <span>Start Tutorial</span>
                <ArrowRight size={22} />
              </button>
            </div>
          </div>

          {/* Card 3: Connect to Wi-Fi */}
          <div className="p-6 border-2 border-orange-100 bg-orange-50/40 rounded-3xl space-y-3 hover:border-orange-200 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-orange-100 text-orange-700 rounded-xl">
                <Wifi size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                Connect to Wi-Fi
              </h3>
            </div>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Learn how to connect your phone to a Wi-Fi network for faster internet access.
            </p>
            <div className="pt-2">
              <button
                onClick={() => handleStartTopic('connect-wifi')}
                className="w-full bg-[#EA580C] hover:bg-[#D97706] active:scale-[0.98] text-white font-extrabold py-3.5 px-6 rounded-2xl text-lg sm:text-xl shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-orange-200"
              >
                <span>Start Tutorial</span>
                <ArrowRight size={22} />
              </button>
            </div>
          </div>

          {/* Card 4: Find Files & Photos */}
          <div className="p-6 border-2 border-orange-100 bg-orange-50/40 rounded-3xl space-y-3 hover:border-orange-200 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-orange-100 text-orange-700 rounded-xl">
                <FolderOpen size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                Find Files & Photos
              </h3>
            </div>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Learn where your photos, videos, and downloaded files are stored and how to access them.
            </p>
            <div className="pt-2">
              <button
                onClick={() => handleStartTopic('find-files')}
                className="w-full bg-[#EA580C] hover:bg-[#D97706] active:scale-[0.98] text-white font-extrabold py-3.5 px-6 rounded-2xl text-lg sm:text-xl shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-orange-200"
              >
                <span>Start Tutorial</span>
                <ArrowRight size={22} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
