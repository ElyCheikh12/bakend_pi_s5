
import React from 'react';
import { PORTFOLIO_DATA } from './constants';

const AboutSection: React.FC = () => {
  return (
    <div className="flex flex-col space-y-8">
      {/* Profile Header */}
      <div className="flex items-center space-x-6">
        <div className="relative">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-slate-700 shadow-xl">
             <img 
              src="https://picsum.photos/seed/mohamed/200/200" 
              alt={PORTFOLIO_DATA.name} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            {PORTFOLIO_DATA.name}
          </h2>
          <div className="mt-1 inline-block px-3 py-1 rounded-full bg-slate-800 border border-slate-700">
            <span className="text-cyan-400 text-sm font-medium">{PORTFOLIO_DATA.title}</span>
          </div>
        </div>
      </div>

      {/* Bio Paragraphs */}
      <div className="space-y-4 text-slate-400 leading-relaxed text-[15px]">
        {PORTFOLIO_DATA.bio.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>

      {/* Expertise */}
      <div className="space-y-4">
        <h3 className="text-white font-semibold text-lg">Areas of Expertise</h3>
        <div className="flex flex-wrap gap-2">
          {PORTFOLIO_DATA.expertise.map((skill) => (
            <span 
              key={skill} 
              className="px-3 py-1.5 rounded-full border border-slate-700 bg-slate-800/50 text-slate-300 text-xs font-medium hover:border-slate-500 transition-colors cursor-default"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Download Button */}
      <button className="gradient-btn group flex items-center justify-center space-x-2 py-3 px-6 rounded-lg text-white font-semibold text-sm transition-all hover:opacity-90 active:scale-[0.98] shadow-lg shadow-cyan-500/10">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="18" 
          height="18" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" x2="12" y1="15" y2="3" />
        </svg>
        <span>Download Full Resume</span>
      </button>
    </div>
  );
};

export default AboutSection;
