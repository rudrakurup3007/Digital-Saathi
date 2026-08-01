import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CallSaathiModal } from './components/CallSaathiModal';
import { ScrollToTop } from './components/ScrollToTop';
import { Home } from './pages/Home';
import { Tutorial } from './pages/Tutorial';
import { CyberSafety } from './pages/CyberSafety';
import { SendPhotosTutorial } from './pages/SendPhotosTutorial';
import { SaveContactTutorial } from './pages/SaveContactTutorial';
import { DownloadAppTutorial } from './pages/DownloadAppTutorial';
import { ConnectWifiTutorial } from './pages/ConnectWifiTutorial';
import { FindFilesTutorial } from './pages/FindFilesTutorial';
import { ScanAndPayTutorial } from './pages/ScanAndPayTutorial';
import { BankingAppsTutorial } from './pages/BankingAppsTutorial';
import { DownloadAadhaarTutorial } from './pages/DownloadAadhaarTutorial';
import { UpdateAadhaarAddressTutorial } from './pages/UpdateAadhaarAddressTutorial';
import { LinkAadhaarPanTutorial } from './pages/LinkAadhaarPanTutorial';
import { SeniorCitizenCardTutorial } from './pages/SeniorCitizenCardTutorial';
import { AvyaySchemePage } from './pages/AvyaySchemePage';
import { BookDoctorAppointmentTutorial } from './pages/BookDoctorAppointmentTutorial';
import { AyushmanBharatCardTutorial } from './pages/AyushmanBharatCardTutorial';
import { Learn } from './pages/Learn';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

export default function App() {
  const [isCallSaathiOpen, setIsCallSaathiOpen] = useState<boolean>(false);

  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen font-sans bg-[#F8FAFC] text-[#0F172A] selection:bg-orange-100 antialiased">
        {/* Navigation Bar */}
        <Navbar onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />

        {/* Main Content Area */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
            <Route path="/learn" element={<Learn onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
            <Route path="/cyber-safety" element={<CyberSafety onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
            <Route path="/tutorial/cyber" element={<CyberSafety onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
            <Route path="/tutorial/send-photos" element={<SendPhotosTutorial onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
            <Route path="/tutorial/whatsapp-photos" element={<SendPhotosTutorial onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
            <Route path="/tutorial/save-contact" element={<SaveContactTutorial onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
            <Route path="/tutorial/download-app" element={<DownloadAppTutorial onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
            <Route path="/tutorial/connect-wifi" element={<ConnectWifiTutorial onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
            <Route path="/tutorial/find-files" element={<FindFilesTutorial onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
            <Route path="/tutorial/scan-and-pay" element={<ScanAndPayTutorial onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
            <Route path="/tutorial/banking-apps" element={<BankingAppsTutorial onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
            <Route path="/tutorial/download-aadhaar" element={<DownloadAadhaarTutorial onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
            <Route path="/tutorial/update-aadhaar-address" element={<UpdateAadhaarAddressTutorial onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
            <Route path="/tutorial/link-aadhaar-pan" element={<LinkAadhaarPanTutorial onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
            <Route path="/tutorial/senior-citizen-card" element={<SeniorCitizenCardTutorial onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
            <Route path="/tutorial/avyay-scheme" element={<AvyaySchemePage onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
            <Route path="/tutorial/book-doctor-appointment" element={<BookDoctorAppointmentTutorial onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
            <Route path="/tutorial/ayushman-bharat-card" element={<AyushmanBharatCardTutorial onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
            <Route path="/tutorial/:id" element={<Tutorial onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
            <Route path="/about" element={<About onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
            <Route path="/contact" element={<Contact onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer onOpenCallSaathi={() => setIsCallSaathiOpen(true)} />

        {/* Call a Saathi Modal */}
        <CallSaathiModal
          isOpen={isCallSaathiOpen}
          onClose={() => setIsCallSaathiOpen(false)}
        />
      </div>
    </Router>
  );
}
