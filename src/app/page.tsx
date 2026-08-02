import { Approach } from "@/components/Approach";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FullIndex } from "@/components/FullIndex";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { SelectedWork } from "@/components/SelectedWork";
import { Services } from "@/components/Services";
import { SideRail } from "@/components/SideRail";

export default function Home() {
  return (
    <>
      <SideRail />
      <Navbar />
      <main>
        <Hero />
        <SelectedWork />
        <FullIndex />
        <Approach />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
