import React, { useState } from 'react';
import { Button, Card, Input } from '@/components/SharedUI';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface LoginFormData {
  username: string;
  password: string;
}

export const Login: React.FC = () => {
  const [formData, setFormData] = useState<LoginFormData>({
    username: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
 const url =  (import.meta as any).env?.VITE_HOST ?? '';
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
        console.log('Submitting login form with data:', formData);
      const res = await axios.post(`${url}/api/token/`, formData);
       console.log(res.data);
      if (res.data.access) {
        localStorage.setItem('access_token', res.data.access);
        localStorage.setItem('refresh_token', res.data.refresh);
        localStorage.setItem('role', res.data.user_type);
        
        // Déterminer le rôle en fonction du username
        if (res.data.user_type === 'admin') {

          navigate('/dashboard/admin');
        } else if (res.data.user_type === 'entreprise') {
          navigate('/dashboard/entreprise');
        } else {
          navigate('/dashboard/etudiant');
        }
      }
    } catch (err) {
      setError('Nom d\'utilisateur ou email incorrect');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof LoginFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    if (error) setError('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-indigo-50 p-4">
      <Card className="max-w-md w-full">
        <div className="p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-lock text-white text-2xl"></i>
            </div>
            <h1 className="text-2xl font-bold text-slate-800">Connexion</h1>
            <p className="text-slate-600 mt-2">Entrez vos identifiants pour accéder à StageFlow</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center">
                <i className="fas fa-exclamation-circle text-red-500 mr-3"></i>
                <p className="text-red-700">{error}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Input
                label="Nom d'utilisateur"
                value={formData.username}
                onChange={(e) => handleInputChange('username', e.target.value)}
                placeholder="Entrez votre nom d'utilisateur"
                className="w-full"
               
              />
            </div>

            <div>
              <Input
                label="Mot de passe"
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                placeholder="Entrez votre mot de passe"
                className="w-full"
               
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={loading}
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  Connexion en cours...
                </>
              ) : (
                <>
                  <i className="fas fa-sign-in-alt mr-2"></i>
                  Se connecter
                </>
              )}
            </Button>

            <div className="text-center pt-4">
              <p className="text-slate-600 text-sm">
                Pas de compte ?{' '}
                <button
                  type="button"
                  onClick={() => navigate('/register')}
                  className="text-indigo-600 hover:text-indigo-500 font-medium"
                  disabled={loading}
                >
                  S'inscrire
                </button>
              </p>
            </div>
          </form>
        </div>
      </Card>
    </div>
  );
};