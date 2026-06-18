import React, { useState } from 'react';
import type { Role } from '../../types/role.types';
import type { User } from '../../types/user.types';
import { Button } from '../shared';

interface Props {
  user: User;
  roles: Role[];
  onClose: () => void;
  onAssign: (roleId: string) => Promise<void>;
}

export function RoleAssignmentModal({ user, roles, onClose, onAssign }: Props) {
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableRoles = roles.filter(role => !user.roleIds.includes(role.id));

  const handleAssign = async () => {
    if (!selectedRole) return;
    setIsSubmitting(true);
    await onAssign(selectedRole);
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        <div className="p-6 border-b">
          <h3 className="text-lg font-medium text-gray-900">Assign Role to {user.name}</h3>
        </div>
        <div className="p-6">
          {availableRoles.length === 0 ? (
            <p className="text-gray-500 text-center">User already has all available roles.</p>
          ) : (
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">Select Role</label>
              <select
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={selectedRole}
                onChange={e => setSelectedRole(e.target.value)}
              >
                <option value="">-- Choose a role --</option>
                {availableRoles.map(role => (
                  <option key={role.id} value={role.id}>{role.name}</option>
                ))}
              </select>
            </div>
          )}
        </div>
        <div className="p-6 border-t bg-gray-50 flex justify-end space-x-3 rounded-b-lg">
          <button onClick={onClose} className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Cancel</button>
          <Button onClick={handleAssign} disabled={!selectedRole || isSubmitting}>
            {isSubmitting ? 'Assigning...' : 'Assign Role'}
          </Button>
        </div>
      </div>
    </div>
  );
}
