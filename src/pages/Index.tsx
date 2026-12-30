import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import PartnersSection from "@/components/PartnersSection";
import ServicesSection from "@/components/ServicesSection";
import ValuesSection from "@/components/ValuesSection";
import TeamSection from "@/components/TeamSection";
import SDGSection from "@/components/SDGSection";
import ImpactSection from "@/components/ImpactSection";
import SiteActivitiesSection from "@/components/SiteActivitiesSection";
import SiteOperationsSection from "@/components/SiteOperationsSection";
import ContactSection from "@/components/ContactSection";

import Footer from "@/components/Footer";
import LiveBackground from "@/components/LiveBackground";
import Reveal from "@/components/Reveal";
import ContactHelpDesk from "@/components/ContactHelpDesk";
import MilestonesSection from "@/components/MilestonesSection";
import AnniversaryPopup from "@/components/AnniversaryPopup";
import NewYearGreeting from "@/components/NewYearGreeting";
import ProjectMapSection from "@/components/ProjectMapSection";

const Index = () => (
  <div className="relative isolate min-h-screen">
    <LiveBackground />
    <Navbar />
    <AnniversaryPopup />
    <HeroSection />
    <Reveal><AboutSection /></Reveal>
    <MilestonesSection />
    <Reveal direction="fade"><PartnersSection /></Reveal>
    <Reveal><ServicesSection /></Reveal>
    <Reveal direction="left"><ValuesSection /></Reveal>
    <Reveal><TeamSection /></Reveal>
    <Reveal direction="right"><SDGSection /></Reveal>
    <Reveal><ImpactSection /></Reveal>
    <Reveal><SiteActivitiesSection /></Reveal>
    <Reveal><SiteOperationsSection /></Reveal>
    <Reveal><ProjectMapSection /></Reveal>
    <Reveal direction="fade"><ContactSection /></Reveal>

    <Footer />
    <ContactHelpDesk />
    <NewYearGreeting />
  </div>
);

export default Index;
