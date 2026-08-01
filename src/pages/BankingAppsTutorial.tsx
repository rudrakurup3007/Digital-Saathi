import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, 
  Phone, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  CreditCard,
  Wallet,
  ArrowRightLeft,
  FileText,
  Zap,
  Smartphone,
  Sliders,
  Check,
  Lock,
  ShieldAlert
} from 'lucide-react';

interface BankingAppsTutorialProps {
  onOpenCallSaathi: () => void;
}

// Section 1 Illustration: Mobile Banking Apps Overview
const MobileBankingIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    
    {/* Smartphone Frame */}
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* Bank App Header */}
    <rect x="106" y="25" width="148" height="38" fill="#1E3A8A" />
    <circle cx="125" cy="44" r="10" fill="#3B82F6" />
    <text x="125" y="48" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">🏛</text>
    <text x="142" y="48" fill="white" fontSize="12" fontWeight="bold">My Bank App</text>

    {/* Account Balance Card */}
    <rect x="114" y="70" width="132" height="52" rx="12" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
    <text x="124" y="86" fill="#1E40AF" fontSize="10" fontWeight="bold">Savings Account</text>
    <text x="124" y="106" fill="#0F172A" fontSize="16" fontWeight="extrabold">₹ 45,280.00</text>

    {/* Quick Action Badges */}
    <rect x="114" y="130" width="38" height="34" rx="8" fill="#F1F5F9" />
    <text x="133" y="151" textAnchor="middle" fontSize="14">💸</text>

    <rect x="161" y="130" width="38" height="34" rx="8" fill="#F1F5F9" />
    <text x="180" y="151" textAnchor="middle" fontSize="14">📑</text>

    <rect x="208" y="130" width="38" height="34" rx="8" fill="#F1F5F9" />
    <text x="227" y="151" textAnchor="middle" fontSize="14">💳</text>

    {/* Green dotted highlight */}
    <circle cx="180" cy="96" r="32" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

// Section 3 Illustration: Customer Cashless Payment
const CashlessPaymentIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />

    {/* Shop Counter */}
    <rect x="40" y="140" width="280" height="40" rx="8" fill="#CBD5E1" />

    {/* POS Terminal / QR Standee */}
    <rect x="80" y="70" width="70" height="80" rx="10" fill="#1E293B" />
    <rect x="88" y="78" width="54" height="40" rx="4" fill="#22C55E" />
    <text x="115" y="102" textAnchor="middle" fill="white" fontSize="12" fontWeight="extrabold">₹ 350</text>

    {/* Hand holding Smartphone */}
    <rect x="200" y="45" width="80" height="120" rx="16" fill="#0F172A" />
    <rect x="204" y="52" width="72" height="106" rx="10" fill="#2563EB" />
    <text x="240" y="100" textAnchor="middle" fill="white" fontSize="24">📲</text>
    <text x="240" y="125" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">Tap to Pay</text>

    {/* Wireless signals */}
    <path d="M165 95 Q180 85 190 95" stroke="#2563EB" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M160 105 Q180 95 195 105" stroke="#2563EB" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
);

// Section 5 Illustration: Card Limits & Settings
const CardLimitsIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />

    {/* Screen Frame */}
    <rect x="90" y="15" width="180" height="190" rx="20" fill="#0F172A" />
    <rect x="96" y="25" width="168" height="170" rx="14" fill="#FFFFFF" />

    {/* Card Controls Title */}
    <text x="180" y="46" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="extrabold">Card Controls & Limits</text>

    {/* Mini Credit/Debit Card */}
    <rect x="110" y="58" width="140" height="50" rx="10" fill="#2563EB" />
    <circle cx="130" cy="74" r="8" fill="#F59E0B" opacity="0.8" />
    <circle cx="140" cy="74" r="8" fill="#EF4444" opacity="0.8" />
    <text x="235" y="96" textAnchor="end" fill="white" fontSize="10" fontWeight="bold">•••• 4821</text>

    {/* Daily Limit Slider */}
    <text x="110" y="124" fill="#475569" fontSize="10" fontWeight="bold">Daily Limit: ₹10,000</text>
    <rect x="110" y="132" width="140" height="8" rx="4" fill="#E2E8F0" />
    <rect x="110" y="132" width="90" height="8" rx="4" fill="#2563EB" />
    <circle cx="200" cy="136" r="8" fill="#1D4ED8" stroke="white" strokeWidth="2" />

    {/* Toggle Switches */}
    <text x="110" y="160" fill="#334155" fontSize="9" fontWeight="bold">Online Transactions</text>
    <rect x="215" y="150" width="30" height="16" rx="8" fill="#16A34A" />
    <circle cx="237" cy="158" r="6" fill="white" />

    <text x="110" y="180" fill="#334155" fontSize="9" fontWeight="bold">ATM Cash Withdrawal</text>
    <rect x="215" y="170" width="30" height="16" rx="8" fill="#16A34A" />
    <circle cx="237" cy="178" r="6" fill="white" />

    {/* Green dotted highlight */}
    <circle cx="200" cy="136" r="16" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

