# Agency website

Next.js, TypeScript (TSX), Tailwind CSS, GSAP, Three.js (React Three Fiber), Lenis. Fonts: Chakra Petch, Space Grotesk, JetBrains Mono.

## Chalane ka tareeka
Node.js 20.9+ chahiye.

    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

## Live demos ("Try it yourself" section)
8 services ke interactive demos hain: AI Calling (7 languages), AI Agent, Automation, CRM, ERP, Website, Marketing, Creatives.
Ye browser mein sample data par chalne wale simulations hain, koi real AI model ya backend connected nahi hai.

- Calling demo ki script aur languages: `src/components/lab/call-script.ts`
- Baaki demos: `src/components/lab/`
- Awaaz device mein installed voices par depend karti hai. Mic (bolkar jawab) browser ki speech recognition use karta hai (Chrome/Edge), jisme audio browser company process karti hai.

## "Ask our AI" (bolne wala robot)
- Bina setup ke: ready jawab (`src/lib/knowledge.ts`), browser ki awaaz mein, English aur Hinglish.
- Asli AI: `.env.local` (ya Vercel env) mein `ANTHROPIC_API_KEY` daalo. Har sawal paid hota hai, isliye Anthropic Console mein spend limit lagao. Rate limit abhi basic hai (single server).

## Apna naya work jodna
`src/config/content.ts` mein `projects` array mein ek object add karo. Live preview na khule (site framing block kare) toh screenshot `public/work/` mein daalkar `image` do.

## Kya kahan badalna hai
| Kaam | File |
|---|---|
| Agency name, logo letters, email, phone, socials | `src/config/site.ts` |
| Services, projects, use cases, testimonials, process | `src/config/content.ts` |
| Colours | `src/app/globals.css` |
| 3D models | `src/components/three/` |
| Project images | `public/work/` |
| Service demo videos | `public/videos/` |
| Hero ka bada wordmark aur slogan | `src/config/site.ts` (`word`, `slogan`) |
| FAQ | `src/config/content.ts` |

## Contact form
`.env.example` ko `.env.local` naam se copy karo aur Resend ki details bharo.
Jab tak yeh nahi bharoge, form saaf bata dega ki message send nahi hua.

## Deploy
Code GitHub par daalo, Vercel par import karo, aur wahan environment variables add karo.

## Launch se pehle
- [ ] Naam, email, phone, socials bharo
- [ ] Har project ka live preview deploy ke baad check karo
- [ ] Sirf asli client testimonials daalo
- [ ] Form se ek test email bhej kar dekho
- [ ] Har language ki calling script native speaker se check karwao; wahi languages dikhao jo aap sach mein offer karte ho
- [ ] "Why us" aur FAQ ke claims verify karo

Design direction (layout aur motion ke ideas) reference sites se inspired hai. Unke logo, artwork, 3D models aur text is project mein nahi hain.

## v6 notes
- Theme: strictly black and white (tokens in `globals.css`).
- Custom cursor (`components/cursor.tsx`), floating tech glyphs (`components/floaters.tsx`), scroll ticker, AI brain scene (`components/three/brain.tsx`).
- Natural voice: set `ELEVENLABS_API_KEY` (+ optional `ELEVENLABS_VOICE_ID`) or `OPENAI_API_KEY` in `.env.local` for human-sounding speech via `/api/tts`. Without keys, the best installed browser voice is used.
- AI answers beyond the ready replies need `ANTHROPIC_API_KEY`.

## v8: Showreel and work
- Videos/images: put files in `public/videos/` and edit the `reels` list in `src/config/content.ts` (title, category, file name, ratio). Videos loop muted; click opens a player with sound.
- Work: a project with `embed: true` runs live inside the page; others show a screenshot (auto, via thum.io) with a Live toggle.

## v9
- Showreel: each item in `reels` takes either `src: "/videos/x.mp4"` (file in `public/videos`) or `vimeo: "123456789"` (private: `"123456789/hash"`). Fixed-height grid, so any number of items works.
- Robot moods: `src/lib/mood.ts` (keywords to mood) and the face drawn in `src/components/three/robot.tsx`.
