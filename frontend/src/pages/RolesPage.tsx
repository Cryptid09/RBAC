import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { RoleTable } from '../components/roles/RoleTable';
import { Button, LoadingSpinner, EmptyState } from '../components/shared';
import { getRoles } from '../api/roles.api';
import type { Role } from '../types/role.types';
import { toast } from 'react-hot-toast';

export function RolesPage() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRoles()
      .then(setRoles)
      .catch(() => toast.error('Failed to load roles'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Roles</h1>
        <Link to="/roles/new">
          <Button>Create Role</Button>
        </Link>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : roles.length === 0 ? (
        <EmptyState message="No roles available." />
      ) : (
        <RoleTable roles={roles} />
      )}
    </div>
  );
}
