import React, { useState, useEffect } from 'react';
import { Button, Input, Textarea } from '../shared';
import { PermissionMatrix } from './PermissionMatrix';
import { getPermissions } from '../../api/permissions.api';
import type { PermissionMatrix as IPermissionMatrix } from '../../types/permission.types';
import { z } from 'zod';
import { toast } from 'react-hot-toast';

const roleSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters").max(50),
  description: z.string().optional(),
  permissionIds: z.array(z.string()).min(1, "Select at least one permission"),
});

interface FormProps {
  initialValues?: { name: string; description?: string; permissionIds: string[] };
  onSubmit: (data: any) => Promise<void>;
  isSubmitting?: boolean;
}

export function RoleForm({ initialValues, onSubmit, isSubmitting }: FormProps) {
  const [name, setName] = useState(initialValues?.name || '');
  const [description, setDescription] = useState(initialValues?.description || '');
  const [permissionIds, setPermissionIds] = useState<string[]>(initialValues?.permissionIds || []);
  const [matrix, setMatrix] = useState<IPermissionMatrix | null>(null);

  useEffect(() => {
    getPermissions().then(setMatrix).catch(() => toast.error('Failed to load permissions'));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = roleSchema.parse({ name, description, permissionIds });
      await onSubmit(data);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        toast.error(error.issues[0].message);
      } else {
        toast.error('Validation failed');
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-sm border">
      <Input label="Role Name" value={name} onChange={e => setName(e.target.value)} placeholder="e.g., Project Manager" />
      <Textarea label="Description" value={description} onChange={e => setDescription(e.target.value)} rows={3} />
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Permissions</label>
        {matrix ? (
          <PermissionMatrix matrix={matrix} selected={permissionIds} onChange={setPermissionIds} />
        ) : (
          <div className="text-gray-500">Loading permissions...</div>
        )}
      </div>

      <div className="flex justify-end">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save Role'}
        </Button>
      </div>
    </form>
  );
}
