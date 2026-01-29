import { AboutMe } from "@/components/about-me";
import { Hero } from "@/components/hero";
import { Skills } from "@/components/skills/skill";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Interests } from "@/components/interests/interests";
import { Header } from "@/components/header";
import { Projects } from "@/components/projects/projects";

export default function Home() {
  return (
    <div className="w-full mx-auto">
      <Header />
      <Hero />
      <AboutMe />
      <Skills />
      <Interests />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
