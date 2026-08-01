import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Heart, 
  Phone, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  ExternalLink, 
  ShieldCheck, 
  FileText,
  Building2,
  AlertTriangle,
  UserCheck,
  CreditCard
} from 'lucide-react';

interface AyushmanBharatCardTutorialProps {
  onOpenCallSaathi: () => void;
}

// SVG Step Illustrations
const Step1Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="70" y="20" width="220" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
    
    {/* Portal Header Bar */}
    <rect x="70" y="20" width="220" height="38" fill="#15803D" />
    <text x="180" y="44" textAnchor="middle" fill="white" fontSize="12" fontWeight="black">beneficiary.nha.gov.in</text>

    {/* National Health Authority Logo Mockup */}
    <rect x="85" y="70" width="190" height="50" rx="10" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" />
    <text x="180" y="92" textAnchor="middle" fill="#14532D" fontSize="12" fontWeight="extrabold">Ayushman Bharat PM-JAY</text>
    <text x="180" y="108" textAnchor="middle" fill="#166534" fontSize="10" fontWeight="bold">Government of India Official Portal</text>

    {/* Visit Button */}
    <rect x="110" y="135" width="140" height="36" rx="10" fill="#16A34A" />
    <text x="180" y="158" textAnchor="middle" fill="white" fontSize="12" fontWeight="extrabold">Visit Portal ➔</text>

    <circle cx="180" cy="153" r="24" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step2Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="70" y="20" width="220" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

    <text x="180" y="45" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="extrabold">Ayushman Portal Login</text>

    {/* Login Tabs */}
    <rect x="90" y="70" width="85" height="40" rx="10" fill="#16A34A" />
    <text x="132" y="94" textAnchor="middle" fill="white" fontSize="11" fontWeight="extrabold">Beneficiary</text>

    <rect x="185" y="70" width="85" height="40" rx="10" fill="#F1F5F9" />
    <text x="227" y="94" textAnchor="middle" fill="#64748B" fontSize="11" fontWeight="bold">Operator</text>

    {/* Highlight circle on Beneficiary Login */}
    <circle cx="132" cy="90" r="28" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step3Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="70" y="20" width="220" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

    <text x="180" y="45" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="extrabold">Enter Mobile Number</text>

    <text x="90" y="75" fill="#475569" fontSize="10" fontWeight="bold">Mobile Number</text>
    <rect x="90" y="82" width="180" height="36" rx="8" fill="#F8FAFC" stroke="#16A34A" strokeWidth="2" />
    <text x="105" y="105" fill="#0F172A" fontSize="13" fontWeight="black">98765 43210</text>

    <rect x="120" y="135" width="120" height="34" rx="10" fill="#16A34A" />
    <text x="180" y="157" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Get OTP</text>

    <circle cx="180" cy="100" r="26" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step4Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* SMS OTP */}
    <rect x="114" y="45" width="132" height="55" rx="10" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" />
    <text x="124" y="62" fill="#14532D" fontSize="10" fontWeight="bold">💬 NHA SMS</text>
    <text x="124" y="80" fill="#0F172A" fontSize="12" fontWeight="black">OTP is: 4 9 1 0 2 8</text>

    <text x="180" y="122" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="bold">Enter Received OTP</text>
    <rect x="118" y="132" width="124" height="32" rx="6" fill="#F8FAFC" stroke="#16A34A" strokeWidth="2" />
    <text x="180" y="153" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="black">4 9 1 0 2 8</text>
  </svg>
);

