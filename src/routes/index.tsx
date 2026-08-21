import { createFileRoute } from "@tanstack/react-router";

import { AboutPanel } from "@/components/portfolio/about-panel";
import { ContactSection } from "@/components/portfolio/contact-section";
import { Hero } from "@/components/portfolio/hero";
import { WorkSection } from "@/components/portfolio/work-section";
import { WritingSection } from "@/components/portfolio/writing-section";
import { site } from "@/data/site";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    links: [{ href: site.url, rel: "canonical" }],
    meta: [
      { title: `${site.name} · ${site.role}` },
      { content: site.description, name: "description" },
      { content: `${site.name} · ${site.role}`, property: "og:title" },
      { content: site.description, property: "og:description" },
    ],
  }),
});

function Home() {
  return (
    <>
      <Hero />
      <AboutPanel />
      <WorkSection />
      <WritingSection />
      <ContactSection />
    </>
  );
}
