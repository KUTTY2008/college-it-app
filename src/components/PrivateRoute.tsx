import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth, UserRole } from '../contexts/AuthContext';
import { Loader2 } from 'lucide-react';

interface PrivateRouteProps {
  allowedRoles?: UserRole[];
}

export default function PrivateRoute({ allowedRoles }: PrivateRouteProps) {
  const { currentUser, userData, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-slate-50">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (!currentUser.emailVerified) {
     // You might want a specific page for this, but for now, let's keep it simple or redirect to a verify-email page
     // Since the prompt asks to block login, we can redirect to login with a message, but since we are already "logged in" in firebase terms,
     // we should probably show a "Verify Email" page.
     // For this implementation, I'll redirect to a special route /verify-email.
     return <Navigate to="/verify-email" replace />;
  }

  if (allowedRoles && userData && !allowedRoles.includes(userData.role)) {
    return <Navigate to="/" replace />; // Or unauthorized page
  }

  return <Outlet />;
}
