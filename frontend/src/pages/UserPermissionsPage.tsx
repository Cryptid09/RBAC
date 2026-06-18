import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getEffectivePermissions } from '../api/users.api';
import type { EffectivePermissionsResponse } from '../types/user.types';
import { LoadingSpinner, ErrorState } from '../components/shared';
import { EffectivePermissionList } from '../components/permissions/EffectivePermissionList';

export function UserPermissionsPage() {
  const { userId } = useParams<{ userId: string }>();
  const [data, setData] = useState<EffectivePermissionsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (userId) {
      getEffectivePermissions(userId)
        .then(setData)
        .catch(err => setError(err.message || 'Failed to load permissions'))
        .finally(() => setLoading(false));
    }
  }, [userId]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorState message={error} />;
  if (!data) return null;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 flex items-center space-x-4">
        <Link to="/users" className="text-gray-500 hover:text-gray-700">
          &larr; Back to Users
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">Effective Permissions</h1>
      </div>

      <div className="bg-white rounded-lg border shadow-sm p-6 mb-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">User Information</h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-500 block">User ID</span>
            <span className="font-medium text-gray-900">{data.userId}</span>
          </div>
          <div>
            <span className="text-gray-500 block">Assigned Roles ({data.roles.length})</span>
            <div className="flex flex-wrap gap-2 mt-1">
              {data.roles.length === 0 ? (
                <span className="text-gray-400">None</span>
              ) : (
                data.roles.map(r => (
                  <span key={r.id} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                    {r.name}
                  </span>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border shadow-sm p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Resolved Permissions ({data.permissions.length})</h2>
        <EffectivePermissionList permissions={data.permissions} />
      </div>
    </div>
  );
}
