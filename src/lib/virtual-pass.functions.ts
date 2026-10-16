import { createServerFn } from "@tanstack/react-start";
import { activationInput, type VirtualPassData } from "./virtual-pass";

export const activatePass = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => activationInput.parse(input))
  .handler(async ({ data }): Promise<{ card?: VirtualPassData; error?: string }> => {
    const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${data.number}:${data.pin}`));
    const hash = Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    // The private RPC verifies the PIN and paid status atomically before exposing card data.
    const { data: result, error } = await supabaseAdmin.rpc("activate_virtual_pass", { p_number: data.number, p_hash: hash });
    if (error || !result || typeof result !== "object" || Array.isArray(result)) return { error: "Card service unavailable. Please try again shortly." };
    if (typeof result['error'] === "string") return { error: result['error'] };
    if (typeof result['pass_number'] !== "string" || typeof result['holder_name'] !== "string" || typeof result['activated_at'] !== "string" || typeof result['expires_at'] !== "string" || typeof result['status'] !== "string") return { error: "Unable to load your card." };
    return { card: { pass_number: result['pass_number'], holder_name: result['holder_name'], activated_at: result['activated_at'], expires_at: result['expires_at'], status: result['status'] } };
  });