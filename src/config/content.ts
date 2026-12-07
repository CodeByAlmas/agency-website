export type SceneKind =
  | "calling" | "agent" | "automation" | "crm" | "erp" | "web" | "marketing" | "creative";

export interface Service {
  id: SceneKind;
  title: string;
  line: string;
  points: string[];
  /** Apni demo video /public/videos/ mein rakho aur path yahan do, animation ki jagah video chalegi */
  video?: string;
}

export const services: Service[] = [
  { id: "calling", title: "AI Calling Agents", line: "Answers and places calls, books the appointment, and writes down what was said.", points: ["Inbound and outbound", "Hindi and English", "Call summaries"] },
  { id: "agent", title: "AI Agents", line: "Assistants that read your documents and finish tasks on website chat and WhatsApp.", points: ["Support", "Lead qualification", "Internal helpdesk"] },
  { id: "automation", title: "AI Automation", line: "The copy-paste work between your tools, running on its own.", points: ["Lead routing", "Follow-ups", "Reports"] },
  { id: "crm", title: "CRM Systems", line: "Every lead, call and follow-up in one pipeline your team will actually use.", points: ["Pipelines", "Reminders", "Roles and access"] },
  { id: "erp", title: "ERP Software", line: "Billing, stock, orders and accounts connected to each other.", points: ["Inventory", "Invoicing", "Dashboards"] },
  { id: "web", title: "Websites and Web Apps", line: "Fast, animated websites and custom web apps built on Next.js.", points: ["Landing pages", "E-commerce", "SaaS"] },
  { id: "marketing", title: "Digital Marketing", line: "Ads, SEO and social, measured by the enquiries they bring in.", points: ["Meta and Google Ads", "SEO", "Social media"] },
  { id: "creative", title: "Marketing Creatives", line: "Posters, reels, brand identity and ad videos in one consistent look.", points: ["Ad creatives", "AI video", "Branding"] },
];

export interface Project {
  title: string;
  /** Filter button isi se banta hai: "Website", "Online store", "AI agent"... */
  category: string;
  summary: string;
  highlights: string[];
  url: string;
  /** Screenshot (optional): /public/work/ mein rakho aur "/work/name.jpg" likho. Image ho toh live preview ki jagah wahi dikhegi. */
  image?: string;
  /** true = live website andar chalti hai (sirf unke liye jo iframe allow karte hain). Baaki ke liye screenshot dikhta hai, "Live" button se try kar sakte ho. */
  embed?: boolean;
}

/** APNA KAAM YAHAN ADD KARO: bas ek aur object jodo, list aur filters apne aap update honge. */
export const projects: Project[] = [
  { title: "Sidrah Industries", category: "Business website", url: "https://www.sidrahindustries.com", embed: true,
    summary: "Website for a woven fabric and yarn manufacturer in Unnao, serving Indian and export buyers.",
    highlights: ["Product catalogue", "Facility and export sections", "Quote requests on WhatsApp"] },
  { title: "SS International", category: "Export website", url: "https://www.ssileather.com",
    summary: "Website for a Kanpur manufacturer and exporter of leather belts and pet accessories.",
    highlights: ["Product lookbook", "Compliance and certificates", "Buyer FAQs"] },
  { title: "Hidewood", category: "Online store", url: "https://hidewood-ecommerce.vercel.app",
    summary: "Online store for a Kanpur leather goods brand.",
    highlights: ["Collections and categories", "Bag and order tracking", "Corporate gifting"] },
  { title: "SS Indo Solar", category: "Business website", url: "https://ssindosolar.vercel.app",
    summary: "Website for a solar installation company in Kanpur.",
    highlights: ["Service pages", "Solar impact estimator", "Free quote form"] },
  { title: "Almas Studio", category: "Portfolio website", url: "https://almas-studio.vercel.app",
    summary: "Animated portfolio website for a creative studio, built with Next.js, GSAP and Three.js.",
    highlights: ["3D and scroll animation", "Project showcase", "Contact form"] },
];

/** Sirf REAL client reviews daalo. Jab tak khali hai, yeh section website par nahi dikhta. */
export const testimonials: { name: string; role: string; quote: string }[] = [];

export const process = [
  { title: "Discovery call", text: "We learn how your business gets and serves customers." },
  { title: "Blueprint", text: "You get the scope, timeline and price in writing before we build." },
  { title: "Build and demo", text: "You see working versions along the way and ask for changes." },
  { title: "Launch and support", text: "We go live, train your team and keep it running." },
];

/** Apni policy ke hisaab se jawab check karke badlo. */
export const faqs = [
  { q: "How much does a project cost?", a: "It depends on what you need. Send us your stack and we reply with a written scope and price before any work starts." },
  { q: "How long does it take?", a: "The timeline is part of the written blueprint you get before we build." },
  { q: "Can you work with the tools we already use?", a: "Tell us which tools you use. We check what can be connected during the discovery call." },
  { q: "Can I order just one service?", a: "Yes. Pick one service or combine several into one project." },
  { q: "What happens after launch?", a: "We train your team and agree on the support you need." },
];

