import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  Video, 
  ArrowLeft, 
  CheckCircle2, 
  AlertTriangle, 
  ChevronRight, 
  Phone, 
  Volume2, 
  RotateCcw,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { 
  Step1Illustration, 
  Step2Illustration, 
  Step3Illustration, 
  Step4Illustration, 
  Step5Illustration 
} from '../components/Illustrations';
import { LESSONS } from '../data/lessons';

import { SendPhotosTutorial } from './SendPhotosTutorial';

interface TutorialProps {
  onOpenCallSaathi: () => void;
}

export const Tutorial: React.FC<TutorialProps> = ({ onOpenCallSaathi }) => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  if (id === 'send-photos' || id === 'whatsapp-photos') {
    return <SendPhotosTutorial onOpenCallSaathi={onOpenCallSaathi} />;
  }

  // Find topic data from LESSONS
  const whatsappLesson = LESSONS.find(l => l.id === 'whatsapp');
  const topic = whatsappLesson?.topics?.find(t => t.id === (id || 'whatsapp-video')) || whatsappLesson?.topics?.[0];

  const steps = topic?.steps || [
    {
      step: 1,
      title: 'Step 1',
      description: 'Open WhatsApp on your phone.',
      detail: 'Find the green WhatsApp icon on your phone screen and tap it once gently.',
      illustrationKey: 'step1'
    },
    {
      step: 2,
      title: 'Step 2',
      description: 'Tap the contact you want to call.',
      detail: 'Scroll down your chat list to find your family member or friend and tap their name.',
      illustrationKey: 'step2'
    },
    {
      step: 3,
      title: 'Step 3',
      description: 'Tap the Video Camera icon at the top right.',
      detail: 'At the top right corner of the chat screen, look for the small video camera icon and tap it.',
      illustrationKey: 'step3'
    },
    {
      step: 4,
      title: 'Step 4',
      description: 'Wait for the other person to answer.',
      detail: 'Your phone will ring until your family member accepts the video call.',
      illustrationKey: 'step4'
    },
    {
      step: 5,
      title: 'Step 5',
      description: 'Tap the red End Call button when you are finished.',
      detail: 'When you are ready to hang up, tap the screen once and press the red round phone button.',
      illustrationKey: 'step5'
    }
  ];

  const renderStepIllustration = (key: string) => {
    switch (key) {
      case 'step1':
        return <Step1Illustration />;
      case 'step2':
        return <Step2Illustration />;
      case 'step3':
        return <Step3Illustration />;
      case 'step4':
        return <Step4Illustration />;
      case 'step5':
        return <Step5Illustration />;
      default:
        return <Step1Illustration />;
    }
  };

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        {/* Back Navigation Header */}
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-slate-700 hover:text-slate-950 font-bold text-base sm:text-lg bg-slate-100 hover:bg-slate-200 px-4 py-2.5 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-slate-300"
          aria-label="Back to WhatsApp Basics"
        >
          <ArrowLeft size={20} />
          <span>Back to WhatsApp Basics</span>
        </button>

        {/* Tutorial Page Hero Title */}
        <div className="text-center space-y-4 pt-2">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-xs border border-emerald-200">
            <Video size={42} strokeWidth={2.2} />
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            How to Make a WhatsApp Video Call
          </h1>

          <p className="text-slate-600 text-lg sm:text-xl font-normal leading-relaxed">
            Follow these easy steps to connect with your loved ones using WhatsApp.
          </p>
        </div>

        {/* Step Cards List */}
        <div className="space-y-8 sm:space-y-10 pt-2">
          {steps.map((s) => {
            return (
              <div 
                key={s.step} 
                className="bg-white rounded-[2rem] sm:rounded-[2.5rem] border-2 border-slate-200 overflow-hidden shadow-xs hover:border-slate-300 transition-all"
              >
                {/* Step Card Number Banner */}
                <div className="bg-slate-50 border-b border-slate-200/80 px-6 py-4 flex items-center gap-3">
                  <span className="w-10 h-10 bg-[#F3A470] text-white rounded-xl flex items-center justify-center font-black text-xl shadow-2xs">
                    {s.step}
                  </span>
                  <span className="text-xl font-extrabold text-[#0F172A]">
                    Step {s.step}
                  </span>
                </div>

                {/* Step Card Content */}
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Step Title & Explanation */}
                  <div className="space-y-2">
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] leading-snug">
                      {s.description}
                    </h3>
                    {s.detail && (
                      <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
                        {s.detail}
                      </p>
                    )}
                  </div>

                  {/* Step Illustration */}
                  <div className="bg-slate-50 border-2 border-slate-200/80 rounded-3xl p-4 sm:p-6 flex items-center justify-center">
                    {renderStepIllustration(s.illustrationKey)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Helpful Tips Section */}
        <section className="space-y-4 pt-6">
          <div className="flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            <Sparkles size={28} className="text-emerald-600" />
            <h2>Helpful tips</h2>
          </div>

          <div className="space-y-3">
            {[
              "Make sure your internet connection (Wi-Fi or Mobile Data) is on.",
              "Allow WhatsApp to use your microphone and camera when prompted.",
              "Hold your phone steadily at eye level during the call.",
              "Use Wi-Fi whenever possible to save your mobile internet data."
            ].map((tip, idx) => (
              <div 
                key={idx} 
                className="flex items-start gap-3.5 p-4 sm:p-5 bg-blue-50/70 border border-blue-200/80 rounded-2xl sm:rounded-3xl shadow-2xs"
              >
                <div className="p-1 bg-blue-100 text-blue-700 rounded-full shrink-0 mt-0.5">
                  <CheckCircle2 size={20} strokeWidth={2.5} />
                </div>
                <p className="text-blue-950 font-semibold text-base sm:text-lg leading-relaxed">
                  {tip}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* "Remember" Safety Warning Box */}
        <section className="bg-amber-50 border-2 border-amber-200/90 rounded-[2rem] p-6 sm:p-8 space-y-3 shadow-2xs">
          <div className="flex items-center gap-3 text-amber-900 font-extrabold text-xl sm:text-2xl">
            <ShieldCheck size={28} className="text-amber-700" />
            <h3>Remember</h3>
          </div>
          <p className="text-amber-950 text-base sm:text-lg leading-relaxed font-medium">
            Only answer video calls from people you know and trust. If something feels suspicious or unfamiliar, end the call immediately.
          </p>
        </section>

        {/* Bottom Action Buttons */}
        <section className="space-y-4 pt-4">
          <button
            onClick={() => navigate('/')}
            className="w-full bg-[#F3A470] hover:bg-[#E8935C] active:scale-[0.98] text-white font-extrabold py-4 px-6 rounded-2xl sm:rounded-3xl text-xl shadow-md transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-orange-200"
          >
            <span>Back to Home Screen</span>
          </button>

          <button
            onClick={onOpenCallSaathi}
            className="w-full bg-white hover:bg-slate-50 border-2 border-slate-300 active:scale-[0.98] text-slate-800 font-extrabold py-4 px-6 rounded-2xl sm:rounded-3xl text-xl shadow-2xs transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-slate-200"
          >
            <Phone size={22} className="text-[#F3A470]" fill="currentColor" />
            <span>Ask for more help</span>
          </button>
        </section>
      </div>
    </div>
  );
};
