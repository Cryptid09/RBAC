import { Request, Response, NextFunction } from 'express';
import { AssignmentService } from './assignment.service';
import { successResponse } from '../../shared/types/api-response';

export class AssignmentController {
  constructor(private readonly assignmentService: AssignmentService) {}

  assignRole = (req: Request, res: Response, next: NextFunction) => {
    try {
      this.assignmentService.assignRole(req.params.userId as string, req.body.roleId);
      res.status(200).json(successResponse({ message: 'Role assigned successfully' }));
    } catch (error) {
      next(error);
    }
  };

  removeRole = (req: Request, res: Response, next: NextFunction) => {
    try {
      this.assignmentService.removeRole(req.params.userId as string, req.params.roleId as string);
      res.status(200).json(successResponse({ message: 'Role removed successfully' }));
    } catch (error) {
      next(error);
    }
  };
}
