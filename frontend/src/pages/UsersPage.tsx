import React, { useEffect, useState } from 'react';
import { UserTable } from '../components/users/UserTable';
import { RoleAssignmentModal } from '../components/users/RoleAssignmentModal';
import { LoadingSpinner, EmptyState } from '../components/shared';
import { getUsers } from '../api/users.api';
import { getRoles } from '../api/roles.api';
import { assignRole, removeRole } from '../api/assignments.api';
import type { User } from '../types/user.types';
import type { Role } from '../types/role.types';
import { toast } from 'react-hot-toast';

export function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const loadData = async () => {
    try {
      const [usersData, rolesData] = await Promise.all([getUsers(), getRoles()]);
      setUsers(usersData);
      setRoles(rolesData);
    } catch (error) {
      toast.error('Failed to load users or roles');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAssignRole = async (roleId: string) => {
    if (!selectedUser) return;
    try {
      await assignRole(selectedUser.id, roleId);
      toast.success('Role assigned successfully');
      setSelectedUser(null);
      await loadData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to assign role');
    }
  };

  const handleRemoveRole = async (userId: string, roleId: string) => {
    if (!window.confirm('Are you sure you want to remove this role?')) return;
    try {
      await removeRole(userId, roleId);
      toast.success('Role removed successfully');
      await loadData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to remove role');
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Users</h1>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : users.length === 0 ? (
        <EmptyState message="No users available." />
      ) : (
        <UserTable 
          users={users} 
          roles={roles} 
          onAssignRole={setSelectedUser} 
          onRemoveRole={handleRemoveRole} 
        />
      )}

      {selectedUser && (
        <RoleAssignmentModal
          user={selectedUser}
          roles={roles}
          onClose={() => setSelectedUser(null)}
          onAssign={handleAssignRole}
        />
      )}
    </div>
  );
}
