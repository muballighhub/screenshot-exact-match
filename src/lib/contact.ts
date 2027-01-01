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

/** mailto link with a URL-encoded subject, or null when no email is set. */
export function buildMailtoUrl(email: string, subject: string): string | null {
  const address = email.trim();
  if (!address) return null;
  const line = subject.trim();
  return line ? `mailto:${address}?subject=${encodeURIComponent(line)}` : `mailto:${address}`;
}

const { email, whatsappNumber, whatsappMessage, emailSubject } = siteConfig.contact;

export const whatsappUrl = buildWhatsAppUrl(whatsappNumber, whatsappMessage);
export const mailtoUrl = buildMailtoUrl(email, emailSubject);
export const contactEmail = email.trim();
export const contactWhatsApp = whatsappNumber.trim();
/** Where the main "start a conversation" button goes: WhatsApp first, then email. */
export const primaryContactUrl = whatsappUrl ?? mailtoUrl;
