import React, { useState } from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { BugPlay, Menu } from 'lucide-react';
export function DashboardLayout() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // Redirect root dashboard to tests
  if (
  location.pathname === '/dashboard' ||
  location.pathname === '/dashboard/')
  {
    return <Navigate to="/dashboard/tests" replace />;
  }
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />

      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-20">
        <div className="p-1.5 bg-blue-600 rounded-lg">
          <BugPlay className="w-5 h-5 text-white" />
        </div>
        <span className="font-bold text-lg text-slate-900">Repath</span>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg">

          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Main Content */}
      <main className="md:ml-64 min-h-screen p-4 md:p-8 max-w-7xl mx-auto">
        <Outlet />
      </main>
    </div>);

}