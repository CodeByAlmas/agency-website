import type { Metadata, Viewport } from "next";
import "@fontsource/chakra-petch/500.css";
import "@fontsource/chakra-petch/600.css";
import "@fontsource/chakra-petch/700.css";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { site } from "@/config/site";
import SmoothScroll from "@/components/smooth-scroll";
import Preloader from "@/components/preloader";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Transition from "@/components/transition";
import Rain from "@/components/rain";
import AskAi from "@/components/ask-ai";
import Cursor from "@/components/cursor";
import InquiryModal from "@/components/inquiry-modal";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", title: site.name, description: site.description, siteName: site.name },
  alternates: { canonical: "/" },
};
export const viewport: Viewport = { themeColor: "#f4f4f4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = { "@context": "https://schema.org", "@type": "ProfessionalService", name: site.name, description: site.description, url: site.url };
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <noscript><style>{`[role=status]{display:none}`}</style></noscript>
      </head>
      <body className="antialiased">
        <SmoothScroll>
          <Preloader />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <InquiryModal />
        <AskAi />
          <Transition />
          <Cursor />
          <Rain />
        </SmoothScroll>
      </body>
    </html>
  );
}
