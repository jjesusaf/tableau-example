import './index.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';

import { AuthWrapper } from './components/AuthWrapper.tsx';
import { HomePage } from './components/HomePage.tsx';
import { getSampleRoutes } from './routes.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AuthWrapper />}>
          <Route index element={<HomePage onLogout={() => {
            sessionStorage.removeItem('isAuthenticated');
            window.location.reload();
          }} />} />
          {getSampleRoutes()}
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
