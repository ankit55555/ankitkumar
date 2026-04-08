import CursorFollower from "@/components/CursorFollower";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import TechStack from "@/components/TechStack";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <CursorFollower />
      <Navigation />
      <Hero />
      <About />
      <Work />
      <Experience />
      <TechStack />
      <Contact />
      <Footer />
    </main>
  );
}
