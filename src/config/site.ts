/**
 * AGENCY KI SAARI DETAILS YAHAN HAIN.
 * Naam final hone par sirf `name`, `mark` aur `handle` badlo; poori website update ho jayegi.
 */
export const site = {
  name: "Your Agency",
  mark: "YA", // 2 letters, logo ke andar
  handle: "@youragency",
  /** Hero aur footer ka bada wordmark. Chhota rakho (ek shabd). */
  word: "agency",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  tagline: "AI calling agents, automation, software and marketing",
  slogan: ["Your business,", "always answering."],
  description:
    "We build AI calling agents, AI automations, CRM and ERP software, websites, and run digital marketing with creatives that match.",
  email: "", // e.g. "hello@youragency.com". Khali ho toh email link nahi dikhega
  phone: "", // e.g. "+91 98765 43210"
  location: "India",
  socials: [
    // { label: "Instagram", href: "https://instagram.com/..." },
    // { label: "LinkedIn", href: "https://linkedin.com/company/..." },
    // { label: "YouTube", href: "https://youtube.com/@..." },
  ] as { label: string; href: string }[],
};
