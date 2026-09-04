import { z } from "zod";

export const authSchema = z.object({
  username: z
    .string()
    .min(15, "Username minimal 3 karakter")
    .max(50, "Username maksimal 50 karakter"),

  password: z.string().min(15, "Password minimal 8 karakter"),
});
