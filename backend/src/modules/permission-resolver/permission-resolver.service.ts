import { UserService } from '../users/user.service';
import { RoleService } from '../roles/role.service';
import { EffectivePermissionsResponse } from './permission-resolver.types';

export class PermissionResolverService {
  constructor(
    private readonly userService: UserService,
    private readonly roleService: RoleService
  ) {}

  getEffectivePermissions(userId: string): EffectivePermissionsResponse {
    const user = this.userService.getUser(userId);

    const rolesInfo = [];
    const allPermissions = new Set<string>();

    for (const roleId of user.roleIds) {
      try {
        const role = this.roleService.getRole(roleId);
        rolesInfo.push({ id: role.id, name: role.name });
        role.permissionIds.forEach(p => allPermissions.add(p));
      } catch (e) {
        // Ignore if role assigned to user was deleted
      }
    }

    return {
      userId: user.id,
      roles: rolesInfo,
      permissions: Array.from(allPermissions)
    };
  }
}
