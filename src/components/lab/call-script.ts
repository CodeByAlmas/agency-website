/** Calling demo ki saari boli. Nayi language jodni ho toh ek aur entry add karo. */
export type Intent = "book" | "price" | "hours" | "human" | "bye" | "time1" | "time2" | "unknown";

export interface Lang {
  id: string; label: string; voice: string;
  greet: string; price: string; hours: string; human: string; bye: string; unknown: string;
  askTime: string; booked: (t: string) => string;
  times: [string, string];
  say: { book: string; price: string; hours: string; human: string; bye: string };
  words: Record<"book" | "price" | "hours" | "human" | "bye", string[]>;
}

export const langs: Lang[] = [
  {
    id: "hinglish", label: "Hinglish", voice: "hi-IN",
    greet: "नमस्ते! मैं आपकी AI assistant बोल रही हूँ। आपकी कैसे help कर सकती हूँ?",
    price: "Price आपकी requirement पर depend करता है। एक short demo में हम exact quote बता देंगे। क्या मैं demo book कर दूँ?",
    hours: "मैं AI हूँ, इसलिए दिन रात कभी भी call उठा सकती हूँ।",
    human: "ज़रूर, मैं आपकी call हमारी team के member को transfer करने के लिए note कर रही हूँ।",
    bye: "Thank you! आपका दिन अच्छा रहे।",
    unknown: "Sorry, मैं समझ नहीं पाई। आप demo, price या timing के बारे में पूछ सकते हैं।",
    askTime: "Great! कल 11 बजे या शाम 4 बजे, कौन सा time ठीक रहेगा?",
    booked: (t) => `Done! आपका demo कल ${t} के लिए book हो गया है। Confirmation message भेज दिया जाएगा।`,
    times: ["11 बजे", "शाम 4 बजे"],
    say: { book: "Mujhe demo book karna hai", price: "Price kitna hai?", hours: "Aap kab available ho?", human: "Kisi insaan se baat karao", bye: "Thank you, bye" },
    words: { book: ["demo", "book", "appointment", "डेमो", "बुक"], price: ["price", "cost", "kitna", "charge", "प्राइस", "कितन", "रेट"], hours: ["time", "kab", "available", "timing", "कब", "टाइम"], human: ["human", "insaan", "team", "person", "इंसान"], bye: ["bye", "thank", "dhanyavad", "बाय", "थैंक", "धन्यवाद"] },
  },
  {
    id: "en", label: "English", voice: "en-IN",
    greet: "Hello! I am your AI assistant. How can I help you today?",
    price: "The price depends on what you need. We give an exact quote after a short demo. Shall I book one?",
    hours: "I am an AI, so I can answer calls at any hour, day or night.",
    human: "Of course. I am noting a transfer to a member of our team.",
    bye: "Thank you for calling. Have a great day!",
    unknown: "Sorry, I did not get that. You can ask about a demo, the price or timings.",
    askTime: "Great. Tomorrow at 11 AM or at 4 PM, which suits you?",
    booked: (t) => `Done. Your demo is booked for tomorrow at ${t}. A confirmation message will follow.`,
    times: ["11 AM", "4 PM"],
    say: { book: "I want to book a demo", price: "What does it cost?", hours: "When are you available?", human: "Can I talk to a person?", bye: "Thanks, bye" },
    words: { book: ["demo", "book", "appointment", "schedule"], price: ["price", "cost", "much", "charge"], hours: ["when", "time", "hour", "available"], human: ["human", "person", "someone", "team"], bye: ["bye", "thank"] },
  },
  {
    id: "hi", label: "हिन्दी", voice: "hi-IN",
    greet: "नमस्ते! मैं आपकी एआई सहायक हूँ। मैं आपकी क्या मदद कर सकती हूँ?",
    price: "कीमत आपकी ज़रूरत पर निर्भर करती है। एक छोटे डेमो के बाद हम सही कीमत बताते हैं। क्या मैं डेमो बुक कर दूँ?",
    hours: "मैं एआई हूँ, इसलिए दिन हो या रात, कभी भी कॉल ले सकती हूँ।",
    human: "ज़रूर, मैं आपकी कॉल हमारी टीम को सौंपने के लिए दर्ज कर रही हूँ।",
    bye: "कॉल करने के लिए धन्यवाद। आपका दिन शुभ हो।",
    unknown: "माफ़ कीजिए, मैं समझ नहीं पाई। आप डेमो, कीमत या समय के बारे में पूछ सकते हैं।",
    askTime: "बहुत बढ़िया। कल सुबह 11 बजे या शाम 4 बजे, कौन सा समय ठीक रहेगा?",
    booked: (t) => `हो गया। आपका डेमो कल ${t} के लिए बुक है। पुष्टि का संदेश भेज दिया जाएगा।`,
    times: ["सुबह 11 बजे", "शाम 4 बजे"],
    say: { book: "मुझे डेमो बुक करना है", price: "इसकी कीमत क्या है?", hours: "आप कब उपलब्ध हैं?", human: "किसी इंसान से बात कराइए", bye: "धन्यवाद" },
    words: { book: ["डेमो", "बुक"], price: ["कीमत", "दाम", "कितन"], hours: ["कब", "समय"], human: ["इंसान", "टीम"], bye: ["धन्यवाद", "अलविदा", "बाय"] },
  },
  {
    id: "mr", label: "मराठी", voice: "mr-IN",
    greet: "नमस्कार! मी तुमची एआय सहाय्यक आहे. मी तुमची कशी मदत करू?",
    price: "किंमत तुमच्या गरजेवर अवलंबून आहे. छोट्या डेमोनंतर आम्ही नेमकी किंमत सांगतो. मी डेमो बुक करू का?",
    hours: "मी एआय आहे, त्यामुळे कधीही कॉल घेऊ शकते.",
    human: "नक्की, मी तुमचा कॉल आमच्या टीमकडे देण्याची नोंद करते.",
    bye: "कॉल केल्याबद्दल धन्यवाद. तुमचा दिवस छान जावो.",
    unknown: "माफ करा, मला समजले नाही. तुम्ही डेमो, किंमत किंवा वेळ विचारू शकता.",
    askTime: "छान. उद्या सकाळी 11 की संध्याकाळी 4, कोणती वेळ सोयीची आहे?",
    booked: (t) => `झाले. तुमचा डेमो उद्या ${t} साठी बुक झाला आहे.`,
    times: ["सकाळी 11", "संध्याकाळी 4"],
    say: { book: "मला डेमो बुक करायचा आहे", price: "किंमत किती आहे?", hours: "तुम्ही कधी उपलब्ध आहात?", human: "माणसाशी बोलायचे आहे", bye: "धन्यवाद" },
    words: { book: ["डेमो", "बुक"], price: ["किंमत", "किती"], hours: ["कधी", "वेळ"], human: ["माणस", "टीम"], bye: ["धन्यवाद", "बाय"] },
  },
  {
    id: "bn", label: "বাংলা", voice: "bn-IN",
    greet: "নমস্কার! আমি আপনার এআই সহকারী। কীভাবে সাহায্য করতে পারি?",
    price: "দাম আপনার প্রয়োজনের উপর নির্ভর করে। একটি ছোট ডেমোর পরে আমরা সঠিক দাম জানাই। ডেমো বুক করব?",
    hours: "আমি এআই, তাই যে কোনো সময় কল ধরতে পারি।",
    human: "অবশ্যই, আমি আপনার কল আমাদের টিমকে দেওয়ার জন্য নথিভুক্ত করছি।",
    bye: "কল করার জন্য ধন্যবাদ। আপনার দিন ভালো কাটুক।",
    unknown: "দুঃখিত, আমি বুঝতে পারিনি। ডেমো, দাম বা সময় নিয়ে জিজ্ঞাসা করতে পারেন।",
    askTime: "দারুণ। আগামীকাল সকাল 11টা না বিকেল 4টা, কোন সময় সুবিধা হবে?",
    booked: (t) => `হয়ে গেছে। আপনার ডেমো আগামীকাল ${t} বুক করা হয়েছে।`,
    times: ["সকাল 11টায়", "বিকেল 4টায়"],
    say: { book: "আমি একটি ডেমো বুক করতে চাই", price: "দাম কত?", hours: "আপনাকে কখন পাওয়া যায়?", human: "মানুষের সাথে কথা বলতে চাই", bye: "ধন্যবাদ" },
    words: { book: ["ডেমো", "বুক"], price: ["দাম", "কত"], hours: ["কখন", "সময়"], human: ["মানুষ", "টিম"], bye: ["ধন্যবাদ", "বিদায়"] },
  },
  {
    id: "ta", label: "தமிழ்", voice: "ta-IN",
    greet: "வணக்கம்! நான் உங்கள் ஏஐ உதவியாளர். நான் எப்படி உதவலாம்?",
    price: "விலை உங்கள் தேவையைப் பொறுத்தது. ஒரு சிறிய டெமோவுக்குப் பிறகு சரியான விலையைச் சொல்வோம். டெமோ பதிவு செய்யட்டுமா?",
    hours: "நான் ஏஐ, அதனால் எந்த நேரத்திலும் அழைப்பை எடுக்க முடியும்.",
    human: "நிச்சயமாக, உங்கள் அழைப்பை எங்கள் குழுவுக்கு மாற்றப் பதிவு செய்கிறேன்.",
    bye: "அழைத்ததற்கு நன்றி. இனிய நாள்.",
    unknown: "மன்னிக்கவும், புரியவில்லை. டெமோ, விலை அல்லது நேரம் பற்றிக் கேட்கலாம்.",
    askTime: "நல்லது. நாளை காலை 11 மணியா, மாலை 4 மணியா, எது வசதி?",
    booked: (t) => `முடிந்தது. உங்கள் டெமோ நாளை ${t} பதிவு செய்யப்பட்டது.`,
    times: ["காலை 11 மணிக்கு", "மாலை 4 மணிக்கு"],
    say: { book: "நான் டெமோ பதிவு செய்ய வேண்டும்", price: "விலை என்ன?", hours: "நீங்கள் எப்போது கிடைப்பீர்கள்?", human: "ஒரு நபரிடம் பேச வேண்டும்", bye: "நன்றி" },
    words: { book: ["டெமோ", "பதிவு"], price: ["விலை"], hours: ["எப்போது", "நேரம்"], human: ["நபர்", "குழு"], bye: ["நன்றி"] },
  },
  {
    id: "es", label: "Español", voice: "es-ES",
    greet: "¡Hola! Soy su asistente de inteligencia artificial. ¿En qué puedo ayudarle?",
    price: "El precio depende de lo que necesite. Damos un presupuesto exacto después de una breve demostración. ¿La reservo?",
    hours: "Soy una inteligencia artificial, así que puedo contestar a cualquier hora.",
    human: "Claro. Anoto que pasen su llamada a una persona del equipo.",
    bye: "Gracias por llamar. ¡Que tenga un buen día!",
    unknown: "Perdón, no le he entendido. Puede preguntar por una demostración, el precio o el horario.",
    askTime: "Perfecto. Mañana a las 11 o a las 4 de la tarde, ¿cuál prefiere?",
    booked: (t) => `Listo. Su demostración queda reservada mañana ${t}.`,
    times: ["a las 11", "a las 4 de la tarde"],
    say: { book: "Quiero reservar una demo", price: "¿Cuánto cuesta?", hours: "¿Cuándo están disponibles?", human: "Quiero hablar con una persona", bye: "Gracias, adiós" },
    words: { book: ["demo", "reserv", "cita"], price: ["precio", "cuesta", "cuánto"], hours: ["cuándo", "horario", "hora"], human: ["persona", "humano"], bye: ["gracias", "adiós"] },
  },
];

export function detect(text: string, lang: Lang, awaitingTime: boolean): Intent {
  const t = text.toLowerCase();
  if (awaitingTime) {
    if (/11|eleven|ग्यारह|सुबह|morning/.test(t) || t.includes(lang.times[0].toLowerCase())) return "time1";
    if (/\b4\b|4|four|चार|शाम|evening/.test(t) || t.includes(lang.times[1].toLowerCase())) return "time2";
  }
  for (const key of ["bye", "human", "price", "book", "hours"] as const)
    if (lang.words[key].some((w) => t.includes(w))) return key;
  return "unknown";
}
