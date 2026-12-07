import { services, process, projects } from "@/config/content";
import { site } from "@/config/site";
import type { VoiceLang } from "./voice";
import { hindiSay } from "./pronounce";

/**
 * "Ask our AI" ke ready jawab. Bina kisi API key ke chalte hain.
 * en = English, hi = Hinglish (Roman, screen par), dev = wahi Hinglish bolne ke liye.
 * Naya topic: ek entry aur add karo.
 */
interface Topic { keys: string[]; en: string; hi: string; dev: string }

const names = services.map((s) => s.title).join(", ");
const steps = process.map((s) => s.title).join(", ");
const works = projects.map((p) => p.title).join(", ");

const topics: Topic[] = [
  { keys: ["call", "calling", "phone", "voice agent", "कॉल", "फोन"],
    en: "Our AI calling agent answers and makes calls, books appointments and notes what was said. You can try it in the live demos below.",
    hi: "Hamara AI calling agent calls uthata aur karta hai, appointment book karta hai aur baat note karta hai. Neeche live demo mein try karo.",
    dev: "हमारा AI calling agent calls उठाता और करता है, appointment book करता है और बात note करता है। नीचे live demo में try करो।" },
  { keys: ["chatbot", "chat bot", "ai agent", "whatsapp", "assistant"],
    en: "Our AI agents read your business documents and answer customers on website chat or WhatsApp, and can hand over to a person.",
    hi: "Hamare AI agents aapke documents padhkar website chat ya WhatsApp par customers ko jawab dete hain, aur zarurat par team ko handover karte hain.",
    dev: "हमारे AI agents आपके documents पढ़कर website chat या WhatsApp पर customers को जवाब देते हैं, और ज़रूरत पर team को handover करते हैं।" },
  { keys: ["automation", "automate", "workflow", "ऑटोमेशन"],
    en: "AI automation moves work between your tools on its own, like saving a lead, sending a follow up and updating a report.",
    hi: "AI automation aapke tools ke beech ka kaam khud karta hai, jaise lead save karna, follow up bhejna aur report update karna.",
    dev: "AI automation आपके tools के बीच का काम खुद करता है, जैसे lead save करना, follow up भेजना और report update करना।" },
  { keys: ["crm", "erp", "billing", "stock", "inventory", "lead"],
    en: "We build CRM for leads and follow ups, and ERP for billing, stock, orders and accounts, shaped around how your team works.",
    hi: "Hum leads aur follow ups ke liye CRM, aur billing, stock, orders aur accounts ke liye ERP banate hain, aapki team ke kaam ke hisaab se.",
    dev: "हम leads और follow ups के लिए CRM, और billing, stock, orders और accounts के लिए ERP बनाते हैं, आपकी team के काम के हिसाब से।" },
  { keys: ["website", "web app", "ecommerce", "e-commerce", "landing", "वेबसाइट"],
    en: "We build fast, animated websites, online stores and web apps. See our work section for live websites.",
    hi: "Hum fast aur animated websites, online stores aur web apps banate hain. Live websites hamare work section mein dekho.",
    dev: "हम fast और animated websites, online stores और web apps बनाते हैं। Live websites हमारे work section में देखो।" },
  { keys: ["marketing", "ads", "seo", "social", "creative", "poster", "reel", "branding", "मार्केटिंग"],
    en: "We run Meta and Google ads, SEO and social media, and make the posters, reels and brand identity that go with them.",
    hi: "Hum Meta aur Google ads, SEO aur social media chalate hain, aur posters, reels aur branding bhi banate hain.",
    dev: "हम Meta और Google ads, SEO और social media चलाते हैं, और posters, reels और branding भी बनाते हैं।" },
  { keys: ["price", "cost", "charge", "budget", "kitna", "kitne", "paisa", "rate", "कीमत", "कितन", "प्राइस"],
    en: "The price depends on what you need. You get a written scope and price before any work starts. Press Chat with us to share your requirement.",
    hi: "Price aapki requirement par depend karta hai. Kaam shuru hone se pehle written scope aur price milta hai. Chat with us dabakar requirement bhejo.",
    dev: "Price आपकी requirement पर depend करता है। काम शुरू होने से पहले written scope और price मिलता है। Chat with us दबाकर requirement भेजो।" },
  { keys: ["how long", "timeline", "kitne din", "kab tak", "deadline", "days", "weeks"],
    en: "The timeline depends on the project. It is written in the blueprint you get before we build.",
    hi: "Time project par depend karta hai. Banane se pehle jo blueprint milta hai, usme timeline likhi hoti hai.",
    dev: "Time project पर depend करता है। बनाने से पहले जो blueprint मिलता है, उसमें timeline लिखी होती है।" },
  { keys: ["process", "how do you work", "how it works", "kaise kaam", "steps"],
    en: `We work in four steps: ${steps}.`, hi: `Hum chaar steps mein kaam karte hain: ${steps}.`, dev: `हम चार steps में काम करते हैं: ${steps}.` },
  { keys: ["work", "portfolio", "project", "client", "example", "kaam dikha", "काम"],
    en: `Some of our websites are ${works}. Scroll to the work section to open them.`, hi: `Hamari kuch websites hain ${works}. Work section mein jaakar khol sakte ho.`, dev: `हमारी कुछ websites हैं ${works}। Work section में जाकर खोल सकते हो।` },
  { keys: ["language", "hindi", "english", "bhasha", "भाषा"],
    en: "I speak English and Hinglish. The calling demo below also shows Hindi, Marathi, Bengali, Tamil and Spanish samples.",
    hi: "English aur Hinglish dono mein baat ho sakti hai. Neeche calling demo mein Hindi, Marathi, Bengali, Tamil aur Spanish ke samples bhi hain.",
    dev: "English और Hinglish दोनों में बात हो सकती है। नीचे calling demo में Hindi, Marathi, Bengali, Tamil और Spanish के samples भी हैं।" },
  { keys: ["contact", "email", "number", "meeting", "demo", "book", "baat", "sampark"],
    en: "Press Chat with us at the top, fill the three short steps, and the team will reply to you.",
    hi: "Upar Chat with us dabao, teen chhote steps bharo, aur team aapko reply karegi.",
    dev: "ऊपर Chat with us दबाओ, तीन छोटे steps भरो, और team आपको reply करेगी।" },
  { keys: ["service", "what do you do", "what can you", "kya karte", "kya kya", "offer", "सर्विस"],
    en: `We offer ${names}.`, hi: `Hum yeh services dete hain: ${names}.`, dev: `हम ये services देते हैं: ${names}.` },
  { keys: ["who are you", "your name", "kaun ho", "kon ho", "naam", "about", "कौन"],
    en: `I am the AI guide of ${site.name}. We build AI agents, business software, websites and marketing.`,
    hi: `Main ${site.name} ka AI guide hoon. Hum AI agents, business software, websites aur marketing banate hain.`,
    dev: `मैं ${site.name} का AI guide हूँ। हम AI agents, business software, websites और marketing बनाते हैं।` },
  { keys: ["hello", "hi", "hey", "namaste", "नमस्ते"],
    en: "Hello! Ask me about our services, price, process or work.", hi: "Namaste! Services, price, process ya hamare kaam ke baare mein kuch bhi poochho.", dev: "नमस्ते! Services, price, process या हमारे काम के बारे में कुछ भी पूछो।" },
  { keys: ["thank", "bye", "dhanyavad", "shukriya"],
    en: "You are welcome. Have a great day!", hi: "Aapka swagat hai. Aapka din accha rahe!", dev: "आपका स्वागत है। आपका दिन अच्छा रहे!" },
];

const fallback: Topic = { keys: [],
  en: "I do not have a ready answer for that. Ask about services, price, timeline or work, or press Chat with us.",
  hi: "Iska ready jawab mere paas nahi hai. Services, price, timeline ya kaam ke baare mein poochho, ya Chat with us dabao.",
  dev: "इसका ready जवाब मेरे पास नहीं है। Services, price, timeline या काम के बारे में पूछो, या Chat with us दबाओ।" };

export function answer(question: string, lang: VoiceLang): { show: string; say: string } {
  const q = ` ${question.toLowerCase().replace(/[?!.,]/g, " ")} `;
  // Chhote words (hi, ads) poore word ki tarah hi match hon
  const hit = (k: string) => (k.length <= 4 && /^[a-z]+$/.test(k) ? q.includes(` ${k} `) || q.includes(` ${k}s `) : q.includes(k));
  const t = topics.find((x) => x.keys.some(hit)) ?? fallback;
  return lang === "en" ? { show: t.en, say: t.en } : { show: t.hi, say: hindiSay(t.dev) };
}
