import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  UserCheck, 
  Phone, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Award,
  FileText,
  Building,
  User,
  Calendar,
  Layers,
  HelpCircle
} from 'lucide-react';

interface SeniorCitizenCardTutorialProps {
  onOpenCallSaathi: () => void;
}

// Section Illustrations
const CardOverviewIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    
    {/* Senior Citizen ID Card */}
    <rect x="60" y="30" width="240" height="150" rx="18" fill="#581C87" stroke="#9333EA" strokeWidth="2.5" />
    
    {/* Gold Emblem header */}
    <rect x="60" y="30" width="240" height="35" rx="16" fill="#F59E0B" />
    <text x="180" y="52" textAnchor="middle" fill="#78350F" fontSize="12" fontWeight="black">SENIOR CITIZEN IDENTITY CARD</text>

    {/* Photo Area */}
    <rect x="80" y="80" width="55" height="70" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    <circle cx="107.5" cy="103" r="14" fill="#94A3B8" />
    <path d="M88 142 Q107.5 120 127 142" fill="#64748B" />

    {/* Details */}
    <text x="150" y="95" fill="white" fontSize="13" fontWeight="black">RAMESH SHARMA</text>
    <text x="150" y="112" fill="#E9D5FF" fontSize="10" fontWeight="bold">Age: 68 Years | Male</text>
    <text x="150" y="128" fill="#E9D5FF" fontSize="10" fontWeight="bold">ID No: SC-2026-90812</text>
    <text x="150" y="144" fill="#F59E0B" fontSize="9" fontWeight="extrabold">✓ Govt Verified Senior Citizen</text>

    <circle cx="180" cy="105" r="55" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const ApplyStepsIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="70" y="20" width="220" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
    
    <text x="180" y="45" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="extrabold">Citizen Service Portal / Seva Kendra</text>
    
    <rect x="90" y="65" width="180" height="34" rx="8" fill="#F3E8FF" stroke="#9333EA" strokeWidth="1.5" />
    <text x="102" y="86" fill="#6B21A8" fontSize="11" fontWeight="bold">1. Fill Application Form</text>

    <rect x="90" y="108" width="180" height="34" rx="8" fill="#F3E8FF" stroke="#9333EA" strokeWidth="1.5" />
    <text x="102" y="129" fill="#6B21A8" fontSize="11" fontWeight="bold">2. Upload Documents</text>

    <rect x="90" y="150" width="180" height="34" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
    <text x="102" y="171" fill="#065F46" fontSize="11" fontWeight="bold">3. Submit & Get Card</text>
  </svg>
);