export const groups: { title: [string, string]; tags: string[]; text: string }[] = [
  { title: ["AI", "Agents"], tags: ["AI Calling Agents", "AI Agents", "AI Automation"], text: "Agents that answer calls and chats, plus automations that carry the work to the next step without anyone copying it across." },
  { title: ["Business", "Software"], tags: ["CRM Systems", "ERP Software"], text: "CRM and ERP built around how your team already works, so leads, orders, stock and bills stay in one place." },
  { title: ["Websites", "and Apps"], tags: ["Websites and Web Apps"], text: "Fast, animated websites and web apps. You see working versions along the way and ask for changes." },
  { title: ["Marketing", "and Creatives"], tags: ["Digital Marketing", "Marketing Creatives"], text: "Campaigns, social and search, with the posters, reels and brand identity to go with them." },
];

/** "Take it off your plate" section: har kaam, uski service aur kaise hoga. */
export const useCases = [
  { name: "Missed calls", service: "AI Calling Agents", steps: ["Call comes in", "Agent picks up and talks", "Details reach your team"] },
  { name: "Appointment booking", service: "AI Calling Agents", steps: ["Customer asks for a slot", "Agent offers free times", "Booking is saved"] },
  { name: "Lead follow-ups", service: "AI Automation", steps: ["New enquiry arrives", "Follow-up message goes out", "Reminder for your team"] },
  { name: "Billing and stock", service: "ERP Software", steps: ["Order is entered", "Invoice is created", "Stock updates itself"] },
  { name: "Customer support", service: "AI Agents", steps: ["Customer asks a question", "Agent reads your documents", "Hard cases go to a person"] },
  { name: "Social media", service: "Marketing Creatives", steps: ["Plan the month", "Design posts and reels", "Publish in one look"] },
  { name: "Ad campaigns", service: "Digital Marketing", steps: ["Set the goal and budget", "Launch the ads", "Track enquiries"] },
];

/** Sirf woh baatein rakho jo aap sach mein karte ho. */
export const reasons = ["One team for everything", "Written scope first", "Demos before launch", "Hindi and English", "Support after launch"];

/**
 * SHOWREEL: do tareeke. (1) System wali: file `public/videos/` mein daalo aur `src: "/videos/naam.mp4"` likho. (2) Vimeo wali: `vimeo: "123456789"` likho (src hata do).
 * Video loop mein muted chalti hai. `.jpg/.png/.webp` likhoge toh image dikhegi. File na ho toh sundar placeholder dikhta hai.
 * ratio: "16/9" (landscape), "9/16" (reels), "4/5" (poster/photo).
 */
export interface Reel {
  title: string; category: string; ratio: "16/9" | "9/16" | "4/5";
  /** Apne system ki file: "/videos/naam.mp4" ya image "/videos/naam.jpg" (public folder mein) */
  src?: string;
  /** Vimeo ke liye: sirf ID "123456789". Private/unlisted ho toh "123456789/abcdef1234" (ID/hash). src ya vimeo mein se ek likho. */
  vimeo?: string;
  poster?: string;
}
export const reels: Reel[] = [
  { title: "AI explainer video", category: "AI explainer videos", src: "/videos/ai-explainer-1.mp4", ratio: "16/9" },
  { title: "AI explainer video 2", category: "AI explainer videos", src: "/videos/ai-explainer-2.mp4", ratio: "16/9" },
  { title: "Product introduction", category: "Product introduction", src: "/videos/product-intro-1.mp4", ratio: "16/9" },
  { title: "Product introduction 2", category: "Product introduction", src: "/videos/product-intro-2.mp4", ratio: "16/9" },
  { title: "Course launch", category: "Course launch", src: "/videos/course-launch-1.mp4", ratio: "16/9" },
  { title: "Course launch 2", category: "Course launch", src: "/videos/course-launch-2.mp4", ratio: "16/9" },
  { title: "Brand commercial", category: "Brand commercials", src: "/videos/brand-commercial-1.mp4", ratio: "16/9" },
  { title: "Brand commercial 2", category: "Brand commercials", src: "/videos/brand-commercial-2.mp4", ratio: "16/9" },
  { title: "Apparel reel", category: "Apparel reels", src: "/videos/apparel-reel-1.mp4", ratio: "9/16" },
  { title: "Apparel reel 2", category: "Apparel reels", src: "/videos/apparel-reel-2.mp4", ratio: "9/16" },
  { title: "Food reel", category: "Food reels", src: "/videos/food-reel-1.mp4", ratio: "9/16" },
  { title: "Food reel 2", category: "Food reels", src: "/videos/food-reel-2.mp4", ratio: "9/16" },
  { title: "Model photoshoot", category: "Model photoshoot", src: "/videos/model-shoot-1.jpg", ratio: "4/5" },
  { title: "Model photoshoot 2", category: "Model photoshoot", src: "/videos/model-shoot-2.jpg", ratio: "4/5" },
  { title: "Marketing creative", category: "Marketing creatives", src: "/videos/creative-1.jpg", ratio: "4/5" },
  { title: "Marketing creative 2", category: "Marketing creatives", src: "/videos/creative-2.jpg", ratio: "4/5" },
  { title: "Visual effects", category: "Visual effects", src: "/videos/vfx-1.mp4", ratio: "16/9" },
  { title: "Visual effects 2", category: "Visual effects", src: "/videos/vfx-2.mp4", ratio: "16/9" },
];
