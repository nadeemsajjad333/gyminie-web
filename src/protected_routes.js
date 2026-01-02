// components/ProtectedRoute.js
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

//--New code
// components/ProtectedRoute.js
import { getAuthToken } from '../src/utils/auth';
import Frontend from './views/pages/frontend/Frontend'; // adjust path if needed

const ProtectedRoute = ({ children }) => {
  const token = getAuthToken();

  if (!token) {
    return <Frontend />; // render frontend directly
  }

  return children;
};

export default ProtectedRoute;
