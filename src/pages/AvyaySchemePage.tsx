import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Heart, 
  Phone, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  ExternalLink,
  HelpCircle,
  PhoneCall,
  Home,
  Shield,
  Activity,
  Award
} from 'lucide-react';

interface AvyaySchemePageProps {
  onOpenCallSaathi: () => void;
}

// Scheme Illustration
const AvyayIllustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="50" y="20" width="260" height="180" rx="20" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

    {/* Header */}
    <rect x="50" y="20" width="260" height="40" fill="#1E3A8A" />
    <text x="180" y="45" textAnchor="middle" fill="white" fontSize="13" fontWeight="black">ATAL VAYO ABHYUDAYA YOJANA (AVYAY)</text>

    {/* Elderline Box */}
    <rect x="70" y="75" width="220" height="50" rx="14" fill="#FEF2F2" stroke="#EF4444" strokeWidth="2" />
    <text x="90" y="105" fontSize="22">📞</text>
    <text x="120" y="96" fill="#991B1B" fontSize="11" fontWeight="extrabold">National Senior Citizen Helpline</text>
    <text x="120" y="114" fill="#DC2626" fontSize="16" fontWeight="black">ELDERLINE: 14567</text>

    {/* RVY & IPSrC Badges */}
    <rect x="70" y="138" width="105" height="45" rx="10" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
    <text x="122.5" y="156" textAnchor="middle" fill="#1E40AF" fontSize="10" fontWeight="bold">Rashtriya Vayoshri</text>
    <text x="122.5" y="171" textAnchor="middle" fill="#1E40AF" fontSize="10" fontWeight="extrabold">Free Aids & Devices</text>

    <rect x="185" y="138" width="105" height="45" rx="10" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.5" />
    <text x="237.5" y="156" textAnchor="middle" fill="#166534" fontSize="10" fontWeight="bold">Old Age Homes</text>
    <text x="237.5" y="171" textAnchor="middle" fill="#166534" fontSize="10" fontWeight="extrabold">Senior Care Homes</text>

    <circle cx="180" cy="100" r="32" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

