import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ allowedRoles }) => {
  const userData = localStorage.getItem('bifrost_user');
  
  if (!userData) {
    // Si no está logueado, mandarlo al login
    return <Navigate to="/login" replace />;
  }

  const user = JSON.parse(userData);

  if (allowedRoles && !allowedRoles.includes(user.rol)) {
    // Si su rol no está permitido, mandarlo a su página principal permitida
    return <Navigate to="/dashboard/ventas" replace />;
  }

  // Si tiene permisos, renderizar la ruta hija
  return <Outlet />;
};

export default ProtectedRoute;
