import ToothScene from "@/components/three/ToothScene";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import Anatomy from "@/components/site/Anatomy";
import Story from "@/components/site/Story";
import Result from "@/components/site/Result";
import Services from "@/components/site/Services";
import About from "@/components/site/About";
import Gallery from "@/components/site/Gallery";
import VideoTestimonial from "@/components/site/VideoTestimonial";
import Testimonials from "@/components/site/Testimonials";
import Visit from "@/components/site/Visit";
import Footer from "@/components/site/Footer";
import FloatingWhatsapp from "@/components/site/FloatingWhatsapp";

export default function Landing() {
  return (
    <div className="relative min-h-screen text-[#2c4c3b]">
      {/* Fixed 3D tooth scene drives the entire scroll narrative */}
      <ToothScene />

      <Header />

      <main className="relative z-10">
        {/* Phase 1 — extreme close-up enamel surface */}
        <Hero />
        {/* Phase 2 — pull back to full tooth + anatomy labels */}
        <Anatomy />
        {/* Phase 3 (Problem) + Phase 4 (Treatment) */}
        <Story />
        {/* Phase 5 — Result: cinematic orbit, bright lighting */}
        <Result />
        <Services />
        <About />
        <Gallery />
        <VideoTestimonial />
        <Testimonials />
        <Visit />
      </main>

      <Footer />
      <FloatingWhatsapp />
    </div>
  );
}
