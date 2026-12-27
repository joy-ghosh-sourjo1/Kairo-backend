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
    .regex(
      /^(\+88)?01[3-9]\d{8}$/,
      "Please enter a valid phone number (e.g., 01712345678 or +8801712345678)",
    )
    .optional()
    .or(z.literal("")),
  dept: z.string().trim().optional(),
  designation: z.string().trim().optional(),
  // form-data তে boolean আসে "true"/"false" string হিসেবে
  is_active: z.union([z.boolean(), z.stringbool()]).optional(),
  photo_url: z.url().optional(),
});

export const UpdateProfileSchema = z.object({
  name: z
    .string({ error: "Name is required" })
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name cannot exceed 100 characters"),
  phone_number: z
    .string()
    .trim()
    .regex(
      /^(\+88)?01[3-9]\d{8}$/,
      "Please enter a valid phone number (e.g., 01712345678 or +8801712345678)",
    )
    .or(z.literal(""))
    .optional(),
  dept: z.string().trim().max(100).optional().or(z.literal("")),
  designation: z.string().trim().max(100).optional().or(z.literal("")),
});

export const ChangePasswordSchema = z
  .object({
    current_password: z
      .string({ error: "Current password is required" })
      .min(1, "Current password is required"),
    new_password: z
      .string({ error: "New password is required" })
      .min(6, "New password must be at least 6 characters"),
    confirm_password: z.string({ error: "Please confirm your new password" }),
  })
  .refine((d) => d.new_password === d.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"],
  });

export const CreateTaskSchema = z.object({
  title: z
    .string({ error: "Title is required" })
    .trim()
    .min(1, "Title is required")
    .max(255, "Title cannot exceed 255 characters"),
  description: z.string().trim().optional(),
  priority: z.enum(["high", "medium", "low"]).optional().default("medium"),
  dueDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Due date must be in YYYY-MM-DD format")
    .optional()
    .or(z.literal("")),
  assigneeIds: z
    .array(z.string().uuid("Each assignee ID must be a valid UUID"))
    .min(1, "Select at least one assignee"),
});
