import type { NextFunction, Request, Response } from "express";
import { Addmember, GetAllMembers } from "./teamMember.service.js";
import supabase from "../../config/supabase.js";
import { ApiError } from "../../utils/api-error.js";
import { ApiResponseBuilder } from "../../utils/api-response.js";

export async function addTeamMemberController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const managerId = req.session.userId;
    if (!managerId) {
      throw new ApiError({ statusCode: 401, message: "Unauthorized" });
    }

    const photoUrl = req.file
      ? await uploadTeamMemberPhoto(req.file, managerId)
      : req.body.photo_url;
    const teamMember = await Addmember(managerId, {
      ...req.body,
      photo_url: photoUrl,
    });
    const response = ApiResponseBuilder.success(
      teamMember,
      "Team member added successfully",
      201,
    );
    return res.status(response.statusCode).json(response.body);
  } catch (err) {
   return next(err);
  }
}

// export async function editTeamMemberController(
//   req: Request,
//   res: Response,
//   next: NextFunction,
// ) {
//   try {
//     const managerId = req.session.userId;
//     if (!managerId)
//       throw new ApiError({ statusCode: 401, message: "Unauthorized" });
//     const photoUrl = req.file
//       ? await uploadTeamMemberPhoto(req.file, req.params.memberId)
//       : undefined;
//     const teamMember = await Editmember(managerId, req.params.memberId, {
//       ...req.body,
//       ...(photoUrl ? { photo_url: photoUrl } : {}),
//     });
//     const response = ApiResponseBuilder.success(
//       teamMember,
//       "Team member updated successfully",
//       200,
//     );
//     return res.status(response.statusCode).json(response.body);
//   } catch (err) {
//     next(err);
//   }
// }

export async function getAllTeamMembersController(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const managerId = req.session.userId;
    if (!managerId) {
      throw new ApiError({ statusCode: 401, message: "Unauthorized" });
    }
    const members = await GetAllMembers(managerId);
    const response = ApiResponseBuilder.success(
      members,
      "Team members fetched successfully",
      200,
    );
    return res.status(response.statusCode).json(response.body);
  } catch (err) {
    return next(err);
  }
}

// async function uploadTeamMemberPhoto(
//   file: Express.Multer.File,
//   ownerId: string,
// ) {
//   const extensionByMimeType: Record<string, string> = {
//     "image/jpeg": "jpg",
//     "image/png": "png",
//     "image/webp": "webp",
//   };
//   const extension = extensionByMimeType[file.mimetype];
//   if (!extension)
//     throw new ApiError({
//       statusCode: 400,
//       message: "Only JPEG, PNG and WEBP images are allowed",
//     });
//   const { data, error } = await supabase.storage
//     .from("photos")
//     .upload(file, file.buffer, {
//       contentType: file.mimetype,
//     });
//   if (error)
//     throw new ApiError({
//       statusCode: 502,
//       message: "Photo storage upload failed",
//     });
//   return supabase.storage.from("photos").getPublicUrl(data.path).data.publicUrl;
// }

async function uploadTeamMemberPhoto(
  file: Express.Multer.File,
  ownerId: string,
) {
  const extensionByMimeType: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
  };
  const extension = extensionByMimeType[file.mimetype];
  if (!extension)
    throw new ApiError({
      statusCode: 400,
      message: "Only JPEG, PNG and WEBP images are allowed",
    });

  const path = `members/${ownerId}-${Date.now()}.${extension}`;

  const { data, error } = await supabase.storage
    .from("photos")
    .upload(path, file.buffer, { contentType: file.mimetype });
  if (error) {
    console.log("Supabase upload error:", error);
    throw new ApiError({
      statusCode: 502,
      message: "Photo storage upload failed",
    });
  }

  return supabase.storage.from("photos").getPublicUrl(data.path).data.publicUrl;
}
