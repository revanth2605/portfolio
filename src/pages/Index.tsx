import { useScrollReveal } from "@/hooks/useScrollReveal";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ServicesSection from "@/components/ServicesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Film grain overlay */}
      <div className="noise" />
      <ScrollProgress />
      <Navbar />
      <HeroSection />
      <div className="line-glow max-w-7xl mx-auto" />
      <AboutSection />
      <div className="line-glow max-w-7xl mx-auto" />
      <SkillsSection />
      <div className="line-glow max-w-7xl mx-auto" />
      <ProjectsSection />
      <div className="line-glow max-w-7xl mx-auto" />
      <ExperienceSection />
      <div className="line-glow max-w-7xl mx-auto" />
      <ServicesSection />
      <div className="line-glow max-w-7xl mx-auto" />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
