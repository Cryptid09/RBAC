import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../errors';
import { errorResponse } from '../types/api-response';

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  if (err instanceof ZodError) {
    const details = err.issues.map((e) => ({ path: e.path.join('.'), message: e.message }));
    return res.status(400).json(errorResponse('VALIDATION_ERROR', 'Validation failed', details));
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json(errorResponse(err.code, err.message));
  }

  console.error('Unhandled Error:', err);
  return res.status(500).json(errorResponse('INTERNAL_SERVER_ERROR', 'Internal Server Error'));
}
