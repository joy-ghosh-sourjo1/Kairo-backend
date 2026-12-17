import type { RequestHandler } from "express";
import { ApiError } from "../utils/api-error.js";

export const requireAuth: RequestHandler = (req, _res, next) => {
  if (!req.session?.userId) {
    return next(
      new ApiError({
        statusCode: 401,
        message: "Authentication required",
      }),
    );
  }

  next();
};