const Step5Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="70" y="20" width="220" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

    <text x="180" y="45" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="extrabold">Search Eligibility</text>

    <text x="90" y="70" fill="#475569" fontSize="9" fontWeight="bold">Search By</text>
    <rect x="90" y="76" width="180" height="26" rx="6" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.5" />
    <text x="100" y="93" fill="#14532D" fontSize="10" fontWeight="extrabold">Aadhaar Number / Ration Card</text>

    <text x="90" y="118" fill="#475569" fontSize="9" fontWeight="bold">Enter Aadhaar Number</text>
    <rect x="90" y="124" width="180" height="26" rx="6" fill="#F8FAFC" stroke="#16A34A" strokeWidth="1.5" />
    <text x="100" y="141" fill="#0F172A" fontSize="10" fontWeight="bold">5421 - 8901 - 2345</text>

    <circle cx="180" cy="90" r="20" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step6Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="70" y="20" width="220" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

    <text x="180" y="45" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="extrabold">Verification Result</text>

    {/* Eligible Badge */}
    <rect x="85" y="65" width="190" height="50" rx="10" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2" />
    <text x="180" y="87" textAnchor="middle" fill="#14532D" fontSize="12" fontWeight="extrabold">✓ Eligible for PM-JAY</text>
    <text x="180" y="103" textAnchor="middle" fill="#166534" fontSize="10" fontWeight="bold">Proceed with e-KYC Verification</text>

    <rect x="110" y="135" width="140" height="36" rx="10" fill="#16A34A" />
    <text x="180" y="158" textAnchor="middle" fill="white" fontSize="12" fontWeight="extrabold">Start e-KYC ➔</text>
  </svg>
);

const Step7Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="70" y="20" width="220" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

    <text x="180" y="42" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="extrabold">e-KYC & Document Upload</text>

    <rect x="85" y="55" width="190" height="35" rx="8" fill="#F8FAFC" stroke="#16A34A" strokeWidth="1.5" />
    <text x="100" y="76" fill="#14532D" fontSize="10" fontWeight="bold">✓ Aadhaar Authentication Done</text>

    <rect x="85" y="100" width="190" height="40" rx="8" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1" />
    <text x="180" y="124" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="bold">📷 Photo / Ration Card (if requested)</text>

    <circle cx="180" cy="72" r="22" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step8Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="70" y="20" width="220" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

    <text x="180" y="50" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="extrabold">Submit Application</text>

    <rect x="100" y="80" width="160" height="48" rx="14" fill="#16A34A" />
    <text x="180" y="109" textAnchor="middle" fill="white" fontSize="15" fontWeight="black">Submit Final Form</text>

    <circle cx="180" cy="104" r="32" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step9Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    
    {/* Ayushman Bharat Card */}
    <rect x="70" y="25" width="220" height="140" rx="16" fill="#16A34A" stroke="#15803D" strokeWidth="2" />
    <rect x="70" y="25" width="220" height="35" rx="16" fill="#065F46" />
    <text x="180" y="48" textAnchor="middle" fill="white" fontSize="11" fontWeight="black">AYUSHMAN BHARAT CARD</text>

    {/* Card Details */}
    <rect x="85" y="70" width="35" height="45" rx="6" fill="#E2E8F0" />
    <text x="102" y="97" textAnchor="middle" fontSize="16">👴</text>
    <text x="130" y="82" fill="white" fontSize="11" fontWeight="extrabold">RAMESH SHARMA</text>
    <text x="130" y="96" fill="#DCFCE7" fontSize="9" fontWeight="bold">PM-JAY ID: 9081-2345-6789</text>
    <text x="130" y="110" fill="#DCFCE7" fontSize="9" fontWeight="bold">Cover: ₹5,00,000 / Family</text>

    {/* Download Button */}
    <rect x="110" y="174" width="140" height="34" rx="10" fill="#0F172A" />
    <text x="180" y="196" textAnchor="middle" fill="white" fontSize="11" fontWeight="extrabold">📥 Download Card</text>
  </svg>
);

