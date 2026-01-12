// views/pages/frontend/SmartHome.jsx

import { Navigate } from 'react-router-dom';
import PageTitle from '../../../components/PageTitle';
import { getAuthToken } from '../../../utils/auth';
import Frontend from './Frontend';
const SmartHome = () => {
  const token = getAuthToken();

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <>
      <PageTitle title="Home | Gyminine Gym" />
      <Frontend />
    </>
  );
};

export default SmartHome;