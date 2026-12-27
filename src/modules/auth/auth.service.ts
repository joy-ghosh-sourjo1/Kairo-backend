import argon2 from "argon2";
import { createUser, findUserByEmail, findUserById, updateUserPassword, updateUserProfile } from "./auth.repository.js";
import type { UserRepoTp } from "../../types/auth.types.js";
import { ApiError } from "../../utils/api-error.js";

export interface UpdateProfilePayload {
  name: string;
  phone_number?: string;
  dept?: string;
  designation?: string;
}

export async function createUserService(userData: UserRepoTp) {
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
}

export async function loginUserService(email: string, password: string) {
  const user = await findUserByEmail(email);
  if (user === null) {
    throw new ApiError({
      statusCode: 401,
      message: "Invalid Email or password",
    });
  }
  if (!user.has_dashboard_access) {
    throw new ApiError({
      statusCode: 401,
      message: "Invalid Email or password",
    });
  }
  if (user.password_hash === null) {
    throw new ApiError({
      statusCode: 401,
      message: "Invalid Email or password",
    });
  }
  if (!user.is_active) {
    throw new ApiError({
      statusCode: 403,
      message: "Your account has been deactivated. Please contact support.",
    });
  }

  const passwordMatch = await argon2.verify(user.password_hash, password);
  if (!passwordMatch) {
    throw new ApiError({
      statusCode: 401,
      message: "Invalid Email or password",
    });
  }
  return user;
}

export async function getMeService (userId: string){
  const user = await findUserById(userId);
  if (!user) {
    throw new ApiError({
      statusCode: 404,
      message: "User not found",
    });
  }
  return user;
}

export async function updateProfileService(
  userId: string,
  payload: UpdateProfilePayload,
) {
  const user = await findUserById(userId);
  if (!user) {
    throw new ApiError({ statusCode: 404, message: "User not found" });
  }

  const updated = await updateUserProfile(userId, {
    name: payload.name ?? user.name,
    phone_number: payload.phone_number ?? user.phone_number ?? "",
    dept: payload.dept ?? user.dept ?? "",
    designation: payload.designation ?? "",
  });

  if (!updated) {
    throw new ApiError({ statusCode: 500, message: "Profile update failed" });
  }
  return updated;
}

export async function changePasswordService(
  userId: string,
  currentPassword: string,
  newPassword: string,
) {
  const user = await findUserById(userId);
  if (!user) {
    throw new ApiError({ statusCode: 404, message: "User not found" });
  }
  if (!user.password_hash) {
    throw new ApiError({
      statusCode: 400,
      message: "No password set for this account",
    });
  }

  const isMatch = await argon2.verify(user.password_hash, currentPassword);
  if (!isMatch) {
    throw new ApiError({ statusCode: 400, message: "Current password is incorrect" });
  }

  const newHash = await argon2.hash(newPassword);
  const updated = await updateUserPassword(userId, newHash);
  if (!updated) {
    throw new ApiError({ statusCode: 500, message: "Password change failed" });
  }
  return true;
}