import type { NextFunction, Request, Response } from "express";
import type { UserRepoTp } from "../types/auth.types.js";
import { createUserService, loginUserService } from "./auth.service.js";
import { ApiError } from "../utils/api-error.js";
import { ApiResponseBuilder } from "../utils/api-response.js";

export async function signUpcontroller(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const UserData = req.body as UserRepoTp;
    const newUser = await createUserService(UserData);
    if (!newUser) {
      throw new ApiError({ statusCode: 500, message: "User creation failed" });
    }
    req.session.userId = newUser.id;
    const { password_hash, ...safeUser } = newUser;
    const response = ApiResponseBuilder.success(
      safeUser,
      "Account created successfully",
      201,
    );
    return res.status(response.statusCode).json(response.body);
  } catch (err) {
    next(err);
  }
}

export async function loginUser(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const { email, password } = req.body;
  try {
    const user = await loginUserService(email, password);
    if (!user) {
      throw new ApiError({
        statusCode: 401,
        message: "Invalid Email or password",
      });
    }
    req.session.userId = user.id;
    const { password_hash, ...safeUser } = user;
    const response = ApiResponseBuilder.success(
      safeUser,
      "Login Successfull",
      201,
    );
    return res.status(response.statusCode).json(response.body);
  } catch (err) {
    next(err);
  }
}
