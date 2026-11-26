import { z } from "zod";

export const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(8).max(20),
});

export const signupSchema = loginSchema.extend({
  "confirm-password": z.string().min(8).max(20),
});

export type LoginType = z.infer<typeof loginSchema>;
export type SignupType = z.infer<typeof signupSchema>;
