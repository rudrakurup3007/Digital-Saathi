import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Download, 
  Phone, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  Smartphone, 
  Apple, 
  ShieldAlert 
} from 'lucide-react';

interface DownloadAppTutorialProps {
  onOpenCallSaathi: () => void;
}

// Android Illustrations
const AndroidStep1Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="110" y="15" width="140" height="190" rx="20" fill="#0F172A" />
    <rect x="116" y="25" width="128" height="170" rx="14" fill="#FFFFFF" />

    {/* Google Play Store Icon */}
    <rect x="156" y="80" width="48" height="48" rx="12" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="2" />
    {/* Play Triangle */}
    <path d="M172 92 L192 104 L172 116 Z" fill="#0EA5E9" />
    <path d="M172 92 L185 104 L172 104 Z" fill="#22C55E" />
    <path d="M172 104 L185 104 L172 116 Z" fill="#EAB308" />

    <text x="180" y="145" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="bold">Play Store</text>

    {/* Highlight circle */}
    <circle cx="180" cy="104" r="32" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="4 4" fill="none" />
  </svg>
);

const AndroidStep2Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* Play Store Header with Search Bar */}
    <rect x="114" y="38" width="132" height="28" rx="14" fill="#F1F5F9" stroke="#2563EB" strokeWidth="2" />
    <text x="126" y="55" fill="#2563EB" fontSize="12">🔍</text>
    <text x="144" y="55" fill="#0F172A" fontSize="11" fontWeight="bold">WhatsApp</text>

    {/* Category tabs below */}
    <rect x="114" y="74" width="40" height="16" rx="8" fill="#DBEAFE" />
    <text x="134" y="85" textAnchor="middle" fill="#1D4ED8" fontSize="8" fontWeight="bold">For you</text>

    <rect x="160" y="74" width="40" height="16" rx="8" fill="#F1F5F9" />
    <text x="180" y="85" textAnchor="middle" fill="#64748B" fontSize="8">Top charts</text>
  </svg>
);

const AndroidStep3Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* Search Result Item */}
    <rect x="112" y="45" width="136" height="50" rx="10" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2" />
    <rect x="120" y="53" width="34" height="34" rx="8" fill="#22C55E" />
    <text x="137" y="75" textAnchor="middle" fill="white" fontSize="16">💬</text>
    <text x="162" y="66" fill="#0F172A" fontSize="11" fontWeight="bold">WhatsApp</text>
    <text x="162" y="78" fill="#15803D" fontSize="9">Official App</text>

    {/* Pulse ring */}
    <rect x="110" y="43" width="140" height="54" rx="12" stroke="#16A34A" strokeWidth="2" strokeDasharray="3 3" fill="none" />
  </svg>
);

const AndroidStep4Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* App details page */}
    <rect x="116" y="40" width="36" height="36" rx="8" fill="#22C55E" />
    <text x="160" y="55" fill="#0F172A" fontSize="12" fontWeight="bold">WhatsApp</text>
    <text x="160" y="68" fill="#64748B" fontSize="9">4.3 ★ (100M+ reviews)</text>

    {/* Green Install Button */}
    <rect x="116" y="90" width="128" height="32" rx="16" fill="#16A34A" />
    <text x="180" y="110" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Install</text>

    <circle cx="180" cy="106" r="22" stroke="#16A34A" strokeWidth="2" strokeDasharray="3 3" fill="none" />
  </svg>
);

const AndroidStep5Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* App details page */}
    <rect x="116" y="40" width="36" height="36" rx="8" fill="#22C55E" />
    <text x="160" y="55" fill="#0F172A" fontSize="12" fontWeight="bold">WhatsApp</text>

    {/* Open Button */}
    <rect x="116" y="90" width="128" height="32" rx="16" fill="#2563EB" />
    <text x="180" y="110" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">Open</text>

    <text x="180" y="145" textAnchor="middle" fill="#16A34A" fontSize="10" fontWeight="bold">✓ Installation Complete</text>
  </svg>
);

