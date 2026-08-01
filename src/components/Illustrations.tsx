import React from 'react';
import whatsappPhoneHandImg from '../assets/images/whatsapp_phone_hand_1785583512266.jpg';
import whatsappVideoCallImg from '../assets/images/whatsapp_video_call_1785583526325.jpg';

// Illustration for Smartphone Basics Card
export const SmartphoneIllustration: React.FC<{ className?: string }> = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="320" height="180" rx="20" fill="#FFEDD5" />
    {/* Background decorative circles */}
    <circle cx="260" cy="40" r="35" fill="#FDBA74" opacity="0.4" />
    <circle cx="40" cy="140" r="45" fill="#FED7AA" opacity="0.5" />
    
    {/* Senior character holding phone */}
    <path d="M120 180C120 145 140 120 170 120C200 120 220 145 220 180" fill="#EA580C" opacity="0.85" />
    <circle cx="170" cy="85" r="28" fill="#FDBA74" />
    {/* Glasses */}
    <circle cx="160" cy="83" r="8" stroke="#431407" strokeWidth="2.5" fill="none" />
    <circle cx="180" cy="83" r="8" stroke="#431407" strokeWidth="2.5" fill="none" />
    <line x1="168" y1="83" x2="172" y2="83" stroke="#431407" strokeWidth="2.5" />
    {/* Hair */}
    <path d="M142 80C142 62 155 52 170 52C185 52 198 62 198 80" stroke="#F8FAFC" strokeWidth="10" strokeLinecap="round" />
    {/* Smile */}
    <path d="M162 96Q170 102 178 96" stroke="#431407" strokeWidth="2.5" strokeLinecap="round" fill="none" />

    {/* Smartphone in hand */}
    <rect x="75" y="60" width="50" height="90" rx="10" fill="#0F172A" />
    <rect x="79" y="66" width="42" height="72" rx="6" fill="#38BDF8" />
    {/* App icons on phone */}
    <circle cx="90" cy="78" r="4" fill="#22C55E" />
    <circle cx="110" cy="78" r="4" fill="#F97316" />
    <circle cx="90" cy="95" r="4" fill="#EAB308" />
    <circle cx="110" cy="95" r="4" fill="#A855F7" />
    <rect x="85" y="112" width="30" height="18" rx="4" fill="#1E293B" />
    <circle cx="100" cy="121" r="5" fill="#EF4444" />
  </svg>
);

// Illustration for WhatsApp Basics Card
export const WhatsappIllustration: React.FC<{ className?: string }> = ({ className = "w-full h-full" }) => (
  <div className={`w-full h-full relative overflow-hidden rounded-2xl flex items-center justify-center bg-emerald-900/10 ${className}`}>
    <img 
      src={whatsappPhoneHandImg} 
      alt="WhatsApp on Smartphone" 
      referrerPolicy="no-referrer"
      className="w-full h-full object-cover rounded-2xl shadow-inner"
    />
  </div>
);

// Illustration for UPI & Payments Card
export const UpiIllustration: React.FC<{ className?: string }> = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="320" height="180" rx="20" fill="#E0F2FE" />
    <circle cx="50" cy="120" r="35" fill="#BAE6FD" opacity="0.6" />
    
    {/* Laptop base and screen */}
    <rect x="70" y="35" width="180" height="105" rx="10" fill="#0284C7" />
    <rect x="78" y="43" width="164" height="89" rx="6" fill="#FFFFFF" />
    
    {/* QR Code graphic on screen */}
    <rect x="95" y="55" width="55" height="55" rx="6" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2" />
    {/* QR blocks */}
    <rect x="101" y="61" width="14" height="14" fill="#0284C7" />
    <rect x="131" y="61" width="14" height="14" fill="#0284C7" />
    <rect x="101" y="91" width="14" height="14" fill="#0284C7" />
    <rect x="120" y="78" width="12" height="12" fill="#0284C7" />

    {/* Success Badge */}
    <rect x="160" y="52" width="70" height="22" rx="11" fill="#DCFCE7" />
    <text x="195" y="67" textAnchor="middle" fill="#15803D" fontSize="11" fontWeight="bold">Success</text>

    {/* Rupee Coin floating */}
    <circle cx="180" cy="98" r="18" fill="#F59E0B" stroke="#D97706" strokeWidth="2" />
    <text x="180" y="104" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">₹</text>

    {/* Laptop Stand */}
    <path d="M50 142 L270 142 C275 142 278 146 274 149 L260 155 L60 155 L46 149 C42 146 45 142 50 142 Z" fill="#94A3B8" />
  </svg>
);

