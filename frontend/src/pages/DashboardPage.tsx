import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getRoles } from '../api/roles.api';
import { getUsers } from '../api/users.api';
import { getPermissions } from '../api/permissions.api';
import { LoadingSpinner } from '../components/shared';
import { toast } from 'react-hot-toast';

export function DashboardPage() {
  const [stats, setStats] = useState({ roles: 0, users: 0, permissions: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getRoles(), getUsers(), getPermissions()])
      .then(([roles, users, permissions]) => {
        const permissionCount = Object.values(permissions).reduce((acc, curr) => acc + curr.length, 0);
        setStats({
          roles: roles.length,
          users: users.length,
          permissions: permissionCount
        });
      })
      .catch(() => toast.error('Cannot load dashboard. Is the backend running on port 4000?'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-blue-600 p-6 rounded-lg shadow-md text-white">
          <h2 className="text-sm font-medium text-blue-100 uppercase tracking-wide">Total Users</h2>
          <div className="mt-2 text-4xl font-bold">{stats.users}</div>
        </div>
        
        <div className="bg-purple-600 p-6 rounded-lg shadow-md text-white">
          <h2 className="text-sm font-medium text-purple-100 uppercase tracking-wide">Total Roles</h2>
          <div className="mt-2 text-4xl font-bold">{stats.roles}</div>
        </div>
        
        <div className="bg-green-600 p-6 rounded-lg shadow-md text-white">
          <h2 className="text-sm font-medium text-green-100 uppercase tracking-wide">Permissions</h2>
          <div className="mt-2 text-4xl font-bold">{stats.permissions}</div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link to="/roles/new" className="block p-4 border-2 border-blue-200 rounded-lg bg-blue-50 hover:bg-blue-100 hover:border-blue-400 transition-colors">
            <h3 className="font-medium text-blue-800">Create a Role</h3>
            <p className="text-sm text-blue-600 mt-1">Define new access levels for your team.</p>
          </Link>
          <Link to="/users" className="block p-4 border-2 border-green-200 rounded-lg bg-green-50 hover:bg-green-100 hover:border-green-400 transition-colors">
            <h3 className="font-medium text-green-800">Assign Roles</h3>
            <p className="text-sm text-green-600 mt-1">Manage user access and permissions.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
