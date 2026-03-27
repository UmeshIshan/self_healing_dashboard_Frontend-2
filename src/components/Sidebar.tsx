import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  PlayCircle,
  BarChart3,
  LogOut,
  BugPlay } from
'lucide-react';
import { motion } from 'framer-motion';
export function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const links = [
  {
    to: '/dashboard/tests',
    icon: PlayCircle,
    label: 'Test Execution'
  },
  {
    to: '/dashboard/stats',
    icon: BarChart3,
    label: 'Dashboard'
  }];

// The navigation panel on the left side of the dashboard.

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };
  return (
    <aside className="w-64 bg-white border-r border-slate-200 h-screen fixed left-0 top-0 flex flex-col z-10 hidden md:flex">
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-600 rounded-lg">
            <BugPlay className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">
            Repath
          </span>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <div className="mb-6">
          <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Main Menu
          </p>
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.to;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `
                  flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 mb-1
                  ${isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
                `}>

                <Icon
                  className={`w-5 h-5 mr-3 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />

                {link.label}
                {isActive &&
                <motion.div
                  layoutId="active-pill"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-600"
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 30
                  }} />

                }
              </NavLink>);

          })}
        </div>
      </nav>

      <div className="p-4 border-t border-slate-100">
        <button
          onClick={handleLogout}
          className="flex items-center w-full px-3 py-2.5 text-sm font-medium text-slate-600 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors">

          <LogOut className="w-5 h-5 mr-3" />
          Sign Out
        </button>
      </div>
    </aside>);

}