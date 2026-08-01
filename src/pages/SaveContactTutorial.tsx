import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  UserPlus, 
  Phone, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  UserCheck 
} from 'lucide-react';

interface SaveContactTutorialProps {
  onOpenCallSaathi: () => void;
}

// Custom illustrations for Save Contact steps
const Step1PhoneAppIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="110" y="15" width="140" height="190" rx="20" fill="#0F172A" />
    <rect x="116" y="25" width="128" height="170" rx="14" fill="#F8FAFC" />
    <rect x="155" y="20" width="50" height="4" rx="2" fill="#64748B" />

    {/* App icons grid */}
    <rect x="130" y="45" width="28" height="28" rx="8" fill="#3B82F6" />
    <rect x="166" y="45" width="28" height="28" rx="8" fill="#EF4444" />
    <rect x="202" y="45" width="28" height="28" rx="8" fill="#22C55E" />

    {/* Highlighted Phone App Icon */}
    <rect x="130" y="85" width="34" height="34" rx="10" fill="#16A34A" stroke="#15803D" strokeWidth="2" />
    <path d="M142 98 C142 96 150 96 152 98 L150 102 C152 105 153 106 156 108 L160 106 C162 108 162 116 160 116 C150 116 142 108 142 98 Z" fill="white" />

    {/* Green dotted circle highlight */}
    <circle cx="147" cy="102" r="24" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step2ContactsTabIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* Top Header */}
    <rect x="106" y="25" width="148" height="30" fill="#2563EB" />
    <text x="180" y="45" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Phone</text>

    {/* Contact List items */}
    <rect x="114" y="65" width="132" height="28" rx="6" fill="#F1F5F9" />
    <circle cx="128" cy="79" r="8" fill="#94A3B8" />
    <text x="142" y="83" fill="#334155" fontSize="10" fontWeight="bold">Anita Sharma</text>

    <rect x="114" y="98" width="132" height="28" rx="6" fill="#F1F5F9" />
    <circle cx="128" cy="112" r="8" fill="#94A3B8" />
    <text x="142" y="116" fill="#334155" fontSize="10" fontWeight="bold">Ramesh Kumar</text>

    {/* Bottom Navigation Bar */}
    <rect x="106" y="160" width="148" height="35" fill="#F8FAFC" stroke="#E2E8F0" />
    
    {/* Keypad Tab */}
    <text x="130" y="180" textAnchor="middle" fill="#94A3B8" fontSize="10">🔢 Keypad</text>
    
    {/* Highlighted Contacts Tab */}
    <rect x="175" y="165" width="70" height="25" rx="8" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.5" />
    <text x="210" y="181" textAnchor="middle" fill="#1D4ED8" fontSize="10" fontWeight="bold">👤 Contacts</text>

    {/* Pulse ring around Contacts tab */}
    <circle cx="210" cy="177" r="16" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step3PlusButtonIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* Top Header */}
    <rect x="106" y="25" width="148" height="30" fill="#2563EB" />
    <text x="120" y="44" fill="white" fontSize="12" fontWeight="bold">Contacts</text>

    {/* Add Contact Button at Top or FAB floating button */}
    <circle cx="230" cy="160" r="18" fill="#2563EB" stroke="white" strokeWidth="2" />
    <text x="230" y="166" textAnchor="middle" fill="white" fontSize="20" fontWeight="bold">+</text>

    {/* List preview */}
    <rect x="114" y="65" width="132" height="25" rx="6" fill="#F8FAFC" />
    <rect x="114" y="96" width="132" height="25" rx="6" fill="#F8FAFC" />
    <rect x="114" y="127" width="132" height="25" rx="6" fill="#F8FAFC" />

    {/* Pulse ring around + button */}
    <circle cx="230" cy="160" r="24" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step4EnterDetailsIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* Header */}
    <rect x="106" y="25" width="148" height="28" fill="#F8FAFC" stroke="#E2E8F0" />
    <text x="180" y="43" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="bold">Create Contact</text>

    {/* Avatar placeholder */}
    <circle cx="180" cy="72" r="16" fill="#DBEAFE" />
    <text x="180" y="77" textAnchor="middle" fill="#2563EB" fontSize="14">👤</text>

    {/* Name input box */}
    <rect x="116" y="98" width="128" height="24" rx="6" fill="#F8FAFC" stroke="#2563EB" strokeWidth="1.5" />
    <text x="124" y="114" fill="#0F172A" fontSize="10" fontWeight="bold">Rahul (Son)</text>

    {/* Phone input box */}
    <rect x="116" y="130" width="128" height="24" rx="6" fill="#F8FAFC" stroke="#2563EB" strokeWidth="1.5" />
    <text x="124" y="146" fill="#0F172A" fontSize="10" fontWeight="bold">+91 98765 43210</text>
  </svg>
);

const Step5SaveContactIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* Header with Save button highlighted */}
    <rect x="106" y="25" width="148" height="32" fill="#F8FAFC" stroke="#E2E8F0" />
    <text x="120" y="45" fill="#64748B" fontSize="10">Cancel</text>
    
    {/* Highlighted Save button */}
    <rect x="200" y="30" width="48" height="22" rx="11" fill="#16A34A" />
    <text x="224" y="45" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">Save</text>
    <circle cx="224" cy="41" r="16" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />

    {/* Contact Card Saved View */}
    <circle cx="180" cy="85" r="20" fill="#DCFCE7" />
    <text x="180" y="91" textAnchor="middle" fill="#15803D" fontSize="18" fontWeight="bold">R</text>
    <text x="180" y="120" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="bold">Rahul (Son)</text>
    <text x="180" y="136" textAnchor="middle" fill="#475569" fontSize="10">+91 98765 43210</text>
  </svg>
);

