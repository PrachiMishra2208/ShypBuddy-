import { z } from "zod";

/* ---------------- SIGNUP ---------------- */

export const signupSchema = z.object({

    email: z
        .string()
        .email("Invalid email address"),
    password: z
        .string()
        .min(4, "Password must be at least 6 characters"),
});

/* ---------------- LOGIN ---------------- */

export const loginSchema = z.object({
    email: z
        .string()
        .email("Invalid email address"),
    password: z
        .string()
        .min(1, "Password is required"),
});
