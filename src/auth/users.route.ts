import { Router } from "express";
import { signUpcontroller } from "./auth.controller.js";
import { validateSignupForm } from "../middlewares/user.form.middlewares.js";


const router = Router();

router.post("/register", validateSignupForm, signUpcontroller);

export default router;