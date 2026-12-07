/** Robot ka mood. 3D robot `voice`/mood ko har frame padhta hai. */
export type Mood = "neutral" | "happy" | "angry" | "sad" | "surprised" | "thinking";
/** attending: chat khula hai toh robot seedha insaan ki taraf dekhta hai */
export const face = { mood: "neutral" as Mood, attending: false };

let timer: ReturnType<typeof setTimeout> | undefined;
export function setMood(m: Mood, hold = 0) {
  face.mood = m;
  clearTimeout(timer);
  if (hold) timer = setTimeout(() => { face.mood = "neutral"; }, hold);
}

const has = (t: string, words: string[]) => words.some((w) => t.includes(w));
const ANGRY = ["gussa", "gusse", "bakwas", "bekar", "faltu", "idiot", "stupid", "useless", "worst", "hate", "shut up", "chup", "pagal", "angry", "bewakoof", "nonsense", "fraud", "cheat", "scam", "waste", "dhokha", "ghatiya", "गुस्सा", "बकवास", "बेकार", "फालतू"];
const HAPPY = ["thanks", "thank you", "shukriya", "dhanyavaad", "dhanyavad", "great", "awesome", "amazing", "love", "nice", "badhiya", "bdhya", "mast", "zabardast", "shandar", "excellent", "perfect", "wow", "khush", "happy", "namaste", "hello", " hi ", " hey", "welcome", "swagat", "धन्यवाद", "शुक्रिया", "बढ़िया", "नमस्ते", "😊", "😀", "❤"];
const SAD = ["sorry", "maaf", "problem", "issue", "dukh", "sad", "pareshan", "nuksan", "loss", "unfortunately", "afsos", "maafi", "दुख", "परेशान", "माफ"];
const SURPRISE = ["really", "sach", "seriously", "kya baat", "kamaal", "unbelievable", "no way", "omg", "kitna", "how much", "gazab", "क्या बात"];

/** Insaan ke message se mood */
export function moodOfUser(text: string): Mood {
  const t = ` ${text.toLowerCase()} `;
  if (has(t, ANGRY)) return "angry";
  if (has(t, SAD)) return "sad";
  if (has(t, HAPPY)) return "happy";
  if (has(t, SURPRISE)) return "surprised";
  return "neutral";
}
/** Robot ke apne jawab se mood */
export function moodOfReply(text: string): Mood {
  const t = ` ${text.toLowerCase()} `;
  if (has(t, ["sorry", "maaf", "unfortunately", "afsos"])) return "sad";
  if (has(t, ["!", "great", "welcome", "namaste", "hello", "shukriya", "thank", "glad", "happy", "khushi"])) return "happy";
  return "neutral";
}
