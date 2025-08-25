import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './index.css';
import { AuthProvider, useAuth } from './context/AuthContext';
import { TripsProvider } from './context/TripsContext';
import TopNav from './components/TopNav';
import SideMenu from './components/SideMenu';
import DashboardPage from './pages/DashboardPage';
import TripsPage from './pages/TripsPage';
import GroupSplitPage from './pages/GroupSplitPage';
import ReportsPage from './pages/ReportsPage';
import LoginPage from './pages/LoginPage';
import { ExpenseModalProvider } from './context/ExpenseModalContext';

// PUBLIC_INTERFACE
function AppShell() {
  /** AppShell renders the common layout: top nav, side menu, and main content routing. */
  const { user } = useAuth();
  return (
    <div className="app-shell">
      <div className="topbar">
        <TopNav />
      </div>
      {user && (
        <aside className="sidebar">
          <SideMenu />
        </aside>
      )}
      <main className="content">
        <Routes>
          <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} />
          <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <LoginPage />} />
          <Route path="/dashboard" element={<RequireAuth><DashboardPage /></RequireAuth>} />
          <Route path="/trips" element={<RequireAuth><TripsPage /></RequireAuth>} />
          <Route path="/group" element={<RequireAuth><GroupSplitPage /></RequireAuth>} />
          <Route path="/reports" element={<RequireAuth><ReportsPage /></RequireAuth>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}

// PUBLIC_INTERFACE
function RequireAuth({ children }) {
  /** Gate routes that require authentication. */
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

// PUBLIC_INTERFACE
function App() {
  /** Root app with providers and router composition. */
  return (
    <BrowserRouter>
      <AuthProvider>
        <TripsProvider>
          <ExpenseModalProvider>
            <AppShell />
          </ExpenseModalProvider>
        </TripsProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
