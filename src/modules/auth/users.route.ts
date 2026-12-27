import { Router } from "express";
import {
  changePasswordController,
  getMeController,
  logoutController,
  signInController,
  signUpcontroller,
  updateProfileController,
} from "./auth.controller.js";
import {
  ValidatedRegisterForm,
  validateChangePasswordForm,
  validateSignupForm,
  validateUpdateProfileForm,
} from "../../middlewares/user.form.middlewares.js";
import { requireAuth } from "../../middlewares/require-auth.js";

const router = Router();

router.post("/register", ValidatedRegisterForm, signUpcontroller);
router.post("/login", validateSignupForm, signInController);
router.get("/get-me", getMeController);
router.post("/logout", logoutController);
router.patch("/update-profile", requireAuth, validateUpdateProfileForm, updateProfileController);
router.patch("/change-password", requireAuth, validateChangePasswordForm, changePasswordController);

export default router;
