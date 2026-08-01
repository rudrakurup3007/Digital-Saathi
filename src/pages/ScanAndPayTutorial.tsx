import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  QrCode, 
  Phone, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  AlertTriangle,
  HelpCircle,
  Lock,
  IndianRupee
} from 'lucide-react';

interface ScanAndPayTutorialProps {
  onOpenCallSaathi: () => void;
}

// Step 1 Illustration - UPI Apps on Phone
const Step1Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#F8FAFC" />
    <rect x="155" y="20" width="50" height="4" rx="2" fill="#64748B" />

    {/* App Grid */}
    {/* GPay */}
    <rect x="120" y="50" width="40" height="40" rx="12" fill="#EA4335" />
    <text x="140" y="74" textAnchor="middle" fill="white" fontSize="11" fontWeight="extrabold">GPay</text>

    {/* PhonePe */}
    <rect x="175" y="50" width="40" height="40" rx="12" fill="#5F259F" />
    <text x="195" y="74" textAnchor="middle" fill="white" fontSize="10" fontWeight="extrabold">PhonePe</text>

    {/* BHIM */}
    <rect x="120" y="105" width="40" height="40" rx="12" fill="#006699" />
    <text x="140" y="129" textAnchor="middle" fill="white" fontSize="10" fontWeight="extrabold">BHIM</text>

    {/* Paytm */}
    <rect x="175" y="105" width="40" height="40" rx="12" fill="#00BAF2" />
    <text x="195" y="129" textAnchor="middle" fill="white" fontSize="9" fontWeight="extrabold">Paytm</text>

    {/* Highlight circle on GPay / PhonePe */}
    <circle cx="140" cy="70" r="26" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

// Step 2 Illustration - Tap Scan QR
const Step2Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* Top Header */}
    <rect x="106" y="25" width="148" height="35" fill="#2563EB" />
    <text x="180" y="47" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">UPI Payment App</text>

    {/* Hero Scan QR Button */}
    <rect x="120" y="75" width="120" height="65" rx="16" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
    <rect x="165" y="85" width="30" height="25" rx="4" fill="#2563EB" />
    <path d="M172 92 H188 M172 97 H188 M172 102 H182" stroke="white" strokeWidth="2" />
    <text x="180" y="128" textAnchor="middle" fill="#1E40AF" fontSize="12" fontWeight="extrabold">Scan QR Code</text>

    {/* Green dotted circle highlight */}
    <circle cx="180" cy="107" r="42" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

// Step 3 Illustration - Scanning QR
const Step3Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#0F172A" />

    {/* Camera Viewfinder */}
    <rect x="125" y="55" width="110" height="110" rx="12" fill="#1E293B" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="4 4" />

    {/* Mock QR Standee inside */}
    <rect x="140" y="70" width="80" height="80" fill="white" rx="6" />
    {/* QR code corners */}
    <rect x="146" y="76" width="22" height="22" fill="#0F172A" />
    <rect x="150" y="80" width="14" height="14" fill="white" />
    <rect x="154" y="84" width="6" height="6" fill="#0F172A" />

    <rect x="192" y="76" width="22" height="22" fill="#0F172A" />
    <rect x="196" y="80" width="14" height="14" fill="white" />
    <rect x="200" y="84" width="6" height="6" fill="#0F172A" />

    <rect x="146" y="122" width="22" height="22" fill="#0F172A" />
    <rect x="150" y="126" width="14" height="14" fill="white" />
    <rect x="154" y="130" width="6" height="6" fill="#0F172A" />

    {/* Laser scan line */}
    <line x1="125" y1="110" x2="235" y2="110" stroke="#22C55E" strokeWidth="3" />
  </svg>
);

