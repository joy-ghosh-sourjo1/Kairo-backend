import { Router } from "express";
import { loginUser, signUpcontroller } from "./auth.controller.js";
import { validateLoginForm, validateSignupForm } from "../middlewares/user.form.middlewares.js";


const router = Router();

router.post("/register", validateSignupForm, signUpcontroller);
router.post("/login", validateLoginForm, loginUser);

export default router;