export const BankingAppsTutorial: React.FC<BankingAppsTutorialProps> = ({ onOpenCallSaathi }) => {
  const navigate = useNavigate();

  const commonFeatures = [
    { title: 'Check Account Balance', icon: <Wallet size={26} className="text-blue-600" />, desc: 'View remaining balance in your account instantly.' },
    { title: 'Transfer Money', icon: <ArrowRightLeft size={26} className="text-emerald-600" />, desc: 'Send money directly to family or bank accounts.' },
    { title: 'View Transactions', icon: <FileText size={26} className="text-purple-600" />, desc: 'Check your detailed passbook & payment history.' },
    { title: 'Pay Bills', icon: <Zap size={26} className="text-amber-600" />, desc: 'Pay electricity, water, gas, and landline bills.' },
    { title: 'Recharge Mobile', icon: <Smartphone size={26} className="text-teal-600" />, desc: 'Recharge mobile phone plans for yourself or family.' },
    { title: 'Manage Cards', icon: <CreditCard size={26} className="text-indigo-600" />, desc: 'Lock lost cards and set safe daily spending limits.' }
  ];

  const cashlessOptions = [
    { title: 'UPI Payments', desc: 'Instant 24/7 transfers using QR code or mobile number.' },
    { title: 'Debit Card', desc: 'Directly pays from your savings bank balance at shop machines.' },
    { title: 'Credit Card', desc: 'Allows card payments with monthly statement bill.' },
    { title: 'Mobile Banking', desc: 'Transfer large amounts using IMPS, NEFT or RTGS.' },
    { title: 'QR Code Payments', desc: 'Scan and pay at stores without touching cash.' }
  ];

  const benefitsList = [
    'Faster payments at shops without waiting for change',
    'No need to carry large bundles of physical cash',
    'Secure transactions protected by PIN and passwords',
    'Easy digital payment history recorded in your app',
    'Accepted in almost all shops, markets, and petrol pumps'
  ];

  const limitSteps = [
    { step: 1, title: 'Open your Banking App', detail: 'Open your official bank app on your phone and log in safely.' },
    { step: 2, title: 'Go to Cards or Manage Cards', detail: 'Find the "Cards" or "Manage Debit/Credit Card" option on the home screen.' },
    { step: 3, title: 'Select your card', detail: 'Tap on the debit or credit card you wish to configure.' },
    { step: 4, title: 'Open Card Controls', detail: 'Tap "Card Controls", "Manage Limits", or "Transaction Settings".' },
    { step: 5, title: 'Set preferred daily limit', detail: 'Choose your preferred daily limit (e.g. ₹5,000, ₹10,000, or ₹20,000).' },
    { step: 6, title: 'Save the new limit', detail: 'Confirm and save. Lower limits protect you if your card is ever lost or misplaced.' }
  ];

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      {/* Top Sticky Navigation */}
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
          
          <span className="text-xs sm:text-sm font-extrabold bg-blue-100 text-blue-800 px-3 py-1 rounded-full border border-blue-200">
            UPI & Payments
          </span>
        </div>
      </div>

      <div className="max-w-xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        {/* Title Header */}
        <div className="text-center space-y-4 pt-2">
          <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto shadow-xs border border-blue-200">
            <Building2 size={40} strokeWidth={2.2} />
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Using Banking Apps & Cashless Payments
          </h1>

          <p className="text-slate-600 text-lg sm:text-xl font-normal leading-relaxed">
            Learn how banking apps can help you manage your money safely without carrying cash.
          </p>
        </div>

        {/* Section 1: What is Mobile Banking? */}
        <section className="bg-white rounded-[2rem] sm:rounded-[2.5rem] border-2 border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex items-center gap-3 text-blue-900 font-extrabold text-2xl">
            <span className="p-2 bg-blue-100 text-blue-700 rounded-xl">
              <Building2 size={28} />
            </span>
            <h2>Section 1 – What is Mobile Banking?</h2>
          </div>

          <p className="text-slate-700 text-lg sm:text-xl leading-relaxed font-normal">
            Mobile Banking allows you to access your bank account directly from your smartphone. You can check your balance, transfer money, pay bills, and manage your debit or credit cards anytime from the comfort of your home.
          </p>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
            <span className="text-slate-800 font-extrabold text-base sm:text-lg block">
              Popular Official Banking Apps in India:
            </span>
            <div className="flex flex-wrap gap-2 pt-1">
              {['INDIE by IndusInd', 'IDFC FIRST Mobile', 'SBI YONO', 'HDFC Mobile Banking', 'ICICI iMobile'].map((app, idx) => (
                <span key={idx} className="bg-white border border-slate-200 text-slate-800 text-sm font-bold px-3 py-1.5 rounded-xl shadow-2xs">
                  {app}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-slate-50 border-2 border-slate-200/80 rounded-3xl p-4 sm:p-6 flex items-center justify-center">
            <MobileBankingIllustration />
          </div>
        </section>

        {/* Section 2: Common Features */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            <Sparkles size={28} className="text-blue-600" />
            <h2>Section 2 – Common Features</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {commonFeatures.map((feat, idx) => (
              <div key={idx} className="bg-white border-2 border-slate-200 p-5 rounded-3xl space-y-2 shadow-2xs hover:border-blue-200 transition-all">
                <div className="p-2.5 bg-slate-50 rounded-2xl w-fit border border-slate-100">
                  {feat.icon}
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">{feat.title}</h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: What is Cashless Payment? */}
        <section className="bg-white rounded-[2rem] sm:rounded-[2.5rem] border-2 border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex items-center gap-3 text-blue-900 font-extrabold text-2xl">
            <span className="p-2 bg-blue-100 text-blue-700 rounded-xl">
              <CreditCard size={28} />
            </span>
            <h2>Section 3 – What is Cashless Payment?</h2>
          </div>

          <p className="text-slate-700 text-lg sm:text-xl leading-relaxed font-normal">
            Cashless payment means paying for goods and services digitally instead of using physical paper currency notes or coins.
          </p>

          <div className="space-y-3">
            <h3 className="text-lg font-extrabold text-slate-900">Popular Cashless Methods:</h3>
            {cashlessOptions.map((opt, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                <span className="p-1 bg-blue-100 text-blue-700 rounded-full shrink-0 mt-0.5">
                  <Check size={18} strokeWidth={3} />
                </span>
                <div>
                  <h4 className="text-base font-bold text-slate-900">{opt.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{opt.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-50 border-2 border-slate-200/80 rounded-3xl p-4 sm:p-6 flex items-center justify-center">
            <CashlessPaymentIllustration />
          </div>
        </section>

        {/* Section 4: Benefits of Cashless Payments */}
        <section className="bg-emerald-50/80 border-2 border-emerald-200/80 rounded-[2rem] p-6 sm:p-8 space-y-4 shadow-2xs">
          <div className="flex items-center gap-3 text-emerald-950 font-extrabold text-2xl">
            <CheckCircle2 size={30} className="text-emerald-700" />
            <h2>Section 4 – Benefits of Cashless Payments</h2>
          </div>

          <div className="space-y-3 pt-2">
            {benefitsList.map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-3.5 p-4 bg-white border border-emerald-200/80 rounded-2xl shadow-2xs">
                <span className="p-1 bg-emerald-100 text-emerald-800 rounded-full shrink-0 mt-0.5">
                  <CheckCircle2 size={20} strokeWidth={2.5} />
                </span>
                <p className="text-emerald-950 font-bold text-base sm:text-lg leading-relaxed">
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: Setting Card Transaction Limits */}
        <section className="bg-white rounded-[2rem] sm:rounded-[2.5rem] border-2 border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex items-center gap-3 text-blue-900 font-extrabold text-2xl">
            <span className="p-2 bg-blue-100 text-blue-700 rounded-xl">
              <Sliders size={28} />
            </span>
            <h2>Section 5 – Setting Card Transaction Limits</h2>
          </div>

          <p className="text-slate-700 text-lg sm:text-xl leading-relaxed font-normal">
            Most banking apps allow you to set spending limits on your debit or credit card for added peace of mind.
          </p>

          <div className="bg-slate-50 border-2 border-slate-200/80 rounded-3xl p-4 sm:p-6 flex items-center justify-center">
            <CardLimitsIllustration />
          </div>

          <div className="space-y-4 pt-2">
            <h3 className="text-xl font-extrabold text-slate-900">Steps to Manage Your Card Limits:</h3>

            <div className="space-y-3">
              {limitSteps.map((st) => (
                <div key={st.step} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-start gap-3.5">
                  <span className="w-8 h-8 bg-blue-600 text-white rounded-xl flex items-center justify-center font-black text-base shrink-0">
                    {st.step}
                  </span>
                  <div>
                    <h4 className="text-lg font-extrabold text-slate-900">{st.title}</h4>
                    <p className="text-slate-600 text-base leading-relaxed">{st.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl text-blue-950 text-base font-semibold leading-relaxed">
            💡 <strong>Why this helps:</strong> Setting lower daily transaction limits (like ₹5,000 or ₹10,000) prevents large unauthorized spending if your card is lost, stolen, or misplaced. You can easily increase limits anytime when making larger purchases.
          </div>
        </section>

        {/* Section 6: Important Safety Tips */}
        <section className="bg-amber-50/90 border-2 border-amber-200 rounded-[2rem] p-6 sm:p-8 space-y-5 shadow-2xs">
          <div className="flex items-center gap-3 text-amber-950 font-extrabold text-2xl">
            <ShieldAlert size={32} className="text-amber-700 shrink-0" />
            <h2>Section 6 – Important Safety Tips</h2>
          </div>

          <div className="space-y-3">
            {[
              "Never share your ATM PIN with anyone.",
              "Never share your 4 or 6-digit UPI PIN.",
              "Never share SMS OTPs received on your phone.",
              "Always download official banking apps from Play Store or App Store.",
              "Lock your smartphone with a password, PIN, or fingerprint.",
              "Contact your bank immediately if your phone or card is lost."
            ].map((tip, idx) => (
              <div key={idx} className="flex items-start gap-3.5 p-4 bg-white border border-amber-200/80 rounded-2xl shadow-2xs">
                <span className="p-1 bg-amber-100 text-amber-800 rounded-full shrink-0 mt-0.5">
                  <Lock size={18} strokeWidth={2.5} />
                </span>
                <p className="text-amber-950 font-extrabold text-base sm:text-lg leading-relaxed">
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
            className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] text-white font-extrabold py-4 px-6 rounded-2xl sm:rounded-3xl text-xl shadow-md transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-blue-200"
          >
            <span>Back to Home Screen</span>
          </button>

          <button
            onClick={onOpenCallSaathi}
            className="w-full bg-white hover:bg-slate-50 border-2 border-slate-300 active:scale-[0.98] text-slate-800 font-extrabold py-4 px-6 rounded-2xl sm:rounded-3xl text-xl shadow-2xs transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-slate-200"
          >
            <Phone size={22} className="text-[#2563EB]" fill="currentColor" />
            <span>Ask for more help</span>
          </button>
        </section>

      </div>
    </div>
  );
};
