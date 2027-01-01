import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/About";
import { Benefits } from "@/components/Benefits";
import { Credibility } from "@/components/Credibility";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { PricingCTA } from "@/components/PricingCTA";
import { Process } from "@/components/Process";
import { ProblemSection } from "@/components/ProblemSection";
import { Services } from "@/components/Services";
import { siteConfig } from "@/config/siteConfig";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: siteConfig.title },
      { name: "description", content: siteConfig.description },
      { property: "og:title", content: siteConfig.title },
      { property: "og:description", content: siteConfig.description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: siteConfig.name },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: siteConfig.title },
      { name: "twitter:description", content: siteConfig.description },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <ProblemSection />
        <Services />
        <Benefits />
        <Process />
        <About />
        <Credibility />
        <PricingCTA />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