export const AvyaySchemePage: React.FC<AvyaySchemePageProps> = ({ onOpenCallSaathi }) => {
  const navigate = useNavigate();

  const components = [
    {
      title: "1. Rashtriya Vayoshri Yojana (RVY)",
      badge: "Free Assisted Devices",
      desc: "Provides free physical aids and assisted-living devices to eligible senior citizens suffering from age-related disabilities or infirmities.",
      items: ["Walking sticks & crutches", "Wheelchairs & walkers", "Hearing aids & spectacles", "Dentures & tripod stands"]
    },
    {
      title: "2. Integrated Programme for Senior Citizens (IPSrC)",
      badge: "Care Homes & Shelters",
      desc: "Provides financial support to run Senior Citizen Homes (Old Age Homes), Continuous Care Homes, and Respite Care Facilities for destitute seniors.",
      items: ["Free food, shelter & medical care", "Continuous nursing care", "Recreational & community facilities"]
    },
    {
      title: "3. Elderline (National Helpline: 14567)",
      badge: "Toll-Free Helpline 14567",
      desc: "A nationwide toll-free helpline dedicated to senior citizens, operational 7 days a week from 8:00 AM to 8:00 PM.",
      items: ["Guidance on govt schemes & pensions", "Emotional support & counseling", "Rescue & intervention for elder abuse"]
    },
    {
      title: "4. SAGE & SACRED Portals",
      badge: "Senior Welfare & Employment",
      desc: "Encourages silver economy, senior care innovation, and connects experienced senior citizens seeking re-employment with opportunities.",
      items: ["SACRED portal for senior jobs", "SAGE portal for innovative senior care products"]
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
            <Heart size={40} strokeWidth={2.2} fill="currentColor" />
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Atal Vayo Abhyudaya Yojana (AVYAY)
          </h1>

          <p className="text-slate-600 text-lg sm:text-xl font-normal leading-relaxed">
            Government of India&apos;s umbrella welfare scheme dedicated to the health, dignity, and care of senior citizens.
          </p>
        </div>

        {/* Overview Box */}
        <div className="bg-white border-2 border-slate-200 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-8 space-y-5 shadow-xs">
          <div className="flex items-center gap-3 text-purple-950 font-extrabold text-2xl">
            <span className="p-2 bg-purple-100 text-purple-700 rounded-xl">
              <Shield size={28} />
            </span>
            <h2>About AVYAY Scheme</h2>
          </div>

          <p className="text-slate-700 text-lg sm:text-xl leading-relaxed font-normal">
            Formulated by the <strong>Ministry of Social Justice and Empowerment</strong>, AVYAY aims to improve the quality of life of senior citizens by providing basic amenities, healthcare, medical devices, emergency assistance, and dignity in old age.
          </p>

          <div className="bg-slate-50 border-2 border-slate-200/80 rounded-3xl p-4 sm:p-6 flex items-center justify-center">
            <AvyayIllustration />
          </div>
        </div>

        {/* Call-out Elderline Box */}
        <div className="bg-rose-50 border-2 border-rose-200 rounded-[2rem] p-6 sm:p-7 space-y-4 shadow-xs">
          <div className="flex items-center gap-3 text-rose-950 font-black text-2xl">
            <PhoneCall size={32} className="text-rose-600" />
            <h2>Elderline National Helpline</h2>
          </div>

          <p className="text-rose-950 text-lg font-bold leading-relaxed">
            Call <span className="bg-rose-200 text-rose-950 font-mono font-black text-2xl px-3 py-1 rounded-xl">14567</span> (Toll-Free)
          </p>
          <p className="text-rose-900 text-base leading-relaxed">
            Available 7 days a week from 8:00 AM to 8:00 PM for information on pensions, legal guidance, emotional support, and emergency rescue.
          </p>

          <a
            href="tel:14567"
            className="inline-flex items-center justify-center gap-2 w-full bg-rose-600 hover:bg-rose-700 active:scale-[0.98] text-white font-extrabold py-3.5 px-6 rounded-2xl text-xl shadow-md transition-all"
          >
            <Phone size={22} fill="currentColor" />
            <span>Call Elderline (14567)</span>
          </a>
        </div>

        {/* Main Pillars / Components */}
        <section className="space-y-6 pt-2">
          <div className="flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            <Sparkles size={28} className="text-purple-600" />
            <h2>Key Scheme Initiatives</h2>
          </div>

          <div className="space-y-6">
            {components.map((c, idx) => (
              <div key={idx} className="bg-white border-2 border-slate-200 rounded-[2rem] p-6 sm:p-8 space-y-4 shadow-xs">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">{c.title}</h3>
                  <span className="text-xs sm:text-sm font-extrabold bg-purple-100 text-purple-800 px-3 py-1 rounded-full border border-purple-200">
                    {c.badge}
                  </span>
                </div>

                <p className="text-slate-700 text-base sm:text-lg leading-relaxed">{c.desc}</p>

                <div className="bg-slate-50 p-4 rounded-2xl space-y-2 border border-slate-200">
                  <span className="text-slate-900 font-extrabold text-sm sm:text-base block">Key Features / Services:</span>
                  <ul className="space-y-1.5">
                    {c.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="text-slate-700 text-base font-semibold flex items-center gap-2">
                        <span className="text-emerald-600">✓</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Helpful Tips */}
        <section className="space-y-4 pt-2">
          <div className="flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            <Sparkles size={28} className="text-purple-600" />
            <h2>Helpful Tips for Seniors</h2>
          </div>

          <div className="space-y-3">
            {[
              "Save Elderline number 14567 in your phone contacts for quick emergency assistance.",
              "Keep your Aadhaar card and Income Certificate ready when attending Rashtriya Vayoshri Yojana (RVY) device distribution camps.",
              "Visit socialjustice.gov.in or contact your District Social Welfare Officer for local camp dates."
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