export const AyushmanBharatCardTutorial: React.FC<AyushmanBharatCardTutorialProps> = ({ onOpenCallSaathi }) => {
  const navigate = useNavigate();

  const benefits = [
    {
      title: 'Cashless Treatment',
      desc: 'Receive cashless treatment at empanelled hospitals.',
      icon: '🏥'
    },
    {
      title: 'Health Insurance Cover',
      desc: 'Coverage of up to ₹5 lakh per eligible family under PM-JAY guidelines.',
      icon: '💰'
    },
    {
      title: 'Covers Major Treatments',
      desc: 'Includes hospitalization, surgeries, and many secondary and tertiary medical treatments.',
      icon: '🩺'
    },
    {
      title: 'Nationwide Access',
      desc: 'Use the card at empanelled hospitals across India.',
      icon: '🌍'
    },
    {
      title: 'Senior Citizen Coverage',
      desc: 'Senior citizens aged 70 years and above are eligible under the expanded scheme, subject to government guidelines.',
      icon: '👴'
    }
  ];

  const documents = [
    'Aadhaar Card',
    'Aadhaar-linked Mobile Number',
    'Ration Card (if applicable)',
    'Other supporting documents if requested during verification'
  ];

  const steps = [
    {
      step: 1,
      title: 'Visit the official Ayushman Bharat Beneficiary Portal',
      description: 'Go to the official government PM-JAY portal.',
      detail: 'Open your browser and visit beneficiary.nha.gov.in',
      hasOfficialLink: true,
      officialLink: 'https://beneficiary.nha.gov.in',
      officialLinkLabel: 'Visit Official Website',
      illustration: <Step1Illustration />
    },
    {
      step: 2,
      title: 'Click "Beneficiary Login"',
      description: 'Select the Beneficiary login option on the portal homepage.',
      detail: 'Ensure "Beneficiary" tab is selected before proceeding with mobile login.',
      illustration: <Step2Illustration />
    },
    {
      step: 3,
      title: 'Enter your mobile number',
      description: 'Provide your active mobile phone number.',
      detail: 'Type your 10-digit mobile number and click Get OTP.',
      illustration: <Step3Illustration />
    },
    {
      step: 4,
      title: 'Verify using the OTP received on your registered mobile number',
      description: 'Check your mobile SMS for the 6-digit OTP code.',
      detail: 'Enter the 6-digit verification code sent by NHA.',
      illustration: <Step4Illustration />
    },
    {
      step: 5,
      title: 'Search using your Aadhaar number or other identification details',
      description: 'Search to check your scheme eligibility.',
      detail: 'Select your state, scheme (PM-JAY), and enter your 12-digit Aadhaar number.',
      illustration: <Step5Illustration />
    },
    {
      step: 6,
      title: 'If eligible, complete the verification process',
      description: 'Verify your identity details on screen.',
      detail: 'Review family details and click e-KYC to authenticate.',
      illustration: <Step6Illustration />
    },
    {
      step: 7,
      title: 'Upload or verify the required documents',
      description: 'Authenticate using Aadhaar OTP or upload requested document copies.',
      detail: 'Complete OTP verification or upload clear copies if requested.',
      illustration: <Step7Illustration />
    },
    {
      step: 8,
      title: 'Submit your application',
      description: 'Submit your completed application for official approval.',
      detail: 'Review details carefully and tap "Submit".',
      illustration: <Step8Illustration />
    },
    {
      step: 9,
      title: 'After approval, download or print your Ayushman Bharat Health Card',
      description: 'Download your official digital Ayushman Card.',
      detail: 'Once approved, tap the download button to save or print your Ayushman Card PDF.',
      illustration: <Step9Illustration />
    }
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
          
          <span className="text-xs sm:text-sm font-extrabold bg-teal-100 text-teal-800 px-3 py-1 rounded-full border border-teal-200">
            Government Health Schemes
          </span>
        </div>
      </div>

      <div className="max-w-xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        {/* Title Header */}
        <div className="text-center space-y-4 pt-2">
          <div className="w-20 h-20 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center mx-auto shadow-xs border border-teal-200">
            <Heart size={40} strokeWidth={2.2} />
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Ayushman Bharat Health Card (PM-JAY)
          </h1>

          <p className="text-slate-600 text-lg sm:text-xl font-normal leading-relaxed">
            Understand the Ayushman Bharat Health Card, learn who is eligible, discover its benefits, and apply online through the official government portal.
          </p>
        </div>

        {/* Section 1 — What is Ayushman Bharat? */}
        <section className="bg-white rounded-[2rem] sm:rounded-[2.5rem] border-2 border-slate-200 p-6 sm:p-8 space-y-4 shadow-xs">
          <div className="flex items-center gap-3 text-teal-950 font-extrabold text-2xl">
            <span className="p-2.5 bg-teal-100 text-teal-800 rounded-2xl">
              <ShieldCheck size={28} />
            </span>
            <h2>What is Ayushman Bharat?</h2>
          </div>

          <div className="space-y-3 text-slate-700 text-base sm:text-lg leading-relaxed font-normal pt-1">
            <p>
              The <strong>Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY)</strong> is a Government of India healthcare scheme that provides eligible beneficiaries with cashless treatment at empanelled government and private hospitals across India.
            </p>
            <p className="bg-teal-50 border border-teal-200 p-4 rounded-2xl text-teal-950 font-semibold">
              Eligible senior citizens aged <strong>70 years and above</strong> can also receive benefits under the expanded scheme and obtain an Ayushman Bharat Health Card.
            </p>
          </div>
        </section>

        {/* Section 2 — Benefits */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            <Sparkles size={28} className="text-teal-600" />
            <h2>Scheme Benefits</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {benefits.map((b, idx) => (
              <div key={idx} className="bg-white border-2 border-teal-100 p-5 rounded-3xl space-y-2 shadow-2xs hover:border-teal-200 transition-all">
                <div className="text-3xl">{b.icon}</div>
                <h3 className="text-lg font-extrabold text-slate-900">{b.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3 — Eligibility */}
        <section className="bg-teal-50/80 border-2 border-teal-200/80 rounded-[2rem] p-6 sm:p-8 space-y-4 shadow-2xs">
          <div className="flex items-center gap-3 text-teal-950 font-extrabold text-2xl">
            <UserCheck size={30} className="text-teal-700" />
            <h2>Eligibility Criteria</h2>
          </div>

          <ul className="space-y-3 pt-1">
            {[
              "Families covered under PM-JAY guidelines.",
              "Senior citizens aged 70 years and above under the expanded eligibility announced by the Government of India."
            ].map((elig, idx) => (
              <li key={idx} className="flex items-start gap-3.5 p-4 bg-white border border-teal-200/80 rounded-2xl shadow-2xs">
                <span className="p-1 bg-teal-100 text-teal-800 rounded-full shrink-0 mt-0.5">
                  <CheckCircle2 size={20} strokeWidth={2.5} />
                </span>
                <p className="text-teal-950 font-bold text-base sm:text-lg leading-relaxed">
                  {elig}
                </p>
              </li>
            ))}
          </ul>

          <p className="text-xs sm:text-sm text-teal-900 font-medium italic pt-1">
            Note: Always verify your eligibility using the official portal before applying.
          </p>
        </section>

        {/* Section 4 — Documents Required */}
        <section className="bg-white rounded-[2rem] sm:rounded-[2.5rem] border-2 border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs">
          <div className="flex items-center gap-3 text-teal-950 font-extrabold text-2xl">
            <span className="p-2.5 bg-teal-100 text-teal-800 rounded-2xl">
              <FileText size={28} />
            </span>
            <h2>Documents Required</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {documents.map((doc, idx) => (
              <div key={idx} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center gap-3">
                <span className="text-teal-600 font-extrabold text-xl">✔</span>
                <span className="text-slate-800 font-bold text-base">{doc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5 — How to Apply */}
        <section className="space-y-6 pt-2">
          <div className="flex items-center gap-2.5 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            <Sparkles size={28} className="text-teal-600" />
            <h2>How to Apply</h2>
          </div>

          <div className="space-y-8 sm:space-y-10">
            {steps.map((s) => (
              <div 
                key={s.step} 
                className="bg-white rounded-[2rem] sm:rounded-[2.5rem] border-2 border-slate-200 overflow-hidden shadow-xs hover:border-slate-300 transition-all"
              >
                {/* Step Banner */}
                <div className="bg-slate-50 border-b border-slate-200/80 px-6 py-4 flex items-center gap-3">
                  <span className="w-10 h-10 bg-teal-600 text-white rounded-xl flex items-center justify-center font-black text-xl shadow-2xs">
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

                    {/* Official Website Button */}
                    {s.hasOfficialLink && (
                      <div className="pt-3">
                        <a
                          href={s.officialLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-extrabold py-3.5 px-6 rounded-2xl text-lg sm:text-xl shadow-md transition-all focus:outline-none focus:ring-4 focus:ring-emerald-200"
                        >
                          <span>{s.officialLinkLabel}</span>
                          <ExternalLink size={22} />
                        </a>
                        <p className="text-xs sm:text-sm text-slate-500 mt-2 font-medium">
                          Opens official NHA portal in a new tab (https://beneficiary.nha.gov.in)
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Illustration */}
                  <div className="bg-slate-50 border-2 border-slate-200/80 rounded-3xl p-4 sm:p-6 flex items-center justify-center">
                    {s.illustration}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 6 — Find Hospitals */}
        <section className="bg-white border-2 border-slate-200 rounded-[2rem] p-6 sm:p-8 space-y-4 shadow-xs">
          <div className="flex items-center gap-3 text-slate-900 font-extrabold text-2xl">
            <Building2 size={28} className="text-teal-600" />
            <h2>Find Empanelled Hospitals</h2>
          </div>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
            Your Ayushman Bharat Health Card can be used for cashless treatment only at officially empanelled government and private hospitals.
          </p>

          <div className="pt-2">
            <a
              href="https://beneficiary.nha.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-teal-600 hover:bg-teal-700 active:scale-[0.98] text-white font-extrabold py-4 px-6 rounded-2xl sm:rounded-3xl text-xl shadow-md transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-teal-200"
            >
              <span>Find Empanelled Hospitals</span>
              <ExternalLink size={22} />
            </a>
          </div>
        </section>

        {/* Helpful Tips */}
        <section className="space-y-4 pt-2">
          <div className="flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            <Sparkles size={28} className="text-teal-600" />
            <h2>Helpful Tips</h2>
          </div>

          <div className="space-y-3">
            {[
              "Carry your Ayushman Card while visiting hospitals.",
              "Also carry your Aadhaar Card for identity verification if required.",
              "Check whether the hospital is empanelled under PM-JAY before treatment.",
              "Keep your registered mobile number active to receive OTPs and updates."
            ].map((tip, idx) => (
              <div 
                key={idx} 
                className="flex items-start gap-3.5 p-4 sm:p-5 bg-teal-50/80 border border-teal-200/80 rounded-2xl sm:rounded-3xl shadow-2xs"
              >
                <div className="p-1 bg-teal-100 text-teal-800 rounded-full shrink-0 mt-0.5">
                  <CheckCircle2 size={20} strokeWidth={2.5} />
                </div>
                <p className="text-teal-950 font-semibold text-base sm:text-lg leading-relaxed">
                  {tip}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Safety Reminder */}
        <section className="bg-emerald-50 border-2 border-emerald-200 rounded-[2rem] p-6 sm:p-8 space-y-4 shadow-2xs">
          <div className="flex items-center gap-3 text-emerald-950 font-extrabold text-xl sm:text-2xl">
            <ShieldCheck size={30} className="text-emerald-700" />
            <h2>Stay Safe</h2>
          </div>

          <ul className="space-y-3">
            {[
              "Apply only through official government websites.",
              "Never pay money to unauthorized agents for registration.",
              "Never share your OTP with anyone.",
              "If you need help, visit an Ayushman Mitra help desk at an empanelled hospital."
            ].map((rule, idx) => (
              <li key={idx} className="flex items-start gap-3 text-emerald-950 text-base sm:text-lg font-bold leading-relaxed">
                <span className="text-emerald-700 font-extrabold text-lg">•</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Navigation Action Buttons */}
        <section className="space-y-4 pt-4">
          <button
            onClick={() => navigate('/')}
            className="w-full bg-teal-600 hover:bg-teal-700 active:scale-[0.98] text-white font-extrabold py-4 px-6 rounded-2xl sm:rounded-3xl text-xl shadow-md transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-teal-200"
          >
            <span>Back to Home Screen</span>
          </button>

          <button
            onClick={onOpenCallSaathi}
            className="w-full bg-white hover:bg-slate-50 border-2 border-slate-300 active:scale-[0.98] text-slate-800 font-extrabold py-4 px-6 rounded-2xl sm:rounded-3xl text-xl shadow-2xs transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-slate-200"
          >
            <Phone size={22} className="text-teal-600" fill="currentColor" />
            <span>Ask for more help</span>
          </button>
        </section>
      </div>
    </div>
  );
};
