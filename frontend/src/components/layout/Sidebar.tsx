import React from 'react';
import { NavLink } from 'react-router-dom';

export function Sidebar() {
  const navClasses = ({ isActive }: { isActive: boolean }) =>
    `block px-4 py-2.5 rounded-lg transition-colors ${
      isActive
        ? 'bg-indigo-700 text-white font-medium shadow-sm'
        : 'text-indigo-100 hover:bg-indigo-800 hover:text-white'
    }`;

  return (
    <div className="w-64 bg-indigo-900 h-full flex flex-col shadow-lg">
      <div className="p-5 border-b border-indigo-700">
        <h2 className="text-xl font-bold text-white">Workbench RBAC</h2>
        <p className="text-xs text-indigo-300 mt-1">Role & Permission Builder</p>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        <NavLink to="/" className={navClasses} end>Dashboard</NavLink>
        <NavLink to="/roles" className={navClasses}>Roles</NavLink>
        <NavLink to="/users" className={navClasses}>Users</NavLink>
      </nav>
      <div className="p-4 border-t border-indigo-700">
        <p className="text-xs text-indigo-400">Union-based permissions</p>
      </div>
    </div>
  );
}
