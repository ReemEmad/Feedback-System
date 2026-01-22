import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './pages/Login';
import EmployeeDashboard from './pages/EmployeeDashboard';
import ManagerDashboard from './pages/ManagerDashboard';
import ProvideFeedback from './pages/ProvideFeedback';
import MyFeedback from './pages/MyFeedback';
import AgentDashboard from './pages/AgentDashboard';
import Layout from './components/Layout';
import { AuthProvider, useAuth } from './context/AuthContext';

function AppRoutes() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) {
    return <Login />;
  }

  return (
    <Layout>
      <Routes>
        <Route
          path="/"
          element={
            user.is_manager ? (
              <Navigate to="/manager" replace />
            ) : (
              <Navigate to="/employee" replace />
            )
          }
        />
        <Route path="/employee" element={<EmployeeDashboard />} />
        <Route path="/manager" element={<ManagerDashboard />} />
        <Route path="/feedback/provide" element={<ProvideFeedback />} />
        <Route path="/feedback/my" element={<MyFeedback />} />
        <Route path="/agents" element={<AgentDashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

