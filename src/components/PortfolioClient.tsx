"use client";

import { useCallback, useEffect, useState } from "react";
import AboutBento from "@/components/AboutBento";
import CertificationsSection from "@/components/CertificationsSection";
import CommandPalette from "@/components/CommandPalette";
import ContactFooter from "@/components/ContactFooter";
import ExperienceAndStack from "@/components/ExperienceAndStack";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import OrganizationsSection from "@/components/OrganizationsSection";
import ProjectModal from "@/components/ProjectModal";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import VolunteeringSection from "@/components/VolunteeringSection";
import type { Project, ProjectSectionId } from "@/data/projects";

interface PortfolioClientProps {
  profileImage: string | null;
  imagesMap: Record<string, string[]>;
  volunteeringImagesMap: Record<string, string[]>;
}

export default function PortfolioClient({
  profileImage,
  imagesMap,
  volunteeringImagesMap,
}: PortfolioClientProps) {
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<"all" | ProjectSectionId>(
    "all"
  );

  // Global Cmd+K / Ctrl+K shortcut for Spotlight Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleJumpSection = useCallback(
    (anchorId: string, filter?: "all" | ProjectSectionId) => {
      if (filter) {
        setActiveFilter(filter);
      }
      requestAnimationFrame(() => {
        const el = document.getElementById(anchorId);
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    },
    []
  );

  return (
    <>
      <ScrollProgressBar />
      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main>
        <HeroSection profileImage={profileImage} />
        <AboutBento />
        <ExperienceAndStack />
        <ProjectsShowcase
          imagesMap={imagesMap}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onSelectProject={setSelectedProject}
        />
        <CertificationsSection />
        <VolunteeringSection imagesMap={volunteeringImagesMap} />
        <OrganizationsSection />
      </main>

      <ContactFooter />
      <ScrollToTopButton />

      <ProjectModal
        project={selectedProject}
        images={selectedProject ? imagesMap[selectedProject.slug] ?? [] : []}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onJumpSection={handleJumpSection}
        onSelectProject={setSelectedProject}
      />
    </>
  );
}
