import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import MainLayout from './components/layout/MainLayout';
import Home from './pages/Home';

// Import pages (will create basic versions first)
import Projects from './pages/Projects';
import Solicitations from './pages/Solicitations';
import Vendors from './pages/Vendors';
import Contracts from './pages/Contracts';
import Alerts from './pages/Alerts';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // const { isAuthenticated } = useAuth();

  // if (!isAuthenticated) {
  //   return <Navigate to="/login" replace />;
  // }

  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<div>Login page (coming soon)</div>} />
      <Route path="/" element={
        <ProtectedRoute>
          <MainLayout user={user!} />
        </ProtectedRoute>
      }>
        <Route index element={<Home />} />
        <Route path="projects" element={<Projects />} />
        <Route path="solicitations" element={<Solicitations />} />
        <Route path="vendors" element={<Vendors />} />
        <Route path="contracts" element={<Contracts />} />
        <Route path="alerts" element={<Alerts />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <NotificationProvider>
      <AuthProvider>
        <Router>
          <AppRoutes />
        </Router>
      </AuthProvider>
    </NotificationProvider>
  );
};

export default App;
