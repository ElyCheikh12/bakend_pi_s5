// src/routes/AppRoutes.tsx
import { Routes, Route, Navigate } from "react-router-dom";
import SignForm from "./Login";
import ProtectedRoute from "./ProtectedRoute";
import EntrepriseOffres from "./EntrepriseComponnents/EntrepriseOffres";
import EtudiantOffres from "./EtudiantComponnents/EtudiantOffres";
import AdminOffre from "./AdminComponnents/AdminOffre";

// Fonction pour vérifier si l'utilisateur est connecté
const useAuthFromLocalStorage = () => {
  const access = localStorage.getItem("access_token");
  const userType = localStorage.getItem("user_type");
  const isAuthenticated = !!access;
  const loading = false; // pas de loading car localStorage est synchrone
  return { isAuthenticated, userType, loading };
};

const AppRoutes = () => {
  const { isAuthenticated, userType, loading } = useAuthFromLocalStorage();

  if (loading) return <div>Chargement...</div>;

  return (
    <Routes>
      {/* Public */}
      <Route
        path="/signin"
        element={isAuthenticated ? <Navigate to="/dashboard" /> : <SignForm />}
      />

      {/* Dashboard intelligent */}
      {/* <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedTypes={["entreprise", "etudiant", "admin"]}>
            {userType === "entreprise" ? (
              <Navigate to="/entreprise" />
            ) : userType === "etudiant" ? (
              <Navigate to="/dashboard/etudiant" />
            ) : (
              <Navigate to="/dashboard/admin" />
            )}
          </ProtectedRoute>
        }
      /> */}

      {/* Dashboards protégés */}
      <Route
        path="/entreprise"
        element={
          <ProtectedRoute allowedTypes={["entreprise"]}>
            <EntrepriseOffres />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/etudiant"
        element={
          <ProtectedRoute allowedTypes={["etudiant"]}>
            <EtudiantOffres />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/admin"
        element={
          <ProtectedRoute allowedTypes={["admin"]}>
            <AdminOffre />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/signin" />} />
    </Routes>
  );
};

export default AppRoutes;
