import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Camera, 
  Paperclip, 
  FileText, 
  Image as ImageIcon, 
  Send, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  HelpCircle, 
  Phone, 
  ChevronDown, 
  ChevronUp, 
  Plus, 
  Folder, 
  MapPin, 
  UserCircle 
} from 'lucide-react';
import { Step1Illustration } from '../components/Illustrations';

interface SendPhotosTutorialProps {
  onOpenCallSaathi: () => void;
}

// Custom illustrations for Send Photos & Files steps
const Step2ChatListIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />
    {/* WhatsApp Header */}
    <rect x="106" y="25" width="148" height="32" fill="#075E54" />
    <text x="120" y="46" fill="white" fontSize="13" fontWeight="bold">WhatsApp</text>
    
    {/* Chat items */}
    <rect x="112" y="65" width="136" height="34" rx="8" fill="#DCFCE7" stroke="#22C55E" strokeWidth="2" />
    <circle cx="128" cy="82" r="10" fill="#16A34A" />
    <text x="128" y="86" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">D</text>
    <text x="144" y="78" fill="#0F172A" fontSize="11" fontWeight="bold">Daughter (Priya)</text>
    <text x="144" y="90" fill="#15803D" fontSize="9">Tap here to open chat</text>

    <rect x="112" y="105" width="136" height="32" rx="8" fill="#F8FAFC" />
    <circle cx="128" cy="121" r="10" fill="#94A3B8" />
    <text x="144" y="118" fill="#334155" fontSize="11" fontWeight="bold">Son (Rahul)</text>
    <text x="144" y="129" fill="#64748B" fontSize="9">Good morning Papa</text>

    <rect x="112" y="143" width="136" height="32" rx="8" fill="#F8FAFC" />
    <circle cx="128" cy="159" r="10" fill="#94A3B8" />
    <text x="144" y="156" fill="#334155" fontSize="11" fontWeight="bold">Family Group</text>
    <text x="144" y="167" fill="#64748B" fontSize="9">Photo attached</text>

    {/* Highlight circle */}
    <circle cx="165" cy="85" r="16" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step3AttachmentIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="90" y="15" width="180" height="190" rx="20" fill="#0F172A" />
    <rect x="96" y="25" width="168" height="170" rx="14" fill="#E5DDD5" />
    
    {/* Header */}
    <rect x="96" y="25" width="168" height="30" fill="#075E54" />
    <text x="110" y="44" fill="white" fontSize="11" fontWeight="bold">Priya (Daughter)</text>

    {/* Message Bubble */}
    <rect x="105" y="65" width="110" height="30" rx="8" fill="#FFFFFF" />
    <text x="113" y="83" fill="#1E293B" fontSize="10">Hello Papa! 👋</text>

    {/* Bottom Bar with Typing area & Attachment paperclip */}
    <rect x="96" y="160" width="168" height="35" fill="#F0F2F5" />
    <rect x="102" y="166" width="110" height="23" rx="11" fill="#FFFFFF" stroke="#CBD5E1" />
    <text x="112" y="181" fill="#94A3B8" fontSize="10">Type a message</text>

    {/* Highlighted Attachment Paperclip Icon */}
    <circle cx="225" cy="177.5" r="12" fill="#22C55E" />
    {/* Paperclip path */}
    <path d="M221 178 L225 174 C227 172 229 174 228 176 L222 182 C220 184 225 186 227 183 L231 179" stroke="white" strokeWidth="2" strokeLinecap="round" />

    {/* Pointer circle around icon */}
    <circle cx="225" cy="177.5" r="18" stroke="#16A34A" strokeWidth="2" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step4MenuIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="90" y="15" width="180" height="190" rx="20" fill="#0F172A" />
    <rect x="96" y="25" width="168" height="170" rx="14" fill="#CBD5E1" opacity="0.6" />

    {/* Attachment Options Drawer Card */}
    <rect x="106" y="55" width="148" height="130" rx="16" fill="#FFFFFF" stroke="#075E54" strokeWidth="2" />
    
    {/* Grid of options */}
    {/* Document */}
    <circle cx="132" cy="85" r="14" fill="#5F66CD" />
    <text x="132" y="89" textAnchor="middle" fill="white" fontSize="12">📄</text>
    <text x="132" y="106" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="bold">Document</text>

    {/* Camera */}
    <circle cx="180" cy="85" r="14" fill="#EC407A" />
    <text x="180" y="89" textAnchor="middle" fill="white" fontSize="12">📷</text>
    <text x="180" y="106" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="bold">Camera</text>

    {/* Gallery */}
    <circle cx="228" cy="85" r="14" fill="#AC44AB" stroke="#7E22CE" strokeWidth="2" />
    <text x="228" y="89" textAnchor="middle" fill="white" fontSize="12">🖼</text>
    <text x="228" y="106" textAnchor="middle" fill="#7E22CE" fontSize="9" fontWeight="bold">Gallery</text>
    <circle cx="228" cy="85" r="18" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />

    {/* Audio */}
    <circle cx="132" cy="135" r="14" fill="#EE7000" />
    <text x="132" y="139" textAnchor="middle" fill="white" fontSize="12">🎵</text>
    <text x="132" y="156" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="bold">Audio</text>

    {/* Location */}
    <circle cx="180" cy="135" r="14" fill="#0F9D58" />
    <text x="180" y="139" textAnchor="middle" fill="white" fontSize="12">📍</text>
    <text x="180" y="156" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="bold">Location</text>

    {/* Contact */}
    <circle cx="228" cy="135" r="14" fill="#00A2D3" />
    <text x="228" y="139" textAnchor="middle" fill="white" fontSize="12">👤</text>
    <text x="228" y="156" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="bold">Contact</text>
  </svg>
);