// Step 4 Illustration - Verify Merchant
const Step4Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* Merchant Card */}
    <circle cx="180" cy="65" r="22" fill="#DBEAFE" />
    <text x="180" y="72" textAnchor="middle" fill="#1D4ED8" fontSize="20">🏪</text>

    <text x="180" y="104" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="extrabold">Sharma General Store</text>
    <text x="180" y="120" textAnchor="middle" fill="#16A34A" fontSize="10" fontWeight="bold">✓ Verified Merchant</text>
    <text x="180" y="136" textAnchor="middle" fill="#64748B" fontSize="10">UPI ID: sharmastore@upi</text>

    {/* Green dotted highlight around merchant info */}
    <rect x="114" y="90" width="132" height="54" rx="10" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

// Step 5 Illustration - Enter Amount
const Step5Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    <text x="180" y="55" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="bold">Paying Sharma Store</text>

    {/* Amount Input Display */}
    <rect x="120" y="70" width="120" height="40" rx="10" fill="#F1F5F9" stroke="#2563EB" strokeWidth="2" />
    <text x="180" y="96" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="black">₹ 250</text>

    {/* Keypad mockup */}
    <rect x="120" y="122" width="34" height="20" rx="4" fill="#E2E8F0" />
    <rect x="163" y="122" width="34" height="20" rx="4" fill="#E2E8F0" />
    <rect x="206" y="122" width="34" height="20" rx="4" fill="#E2E8F0" />

    <rect x="120" y="148" width="34" height="20" rx="4" fill="#E2E8F0" />
    <rect x="163" y="148" width="34" height="20" rx="4" fill="#E2E8F0" />
    <rect x="206" y="148" width="34" height="20" rx="4" fill="#E2E8F0" />

    <circle cx="180" cy="90" r="28" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

// Step 6 Illustration - Tap Pay
const Step6Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    <text x="180" y="55" textAnchor="middle" fill="#64748B" fontSize="11">Total Amount</text>
    <text x="180" y="80" textAnchor="middle" fill="#0F172A" fontSize="22" fontWeight="black">₹ 250</text>

    {/* Highlighted Pay Button */}
    <rect x="120" y="125" width="120" height="42" rx="21" fill="#16A34A" />
    <text x="180" y="151" textAnchor="middle" fill="white" fontSize="14" fontWeight="extrabold">Pay ₹ 250</text>

    <circle cx="180" cy="146" r="28" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

// Step 7 Illustration - Enter UPI PIN
const Step7Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#0F172A" />

    <text x="180" y="52" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">ENTER UPI PIN</text>

    {/* PIN Dots */}
    <circle cx="140" cy="78" r="6" fill="#22C55E" />
    <circle cx="165" cy="78" r="6" fill="#22C55E" />
    <circle cx="190" cy="78" r="6" fill="#22C55E" />
    <circle cx="215" cy="78" r="6" fill="#22C55E" />

    {/* Secure Keypad */}
    <rect x="118" y="102" width="35" height="22" rx="6" fill="#334155" />
    <text x="135.5" y="117" textAnchor="middle" fill="white" fontSize="11">1</text>
    <rect x="162" y="102" width="35" height="22" rx="6" fill="#334155" />
    <text x="179.5" y="117" textAnchor="middle" fill="white" fontSize="11">2</text>
    <rect x="206" y="102" width="35" height="22" rx="6" fill="#334155" />
    <text x="223.5" y="117" textAnchor="middle" fill="white" fontSize="11">3</text>

    <rect x="118" y="130" width="35" height="22" rx="6" fill="#334155" />
    <text x="135.5" y="145" textAnchor="middle" fill="white" fontSize="11">4</text>
    <rect x="162" y="130" width="35" height="22" rx="6" fill="#334155" />
    <text x="179.5" y="145" textAnchor="middle" fill="white" fontSize="11">5</text>
    <rect x="206" y="130" width="35" height="22" rx="6" fill="#334155" />
    <text x="223.5" y="145" textAnchor="middle" fill="white" fontSize="11">6</text>

    <rect x="162" y="158" width="80" height="22" rx="6" fill="#16A34A" />
    <text x="202" y="173" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">Submit ✓</text>
  </svg>
);

