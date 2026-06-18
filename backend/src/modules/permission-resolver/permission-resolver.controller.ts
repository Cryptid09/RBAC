import { Request, Response, NextFunction } from 'express';
import { PermissionResolverService } from './permission-resolver.service';
import { successResponse } from '../../shared/types/api-response';

export class PermissionResolverController {
  constructor(private readonly permissionResolverService: PermissionResolverService) {}

  getEffectivePermissions = (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = this.permissionResolverService.getEffectivePermissions(req.params.userId as string);
      res.status(200).json(successResponse(result));
    } catch (error) {
      next(error);
    }
  };
}
