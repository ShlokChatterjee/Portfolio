import Navigation from "@/components/Navigation";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import AboutMe from "@/components/AboutMe";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Extras from "@/components/Extras";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#121212] selection:bg-white/30 selection:text-white">
      <Navigation />
      {/* 
        ScrollyCanvas is a 500vh sticky container.
        It handles the image sequence + framer motion overlays.
      */}
      <ScrollyCanvas />

      {/* 
        AboutMe section using GSAP Blur reveal
      */}
      <AboutMe />

      {/* 
        Projects is the standard layout below the scrolly section.
      */}
      <Projects />

      {/* 
        Leadership & Experience section: leadership roles and extracurriculars.
      */}
      <Extras />

      {/* 
        Certifications section lists professional certificates in a vertical timeline.
      */}
      <Certifications />

      {/* 
        Contact section for outreach, concluding with a custom Footer.
      */}
      <Contact />
    </main>
  );
}