const Step5GalleryIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="90" y="15" width="180" height="190" rx="20" fill="#0F172A" />
    <rect x="96" y="25" width="168" height="170" rx="14" fill="#0F172A" />

    {/* Gallery Header */}
    <rect x="96" y="25" width="168" height="28" fill="#1E293B" />
    <text x="110" y="43" fill="white" fontSize="11" fontWeight="bold">Select Photo</text>

    {/* Photos Grid */}
    <rect x="102" y="60" width="48" height="48" rx="6" fill="#38BDF8" />
    <rect x="156" y="60" width="48" height="48" rx="6" fill="#F43F5E" />
    <rect x="210" y="60" width="48" height="48" rx="6" fill="#10B981" />

    {/* Selected Photo with checkmark */}
    <rect x="102" y="115" width="48" height="48" rx="6" fill="#F59E0B" stroke="#22C55E" strokeWidth="3" />
    <circle cx="140" cy="125" r="8" fill="#22C55E" />
    <path d="M136 125 L139 128 L144 122" stroke="white" strokeWidth="2" strokeLinecap="round" />

    <rect x="156" y="115" width="48" height="48" rx="6" fill="#8B5CF6" />
    <rect x="210" y="115" width="48" height="48" rx="6" fill="#64748B" />
  </svg>
);

const Step6SendIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="90" y="15" width="180" height="190" rx="20" fill="#0F172A" />
    <rect x="96" y="25" width="168" height="170" rx="14" fill="#1E293B" />

    {/* Full Screen Photo Preview */}
    <rect x="104" y="35" width="152" height="115" rx="8" fill="#F59E0B" />
    <circle cx="180" cy="80" r="22" fill="#FDE047" />
    <path d="M150 120 C165 95 195 95 210 120 Z" fill="#D97706" />

    {/* Caption and Green Send Button */}
    <rect x="104" y="158" width="112" height="28" rx="14" fill="#334155" />
    <text x="118" y="175" fill="#94A3B8" fontSize="10">Add caption...</text>

    {/* Green Send Button */}
    <circle cx="238" cy="172" r="16" fill="#22C55E" stroke="white" strokeWidth="2" />
    {/* Send paper airplane */}
    <path d="M232 172 L242 166 L237 178 L235 174 L232 172 Z" fill="white" />
    
    {/* Pulse ring around Send button */}
    <circle cx="238" cy="172" r="22" stroke="#22C55E" strokeWidth="2" strokeDasharray="3 3" fill="none" />
  </svg>
);

