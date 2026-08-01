import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Home, 
  Phone, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  ExternalLink,
  HelpCircle,
  FileCheck,
  Building,
  Upload
} from 'lucide-react';

interface UpdateAadhaarAddressTutorialProps {
  onOpenCallSaathi: () => void;
}

// Step Illustrations
const Step1Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="70" y="20" width="220" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
    <rect x="70" y="20" width="220" height="40" fill="#581C87" />
    <text x="180" y="45" textAnchor="middle" fill="white" fontSize="13" fontWeight="extrabold">myaadhaar.uidai.gov.in</text>
    <rect x="110" y="100" width="140" height="42" rx="10" fill="#16A34A" />
    <text x="180" y="126" textAnchor="middle" fill="white" fontSize="13" fontWeight="bold">Visit myAadhaar ➔</text>
    <circle cx="180" cy="121" r="28" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step2Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="80" y="20" width="200" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
    <text x="180" y="50" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="extrabold">Login to myAadhaar</text>
    <rect x="100" y="70" width="160" height="34" rx="8" fill="#F8FAFC" stroke="#9333EA" strokeWidth="1.5" />
    <text x="180" y="92" textAnchor="middle" fill="#0F172A" fontSize="12">Enter Aadhaar No.</text>
    <rect x="100" y="120" width="160" height="36" rx="8" fill="#16A34A" />
    <text x="180" y="143" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Login with OTP</text>
    <circle cx="180" cy="138" r="24" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step3Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="80" y="20" width="200" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
    <text x="180" y="50" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="extrabold">Services Dashboard</text>
    
    <rect x="95" y="75" width="170" height="70" rx="14" fill="#F3E8FF" stroke="#9333EA" strokeWidth="2" />
    <circle cx="125" cy="110" r="18" fill="#E9D5FF" />
    <text x="125" y="116" textAnchor="middle" fontSize="18">🏠</text>
    <text x="155" y="104" fill="#6B21A8" fontSize="13" fontWeight="extrabold">Address</text>
    <text x="155" y="120" fill="#6B21A8" fontSize="13" fontWeight="extrabold">Update</text>

    <circle cx="180" cy="110" r="42" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step4Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="80" y="20" width="200" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
    <text x="180" y="45" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="bold">Enter New Address</text>
    <rect x="95" y="60" width="170" height="30" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
    <text x="105" y="79" fill="#64748B" fontSize="10">House No. / Flat No.</text>
    <rect x="95" y="100" width="170" height="30" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
    <text x="105" y="119" fill="#64748B" fontSize="10">Street / Area / Locality</text>
    <rect x="95" y="140" width="170" height="30" rx="6" fill="#F8FAFC" stroke="#9333EA" strokeWidth="2" />
    <text x="105" y="159" fill="#0F172A" fontSize="10" fontWeight="bold">Pincode: 110001</text>
    <circle cx="180" cy="155" r="22" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step5Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="80" y="20" width="200" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
    <text x="180" y="45" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="bold">Upload Valid Address Proof</text>
    
    <rect x="95" y="60" width="170" height="60" rx="10" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
    <text x="180" y="88" textAnchor="middle" fill="#9333EA" fontSize="12" fontWeight="bold">📤 Upload Document (PDF/JPG)</text>
    <text x="180" y="106" textAnchor="middle" fill="#64748B" fontSize="9">Electricity Bill, Passport, Bank Passbook</text>

    <circle cx="180" cy="90" r="34" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step6Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="80" y="20" width="200" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
    <text x="180" y="45" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="extrabold">Review Details</text>
    <rect x="95" y="60" width="170" height="85" rx="10" fill="#F3E8FF" stroke="#9333EA" strokeWidth="1" />
    <text x="105" y="80" fill="#6B21A8" fontSize="10" fontWeight="bold">New Address:</text>
    <text x="105" y="98" fill="#0F172A" fontSize="10">House 42, Green Park Extension</text>
    <text x="105" y="114" fill="#0F172A" fontSize="10">New Delhi - 110016</text>
    <text x="105" y="130" fill="#16A34A" fontSize="9" fontWeight="bold">✓ Document Uploaded</text>

    <circle cx="180" cy="102" r="48" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step7Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="80" y="20" width="200" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
    <text x="180" y="60" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="bold">Submit Application</text>
    <rect x="100" y="90" width="160" height="48" rx="14" fill="#16A34A" />
    <text x="180" y="119" textAnchor="middle" fill="white" fontSize="15" fontWeight="extrabold">Submit Request</text>

    <circle cx="180" cy="114" r="32" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step8Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="80" y="20" width="200" height="180" rx="16" fill="#F0FDFA" stroke="#14B8A6" strokeWidth="2" />
    <circle cx="180" cy="60" r="22" fill="#16A34A" />
    <path d="M171 60 L177 66 L190 53" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <text x="180" y="102" textAnchor="middle" fill="#15803D" fontSize="13" fontWeight="extrabold">Request Submitted!</text>
    <rect x="95" y="118" width="170" height="42" rx="10" fill="#FFFFFF" stroke="#9333EA" strokeWidth="1.5" />
    <text x="180" y="134" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="bold">Service Request Number (SRN)</text>
    <text x="180" y="150" textAnchor="middle" fill="#9333EA" fontSize="12" fontWeight="black">S109843219087</text>

    <circle cx="180" cy="139" r="26" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

