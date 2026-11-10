import { z } from "zod";

export const enquiryTypes = ["Trip planning", "Custom tour", "Places to stay", "Dining & reservations", "Membership question", "Partner with us", "Education initiative", "Other question"] as const;
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(254).transform(value => value.toLowerCase()),
  phone: z.string().trim().max(30).refine(value => !value || /^[+\d\s().-]{7,30}$/.test(value), "Please enter a valid phone number."),
  kind: z.enum(enquiryTypes),
  interest: z.string().trim().max(100),
  arrival: z.string().max(10),
  departure: z.string().max(10),
  guests: z.number().int().min(1).max(100),
  region: z.string().trim().max(100),
  message: z.string().trim().min(10, "Please add at least 10 characters about your request.").max(3000),
  consent: z.literal(true, { errorMap: () => ({ message: "Please agree to being contacted about your enquiry." }) }),
  website: z.string().max(200).default(""),
}).superRefine((data, ctx) => {
  for (const field of ["arrival", "departure"] as const) {
    const value = data[field];
    if (value && (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(Date.parse(value)) || new Date(value).toISOString().slice(0, 10) !== value)) {
      ctx.addIssue({ code: "custom", path: [field], message: "Please enter a valid date." });
    }
  }
  if (data.arrival && data.departure && data.departure < data.arrival) {
    ctx.addIssue({ code: "custom", path: ["departure"], message: "Departure must be on or after arrival." });
  }
});
export type EnquiryInput = z.input<typeof enquirySchema>;