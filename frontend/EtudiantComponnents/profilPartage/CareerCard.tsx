
import React from 'react';
import { Experience } from '../types';

interface CareerCardProps {
  experience: Experience;
}

const CareerCard: React.FC<CareerCardProps> = ({ experience }) => {
  return (
    <div className="relative p-6 rounded-xl border border-slate-800 bg-slate-900/30 hover:bg-slate-900/50 transition-all duration-300 group">
      <div className="flex justify-between items-start mb-2">
        <h4 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
          {experience.titre}
        </h4>
        <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded ${
          experience.current ? 'bg-slate-700 text-slate-300' : 'bg-slate-800 text-slate-500'
        }`}>
          {experience.current ? 'Current' : 'Previous'}
        </span>
      </div>
      
      {/* <p className="text-cyan-500 text-sm font-medium mb-3">
        {experience.role}
      </p> */}
      
      <p className="text-slate-400 text-sm leading-relaxed">
        {experience.description}
      </p>
    </div>
  );
};

export default CareerCard;
