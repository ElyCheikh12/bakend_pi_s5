
import React from 'react';
import AboutSection from './AboutSection';
import CareerJourney from './CareerJourney';

const PartageProfil: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-8 md:p-12 lg:p-20">
      <div className="w-full max-w-6xl bg-[#0f172a] rounded-3xl border border-slate-800/50 shadow-2xl shadow-black/50 overflow-hidden">
        {/* Main Content Container */}
        <div className="p-8 md:p-12">
          
          {/* Main Title */}
          <h1 className="text-3xl font-extrabold text-white mb-12 tracking-tight">
            About <span className="text-cyan-400">Me</span>
          </h1>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Bio & Expertise */}
            <div className="lg:col-span-5">
              <AboutSection />
            </div>

            {/* Right Column: Career Journey */}
            <div className="lg:col-span-7">
              <CareerJourney />
            </div>

          </div>
        </div>
      </div>
      
      {/* Subtle Background Elements */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>
    </div>
  );
};

export default PartageProfil;
