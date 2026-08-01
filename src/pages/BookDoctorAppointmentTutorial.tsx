import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Hospital, 
  Phone, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  ExternalLink, 
  AlertCircle,
  Clock,
  Calendar,
  User,
  ShieldAlert,
  PhoneCall
} from 'lucide-react';

interface BookDoctorAppointmentTutorialProps {
  onOpenCallSaathi: () => void;
}

// Step SVG Illustrations
const Step1Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="70" y="20" width="220" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
    
    {/* Browser Bar */}
    <rect x="70" y="20" width="220" height="32" fill="#E2E8F0" />
    <circle cx="86" cy="36" r="4" fill="#EF4444" />
    <circle cx="98" cy="36" r="4" fill="#F59E0B" />
    <circle cx="110" cy="36" r="4" fill="#10B981" />
    <rect x="122" y="28" width="156" height="16" rx="8" fill="#FFFFFF" />
    <text x="130" y="40" fill="#64748B" fontSize="9" fontWeight="bold">fortishealthcare.com</text>

    {/* Hospital Homepage Header */}
    <rect x="85" y="65" width="190" height="36" rx="8" fill="#0D9488" />
    <text x="100" y="87" fill="white" fontSize="13" fontWeight="extrabold">🏥 Hospital Official Portal</text>

    {/* Banner text */}
    <rect x="85" y="112" width="190" height="65" rx="10" fill="#CCFBF1" stroke="#14B8A6" strokeWidth="1.5" />
    <text x="180" y="134" textAnchor="middle" fill="#0F766E" fontSize="12" fontWeight="extrabold">Welcome to Quality Healthcare</text>
    <text x="180" y="152" textAnchor="middle" fill="#115E59" fontSize="10" fontWeight="bold">Online Consultation & Appointments</text>

    <circle cx="180" cy="83" r="24" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step2Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="70" y="20" width="220" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

    <rect x="70" y="20" width="220" height="36" fill="#0F766E" />
    <text x="180" y="43" textAnchor="middle" fill="white" fontSize="12" fontWeight="extrabold">Hospital Homepage</text>

    {/* Big Book Appointment Button highlighted */}
    <rect x="95" y="75" width="170" height="50" rx="14" fill="#0D9488" stroke="#14B8A6" strokeWidth="2" />
    <text x="180" y="105" textAnchor="middle" fill="white" fontSize="15" fontWeight="black">📅 Book Appointment</text>

    <rect x="95" y="140" width="80" height="30" rx="8" fill="#F1F5F9" />
    <text x="135" y="159" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="bold">Our Doctors</text>

    <rect x="185" y="140" width="80" height="30" rx="8" fill="#F1F5F9" />
    <text x="225" y="159" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="bold">Services</text>

    {/* Highlighted circle */}
    <circle cx="180" cy="100" r="32" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step3Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="70" y="20" width="220" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

    <text x="180" y="42" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="extrabold">Select Speciality</text>

    {/* Grid of Specialities */}
    <rect x="85" y="55" width="80" height="35" rx="8" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.5" />
    <text x="125" y="76" textAnchor="middle" fill="#0F766E" fontSize="9" fontWeight="black">🩺 General Physician</text>

    <rect x="175" y="55" width="80" height="35" rx="8" fill="#F1F5F9" />
    <text x="215" y="76" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="bold">❤️ Cardiologist</text>

    <rect x="85" y="98" width="80" height="35" rx="8" fill="#F1F5F9" />
    <text x="125" y="119" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="bold">🦴 Orthopaedic</text>

    <rect x="175" y="98" width="80" height="35" rx="8" fill="#F1F5F9" />
    <text x="215" y="119" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="bold">👁️ Eye Specialist</text>

    <rect x="130" y="141" width="100" height="35" rx="8" fill="#F1F5F9" />
    <text x="180" y="162" textAnchor="middle" fill="#475569" fontSize="9" fontWeight="bold">✨ Dermatologist</text>

    <circle cx="125" cy="72" r="24" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step4Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="70" y="20" width="220" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

    <text x="180" y="42" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="extrabold">Available Specialists</text>

    {/* Doctor 1 (Selected) */}
    <rect x="85" y="55" width="190" height="58" rx="10" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.5" />
    <circle cx="110" cy="84" r="16" fill="#0D9488" />
    <text x="110" y="89" textAnchor="middle" fill="white" fontSize="14">👨‍⚕️</text>
    <text x="135" y="76" fill="#0F766E" fontSize="11" fontWeight="extrabold">Dr. Rajesh Sharma</text>
    <text x="135" y="90" fill="#115E59" fontSize="9" fontWeight="bold">Senior General Physician (15+ yrs exp)</text>
    <rect x="220" y="70" width="45" height="22" rx="6" fill="#0D9488" />
    <text x="242" y="84" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold">Select</text>

    {/* Doctor 2 */}
    <rect x="85" y="122" width="190" height="52" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
    <circle cx="110" cy="148" r="14" fill="#94A3B8" />
    <text x="110" y="153" textAnchor="middle" fill="white" fontSize="12">👩‍⚕️</text>
    <text x="135" y="142" fill="#334155" fontSize="10" fontWeight="bold">Dr. Anita Roy</text>
    <text x="135" y="155" fill="#64748B" fontSize="8">Consultant Physician</text>

    <circle cx="242" cy="81" r="16" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step5Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="70" y="20" width="220" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

    <text x="180" y="42" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="extrabold">Select Date & Time Slot</text>

    {/* Date Picker */}
    <rect x="85" y="55" width="55" height="40" rx="8" fill="#0D9488" />
    <text x="112" y="73" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">Today</text>
    <text x="112" y="87" textAnchor="middle" fill="white" fontSize="11" fontWeight="black">10 AUG</text>

    <rect x="150" y="55" width="55" height="40" rx="8" fill="#F1F5F9" />
    <text x="177" y="73" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="bold">Tomorrow</text>
    <text x="177" y="87" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="bold">11 AUG</text>

    <rect x="215" y="55" width="55" height="40" rx="8" fill="#F1F5F9" />
    <text x="242" y="73" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="bold">Wed</text>
    <text x="242" y="87" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="bold">12 AUG</text>

    {/* Time slots */}
    <text x="85" y="115" fill="#0F172A" fontSize="10" fontWeight="bold">Available Time Slots:</text>

    <rect x="85" y="125" width="85" height="30" rx="6" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.5" />
    <text x="127" y="144" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="extrabold">⏰ 10:30 AM</text>

    <rect x="180" y="125" width="85" height="30" rx="6" fill="#F1F5F9" />
    <text x="222" y="144" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="bold">⏰ 02:00 PM</text>

    <circle cx="127" cy="140" r="20" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step6Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="70" y="20" width="220" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

    <text x="180" y="42" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="extrabold">Patient Details Form</text>

    <text x="85" y="62" fill="#475569" fontSize="9" fontWeight="bold">Patient Name</text>
    <rect x="85" y="68" width="190" height="26" rx="6" fill="#F8FAFC" stroke="#0D9488" strokeWidth="1.5" />
    <text x="95" y="85" fill="#0F172A" fontSize="10" fontWeight="bold">Ramesh Sharma</text>

    <text x="85" y="107" fill="#475569" fontSize="9" fontWeight="bold">Mobile Number</text>
    <rect x="85" y="113" width="190" height="26" rx="6" fill="#F8FAFC" stroke="#0D9488" strokeWidth="1.5" />
    <text x="95" y="130" fill="#0F172A" fontSize="10" fontWeight="bold">98765 43210</text>

    <text x="85" y="152" fill="#475569" fontSize="9" fontWeight="bold">Email (Optional)</text>
    <rect x="85" y="158" width="190" height="24" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
    <text x="95" y="174" fill="#64748B" fontSize="9">ramesh@example.com</text>

    <circle cx="180" cy="81" r="20" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step7Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="70" y="20" width="220" height="180" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />

    <text x="180" y="42" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="extrabold">Review & Confirm</text>

    <rect x="85" y="55" width="190" height="80" rx="10" fill="#F0FDFA" stroke="#14B8A6" strokeWidth="1.5" />
    <text x="95" y="75" fill="#0F766E" fontSize="10" fontWeight="bold">Doctor: Dr. Rajesh Sharma</text>
    <text x="95" y="92" fill="#0F766E" fontSize="10" fontWeight="bold">Date: Today, 10 Aug at 10:30 AM</text>
    <text x="95" y="109" fill="#0F766E" fontSize="10" fontWeight="bold">Patient: Ramesh Sharma (68 Yrs)</text>

    {/* Confirm Button */}
    <rect x="105" y="148" width="150" height="36" rx="10" fill="#0D9488" />
    <text x="180" y="171" textAnchor="middle" fill="white" fontSize="13" fontWeight="extrabold">Confirm Booking ➔</text>

    <circle cx="180" cy="166" r="22" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const Step8Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="70" y="20" width="220" height="180" rx="16" fill="#F0FDFA" stroke="#14B8A6" strokeWidth="2" />

    <circle cx="180" cy="65" r="22" fill="#10B981" />
    <path d="M172 65 L177 70 L188 59" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

    <text x="180" y="102" textAnchor="middle" fill="#0F766E" fontSize="14" fontWeight="black">Appointment Booked!</text>
    <text x="180" y="120" textAnchor="middle" fill="#115E59" fontSize="11" fontWeight="bold">Booking ID: FORT-90812</text>

    <rect x="90" y="135" width="180" height="42" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
    <text x="180" y="152" textAnchor="middle" fill="#6B21A8" fontSize="10" fontWeight="bold">💬 Confirmation SMS sent to your phone</text>
    <text x="180" y="166" textAnchor="middle" fill="#475569" fontSize="9">Take a screenshot or save SMS</text>
  </svg>
);

