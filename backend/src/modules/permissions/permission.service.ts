import { PERMISSION_MATRIX, FLATTENED_PERMISSIONS } from './permission.constants';

export class PermissionService {
  getMatrix() {
    return PERMISSION_MATRIX;
  }

  getFlattenedPermissions() {
    return FLATTENED_PERMISSIONS;
  }

  validatePermissions(permissionIds: string[]): boolean {
    return permissionIds.every(id => FLATTENED_PERMISSIONS.includes(id));
  }
}
