
import React, { useState ,useEffect } from 'react';
import { Company, Student, InternshipOffer, InternshipRecord, InternshipStatus } from '../types';
import { Card, Badge, Button, Input, Modal } from '../components/SharedUI';
// import { extractInternshipDetails } from '../services/geminiService';
import axios from 'axios';
import { time } from 'console';
import { useNavigate } from 'react-router-dom';

interface CompanyDashboardProps {
  company: Company;
  students: Student[];
  // offers: InternshipOffer[];
  records: InternshipRecord[];
  addOffer: (offer: InternshipOffer) => void;
  updateRecord: (id: string, updates: Partial<InternshipRecord>) => void;
}

const CompanyDashboard: React.FC<CompanyDashboardProps> = ({ company, students, records, addOffer, updateRecord }) => {
  const [activeTab, setActiveTab] = useState<'profil' | 'offres' | 'etudiants' | 'stagiaires'>('offres');
  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [offres , setOffres] = useState<InternshipOffer[]>([]);
  const url = (import.meta as any).env?.VITE_HOST ?? '';

  
  // Form state for offer
  const [offerText, setOfferText] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    duration: '',
    skills: '',
    levelRequired: '',
    description: ''
  });

  const [selectedIntern, setSelectedIntern] = useState<InternshipRecord | null>(null);
  const [grade, setGrade] = useState('');

  // const companyOffers = offers.filter(o => o.companyId === company.id);
  // const currentInternships = records.filter(r => r.companyId === company.id);

  // const handleExtract = async () => {
  //   if (!offerText) return;
  //   setIsExtracting(true);
  //   try {
  //     const extracted = await extractInternshipDetails(offerText);
  //     setFormData({
  //       title: extracted.title || '',
  //       duration: extracted.duration || '',
  //       skills: extracted.skills?.join(', ') || '',
  //       levelRequired: extracted.levelRequired || '',
  //       description: extracted.summary || offerText
  //     });
  //   } catch (error) {
  //     alert("Erreur lors de l'extraction par l'IA.");
  //   } finally {
  //     setIsExtracting(false);
  //   }
  // };

  const handleSaveOffer = async () => {
    const newOffer: InternshipOffer = {

      entreprise: "1",
      titre: formData.title,
      description: formData.description,
      duree: formData.duration,
      competencesRequises: formData.skills.split(',').map(s => s.trim()),
      niveauDemande: formData.levelRequired,
    };
    addOffer(newOffer);

    const data ={}
      try {

      const response =  await axios.post(`${url}/offres/` ,newOffer ,{
        headers: { 'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`

         }
      })

      console.log("reposne is : "  , response);

      }catch(err) {
        console.log(err);
      }
    
    setIsOfferModalOpen(false);
    // Reset
    setFormData({ title: '', duration: '', skills: '', levelRequired: '', description: '' });
    setOfferText('');
  };

  const handleGradeSubmit = async () => {
    if (selectedIntern && grade) {
      updateRecord(selectedIntern.id, { 
        companyGrade: parseFloat(grade),
        status: InternshipStatus.FINISHED 
      });
      setSelectedIntern(null);
      setGrade('');

    }

  };

 const handeldata = async() => {

  if (activeTab === 'offres') {
      try {
      const  reponse = await axios.get(`${url}/offresEntreprise/`, {
        headers: { 'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`

         }
      });
      console.log("offres", reponse);
      
      setOffres(reponse.data);
      console.log(students);
      
      }catch (error) {
        console.error("Erreur lors de l'exportation des données des étudiants :", error);
      }
      console.log('Exporting student data...');
    } else if (activeTab === 'etudiants') {
      try {
      const  reponse = await axios.get(`${url}/entreprises/`, {
       headers: { 'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`

         }
      });
      console.log("entreprises", reponse);
      // setEntreprises(reponse.data);
      
      }catch (error) {
        console.error("Erreur lors de l'exportation des données des entreprises :", error);
      }
      console.log('Exporting company data...');
    } else if (activeTab === 'stagiaires') {
      try {
      const  reponse = await axios.get(`${url}/stages/`, {
        headers: { 'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`

         }
      });
      // setSelectedRecord({ : reponse.data });
      
      }catch (error) {
        console.error("Erreur lors de l'exportation des données des entreprises :", error);
      }
      console.log('Exporting internship records...');
    }else if (activeTab === "profil"){
      try {
      const  reponse = await axios.get(`${url}/etudiants/`, {
        headers: { 'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`

         }
      });
      // setStudents(reponse.data);
      console.log(students);
      
      }catch (error) {
        console.error("Erreur lors de l'exportation des données des étudiants :", error);
      }
    }
      else  {
      try {
      const  reponse = await axios.get(`${url}/etudiants/`, {
       headers: { 'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`

         }
      });
      // setStudents(reponse.data);
      console.log(students);
      
      }catch (error) {
        console.error("Erreur lors de l'exportation des données des étudiants :", error);
      }
      console.log('No active tab selected for export.');
    }
  } 

 

