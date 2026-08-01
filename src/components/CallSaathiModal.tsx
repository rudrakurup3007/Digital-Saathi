import React, { useState } from 'react';
import { Phone, X, HeartHandshake, CheckCircle2, User, Globe2, Clock, Send } from 'lucide-react';
import { HELPLINE_NUMBER, SUPPORTED_LANGUAGES } from '../data/lessons';
import { CallbackFormData } from '../types';

interface CallSaathiModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CallSaathiModal: React.FC<CallSaathiModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<CallbackFormData>({
    name: '',
    phone: '',
    language: 'Hindi (हिंदी)',
    preferredTime: 'Morning (9 AM - 12 PM)',
    topicOfInterest: 'WhatsApp & Video Calls'
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={resetAndClose}
    >
      <div 
        className="bg-white w-full max-w-lg rounded-[2.5rem] p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-200 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-orange-100 text-[#EA580C] rounded-2xl">
              <HeartHandshake size={28} />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Call a Saathi
              </h2>
              <p className="text-sm font-medium text-slate-500">
                Free Patient Digital Assistance
              </p>
            </div>
          </div>
          <button
            onClick={resetAndClose}
            className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400"
            aria-label="Close modal"
          >
            <X size={22} />
          </button>
        </div>

        {submitted ? (
          <div className="text-center py-6 space-y-5 animate-in zoom-in-95 duration-200">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 size={48} />
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Callback Scheduled!
            </h3>
            <p className="text-slate-600 text-lg max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-slate-900">{formData.name || 'Saathi'}</strong>. A friendly volunteer will call you at <strong className="text-slate-900">{formData.phone}</strong> in <strong className="text-slate-900">{formData.language}</strong> during your requested time window.
            </p>
            <div className="pt-2">
              <button
                onClick={resetAndClose}
                className="bg-[#0F172A] hover:bg-slate-800 text-white font-extrabold py-3.5 px-8 rounded-2xl text-lg shadow-sm"
              >
                Back to Lessons
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Direct Phone Call Box */}
            <div className="bg-orange-50/80 border-2 border-orange-200/80 rounded-3xl p-5 text-center space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-800 bg-orange-200/60 px-3 py-1 rounded-full">
                Direct Toll-Free Hotline
              </span>
              <p className="text-slate-700 text-base font-semibold">
                Tap below to speak to a volunteer right now:
              </p>
              <a
                href={`tel:${HELPLINE_NUMBER.replace(/\s+/g, '')}`}
                className="w-full bg-[#EA580C] hover:bg-[#D97706] active:scale-[0.98] text-white font-extrabold py-3.5 px-6 rounded-2xl text-xl sm:text-2xl shadow-sm transition-all flex items-center justify-center gap-3"
              >
                <Phone size={24} fill="currentColor" />
                <span>{HELPLINE_NUMBER}</span>
              </a>
              <p className="text-xs text-slate-500 font-medium">
                Available daily from 8:00 AM to 8:00 PM IST
              </p>
            </div>

            {/* Callback Request Form */}
            <form onSubmit={handleSubmit} className="space-y-4 pt-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-lg">
                <Clock size={20} className="text-[#EA580C]" />
                <span>Or Request a Free Callback</span>
              </div>

              {/* Name input */}
              <div>
                <label className="block text-slate-700 font-bold text-sm mb-1.5 flex items-center gap-2">
                  <User size={16} /> Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 text-slate-900 font-medium text-base focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>

              {/* Phone input */}
              <div>
                <label className="block text-slate-700 font-bold text-sm mb-1.5 flex items-center gap-2">
                  <Phone size={16} /> Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 9876543210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 text-slate-900 font-medium text-base focus:outline-none focus:border-orange-500 transition-colors"
                />
              </div>

              {/* Language selection */}
              <div>
                <label className="block text-slate-700 font-bold text-sm mb-1.5 flex items-center gap-2">
                  <Globe2 size={16} /> Preferred Language
                </label>
                <select
                  value={formData.language}
                  onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 text-slate-900 font-semibold text-base focus:outline-none focus:border-orange-500 transition-colors bg-white"
                >
                  {SUPPORTED_LANGUAGES.map((lang) => (
                    <option key={lang} value={lang}>{lang}</option>
                  ))}
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#0F172A] hover:bg-slate-800 active:scale-[0.98] text-white font-extrabold py-3.5 px-6 rounded-2xl text-lg shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <Send size={20} />
                <span>Schedule Free Call</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
