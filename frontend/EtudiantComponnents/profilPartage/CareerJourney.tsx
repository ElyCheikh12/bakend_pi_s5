
import React from 'react';
import { PORTFOLIO_DATA } from './constants';
import CareerCard from './CareerCard';

const CareerJourney: React.FC = () => {
  return (
    <div className="flex flex-col space-y-6">
      <div className="flex items-center space-x-3 mb-2">
        <div className="p-2 rounded-md bg-slate-800/50 border border-slate-700 text-cyan-400">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <rect width="20" height="14" x="2" y="7" rx="2" ry="2"/>
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
          </svg>
        </div>
        <h3 className="text-xl font-bold text-white tracking-tight">Career Journey</h3>
      </div>

      <div className="space-y-4">
        {PORTFOLIO_DATA.experiences.map((exp, index) => (
          <CareerCard key={index} experience={exp} />
        ))}
      </div>
    </div>
  );
};

export default CareerJourney;