// Step 8 Illustration - Payment Successful
const Step8Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#F0FDFA" />

    {/* Green Success Badge */}
    <circle cx="180" cy="70" r="26" fill="#16A34A" />
    <path d="M170 70 L177 77 L192 62" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

    <text x="180" y="112" textAnchor="middle" fill="#15803D" fontSize="13" fontWeight="extrabold">Payment Successful!</text>
    <text x="180" y="132" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="black">₹ 250</text>
    <text x="180" y="150" textAnchor="middle" fill="#64748B" fontSize="9">Ref ID: 4219830219</text>
    <text x="180" y="164" textAnchor="middle" fill="#16A34A" fontSize="9" fontWeight="bold">🔊 Sound Play: ₹250 Received</text>
  </svg>
);

export const ScanAndPayTutorial: React.FC<ScanAndPayTutorialProps> = ({ onOpenCallSaathi }) => {
  const navigate = useNavigate();

  const steps = [
    {
      step: 1,
      title: 'Open your UPI App',
      description: 'Open your preferred payment application.',
      detail: 'Examples include Google Pay, PhonePe, or BHIM. Find the payment app icon on your home screen and tap it gently.',
      illustration: <Step1Illustration />
    },
    {
      step: 2,
      title: 'Tap "Scan QR Code"',
      description: 'Tap the Scan button.',
      detail: 'Look for the Scan QR button or camera icon on the main app screen and tap it.',
      illustration: <Step2Illustration />
    },
    {
      step: 3,
      title: 'Scan the Merchant\'s QR Code',
      description: 'Point your phone camera at the QR code until it is detected.',
      detail: 'Hold your phone steady so the printed QR code at the shop fits clearly inside your camera viewfinder screen.',
      illustration: <Step3Illustration />
    },
    {
      step: 4,
      title: 'Verify the Merchant',
      description: 'Before paying, carefully check the merchant details on screen.',
      detail: 'Always check: 1) Merchant Name, 2) Shop Name, and 3) Amount (if pre-filled by the merchant).',
      illustration: <Step4Illustration />
    },
    {
      step: 5,
      title: 'Enter the Payment Amount',
      description: 'If required, enter the exact amount you wish to pay.',
      detail: 'Type the bill amount using the on-screen keypad (e.g. ₹250).',
      illustration: <Step5Illustration />
    },
    {
      step: 6,
      title: 'Tap Pay',
      description: 'Press the Pay button.',
      detail: 'Double-check the total amount and press the highlighted Pay button.',
      illustration: <Step6Illustration />
    },
    {
      step: 7,
      title: 'Enter Your UPI PIN',
      description: 'Enter your 4 or 6 digit secret UPI PIN.',
      detail: 'Type your secret PIN using the keypad. Note: Never share your UPI PIN with anyone, including bank callers.',
      illustration: <Step7Illustration />
    },
    {
      step: 8,
      title: 'Payment Successful',
      description: 'Wait for the confirmation screen.',
      detail: 'Look for: ✅ Payment Successful message, Transaction Ref ID, Green tick mark, and confirmation sound.',
      illustration: <Step8Illustration />
    }
  ];

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      {/* Top Sticky Header */}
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

      <div className="max-w-xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Title Header */}
        <div className="text-center space-y-4 pt-2">
          <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto shadow-xs border border-blue-200">
            <QrCode size={40} strokeWidth={2.2} />
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            How to Pay by Scanning a QR Code
          </h1>

          <p className="text-slate-600 text-lg sm:text-xl font-normal leading-relaxed">
            Learn how to safely make payments using any UPI application.
          </p>
        </div>

        {/* Overview Box */}
        <div className="bg-blue-50/80 border-2 border-blue-200/80 rounded-[2rem] p-6 sm:p-7 space-y-4 shadow-2xs">
          <div className="flex items-center gap-2.5 text-blue-950 font-black text-xl sm:text-2xl">
            <Sparkles size={26} className="text-blue-600" />
            <h2>What You&apos;ll Learn</h2>
          </div>

          <p className="text-blue-900 text-base sm:text-lg font-medium">
            In this lesson, you will learn how to:
          </p>

          <ul className="space-y-3 pt-1">
            {[
              "Scan any shop QR code with your camera",
              "Verify the merchant name before sending money",
              "Enter the amount and your secret UPI PIN safely",
              "Confirm payment success with the receipt screen"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-blue-950 text-base sm:text-lg font-bold leading-relaxed">
                <span className="p-1 bg-blue-200/80 text-blue-800 rounded-full shrink-0 mt-0.5">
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
                <span className="w-10 h-10 bg-[#2563EB] text-white rounded-xl flex items-center justify-center font-black text-xl shadow-2xs">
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
              "Always verify the merchant's name before paying.",
              "Check the amount before entering your UPI PIN.",
              "Never share your UPI PIN or OTP with anyone.",
              "Save the payment receipt if needed."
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

        {/* Common Problems Section */}
        <section className="space-y-4 pt-4">
          <div className="flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            <HelpCircle size={28} className="text-amber-600" />
            <h2>Common Problems</h2>
          </div>

          <div className="space-y-4">
            <div className="p-5 bg-white border-2 border-amber-200 rounded-3xl space-y-2 shadow-2xs">
              <h3 className="text-xl font-extrabold text-amber-950 flex items-center gap-2">
                <AlertTriangle size={20} className="text-amber-600 shrink-0" />
                QR Code is not scanning
              </h3>
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-medium">
                Move closer, clean the camera lens with a cloth, and ensure there is enough light in the shop.
              </p>
            </div>

            <div className="p-5 bg-white border-2 border-amber-200 rounded-3xl space-y-2 shadow-2xs">
              <h3 className="text-xl font-extrabold text-amber-950 flex items-center gap-2">
                <AlertTriangle size={20} className="text-amber-600 shrink-0" />
                Payment Failed
              </h3>
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-medium">
                Check your mobile internet connection and bank balance before trying again.
              </p>
            </div>

            <div className="p-5 bg-white border-2 border-amber-200 rounded-3xl space-y-2 shadow-2xs">
              <h3 className="text-xl font-extrabold text-amber-950 flex items-center gap-2">
                <AlertTriangle size={20} className="text-amber-600 shrink-0" />
                Wrong Amount Entered
              </h3>
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-medium">
                Do not continue or enter your PIN. Tap the Back button to cancel and re-enter the correct amount.
              </p>
            </div>

            <div className="p-5 bg-white border-2 border-amber-200 rounded-3xl space-y-2 shadow-2xs">
              <h3 className="text-xl font-extrabold text-amber-950 flex items-center gap-2">
                <AlertTriangle size={20} className="text-amber-600 shrink-0" />
                Didn&apos;t Receive Confirmation
              </h3>
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-medium">
                Check your app&apos;s Transaction History or bank SMS before attempting to make another payment.
              </p>
            </div>
          </div>
        </section>

        {/* Safety Reminder Highlighted Card */}
        <section className="bg-emerald-50 border-2 border-emerald-200 rounded-[2rem] p-6 sm:p-8 space-y-4 shadow-2xs">
          <div className="flex items-center gap-3 text-emerald-950 font-extrabold text-xl sm:text-2xl">
            <ShieldCheck size={30} className="text-emerald-700" />
            <h2>Stay Safe While Paying</h2>
          </div>

          <ul className="space-y-3">
            {[
              "Never share your UPI PIN with anyone.",
              "Never approve a payment requested by an unknown person.",
              "To RECEIVE money, you do NOT need to enter your UPI PIN.",
              "Verify the merchant name before making every payment."
            ].map((rule, idx) => (
              <li key={idx} className="flex items-start gap-3 text-emerald-950 text-base sm:text-lg font-extrabold leading-relaxed">
                <span className="text-emerald-600 shrink-0 font-black">✔</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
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
