import { NextFunction, Request, Response } from 'express';

type AsyncRequestHandler = (req: Request, res: Response, next: NextFunction) => Promise<unknown>;

/**
 * Express 4 не ловить помилки, викинуті з async обробника, тому обгортаємо
 * проміжний шар і контролери, щоб next(error) дійшов до errorHandler.
 */
export const asyncHandler = (handler: AsyncRequestHandler) => (req: Request, res: Response, next: NextFunction) => {
  Promise.resolve(handler(req, res, next)).catch(next);
};
