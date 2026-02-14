import { Hero } from "@/components/home/Hero";
import { StatementStrip } from "@/components/home/StatementStrip";
import { ServicesEditorial } from "@/components/home/ServicesEditorial";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Process } from "@/components/home/Process";
import { AboutStudio } from "@/components/home/AboutStudio";
import { ContactClosing } from "@/components/home/ContactClosing";

export default function Home() {
  return (
    <div>
      <Hero />
      <StatementStrip />
      <ServicesEditorial />
      <SelectedWork />
      <Process />
      <AboutStudio />
      <ContactClosing />
    </div>
  );
}
