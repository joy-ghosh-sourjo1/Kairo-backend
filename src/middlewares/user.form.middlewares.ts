import type { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/api-error.js";
import { SignInUserSchema, userSchema } from "../validators/user-form.validator.js";

export const ValidatedRegisterForm =(  req: Request,
  _res: Response,
  next: NextFunction,)=>{
    const errors = userSchema.safeParse(req.body);
    if (!errors.success) {
      const errorMessages = errors.error.issues.map((err) => err.message);
      next(new ApiError({ statusCode: 400, message: errorMessages.join(", ") }));
      return;
    }
    next();
}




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

// export const validateMemberForm = (
//   req: Request,
//   _res: Response,
//   next: NextFunction,
// ): void => {
//   const errors = validateUserForm(req.body, { requirePassword: false });
//   if (errors.length > 0) {
//     next(new ApiError({ statusCode: 400, message: errors.join(", ") }));
//     return;
//   }
//   next();
// };

// export const validateTeamMemberPatch = (
//   req: Request,
//   _res: Response,
//   next: NextFunction,
// ): void => {
//   const body = req.body as Record<string, unknown>;
//   const allowedFields = ["name", "phone_number", "dept", "designation", "photo_url"];
//   if (!body || typeof body !== "object" || Array.isArray(body) || (!Object.keys(body).some((key) => allowedFields.includes(key)) && !req.file)) {
//     next(new ApiError({ statusCode: 400, message: "Provide at least one valid field to update" }));
//     return;
//   }
//   const errors: string[] = [];
//   if (body.name !== undefined && (typeof body.name !== "string" || body.name.trim().length < 2 || body.name.trim().length > 100)) errors.push("name must be a string between 2 and 100 characters");
//   if (body.phone_number !== undefined && body.phone_number !== null && (typeof body.phone_number !== "string" || !/^\+?[0-9]{10,15}$/.test(body.phone_number.trim()))) errors.push("phone_number must be a valid phone number");
//   if (body.dept !== undefined && body.dept !== null && (typeof body.dept !== "string" || body.dept.trim().length === 0)) errors.push("dept must be a non-empty string");
//   if (body.designation !== undefined && body.designation !== null && (typeof body.designation !== "string" || body.designation.trim().length === 0 || body.designation.trim().length > 100)) errors.push("designation must be a non-empty string up to 100 characters");
//   if (errors.length) {
//     next(new ApiError({ statusCode: 400, message: errors.join(", ") }));
//     return;
//   }
//   next();
// };

// export const validateLoginForm = (
//   req: Request,
//   _res: Response,
//   next: NextFunction,
// ): void => {
//   const errors = validateLoginFields(req.body);
//   if (errors.length > 0) {
//     next(new ApiError({ statusCode: 400, message: errors.join(", ") }));
//     return;
//   }
//   next();
// };
