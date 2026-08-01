import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Wifi, 
  Phone, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck 
} from 'lucide-react';

interface ConnectWifiTutorialProps {
  onOpenCallSaathi: () => void;
}

// Illustrations for Wi-Fi Tutorial
const Step1QuickSettingsIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="110" y="15" width="140" height="190" rx="20" fill="#0F172A" />
    <rect x="116" y="25" width="128" height="170" rx="14" fill="#1E293B" />

    {/* Quick Settings Panel swiping down */}
    <rect x="116" y="25" width="128" height="110" rx="10" fill="#0F172A" stroke="#334155" />
    
    {/* Toggles */}
    <circle cx="140" cy="55" r="14" fill="#3B82F6" />
    <text x="140" y="59" textAnchor="middle" fill="white" fontSize="12">📶</text>

    <circle cx="180" cy="55" r="14" fill="#334155" />
    <text x="180" y="59" textAnchor="middle" fill="white" fontSize="12">📡</text>

    <circle cx="220" cy="55" r="14" fill="#334155" />
    <text x="220" y="59" textAnchor="middle" fill="white" fontSize="12">🔦</text>

    {/* Swipe arrow */}
    <path d="M180 15 L180 40 M174 34 L180 40 L186 34" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <text x="180" y="160" textAnchor="middle" fill="#94A3B8" fontSize="10">Swipe down from top</text>
  </svg>
);

const Step2WifiIconIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="110" y="15" width="140" height="190" rx="20" fill="#0F172A" />
    <rect x="116" y="25" width="128" height="170" rx="14" fill="#0F172A" />

    {/* Highlighted Wi-Fi Toggle */}
    <rect x="130" y="60" width="100" height="40" rx="12" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
    <circle cx="150" cy="80" r="14" fill="#0284C7" />
    <text x="150" y="84" textAnchor="middle" fill="white" fontSize="14">📶</text>
    <text x="190" y="84" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">Wi-Fi</text>

    {/* Pulse ring around Wi-Fi icon */}
    <circle cx="150" cy="80" r="20" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
    <text x="180" y="145" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="bold">Tap and hold Wi-Fi icon</text>
  </svg>
);

const Step3TurnWifiOnIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* Header */}
    <rect x="106" y="25" width="148" height="30" fill="#F8FAFC" stroke="#E2E8F0" />
    <text x="180" y="44" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="bold">Wi-Fi Settings</text>

    {/* Toggle Switch */}
    <rect x="120" y="70" width="120" height="36" rx="12" fill="#DCFCE7" border="1" stroke="#16A34A" />
    <text x="145" y="92" fill="#15803D" fontSize="11" fontWeight="bold">Use Wi-Fi</text>
    
    {/* Toggle knob ON */}
    <rect x="195" y="74" width="40" height="28" rx="14" fill="#16A34A" />
    <circle cx="221" cy="88" r="10" fill="white" />
  </svg>
);

const Step4ChooseNetworkIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    <text x="118" y="48" fill="#64748B" fontSize="10" fontWeight="bold">Available Networks</text>

    {/* Home Wi-Fi item highlighted */}
    <rect x="114" y="60" width="132" height="34" rx="8" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
    <text x="124" y="80" fill="#2563EB" fontSize="12">📶</text>
    <text x="142" y="75" fill="#0F172A" fontSize="11" fontWeight="bold">Home_WiFi_5G</text>
    <text x="142" y="87" fill="#1D4ED8" fontSize="9">Strong Signal 🔒</text>

    <rect x="114" y="102" width="132" height="30" rx="8" fill="#F8FAFC" />
    <text x="124" y="121" fill="#94A3B8" fontSize="12">📶</text>
    <text x="142" y="121" fill="#475569" fontSize="11">Neighbor_Net 🔒</text>

    <circle cx="180" cy="77" r="22" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step5EnterPasswordIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* Password Dialog Modal */}
    <rect x="112" y="50" width="136" height="110" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
    <text x="180" y="70" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="bold">Home_WiFi_5G</text>
    <text x="180" y="84" textAnchor="middle" fill="#64748B" fontSize="9">Enter Password</text>

    {/* Password Input Box */}
    <rect x="122" y="94" width="116" height="24" rx="6" fill="white" stroke="#2563EB" strokeWidth="1.5" />
    <text x="130" y="110" fill="#0F172A" fontSize="11">••••••••••</text>
  </svg>
);

const Step6TapConnectIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* Password Dialog with Connect Button */}
    <rect x="112" y="50" width="136" height="110" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
    
    {/* Highlighted Connect Button */}
    <rect x="180" y="125" width="58" height="24" rx="8" fill="#16A34A" />
    <text x="209" y="141" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">Connect</text>

    <text x="130" y="141" fill="#64748B" fontSize="10">Cancel</text>

    {/* Pulse ring */}
    <circle cx="209" cy="137" r="16" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

