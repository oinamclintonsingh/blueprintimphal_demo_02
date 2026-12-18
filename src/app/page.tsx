import { ContactCTA } from "@/components/home/ContactCTA";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Hero } from "@/components/home/Hero";
import { Introduction } from "@/components/home/Introduction";
import { Philosophy } from "@/components/home/Philosophy";
import { ProjectProcess } from "@/components/home/ProjectProcess";
import { Services } from "@/components/home/Services";
import { WhyBlueprint } from "@/components/home/WhyBlueprint";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <Services />
      <FeaturedProjects />
      <Philosophy />
      <WhyBlueprint />
      <ProjectProcess />
      <ContactCTA />
    </>
  );
}
