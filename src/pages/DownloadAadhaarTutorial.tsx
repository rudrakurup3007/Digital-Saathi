import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FileText, 
  Phone, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  ExternalLink,
  HelpCircle,
  AlertTriangle,
  Download,
  Lock,
  Smartphone
} from 'lucide-react';

interface DownloadAadhaarTutorialProps {
  onOpenCallSaathi: () => void;
}

// SVG Illustrations for steps
const Step1Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="80" y="20" width="200" height="180" rx="20" fill="#0F172A" />
    <rect x="86" y="30" width="188" height="160" rx="14" fill="#FFFFFF" />
    
    {/* Browser Bar */}
    <rect x="86" y="30" width="188" height="32" fill="#E2E8F0" />
    <circle cx="102" cy="46" r="4" fill="#EF4444" />
    <circle cx="114" cy="46" r="4" fill="#F59E0B" />
    <circle cx="126" cy="46" r="4" fill="#10B981" />
    <rect x="138" y="38" width="124" height="16" rx="8" fill="#FFFFFF" />
    <text x="146" y="50" fill="#64748B" fontSize="9" fontFam="sans-serif">Chrome / Safari Browser</text>

    {/* Search Box */}
    <rect x="106" y="90" width="148" height="40" rx="12" fill="#F8FAFC" stroke="#9333EA" strokeWidth="2" />
    <text x="122" y="114" fill="#0F172A" fontSize="12" fontWeight="bold">google.com</text>

    {/* Highlight circle */}
    <circle cx="180" cy="110" r="32" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step2Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="70" y="20" width="220" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
    
    {/* UIDAI Header */}
    <rect x="70" y="20" width="220" height="40" fill="#581C87" />
    <text x="180" y="45" textAnchor="middle" fill="white" fontSize="13" fontWeight="extrabold">myaadhaar.uidai.gov.in</text>

    {/* Official Portal Banner */}
    <rect x="85" y="75" width="190" height="50" rx="12" fill="#F3E8FF" stroke="#9333EA" strokeWidth="1.5" />
    <text x="180" y="95" textAnchor="middle" fill="#6B21A8" fontSize="12" fontWeight="bold">Official Aadhaar Portal</text>
    <text x="180" y="112" textAnchor="middle" fill="#16A34A" fontSize="10" fontWeight="extrabold">✓ Secure UIDAI Website</text>

    {/* Visit Button */}
    <rect x="110" y="140" width="140" height="36" rx="10" fill="#9333EA" />
    <text x="180" y="163" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Visit myAadhaar ➔</text>

    <circle cx="180" cy="158" r="24" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step3Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="80" y="20" width="200" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

    <text x="180" y="50" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="extrabold">myAadhaar Services</text>

    {/* Download Aadhaar Tile */}
    <rect x="100" y="75" width="160" height="75" rx="16" fill="#F3E8FF" stroke="#9333EA" strokeWidth="2.5" />
    <circle cx="130" cy="112" r="18" fill="#E9D5FF" />
    <text x="130" y="118" textAnchor="middle" fontSize="18">📥</text>
    <text x="160" y="106" fill="#6B21A8" fontSize="12" fontWeight="extrabold">Download</text>
    <text x="160" y="122" fill="#6B21A8" fontSize="12" fontWeight="extrabold">Aadhaar</text>

    <circle cx="180" cy="112" r="42" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step4Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="80" y="20" width="200" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

    <text x="180" y="45" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="bold">Enter 12-Digit Aadhaar No.</text>

    {/* Aadhaar Input Box */}
    <rect x="100" y="60" width="160" height="38" rx="8" fill="#F8FAFC" stroke="#9333EA" strokeWidth="2" />
    <text x="180" y="84" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="black">5421 - 8901 - 2345</text>

    {/* Options tabs */}
    <rect x="100" y="110" width="50" height="24" rx="6" fill="#9333EA" />
    <text x="125" y="126" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold">Aadhaar</text>

    <rect x="155" y="110" width="50" height="24" rx="6" fill="#E2E8F0" />
    <text x="180" y="126" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="bold">VID</text>

    <rect x="210" y="110" width="50" height="24" rx="6" fill="#E2E8F0" />
    <text x="235" y="126" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="bold">EID</text>

    <circle cx="180" cy="79" r="28" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step5Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="80" y="20" width="200" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

    <text x="180" y="45" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="bold">Enter Security Captcha</text>

    {/* Captcha Image Mockup */}
    <rect x="110" y="60" width="140" height="40" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
    <text x="180" y="86" textAnchor="middle" fill="#92400E" fontSize="18" fontWeight="black" letterSpacing="4">X 7 K 9 M</text>

    {/* Captcha Input */}
    <rect x="110" y="115" width="140" height="38" rx="8" fill="#F8FAFC" stroke="#9333EA" strokeWidth="2" />
    <text x="180" y="139" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="bold">X7K9M</text>

    <circle cx="180" cy="134" r="26" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step6Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="80" y="20" width="200" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

    <text x="180" y="60" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="bold">Ready to Send OTP</text>

    {/* Send OTP Button */}
    <rect x="110" y="90" width="140" height="48" rx="14" fill="#16A34A" />
    <text x="180" y="119" textAnchor="middle" fill="white" fontSize="15" fontWeight="extrabold">Send OTP</text>

    <circle cx="180" cy="114" r="32" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step7Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    
    {/* Phone receiving SMS */}
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* SMS Popup */}
    <rect x="114" y="45" width="132" height="60" rx="10" fill="#F3E8FF" stroke="#9333EA" strokeWidth="1.5" />
    <text x="124" y="62" fill="#6B21A8" fontSize="10" fontWeight="bold">💬 UIDAI SMS</text>
    <text x="124" y="80" fill="#0F172A" fontSize="12" fontWeight="black">OTP is: 8 4 9 2 0 1</text>

    {/* Input OTP Boxes */}
    <text x="180" y="125" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="bold">Enter 6-digit OTP</text>
    <rect x="118" y="135" width="20" height="24" rx="4" fill="#F1F5F9" stroke="#9333EA" strokeWidth="2" />
    <rect x="142" y="135" width="20" height="24" rx="4" fill="#F1F5F9" stroke="#9333EA" strokeWidth="2" />
    <rect x="166" y="135" width="20" height="24" rx="4" fill="#F1F5F9" stroke="#9333EA" strokeWidth="2" />
    <rect x="190" y="135" width="20" height="24" rx="4" fill="#F1F5F9" stroke="#9333EA" strokeWidth="2" />
    <rect x="214" y="135" width="20" height="24" rx="4" fill="#F1F5F9" stroke="#9333EA" strokeWidth="2" />
  </svg>
);

