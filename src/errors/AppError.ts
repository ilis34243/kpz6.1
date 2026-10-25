import { ErrorValidation } from 'utils/response/custom-error/types';

/**
 * Помилка бізнес-рівня (наприклад, невалідне тіло запиту), яка має бути
 * віддана клієнту як контрольована відповідь, а не як стек-трейс.
 */
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly errorsValidation: ErrorValidation[];

  constructor(message: string, errorsValidation: ErrorValidation[] = [], statusCode = 400) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.errorsValidation = errorsValidation;
  }
}
