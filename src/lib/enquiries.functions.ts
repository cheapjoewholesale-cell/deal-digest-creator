import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { enquirySchema } from "./enquiries";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => enquirySchema.parse(input))
  .handler(async ({ data }): Promise<{ id?: string; error?: string }> => {
    if (data.website) return { error: "Unable to submit this enquiry." };
    const request = getRequest();
    const ip = request.headers.get("cf-connecting-ip") || "local-preview";
    const hashBytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`booking:${ip}`));
    const hash = Array.from(new Uint8Array(hashBytes), byte => byte.toString(16).padStart(2, "0")).join("");
    // Public visitors may submit validated requests, never read private enquiries.
    // The service-only RPC enforces atomic per-email and per-IP limits.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: result, error } = await supabaseAdmin.rpc("submit_booking_enquiry", { p_data: data, p_ip_hash: hash });
    if (error || !result || typeof result !== "object" || Array.isArray(result)) {
      return { error: "Your enquiry could not be saved. Please try again shortly." };
    }
    if (typeof result['error'] === "string") return { error: result['error'] };
    if (typeof result['id'] !== "string") return { error: "Your enquiry could not be saved. Please try again." };
    return { id: result['id'] };
  });