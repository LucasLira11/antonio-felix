import { Page } from "@/components/layout/page";
import { Hero } from "@/components/home/hero";
import { Intro } from "@/components/home/intro";
import { SelectedProjects } from "@/components/home/selected-projects";
import { ServicesTeaser } from "@/components/home/services-teaser";
import { HowItWorks } from "@/components/home/how-it-works";
import { Closing } from "@/components/home/closing";
import { Faq } from "@/components/home/faq";
import { AboutTeaser } from "@/components/home/about-teaser";

export default function HomePage() {
  return (
    <Page>
      <Hero />
      <ServicesTeaser />
      <HowItWorks />
      <SelectedProjects />
      <Intro />
      <AboutTeaser />
      <Faq />
      <Closing />
    </Page>
  );
}
