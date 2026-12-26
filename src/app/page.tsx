import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageMotion } from "@/components/layout/PageMotion";
import { About } from "@/components/sections/About";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Location } from "@/components/sections/Location";
import { Services } from "@/components/sections/Services";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Location />
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
