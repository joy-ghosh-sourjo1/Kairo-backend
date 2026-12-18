import argon2 from "argon2";
import type { UserRepoTp } from "../types/auth.types.js";
import { ApiError } from "../utils/api-error.js";
import { createUser, findUserByEmail } from "./auth.repository.js";

export async function createUserService (userData: UserRepoTp) {
  const existingUser = await findUserByEmail(userData.email);
  if (existingUser !== null) {
    if (!existingUser.is_active) {
      throw new ApiError({
        statusCode: 403,
        message: "Your account has been deactivated. Please contact support.",
      });
    }
    if (existingUser.has_dashboard_access) {
      throw new ApiError({
        statusCode: 409,
        message:
          "An account with this email already exists. Please log in instead.",
      });
    }
    if (
      !existingUser.has_dashboard_access &&
      existingUser.password_hash === null
    ) {
      throw new ApiError({
        statusCode: 409,
        message:
          "You are already added as a team member. Please contact your assigned manager.",
      });
    }
    throw new ApiError({ statusCode: 500, message: "Something went wrong" });
  }

  const hashedpassword = await argon2.hash(userData.password);

  const newUser = await createUser({
    ...userData,
    password: hashedpassword,
    photo_url: userData.photo_url ?? null,
  });
  return newUser;
};
