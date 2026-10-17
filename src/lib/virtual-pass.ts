import { z } from "zod";

export const activationInput = z.object({
  number: z.string().trim().toUpperCase().regex(/^JE-[A-Z0-9-]{6,40}$/, "Enter your pass number starting with JE-."),
  pin: z.string().regex(/^\d{6}$/, "Enter your six-digit PIN."),
});
// Exclusive boundary: midnight after 31 March in Jamaica (UTC-5).
export const WINTER_PASS_END = "2027-04-01T05:00:00.000Z";
export const passExpiry = (activatedAt: string) => new Date(Math.min(new Date(activatedAt).getTime() + 90 * 86400000, new Date(WINTER_PASS_END).getTime() - 1)).toISOString();
export type VirtualPassData = { pass_number: string; holder_name: string; activated_at: string; expires_at: string; status: string };