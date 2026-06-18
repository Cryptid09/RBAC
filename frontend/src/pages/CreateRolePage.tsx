import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RoleForm } from '../components/roles/RoleForm';
import { createRole } from '../api/roles.api';
import { toast } from 'react-hot-toast';

export function CreateRolePage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      await createRole(data);
      toast.success('Role created successfully');
      navigate('/roles');
    } catch (error: any) {
      toast.error(error.message || 'Failed to create role');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Create Role</h1>
      <RoleForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
    </div>
  );
}