export const UpdateAadhaarAddressTutorial: React.FC<UpdateAadhaarAddressTutorialProps> = ({ onOpenCallSaathi }) => {
  const navigate = useNavigate();

  const steps = [
    {
      step: 1,
      title: 'Open the myAadhaar Portal',
      description: 'Visit the official myAadhaar web portal.',
      detail: 'Tap the button below to go directly to the official government portal.',
      hasOfficialLink: true,
      officialLink: 'https://myaadhaar.uidai.gov.in/',
      officialLinkLabel: 'Visit myAadhaar',
      illustration: <Step1Illustration />
    },
    {
      step: 2,
      title: 'Login using Aadhaar & OTP',
      description: 'Click Login and enter your Aadhaar number.',
      detail: 'Enter your 12-digit Aadhaar number, complete captcha, and enter the OTP received on your phone.',
      illustration: <Step2Illustration />
    },
    {
      step: 3,
      title: 'Choose "Address Update"',
      description: 'Select the Address Update service.',
      detail: 'Look for "Address Update" or "Update Aadhaar Online" on your screen.',
      illustration: <Step3Illustration />
    },
    {
      step: 4,
      title: 'Enter your new address carefully',
      description: 'Fill in all address fields.',
      detail: 'Include your House No., Street, Landmark, Area, Pin Code, Village/City, and State.',
      illustration: <Step4Illustration />
    },
    {
      step: 5,
      title: 'Upload a valid Proof of Address document',
      description: 'Upload a clear photo or PDF of your supporting document.',
      detail: 'Acceptable valid proof documents include:',
      proofList: [
        "Electricity Bill (last 3 months)",
        "Water Bill / Gas Bill",
        "Passport",
        "Bank Passbook / Statement",
        "Driving Licence / Voter ID"
      ],
      illustration: <Step5Illustration />
    },
    {
      step: 6,
      title: 'Review all details',
      description: 'Check spelling and pin code carefully.',
      detail: 'Ensure your entered address matches your uploaded document exactly.',
      illustration: <Step6Illustration />
    },
    {
      step: 7,
      title: 'Submit your request',
      description: 'Click Submit to send your address update request.',
      detail: 'Follow any payment steps if applicable (usually a small nominal fee of ₹50).',
      illustration: <Step7Illustration />
    },
    {
      step: 8,
      title: 'Save your SRN Number',
      description: 'Keep your Service Request Number (SRN) safe.',
      detail: 'Your SRN (e.g., S123456789) allows you to check your address update status online anytime.',
      illustration: <Step8Illustration />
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
            <Home size={40} strokeWidth={2.2} />
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Update Your Aadhaar Address Online
          </h1>

          <p className="text-slate-600 text-lg sm:text-xl font-normal leading-relaxed">
            Learn how to update your residential address online using the official UIDAI portal.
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
              "12-digit Aadhaar Number & Mobile linked for OTP",
              "Valid Proof of Address document (PDF or clear image)",
              "Active internet connection"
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

                  {/* List of documents if step 5 */}
                  {s.proofList && (
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2 mt-3">
                      <span className="text-slate-900 font-extrabold text-base block">Valid Proof Documents:</span>
                      <ul className="space-y-1.5">
                        {s.proofList.map((doc, dIdx) => (
                          <li key={dIdx} className="text-slate-700 font-semibold text-base flex items-center gap-2">
                            <span className="text-emerald-600">✓</span> {doc}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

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
                        Opens official UIDAI portal in a new tab (https://myaadhaar.uidai.gov.in)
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
              "Ensure your uploaded document is clear, completely visible and readable.",
              "Enter the address exactly as it appears on your supporting document.",
              "Keep your Service Request Number (SRN) safely stored for future status tracking."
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