export const SendPhotosTutorial: React.FC<SendPhotosTutorialProps> = ({ onOpenCallSaathi }) => {
  const navigate = useNavigate();
  const [openProblem, setOpenProblem] = useState<number | null>(null);

  const toggleProblem = (index: number) => {
    setOpenProblem(openProblem === index ? null : index);
  };

  const stepsData = [
    {
      step: 1,
      title: 'Open WhatsApp',
      description: 'Open WhatsApp on your phone.',
      detail: 'Find the green WhatsApp icon on your phone screen and tap it gently once.',
      illustration: <Step1Illustration />
    },
    {
      step: 2,
      title: 'Open the Chat',
      description: 'Select the contact or group to send a photo or file.',
      detail: 'Scroll down your chat list to find your family member or friend and tap their name.',
      illustration: <Step2ChatListIllustration />
    },
    {
      step: 3,
      title: 'Tap the Attachment Icon',
      description: 'Tap the 📎 Attachment icon (or + on iPhone).',
      detail: 'Look right beside the message typing area at the bottom of your chat screen.',
      illustration: <Step3AttachmentIllustration />
    },
    {
      step: 4,
      title: 'Choose What You Want to Send',
      description: 'Select Gallery for photos or Document for files.',
      detail: 'A menu will pop up with options like 📷 Camera, 🖼 Gallery, 📄 Document, 📍 Location, and 👤 Contact.',
      illustration: <Step4MenuIllustration />
    },
    {
      step: 5,
      title: 'Select Your Photo or File',
      description: 'Browse through your phone and choose the photo or document.',
      detail: 'Tap gently on the photo or file you wish to share with your contact.',
      illustration: <Step5GalleryIllustration />
    },
    {
      step: 6,
      title: 'Tap Send',
      description: 'Press the green Send button.',
      detail: 'Your selected photo or file will immediately be sent to your chosen contact.',
      illustration: <Step6SendIllustration />
    }
  ];

  const commonProblems = [
    {
      q: 'I cannot find the attachment icon.',
      a: 'Look beside the message typing area at the bottom for the 📎 paperclip icon (or the + button on iPhone).'
    },
    {
      q: 'My file is not sending.',
      a: 'Check your internet connection (Wi-Fi or mobile data) and wait a few moments before trying again.'
    },
    {
      q: 'I accidentally sent the wrong photo.',
      a: 'Press and hold the photo message in the chat, then choose Delete for Everyone if it was sent recently.'
    },
    {
      q: 'The document is too large.',
      a: "Try compressing the file or sharing it using another supported method if it exceeds WhatsApp's size limit."
    }
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        
        {/* Top Back Button */}
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-slate-700 hover:text-slate-950 font-bold text-base sm:text-lg bg-slate-100 hover:bg-slate-200 px-4 py-2.5 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-slate-300"
          aria-label="Back to Home Screen"
        >
          <ArrowLeft size={20} />
          <span>Back to Home Screen</span>
        </button>

        {/* Page Hero Header */}
        <div className="text-center space-y-4 pt-2">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-xs border border-emerald-200">
            <Camera size={40} strokeWidth={2.2} />
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            How to Send Photos & Files on WhatsApp
          </h1>

          <p className="text-slate-600 text-lg sm:text-xl font-normal leading-relaxed">
            Learn how to easily share photos, documents, and other files with your family and friends using WhatsApp.
          </p>
        </div>

        {/* Introduction Card: What You'll Learn */}
        <div className="bg-emerald-50/70 border-2 border-emerald-200/80 rounded-[2rem] p-6 sm:p-7 space-y-4 shadow-2xs">
          <div className="flex items-center gap-2.5 text-emerald-950 font-black text-xl sm:text-2xl">
            <Sparkles size={26} className="text-emerald-600" />
            <h2>What You&apos;ll Learn</h2>
          </div>

          <p className="text-emerald-900 text-base sm:text-lg font-medium">
            In this lesson, you will learn how to:
          </p>

          <ul className="space-y-3 pt-1">
            {[
              "Send photos from your gallery",
              "Share documents such as PDFs and Word files",
              "Choose the correct attachment option",
              "Safely send files to the right person"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-emerald-950 text-base sm:text-lg font-bold leading-relaxed">
                <span className="p-1 bg-emerald-200/80 text-emerald-800 rounded-full shrink-0 mt-0.5">
                  <CheckCircle2 size={18} strokeWidth={2.5} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Step-by-Step Cards */}
        <div className="space-y-8 sm:space-y-10 pt-2">
          {stepsData.map((s) => (
            <div 
              key={s.step} 
              className="bg-white rounded-[2rem] sm:rounded-[2.5rem] border-2 border-slate-200 overflow-hidden shadow-xs hover:border-slate-300 transition-all"
            >
              {/* Step Card Banner */}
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
                <div className="space-y-2">
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] leading-snug">
                    {s.title}
                  </h3>
                  <p className="text-slate-700 text-lg sm:text-xl font-bold leading-relaxed">
                    {s.description}
                  </p>
                  <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
                    {s.detail}
                  </p>
                </div>

                {/* Step Illustration */}
                <div className="bg-slate-50 border-2 border-slate-200/80 rounded-3xl p-4 sm:p-6 flex items-center justify-center">
                  {s.illustration}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Helpful Tips Section */}
        <section className="space-y-4 pt-4">
          <div className="flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            <Sparkles size={28} className="text-emerald-600" />
            <h2>Helpful Tips</h2>
          </div>

          <div className="space-y-3">
            {[
              "Make sure you are sending the file to the correct person.",
              "Wait until the upload is complete before closing WhatsApp.",
              "Use Wi-Fi for sending large files whenever possible.",
              "Ensure your internet connection is active."
            ].map((tip, idx) => (
              <div 
                key={idx} 
                className="flex items-start gap-3.5 p-4 sm:p-5 bg-blue-50/80 border border-blue-200/80 rounded-2xl sm:rounded-3xl shadow-2xs"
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

        {/* Common Problems Section */}
        <section className="space-y-4 pt-4">
          <div className="flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            <HelpCircle size={28} className="text-orange-600" />
            <h2>Common Problems</h2>
          </div>

          <div className="space-y-3">
            {commonProblems.map((prob, idx) => {
              const isOpen = openProblem === idx;

              return (
                <div 
                  key={idx} 
                  className="bg-white border-2 border-slate-200/90 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xs transition-all"
                >
                  <button
                    onClick={() => toggleProblem(idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-3 focus:outline-none focus:bg-slate-50 transition-colors"
                  >
                    <span className="text-lg sm:text-xl font-extrabold text-[#0F172A]">
                      {prob.q}
                    </span>
                    <span className="p-1.5 bg-slate-100 text-slate-600 rounded-xl shrink-0">
                      {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-slate-700 text-base sm:text-lg font-normal leading-relaxed border-t border-slate-100 bg-slate-50/50">
                      {prob.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Safety Reminder Section */}
        <section className="bg-amber-50 border-2 border-amber-200/90 rounded-[2rem] p-6 sm:p-8 space-y-4 shadow-2xs">
          <div className="flex items-center gap-3 text-amber-950 font-extrabold text-xl sm:text-2xl">
            <ShieldCheck size={30} className="text-amber-700" />
            <h2>Stay Safe While Sharing Files</h2>
          </div>

          <ul className="space-y-3">
            {[
              "Only send files to people you know and trust.",
              "Double-check the recipient before pressing Send.",
              "Never share personal documents such as Aadhaar, PAN, bank statements, passwords, or confidential information unless absolutely necessary and only through trusted channels.",
              "Be cautious when opening files received from unknown contacts."
            ].map((warning, idx) => (
              <li key={idx} className="flex items-start gap-3 text-amber-950 text-base sm:text-lg font-bold leading-relaxed">
                <span className="p-1 bg-amber-200/80 text-amber-900 rounded-full shrink-0 mt-0.5">
                  <CheckCircle2 size={18} strokeWidth={2.5} />
                </span>
                <span>{warning}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Navigation Action Buttons */}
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
