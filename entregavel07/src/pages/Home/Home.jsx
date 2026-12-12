import { LayoutGroup } from "framer-motion";
import HeroSection from "../../features/hero/HeroSection";
import AboutSection from "../../features/about/AboutSection";
import SkillsSection from "../../features/skills/SkillsSection";
import ProjectsSection from "../../features/projects/ProjectsSection";
import ExperienceSection from "../../features/experience/ExperienceSection";
import ContactSection from "../../features/contact/ContactSection";
import LoadingLineReveal from "../../components/ui/LoadingLineReveal";

export default function Home() {

  return (

    <LayoutGroup id="social-links">
     
     <LoadingLineReveal />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
  
    </LayoutGroup>
  );
}

