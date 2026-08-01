import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FolderOpen, 
  Phone, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  Smartphone, 
  Apple, 
  Folder, 
  Image as ImageIcon, 
  FileText 
} from 'lucide-react';

interface FindFilesTutorialProps {
  onOpenCallSaathi: () => void;
}

// Android Illustrations
const AndroidPhotosStep1Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="110" y="15" width="140" height="190" rx="20" fill="#0F172A" />
    <rect x="116" y="25" width="128" height="170" rx="14" fill="#FFFFFF" />

    {/* Gallery Icon */}
    <rect x="156" y="80" width="48" height="48" rx="12" fill="#EC407A" />
    <text x="180" y="112" textAnchor="middle" fill="white" fontSize="24">🖼</text>

    <text x="180" y="145" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="bold">Gallery / Photos</text>

    <circle cx="180" cy="104" r="32" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const AndroidPhotosStep2Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* Gallery Albums Screen */}
    <rect x="112" y="40" width="64" height="64" rx="8" fill="#38BDF8" />
    <text x="144" y="118" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="bold">Camera</text>

    <rect x="184" y="40" width="64" height="64" rx="8" fill="#22C55E" />
    <text x="216" y="118" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="bold">WhatsApp</text>

    <rect x="112" y="128" width="64" height="50" rx="8" fill="#F59E0B" />
    <rect x="184" y="128" width="64" height="50" rx="8" fill="#8B5CF6" />
  </svg>
);

const AndroidFilesStep1Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="110" y="15" width="140" height="190" rx="20" fill="#0F172A" />
    <rect x="116" y="25" width="128" height="170" rx="14" fill="#FFFFFF" />

    {/* My Files Icon */}
    <rect x="156" y="80" width="48" height="48" rx="12" fill="#EAB308" />
    <text x="180" y="112" textAnchor="middle" fill="white" fontSize="24">📂</text>

    <text x="180" y="145" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="bold">My Files</text>

    <circle cx="180" cy="104" r="32" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const AndroidFilesStep2Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    <text x="116" y="44" fill="#0F172A" fontSize="11" fontWeight="bold">Categories</text>

    {/* Folder items */}
    <rect x="114" y="55" width="132" height="26" rx="6" fill="#FEF3C7" border="1" />
    <text x="124" y="72" fill="#D97706" fontSize="10">📥 Downloads</text>

    <rect x="114" y="86" width="132" height="26" rx="6" fill="#DBEAFE" />
    <text x="124" y="103" fill="#1D4ED8" fontSize="10">📄 Documents</text>

    <rect x="114" y="117" width="132" height="26" rx="6" fill="#DCFCE7" />
    <text x="124" y="134" fill="#15803D" fontSize="10">🖼 Images</text>

    <rect x="114" y="148" width="132" height="26" rx="6" fill="#F3E8FF" />
    <text x="124" y="165" fill="#7E22CE" fontSize="10">🎥 Videos</text>
  </svg>
);

const AndroidFilesStep3Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    {/* PDF document opened preview */}
    <rect x="116" y="45" width="128" height="130" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="2" />
    <rect x="126" y="55" width="108" height="30" rx="6" fill="#EFF6FF" />
    <text x="134" y="74" fill="#1D4ED8" fontSize="10" fontWeight="bold">📄 Electricity_Bill.pdf</text>

    <rect x="126" y="95" width="108" height="6" rx="3" fill="#CBD5E1" />
    <rect x="126" y="107" width="90" height="6" rx="3" fill="#CBD5E1" />
    <rect x="126" y="119" width="100" height="6" rx="3" fill="#CBD5E1" />

    <text x="180" y="188" textAnchor="middle" fill="#16A34A" fontSize="10" fontWeight="bold">Tap file to open</text>
  </svg>
);

