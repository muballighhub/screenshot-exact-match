import { describe, expect, it } from "vitest";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact";

describe("buildWhatsAppUrl", () => {
  it("strips formatting from the number and URL-encodes the prefilled message", () => {
    expect(buildWhatsAppUrl("+234 800-000 0000", "Hello NeuralEdge, I'd like to talk & plan?")).toBe(
      "https://wa.me/2348000000000?text=Hello%20NeuralEdge%2C%20I'd%20like%20to%20talk%20%26%20plan%3F",
    );
  });

  it("returns null when no number is configured", () => {
    expect(buildWhatsAppUrl("", "Hello")).toBeNull();
  });
});

describe("buildMailtoUrl", () => {
  it("URL-encodes the subject", () => {
    expect(buildMailtoUrl(" hello@example.com ", "Project enquiry")).toBe(
      "mailto:hello@example.com?subject=Project%20enquiry",
    );
  });

  it("returns null when no email is configured", () => {
    expect(buildMailtoUrl("  ", "Project enquiry")).toBeNull();
  });
});
