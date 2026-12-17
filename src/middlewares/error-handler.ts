import type { ErrorRequestHandler } from "express";
import { ApiError } from "../utils/api-error.js";

export const errorHandler: ErrorRequestHandler = (err, _req, res, next) => {
  // If response has already been sent
  if (res.headersSent) {
    return next(err);
  }

  const dbError = err as { code?: string };

  // PostgreSQL unique constraint violation
  const isDuplicate = dbError.code === "23505";

  const isOperational = err instanceof ApiError && err.isOperational;

  let statusCode = 500;
  let message = "Internal server error";
  let errors: unknown[] = [];

  if (isOperational) {
    statusCode = err.statusCode;
    message = err.message;
    errors = err.errors;
  } else if (isDuplicate) {
    statusCode = 409;
    message = "Resource already exists";
  }

  // Log unexpected errors on the server
  if (!isOperational && !isDuplicate) {
    console.error(err);
  }

  return res.status(statusCode).json({
    success: false,
    message,
    errors,
  });
};
