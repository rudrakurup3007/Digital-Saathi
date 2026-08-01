import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Link, 
  Phone, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  ExternalLink,
  HelpCircle,
  CreditCard,
  FileText
} from 'lucide-react';

interface LinkAadhaarPanTutorialProps {
  onOpenCallSaathi: () => void;
}

// SVG Step Illustrations
const Step1Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="70" y="20" width="220" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
    <rect x="70" y="20" width="220" height="40" fill="#065F46" />
    <text x="180" y="45" textAnchor="middle" fill="white" fontSize="13" fontWeight="extrabold">incometax.gov.in</text>
    
    <rect x="100" y="95" width="160" height="42" rx="10" fill="#16A34A" />
    <text x="180" y="121" textAnchor="middle" fill="white" fontSize="12" fontWeight="extrabold">Visit Income Tax Portal ➔</text>
    <circle cx="180" cy="116" r="28" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step2Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="80" y="20" width="200" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
    <text x="180" y="45" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="bold">Quick Links Section</text>
    
    <rect x="95" y="75" width="170" height="65" rx="14" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
    <circle cx="125" cy="107" r="18" fill="#D1FAE5" />
    <text x="125" y="113" textAnchor="middle" fontSize="18">🔗</text>
    <text x="155" y="102" fill="#065F46" fontSize="13" fontWeight="extrabold">Link Aadhaar</text>
    <text x="155" y="118" fill="#047857" fontSize="10" fontWeight="bold">Status & Linking</text>

    <circle cx="180" cy="107" r="42" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step3Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="80" y="20" width="200" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
    
    <text x="180" y="42" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="bold">Enter PAN & Aadhaar</text>
    
    <text x="95" y="62" fill="#475569" fontSize="10" fontWeight="bold">PAN Number</text>
    <rect x="95" y="68" width="170" height="32" rx="6" fill="#F8FAFC" stroke="#9333EA" strokeWidth="1.5" />
    <text x="105" y="89" fill="#0F172A" fontSize="11" fontWeight="extrabold">ABCDE 1234 F</text>

    <text x="95" y="122" fill="#475569" fontSize="10" fontWeight="bold">Aadhaar Number</text>
    <rect x="95" y="128" width="170" height="32" rx="6" fill="#F8FAFC" stroke="#9333EA" strokeWidth="1.5" />
    <text x="105" y="149" fill="#0F172A" fontSize="11" fontWeight="extrabold">5421 8901 2345</text>

    <circle cx="180" cy="110" r="48" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step4Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="80" y="20" width="200" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
    <text x="180" y="45" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="extrabold">Verify Details</text>
    
    <rect x="95" y="60" width="170" height="90" rx="10" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.5" />
    <text x="105" y="80" fill="#166534" fontSize="10" fontWeight="bold">Name: Ramesh Kumar</text>
    <text x="105" y="98" fill="#166534" fontSize="10" fontWeight="bold">DOB: 15/08/1958</text>
    <text x="105" y="116" fill="#166534" fontSize="10" fontWeight="bold">Mobile: 98****1234</text>
    <text x="105" y="136" fill="#15803D" fontSize="9" fontWeight="extrabold">✓ Details Matched</text>

    <circle cx="180" cy="105" r="48" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step5Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="80" y="20" width="200" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
    <text x="180" y="45" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="bold">Mobile OTP Verification</text>

    <rect x="100" y="70" width="160" height="50" rx="10" fill="#F3E8FF" stroke="#9333EA" strokeWidth="1.5" />
    <text x="180" y="90" textAnchor="middle" fill="#6B21A8" fontSize="10" fontWeight="bold">SMS OTP sent to mobile</text>
    <text x="180" y="108" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="black">5 8 2 1 9 0</text>

    <circle cx="180" cy="95" r="30" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step6Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="80" y="20" width="200" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
    <text x="180" y="60" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="bold">Submit Linking Request</text>
    <rect x="100" y="90" width="160" height="48" rx="14" fill="#16A34A" />
    <text x="180" y="119" textAnchor="middle" fill="white" fontSize="15" fontWeight="extrabold">Validate & Submit</text>

    <circle cx="180" cy="114" r="32" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step7Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="80" y="20" width="200" height="180" rx="16" fill="#F0FDFA" stroke="#14B8A6" strokeWidth="2" />
    <circle cx="180" cy="65" r="24" fill="#16A34A" />
    <path d="M170 65 L177 72 L192 57" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="180" y="112" textAnchor="middle" fill="#15803D" fontSize="14" fontWeight="extrabold">Linking Successful!</text>
    <text x="180" y="132" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="bold">Your Aadhaar is now linked to PAN</text>

    <circle cx="180" cy="65" r="28" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

