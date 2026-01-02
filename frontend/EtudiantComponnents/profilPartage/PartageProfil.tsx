import React, { useEffect, useState } from 'react';
import AboutSection from './AboutSection';
import CareerJourney from './CareerJourney';
import apiService from '../apiServices';
import { EtudiantProfil } from '../types';



const PartageProfil: React.FC = () => {

const [etd, setEtd] = useState<EtudiantProfil | null>(null);
  const [loading, setLoading] = useState(true);

  const handleProfil = async () => {
    try {
      const response = await apiService.handelProfilPartage();
      console.log("Profil reçu :", response);
      setEtd(response);
    } catch (error) {
      console.error("Erreur chargement profil", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleProfil();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Chargement du profil...
      </div>
    );
  }

  if (!etd) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-400">
        Impossible de charger le profil
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-8 md:p-12 lg:p-20">
      <div className="w-full max-w-6xl bg-[#0f172a] rounded-3xl border border-slate-800/50 shadow-2xl overflow-hidden">

        <div className="p-8 md:p-12">
          <h1 className="text-3xl font-extrabold text-white mb-12">
            About <span className="text-cyan-400">Me</span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

            {/* LEFT */}
            <div className="lg:col-span-5">
              <AboutSection
                name={`${etd.prenom} ${etd.nom}`}
                title={etd.title}
                competence={etd.competences}
                cv={etd.cv}
                description_generale={etd.description_generale}
              />
            </div>

            {/* RIGHT */}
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
