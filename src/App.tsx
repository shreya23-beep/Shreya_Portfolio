import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { CinematicIntro } from './components/CinematicIntro';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/RecruiterView/HeroSection';
import { EditorialTicker } from './components/RecruiterView/EditorialTicker';
import { ImpactMetrics } from './components/RecruiterView/ImpactMetrics';
import { ExperienceSection } from './components/RecruiterView/ExperienceSection';
import { FeaturedProjects } from './components/RecruiterView/FeaturedProjects';
import { HackathonsSection } from './components/RecruiterView/HackathonsSection';
import { SkillsSection } from './components/RecruiterView/SkillsSection';
import { CertificationsSection } from './components/RecruiterView/CertificationsSection';
import { EducationSection } from './components/RecruiterView/EducationSection';
import { ContactSection } from './components/RecruiterView/ContactSection';
import { CommandPalette } from './components/CommandPalette';
import { ContactModal } from './components/ContactModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ChatbotDrawer } from './components/Chatbot/ChatbotDrawer';
import { BackToTop } from './components/Navigation/BackToTop';
import { CustomCursor } from './components/CustomCursor';
import { VeridexSimulatorModal } from './components/Simulators/VeridexSimulatorModal';
import { WebRTCMeshSimulatorModal } from './components/Simulators/WebRTCMeshSimulatorModal';

const PortfolioContent: React.FC = () => {
  const {
    isContactModalOpen,
    setIsContactModalOpen,
    activeProjectModal,
    setActiveProjectModal,
    liveSimulatorProject,
    setLiveSimulatorProject,
  } = usePortfolio();

  return (
    <div className="min-h-screen bg-[#FAF8EE] text-[#413E3D] flex flex-col font-sans selection:bg-[#D3BBA3]/50 selection:text-[#5C4132]">
      {/* Interactive Editorial Cursor Animation across entire website */}
      <CustomCursor />

      {/* Top Persistent Navigation */}
      <Navbar />

      {/* Main Content Flow */}
      <main className="flex-1">
        {/* Hero Section with Shreya's Photo & Value Prop */}
        <HeroSection />

        {/* Live Editorial Accomplishments Marquee */}
        <EditorialTicker />

        {/* Verified Impact Metrics */}
        <ImpactMetrics />

        {/* Highlighted Training & Internships */}
        <ExperienceSection />

        {/* Separate Dedicated Projects Section */}
        <FeaturedProjects />

        {/* Hackathons & Competitions (Non-repetitive with Orange Blocks) */}
        <HackathonsSection />

        {/* Technical Skills Matrix */}
        <SkillsSection />

        {/* Certifications & Cloud Badges */}
        <CertificationsSection />

        {/* Academic Education */}
        <EducationSection />

        {/* Direct Contact Footer */}
        <ContactSection />
      </main>

      {/* Interactive AI Chatbot Drawer */}
      <ChatbotDrawer />

      {/* Floating Back To Top Button */}
      <BackToTop />

      {/* Command Palette (Cmd+K / Ctrl+K) */}
      <CommandPalette />

      {/* Direct Contact Message Modal */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />

      {/* Project Deep-Dive Architecture Inspector Modal */}
      <ProjectDetailModal
        project={activeProjectModal}
        onClose={() => setActiveProjectModal(null)}
      />

      {/* Live Simulators */}
      <VeridexSimulatorModal
        isOpen={liveSimulatorProject?.id === 'veridex-ai'}
        onClose={() => setLiveSimulatorProject(null)}
      />
      <WebRTCMeshSimulatorModal
        isOpen={liveSimulatorProject?.id === 'connecthub'}
        onClose={() => setLiveSimulatorProject(null)}
      />
    </div>
  );
};

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [introRunKey, setIntroRunKey] = useState(0);

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroRunKey((prev) => prev + 1);
    setShowIntro(true);
  };

  return (
    <PortfolioProvider>
      <PortfolioContent />

      {showIntro && (
        <CinematicIntro
          key={introRunKey}
          onComplete={() => setShowIntro(false)}
        />
      )}

      {!showIntro && (
        <button
          type="button"
          onClick={handleReplayIntro}
          className="fixed bottom-[76px] right-6 z-40 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono font-medium bg-[#FFFFFF]/95 hover:bg-[#F3E5D8] text-[#5C4132] hover:text-[#B85D19] border border-[#D3BBA3] hover:border-[#B85D19] shadow-warm-md backdrop-blur-sm transition-all group"
          title="Replay cinematic intro"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#B85D19] group-hover:-rotate-90 transition-transform duration-300" />
          <span>Replay Intro</span>
        </button>
      )}
    </PortfolioProvider>
  );
}
