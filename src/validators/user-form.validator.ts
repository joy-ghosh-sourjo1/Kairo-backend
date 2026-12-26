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
    .regex(/^01[3-9]\d{8}$/, "Please enter a valid 11-digit phone number")
    .optional()
    .or(z.literal("")),
  dept: z.string().trim().optional().or(z.literal("")),
  password: z
    .string({ error: "Password is required" })
    .trim()
    .min(6, "Password must be at least 6 characters long"),
});

export const SignInUserSchema = z.object({
  email: z
    .string({ error: "Email is required" })
    .trim()
    .email("Please enter a valid email address"),
  password: z
    .string({ error: "Password is required" })
    .trim()
    .min(6, "Password must be at least 6 characters long"),
});

export const TeamMemberSchema = z.object({
  name: z
    .string()
    .trim()
    .min(5, "Name must be at least 5 characters long")
    .max(50, "Name cannot exceed 50 characters")
    .optional(),
  email: z
    .string()
    .trim()
    .pipe(z.email("Please enter a valid email address"))
    .optional(),
  phone_number: z
    .string()
    .trim()
    .regex(/^01[3-9]\d{8}$/, "Please enter a valid 11-digit phone number")
    .or(z.literal(""))
    .optional(),
  dept: z.string().trim().optional(),
  designation: z.string().trim().optional(),
  // form-data তে boolean আসে "true"/"false" string হিসেবে
  is_active: z.union([z.boolean(), z.stringbool()]).optional(),
  photo_url: z.url().optional(),
});