// Illustration for Govt Services Card
export const GovtIllustration: React.FC<{ className?: string }> = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="320" height="180" rx="20" fill="#EEF2FF" />
    <circle cx="280" cy="40" r="35" fill="#C7D2FE" opacity="0.5" />

    {/* Laptop Screen */}
    <rect x="65" y="30" width="190" height="110" rx="12" fill="#1E1B4B" />
    <rect x="73" y="38" width="174" height="94" rx="8" fill="#FFFFFF" />

    {/* Document Header */}
    <rect x="85" y="48" width="150" height="12" rx="3" fill="#E0E7FF" />
    <rect x="85" y="65" width="90" height="6" rx="2" fill="#94A3B8" />
    <rect x="85" y="76" width="110" height="6" rx="2" fill="#CBD5E1" />
    <rect x="85" y="87" width="70" height="6" rx="2" fill="#CBD5E1" />

    {/* Seal Stamp */}
    <circle cx="205" cy="85" r="16" fill="#4338CA" />
    <circle cx="205" cy="85" r="12" fill="none" stroke="#EEF2FF" strokeWidth="2" strokeDasharray="3 2" />
    <path d="M201 85 L204 88 L209 82" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

    {/* Cursor pointer */}
    <path d="M220 100 L232 118 L225 120 L220 128 L214 125 L219 117 L212 115 Z" fill="#1E293B" stroke="white" strokeWidth="1.5" />

    {/* Laptop Base */}
    <path d="M45 142 L275 142 L260 152 L60 152 Z" fill="#64748B" />
  </svg>
);

// Illustration for Healthcare Card
export const HealthcareIllustration: React.FC<{ className?: string }> = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="320" height="180" rx="20" fill="#CCFBF1" />
    <circle cx="40" cy="40" r="30" fill="#99F6E4" opacity="0.5" />

    {/* Senior profile left */}
    <circle cx="110" cy="90" r="35" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
    <path d="M85 115 C85 100 95 90 110 90 C125 90 135 100 135 115" fill="#D97706" />
    {/* Glasses */}
    <circle cx="102" cy="82" r="7" stroke="#1E293B" strokeWidth="2" fill="none" />
    <circle cx="118" cy="82" r="7" stroke="#1E293B" strokeWidth="2" fill="none" />
    <line x1="109" y1="82" x2="111" y2="82" stroke="#1E293B" strokeWidth="2" />
    <path d="M92 78 C92 65 102 58 110 58 C118 58 128 65 128 78" stroke="#F8FAFC" strokeWidth="8" strokeLinecap="round" fill="none" />

    {/* Tablet Screen Right (showing Doctor) */}
    <rect x="170" y="35" width="100" height="120" rx="14" fill="#0F172A" />
    <rect x="176" y="42" width="88" height="106" rx="10" fill="#F0FDFA" />

    {/* Doctor avatar */}
    <circle cx="220" cy="78" r="20" fill="#0D9488" />
    {/* Stethoscope around doctor */}
    <path d="M210 75 C210 88 230 88 230 75" stroke="#F8FAFC" strokeWidth="2.5" fill="none" />
    <circle cx="220" cy="88" r="4" fill="#F59E0B" />
    
    {/* Heart symbol badge */}
    <rect x="195" y="110" width="50" height="20" rx="10" fill="#EF4444" />
    <path d="M216 117 C214 114 210 115 210 118 C210 122 220 126 220 126 C220 126 230 122 230 118 C230 115 226 114 224 117 L220 120 Z" fill="white" />
  </svg>
);

// Illustration for Cyber Safety Card
export const CyberIllustration: React.FC<{ className?: string }> = ({ className = "w-full h-full" }) => (
  <svg viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="320" height="180" rx="20" fill="#FEF2F2" />
    <circle cx="260" cy="140" r="40" fill="#FCA5A5" opacity="0.4" />

    {/* Shield */}
    <path d="M160 35 L220 55 C220 110 160 145 160 145 C160 145 100 110 100 55 L160 35 Z" fill="#DC2626" />
    <path d="M160 43 L210 61 C210 106 160 135 160 135 Z" fill="#EF4444" />

    {/* Lock Icon inside Shield */}
    <rect x="144" y="85" width="32" height="28" rx="6" fill="white" />
    <path d="M151 85 V75 C151 70 155 66 160 66 C165 66 169 70 169 75 V85" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" />
    <circle cx="160" cy="97" r="3" fill="#DC2626" />
  </svg>
);

