import CursorFollower from "@/components/CursorFollower";
import MotionProvider from "@/components/MotionProvider";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import TechStack from "@/components/TechStack";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { getExperienceYearsLabel } from "@/lib/experience";

export default function Home() {
  const yearsExperience = getExperienceYearsLabel();

  return (
    <MotionProvider>
      <main className="relative">
        <CursorFollower />
        <Navigation />
        <Hero yearsExperience={yearsExperience} />
        <About yearsExperience={yearsExperience} />
        <Work />
        <Experience />
        <TechStack />
        <Contact yearsExperience={yearsExperience} />
        <Footer />
      </main>
    </MotionProvider>
  );
}