// iPhone Illustrations
const IPhoneStep1Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="110" y="15" width="140" height="190" rx="20" fill="#0F172A" />
    <rect x="116" y="25" width="128" height="170" rx="14" fill="#FFFFFF" />

    {/* App Store Icon */}
    <rect x="156" y="80" width="48" height="48" rx="12" fill="#0284C7" />
    <text x="180" y="112" textAnchor="middle" fill="white" fontSize="24" fontWeight="bold">A</text>

    <text x="180" y="145" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="bold">App Store</text>

    <circle cx="180" cy="104" r="32" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const IPhoneStep2Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* App Store Bottom Navigation Bar */}
    <rect x="106" y="160" width="148" height="35" fill="#F8FAFC" stroke="#E2E8F0" />
    
    <text x="125" y="180" textAnchor="middle" fill="#94A3B8" fontSize="10">Today</text>
    <text x="160" y="180" textAnchor="middle" fill="#94A3B8" fontSize="10">Apps</text>

    {/* Search Tab Highlighted */}
    <rect x="195" y="165" width="50" height="25" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
    <text x="220" y="181" textAnchor="middle" fill="#0369A1" fontSize="10" fontWeight="bold">🔍 Search</text>

    <circle cx="220" cy="177" r="16" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const IPhoneStep3Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* Search Input Box */}
    <rect x="114" y="40" width="132" height="28" rx="8" fill="#F1F5F9" stroke="#0284C7" strokeWidth="2" />
    <text x="124" y="58" fill="#0284C7" fontSize="11">🔍</text>
    <text x="140" y="58" fill="#0F172A" fontSize="11" fontWeight="bold">WhatsApp</text>
  </svg>
);

const IPhoneStep4Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* Search Result */}
    <rect x="116" y="45" width="36" height="36" rx="8" fill="#22C55E" />
    <text x="160" y="58" fill="#0F172A" fontSize="11" fontWeight="bold">WhatsApp</text>
    
    {/* Get Button */}
    <rect x="160" y="66" width="56" height="22" rx="11" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
    <text x="188" y="81" textAnchor="middle" fill="#0369A1" fontSize="10" fontWeight="bold">GET</text>

    {/* Verification prompt at bottom */}
    <rect x="114" y="125" width="132" height="50" rx="10" fill="#0F172A" opacity="0.9" />
    <text x="180" y="145" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold">Double Click to Install</text>
    <text x="180" y="160" textAnchor="middle" fill="#38BDF8" fontSize="8">Face ID Verification</text>

    <circle cx="188" cy="77" r="16" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const IPhoneStep5Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    <rect x="116" y="45" width="36" height="36" rx="8" fill="#22C55E" />
    <text x="160" y="58" fill="#0F172A" fontSize="11" fontWeight="bold">WhatsApp</text>

    {/* Open Button */}
    <rect x="160" y="66" width="56" height="22" rx="11" fill="#0284C7" />
    <text x="188" y="81" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">OPEN</text>

    <text x="180" y="135" textAnchor="middle" fill="#16A34A" fontSize="10" fontWeight="bold">✓ Ready to use</text>
  </svg>
);

