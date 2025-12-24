
import React, { useState, useEffect } from 'react';
import { Student, Company, InternshipRecord, InternshipStatus, InternshipOffer } from '../types';
import { Card, Badge, Button, Input, Modal } from '../components/SharedUI';
import axios from 'axios';

interface AdminDashboardProps {
  // students: Student[];
  companies: Company[];
  records: InternshipRecord[];
  offers: InternshipOffer[];
  updateRecord: (id: string, updates: Partial<InternshipRecord>) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ records, updateRecord }) => {
  const [filterLevel, setFilterLevel] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'students' | 'companies' | 'stages'>('students');
  const [selectedRecord, setSelectedRecord] = useState<InternshipRecord | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [entreprises, setEntreprises] = useState<Company[]>([]);
  
  const [juryGrade, setJuryGrade] = useState<string>('');
  const url = (import.meta as any).env?.VITE_HOST ?? '';


  const stats = {
    // totalStudents: students.length,
    // placedStudents: students.filter(s => s.hasInternship).length,
    // activeCompanies: entreprises.length,
    pendingConventions: records.filter(r => !r.conventionUrl).length,
  };

  // const filteredStudents = students.map.filter(s => !filterLevel || s.niveau === filterLevel);

  const getStatusColor = (status: InternshipStatus) => {
    switch (status) {
      case InternshipStatus.PENDING: return 'yellow';
      case InternshipStatus.ONGOING: return 'blue';
      case InternshipStatus.FINISHED: return 'green';
      case InternshipStatus.ARCHIVED: return 'slate';
      default: return 'slate';
    }
  };

  const handleValidation = () => {
    if (selectedRecord && juryGrade) {
      const jGrade = parseFloat(juryGrade);
      const cGrade = selectedRecord.companyGrade || 0;
      updateRecord(selectedRecord.id, { 
        juryGrade: jGrade,
        finalGrade: (jGrade + cGrade) / 2
      });
      setSelectedRecord(null);
      setJuryGrade('');
    }
  };

   
  useEffect(() => {
   handelData();
  }, []);

  useEffect(() => {
   handelData();
  }, [activeTab]);

  const handelData = async() => {
    if (activeTab === 'students') {
      try {
      const  reponse = await axios.get(`${url}/etudiants/`, {
        headers: { 'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`

         }
      });
      console.log(reponse);
      
      setStudents(reponse.data);
      console.log(students);
      
      }catch (error) {
        console.error("Erreur lors de l'exportation des données des étudiants :", error);
      }
      console.log('Exporting student data...');
    } else if (activeTab === 'companies') {
      try {
      const  reponse = await axios.get(`${url}/entreprises/`, {
          headers: { 'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`

         }
      });
      console.log("entreprises", reponse);
      setEntreprises(reponse.data);
      
      }catch (error) {
        console.error("Erreur lors de l'exportation des données des entreprises :", error);
      }
      console.log('Exporting company data...');
    } else if (activeTab === 'stages') {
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
    }else {
      try {
      const  reponse = await axios.get(`${url}/etudiants/`, {
        headers: { 'Content-Type': 'application/json' }
      });
      setStudents(reponse.data);
      console.log(students);
      
      }catch (error) {
        console.error("Erreur lors de l'exportation des données des étudiants :", error);
      }
      console.log('No active tab selected for export.');
    }
  } 
  
  return (
    <div className="space-y-8">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-indigo-500">
          <p className="text-slate-500 text-sm font-medium">Étudiants au total</p>
          {/* <p className="text-3xl font-bold mt-1">{stats.totalStudents}</p> */}
        </Card>
        <Card className="border-l-4 border-l-emerald-500">
          <p className="text-slate-500 text-sm font-medium">Stagiaires placés</p>
          {/* <p className="text-3xl font-bold mt-1">{stats.placedStudents}</p> */}
        </Card>
        <Card className="border-l-4 border-l-amber-500">
          <p className="text-slate-500 text-sm font-medium">Conventions manquantes</p>
          <p className="text-3xl font-bold mt-1">{stats.pendingConventions}</p>
        </Card>
        <Card className="border-l-4 border-l-blue-500">
          <p className="text-slate-500 text-sm font-medium">Entreprises partenaires</p>
          <p className="text-3xl font-bold mt-1"></p>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-8">
        {['students', 'companies', 'stages'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`pb-4 px-2 text-sm font-bold capitalize transition-colors relative ${
              activeTab === tab ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            {tab === 'students' ? 'Gestion Étudiants' : tab === 'companies' ? 'Gestion Entreprises' : 'Suivi des Stages'}
            {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600 rounded-t-full"></div>}
          </button>
        ))}
      </div>

      {activeTab === 'students' && (
        <Card className="p-0">
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <h3 className="text-lg font-bold">Répertoire des Étudiants</h3>
            <div className="flex gap-3">
              <select 
                className="px-3 py-2 border rounded-lg text-sm bg-slate-50"
                value={filterLevel}
                onChange={(e) => setFilterLevel(e.target.value)}
              >
                <option value="">Tous les niveaux</option>
                <option value="L1">L1</option>
                <option value="L2">L2</option>
                <option value="L3">L3</option>
              </select>
              <Button variant="outline" className="text-sm">
                <i className="fas fa-file-export"></i> Exporter
              </Button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Nom</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Niveau / Filière</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Statut</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Rang Acad.</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900">{s.nom} {s.prenom}</div>
                      <div className="text-sm text-slate-500">{s.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <Badge color="blue">{s.niveau}</Badge>
                        <span className="text-sm text-slate-500">{s.niveau}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {s.hasInternship ? <Badge color="green">Placé</Badge> : <Badge color="yellow">En recherche</Badge>}
                    </td>
                    <td className="px-6 py-4 font-mono text-sm">#{s.academicRanking}</td>
                    <td className="px-6 py-4">
                      <Button variant="ghost" className="p-2 text-indigo-600"><i className="fas fa-paper-plane"></i></Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {activeTab === 'companies' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {entreprises.map((c) => (
            <Card key={c.id} className="flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-bold text-xl">{c.raisonSociale}</h4>
                  <p className="text-slate-500">{c.domaineActivite}</p>
                </div>
                <Badge color="green">{c.internCount} Stagiaires</Badge>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600 mb-6">
                <i className="fas fa-user"></i> {c.contact} | <i className="fas fa-envelope"></i> {c.email}
              </div>
              <div className="mt-auto pt-4 border-t border-slate-100 flex gap-2">
                <Button variant="outline" className="flex-1 text-sm">Historique</Button>
                <Button variant="primary" className="flex-1 text-sm">Partager un profil</Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'stages' && (
        <Card className="p-0">
           <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Étudiant</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Entreprise</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Statut</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Notes (Entr/Jury)</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {records.map((r) => {
                  //  const std = students.find(s => s.id === r.studentId);
                   const cmp = entreprises.find(c => c.id === r.companyId);
                   return (
                    <tr key={r.id}>
                      <td className="px-6 py-4"></td>
                      <td className="px-6 py-4">{cmp?.raisonSociale}</td>
                      <td className="px-6 py-4"><Badge color={getStatusColor(r.status)}>{r.status}</Badge></td>
                      <td className="px-6 py-4">
                        {r.companyGrade ? `${r.companyGrade}/20` : '-'} / {r.juryGrade ? `${r.juryGrade}/20` : '-'}
                      </td>
                      <td className="px-6 py-4 flex gap-2">
                        {r.status === InternshipStatus.FINISHED && (
                          <Button variant="outline" className="text-xs py-1 px-2" onClick={() => setSelectedRecord(r)}>Saisir Note Jury</Button>
                        )}
                        {!r.conventionUrl && (
                          <Button variant="danger" className="text-xs py-1 px-2">Relancer</Button>
                        )}
                      </td>
                    </tr>
                   );
                })}
              </tbody>
            </table>
           </div>
        </Card>
      )}

      <Modal isOpen={!!selectedRecord} onClose={() => setSelectedRecord(null)} title="Validation Finale du Stage">
         <div className="space-y-4">
            <p className="text-slate-600">Vous saisissez la note de jury pour <strong></strong>.</p>
            <div className="bg-slate-50 p-4 rounded-lg flex justify-between">
              <span>Note Entreprise:</span>
              <span className="font-bold">{selectedRecord?.companyGrade}/20</span>
            </div>
            <Input 
              label="Note du Jury (/20)" 
              type="number" 
              value={juryGrade} 
              onChange={(e) => setJuryGrade(e.target.value)} 
              placeholder="Ex: 15"
            />
            <div className="pt-4 flex gap-3">
              <Button onClick={handleValidation} className="flex-1">Valider la note finale</Button>
              <Button onClick={() => setSelectedRecord(null)} variant="outline">Annuler</Button>
            </div>
         </div>
      </Modal>
    </div>
  );
};

export default AdminDashboard;
