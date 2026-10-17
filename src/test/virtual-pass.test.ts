import { describe, expect, it } from "vitest";
import { activationInput, passExpiry } from "../lib/virtual-pass";
describe("virtual card activation", () => {
  it("expires exactly 90 days after activation", () => {
    expect(passExpiry("2026-10-16T23:22:00.000Z")).toBe("2027-01-14T23:22:00.000Z");
  });
  it("requires a six-digit PIN", () => {
    expect(activationInput.safeParse({ number: "JE-12345678", pin: "12345" }).success).toBe(false);
    expect(activationInput.safeParse({ number: "JE-12345678", pin: "123456" }).success).toBe(true);
  });
  it("caps late winter activation at the end of 31 March 2027 in Jamaica", () => {
    expect(passExpiry("2027-03-20T17:00:00.000Z")).toBe("2027-04-01T04:59:59.999Z");
  });
});