// iPhone Illustrations
const IPhonePhotosStep1Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="110" y="15" width="140" height="190" rx="20" fill="#0F172A" />
    <rect x="116" y="25" width="128" height="170" rx="14" fill="#FFFFFF" />

    {/* Photos Icon */}
    <rect x="156" y="80" width="48" height="48" rx="12" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="2" />
    <circle cx="180" cy="104" r="14" fill="#F43F5E" />
    <circle cx="174" cy="98" r="8" fill="#38BDF8" opacity="0.8" />
    <circle cx="186" cy="98" r="8" fill="#F59E0B" opacity="0.8" />

    <text x="180" y="145" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="bold">Photos</text>

    <circle cx="180" cy="104" r="32" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const IPhonePhotosStep2Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    <rect x="112" y="40" width="64" height="64" rx="8" fill="#60A5FA" />
    <text x="144" y="118" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="bold">Recents</text>

    <rect x="184" y="40" width="64" height="64" rx="8" fill="#F472B6" />
    <text x="216" y="118" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="bold">Favorites</text>
  </svg>
);

const IPhoneFilesStep1Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="110" y="15" width="140" height="190" rx="20" fill="#0F172A" />
    <rect x="116" y="25" width="128" height="170" rx="14" fill="#FFFFFF" />

    {/* iPhone Files Icon */}
    <rect x="156" y="80" width="48" height="48" rx="12" fill="#38BDF8" />
    <text x="180" y="112" textAnchor="middle" fill="white" fontSize="24">📂</text>

    <text x="180" y="145" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="bold">Files</text>

    <circle cx="180" cy="104" r="32" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
  </svg>
);

const IPhoneFilesStep2Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    <text x="116" y="44" fill="#0F172A" fontSize="11" fontWeight="bold">Locations</text>

    <rect x="114" y="55" width="132" height="28" rx="6" fill="#F1F5F9" />
    <text x="124" y="73" fill="#0284C7" fontSize="10">☁️ iCloud Drive</text>

    <rect x="114" y="90" width="132" height="28" rx="6" fill="#F1F5F9" />
    <text x="124" y="108" fill="#0284C7" fontSize="10">📱 On My iPhone</text>

    <rect x="114" y="125" width="132" height="28" rx="6" fill="#FEF3C7" />
    <text x="124" y="143" fill="#D97706" fontSize="10">📥 Downloads</text>
  </svg>
);

const IPhoneFilesStep3Illustration: React.FC = () => (
  <svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-64">
    <rect width="360" height="220" rx="16" fill="#F1F5F9" />
    <rect x="100" y="15" width="160" height="190" rx="20" fill="#0F172A" />
    <rect x="106" y="25" width="148" height="170" rx="14" fill="#FFFFFF" />

    <rect x="116" y="45" width="128" height="130" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="2" />
    <rect x="126" y="55" width="108" height="30" rx="6" fill="#E0F2FE" />
    <text x="134" y="74" fill="#0369A1" fontSize="10" fontWeight="bold">📄 Pension_Slip.pdf</text>

    <rect x="126" y="95" width="108" height="6" rx="3" fill="#CBD5E1" />
    <rect x="126" y="107" width="90" height="6" rx="3" fill="#CBD5E1" />

    <text x="180" y="188" textAnchor="middle" fill="#16A34A" fontSize="10" fontWeight="bold">Tap file to preview</text>
  </svg>
);

