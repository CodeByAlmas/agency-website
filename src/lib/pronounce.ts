/**
 * Bolne se pehle text ko saaf karta hai taaki awaaz sahi uchcharan kare.
 * hindiSay: Hinglish ke English words ko Devanagari mein badalta hai (hi-IN voice unhe sahi bolti hai).
 * Naya word galat bol raha ho toh yahan ek line add karo.
 */
const dev: Record<string, string> = {
  "ai": "ए आई", "crm": "सी आर एम", "erp": "ई आर पी", "seo": "एस ई ओ", "whatsapp": "व्हाट्सऐप", "website": "वेबसाइट", "websites": "वेबसाइट्स",
  "calling": "कॉलिंग", "calls": "कॉल्स", "call": "कॉल", "agent": "एजेंट", "agents": "एजेंट्स", "demo": "डेमो", "demos": "डेमो", "live": "लाइव",
  "price": "प्राइस", "services": "सर्विसेज़", "service": "सर्विस", "automation": "ऑटोमेशन", "marketing": "मार्केटिंग", "business": "बिज़नेस",
  "software": "सॉफ़्टवेयर", "billing": "बिलिंग", "stock": "स्टॉक", "orders": "ऑर्डर्स", "accounts": "अकाउंट्स", "team": "टीम", "handover": "हैंडओवर",
  "chat": "चैट", "with": "विद", "us": "अस", "documents": "डॉक्यूमेंट्स", "follow": "फॉलो", "up": "अप", "ups": "अप्स", "leads": "लीड्स", "lead": "लीड",
  "book": "बुक", "note": "नोट", "try": "ट्राई", "guide": "गाइड", "meta": "मेटा", "google": "गूगल", "ads": "एड्स", "social": "सोशल", "media": "मीडिया",
  "posters": "पोस्टर्स", "reels": "रील्स", "branding": "ब्रांडिंग", "online": "ऑनलाइन", "stores": "स्टोर्स", "web": "वेब", "apps": "ऐप्स", "app": "ऐप",
  "work": "वर्क", "section": "सेक्शन", "scope": "स्कोप", "written": "रिटन", "blueprint": "ब्लूप्रिंट", "timeline": "टाइमलाइन", "project": "प्रोजेक्ट",
  "support": "सपोर्ट", "english": "इंग्लिश", "hindi": "हिंदी", "hinglish": "हिंग्लिश", "marathi": "मराठी", "bengali": "बंगाली", "tamil": "तमिल", "spanish": "स्पैनिश",
  "samples": "सैंपल्स", "fast": "फ़ास्ट", "animated": "एनिमेटेड", "customers": "कस्टमर्स", "customer": "कस्टमर", "hello": "हैलो", "tools": "टूल्स", "report": "रिपोर्ट",
  "update": "अपडेट", "save": "सेव", "message": "मैसेज", "requirement": "रिक्वायरमेंट", "depend": "डिपेंड", "reply": "रिप्लाई", "steps": "स्टेप्स", "step": "स्टेप",
  "free": "फ़्री", "dabao": "दबाओ", "fill": "फ़िल", "ready": "रेडी", "ok": "ओके", "number": "नंबर", "email": "ईमेल", "meeting": "मीटिंग",
};
export function hindiSay(text: string) {
  return text.replace(/[A-Za-z][A-Za-z']*/g, (w) => dev[w.toLowerCase()] ?? w);
}
/** English voice: short forms ko letter-by-letter bulwana */
export function englishSay(text: string) {
  return text.replace(/\bAI\b/g, "A I").replace(/\bCRM\b/g, "C R M").replace(/\bERP\b/g, "E R P").replace(/\bSEO\b/g, "S E O").replace(/\bUI\b/g, "U I");
}
