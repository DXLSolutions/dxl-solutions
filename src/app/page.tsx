import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { Process } from "@/components/home/Process";
import { SelectedWork } from "@/components/home/SelectedWork";
import { WhyUs } from "@/components/home/WhyUs";
import { PakistanNote } from "@/components/home/PakistanNote";
import { CtaBand } from "@/components/layout/CtaBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <ServicesGrid />
      <Process />
      <SelectedWork />
      <WhyUs />
      <PakistanNote />
      <CtaBand />
    </>
  );
}
