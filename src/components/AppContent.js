import { CSpinner } from '@coreui/react';
import React, { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import routes from '../routes';
import PageTitle from './PageTitle';

const AppContent = () => {
  return (
    <Suspense fallback={<CSpinner color="primary" />}>
      <Routes>
        {routes.map((route, idx) =>
          route.element ? (
            <Route
              key={idx}
              path={route.path}
              name={route.name}
              element={
                <>
                  <PageTitle title={route.name} />
                  <route.element />
                </>
              }
            />
          ) : null
        )}

        {/* Very useful: redirect / to dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* 404 inside dashboard - IMPORTANT: This catches all non-existent routes */}
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </Suspense>
  );
};

export default React.memo(AppContent);