export const DownloadAppTutorial: React.FC<DownloadAppTutorialProps> = ({ onOpenCallSaathi }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'android' | 'iphone'>('android');

  const androidSteps = [
    {
      step: 1,
      title: 'Open Google Play Store',
      description: 'Open the Google Play Store on your phone.',
      detail: 'Look for the colorful Play Store triangle icon on your home screen and tap it once.',
      illustration: <AndroidStep1Illustration />
    },
    {
      step: 2,
      title: 'Tap the Search Bar',
      description: 'Search for the application.',
      detail: 'Tap the search bar at the top of the screen and type the app name (for example, "WhatsApp").',
      illustration: <AndroidStep2Illustration />
    },
    {
      step: 3,
      title: 'Tap the Correct Application',
      description: 'Select the official application from the search results.',
      detail: 'Check the app name and icon to ensure it is the official application before proceeding.',
      illustration: <AndroidStep3Illustration />
    },
    {
      step: 4,
      title: 'Tap Install',
      description: 'Press the green Install button.',
      detail: 'Your phone will automatically begin downloading and installing the application.',
      illustration: <AndroidStep4Illustration />
    },
    {
      step: 5,
      title: 'Tap Open',
      description: 'Wait for the download to finish, then tap Open.',
      detail: 'Once the installation completes, the Install button will change to a blue "Open" button.',
      illustration: <AndroidStep5Illustration />
    }
  ];

  const iphoneSteps = [
    {
      step: 1,
      title: 'Open the App Store',
      description: 'Open the App Store on your iPhone.',
      detail: 'Find the blue App Store icon with a white "A" on your home screen and tap it gently.',
      illustration: <IPhoneStep1Illustration />
    },
    {
      step: 2,
      title: 'Tap Search',
      description: 'Tap the Search icon at the bottom of the screen.',
      detail: 'Look at the bottom navigation bar and tap the magnifying glass icon labeled "Search".',
      illustration: <IPhoneStep2Illustration />
    },
    {
      step: 3,
      title: "Type the Application's Name",
      description: 'Type the name of the app in the search field.',
      detail: 'Type the name (e.g., "WhatsApp") and press Search on your keyboard.',
      illustration: <IPhoneStep3Illustration />
    },
    {
      step: 4,
      title: 'Tap GET',
      description: 'Tap the GET button.',
      detail: 'You may be asked to verify using Face ID, Touch ID, or your Apple ID password.',
      illustration: <IPhoneStep4Illustration />
    },
    {
      step: 5,
      title: 'Tap OPEN',
      description: 'Tap Open once installation finishes.',
      detail: 'The GET button will change to OPEN once downloading is complete.',
      illustration: <IPhoneStep5Illustration />
    }
  ];

  const currentSteps = activeTab === 'android' ? androidSteps : iphoneSteps;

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
          <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto shadow-xs border border-blue-200">
            <Download size={40} strokeWidth={2.2} />
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            How to Download an App
          </h1>

          <p className="text-slate-600 text-lg sm:text-xl font-normal leading-relaxed">
            Learn how to safely install applications from your phone&apos;s official app store.
          </p>
        </div>

        {/* Device Selection Tabs (Android / iPhone) */}
        <div className="bg-slate-100 p-2 rounded-2xl flex gap-2 border border-slate-200 shadow-inner">
          <button
            onClick={() => setActiveTab('android')}
            className={`flex-1 py-3 px-4 rounded-xl font-extrabold text-base sm:text-lg transition-all flex items-center justify-center gap-2 ${
              activeTab === 'android'
                ? 'bg-white text-emerald-800 shadow-md border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Smartphone size={22} className={activeTab === 'android' ? 'text-emerald-600' : ''} />
            <span>📱 Android</span>
          </button>

          <button
            onClick={() => setActiveTab('iphone')}
            className={`flex-1 py-3 px-4 rounded-xl font-extrabold text-base sm:text-lg transition-all flex items-center justify-center gap-2 ${
              activeTab === 'iphone'
                ? 'bg-white text-blue-800 shadow-md border border-slate-200/80'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Apple size={22} className={activeTab === 'iphone' ? 'text-blue-600' : ''} />
            <span>🍎 iPhone (iOS)</span>
          </button>
        </div>

        {/* Introduction Banner for selected OS */}
        <div className="bg-blue-50/80 border-2 border-blue-200/80 rounded-[2rem] p-6 sm:p-7 space-y-4 shadow-2xs">
          <div className="flex items-center gap-2.5 text-blue-950 font-black text-xl sm:text-2xl">
            <Sparkles size={26} className="text-blue-600" />
            <h2>
              {activeTab === 'android' ? 'Android Instructions' : 'iPhone (iOS) Instructions'}
            </h2>
          </div>

          <p className="text-blue-900 text-base sm:text-lg font-medium leading-relaxed">
            Follow these simple steps for your {activeTab === 'android' ? 'Android phone' : 'iPhone'} to install applications safely.
          </p>
        </div>

        {/* Step-by-Step Cards */}
        <div className="space-y-8 sm:space-y-10 pt-2">
          {currentSteps.map((s) => (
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
            <Sparkles size={28} className="text-blue-600" />
            <h2>Helpful Tips</h2>
          </div>

          <div className="space-y-3">
            {[
              "Download apps only from the Google Play Store or Apple App Store.",
              "Read ratings and reviews before installing an app.",
              "Avoid downloading apps from unknown websites."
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

        {/* Safety Warning Card */}
        <section className="bg-amber-50 border-2 border-amber-200/90 rounded-[2rem] p-6 sm:p-8 space-y-3 shadow-2xs">
          <div className="flex items-center gap-3 text-amber-950 font-extrabold text-xl sm:text-2xl">
            <ShieldAlert size={28} className="text-amber-700" />
            <h2>Security Reminder</h2>
          </div>
          <p className="text-amber-950 text-base sm:text-lg font-bold leading-relaxed">
            Never click on link messages promising &quot;free apps&quot; or &quot;lottery wins&quot;. Always search and install directly through the official Play Store or App Store.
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
