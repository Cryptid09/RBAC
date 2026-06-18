import React from 'react';
import type { User } from '../../types/user.types';
import type { Role } from '../../types/role.types';
import { Button } from '../shared';
import { Link } from 'react-router-dom';

interface UserTableProps {
  users: User[];
  roles: Role[];
  onAssignRole: (user: User) => void;
  onRemoveRole: (userId: string, roleId: string) => void;
}

export function UserTable({ users, roles, onAssignRole, onRemoveRole }: UserTableProps) {
  const getRoleName = (roleId: string) => {
    const role = roles.find(r => r.id === roleId);
    return role ? role.name : roleId;
  };

  return (
    <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-indigo-50 border-b text-sm font-semibold text-indigo-800">
          <tr>
            <th className="p-4">User</th>
            <th className="p-4">Email</th>
            <th className="p-4">Roles</th>
            <th className="p-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y text-sm">
          {users.map(user => (
            <tr key={user.id} className="hover:bg-gray-50">
              <td className="p-4 font-medium text-gray-900">{user.name}</td>
              <td className="p-4 text-gray-600">{user.email}</td>
              <td className="p-4">
                <div className="flex flex-wrap gap-2">
                  {user.roleIds.map(roleId => (
                    <span key={roleId} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {getRoleName(roleId)}
                      <button
                        onClick={() => onRemoveRole(user.id, roleId)}
                        className="ml-1.5 flex-shrink-0 inline-flex items-center justify-center text-blue-400 hover:text-blue-500 hover:bg-blue-200 rounded-full focus:outline-none"
                      >
                        <span className="sr-only">Remove role</span>
                        &times;
                      </button>
                    </span>
                  ))}
                  {user.roleIds.length === 0 && <span className="text-gray-400">No roles</span>}
                </div>
              </td>
              <td className="p-4 text-right space-x-4">
                <Link to={`/users/${user.id}/permissions`} className="text-blue-600 hover:text-blue-800 font-medium">View Permissions</Link>
                <button onClick={() => onAssignRole(user)} className="text-green-600 hover:text-green-800 font-medium">Assign Role</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
