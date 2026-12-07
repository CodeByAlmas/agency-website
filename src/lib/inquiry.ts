import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(100),
  email: z.string().trim().max(200).pipe(z.email("Enter a valid email")),
  phone: z.string().trim().max(30).optional(),
  service: z.string().trim().max(300).optional(),
  budget: z.string().trim().max(40).optional(),
  timeline: z.string().trim().max(40).optional(),
  message: z.string().trim().min(10, "Write at least 10 characters").max(3000),
  website: z.string().max(200).optional(), // honeypot: bots isse bharte hain
});
