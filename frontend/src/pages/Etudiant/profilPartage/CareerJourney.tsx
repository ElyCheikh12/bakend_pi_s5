// import React from 'react';
// import CareerCard from './CareerCard';

// import { Experience } from '../types';

// interface CareerJourneyProps {
//   experiences: Experience[];
// }
// const CareerJourney: React.FC<CareerJourneyProps> = ({ experiences }) => {
//   return (
//     <div className="flex flex-col space-y-6">
      
//       {/* Header */}
//       <div className="flex items-center space-x-3 mb-2">
//         <div className="p-2 rounded-md bg-slate-800/50 border border-slate-700 text-cyan-400">
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             width="20"
//             height="20"
//             viewBox="0 0 24 24"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           >
//             <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
//             <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
//           </svg>
//         </div>
//         <h3 className="text-xl font-bold text-white tracking-tight">
//           Parcours Professionnel
//         </h3>
//       </div>

//       {/* Experiences */}
//       <div className="space-y-4">
//         {experiences.length === 0 ? (
//           <p className="text-slate-400 text-sm">
//             Aucune expérience ajoutée pour le moment.
//           </p>
//         ) : (
//           experiences.map((exp, index) => (
//             <CareerCard key={index} experience={exp} />
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default CareerJourney;

import React from 'react';
import CareerCard from './CareerCard';
import { Experience } from '../types';

interface CareerJourneyProps {
  experiences: Experience[];
}

const CareerJourney: React.FC<CareerJourneyProps> = ({ experiences }) => {
  return (
    <div className="flex flex-col space-y-6">
      
      {/* Header */}
      <div className="flex items-center space-x-3 mb-4">
        <div className="p-3 rounded-md bg-cyan-50 border border-cyan-200 text-cyan-700">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="20" height="14" x="2" y="7" rx="2" ry="2"/>
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 tracking-tight">
          Parcours Professionnel
        </h3>
      </div>

      {/* Experiences */}
      <div className="space-y-4">
        {experiences.length === 0 ? (
          <p className="text-gray-500 text-sm">
            Aucune expérience ajoutée pour le moment.
          </p>
        ) : (
          experiences.map((exp, index) => (
            <CareerCard key={index} experience={exp} />
          ))
        )}
      </div>
    </div>
  );
};

export default CareerJourney;
