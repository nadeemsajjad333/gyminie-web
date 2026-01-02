import { CSpinner } from '@coreui/react';
import React, { Suspense } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import PageTitle from './components/PageTitle';
import ProtectedRoute from './protected_routes';
import './scss/style.scss';

const DefaultLayout = React.lazy(() => import('./layout/DefaultLayout'));
const Frontend = React.lazy(() => import('./views/pages/frontend/Frontend'));
const Login = React.lazy(() => import('./views/pages/login/Login'));
const Register = React.lazy(() => import('./views/pages/register/Register'));
const Page404 = React.lazy(() => import('./views/pages/page404/Page404'));
const Page500 = React.lazy(() => import('./views/pages/page500/Page500'));


const PrivacyPolicy = React.lazy(() => import('./views/pages/privacy-policy/PrivacyPolicy'));
const TermsConditions = React.lazy(() => import('./views/pages/terms-conditions/TermsConditions'));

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
                <PageTitle title="Home | Gyminine" />
                <Frontend />
              </>
            }
          />
          <Route
            path="/frontend"
            element={
              <>
              <PageTitle title="Home | Gyminine" />
              <Frontend />
              </>
            }
          />
          <Route
            path="/login"
            element={
              <>
              <PageTitle title="Login | Gyminine" />
              <Login />
              </>
            }
          />
          <Route
            path="/register"
            element={
              <>
              <PageTitle title="Register | Gyminine" />
              <Register />
              </>
            }
          />
          <Route
            path="/404"
            element={
              <>
              <PageTitle title="Not Found | Gyminine" />
              <Page404 />
              </>
            }
          />
          <Route
            path="/500"
            element={
              <>
              <PageTitle title="Internal Error | Gyminine" />
              <Page500 />
              </>
            }
          />
          <Route
            path="/terms-conditions"
            element={
              <>
                <PageTitle title="Terms & Conditions | Gyminine" />
                <TermsConditions />
              </>
            }
          />
          <Route
            path="/privacy-policy"
            element={
              <>
                <PageTitle title="Privacy Policy | Gyminine" />
                <PrivacyPolicy />
              </>
            }
          />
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
