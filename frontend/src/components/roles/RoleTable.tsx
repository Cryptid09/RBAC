import React from 'react';
import type { Role } from '../../types/role.types';
import { Link } from 'react-router-dom';

export function RoleTable({ roles }: { roles: Role[] }) {
  return (
    <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-indigo-50 border-b text-sm font-semibold text-indigo-800">
          <tr>
            <th className="p-4">Name</th>
            <th className="p-4">Description</th>
            <th className="p-4">Permissions</th>
            <th className="p-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y text-sm">
          {roles.map(role => (
            <tr key={role.id} className="hover:bg-gray-50">
              <td className="p-4 font-medium text-gray-900">
                {role.name}
                {role.isSystem && <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-100 text-amber-700">System</span>}
              </td>
              <td className="p-4 text-gray-600">{role.description || '-'}</td>
              <td className="p-4 text-gray-600">{role.permissionIds.length} permissions</td>
              <td className="p-4 text-right">
                <Link to={`/roles/${role.id}/edit`} className="text-blue-600 hover:text-blue-800 font-medium">Edit</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
