import multer from "multer"
import { ApiError } from "../utils/api-error.js";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10 MB MAX
  },
  fileFilter: (_req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new ApiError({ statusCode: 400, message: "Only JPEG, PNG and WEBP images are allowed" }));
    }
  },
});

export default upload
