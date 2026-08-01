import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageCircle, Video, Camera, X, ArrowRight } from 'lucide-react';
import { Lesson } from '../types';

interface WhatsAppModalProps {
  lesson: Lesson | null;
  onClose: () => void;
}

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({ lesson, onClose }) => {
  const navigate = useNavigate();

  if (!lesson) return null;

  const handleStartTopic = (topicId: string) => {
    onClose();
    navigate(`/tutorial/${topicId}`);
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
          <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center shadow-xs">
            <MessageCircle size={32} strokeWidth={2.2} />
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
          WhatsApp Basics
        </h2>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
          Choose a topic below to begin learning one of WhatsApp&apos;s most commonly used features.
        </p>

        {/* Topics List */}
        <div className="space-y-4">
          {/* Topic 1: Video Calling (Active) */}
          <div className="p-6 border-2 border-emerald-100 bg-emerald-50/40 rounded-3xl space-y-3 hover:border-emerald-200 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-emerald-100 text-emerald-700 rounded-xl">
                <Video size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                Video Calling
              </h3>
            </div>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Learn how to make face-to-face video calls with your family and friends.
            </p>
            <div className="pt-2">
              <button
                onClick={() => handleStartTopic('whatsapp-video')}
                className="w-full bg-[#16A34A] hover:bg-[#15803D] active:scale-[0.98] text-white font-extrabold py-3.5 px-6 rounded-2xl text-lg sm:text-xl shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-emerald-200"
              >
                <span>Start Tutorial</span>
                <ArrowRight size={22} />
              </button>
            </div>
          </div>

          {/* Topic 2: Send Photos & Files */}
          <div className="p-6 border-2 border-emerald-100 bg-emerald-50/40 rounded-3xl space-y-3 hover:border-emerald-200 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-emerald-100 text-emerald-700 rounded-xl">
                <Camera size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                Send Photos & Files
              </h3>
            </div>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Learn how to share photos, documents and other files using WhatsApp.
            </p>
            <div className="pt-2">
              <button
                onClick={() => handleStartTopic('send-photos')}
                className="w-full bg-[#16A34A] hover:bg-[#15803D] active:scale-[0.98] text-white font-extrabold py-3.5 px-6 rounded-2xl text-lg sm:text-xl shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-emerald-200"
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
