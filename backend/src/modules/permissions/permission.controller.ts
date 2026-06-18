import { Request, Response } from 'express';
import { PermissionService } from './permission.service';
import { successResponse } from '../../shared/types/api-response';

export class PermissionController {
  constructor(private readonly permissionService: PermissionService) {}

  getPermissions = (req: Request, res: Response) => {
    const matrix = this.permissionService.getMatrix();
    res.status(200).json(successResponse(matrix));
  };
}
