import MenuShell from "@/components/MenuShell";
import {
  ResearchSection,
  ExperienceSection,
  ProjectsSection,
  SkillsSection,
  ContactSection,
} from "@/components/Sections";

export default function Home() {
  return (
    <MenuShell
      panels={{
        research: <ResearchSection />,
        experience: <ExperienceSection />,
        projects: <ProjectsSection />,
        skills: <SkillsSection />,
        contact: <ContactSection />,
      }}
    />
  );
}
