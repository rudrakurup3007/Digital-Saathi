import React from 'react';
import { Heart, ShieldCheck, Users, CheckCircle2, Phone } from 'lucide-react';

interface AboutProps {
  onOpenCallSaathi: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenCallSaathi }) => {
  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-16">
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        {/* About Header */}
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-orange-100 text-[#EA580C] rounded-full flex items-center justify-center mx-auto shadow-sm">
            <Heart size={40} fill="currentColor" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
            About Digital Saathi
          </h1>
          <p className="text-slate-600 text-lg leading-relaxed">
            Empowering senior citizens with digital independence through simple, patient, and accessible learning.
          </p>
        </div>

        {/* Mission Statement Box */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
          <h2 className="text-2xl font-bold text-[#0F172A]">Our Mission</h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Technology should connect generations, not alienate them. Digital Saathi was created to remove fear and complexity from smartphones, enabling elders to video call family, make safe digital payments, and access essential services independently.
          </p>
        </div>

        {/* Design Principles */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#0F172A]">Built For Senior Citizens</h2>
          
          <div className="grid gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-start gap-4">
              <div className="p-2.5 bg-emerald-100 text-emerald-700 rounded-xl shrink-0">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900">Large Readable Fonts</h3>
                <p className="text-slate-600 text-sm">Clear typography and generous spacing so reading is comfortable on any device.</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-start gap-4">
              <div className="p-2.5 bg-blue-100 text-blue-700 rounded-xl shrink-0">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900">Safety & Security First</h3>
                <p className="text-slate-600 text-sm">Every tutorial emphasizes online safety, scam prevention, and privacy best practices.</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-start gap-4">
              <div className="p-2.5 bg-purple-100 text-purple-700 rounded-xl shrink-0">
                <Users size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900">Patient Helpline Volunteers</h3>
                <p className="text-slate-600 text-sm">Free one-on-one telephone guidance in regional Indian languages whenever you need a hand.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-orange-50 border-2 border-orange-100 rounded-3xl p-6 text-center space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">Have questions or need help?</h2>
          <p className="text-slate-700 text-base">Connect directly with our Digital Saathi team members for guidance.</p>
          <button
            onClick={onOpenCallSaathi}
            className="w-full bg-[#EA580C] hover:bg-[#D97706] text-white font-extrabold py-3.5 px-6 rounded-2xl text-lg shadow-sm inline-flex items-center justify-center gap-2"
          >
            <Phone size={20} fill="currentColor" />
            <span>Call a Saathi</span>
          </button>
        </div>
      </div>
    </div>
  );
};
