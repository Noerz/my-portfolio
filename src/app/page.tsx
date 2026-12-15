import { getPortfolioData } from "@/lib/portfolioService";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { BlogSection } from "@/components/BlogSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import Navbar from "@/components/Navbar";
export default async function Home() {
  const data = await getPortfolioData();
  
  return (
    <>
      <Navbar />
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-accent-foreground">Skip to content</a>
      <main id="main-content" tabIndex={-1} className="min-h-screen flex flex-col bg-[var(--paper)] text-[var(--ink)]">
      <div className="border-b border-[var(--line)]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 md:py-36 mt-12 sm:mt-0">
          <Hero data={data.owner} />
        </div>
      </div>
      
      <AboutSection bio={data.owner.bio} />

      {data.experiences && data.experiences.length > 0 && (
        <ExperienceSection experiences={data.experiences} />
      )}
      
      {data.skills && data.skills.length > 0 && (
        <SkillsSection skills={data.skills} />
      )}
      
      <ProjectsSection projects={data.projects} />
      
      {data.blogs && data.blogs.length > 0 && (
        <BlogSection posts={data.blogs} />
      )}
      
      <ContactSection owner={data.owner} />
      
      <Footer ownerName={data.owner.name} />
      </main>
    </>
  );
}
