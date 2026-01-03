import React from 'react';
import { PORTFOLIO_DATA } from './constants';

import { Download } from '@mui/icons-material';
import { Button } from '../SharedUI';

interface AboutProps {
  competence: string[];
  name: string;
  title: string;
  description_generale:string;
  cv: string;
  photo: string;
}

const AboutSection: React.FC<AboutProps> = ({ competence, name, title, cv, description_generale , photo }) => {
 

   const getFileNameFromPath = (path: string): string => {
    if (!path) return '';
    const parts = path.split('/');
    return parts[parts.length - 1];
  };
const getCVUrl = (cvPath: string): string => {
    if (!cvPath) return '';
    return cvPath;
  };
 
  const handleDownloadCV = async () => {
    if (!cv) return;
    // setIsLoading(true);
    try {
      const cvUrl = getCVUrl(cv);
      const link = document.createElement('a');
      link.href = cvUrl;
      link.download = getFileNameFromPath(cv) || 'cv.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      // setIsLoading(false);
    }
  };
 
  return (
    <div className="flex flex-col space-y-8">
      
      {/* Profile Header */}
      <div className="flex items-center space-x-6">
        <div className="relative">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-slate-700 shadow-xl">
            <img
              src={photo}
              alt={name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            {name}
          </h2>
          <div className="mt-1 inline-block px-3 py-1 rounded-full bg-slate-800 border border-slate-700">
            <span className="text-cyan-400 text-sm font-medium">
              {title}
            </span>
          </div>
        </div>
      </div>

      {/* Bio / Competences */}
      <div className="space-y-4 text-slate-400 leading-relaxed text-[15px]">
        {description_generale}
      </div>

      {/* Expertise */}
      <div className="space-y-4">
        <h3 className="text-white font-semibold text-lg">Domaines d’expertise</h3>
        <div className="flex flex-wrap gap-2">
          {competence.map(skill => (
            <span
              key={skill}
              className="px-3 py-1.5 rounded-full border border-slate-700 bg-slate-800/50 text-slate-300 text-xs font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Download CV */}
       <Button onClick={handleDownloadCV} variant="outline" className="w-full text-xs">
                        <Download sx={{ fontSize: 14 }} /> Télécharger
                      </Button>

    </div>
  );
};

export default AboutSection;
