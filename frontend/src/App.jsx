import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './routes/PrivateRoute';

// Pages
// import RegisterPage from './pages/auth/RegisterPage';
import LoginPage from './pages/auth/LoginPage';
import DashboardPage from './pages/dashboard/DashboardPage';
import MembersPage from './pages/members/MembersPage';
import ProjectsPage from './pages/projects/ProjectsPage';
import MissionsPage from './pages/missions/MissionsPage';
import EvaluationsPage from './pages/evaluations/EvaluationsPage';
import RankingsPage from './pages/rankings/RankingsPage';
import CapitalizationsPage from './pages/capitalizations/CapitalizationsPage';
import MemberProfilePage from './pages/members/MemberProfilePage';

// Layout
import Layout from './components/layout/Layout';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* <Route path="/register" element={<RegisterPage />} /> */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          }>
            <Route index element={<Navigate to="/dashboard" />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="members" element={<MembersPage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="missions" element={<MissionsPage />} />
            <Route path="evaluations" element={<EvaluationsPage />} />
            <Route path="rankings" element={<RankingsPage />} />
            <Route path="capitalizations" element={<CapitalizationsPage />} />
            <Route path="members/:id" element={<MemberProfilePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;