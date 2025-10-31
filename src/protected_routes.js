// components/ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';
import { getAuthToken } from '../src/utils/auth';

const ProtectedRoute = ({ children }) => {
  const token = getAuthToken();

  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default ProtectedRoute;

