import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LessonCard } from '../components/LessonCard';
import { WhatsAppModal } from '../components/WhatsAppModal';
import { SmartphoneModal } from '../components/SmartphoneModal';
import { UpiModal } from '../components/UpiModal';
import { GovtModal } from '../components/GovtModal';
import { LESSONS } from '../data/lessons';
import { Lesson } from '../types';
import { ArrowDown, Heart, Phone, Sparkles, CheckCircle2 } from 'lucide-react';

interface HomeProps {
  onOpenCallSaathi: () => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenCallSaathi }) => {
  const navigate = useNavigate();
  const [selectedWhatsAppLesson, setSelectedWhatsAppLesson] = useState<Lesson | null>(null);
  const [selectedSmartphoneLesson, setSelectedSmartphoneLesson] = useState<Lesson | null>(null);
  const [selectedUpiLesson, setSelectedUpiLesson] = useState<Lesson | null>(null);
  const [selectedGovtLesson, setSelectedGovtLesson] = useState<Lesson | null>(null);

  const handleStartLearning = (lesson: Lesson) => {
    if (lesson.id === 'whatsapp') {
      setSelectedWhatsAppLesson(lesson);
    } else if (lesson.id === 'smartphone') {
      setSelectedSmartphoneLesson(lesson);
    } else if (lesson.id === 'upi') {
      setSelectedUpiLesson(lesson);
    } else if (lesson.id === 'govt') {
      setSelectedGovtLesson(lesson);
    } else if (lesson.id === 'cyber') {
      navigate('/cyber-safety');
    }
  };

  const scrollToLessons = () => {
    const el = document.getElementById('lessons-grid');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-16">
      {/* Hero Section */}
      <section className="px-4 sm:px-6 pt-10 sm:pt-16 pb-10 max-w-xl mx-auto text-center space-y-6">
        {/* Reassuring Badge */}
        <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 border border-emerald-200 px-4 py-1.5 rounded-full text-sm sm:text-base font-extrabold shadow-2xs">
          <Sparkles size={18} className="text-emerald-600" />
          <span>Take your time — we are here to help</span>
        </div>

        {/* Hero Main Heading */}
        <h1 className="text-3xl sm:text-5xl font-black text-[#0F172A] tracking-tight leading-[1.15]">
          What would you like to learn today?
        </h1>

        {/* Hero Description */}
        <p className="text-slate-600 text-lg sm:text-xl font-normal leading-relaxed max-w-md mx-auto">
          Learn everyday digital skills with simple step-by-step guidance designed especially for senior citizens.
        </p>

        {/* See Lessons Button */}
        <div className="pt-2">
          <button
            onClick={scrollToLessons}
            className="w-full sm:w-auto bg-[#F3A470] hover:bg-[#E8935C] active:scale-[0.98] text-white font-extrabold text-lg sm:text-xl py-4 px-10 rounded-2xl sm:rounded-full shadow-md transition-all inline-flex items-center justify-center gap-3 focus:outline-none focus:ring-4 focus:ring-orange-200"
          >
            <span>See the lessons</span>
            <ArrowDown size={22} className="animate-bounce" />
          </button>
        </div>
      </section>

      {/* Main Lessons Container */}
      <section id="lessons-grid" className="px-4 sm:px-6 max-w-xl mx-auto space-y-6 pt-2 scroll-mt-20">
        {/* Lessons List */}
        <div className="space-y-6 sm:space-y-8">
          {LESSONS.map((lesson) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              onStartLearning={handleStartLearning}
            />
          ))}
        </div>
      </section>

      {/* "Not sure where to start?" Banner (matching frame 00:03 in video) */}
      <section className="px-4 sm:px-6 pt-16 pb-8 max-w-xl mx-auto text-center">
        <div className="bg-white rounded-[2.5rem] p-8 sm:p-10 border-2 border-slate-200 shadow-sm space-y-6">
          <div className="w-16 h-16 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center mx-auto shadow-2xs">
            <Heart size={36} fill="currentColor" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Not sure where to start?
          </h2>

          <p className="text-slate-600 text-lg sm:text-xl leading-relaxed font-normal">
            Talk to our friendly volunteer who will guide you step by step, in your own language.
          </p>

          <div className="pt-2">
            <button
              onClick={onOpenCallSaathi}
              className="w-full bg-[#0F172A] hover:bg-slate-800 active:scale-[0.98] text-white font-extrabold py-4 px-8 rounded-2xl text-xl shadow-md transition-all flex items-center justify-center gap-3 focus:outline-none focus:ring-4 focus:ring-slate-300"
              aria-label="Call a Saathi for friendly guidance"
            >
              <Phone size={22} fill="currentColor" />
              <span>Call a Saathi</span>
            </button>
          </div>
        </div>
      </section>

      {/* Senior Accessibility Promise Footer Card */}
      <section className="px-4 sm:px-6 max-w-xl mx-auto">
        <div className="bg-emerald-50/80 border border-emerald-200 rounded-3xl p-6 flex items-start gap-4">
          <CheckCircle2 size={28} className="text-emerald-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-emerald-950">Designed for Comfort</h4>
            <p className="text-emerald-800 text-sm leading-relaxed">
              Large readable fonts, clear touch controls, high contrast colors, and simple explanations — no confusing jargon ever.
            </p>
          </div>
        </div>
      </section>

      {/* WhatsApp Modal Popup */}
      <WhatsAppModal
        lesson={selectedWhatsAppLesson}
        onClose={() => setSelectedWhatsAppLesson(null)}
      />

      {/* Smartphone Modal Popup */}
      <SmartphoneModal
        lesson={selectedSmartphoneLesson}
        onClose={() => setSelectedSmartphoneLesson(null)}
      />

      {/* UPI & Digital Payments Modal Popup */}
      <UpiModal
        lesson={selectedUpiLesson}
        onClose={() => setSelectedUpiLesson(null)}
      />

      {/* Government Services Modal Popup */}
      <GovtModal
        lesson={selectedGovtLesson}
        onClose={() => setSelectedGovtLesson(null)}
      />
    </div>
  );
};