export const LinkAadhaarPanTutorial: React.FC<LinkAadhaarPanTutorialProps> = ({ onOpenCallSaathi }) => {
  const navigate = useNavigate();

  const steps = [
    {
      step: 1,
      title: 'Open the Income Tax e-Filing Portal',
      description: 'Visit the official Income Tax Department website.',
      detail: 'Tap the button below to visit the official e-Filing website.',
      hasOfficialLink: true,
      officialLink: 'https://www.incometax.gov.in/',
      officialLinkLabel: 'Visit Income Tax Portal',
      illustration: <Step1Illustration />
    },
    {
      step: 2,
      title: 'Click "Link Aadhaar"',
      description: 'Find "Link Aadhaar" under the Quick Links menu.',
      detail: 'On the main homepage, scroll to Quick Links and tap "Link Aadhaar".',
      illustration: <Step2Illustration />
    },
    {
      step: 3,
      title: 'Enter PAN & Aadhaar Numbers',
      description: 'Type your 10-digit PAN Card and 12-digit Aadhaar Card numbers.',
      detail: 'Type your PAN Number (e.g., ABCDE1234F) and Aadhaar Number accurately.',
      illustration: <Step3Illustration />
    },
    {
      step: 4,
      title: 'Verify your information',
      description: 'Ensure your Name, Date of Birth & Gender match on both cards.',
      detail: 'Double check that your name and details on both identity cards are identical.',
      illustration: <Step4Illustration />
    },
    {
      step: 5,
      title: 'Complete OTP verification',
      description: 'Enter the OTP sent to your registered mobile number.',
      detail: 'If prompted, enter the 6-digit OTP received via SMS to complete verification.',
      illustration: <Step5Illustration />
    },
    {
      step: 6,
      title: 'Submit the request',
      description: 'Click Validate / Link Aadhaar to submit.',
      detail: 'Tap the green button to send your linking request to the Income Tax Department.',
      illustration: <Step6Illustration />
    },
    {
      step: 7,
      title: 'Wait for confirmation',
      description: 'Look for the green successful linking message on screen.',
      detail: 'You will see a message: "Your Aadhaar-PAN linking request has been sent successfully."',
      illustration: <Step7Illustration />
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
          
          <span className="text-xs sm:text-sm font-extrabold bg-purple-100 text-purple-800 px-3 py-1 rounded-full border border-purple-200">
            Government Services
          </span>
        </div>
      </div>

      <div className="max-w-xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Title Header */}
        <div className="text-center space-y-4 pt-2">
          <div className="w-20 h-20 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto shadow-xs border border-purple-200">
            <Link size={40} strokeWidth={2.2} />
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Link Aadhaar with PAN
          </h1>

          <p className="text-slate-600 text-lg sm:text-xl font-normal leading-relaxed">
            Learn how to link your Aadhaar and PAN Card using the Income Tax Department&apos;s official website.
          </p>
        </div>

        {/* Overview Box */}
        <div className="bg-purple-50/80 border-2 border-purple-200/80 rounded-[2rem] p-6 sm:p-7 space-y-4 shadow-2xs">
          <div className="flex items-center gap-2.5 text-purple-950 font-black text-xl sm:text-2xl">
            <Sparkles size={26} className="text-purple-600" />
            <h2>What You&apos;ll Need</h2>
          </div>

          <ul className="space-y-3 pt-1">
            {[
              "10-digit PAN Card Number",
              "12-digit Aadhaar Card Number",
              "Mobile phone receiving SMS for OTP verification"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-purple-950 text-base sm:text-lg font-bold leading-relaxed">
                <span className="p-1 bg-purple-200/80 text-purple-800 rounded-full shrink-0 mt-0.5">
                  <CheckCircle2 size={18} strokeWidth={2.5} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Step-by-step Cards */}
        <div className="space-y-8 sm:space-y-10 pt-2">
          {steps.map((s) => (
            <div 
              key={s.step} 
              className="bg-white rounded-[2rem] sm:rounded-[2.5rem] border-2 border-slate-200 overflow-hidden shadow-xs hover:border-slate-300 transition-all"
            >
              {/* Step Banner */}
              <div className="bg-slate-50 border-b border-slate-200/80 px-6 py-4 flex items-center gap-3">
                <span className="w-10 h-10 bg-purple-600 text-white rounded-xl flex items-center justify-center font-black text-xl shadow-2xs">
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

                  {/* Official Link Button */}
                  {s.hasOfficialLink && (
                    <div className="pt-3">
                      <a
                        href={s.officialLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] active:scale-[0.98] text-white font-extrabold py-3.5 px-6 rounded-2xl text-lg sm:text-xl shadow-md transition-all focus:outline-none focus:ring-4 focus:ring-emerald-200"
                      >
                        <span>{s.officialLinkLabel}</span>
                        <ExternalLink size={22} />
                      </a>
                      <p className="text-xs sm:text-sm text-slate-500 mt-2 font-medium">
                        Opens official portal in a new tab (https://www.incometax.gov.in)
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

        {/* Helpful Tips Section */}
        <section className="space-y-4 pt-4">
          <div className="flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            <Sparkles size={28} className="text-purple-600" />
            <h2>Helpful Tips</h2>
          </div>

          <div className="space-y-3">
            {[
              "Ensure your name and date of birth match on both Aadhaar and PAN cards.",
              "Use only the official Income Tax website (incometax.gov.in) for PAN linking.",
              "If details do not match, update your PAN or Aadhaar card details first before linking."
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
