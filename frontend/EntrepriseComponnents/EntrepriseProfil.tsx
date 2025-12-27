import React, { useState, useEffect } from 'react';
import { Building2, Mail, Phone, Briefcase, Edit2, Save, X } from 'lucide-react';
import { Entreprise, EntrepriseForm } from './types';
import { Button, Card, Input } from './SharedUI';
import apiService from './apiService';


const EntrepriseProfil: React.FC = () => {
  const [entreprise, setEntreprise] = useState<EntrepriseForm>();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    raisonSociale: '',
    email: '',
    contact: '',
    domaineActivite: '',
  });

  useEffect(() => {
    fetchEntrepriseProfil();
  }, []);

  const fetchEntrepriseProfil = async () => {
    try {
      setLoading(true);
      const response =  await apiService.getEntreprise();
      
        setEntreprise(response);
        
      }
     catch (error) {
      console.error('Erreur lors du chargement du profil:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/entreprise/profil/', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        setEntreprise(data);
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Erreur lors de la mise à jour:', error);
    }
  };

  const handleCancel = () => {
    if (entreprise) {
      setFormData({
        raisonSociale: entreprise.raisonSociale,
        email: entreprise.email,
        contact: entreprise.contact,
        domaineActivite: entreprise.domaineActivite,
      });
    }
    setIsEditing(false);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const handelUpdateProfile  =async() => {
        console.log(entreprise);
    try {
        const resp= await apiService.updateProfile(entreprise);
        setEntreprise( resp);

    }catch(err){
        console.log(err);
    }

  }
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <Card title="Gérer votre profil Entreprise">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="Raison Sociale" value={entreprise.raisonSociale} onChange={(e) => {
                setEntreprise({...entreprise , raisonSociale:e.target.value})
              }} />
              <Input label="Secteur d'activité" value={entreprise.domaineActivite} onChange={(e) => {
                setEntreprise({...entreprise , domaineActivite:e.target.value})
              }} />
              <Input label="Phone de contact" value={entreprise.contact} onChange={(e) => {
                setEntreprise({...entreprise , contact:e.target.value})
              }} />
              <Input label="Email" value={entreprise.email} onChange={(e) => {
                setEntreprise({...entreprise , email:e.target.value})
              }} />
           </div>
           <div className="mt-8 flex justify-end">
              <Button  onClick={handelUpdateProfile} >Mettre à jour le profil</Button>
           </div>
        </Card>

      </div>
    </div>



  );
};

export default EntrepriseProfil;