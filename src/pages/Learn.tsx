import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LESSONS } from '../data/lessons';
import { LessonCard } from '../components/LessonCard';
import { WhatsAppModal } from '../components/WhatsAppModal';
import { SmartphoneModal } from '../components/SmartphoneModal';
import { UpiModal } from '../components/UpiModal';
import { GovtModal } from '../components/GovtModal';
import { HealthcareModal } from '../components/HealthcareModal';
import { Lesson } from '../types';
import { BookOpen } from 'lucide-react';

interface LearnProps {
  onOpenCallSaathi: () => void;
}

export const Learn: React.FC<LearnProps> = ({ onOpenCallSaathi }) => {
  const navigate = useNavigate();
  const [selectedWhatsAppLesson, setSelectedWhatsAppLesson] = useState<Lesson | null>(null);
  const [selectedSmartphoneLesson, setSelectedSmartphoneLesson] = useState<Lesson | null>(null);
  const [selectedUpiLesson, setSelectedUpiLesson] = useState<Lesson | null>(null);
  const [selectedGovtLesson, setSelectedGovtLesson] = useState<Lesson | null>(null);
  const [selectedHealthcareLesson, setSelectedHealthcareLesson] = useState<Lesson | null>(null);

  const handleStart = (l: Lesson) => {
    if (l.id === 'whatsapp') {
      setSelectedWhatsAppLesson(l);
    } else if (l.id === 'smartphone') {
      setSelectedSmartphoneLesson(l);
    } else if (l.id === 'upi') {
      setSelectedUpiLesson(l);
    } else if (l.id === 'govt') {
      setSelectedGovtLesson(l);
    } else if (l.id === 'healthcare') {
      setSelectedHealthcareLesson(l);
    } else if (l.id === 'cyber') {
      navigate('/cyber-safety');
    }
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-16">
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center mx-auto shadow-2xs">
            <BookOpen size={32} />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            All Learning Modules
          </h1>
          <p className="text-slate-600 text-lg leading-relaxed">
            Browse all our step-by-step guides crafted for seniors.
          </p>
        </div>

        <div className="space-y-6">
          {LESSONS.map((lesson) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              onStartLearning={handleStart}
            />
          ))}
        </div>

        <WhatsAppModal
          lesson={selectedWhatsAppLesson}
          onClose={() => setSelectedWhatsAppLesson(null)}
        />

        <SmartphoneModal
          lesson={selectedSmartphoneLesson}
          onClose={() => setSelectedSmartphoneLesson(null)}
        />

        <UpiModal
          lesson={selectedUpiLesson}
          onClose={() => setSelectedUpiLesson(null)}
        />

        <GovtModal
          lesson={selectedGovtLesson}
          onClose={() => setSelectedGovtLesson(null)}
        />

        <HealthcareModal
          lesson={selectedHealthcareLesson}
          onClose={() => setSelectedHealthcareLesson(null)}
        />
      </div>
    </div>
  );
};
