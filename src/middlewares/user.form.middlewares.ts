import type { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/api-error.js";
import {
  SignInUserSchema,
  TeamMemberSchema,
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