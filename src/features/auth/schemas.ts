import { z } from "zod";

export const loginSchema = z.object({
  username: z.string().min(1, "Username cannot be empty"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .max(20, "Password cannot be longer than 20 characters"),
});

export const signupSchema = loginSchema
  .extend({
    "confirm-password": z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .max(20, "Password cannot be longer than 20 characters"),
  })
  .refine((data) => data["confirm-password"] === data.password, {
    error: "Passwords don't match",
    path: ["confirm-password"],
  });

export type LoginType = z.infer<typeof loginSchema>;
export type SignupType = z.infer<typeof signupSchema>;
