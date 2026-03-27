import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';
import { DashboardLayout } from './pages/DashboardLayout';
import { LoginPage } from './pages/LoginPage';
import { WelcomeBackPage } from './pages/WelcomeBackPage';
import { SignUpPage } from './pages/SignUpPage';
import { TestExecutionPage } from './pages/TestExecutionPage';
import { StatisticsPage } from './pages/StatisticsPage';

// Root of the React application. Sets up client-side routing using React Router.
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('token');
  return token ? <>{children}</> : <Navigate to="/" replace />;
}
export function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomeBackPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="tests" element={<TestExecutionPage />} />
          <Route path="stats" element={<StatisticsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>);

}