import { Router } from "express";
import { getMeController, logoutController, signInController, signUpcontroller } from "./auth.controller.js";
import { ValidatedRegisterForm, validateSignupForm } from "../../middlewares/user.form.middlewares.js";


const router = Router();

router.post("/register", ValidatedRegisterForm, signUpcontroller);
router.post("/login", validateSignupForm, signInController);
router.get("/get-me", getMeController);
router.post("/logout", logoutController);

export default router;
