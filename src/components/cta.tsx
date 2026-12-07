"use client";
import dynamic from "next/dynamic";
import SplitHeading from "./split-heading";
import { openInquiry } from "./inquiry-modal";
import { pill, Knob } from "./pill";

const Arm = dynamic(() => import("./three/arm"), { ssr: false });

export default function Cta() {
  return (
    <section id="contact" className="relative overflow-hidden py-16 md:min-h-[85svh] md:py-0">
      <div className="h-[46svh] md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[62%]"><Arm /></div>
      <div className="relative px-5 md:flex md:min-h-[85svh] md:flex-col md:justify-center md:px-[7%]">
        <SplitHeading className="text-6xl md:text-[8.5rem]">Your call,<br />literally.</SplitHeading>
        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={() => openInquiry()} className={pill("dark")}>Chat with us<Knob icon="chat" /></button>
          <button onClick={() => openInquiry()} className={pill("light")}>Book a meeting<Knob icon="book" /></button>
        </div>
      </div>
    </section>
  );
}
