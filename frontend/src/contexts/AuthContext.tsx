/**
 * Contexte d'authentification centralisé
 * Gère l'état d'authentification et les informations utilisateur
 */
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import apiService from '../../services/api';

interface AuthContextType {
  isAuthenticated: boolean;
  userType: User | null;
  isLoading: boolean;
  login: (credentials: { username: string; password: string }) => Promise<void>;
  logout: () => void;
  refreshAuth: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}


interface User {
  username: string;
  user_type: string;
}



export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userType, setUserType] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Vérifier l'authentification au chargement
  useEffect(() => {
    refreshAuth();
  }, []);

  // const refreshAuth = async () => {
  //   setIsLoading(true);
  //   try {
  //     const token = apiService.getAccessToken();
  //     if (!token) throw new Error("Pas de token");

  //     const user = await apiService.getUserType();
      
  //     console.log("User fetched in refreshAuth:", user);
  //     setIsAuthenticated(true);
  //     setUserType(user);
  //   } catch (err) {
  //     console.warn("Refresh auth failed:", err);
  //     setIsAuthenticated(false);
  //     setUserType(null);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

const refreshAuth = async () => {
  setIsLoading(true);
  const token = apiService.getAccessToken();
  if (!token) {
    setIsAuthenticated(false);
    setUserType(null);
    setIsLoading(false);
    return;
  }

  try {
    const user = await apiService.getUserType();
    if (!user) throw new Error("Utilisateur introuvable");
    setIsAuthenticated(true);
    setUserType(user);
  } catch (err) {
    setIsAuthenticated(false);
    setUserType(null);
  } finally {
    setIsLoading(false);
  }
};




  const login = async (credentials: { username: string; password: string }) => {
    setIsLoading(true);
    try {
      // Login
      await apiService.login(credentials);

      // Récupérer l'utilisateur après login
      const user = await apiService.getUserType();
      setIsAuthenticated(true);
      setUserType(user);

    } catch (err: any) {
      setIsAuthenticated(false);
      setUserType(null);
      throw err; // pour afficher le message dans LoginPage
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    apiService.logout(); // supprime token
    setIsAuthenticated(false);
    setUserType(null);
     setIsLoading(false)
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        userType,
        isLoading,
        login,
        logout,
        refreshAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
