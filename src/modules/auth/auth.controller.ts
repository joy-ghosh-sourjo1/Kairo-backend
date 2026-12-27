import type { NextFunction, Request, Response } from "express";
import {
  createUserService,
  getMeService,
  loginUserService,
  updateProfileService,
  changePasswordService,
} from "./auth.service.js";
import type { UserRepoTp } from "../../types/auth.types.js";
import { ApiError } from "../../utils/api-error.js";
import { ApiResponseBuilder } from "../../utils/api-response.js";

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
    return next(err);
  }
}

export async function signInController(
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
    return next(err);
  }
}


export async function getMeController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const userId = req.session.userId;
    if (!userId) {
      throw new ApiError({
        statusCode: 401,
        message: "Unauthorized",
      });
    }
    const user = await getMeService(userId);
    if (!user) {
      throw new ApiError({
        statusCode: 404,
        message: "User not found",
      });
    }
    const { password_hash, ...safeUser } = user;
    const response = ApiResponseBuilder.success(
      safeUser,
      "User fetched successfully",
      200,
    );
    return res.status(response.statusCode).json(response.body);
  } catch (err) {
    return next(err);
  }
}

export async function logoutController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  req.session.destroy((err) => {
    if (err) {
      return next(err);
    }

    res.clearCookie("connect.sid");
    const response = ApiResponseBuilder.success(null, "Logged out successfully", 200);
    return res.status(response.statusCode).json(response.body);
  });
}

export async function updateProfileController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const userId = req.session.userId;
    if (!userId) {
      throw new ApiError({ statusCode: 401, message: "Unauthorized" });
    }

    const updated = await updateProfileService(userId, req.body);
    const { password_hash, ...safeUser } = updated;
    const response = ApiResponseBuilder.success(
      safeUser,
      "Profile updated successfully",
      200,
    );
    return res.status(response.statusCode).json(response.body);
  } catch (err) {
    return next(err);
  }
}

export async function changePasswordController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const userId = req.session.userId;
    if (!userId) {
      throw new ApiError({ statusCode: 401, message: "Unauthorized" });
    }

    const { current_password, new_password } = req.body as {
      current_password: string;
      new_password: string;
    };

    await changePasswordService(userId, current_password, new_password);

    const response = ApiResponseBuilder.success(
      null,
      "Password changed successfully",
      200,
    );
    return res.status(response.statusCode).json(response.body);
  } catch (err) {
    return next(err);
  }
}
