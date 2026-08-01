import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  ArrowLeft, 
  Phone, 
  AlertTriangle, 
  Lock, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  Info
} from 'lucide-react';
import { CyberIllustration } from '../components/Illustrations';

interface CyberSafetyProps {
  onOpenCallSaathi: () => void;
}

interface ScamType {
  id: string;
  icon: string;
  title: string;
  whatIsIt: string;
  howToStaySafe: string[];
  remember: string;
}

const SCAMS: ScamType[] = [
  {
    id: 'otp',
    icon: '🚨',
    title: 'OTP Scam',
    whatIsIt: 'Fraudsters pretend to be bank officials, delivery agents, or customer support representatives and ask for the One-Time Password (OTP) sent to your phone.',
    howToStaySafe: [
      'Never share your OTP with anyone.',
      'Banks never ask for your OTP over phone calls or messages.',
      'If someone insists on getting your OTP, end the call immediately.'
    ],
    remember: 'Your OTP is like your digital signature. Keep it private.'
  },
  {
    id: 'fake-bank',
    icon: '📞',
    title: 'Fake Bank Calls',
    whatIsIt: 'Scammers pretend to be employees of your bank and claim there is a problem with your account. They may ask for your ATM PIN, OTP, or bank details.',
    howToStaySafe: [
      'Never share your PIN or OTP.',
      'Disconnect the call if someone pressures you.',
      'Contact your bank using the official customer care number.'
    ],
    remember: 'Real banks never ask for confidential information over phone calls.'
  },
  {
    id: 'qr-code',
    icon: '📱',
    title: 'QR Code Scam',
    whatIsIt: 'A scammer sends you a QR code and tells you to scan it to receive money. In reality, scanning the QR code authorizes a payment from your account.',
    howToStaySafe: [
      'Never scan a QR code to receive money.',
      'Scan QR codes only when you are making a payment.',
      'Verify who sent the QR code before scanning.'
    ],
    remember: 'Receiving money never requires scanning a QR code.'
  },
  {
    id: 'lottery',
    icon: '🎁',
    title: 'Lottery or Prize Scam',
    whatIsIt: 'You receive a message saying you have won a prize, lottery, or lucky draw and are asked to pay a fee or share personal details to claim it.',
    howToStaySafe: [
      'Ignore unexpected prize messages.',
      'Never pay money to claim a prize.',
      'Delete suspicious messages immediately.'
    ],
    remember: 'If it sounds too good to be true, it probably is.'
  },
  {
    id: 'suspicious-links',
    icon: '🔗',
    title: 'Suspicious Links',
    whatIsIt: 'Scammers send fake links through SMS, WhatsApp, or email that look genuine but steal your personal information.',
    howToStaySafe: [
      'Do not click unknown links.',
      'Check the sender before opening any website.',
      'Visit official websites by typing the address manually.'
    ],
    remember: 'Think before you click.'
  },
  {
    id: 'impersonation',
    icon: '👤',
    title: 'Impersonation Scam',
    whatIsIt: 'Someone pretends to be your friend, relative, or a government official and asks for money or personal information.',
    howToStaySafe: [
      'Verify the person\'s identity before responding.',
      'Call your family member directly if you receive an unusual request.',
      'Never send money without confirmation.'
    ],
    remember: 'Always verify before trusting.'
  }
];

