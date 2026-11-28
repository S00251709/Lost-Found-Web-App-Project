import { NextFunction, Request,  Response } from 'express';
import {  AppError,  ValidationError} from '../utils/apperrors';

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  console.error(err);

  if (err instanceof ValidationError) {
    res.status(400).json({
      success: false,
      message: err.message,
      errors: err.details
    });

    return;
  }

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message
    });

    return;
  }

  res.status(500).json({
    success: false,
    message: 'Server Error'
  });
};