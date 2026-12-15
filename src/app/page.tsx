import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { Problem } from "@/components/sections/Problem";
import { SanRafael } from "@/components/sections/SanRafael";
import { Services } from "@/components/sections/Services";
import { Who } from "@/components/sections/Who";
import { WhyDiestra } from "@/components/sections/WhyDiestra";
import { site } from "@/config/site";

export const metadata: Metadata = {
  alternates: {
    canonical: site.url,
  },
};

export default function HomePage() {
  return (
    <main id="contenido" tabIndex={-1}>
      <Hero />
      <Problem />
      <Services />
      <HowWeWork />
      <WhyDiestra />
      <SanRafael />
      <Who />
      <Faq />
      <Contact />
    </main>
  );
}
