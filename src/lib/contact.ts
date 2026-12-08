import { z } from "zod";

export const interests = [
  "Hardware & Components", "Research & Development", "Automation Projects",
  "Student Collaboration", "Product Development", "Business Partnership", "General Enquiry",
] as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100),
  email: z.email("Enter a valid email address.").max(254),
  organization: z.string().trim().max(120),
  interest: z.enum(interests, { error: "Choose an area of interest." }),
  message: z.string().trim().min(10, "Enter at least 10 characters.").max(2500),
  website: z.literal(""),
});

export type Enquiry = z.infer<typeof enquirySchema>;
export type Interest = Enquiry["interest"];
