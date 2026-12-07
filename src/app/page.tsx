import Hero from "@/components/hero";
import Work from "@/components/work";
import Lab from "@/components/lab/lab";
import Services from "@/components/services";
import Shelf from "@/components/shelf";
import Process from "@/components/process";
import Unbox from "@/components/unbox";
import Choose from "@/components/choose";
import Why from "@/components/why";
import Faq from "@/components/faq";
import Testimonials from "@/components/testimonials";
import Collab from "@/components/collab";
import Cta from "@/components/cta";
import Reels from "@/components/reels";
import Ticker from "@/components/ticker";

export default function Home() {
  return (<><Hero /><Ticker words={["AI calling", "Automation", "CRM", "ERP", "Websites", "AI agents", "Marketing"]} /><Lab /><Work /><Reels /><Services /><Shelf /><Process /><Unbox /><Choose /><Why /><Faq /><Testimonials /><Collab /><Cta /></>);
}