// ================= TOPIC & STEP ILLUSTRATIONS FOR TUTORIAL PAGE =================

export const Step1Illustration: React.FC<{ className?: string }> = ({ className = "w-full h-full max-h-64" }) => (
  <div className={`w-full max-h-64 h-56 relative overflow-hidden rounded-2xl flex items-center justify-center bg-emerald-950/20 ${className}`}>
    <img 
      src={whatsappPhoneHandImg} 
      alt="WhatsApp Icon on Phone" 
      referrerPolicy="no-referrer"
      className="w-full h-full object-cover rounded-2xl"
    />
  </div>
);

export const Step2Illustration: React.FC<{ className?: string }> = ({ className = "w-full h-full max-h-64" }) => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    
    {/* Phone mockup */}
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* WhatsApp Header Bar */}
    <rect x="106" y="25" width="148" height="32" fill="#075E54" />
    <text x="120" y="46" fill="white" fontSize="13" fontWeight="bold">WhatsApp</text>

    {/* Contact List */}
    {/* Contact 1 (Highlighted) */}
    <rect x="112" y="65" width="136" height="36" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
    <circle cx="130" cy="83" r="12" fill="#3B82F6" />
    <rect x="148" y="75" width="60" height="6" rx="3" fill="#1E293B" />
    <rect x="148" y="85" width="40" height="4" rx="2" fill="#64748B" />

    {/* Contact 2 */}
    <circle cx="130" cy="120" r="12" fill="#EC4899" />
    <rect x="148" y="114" width="70" height="6" rx="3" fill="#475569" />
    <rect x="148" y="124" width="50" height="4" rx="2" fill="#94A3B8" />

    {/* Contact 3 */}
    <circle cx="130" cy="155" r="12" fill="#10B981" />
    <rect x="148" y="149" width="65" height="6" rx="3" fill="#475569" />
    <rect x="148" y="159" width="45" height="4" rx="2" fill="#94A3B8" />

    {/* Green dotted circle pointer */}
    <circle cx="180" cy="83" r="22" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

export const Step3Illustration: React.FC<{ className?: string }> = ({ className = "w-full h-full max-h-64" }) => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />

    {/* Phone Screen */}
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* Top Chat Bar with Camera Highlight */}
    <rect x="106" y="25" width="148" height="40" fill="#075E54" />
    <circle cx="124" cy="45" r="10" fill="#93C5FD" />
    <text x="138" y="49" fill="white" fontSize="11" fontWeight="bold">Grandkid</text>

    {/* Video Camera Icon Highlighted */}
    <circle cx="215" cy="45" r="14" fill="#16A34A" stroke="white" strokeWidth="2" />
    <path d="M210 41 H217 V49 H210 Z M217 43.5 L222 41 V49 L217 46.5 Z" fill="white" />

    {/* Call Icon */}
    <path d="M235 41 C235 45 238 48 241 48" stroke="white" strokeWidth="2" fill="none" />

    {/* Green dotted circle highlighting the Video Camera icon */}
    <circle cx="215" cy="45" r="20" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />

    {/* Chat area messages */}
    <rect x="116" y="85" width="80" height="24" rx="8" fill="#E2E8F0" />
    <rect x="160" y="120" width="86" height="28" rx="8" fill="#DCFCE7" />
  </svg>
);

export const Step4Illustration: React.FC<{ className?: string }> = ({ className = "w-full h-full max-h-64" }) => (
  <div className={`w-full max-h-64 h-56 relative overflow-hidden rounded-2xl flex items-center justify-center bg-slate-900 ${className}`}>
    <img 
      src={whatsappVideoCallImg} 
      alt="WhatsApp Video Call Screen" 
      referrerPolicy="no-referrer"
      className="w-full h-full object-cover rounded-2xl"
    />
  </div>
);

export const Step5Illustration: React.FC<{ className?: string }> = ({ className = "w-full h-full max-h-64" }) => (
  <div className={`w-full max-h-64 h-56 relative overflow-hidden rounded-2xl flex items-center justify-center bg-slate-900 ${className}`}>
    <img 
      src={whatsappVideoCallImg} 
      alt="Active Video Call with Red End Call Button" 
      referrerPolicy="no-referrer"
      className="w-full h-full object-cover rounded-2xl object-right"
    />
  </div>
);
