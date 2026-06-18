import { Router } from 'express';
import { PermissionController } from './permission.controller';
import { PermissionService } from './permission.service';

export const permissionRoutes = Router();

const permissionService = new PermissionService();
const permissionController = new PermissionController(permissionService);

permissionRoutes.get('/', permissionController.getPermissions);
