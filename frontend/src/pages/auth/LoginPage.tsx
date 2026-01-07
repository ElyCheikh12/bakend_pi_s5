import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Loader2, 
  AlertCircle,
  CheckCircle,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import apiService from '../../services/api';
import { validateEmail } from '../../utils/validation';

interface FormData {
  username: string;
  password: string;
}

interface FormMessage {
  type: 'success' | 'error';
  text: string;
}

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  // const { login, isAuthenticated, userType } = useAuth();
  const { login, isAuthenticated, userType, isLoading } = useAuth();

  const [formData, setFormData] = useState<FormData>({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [formMessage, setFormMessage] = useState<FormMessage | null>(null);

  // Rediriger si déjà connecté
  useEffect(() => {
    if (isAuthenticated &&  userType.user_type) {
      switch (userType.user_type) {
        case "entreprise":
          navigate("/entreprise/offres", { replace: true });
          break;
        case "etudiant":
          navigate("/etudiant/profil", { replace: true });
          break;
        case "admin":
          navigate("/admin/students", { replace: true });
          break;
      }
    }
  }, [isAuthenticated, userType, navigate]);

  // Charger l'email mémorisé
  useEffect(() => {
    const rememberedEmail = localStorage.getItem("rememberedEmail");
    if (rememberedEmail) {
      setFormData(prev => ({ ...prev, username: rememberedEmail }));
      setRememberMe(true);
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Effacer les messages d'erreur lors de la saisie
    if (formMessage) {
      setFormMessage(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // setIsLoading(true);
    setFormMessage(null);

    // Validation basique
    if (!formData.username || !formData.password) {
      setFormMessage({ 
        type: "error", 
        text: "Veuillez remplir tous les champs" 
      });
      return;
    }

    // Validation email si c'est un email
    if (formData.username.includes('@') && !validateEmail(formData.username)) {
      setFormMessage({ 
        type: "error", 
        text: "Format d'email invalide" 
      });
      return;
    }

    try {
      await login(formData);

      if (rememberMe) {
        localStorage.setItem("rememberedEmail", formData.username);
      } else {
        localStorage.removeItem("rememberedEmail");
      }

      setFormMessage({ type: "success", text: "Connexion réussie ! Redirection..." });

      // La redirection sera gérée par le useEffect qui surveille isAuthenticated
      // Mais on peut aussi rediriger manuellement ici
      const userType = apiService.getUserType();
      setTimeout(() => {
        switch (userType) {
          case "entreprise":
            navigate("/entreprise/offres", { replace: true });
            break;
          case "etudiant":
            navigate("/etudiant/profil", { replace: true });
            break;
          case "admin":
            navigate("/admin/students", { replace: true });
            break;
          default:
            navigate("/login", { replace: true });
        }
      }, 500);

    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 
                          error.response?.data?.message || 
                          error.message || 
                          "Identifiants incorrects. Veuillez réessayer.";
      
      setFormMessage({ 
        type: "error", 
        text: errorMessage
      });
      console.error("Erreur de connexion:", error);
    } 
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Connexion
          </h1>
          <p className="text-gray-600">
            Connectez-vous à votre espace
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Adresse Email ou Nom d'utilisateur
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="email"
                    name="username"
                    type="text"
                    autoComplete="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-150 ease-in-out"
                    placeholder="email@exemple.com"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    Mot de passe
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors"
                  >
                    Mot de passe oublié ?
                  </Link>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="block w-full pl-10 pr-12 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-150 ease-in-out"
                    placeholder="••••••••"
                    required
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                    disabled={isLoading}
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                    disabled={isLoading}
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700 cursor-pointer">
                    Se souvenir de moi
                  </label>
                </div>
              </div>

              {/* Form Message */}
              {formMessage && (
                <div
                  className={`p-4 rounded-xl flex items-center gap-3 transition-all duration-300 ease-in-out ${
                    formMessage.type === 'success'
                      ? 'bg-green-50 text-green-800 border border-green-200'
                      : 'bg-red-50 text-red-800 border border-red-200'
                  }`}
                >
                  {formMessage.type === 'success' ? (
                    <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  )}
                  <span className="text-sm font-medium">{formMessage.text}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center py-4 px-4 border border-transparent rounded-xl shadow-lg text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 ease-in-out transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {isLoading ? (
              <Loader2 className="animate-spin w-5 h-5 mr-2" />
            ) : 'Se connecter'}
                        </button>
                      </form>

            {/* Divider */}
            {/* <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">
                    Nouveau compte ?
                  </span>
                </div>
              </div>
            </div> */}

            {/* Sign Up Link */}
            {/* <div className="mt-6 text-center">
              <Link
                to="/signup"
                className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors group"
              >
                Créer un compte
                <span className="ml-1 group-hover:translate-x-1 transition-transform inline-block">
                  →
                </span>
              </Link>
            </div> */}
          </div>

          {/* Footer */}
          {/* <div className="bg-gray-50 px-8 py-4 border-t border-gray-100 rounded-b-2xl">
            <p className="text-xs text-gray-500 text-center">
              En vous connectant, vous acceptez nos{' '}
              <Link to="/terms" className="text-blue-600 hover:text-blue-500">
                Conditions d'utilisation
              </Link>{' '}
              et notre{' '}
              <Link to="/privacy" className="text-blue-600 hover:text-blue-500">
                Politique de confidentialité
              </Link>
            </p>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
