// // components/ProtectedRoute.js
// import { Navigate } from 'react-router-dom';
// import { getAuthToken } from '../src/utils/auth';

// const ProtectedRoute = ({ children }) => {
//   const token = getAuthToken();

//   if (!token) {
//     return <Navigate to="/login" replace />;
//   }
//   return children;
// };

// export default ProtectedRoute;

// src/components/ProtectedRoute.js   (or wherever it is)
import { Navigate, Outlet } from 'react-router-dom';
import { getAuthToken } from './utils/auth';

const ProtectedRoute = () => {
  const token = getAuthToken();
  
  // If no token → redirect to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // If token exists → render whatever is nested inside
  return <Outlet />;
};

export default ProtectedRoute;//--New code
// components/ProtectedRoute.js
// import { getAuthToken } from '../src/utils/auth';
// import Frontend from './views/pages/frontend/Frontend'; // adjust path if needed

// const ProtectedRoute = ({ children }) => {
//   const token = getAuthToken();

//   if (!token) {
//     return <Frontend />; // render frontend directly
//   }

//   return children;
// };

// export default ProtectedRoute;
