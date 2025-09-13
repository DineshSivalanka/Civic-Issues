import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/Login';
import WorkerDashboard from './components/WorkerDashboard';
import MunicipalityDashboard from './components/MunicipalityDashboard';
import CommissionerDashboard from './components/CommissionerDashboard';
import './App.css';

const ProtectedRoute: React.FC<{ 
  children: React.ReactNode; 
  allowedRoles: string[] 
}> = ({ children, allowedRoles }) => {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (!allowedRoles.includes(user?.role || '')) {
    return <Navigate to="/unauthorized" replace />;
  }
  
  return <>{children}</>;
};

const DashboardRouter: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  switch (user.role) {
    case 'worker':
      return <Navigate to="/worker" replace />;
    case 'municipality':
      return <Navigate to="/municipality" replace />;
    case 'commissioner':
      return <Navigate to="/commissioner" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
};

const Unauthorized: React.FC = () => (
  <div className="unauthorized-page">
    <div className="unauthorized-content">
      <h1>🚫 Unauthorized Access</h1>
      <p>You don't have permission to access this page.</p>
      <p>Please contact your administrator if you believe this is an error.</p>
    </div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<DashboardRouter />} />
            <Route 
              path="/worker" 
              element={
                <ProtectedRoute allowedRoles={['worker']}>
                  <WorkerDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/municipality" 
              element={
                <ProtectedRoute allowedRoles={['municipality']}>
                  <MunicipalityDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/commissioner" 
              element={
                <ProtectedRoute allowedRoles={['commissioner']}>
                  <CommissionerDashboard />
                </ProtectedRoute>
              } 
            />
            <Route path="/unauthorized" element={<Unauthorized />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;