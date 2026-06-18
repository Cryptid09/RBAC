import { PermissionMatrix } from './permission.types';

export const PERMISSION_MATRIX: PermissionMatrix = {
  projects: ['view', 'create', 'edit', 'delete', 'archive'],
  tasks: ['view', 'create', 'edit', 'delete', 'assign'],
  members: ['view', 'invite', 'remove', 'update_role'],
  billing: ['view', 'update', 'download_invoices'],
  settings: ['view', 'update'],
};

export const FLATTENED_PERMISSIONS = Object.entries(PERMISSION_MATRIX).flatMap(
  ([resource, actions]) => actions.map(action => `${resource}:${action}`)
);