export const SaveContactTutorial: React.FC<SaveContactTutorialProps> = ({ onOpenCallSaathi }) => {
  const navigate = useNavigate();

  const steps = [
    {
      step: 1,
      title: 'Open the Phone App',
      description: 'Open the Phone application from your home screen.',
      detail: 'Look for the green or blue telephone icon on your main screen and tap it gently once.',
      illustration: <Step1PhoneAppIllustration />
    },
    {
      step: 2,
      title: 'Open Contacts',
      description: 'Tap the Contacts tab if it is not already selected.',
      detail: 'At the bottom or top of the Phone app, tap the Contacts option to see your contact list.',
      illustration: <Step2ContactsTabIllustration />
    },
    {
      step: 3,
      title: 'Tap the "+" Button',
      description: 'Tap the + or Add Contact button.',
      detail: 'Look for the plus (+) symbol or a button that says "Create New Contact".',
      illustration: <Step3PlusButtonIllustration />
    },
    {
      step: 4,
      title: 'Enter Contact Details',
      description: "Type the person's Name and Phone Number.",
      detail: "Tap the Name box to type their name, then tap the Phone box to enter their 10-digit number.",
      illustration: <Step4EnterDetailsIllustration />
    },
    {
      step: 5,
      title: 'Save the Contact',
      description: 'Tap Save.',
      detail: 'Press the Save button (usually at the top right corner). The contact will now be saved in your phone.',
      illustration: <Step5SaveContactIllustration />
    }
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        
        {/* Top Back Navigation */}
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
          <div className="w-20 h-20 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto shadow-xs border border-orange-200">
            <UserPlus size={40} strokeWidth={2.2} />
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            How to Save a New Contact
          </h1>

          <p className="text-slate-600 text-lg sm:text-xl font-normal leading-relaxed">
            Save your family, friends, and important phone numbers so you can call them easily.
          </p>
        </div>

        {/* Introduction Card */}
        <div className="bg-orange-50/80 border-2 border-orange-200/80 rounded-[2rem] p-6 sm:p-7 space-y-4 shadow-2xs">
          <div className="flex items-center gap-2.5 text-orange-950 font-black text-xl sm:text-2xl">
            <Sparkles size={26} className="text-orange-600" />
            <h2>What You&apos;ll Learn</h2>
          </div>

          <p className="text-orange-900 text-base sm:text-lg font-medium">
            In this lesson, you will learn how to:
          </p>

          <ul className="space-y-3 pt-1">
            {[
              "Open your phone's address book",
              "Add a new contact name and phone number",
              "Save the details securely",
              "Find your saved contact anytime"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-orange-950 text-base sm:text-lg font-bold leading-relaxed">
                <span className="p-1 bg-orange-200/80 text-orange-800 rounded-full shrink-0 mt-0.5">
                  <CheckCircle2 size={18} strokeWidth={2.5} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Step-by-step cards */}
        <div className="space-y-8 sm:space-y-10 pt-2">
          {steps.map((s) => (
            <div 
              key={s.step} 
              className="bg-white rounded-[2rem] sm:rounded-[2.5rem] border-2 border-slate-200 overflow-hidden shadow-xs hover:border-slate-300 transition-all"
            >
              {/* Step Banner */}
              <div className="bg-slate-50 border-b border-slate-200/80 px-6 py-4 flex items-center gap-3">
                <span className="w-10 h-10 bg-[#F3A470] text-white rounded-xl flex items-center justify-center font-black text-xl shadow-2xs">
                  {s.step}
                </span>
                <span className="text-xl font-extrabold text-[#0F172A]">
                  Step {s.step}
                </span>
              </div>

              {/* Step Content */}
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

                {/* Illustration */}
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
            <Sparkles size={28} className="text-orange-600" />
            <h2>Helpful Tips</h2>
          </div>

          <div className="space-y-3">
            {[
              "Double-check the phone number before saving.",
              "Include the person's name so you can identify them easily.",
              "You can edit contacts later if needed."
            ].map((tip, idx) => (
              <div 
                key={idx} 
                className="flex items-start gap-3.5 p-4 sm:p-5 bg-orange-50/80 border border-orange-200/80 rounded-2xl sm:rounded-3xl shadow-2xs"
              >
                <div className="p-1 bg-orange-100 text-orange-700 rounded-full shrink-0 mt-0.5">
                  <CheckCircle2 size={20} strokeWidth={2.5} />
                </div>
                <p className="text-orange-950 font-semibold text-base sm:text-lg leading-relaxed">
                  {tip}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Safety Reminder */}
        <section className="bg-emerald-50 border-2 border-emerald-200/90 rounded-[2rem] p-6 sm:p-8 space-y-3 shadow-2xs">
          <div className="flex items-center gap-3 text-emerald-950 font-extrabold text-xl sm:text-2xl">
            <UserCheck size={28} className="text-emerald-700" />
            <h2>Stay Organized</h2>
          </div>
          <p className="text-emerald-900 text-base sm:text-lg font-medium leading-relaxed">
            Saving contacts with clear names (like &quot;Doctor&quot;, &quot;Son Rahul&quot;, or &quot;Grocery Store&quot;) helps you find them instantly when you need help.
          </p>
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
