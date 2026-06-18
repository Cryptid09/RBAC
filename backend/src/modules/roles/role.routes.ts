import { Router } from 'express';
import { RoleController } from './role.controller';
import { RoleService } from './role.service';
import { RoleRepository } from './role.repository';
import { PermissionService } from '../permissions/permission.service';
import { validate } from '../../shared/middleware/validate.middleware';
import { createRoleSchema } from './schemas/create-role.schema';
import { updateRoleSchema } from './schemas/update-role.schema';

export const roleRoutes = Router();

const roleRepository = new RoleRepository();
const permissionService = new PermissionService();
const roleService = new RoleService(roleRepository, permissionService);
const roleController = new RoleController(roleService);

roleRoutes.get('/', roleController.getRoles);
roleRoutes.get('/:roleId', roleController.getRole);
roleRoutes.post('/', validate(createRoleSchema), roleController.createRole);
roleRoutes.put('/:roleId', validate(updateRoleSchema), roleController.updateRole);
