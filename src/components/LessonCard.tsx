import React from 'react';
import { Lesson } from '../types';
import { 
  SmartphoneIllustration, 
  WhatsappIllustration, 
  UpiIllustration, 
  GovtIllustration, 
  HealthcareIllustration, 
  CyberIllustration 
} from './Illustrations';

interface LessonCardProps {
  lesson: Lesson;
  onStartLearning: (lesson: Lesson) => void;
}

export const LessonCard: React.FC<LessonCardProps> = ({ lesson, onStartLearning }) => {
  const isAvailable = lesson.status === 'available';

  const renderIllustration = () => {
    switch (lesson.illustrationType) {
      case 'smartphone':
        return <SmartphoneIllustration />;
      case 'whatsapp':
        return <WhatsappIllustration />;
      case 'upi':
        return <UpiIllustration />;
      case 'govt':
        return <GovtIllustration />;
      case 'healthcare':
        return <HealthcareIllustration />;
      case 'cyber':
        return <CyberIllustration />;
      default:
        return <WhatsappIllustration />;
    }
  };

  return (
    <div className="bg-white rounded-[2rem] sm:rounded-[2.5rem] shadow-sm hover:shadow-md transition-all duration-200 border border-slate-200/80 overflow-hidden flex flex-col group">
      {/* Card Header Illustration Container */}
      <div className={`h-48 sm:h-52 w-full ${lesson.colorBg} flex items-center justify-center p-4 relative overflow-hidden border-b border-slate-100`}>
        {renderIllustration()}
      </div>

      {/* Card Content Body */}
      <div className="p-6 sm:p-8 flex flex-col flex-grow space-y-4">
        {/* Title and Difficulty Badge */}
        <div className="flex justify-between items-start gap-3">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight leading-snug">
            {lesson.title}
          </h3>
          <span 
            className={`px-3.5 py-1 rounded-xl text-xs sm:text-sm font-extrabold shrink-0 shadow-2xs ${
              lesson.difficulty === 'Easy' 
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                : 'bg-orange-100 text-orange-800 border border-orange-200'
            }`}
          >
            {lesson.difficulty}
          </span>
        </div>

        {/* Description */}
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal flex-grow">
          {lesson.description}
        </p>

        {/* Action Button */}
        <div className="pt-2">
          {isAvailable ? (
            <button
              onClick={() => onStartLearning(lesson)}
              className="w-full bg-[#F3A470] hover:bg-[#E8935C] active:scale-[0.98] text-white font-extrabold py-4 px-6 rounded-2xl sm:rounded-3xl text-lg sm:text-xl shadow-sm transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-orange-200"
              aria-label={`Start learning ${lesson.title}`}
            >
              <span>Start Learning</span>
            </button>
          ) : (
            <button
              disabled
              className="w-full bg-[#FCD34D]/20 text-[#D97706] cursor-not-allowed font-extrabold py-3.5 px-6 rounded-2xl sm:rounded-3xl text-lg sm:text-xl border border-[#FDE68A]/60 flex items-center justify-center"
              aria-disabled="true"
            >
              <span>Coming soon</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
