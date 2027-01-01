import { describe, expect, it } from "vitest";
import {
  buildEnquiryMessage,
  buildMailtoUrl,
  buildWhatsAppUrl,
  enquirySchema,
} from "@/lib/contact";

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

describe("contact form enquiry", () => {
  it("requires a name and a message, and allows the business name to be empty", () => {
    expect(enquirySchema.safeParse({ name: " ", business: "", message: "Hi" }).success).toBe(false);
    expect(enquirySchema.safeParse({ name: "Ada", business: "", message: "  " }).success).toBe(false);
    expect(enquirySchema.safeParse({ name: "Ada", business: "", message: "Hi" }).success).toBe(true);
  });

  it("rejects a message over 1000 characters", () => {
    expect(
      enquirySchema.safeParse({ name: "Ada", business: "", message: "a".repeat(1001) }).success,
    ).toBe(false);
  });

  it("puts the visitor's name, business and message into the text that is sent", () => {
    expect(
      buildEnquiryMessage({ name: "Ada", business: "Lekki Homes", message: "We miss enquiries." }),
    ).toBe("Hello NeuralEdge, I'm Ada from Lekki Homes.\n\nWe miss enquiries.");
    expect(buildEnquiryMessage({ name: "Ada", business: "", message: "Hi" })).toBe(
      "Hello NeuralEdge, I'm Ada.\n\nHi",
    );
  });

  it("adds the message as a URL-encoded email body", () => {
    expect(buildMailtoUrl("hello@example.com", "Enquiry", "Hi there & thanks")).toBe(
      "mailto:hello@example.com?subject=Enquiry&body=Hi%20there%20%26%20thanks",
    );
  });
});
