import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import Experience from "@/components/experience/Experience";
import StackMap from "@/components/stack/StackMap";
import ProjectGallery from "@/components/projects/ProjectGallery";
import Achievements from "@/components/achievements/Achievements";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <StackMap />
        <ProjectGallery />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
