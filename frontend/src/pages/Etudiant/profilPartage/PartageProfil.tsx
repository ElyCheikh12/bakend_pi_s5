import React, { useEffect, useState } from 'react';
import { useLocation, Navigate, useParams } from 'react-router-dom';
import AboutSection from './AboutSection';
import CareerJourney from './CareerJourney';
import apiService from '../apiServices';
import { EtudiantProfil } from '../types';

const PartageProfil: React.FC = () => {
  const location = useLocation();
  const id = location.state?.id;
  const {std} =useParams();

  const [etd, setEtd] = useState<EtudiantProfil | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!std) {
      console.error("Identifiant du profil manquant");
      setError("Identifiant du profil manquant");
      setLoading(false);
      return;
    }

    const fetchProfil = async () => {
      try {
        const response = await apiService.handelProfilPartage(std);
        setEtd(response);
        console.log('Profil partagé:', response); 
      } catch (err) {
        console.error(err);
        setError("Erreur lors du chargement du profil");
      } finally {
        setLoading(false);
      }
    };

    fetchProfil();
  }, [std]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-300">
        Chargement du profil...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-400">
        {error}
      </div>
    );
  }

  if (!etd) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-400">
        Profil introuvable
      </div>
    );
  }

  return (
    // <div className="min-h-screen  flex items-center justify-center p-4 sm:p-8 md:p-12 lg:p-20">
    //   <div className="w-full max-w-6xl bg-[#0f172a] rounded-3xl border border-slate-800/50  overflow-hidden">
    //     <div className="p-8 md:p-12">
    //       <h1 className="text-3xl font-extrabold text-white mb-12">
    //         {/* About <span className="text-cyan-400">Me</span> */}
    //       </h1>

    //       <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
    //         {/* LEFT */}
    //         <div className="lg:col-span-5">
    //           <AboutSection
    //             name={`${etd.prenom} ${etd.nom}`}
    //             photo={etd.photo}
    //             title={etd.title}
    //             competence={etd.competences}
    //             cv={etd.cv}
    //             description_generale={etd.description_generale}
    //           />
    //         </div>

    //         {/* RIGHT */}
    //         <div className="lg:col-span-7">
    //           <CareerJourney experiences={etd.experiences} />
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </div>

  <div className="min-h-screen flex items-center justify-center p-4 sm:p-8 lg:p-12 bg-gray-50">
  <div className="w-full max-w-6xl bg-white rounded-3xl border border-gray-200  overflow-hidden">
    <div className="p-8 md:p-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <AboutSection
            name={`${etd.prenom} ${etd.nom}`}
            photo={etd.photo}
            title={etd.title}
            competence={etd.competences}
            cv={etd.cv}
            description_generale={etd.description_generale}
          />
        </div>
        <div className="lg:col-span-7">
          <CareerJourney experiences={etd.experiences} />
        </div>
      </div>
    </div>
  </div>
</div>


  );
};

export default PartageProfil;
