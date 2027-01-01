import { z } from "zod";
import { siteConfig } from "@/config/siteConfig";

/** wa.me link with a URL-encoded prefilled message, or null when no number is set. */
export function buildWhatsAppUrl(number: string, message: string): string | null {
  const digits = number.replace(/\D/g, "");
  if (!digits) return null;
  const text = message.trim();
  return text
    ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
    : `https://wa.me/${digits}`;
}

/** mailto link with a URL-encoded subject and optional body, or null when no email is set. */
export function buildMailtoUrl(email: string, subject: string, body = ""): string | null {
  const address = email.trim();
  if (!address) return null;
  const params = [
    ["subject", subject.trim()],
    ["body", body.trim()],
  ]
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}=${encodeURIComponent(value ?? "")}`);
  return params.length ? `mailto:${address}?${params.join("&")}` : `mailto:${address}`;
}

/** What a visitor fills in on the contact form. Limits keep the links a sane length. */
export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please tell us your name.")
    .max(100, "Name must be under 100 characters."),
  business: z.string().trim().max(100, "Business name must be under 100 characters."),
  message: z
    .string()
    .trim()
    .min(1, "Please tell us a little about what you need.")
    .max(1000, "Message must be under 1000 characters."),
});

export type Enquiry = z.infer<typeof enquirySchema>;

/** The text sent to WhatsApp or email from a completed contact form. */
export function buildEnquiryMessage({ name, business, message }: Enquiry): string {
  const who = business ? `${name} from ${business}` : name;
  return `Hello ${siteConfig.name}, I'm ${who}.\n\n${message}`;
}

/** WhatsApp link carrying the visitor's enquiry, or null when no number is set. */
export function enquiryWhatsAppUrl(enquiry: Enquiry): string | null {
  return buildWhatsAppUrl(whatsappNumber, buildEnquiryMessage(enquiry));
}

/** Email link carrying the visitor's enquiry, or null when no email is set. */
export function enquiryMailtoUrl(enquiry: Enquiry): string | null {
  return buildMailtoUrl(email, emailSubject, buildEnquiryMessage(enquiry));
}

const { email, whatsappNumber, whatsappMessage, emailSubject } = siteConfig.contact;

export const whatsappUrl = buildWhatsAppUrl(whatsappNumber, whatsappMessage);
export const mailtoUrl = buildMailtoUrl(email, emailSubject);
export const contactEmail = email.trim();
export const contactWhatsApp = whatsappNumber.trim();
/** Where the main "start a conversation" button goes: WhatsApp first, then email. */
export const primaryContactUrl = whatsappUrl ?? mailtoUrl;
