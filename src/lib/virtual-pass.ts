import { z } from "zod";

export const activationInput = z.object({
  number: z.string().trim().toUpperCase().regex(/^JE-[A-Z0-9-]{6,40}$/, "Enter your pass number starting with JE-."),
  pin: z.string().regex(/^\d{6}$/, "Enter your six-digit PIN."),
});
export const passExpiry = (activatedAt: string) => new Date(new Date(activatedAt).getTime() + 90 * 86400000).toISOString();
export type VirtualPassData = { pass_number: string; holder_name: string; activated_at: string; expires_at: string; status: string };