import Router from "express"
import profilePhotoRouter from "./profileUpload.service.js";
import { requireAuth } from "../middlewares/require-auth.js";
import upload from "../middlewares/uploads.js";

const router = Router();

router.post("/profile-photo", requireAuth, upload.single("photos"), profilePhotoRouter)

export default router;