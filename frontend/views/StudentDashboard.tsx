
import React, { useState } from 'react';
import { Student, InternshipOffer, InternshipRecord, InternshipStatus } from '../types';
import { Card, Badge, Button, Input } from '../components/SharedUI';

interface StudentDashboardProps {
  student: Student;
  offers: InternshipOffer[];
  records: InternshipRecord[];
  updateRecord: (id: string, updates: Partial<InternshipRecord>) => void;
  createRecord: (record: InternshipRecord) => void;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ student, offers, records, updateRecord, createRecord }) => {
  const [activeTab, setActiveTab] = useState<'offres' | 'mon-stage' | 'profil'>('offres');
  
  // const myRecord = records.find(r => r.studentId === student.id);

  const handleApply = (offer: InternshipOffer) => {
    // Logic for applying simulation
    const newRecord: InternshipRecord = {
      id: 'r-' + Math.random().toString(36).substr(2, 5),
      studentId: student.id,
      companyId: "1",
      offerId: "1",
      status: InternshipStatus.PENDING,
      startDate: '2024-06-01',
      endDate: '2024-12-01'
    };
    createRecord(newRecord);
    alert(`Candidature envoyée pour l'offre: ${offer.titre}`);
  };

  // const handleFileUpload = (type: 'convention' | 'attestation') => {
  //   if (!myRecord) return;
  //   const fileName = `${type}_${student.nom}.pdf`;
  //   updateRecord(myRecord.id, { [`${type}Url`]: fileName });
  //   alert(`${type === 'convention' ? 'Convention' : 'Attestation'} téléchargée avec succès.`);
  // };

  return (
    <div className="space-y-8">
      {/* Overview stats for student */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-sky-500 to-indigo-600 text-white border-none">
          <p className="text-sky-100 text-sm opacity-80">Statut actuel</p>
          <p className="text-2xl font-bold mt-1">
            {/* {myRecord ? (myRecord.status === InternshipStatus.ONGOING ? 'En stage 🏢' : 'Stage terminé ✅') : 'En recherche 🔍'} */}
          </p>
        </Card>
        <Card>
          <p className="text-slate-500 text-sm">Note finale</p>
          <p className="text-2xl font-bold mt-1">
            {/* {myRecord?.finalGrade ? `${myRecord.finalGrade}/20` : 'En attente'} */}
          </p>
        </Card>
        <Card>
          <p className="text-slate-500 text-sm">Classement</p>
          <p className="text-2xl font-bold mt-1"> <span className="text-sm font-normal text-slate-400">dans la filière</span></p>
        </Card>
      </div>

       <div className="flex border-b border-slate-200 gap-8">
        {['offres', 'mon-stage', 'profil'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`pb-4 px-2 text-sm font-bold capitalize transition-colors relative ${
              activeTab === tab ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            {tab === 'offres' ? 'Offres de Stage' : tab === 'mon-stage' ? 'Mon Stage' : 'Profil & CV'}
            {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600 rounded-t-full"></div>}
          </button>
        ))}
      </div>

      {activeTab === 'offres' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {offers.map(offer => (
            <Card key={offer.titre}>
               <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-lg">{offer.titre}</h4>
                    <p className="text-emerald-600 text-sm font-medium">{offer.entreprise}</p>
                  </div>
                  <Badge color="green">{offer.duree}</Badge>
               </div>
               <p className="text-slate-600 text-sm mb-4">{offer.description}</p>
               <div className="flex flex-wrap gap-2 mb-6">
                 {offer.competencesRequises.map(s => <Badge key={s} color="slate">{s}</Badge>)}
               </div>
               <div className="flex items-center justify-between pt-4 border-t">
                  <span className="text-xs text-slate-400">Niveau: {offer.niveauDemande}</span>
                  <Button   className="text-sm" onClick={() => handleApply(offer)}>
                    {  'Déjà un stage' }
                  </Button>
               </div>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'mon-stage' && (
        <div className="space-y-6">
           {/* {myRecord ? ( */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card title="État du stage">
                   <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                         <span className="text-sm">Statut administratif</span>
                         <Badge color="blue">mbkb</Badge>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                         <span className="text-sm">Entreprise</span>
                         <span className="font-bold">Innovate SA</span>
                      </div>
                      <div className="pt-4 space-y-2">
                        <Button variant="outline" className="w-full text-sm">
                          <i className="fas fa-file-download mr-2"></i> Télécharger Convention Vierge
                        </Button>
                        <div className="grid grid-cols-2 gap-2">
                           <Button 
                             onClick={() => {}} 
                            //  variant={myRecord.conventionUrl ? 'ghost' : 'primary'} 
                             className="text-xs"
                           >
                             <i className="fas fa-upload mr-2"></i> Convention Signée
                           </Button>
                           <Button 
                             onClick={() => {}} 
                             className="text-xs" 
                            //  disabled={myRecord.status !== InternshipStatus.FINISHED && !myRecord.attestationUrl}
                           >
                             <i className="fas fa-upload mr-2"></i> Attestation de Fin
                           </Button>
                        </div>
                      </div>
                   </div>
                </Card>

                <Card title="Mes Évaluations">
                   <div className="space-y-6">
                      <div className="flex justify-between items-end">
                         <div>
                            <p className="text-xs text-slate-500 uppercase font-bold">Note Entreprise</p>
                            {/* <p className="text-3xl font-black">{myRecord.companyGrade ? `${myRecord.companyGrade}/20` : '--'}</p> */}
                         </div>
                         <div className="text-right">
                            <p className="text-xs text-slate-500 uppercase font-bold">Note Jury</p>
                            {/* <p className="text-3xl font-black text-slate-300">{myRecord.juryGrade ? `${myRecord.juryGrade}/20` : '--'}</p> */}
                         </div>
                      </div>
                      <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                         <p className="text-sm text-indigo-700 font-medium mb-1">Moyenne Finale Validée</p>
                         {/* <p className="text-4xl font-black text-indigo-600">{myRecord.finalGrade ? `${myRecord.finalGrade}/20` : 'En attente'}</p> */}
                      </div>
                   </div>
                </Card>
             </div>
           {/* ) : ( */}
             <Card className="text-center py-12">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-search text-slate-400 text-xl"></i>
                </div>
                <h3 className="text-lg font-bold mb-2">Pas encore de stage enregistré</h3>
                <p className="text-slate-500 mb-6">Parcourez les offres ou contactez l'administration pour débuter vos démarches.</p>
                <Button onClick={() => setActiveTab('offres')}>Voir les offres</Button>
             </Card>
           {/* )} */}
        </div>
      )}

      {activeTab === 'profil' && (
        <Card title="Informations Personnelles">
           <div className="space-y-6">
              <div className="flex items-center gap-6">
                 <div className="w-24 h-24 bg-slate-200 rounded-2xl overflow-hidden">
                    <img src="https://picsum.photos/100/100" alt="Avatar" />
                 </div>
                 <div>
                    <h3 className="text-xl font-bold"></h3>
                    <p className="text-slate-500"> </p>
                 </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <Input label="Email Universitaire" value={"test"} onChange={() => {}} />
                 <Input label="Téléphone" value="+33 6 12 34 56 78" onChange={() => {}} />
                 <Input label="Compétences (comma separated)" className="col-span-2" value={student.competences.join(', ')} onChange={() => {}} />
              </div>
              <div className="pt-6 border-t">
                 <h4 className="font-bold mb-4">Mon Curriculum Vitae (CV)</h4>
                 <div className="flex items-center justify-between p-4 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50">
                    <div className="flex items-center gap-3">
                       <i className="fas fa-file-pdf text-red-500 text-2xl"></i>
                       <div>
                          <p className="font-medium">CV_{student.nom}_2024.pdf</p>
                          <p className="text-xs text-slate-400">Dernière mise à jour: 12/02/2024</p>
                       </div>
                    </div>
                    <Button variant="outline" className="text-xs">Changer</Button>
                 </div>
              </div>
           </div>
        </Card>
      )}
    </div>
  );
};

export default StudentDashboard;
