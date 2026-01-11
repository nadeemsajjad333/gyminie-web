import { CSpinner } from '@coreui/react';
import React, { Suspense } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import PageTitle from './components/PageTitle';
import ProtectedRoute from './protected_routes';
import './scss/style.scss';
import ContactUs from './views/pages/contact-us/contactUs';
import UserQrCodeData from './views/pages/qrCode/UserQrCodeData';

const DefaultLayout = React.lazy(() => import('./layout/DefaultLayout'));
const Frontend = React.lazy(() => import('./views/pages/frontend/Frontend'));
const Login = React.lazy(() => import('./views/pages/login/Login'));
const Register = React.lazy(() => import('./views/pages/register/Register'));
const Page404 = React.lazy(() => import('./views/pages/page404/Page404'));
const Page500 = React.lazy(() => import('./views/pages/page500/Page500'));


const PrivacyPolicy = React.lazy(() => import('./views/pages/privacy-policy/privacyPolicy'));
const TermsConditions = React.lazy(() => import('./views/pages/terms-conditions/termsConditions'));

const App = () => {
  return (
    <HashRouter>
      <Suspense
        fallback={
          <div className="pt-3 text-center">
            <CSpinner color="primary" variant="grow" />
          </div>
        }
      >
        <Routes>
          <Route
            index
            element={
              <>
                <PageTitle title="Home | Gyminine Gym" />
                <Frontend />
              </>
            }
          />
          <Route
            path="/frontend"
            element={
              <>
                <PageTitle title="Home | Gyminine Gym" />
                <Frontend />
              </>
            }
          />
          <Route
            path="/login"
            element={
              <>
                <PageTitle title="Login | Gyminine Gym" />
                <Login />
              </>
            }
          />
          <Route
            path="/register"
            element={
              <>
                <PageTitle title="Register | Gyminine Gym" />
                <Register />
              </>
            }
          />
          <Route
            path="/404"
            element={
              <>
                <PageTitle title="Not Found | Gyminine Gym" />
                <Page404 />
              </>
            }
          />
          <Route
            path="/500"
            element={
              <>
                <PageTitle title="Internal Error | Gyminine Gym" />
                <Page500 />
              </>
            }
          />
          <Route
            path="/terms-conditions"
            element={
              <>
                <PageTitle title="Terms & Conditions | Gyminine Gym" />
                <TermsConditions />
              </>
            }
          />


          <Route
            path="/privacy-policy"
            element={
              <>
                <PageTitle title="Privacy Policy | Gyminine Gym" />
                <PrivacyPolicy />
              </>
            }
          />
          <Route
            path="/contact-us"
            element={
              <>
                <PageTitle title="Contact Us | Gyminine Gym" />
                <ContactUs />
              </>
            }
          />
          <Route path="/qr-detail" element={<UserQrCodeData />} />
          {/* <Route path="*" element={<DefaultLayout />} /> */}

          {/* Protected Routes */}
          <Route
            path="*"
            element={
              <ProtectedRoute>
                <Suspense fallback={<CSpinner color="primary" variant="grow" />}>
                  <DefaultLayout />
                </Suspense>
              </ProtectedRoute>
            }
          />
        </Routes>
      </Suspense>
    </HashRouter>
  )
}

export default App
