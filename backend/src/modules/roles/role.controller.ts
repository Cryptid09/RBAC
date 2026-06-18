import { Request, Response, NextFunction } from 'express';
import { RoleService } from './role.service';
import { successResponse } from '../../shared/types/api-response';

export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  getRoles = (req: Request, res: Response, next: NextFunction) => {
    try {
      const roles = this.roleService.getRoles();
      res.status(200).json(successResponse(roles));
    } catch (error) {
      next(error);
    }
  };

  getRole = (req: Request, res: Response, next: NextFunction) => {
    try {
      const role = this.roleService.getRole(req.params.roleId as string);
      res.status(200).json(successResponse(role));
    } catch (error) {
      next(error);
    }
  };

  createRole = (req: Request, res: Response, next: NextFunction) => {
    try {
      const role = this.roleService.createRole(req.body);
      res.status(201).json(successResponse(role));
    } catch (error) {
      next(error);
    }
  };

  updateRole = (req: Request, res: Response, next: NextFunction) => {
    try {
      const role = this.roleService.updateRole(req.params.roleId as string, req.body);
      res.status(200).json(successResponse(role));
    } catch (error) {
      next(error);
    }
  };
}