export const FindFilesTutorial: React.FC<FindFilesTutorialProps> = ({ onOpenCallSaathi }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'android' | 'iphone'>('android');

  const androidSections = [
    {
      sectionTitle: "Section 1 – Photos & Videos",
      icon: <ImageIcon className="text-pink-600" size={24} />,
      steps: [
        {
          step: 1,
          title: "Open the Gallery or Google Photos App",
          description: "Open the Gallery or Google Photos app on your phone.",
          detail: "Find the photo icon on your home screen and tap it once to open your photos.",
          illustration: <AndroidPhotosStep1Illustration />
        },
        {
          step: 2,
          title: "Browse Your Albums",
          description: "Select Albums or Pictures at the bottom.",
          detail: "You will see organized folders like Camera, WhatsApp Images, and Screenshots.",
          illustration: <AndroidPhotosStep2Illustration />
        }
      ]
    },
    {
      sectionTitle: "Section 2 – Documents & Files",
      icon: <FileText className="text-amber-600" size={24} />,
      steps: [
        {
          step: 1,
          title: "Open the My Files App",
          description: "Open the My Files or Files application.",
          detail: "Look for the yellow or blue folder icon labeled 'My Files' or 'Files'.",
          illustration: <AndroidFilesStep1Illustration />
        },
        {
          step: 2,
          title: "Browse Folders",
          description: "Browse folders such as Downloads, Documents, Images, Videos.",
          detail: "Tap 'Downloads' for downloaded PDFs or 'Documents' for official files.",
          illustration: <AndroidFilesStep2Illustration />
        },
        {
          step: 3,
          title: "Tap Any File to Open",
          description: "Tap a file gently to open and view it.",
          detail: "The file will open so you can read, share, or view it clearly.",
          illustration: <AndroidFilesStep3Illustration />
        }
      ]
    }
  ];

  const iphoneSections = [
    {
      sectionTitle: "Section 1 – Photos & Videos",
      icon: <ImageIcon className="text-pink-600" size={24} />,
      steps: [
        {
          step: 1,
          title: "Open the Photos App",
          description: "Open the Photos app on your iPhone.",
          detail: "Find the colorful pinwheel icon labeled 'Photos' on your main screen.",
          illustration: <IPhonePhotosStep1Illustration />
        },
        {
          step: 2,
          title: "Browse Recent Photos or Albums",
          description: "Tap Library or Albums at the bottom.",
          detail: "You can view all your recent pictures or browse specific photo albums.",
          illustration: <IPhonePhotosStep2Illustration />
        }
      ]
    },
    {
      sectionTitle: "Section 2 – Files",
      icon: <FileText className="text-sky-600" size={24} />,
      steps: [
        {
          step: 1,
          title: "Open the Files App",
          description: "Open the Files app.",
          detail: "Find the blue folder icon labeled 'Files' on your iPhone.",
          illustration: <IPhoneFilesStep1Illustration />
        },
        {
          step: 2,
          title: "Browse File Locations",
          description: "Browse locations such as On My iPhone, iCloud Drive, Downloads.",
          detail: "Tap 'Downloads' or 'On My iPhone' to locate downloaded documents.",
          illustration: <IPhoneFilesStep2Illustration />
        },
        {
          step: 3,
          title: "Tap a File to Open It",
          description: "Tap any file once to open its preview.",
          detail: "You can view, read, or forward the document directly from the preview screen.",
          illustration: <IPhoneFilesStep3Illustration />
        }
      ]
    }
  ];

  const currentSections = activeTab === 'android' ? androidSections : iphoneSections;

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
          <div className="w-20 h-20 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto shadow-xs border border-amber-200">
            <FolderOpen size={40} strokeWidth={2.2} />
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            How to Find Files & Photos
          </h1>

          <p className="text-slate-600 text-lg sm:text-xl font-normal leading-relaxed">
            Learn where your photos, videos, and downloaded files are stored and how to access them.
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

        {/* Render Sections (Section 1 - Photos & Section 2 - Files) */}
        {currentSections.map((sec, secIdx) => (
          <div key={secIdx} className="space-y-6 pt-2">
            {/* Section Header */}
            <div className="bg-slate-100 border-2 border-slate-200 rounded-2xl p-4 sm:p-5 flex items-center gap-3">
              <div className="p-2 bg-white rounded-xl shadow-2xs">
                {sec.icon}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                {sec.sectionTitle}
              </h2>
            </div>

            {/* Steps in section */}
            <div className="space-y-6">
              {sec.steps.map((s, stepIdx) => (
                <div 
                  key={stepIdx} 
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
          </div>
        ))}

        {/* Helpful Tips Section */}
        <section className="space-y-4 pt-4">
          <div className="flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            <Sparkles size={28} className="text-amber-600" />
            <h2>Helpful Tips</h2>
          </div>

          <div className="space-y-3">
            {[
              "Photos are usually stored in the Gallery or Photos app.",
              "Documents are stored separately inside the Files application.",
              "Use the search feature inside the Gallery or Files app if you cannot find something.",
              "Organizing your files into folders makes them easier to locate later."
            ].map((tip, idx) => (
              <div 
                key={idx} 
                className="flex items-start gap-3.5 p-4 sm:p-5 bg-amber-50/80 border border-amber-200/80 rounded-2xl sm:rounded-3xl shadow-2xs"
              >
                <div className="p-1 bg-amber-100 text-amber-700 rounded-full shrink-0 mt-0.5">
                  <CheckCircle2 size={20} strokeWidth={2.5} />
                </div>
                <p className="text-amber-950 font-semibold text-base sm:text-lg leading-relaxed">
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
