import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HeartPulse, Hospital, Heart, X, ArrowRight } from 'lucide-react';
import { Lesson } from '../types';

interface HealthcareModalProps {
  lesson: Lesson | null;
  onClose: () => void;
}

export const HealthcareModal: React.FC<HealthcareModalProps> = ({ lesson, onClose }) => {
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
          <div className="w-14 h-14 bg-teal-100 text-teal-700 rounded-2xl flex items-center justify-center shadow-xs">
            <HeartPulse size={32} strokeWidth={2.2} />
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
          Healthcare
        </h2>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
          Learn how to access healthcare services online, book doctor appointments, understand government health schemes, and stay prepared during medical emergencies.
        </p>

        {/* Learning Cards */}
        <div className="space-y-4">
          {/* Card 1: Book Doctor Appointment */}
          <div className="p-6 border-2 border-teal-100 bg-teal-50/40 rounded-3xl space-y-3 hover:border-teal-200 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-teal-100 text-teal-800 rounded-xl">
                <Hospital size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                🏥 Book Doctor Appointment
              </h3>
            </div>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Learn how to book appointments at leading hospitals, choose a doctor, and prepare for your hospital visit.
            </p>
            <div className="pt-2">
              <button
                onClick={() => handleStartTopic('book-doctor-appointment')}
                className="w-full bg-teal-600 hover:bg-teal-700 active:scale-[0.98] text-white font-extrabold py-3.5 px-6 rounded-2xl text-lg sm:text-xl shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-teal-200"
              >
                <span>Start Tutorial</span>
                <ArrowRight size={22} />
              </button>
            </div>
          </div>

          {/* Card 2: Ayushman Bharat Health Card (PM-JAY) */}
          <div className="p-6 border-2 border-teal-100 bg-teal-50/40 rounded-3xl space-y-3 hover:border-teal-200 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-teal-100 text-teal-800 rounded-xl">
                <Heart size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                ❤️ Ayushman Bharat Health Card (PM-JAY)
              </h3>
            </div>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Learn about the Ayushman Bharat Health Card, its benefits, eligibility, and how to apply online through the official government portal.
            </p>
            <div className="pt-2">
              <button
                onClick={() => handleStartTopic('ayushman-bharat-card')}
                className="w-full bg-teal-600 hover:bg-teal-700 active:scale-[0.98] text-white font-extrabold py-3.5 px-6 rounded-2xl text-lg sm:text-xl shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-teal-200"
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
