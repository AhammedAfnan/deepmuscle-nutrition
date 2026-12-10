import {z} from "zod";

export const enquiryTypes = [
  "Product enquiry",
  "Wholesale enquiry",
  "Dealership",
  "Distribution",
  "Collaboration",
  "Other",
] as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(2).max(100),

  email: z.string().trim().email().max(254),

  phone: z
    .string()
    .trim()
    .regex(/^[+0-9\s()-]{7,20}$/, "Invalid phone number"),

  type: z.enum(enquiryTypes),

  message: z.string().trim().min(10).max(2000),

  website: z.string().max(200).optional(),
});

export type Enquiry = z.infer<typeof enquirySchema>;
