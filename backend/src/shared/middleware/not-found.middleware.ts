import { Request, Response } from 'express';
import { errorResponse } from '../types/api-response';

export function notFoundHandler(req: Request, res: Response) {
  res.status(404).json(errorResponse('NOT_FOUND', 'Route not found'));
}
