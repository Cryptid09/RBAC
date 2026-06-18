import { Router } from 'express';
import { AssignmentController } from './assignment.controller';
import { AssignmentService } from './assignment.service';
import { UserService } from '../users/user.service';
import { RoleService } from '../roles/role.service';
import { UserRepository } from '../users/user.repository';
import { RoleRepository } from '../roles/role.repository';
import { PermissionService } from '../permissions/permission.service';
import { validate } from '../../shared/middleware/validate.middleware';
import { assignRoleSchema } from './schemas/assign-role.schema';

export const assignmentRoutes = Router({ mergeParams: true });

const userRepository = new UserRepository();
const userService = new UserService(userRepository);

const roleRepository = new RoleRepository();
const permissionService = new PermissionService();
const roleService = new RoleService(roleRepository, permissionService);

const assignmentService = new AssignmentService(userService, roleService, userRepository);
const assignmentController = new AssignmentController(assignmentService);

assignmentRoutes.post('/', validate(assignRoleSchema), assignmentController.assignRole);
assignmentRoutes.delete('/:roleId', assignmentController.removeRole);
