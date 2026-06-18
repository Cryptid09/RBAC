import { Router } from 'express';
import { PermissionResolverController } from './permission-resolver.controller';
import { PermissionResolverService } from './permission-resolver.service';
import { UserService } from '../users/user.service';
import { RoleService } from '../roles/role.service';
import { UserRepository } from '../users/user.repository';
import { RoleRepository } from '../roles/role.repository';
import { PermissionService } from '../permissions/permission.service';

export const permissionResolverRoutes = Router({ mergeParams: true });

const userRepository = new UserRepository();
const userService = new UserService(userRepository);

const roleRepository = new RoleRepository();
const permissionService = new PermissionService();
const roleService = new RoleService(roleRepository, permissionService);

const permissionResolverService = new PermissionResolverService(userService, roleService);
const permissionResolverController = new PermissionResolverController(permissionResolverService);

permissionResolverRoutes.get('/', permissionResolverController.getEffectivePermissions);
