interface ApiErrorOption {
  statusCode: number;
  message: string;
  errors?: [];
  isOperational?: boolean;
}

export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly errors: unknown[];
  public readonly isOperational: boolean;

  constructor({
    statusCode,
    message,
    errors = [],
    isOperational = true,
  }: ApiErrorOption) {
    super(message);

    ((this.name = "ApiError"),
      (this.statusCode = statusCode),
      (this.errors = errors),
      (this.isOperational = isOperational),
      Error.captureStackTrace(this, this.constructor));
  }
}
