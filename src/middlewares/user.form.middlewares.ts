import type { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/api-error.js";
import {
  ChangePasswordSchema,
  CreateTaskSchema,
  SignInUserSchema,
  TeamMemberSchema,
  UpdateProfileSchema,
  userSchema,
} from "../validators/user-form.validator.js";


export const ValidatedRegisterForm = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const errors = userSchema.safeParse(req.body);
  if (!errors.success) {
    const errorMessages = errors.error.issues.map((err) => err.message);
    next(new ApiError({ statusCode: 400, message: errorMessages.join(", ") }));
    return;
  }
  next();
};

export const validateSignupForm = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  const errors = SignInUserSchema.safeParse(req.body);
  if (!errors.success) {
    const errorMessages = errors.error.issues.map((err) => err.message);
    next(new ApiError({ statusCode: 400, message: errorMessages.join(", ") }));
    return;
  }
  next();
};

export const validateTeamMemberForm = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  const errors = TeamMemberSchema.safeParse(req.body ?? {});

  if (!errors.success) {
    const errorMessages = errors.error.issues.map((err) => err.message);
    next(new ApiError({ statusCode: 400, message: errorMessages.join(", ") }));
    return; 
  }

  req.body = errors.data; 
  next(); 
};

export const validateUpdateProfileForm = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  const result = UpdateProfileSchema.safeParse(req.body ?? {});
  if (!result.success) {
    const msg = result.error.issues.map((e) => e.message).join(", ");
    next(new ApiError({ statusCode: 400, message: msg }));
    return;
  }
  req.body = result.data;
  next();
};

export const validateChangePasswordForm = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  const result = ChangePasswordSchema.safeParse(req.body ?? {});
  if (!result.success) {
    const msg = result.error.issues.map((e) => e.message).join(", ");
    next(new ApiError({ statusCode: 400, message: msg }));
    return;
  }
  req.body = result.data;
  next();
};

export const validateCreateTaskForm = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  const result = CreateTaskSchema.safeParse(req.body ?? {});
  if (!result.success) {
    const msg = result.error.issues.map((e) => e.message).join(", ");
    next(new ApiError({ statusCode: 400, message: msg }));
    return;
  }
  req.body = result.data;
  next();
};