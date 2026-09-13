import { z } from "zod";

export const authSchema = z.object({
  username: z
    .string()
    .min(3, "Username minimal 3 karakter")
    .max(20, "Username maksimal 20 karakter"),

  password: z.string().min(6, "Password minimal 8 karakter"),
});