export const CyberSafety: React.FC<CyberSafetyProps> = ({ onOpenCallSaathi }) => {
  const navigate = useNavigate();
  // Keep all expanded by default so seniors can read without needing to click, but allow toggling
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({
    otp: true,
    'fake-bank': true,
    'qr-code': true,
    lottery: true,
    'suspicious-links': true,
    impersonation: true
  });

  const toggleCard = (id: string) => {
    setExpandedCards(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        
        {/* Back Navigation Header */}
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-slate-700 hover:text-slate-950 font-bold text-base sm:text-lg bg-slate-100 hover:bg-slate-200 px-4 py-2.5 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-slate-300"
          aria-label="Back to Home Screen"
        >
          <ArrowLeft size={20} />
          <span>Back to Home Screen</span>
        </button>

        {/* Page Heading */}
        <div className="text-center space-y-3 pt-2">
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto shadow-2xs border border-red-200">
            <ShieldCheck size={36} strokeWidth={2.2} />
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Online & Cyber Safety Guide
          </h1>

          <p className="text-slate-600 text-lg sm:text-xl font-normal leading-relaxed max-w-md mx-auto">
            Learn how to protect yourself from common phone scams, fake callers, and stay safe online.
          </p>
        </div>

        {/* Hero Illustration */}
        <div className="bg-red-50/80 border-2 border-red-100 rounded-3xl p-4 sm:p-6 max-w-md mx-auto shadow-xs flex items-center justify-center overflow-hidden">
          <div className="w-full h-48 sm:h-56">
            <CyberIllustration />
          </div>
        </div>

        {/* Section Title */}
        <div className="pt-2 flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
          <AlertTriangle size={28} className="text-red-500" />
          <h2>Common Online Scams</h2>
        </div>

        {/* Scam Cards */}
        <div className="space-y-6">
          {SCAMS.map((scam) => {
            const isExpanded = expandedCards[scam.id];

            return (
              <div 
                key={scam.id}
                className="bg-white rounded-[2rem] border-2 border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all overflow-hidden"
              >
                {/* Card Title Bar */}
                <button
                  onClick={() => toggleCard(scam.id)}
                  className="w-full p-6 sm:p-7 flex items-center justify-between text-left focus:outline-none focus:bg-slate-50 transition-colors"
                  aria-expanded={isExpanded}
                >
                  <div className="flex items-center gap-3.5 pr-2">
                    <span className="text-3xl sm:text-4xl" role="img" aria-hidden="true">
                      {scam.icon}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
                      {scam.title}
                    </h3>
                  </div>
                  <div className="p-2 bg-slate-100 text-slate-600 rounded-xl shrink-0">
                    {isExpanded ? <ChevronUp size={22} /> : <ChevronDown size={22} />}
                  </div>
                </button>

                {/* Card Content */}
                {isExpanded && (
                  <div className="px-6 sm:px-7 pb-7 pt-1 space-y-5 border-t border-slate-100">
                    {/* What is it? */}
                    <div className="space-y-1.5 pt-2">
                      <h4 className="text-base sm:text-lg font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                        <Info size={18} className="text-blue-600" />
                        <span>What is it?</span>
                      </h4>
                      <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-normal bg-slate-50 p-4 rounded-2xl border border-slate-200/60">
                        {scam.whatIsIt}
                      </p>
                    </div>

                    {/* How to Stay Safe */}
                    <div className="space-y-2">
                      <h4 className="text-base sm:text-lg font-black text-emerald-900 uppercase tracking-wider flex items-center gap-2">
                        <ShieldCheck size={18} className="text-emerald-600" />
                        <span>How to Stay Safe</span>
                      </h4>
                      <ul className="space-y-2.5">
                        {scam.howToStaySafe.map((tip, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-slate-800 text-base sm:text-lg font-medium leading-relaxed">
                            <span className="p-1 bg-emerald-100 text-emerald-700 rounded-full shrink-0 mt-0.5">
                              <CheckCircle2 size={18} strokeWidth={2.5} />
                            </span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Remember Callout */}
                    <div className="bg-amber-50/90 border border-amber-200/90 rounded-2xl p-4 flex items-start gap-3">
                      <Lock size={22} className="text-amber-700 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <span className="text-xs font-black text-amber-800 uppercase tracking-widest">
                          Remember
                        </span>
                        <p className="text-amber-950 text-base sm:text-lg font-bold leading-snug">
                          {scam.remember}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Golden Rules for Staying Safe Online */}
        <section className="bg-amber-50/90 border-2 border-amber-200/90 rounded-[2.5rem] p-6 sm:p-8 space-y-5 shadow-xs">
          <div className="flex items-center gap-3 text-amber-950 font-black text-2xl sm:text-3xl">
            <div className="p-2.5 bg-amber-200 text-amber-900 rounded-2xl">
              <ShieldCheck size={32} strokeWidth={2.5} />
            </div>
            <h2>Golden Rules for Staying Safe Online</h2>
          </div>

          <p className="text-amber-900 text-base sm:text-lg font-medium leading-relaxed">
            Keep these simple rules in mind whenever you use your smartphone or respond to phone calls:
          </p>

          <ul className="space-y-3 pt-1">
            {[
              "Never share your OTP, ATM PIN, passwords, or banking details.",
              "Do not click suspicious links.",
              "Verify unknown callers before sharing any information.",
              "Never install apps suggested by strangers.",
              "Ask a trusted family member if you are unsure.",
              "Contact your bank immediately if you suspect fraud."
            ].map((rule, idx) => (
              <li key={idx} className="flex items-start gap-3 text-amber-950 text-base sm:text-lg font-bold leading-relaxed">
                <span className="p-1 bg-amber-200/80 text-amber-900 rounded-full shrink-0 mt-1">
                  <CheckCircle2 size={18} strokeWidth={2.5} />
                </span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Action Buttons */}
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
