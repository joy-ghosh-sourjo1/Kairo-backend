import type { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/api-error.js";
import {
  validateLoginFields,
  validateUserForm,
} from "../validators/user-form.validator.js";

export const validateSignupForm = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  const errors = validateUserForm(req.body, { requirePassword: true });
  if (errors.length > 0) {
    next(new ApiError({ statusCode: 400, message: errors.join(", ") }));
    return;
  }
  next();
};

export const validateMemberForm = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  const errors = validateUserForm(req.body, { requirePassword: false });
  if (errors.length > 0) {
    next(new ApiError({ statusCode: 400, message: errors.join(", ") }));
    return;
  }
  next();
};

export const validateLoginForm = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  const errors = validateLoginFields(req.body);
  if (errors.length > 0) {
    next(new ApiError({ statusCode: 400, message: errors.join(", ") }));
    return;
  }
  next();
};
