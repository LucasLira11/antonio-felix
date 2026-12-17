import { Page } from "@/components/layout/page";
import { Hero } from "@/components/home/hero";
import { Intro } from "@/components/home/intro";
import { SelectedProjects } from "@/components/home/selected-projects";
import { Principles } from "@/components/home/principles";
import { ServicesTeaser } from "@/components/home/services-teaser";
import { Closing } from "@/components/home/closing";
import { Faq } from "@/components/home/faq";

export default function HomePage() {
  return (
    <Page>
      <Hero />
      <Intro />
      <ServicesTeaser />
      <SelectedProjects />
      <Principles />
      <Faq />
      <Closing />
    </Page>
  );
}
