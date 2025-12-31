// src/routes/ProtectedRoute.tsx
import { Navigate } from "react-router-dom";
import { useAuth } from "@/AuthContext";
import { JSX } from "react";

interface ProtectedRouteProps {
  children: JSX.Element;
  allowedTypes: string[];
}

const ProtectedRoute = ({
  children,
  allowedTypes,
}: ProtectedRouteProps) => {
  const { isAuthenticated, userType, loading } = useAuth();

  if (loading) return null; // ou <AuthLoading />

  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;
  }

  if (!allowedTypes.includes(userType!)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoute;