export const ConnectWifiTutorial: React.FC<ConnectWifiTutorialProps> = ({ onOpenCallSaathi }) => {
  const navigate = useNavigate();

  const steps = [
    {
      step: 1,
      title: 'Open the Quick Settings Panel',
      description: 'Swipe down from the top of your screen.',
      detail: 'Android: Swipe down from the very top of your screen. iPhone: Swipe down from the top-right corner.',
      illustration: <Step1QuickSettingsIllustration />
    },
    {
      step: 2,
      title: 'Tap and Hold the Wi-Fi Icon',
      description: 'Long press the Wi-Fi icon.',
      detail: 'Press and hold your finger gently on the Wi-Fi symbol until the Wi-Fi settings page appears.',
      illustration: <Step2WifiIconIllustration />
    },
    {
      step: 3,
      title: 'Turn Wi-Fi On',
      description: 'Turn Wi-Fi On if it is currently off.',
      detail: 'Tap the toggle switch so it turns blue or green.',
      illustration: <Step3TurnWifiOnIllustration />
    },
    {
      step: 4,
      title: 'Choose Your Wi-Fi Network',
      description: 'Select your home or trusted Wi-Fi name.',
      detail: 'Look through the list of nearby networks and tap your Wi-Fi network name.',
      illustration: <Step4ChooseNetworkIllustration />
    },
    {
      step: 5,
      title: 'Enter the Wi-Fi Password',
      description: 'Type the network password carefully.',
      detail: 'Tap the password field and type the exact Wi-Fi password.',
      illustration: <Step5EnterPasswordIllustration />
    },
    {
      step: 6,
      title: 'Tap Connect',
      description: 'Press the Connect button.',
      detail: 'Your phone will now connect to the Wi-Fi network and save it for future visits.',
      illustration: <Step6TapConnectIllustration />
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
          <div className="w-20 h-20 bg-cyan-100 text-cyan-600 rounded-full flex items-center justify-center mx-auto shadow-xs border border-cyan-200">
            <Wifi size={40} strokeWidth={2.2} />
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            How to Connect to Wi-Fi
          </h1>

          <p className="text-slate-600 text-lg sm:text-xl font-normal leading-relaxed">
            Connect your phone to a trusted Wi-Fi network for faster internet and lower mobile data usage.
          </p>
        </div>

        {/* Introduction Card */}
        <div className="bg-cyan-50/80 border-2 border-cyan-200/80 rounded-[2rem] p-6 sm:p-7 space-y-4 shadow-2xs">
          <div className="flex items-center gap-2.5 text-cyan-950 font-black text-xl sm:text-2xl">
            <Sparkles size={26} className="text-cyan-600" />
            <h2>What You&apos;ll Learn</h2>
          </div>

          <p className="text-cyan-900 text-base sm:text-lg font-medium">
            In this lesson, you will learn how to:
          </p>

          <ul className="space-y-3 pt-1">
            {[
              "Access your phone's quick Wi-Fi menu",
              "Turn on Wi-Fi wireless internet",
              "Find your home Wi-Fi network name",
              "Safely enter your password to connect"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-cyan-950 text-base sm:text-lg font-bold leading-relaxed">
                <span className="p-1 bg-cyan-200/80 text-cyan-800 rounded-full shrink-0 mt-0.5">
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
            <Sparkles size={28} className="text-cyan-600" />
            <h2>Helpful Tips</h2>
          </div>

          <div className="space-y-3">
            {[
              "Ask a trusted person if you don't know the Wi-Fi password.",
              "Avoid connecting to unknown public Wi-Fi networks.",
              "Once connected, your phone will reconnect automatically in the future."
            ].map((tip, idx) => (
              <div 
                key={idx} 
                className="flex items-start gap-3.5 p-4 sm:p-5 bg-cyan-50/80 border border-cyan-200/80 rounded-2xl sm:rounded-3xl shadow-2xs"
              >
                <div className="p-1 bg-cyan-100 text-cyan-700 rounded-full shrink-0 mt-0.5">
                  <CheckCircle2 size={20} strokeWidth={2.5} />
                </div>
                <p className="text-cyan-950 font-semibold text-base sm:text-lg leading-relaxed">
                  {tip}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Safety Reminder */}
        <section className="bg-emerald-50 border-2 border-emerald-200/90 rounded-[2rem] p-6 sm:p-8 space-y-3 shadow-2xs">
          <div className="flex items-center gap-3 text-emerald-950 font-extrabold text-xl sm:text-2xl">
            <ShieldCheck size={28} className="text-emerald-700" />
            <h2>Stay Safe on Wi-Fi</h2>
          </div>
          <p className="text-emerald-900 text-base sm:text-lg font-bold leading-relaxed">
            Always stick to your home or known relative/friend Wi-Fi network. Do not do banking or enter sensitive passwords on open public Wi-Fi at railways or parks.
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
