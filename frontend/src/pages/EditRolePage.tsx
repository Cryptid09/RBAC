import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { RoleForm } from '../components/roles/RoleForm';
import { getRole, updateRole } from '../api/roles.api';
import type { Role } from '../types/role.types';
import { toast } from 'react-hot-toast';
import { LoadingSpinner } from '../components/shared';

export function EditRolePage() {
  const { roleId } = useParams<{ roleId: string }>();
  const navigate = useNavigate();
  const [role, setRole] = useState<Role | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (roleId) {
      getRole(roleId)
        .then(setRole)
        .catch(() => {
          toast.error('Failed to load role');
          navigate('/roles');
        })
        .finally(() => setLoading(false));
    }
  }, [roleId, navigate]);

  const handleSubmit = async (data: any) => {
    if (!roleId) return;
    setIsSubmitting(true);
    try {
      await updateRole(roleId, data);
      toast.success('Role updated successfully');
      navigate('/roles');
    } catch (error: any) {
      toast.error(error.message || 'Failed to update role');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!role) return null;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Edit Role: {role.name}</h1>
      <RoleForm initialValues={role} onSubmit={handleSubmit} isSubmitting={isSubmitting} />
    </div>
  );
}