const Step8Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="80" y="20" width="200" height="180" rx="16" fill="#F0FDFA" stroke="#14B8A6" strokeWidth="2" />

    {/* Verify & Download Button */}
    <rect x="100" y="45" width="160" height="40" rx="10" fill="#9333EA" />
    <text x="180" y="70" textAnchor="middle" fill="white" fontSize="13" fontWeight="extrabold">Verify & Download</text>

    {/* Downloaded PDF Icon */}
    <rect x="130" y="100" width="100" height="80" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
    <rect x="140" y="110" width="30" height="30" rx="6" fill="#EF4444" />
    <text x="155" y="130" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">PDF</text>
    <text x="180" y="125" fill="#0F172A" fontSize="10" fontWeight="bold">Aadhaar.pdf</text>
    <text x="180" y="142" fill="#16A34A" fontSize="9" fontWeight="bold">✓ Downloaded</text>

    <circle cx="180" cy="65" r="26" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

export const DownloadAadhaarTutorial: React.FC<DownloadAadhaarTutorialProps> = ({ onOpenCallSaathi }) => {
  const navigate = useNavigate();

  const steps = [
    {
      step: 1,
      title: 'Open your web browser',
      description: 'Open Chrome or Safari on your phone or computer.',
      detail: 'Find the Google Chrome or Safari browser icon on your phone home screen and tap it to open.',
      illustration: <Step1Illustration />
    },
    {
      step: 2,
      title: 'Visit the official UIDAI website',
      description: 'Go to the official myAadhaar web portal.',
      detail: 'Tap the button below to visit the official government website safely.',
      hasOfficialLink: true,
      officialLink: 'https://myaadhaar.uidai.gov.in/',
      officialLinkLabel: 'Visit myAadhaar',
      illustration: <Step2Illustration />
    },
    {
      step: 3,
      title: 'Click "Download Aadhaar"',
      description: 'Tap on the Download Aadhaar option.',
      detail: 'On the main dashboard, look for the tile labelled "Download Aadhaar" with an arrow/download icon and tap it.',
      illustration: <Step3Illustration />
    },
    {
      step: 4,
      title: 'Enter your Aadhaar details',
      description: 'Provide your 12-digit Aadhaar Number, VID or Enrolment ID.',
      detail: 'Type your 12-digit Aadhaar Number carefully without spaces.',
      illustration: <Step4Illustration />
    },
    {
      step: 5,
      title: 'Complete the captcha',
      description: 'Type the security letters shown on the screen.',
      detail: 'Type the captcha characters accurately (matching uppercase or lowercase letters).',
      illustration: <Step5Illustration />
    },
    {
      step: 6,
      title: 'Click "Send OTP"',
      description: 'Tap the green Send OTP button.',
      detail: 'UIDAI will send a 6-digit One-Time Password (OTP) to your Aadhaar-linked mobile number.',
      illustration: <Step6Illustration />
    },
    {
      step: 7,
      title: 'Enter the received OTP',
      description: 'Check your phone SMS and enter the 6-digit OTP.',
      detail: 'Open your SMS inbox, copy or note the 6-digit OTP from UIDAI, and enter it in the boxes.',
      illustration: <Step7Illustration />
    },
    {
      step: 8,
      title: 'Click "Verify & Download"',
      description: 'Tap Verify & Download to save your digital Aadhaar PDF.',
      detail: 'Your Aadhaar PDF file will be saved in your Downloads folder. Note: The password to open the PDF is the FIRST 4 LETTERS of your name in CAPITAL + YOUR BIRTH YEAR (e.g., RAMA1958).',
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
            <FileText size={40} strokeWidth={2.2} />
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            How to Download Your Aadhaar Card
          </h1>

          <p className="text-slate-600 text-lg sm:text-xl font-normal leading-relaxed">
            Download a secure digital copy of your Aadhaar Card from the official UIDAI website.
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
              "Your 12-digit Aadhaar Number or Enrolment ID",
              "Mobile phone linked with your Aadhaar (to receive SMS OTP)",
              "Active internet connection on your phone or computer"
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

                  {/* Official Website Button */}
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
              "Download Aadhaar only from the official UIDAI website (myaadhaar.uidai.gov.in).",
              "Keep your registered mobile phone nearby to quickly enter the OTP.",
              "Store the downloaded PDF safely in your downloads folder or Google Drive.",
              "PDF Password format: First 4 capital letters of your name + birth year (e.g. KUMA1965)."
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

        {/* Safety Box */}
        <section className="bg-emerald-50 border-2 border-emerald-200 rounded-[2rem] p-6 sm:p-8 space-y-4 shadow-2xs">
          <div className="flex items-center gap-3 text-emerald-950 font-extrabold text-xl sm:text-2xl">
            <ShieldCheck size={30} className="text-emerald-700" />
            <h2>Official Portal Safety Notice</h2>
          </div>
          <p className="text-emerald-950 font-bold text-base sm:text-lg leading-relaxed">
            Never download your Aadhaar card from unofficial links or unknown WhatsApp messages. Always ensure the website URL ends with <span className="bg-emerald-200/70 px-2 py-0.5 rounded text-emerald-950 font-mono">.uidai.gov.in</span>.
          </p>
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
