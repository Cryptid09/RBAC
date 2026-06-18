import { Request, Response, NextFunction } from 'express';
import { UserService } from './user.service';
import { successResponse } from '../../shared/types/api-response';

export class UserController {
  constructor(private readonly userService: UserService) {}

  getUsers = (req: Request, res: Response, next: NextFunction) => {
    try {
      const users = this.userService.getUsers();
      res.status(200).json(successResponse(users));
    } catch (error) {
      next(error);
    }
  };

  getUser = (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = this.userService.getUser(req.params.userId as string);
      res.status(200).json(successResponse(user));
    } catch (error) {
      next(error);
    }
  };
}
