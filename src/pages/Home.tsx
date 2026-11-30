import Hero from "../sections/Hero";
import Projects from "../components/Projects";
import ScrollMarquee from "../components/ui/ScrollMarquee";
import About from "../components/About";
import Moodboard from "../components/Moodboard";
import Journey from "../components/Journey";
import Community from "../components/Community";
import Skills from "../components/Skills";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      {/* Scroll-driven type band between the intro and the work. Kept outside
          the hero so the portrait's scroll range is unchanged. */}
      <ScrollMarquee
        words={["Experiment", "Build", "Ship"]}
        className="border-y border-line py-4 text-[clamp(3.5rem,11vw,9rem)] md:py-6"
      />
      <Projects />
      <About />
      <Moodboard />
      <Journey />
      <Community />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}
