import { roleStore } from './stores';
import { Role } from '../modules/roles/role.types';

export const SEED_ROLES: Role[] = [
  {
    id: 'role_owner',
    name: 'Owner',
    description: 'System owner',
    permissionIds: [
      'projects:view', 'projects:create', 'projects:edit', 'projects:delete', 'projects:archive',
      'tasks:view', 'tasks:create', 'tasks:edit', 'tasks:delete', 'tasks:assign',
      'members:view', 'members:invite', 'members:remove', 'members:update_role',
      'billing:view', 'billing:update', 'billing:download_invoices',
      'settings:view', 'settings:update'
    ],
    isSystem: true
  },
  {
    id: 'role_project_manager',
    name: 'Project Manager',
    description: 'Can manage projects and tasks',
    permissionIds: [
      'projects:view', 'projects:create', 'projects:edit', 'projects:archive',
      'tasks:view', 'tasks:create', 'tasks:edit', 'tasks:delete', 'tasks:assign',
      'members:view'
    ],
    isSystem: true
  },
  {
    id: 'role_viewer',
    name: 'Viewer',
    description: 'Read only access',
    permissionIds: [
      'projects:view',
      'tasks:view',
      'members:view'
    ],
    isSystem: true
  },
  {
    id: 'role_contractor',
    name: 'Contractor',
    description: 'External contractor access',
    permissionIds: [
      'projects:view',
      'tasks:view',
      'tasks:edit'
    ],
    isSystem: true
  }
];

export function seedRoles() {
  for (const role of SEED_ROLES) {
    roleStore.set(role.id, role);
  }
}
