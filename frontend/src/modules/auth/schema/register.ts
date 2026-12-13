import { z } from "zod";

export const registerSchema = z.object({
  firstName: z.string().min(2),
  lastNmae: z.string().min(2),
  email: z.email(),
  password: z.string().min(6),
  companyName: z.string().min(2),
  slug: z.string().min(2),
});
