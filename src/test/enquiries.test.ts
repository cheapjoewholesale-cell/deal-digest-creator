import { describe, expect, it } from "vitest";
import { enquirySchema } from "../lib/enquiries";

const valid = { name: "Sample Guest", email: "guest@example.com", phone: "", kind: "Custom tour", interest: "Waterfalls", arrival: "2027-01-10", departure: "2027-01-17", guests: 2, region: "Negril", message: "Please help arrange a nature tour.", consent: true, website: "" };
describe("booking enquiry validation", () => {
  it("accepts a booking enquiry with dates and normalizes email", () => {
    const result = enquirySchema.parse({ ...valid, email: " GUEST@EXAMPLE.COM " });
    expect(result.email).toBe("guest@example.com");
    expect(result.guests).toBe(2);
  });
  it("requires consent", () => { expect(enquirySchema.safeParse({ ...valid, consent: false }).success).toBe(false); });
  it("rejects departure before arrival", () => { expect(enquirySchema.safeParse({ ...valid, departure: "2027-01-09" }).success).toBe(false); });
  it("rejects impossible dates", () => { expect(enquirySchema.safeParse({ ...valid, arrival: "2027-02-30" }).success).toBe(false); });
  it("limits groups to between 1 and 100 guests", () => {
    expect(enquirySchema.safeParse({ ...valid, guests: 0 }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, guests: 101 }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, guests: 100 }).success).toBe(true);
  });
  it("limits the message length", () => { expect(enquirySchema.safeParse({ ...valid, message: "x".repeat(3001) }).success).toBe(false); });
  it("rejects invalid contact email", () => { expect(enquirySchema.safeParse({ ...valid, email: "not-email" }).success).toBe(false); });
  it("accepts an enquiry before travel dates are known", () => { expect(enquirySchema.safeParse({ ...valid, arrival: "", departure: "" }).success).toBe(true); });
});