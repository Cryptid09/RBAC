export abstract class AppError extends Error {
  constructor(public code: string, message: string, public statusCode: number = 400) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class RoleNotFoundError extends AppError {
  constructor(message = 'Role not found') {
    super('ROLE_NOT_FOUND', message, 404);
  }
}

export class UserNotFoundError extends AppError {
  constructor(message = 'User not found') {
    super('USER_NOT_FOUND', message, 404);
  }
}

export class DuplicateRoleNameError extends AppError {
  constructor(message = 'Role name already exists') {
    super('DUPLICATE_ROLE_NAME', message, 409);
  }
}

export class InvalidPermissionError extends AppError {
  constructor(message = 'One or more permissions are invalid') {
    super('INVALID_PERMISSION', message, 400);
  }
}

export class RoleAlreadyAssignedError extends AppError {
  constructor(message = 'Role already assigned to user') {
    super('ROLE_ALREADY_ASSIGNED', message, 409);
  }
}

export class RoleNotAssignedError extends AppError {
  constructor(message = 'Role is not assigned to user') {
    super('ROLE_NOT_ASSIGNED', message, 404);
  }
}
