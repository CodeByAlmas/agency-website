"use client";
import { useRef } from "react";
import { gsap, SplitText, useGSAP, reducedMotion } from "@/lib/gsap";

/** Words neeche se mask ke andar slide hokar aate hain. */
export default function SplitHeading({ children, className = "", as: Tag = "h2" }: {
  children: React.ReactNode; className?: string; as?: "h1" | "h2" | "h3";
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(() => {
    if (!ref.current || reducedMotion()) return;
    SplitText.create(ref.current, {
      type: "words", mask: "words", wordsClass: "word", autoSplit: true,
      onSplit: (self) => gsap.from(self.words, {
        yPercent: 110, duration: 0.8, stagger: 0.05, ease: "power4.out",
        scrollTrigger: { trigger: ref.current, start: "top 88%" },
      }),
    });
  }, { scope: ref });
  return <Tag ref={ref} className={`display ${className}`}>{children}</Tag>;
}
