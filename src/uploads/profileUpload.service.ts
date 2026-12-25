import { type Request, type Response } from "express";
import supabase from "../config/supabase.js";
import { ApiError } from "../utils/api-error.js";
import { updateUserPhoto } from "./profileUpload.repository.js";
import { ApiResponseBuilder } from "../utils/api-response.js";

async function profilePhotoRouter(req: Request, res: Response) {
  const { userId } = req.session;
  if (!req.file) {
    throw new ApiError({ statusCode: 400, message: "No File Uploaded" });
  }

  const extensionByMimeType: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
  };
  const extension = extensionByMimeType[req.file.mimetype];
  if (!extension) {
    throw new ApiError({
      statusCode: 400,
      message: "Only JPEG, PNG and WEBP images are allowed",
    });
  }

  const fileName = `${userId}-${Date.now()}.${extension}`;
  const { data, error } = await supabase.storage
    .from("photos")
    .upload(fileName, req.file.buffer, {
      contentType: req.file.mimetype,
    });
  if (error) {
    throw new ApiError({
      statusCode: 502,
      message: "Photo storage upload failed",
    });
  }
  const { data: publicUrlData } = supabase.storage
    .from("photos")
    .getPublicUrl(data.path);
  const photoUrl = publicUrlData.publicUrl;
  let results;
  try {
    results = await updateUserPhoto(String(userId), photoUrl);
  } catch (err) {
    await supabase.storage.from("photos").remove([data.path]);
    throw err;
  }
  if (results === null) {
    await supabase.storage.from("photos").remove([data.path]);
    throw new ApiError({ statusCode: 404, message: "User not found" });
  }
  const response = ApiResponseBuilder.success(
    results,
    "Photo Uploaded successfully",
    200,
  );
  return res.status(response.statusCode).json(response.body);
}

export default profilePhotoRouter;