export const SeniorCitizenCardTutorial: React.FC<SeniorCitizenCardTutorialProps> = ({ onOpenCallSaathi }) => {
  const navigate = useNavigate();

  const benefits = [
    { title: "Easier identity verification", desc: "Serves as an official age proof across various government departments and private institutions." },
    { title: "Access to selected state welfare benefits", desc: "Helps in applying for state senior citizen pensions and welfare schemes." },
    { title: "Senior citizen support services", desc: "Priority assistance at government counters, hospitals, and citizen service centres." },
    { title: "Concessions where applicable", desc: "May simplify access to travel, healthcare, or municipal concessions depending on your state." }
  ];

  const documents = [
    { name: "Aadhaar Card", desc: "Primary identity document" },
    { name: "Address Proof", desc: "Voter ID, Electricity Bill, or Ration Card" },
    { name: "Passport-size Photograph", desc: "Recent clear color photograph" },
    { name: "Mobile Number", desc: "For application status updates" },
    { name: "Proof of Age", desc: "Aadhaar Card, Birth Certificate, or School Leaving Certificate" }
  ];

  const applySteps = [
    { step: 1, title: "Visit Official Portal or Service Centre", detail: "Visit your state government's official portal (e.g. e-District portal) or nearest Citizen Service Centre (CSC / e-Seva Kendra)." },
    { step: 2, title: "Fill in Application Form", detail: "Complete the Senior Citizen ID Card application form with your personal details, address, and mobile number." },
    { step: 3, title: "Upload or Submit Documents", detail: "Attach or upload your Aadhaar card, proof of address, age proof, and passport-size photo." },
    { step: 4, title: "Submit Your Application", detail: "Verify all entered details and submit your application online or at the counter." },
    { step: 5, title: "Wait for Verification & Approval", detail: "Local government authorities will verify your details and issue your Senior Citizen Card upon approval." }
  ];

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      {/* Top Navigation */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-2xs">
        <div className="max-w-xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-slate-700 hover:text-slate-900 font-bold text-base py-1.5 px-3 rounded-xl hover:bg-slate-100 transition-all active:scale-95"
            aria-label="Go back"
          >
            <ArrowLeft size={20} />
            <span>Back</span>
          </button>
          
          <span className="text-xs sm:text-sm font-extrabold bg-purple-100 text-purple-800 px-3 py-1 rounded-full border border-purple-200">
            Government Services
          </span>
        </div>
      </div>

      <div className="max-w-xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        {/* Title Header */}
        <div className="text-center space-y-4 pt-2">
          <div className="w-20 h-20 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto shadow-xs border border-purple-200">
            <UserCheck size={40} strokeWidth={2.2} />
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Senior Citizen Card Guide
          </h1>

          <p className="text-slate-600 text-lg sm:text-xl font-normal leading-relaxed">
            Learn what a Senior Citizen Card is, its benefits, eligibility, and how to apply.
          </p>
        </div>

        {/* Section 1: What is a Senior Citizen Card? */}
        <section className="bg-white rounded-[2rem] sm:rounded-[2.5rem] border-2 border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs">
          <div className="flex items-center gap-3 text-purple-950 font-extrabold text-2xl">
            <span className="p-2 bg-purple-100 text-purple-700 rounded-xl">
              <Award size={28} />
            </span>
            <h2>What is a Senior Citizen Card?</h2>
          </div>

          <p className="text-slate-700 text-lg sm:text-xl leading-relaxed font-normal">
            A Senior Citizen Card is an official identity card issued by state governments or local authorities in India to citizens aged 60 years and above. It helps senior citizens easily prove their age and access welfare benefits.
          </p>

          <p className="text-slate-600 text-base leading-relaxed font-medium bg-slate-50 p-4 rounded-2xl border border-slate-200">
            📌 <em>Note: Availability, application process, and specific card benefits vary by state.</em>
          </p>

          <div className="bg-slate-50 border-2 border-slate-200/80 rounded-3xl p-4 sm:p-6 flex items-center justify-center">
            <CardOverviewIllustration />
          </div>
        </section>

        {/* Section 2: Benefits */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            <Sparkles size={28} className="text-purple-600" />
            <h2>Key Benefits</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {benefits.map((b, idx) => (
              <div key={idx} className="bg-white border-2 border-purple-100 p-5 rounded-3xl space-y-2 shadow-2xs hover:border-purple-200 transition-all">
                <div className="p-2.5 bg-purple-50 text-purple-700 rounded-2xl w-fit">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">{b.title}</h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Eligibility */}
        <section className="bg-purple-50/80 border-2 border-purple-200/80 rounded-[2rem] p-6 sm:p-8 space-y-4 shadow-2xs">
          <div className="flex items-center gap-3 text-purple-950 font-extrabold text-2xl">
            <User size={30} className="text-purple-700" />
            <h2>Eligibility Criteria</h2>
          </div>

          <ul className="space-y-3 pt-2">
            {[
              "Must be an Indian Citizen",
              "Must be 60 years of age or above",
              "Resident of the issuing state (state-specific rules apply)"
            ].map((elig, idx) => (
              <li key={idx} className="flex items-start gap-3.5 p-4 bg-white border border-purple-200/80 rounded-2xl shadow-2xs">
                <span className="p-1 bg-purple-100 text-purple-800 rounded-full shrink-0 mt-0.5">
                  <CheckCircle2 size={20} strokeWidth={2.5} />
                </span>
                <p className="text-purple-950 font-bold text-base sm:text-lg leading-relaxed">
                  {elig}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Section 4: Documents Required */}
        <section className="bg-white rounded-[2rem] sm:rounded-[2.5rem] border-2 border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs">
          <div className="flex items-center gap-3 text-purple-950 font-extrabold text-2xl">
            <span className="p-2 bg-purple-100 text-purple-700 rounded-xl">
              <FileText size={28} />
            </span>
            <h2>Documents Required</h2>
          </div>

          <div className="space-y-3">
            {documents.map((doc, idx) => (
              <div key={idx} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">{doc.name}</h3>
                  <p className="text-slate-600 text-sm font-medium">{doc.desc}</p>
                </div>
                <span className="text-emerald-600 font-extrabold text-xl">✓</span>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: How to Apply */}
        <section className="bg-white rounded-[2rem] sm:rounded-[2.5rem] border-2 border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex items-center gap-3 text-purple-950 font-extrabold text-2xl">
            <span className="p-2 bg-purple-100 text-purple-700 rounded-xl">
              <Building size={28} />
            </span>
            <h2>How to Apply</h2>
          </div>

          <div className="bg-slate-50 border-2 border-slate-200/80 rounded-3xl p-4 sm:p-6 flex items-center justify-center">
            <ApplyStepsIllustration />
          </div>

          <div className="space-y-4 pt-2">
            {applySteps.map((st) => (
              <div key={st.step} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-start gap-3.5">
                <span className="w-8 h-8 bg-purple-600 text-white rounded-xl flex items-center justify-center font-black text-base shrink-0">
                  {st.step}
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">{st.title}</h3>
                  <p className="text-slate-600 text-base leading-relaxed">{st.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 6: Helpful Tips */}
        <section className="space-y-4 pt-2">
          <div className="flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            <Sparkles size={28} className="text-purple-600" />
            <h2>Helpful Tips</h2>
          </div>

          <div className="space-y-3">
            {[
              "Check your state government's official e-District or Social Welfare website for specific state eligibility rules.",
              "Apply only through official government portals or authorized citizen service centres (CSC).",
              "Keep physical and digital copies of all submitted documents for your records."
            ].map((tip, idx) => (
              <div 
                key={idx} 
                className="flex items-start gap-3.5 p-4 sm:p-5 bg-purple-50/80 border border-purple-200/80 rounded-2xl sm:rounded-3xl shadow-2xs"
              >
                <div className="p-1 bg-purple-100 text-purple-700 rounded-full shrink-0 mt-0.5">
                  <CheckCircle2 size={20} strokeWidth={2.5} />
                </div>
                <p className="text-purple-950 font-semibold text-base sm:text-lg leading-relaxed">
                  {tip}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Navigation Action Buttons */}
        <section className="space-y-4 pt-4">
          <button
            onClick={() => navigate('/')}
            className="w-full bg-purple-600 hover:bg-purple-700 active:scale-[0.98] text-white font-extrabold py-4 px-6 rounded-2xl sm:rounded-3xl text-xl shadow-md transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-purple-200"
          >
            <span>Back to Home Screen</span>
          </button>

          <button
            onClick={onOpenCallSaathi}
            className="w-full bg-white hover:bg-slate-50 border-2 border-slate-300 active:scale-[0.98] text-slate-800 font-extrabold py-4 px-6 rounded-2xl sm:rounded-3xl text-xl shadow-2xs transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-slate-200"
          >
            <Phone size={22} className="text-purple-600" fill="currentColor" />
            <span>Ask for more help</span>
          </button>
        </section>

      </div>
    </div>
  );
};