export const BookDoctorAppointmentTutorial: React.FC<BookDoctorAppointmentTutorialProps> = ({ onOpenCallSaathi }) => {
  const navigate = useNavigate();

  const hospitals = [
    {
      name: 'Fortis Hospitals',
      desc: 'One of India\'s leading multi-speciality healthcare providers offering online doctor appointment booking and digital healthcare services.',
      website: 'https://www.fortishealthcare.com',
      badge: 'Multi-Speciality'
    },
    {
      name: 'Dr. L. H. Hiranandani Hospital',
      desc: 'Offers online appointment booking, specialist consultations, health packages, and emergency medical services.',
      website: 'https://www.hiranandanihospital.org',
      badge: 'Super Speciality'
    },
    {
      name: 'Apollo Hospitals',
      desc: 'Provides online appointments, video consultations, health records, and access to specialists across India.',
      website: 'https://www.apollohospitals.com',
      badge: 'Pan-India Network'
    },
    {
      name: 'Kokilaben Dhirubhai Ambani Hospital',
      desc: 'Provides online appointment booking and advanced multi-speciality healthcare services.',
      website: 'https://www.kokilabenhospital.com',
      badge: 'Advanced Care'
    }
  ];

  const steps = [
    {
      step: 1,
      title: "Open your preferred hospital's official website",
      description: 'Visit the official website of the hospital on your mobile phone or computer browser.',
      detail: 'Open Chrome or Safari browser, type the official hospital web address (e.g. fortishealthcare.com), and tap enter.',
      illustration: <Step1Illustration />
    },
    {
      step: 2,
      title: 'Click "Book Appointment"',
      description: 'Look for the Book Appointment button on the homepage.',
      detail: 'On the main hospital homepage, tap the clearly marked "Book Appointment" or "Book Consultation" button.',
      illustration: <Step2Illustration />
    },
    {
      step: 3,
      title: 'Select the medical speciality',
      description: 'Choose the department or speciality required for your health concern.',
      detail: 'Select from common specialities like General Physician, Cardiologist, Orthopaedic, Eye Specialist, or Dermatologist.',
      illustration: <Step3Illustration />
    },
    {
      step: 4,
      title: 'Choose your preferred doctor',
      description: 'Browse the list of doctors, their experience, and select your doctor.',
      detail: 'View doctor profiles, qualifications, available languages, and tap on your preferred specialist.',
      illustration: <Step4Illustration />
    },
    {
      step: 5,
      title: 'Select a suitable date and available time slot',
      description: 'Pick a date and time that fits your schedule.',
      detail: 'Select an available date on the calendar, then choose a morning or afternoon time slot.',
      illustration: <Step5Illustration />
    },
    {
      step: 6,
      title: 'Enter your personal details',
      description: 'Fill in the patient details accurately.',
      detail: 'Type your Full Name, Mobile Number, Age, and Email address (if requested).',
      illustration: <Step6Illustration />
    },
    {
      step: 7,
      title: 'Review your information and confirm the appointment',
      description: 'Double-check all details before final submission.',
      detail: 'Verify the doctor name, date, time, and patient details, then tap "Confirm Booking".',
      illustration: <Step7Illustration />
    },
    {
      step: 8,
      title: 'Save your appointment confirmation or SMS for future reference',
      description: 'Keep your confirmation SMS or screenshot safe.',
      detail: 'You will receive a text message (SMS) on your mobile with your booking ID and appointment details. Show this at the hospital reception.',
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
          
          <span className="text-xs sm:text-sm font-extrabold bg-teal-100 text-teal-800 px-3 py-1 rounded-full border border-teal-200">
            Healthcare
          </span>
        </div>
      </div>

      <div className="max-w-xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        {/* Title Header */}
        <div className="text-center space-y-4 pt-2">
          <div className="w-20 h-20 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center mx-auto shadow-xs border border-teal-200">
            <Hospital size={40} strokeWidth={2.2} />
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Book a Doctor Appointment Online
          </h1>

          <p className="text-slate-600 text-lg sm:text-xl font-normal leading-relaxed">
            Many hospitals now allow patients to book appointments online, making healthcare more convenient and reducing waiting time.
          </p>
        </div>

        {/* Section 1 — Popular Hospitals */}
        <section className="space-y-5">
          <div className="flex items-center gap-2.5 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            <Sparkles size={28} className="text-teal-600" />
            <h2>Popular Hospitals</h2>
          </div>

          <div className="space-y-4">
            {hospitals.map((h, idx) => (
              <div 
                key={idx} 
                className="bg-white border-2 border-slate-200 rounded-[2rem] p-6 sm:p-7 space-y-4 shadow-xs hover:border-teal-300 transition-all"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-teal-100 text-teal-800 rounded-2xl flex items-center justify-center font-black text-2xl shrink-0">
                      🏥
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                        {h.name}
                      </h3>
                      <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-md border border-teal-200">
                        {h.badge}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
                  {h.desc}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={h.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 active:scale-[0.98] text-white font-extrabold py-3 px-5 rounded-xl text-base shadow-xs transition-all focus:outline-none focus:ring-4 focus:ring-teal-200"
                  >
                    <span>Visit Website</span>
                    <ExternalLink size={18} />
                  </a>

                  <a
                    href={h.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 active:scale-[0.98] text-slate-800 font-extrabold py-3 px-5 rounded-xl text-base transition-all"
                  >
                    <span>Book Appointment</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2 — How to Book an Appointment */}
        <section className="space-y-6 pt-4">
          <div className="flex items-center gap-2.5 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            <Calendar size={28} className="text-teal-600" />
            <h2>How to Book an Appointment</h2>
          </div>

          <div className="space-y-8 sm:space-y-10">
            {steps.map((s) => (
              <div 
                key={s.step} 
                className="bg-white rounded-[2rem] sm:rounded-[2.5rem] border-2 border-slate-200 overflow-hidden shadow-xs hover:border-slate-300 transition-all"
              >
                {/* Step Banner */}
                <div className="bg-slate-50 border-b border-slate-200/80 px-6 py-4 flex items-center gap-3">
                  <span className="w-10 h-10 bg-teal-600 text-white rounded-xl flex items-center justify-center font-black text-xl shadow-2xs">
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
        </section>

        {/* Helpful Tips */}
        <section className="space-y-4 pt-4">
          <div className="flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            <Sparkles size={28} className="text-teal-600" />
            <h2>Helpful Tips</h2>
          </div>

          <div className="space-y-3">
            {[
              "Reach the hospital at least 15–20 minutes before your appointment.",
              "Carry your Aadhaar Card or another valid ID if required.",
              "Carry previous prescriptions and medical reports.",
              "Keep your appointment confirmation message available."
            ].map((tip, idx) => (
              <div 
                key={idx} 
                className="flex items-start gap-3.5 p-4 sm:p-5 bg-teal-50/80 border border-teal-200/80 rounded-2xl sm:rounded-3xl shadow-2xs"
              >
                <div className="p-1 bg-teal-100 text-teal-800 rounded-full shrink-0 mt-0.5">
                  <CheckCircle2 size={20} strokeWidth={2.5} />
                </div>
                <p className="text-teal-950 font-semibold text-base sm:text-lg leading-relaxed">
                  {tip}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Emergency Helplines */}
        <section className="space-y-4 pt-4">
          <div className="flex items-center gap-2.5 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            <ShieldAlert size={28} className="text-red-600" />
            <h2>Emergency Helplines</h2>
          </div>

          <div className="space-y-4">
            {/* Helpline 1: 112 */}
            <div className="bg-red-50 border-2 border-red-200 rounded-3xl p-6 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">🚨</span>
                  <h3 className="text-xl font-extrabold text-red-950">National Emergency Response</h3>
                </div>
                <a 
                  href="tel:112"
                  className="bg-red-600 hover:bg-red-700 text-white font-black px-4 py-2 rounded-xl text-xl shadow-xs transition-all inline-flex items-center gap-1.5"
                >
                  <PhoneCall size={20} />
                  <span>112</span>
                </a>
              </div>
              <p className="text-red-900 font-medium text-base">For Police, Fire, and Medical Emergencies.</p>
            </div>

            {/* Helpline 2: 108 */}
            <div className="bg-orange-50 border-2 border-orange-200 rounded-3xl p-6 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">🚑</span>
                  <h3 className="text-xl font-extrabold text-orange-950">Ambulance</h3>
                </div>
                <a 
                  href="tel:108"
                  className="bg-orange-600 hover:bg-orange-700 text-white font-black px-4 py-2 rounded-xl text-xl shadow-xs transition-all inline-flex items-center gap-1.5"
                >
                  <PhoneCall size={20} />
                  <span>108</span>
                </a>
              </div>
              <p className="text-orange-900 font-medium text-base">Emergency ambulance service available in many states.</p>
            </div>

            {/* Helpline 3: 1066 */}
            <div className="bg-rose-50 border-2 border-rose-200 rounded-3xl p-6 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">❤️</span>
                  <h3 className="text-xl font-extrabold text-rose-950">Apollo Emergency</h3>
                </div>
                <a 
                  href="tel:1066"
                  className="bg-rose-600 hover:bg-rose-700 text-white font-black px-4 py-2 rounded-xl text-xl shadow-xs transition-all inline-flex items-center gap-1.5"
                >
                  <PhoneCall size={20} />
                  <span>1066</span>
                </a>
              </div>
              <p className="text-rose-900 font-medium text-base">Apollo Hospitals emergency helpline.</p>
            </div>

            {/* Helpline 4: Hiranandani */}
            <div className="bg-teal-50 border-2 border-teal-200 rounded-3xl p-6 space-y-3 shadow-2xs">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">🏥</span>
                <h3 className="text-xl font-extrabold text-teal-950">Hiranandani Hospital Emergency</h3>
              </div>
              <div className="space-y-2 pt-1 text-teal-950 font-semibold text-base">
                <div className="flex items-center justify-between bg-white p-3 rounded-2xl border border-teal-200">
                  <span>Emergency Helpline:</span>
                  <a href="tel:+918424007007" className="text-teal-700 font-black text-lg underline">
                    +91 8424007007
                  </a>
                </div>
                <div className="flex items-center justify-between bg-white p-3 rounded-2xl border border-teal-200">
                  <span>Emergency Dept:</span>
                  <a href="tel:02271023322" className="text-teal-700 font-black text-lg underline">
                    022-7102-3322 / 3323
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation Action Buttons */}
        <section className="space-y-4 pt-4">
          <button
            onClick={() => navigate('/')}
            className="w-full bg-teal-600 hover:bg-teal-700 active:scale-[0.98] text-white font-extrabold py-4 px-6 rounded-2xl sm:rounded-3xl text-xl shadow-md transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-teal-200"
          >
            <span>Back to Home Screen</span>
          </button>

          <button
            onClick={onOpenCallSaathi}
            className="w-full bg-white hover:bg-slate-50 border-2 border-slate-300 active:scale-[0.98] text-slate-800 font-extrabold py-4 px-6 rounded-2xl sm:rounded-3xl text-xl shadow-2xs transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-4 focus:ring-slate-200"
          >
            <Phone size={22} className="text-teal-600" fill="currentColor" />
            <span>Ask for more help</span>
          </button>
        </section>
      </div>
    </div>
  );
};
