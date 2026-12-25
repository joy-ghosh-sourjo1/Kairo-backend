import { z } from "zod";

export const userSchema = z.object({
  name: z
    .string({ error: "Name is required" })
    .trim()
    .min(5, "Name must be at least 5 characters long")
    .max(50, "Name cannot exceed 50 characters"),
  email: z
    .string({ error: "Email is required" })
    .trim()
    .email("Please enter a valid email address"),
  phone_number: z
    .string()
    .trim()
    .regex(
      /^(\+88)?01[3-9]\d{8}$/,
      "Please enter a valid phone number (e.g., 01712345678 or +8801712345678)",
    )
    .optional()
    .or(z.literal("")),
  dept: z.string().trim().optional().or(z.literal("")),
  password: z
    .string({ error: "Password is required" })
    .trim()
    .min(6, "Password must be at least 6 characters long"),
});


export const SignInUserSchema = z.object({
  email: z.string({ error: "Email is required" }).trim().email("Please enter a valid email address"),
  password: z.string({ error: "Password is required" }).trim().min(6, "Password must be at least 6 characters long")
});