useEffect(() => {
  handeldata();

},[])
const navigate = useNavigate();

const handleInterest = async(offerId : string) => {
  navigate(`/company/students-interested/${offerId}`);
}

  return (
    <div className="space-y-8">
       {/* Tabs Navigation */}
       <div className="flex border-b border-slate-200 gap-8">
        {['offres', 'etudiants', 'stagiaires', 'profil'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`pb-4 px-2 text-sm font-bold capitalize transition-colors relative ${
              activeTab === tab ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            {tab === 'etudiants' ? 'Recherche Talents' : tab}
            {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600 rounded-t-full"></div>}
          </button>
        ))}
      </div>

      {activeTab === 'offres' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold">Vos Offres de Stage</h3>
            <Button onClick={() => setIsOfferModalOpen(true)}>
              <i className="fas fa-plus"></i> Publier une Offre
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {offres.map(offer => (
              <Card key={offer.id} title={offer.titre}>
                <div className="space-y-4">
                   <div className="flex gap-2 flex-wrap">
                      <Badge color="blue">{offer.duree}</Badge>
                      <Badge color="purple">{offer.competencesRequises}</Badge>
                   </div>
                   <p className="text-slate-600 text-sm line-clamp-3">{offer.description}</p>
                   <div className="flex gap-2 flex-wrap mt-2">
                        {offer.competencesRequises?.map((c) => (
                          <Badge key={c} color="slate">{c}</Badge>
                        ))}
                   </div>
                   <div className="pt-4 border-t flex justify-between">
                     <span className="text-xs text-slate-400">Publié le 12-02-2025</span>
                     <Button variant="ghost" className="text-xs p-0 text-red-500" onClick={() => handleInterest(offer.id)}>Interese Etudiant </Button>
                   </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'etudiants' && (
        <div className="space-y-6">
           <h3 className="text-xl font-bold">Explorer les Talents</h3>
           <Card className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {students.filter(s => !s.hasInternship).map(student => (
                <div key={student.id} className="p-4 border rounded-xl hover:border-indigo-300 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold">{student.nom} {student.prenom}</h4>
                    <Badge color="blue">{student.niveau}</Badge>
                  </div>
                  <p className="text-xs text-slate-500 mb-3">{student.field}</p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {student.competences.slice(0, 3).map(skill => <Badge key={skill} color="slate">{skill}</Badge>)}
                  </div>
                  <Button variant="outline" className="w-full text-xs">Voir le CV</Button>
                </div>
              ))}
           </Card>
        </div>
      )}

      {activeTab === 'stagiaires' && (
        <div className="space-y-6">
           <h3 className="text-xl font-bold">Suivi des Stagiaires Actuels</h3>
           <Card className="p-0 overflow-hidden">
             <table className="w-full text-left">
               <thead className="bg-slate-50 border-b">
                 <tr>
                    <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Stagiaire</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Statut</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Convention</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Actions</th>
                 </tr>
               </thead>
               <tbody className="divide-y">
                 {/* {currentInternships.map(record => { */}
                    {/* const std = students.find(s => s.id === record.studentId);
                    return (
                      <tr key={record.id}>
                        <td className="px-6 py-4">
                          <p className="font-bold">{std?.nom} {std?.prenom}</p>
                          <p className="text-xs text-slate-500">Fin prévue: {new Date(record.endDate).toLocaleDateString()}</p>
                        </td>
                        <td className="px-6 py-4">
                          <Badge color={record.status === InternshipStatus.FINISHED ? 'green' : 'blue'}>{record.status}</Badge>
                        </td>
                        <td className="px-6 py-4">
                          {record.conventionUrl ? (
                            <Button variant="ghost" className="text-xs p-1 text-indigo-600"><i className="fas fa-download"></i> Télécharger</Button>
                          ) : (
                            <span className="text-xs text-red-500">Non soumise</span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                           {record.status === InternshipStatus.ONGOING && (
                             <Button variant="outline" className="text-xs" onClick={() => setSelectedIntern(record)}>Noter & Terminer</Button>
                           )}
                        </td>
                      </tr>
                    )
                 })} */}
               </tbody>
             </table>
           </Card>
        </div>
      )}

      {activeTab === 'profil' && (
        <Card title="Gérer votre profil Entreprise">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="Raison Sociale" value={company.raisonSociale} onChange={() => {}} />
              <Input label="Secteur d'activité" value={company.email} onChange={() => {}} />
              <Input label="Email de contact" value={company.email} onChange={() => {}} />
              <Input label="Responsable Stage" value={company.contact} onChange={() => {}} />
           </div>
           <div className="mt-8 flex justify-end">
              <Button>Mettre à jour le profil</Button>
           </div>
        </Card>
      )}




{/* pour cree une publication de offre  */}
      <Modal isOpen={isOfferModalOpen} onClose={() => setIsOfferModalOpen(false)} title="Nouvelle Offre de Stage">
          <div className="space-y-6">
            {/* <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
              <h4 className="text-sm font-bold text-indigo-800 mb-2">Extraction Intelligente par IA</h4>
              <p className="text-xs text-indigo-600 mb-4">Collez votre description libre ci-dessous, notre IA s'occupe de remplir le canevas.</p>
              <textarea 
                className="w-full p-3 border rounded-lg text-sm mb-3 focus:ring-2 focus:ring-indigo-500"
                placeholder="Ex: Nous cherchons un stagiaire en marketing digital pour 4 mois. Maîtrise de Google Ads et bon niveau d'anglais requis..."
                value={offerText}
                onChange={(e) => setOfferText(e.target.value)}
              />
              <Button 
                variant="outline" 
                className="w-full bg-white text-indigo-600 border-indigo-200"
                onClick={handleExtract}
                disabled={isExtracting}
              >
                {isExtracting ? <i className="fas fa-spinner fa-spin mr-2"></i> : <i className="fas fa-magic mr-2"></i>}
                {isExtracting ? "Analyse en cours..." : "Générer le canevas"}
              </Button>
            </div>  */}

            <div className="grid grid-cols-2 gap-4">
              <Input label="Titre du poste" className="col-span-2" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
              <Input label="Durée" value={formData.duration} onChange={(e) => setFormData({...formData, duration: e.target.value})} />
              <Input label="Niveau requis" value={formData.levelRequired} onChange={(e) => setFormData({...formData, levelRequired: e.target.value})} />
              <Input label="Compétences (séparées par des virgules)" className="col-span-2" value={formData.skills} onChange={(e) => setFormData({...formData, skills: e.target.value})} />
              <Input label="Description libre" multiline className="col-span-2" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
            </div>

            <div className="pt-4 flex gap-3">
              <Button className="flex-1" onClick={handleSaveOffer}>Publier l'offre</Button>
              <Button variant="outline" onClick={() => setIsOfferModalOpen(false)}>Annuler</Button>
            </div>
         </div>
      </Modal>

      <Modal isOpen={!!selectedIntern} onClose={() => setSelectedIntern(null)} title="Évaluation de fin de stage">
         <div className="space-y-4">
            <p className="text-slate-600">Saisissez la note de stage pour votre collaborateur. Cette note sera pondérée avec la note du jury de l'institut.</p>
            <Input label="Note Entreprise (/20)" type="number" value={grade} onChange={(e) => setGrade(e.target.value)} placeholder="Note entre 0 et 20" />
            <div className="pt-4 flex gap-3">
               <Button className="flex-1" onClick={handleGradeSubmit}>Valider & Terminer le stage</Button>
               <Button variant="outline" onClick={() => setSelectedIntern(null)}>Annuler</Button>
            </div>
         </div>
      </Modal>
    </div>
  );
};

export default CompanyDashboard;
