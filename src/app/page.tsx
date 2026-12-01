"use client";

import { Intro } from "@/components/site/intro";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { Marquee } from "@/components/site/marquee";
import { Manifesto } from "@/components/site/manifesto";
import { Services } from "@/components/site/services";
import { Process } from "@/components/site/process";
import { Work } from "@/components/site/work";
import { InstagramFeed } from "@/components/site/instagram-feed";
import { Watch } from "@/components/site/watch";
import { Founder } from "@/components/site/founder";
import { Testimonials } from "@/components/site/testimonials";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-cream">
      <Intro />
      <ScrollProgress />
      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />

        <Marquee
          items={["Brand Strategy", "Creative", "Social", "Art Direction", "Content Design", "Campaigns", "Culture"]}
          variant="ink"
          fast
        />

        <Manifesto />
        <Services />

        <Marquee
          items={["We make brands impossible to ignore", "★", "Strategy + Creativity + Culture", "★", "Nigeria → Worldwide"]}
          variant="lime"
          reverse
        />

        <Process />
        <Work />
        <InstagramFeed />
        <Watch />
        <Founder />
        <Testimonials />

        <Marquee
          items={["Let's build something remarkable", "✦", "Slide into the DMs", "✦", "We reply fast, we don't ghost"]}
          variant="magenta"
          fast
        />

        <Contact />
      </main>

      <Footer />
    </div>
  );
}
