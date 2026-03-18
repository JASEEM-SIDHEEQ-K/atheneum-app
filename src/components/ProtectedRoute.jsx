import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const LoadingScreen = () => (
  <div className="min-h-screen auth-bg-pattern flex items-center justify-center">
    <div className="text-center space-y-4">
      <div className="w-12 h-12 border-2 border-ink-900 dark:border-cream border-t-transparent rounded-full animate-spin mx-auto" />
      <p className="text-ink-500 dark:text-ink-400 font-body text-sm tracking-wider uppercase">
        Authenticating...
      </p>
    </div>
  </div>
);

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <LoadingScreen />;

  if (!isAuthenticated()) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
