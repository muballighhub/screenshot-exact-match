/**
 * Central site configuration.
 *
 * Every business detail that may change (contact details, navigation, brand
 * lines) lives here. Components read from this file, so updating a value here
 * updates it everywhere on the site.
 */

interface ContactConfig {
  /** Business email address, e.g. "hello@example.com". Leave "" until confirmed. */
  email: string;
  /**
   * WhatsApp number in international format, e.g. "+234 800 000 0000".
   * Spaces, dashes and the leading "+" are fine. Leave "" until confirmed.
   */
  whatsappNumber: string;
  /** Message prefilled in WhatsApp when a visitor taps a WhatsApp button. */
  whatsappMessage: string;
  /** Subject line prefilled when a visitor taps an email button. */
  emailSubject: string;
}

const contact: ContactConfig = {
  email: "nueraledge@gmail.com",
  whatsappNumber: "+234 705 207 1277",
  whatsappMessage: "Hello NeuralEdge, I'd like to talk about how AI could help my business.",
  emailSubject: "Project enquiry for NeuralEdge",
};

export const siteConfig = {
  name: "NeuralEdge",
  wordmark: "NEURALEDGE",
  tagline: "Smarter Business. Better Possibilities.",
  brandStatement: "Understand. Build. Evolve.",
  title: "NeuralEdge | AI Consulting, Custom Agents & Business Automation",
  description:
    "NeuralEdge helps businesses simplify operations through AI consulting, custom AI agents and intelligent business automation.",
  copyright: "© 2027 NeuralEdge. All rights reserved.",
  contact,
  /** Main navigation. `id` is the id of the section the link scrolls to. */
  nav: [
    { label: "Home", id: "home" },
    { label: "Services", id: "services" },
    { label: "How We Work", id: "how-we-work" },
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
  ],
  footerNav: [
    { label: "Home", id: "home" },
    { label: "Services", id: "services" },
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
  ],
  footerServices: ["AI Consulting", "Custom AI Agents", "Business Automation"],
} as const;

export type SectionId = (typeof siteConfig.nav)[number]["id"];
