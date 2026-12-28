import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Experience } from "@/components/sections/Experience";
import { StackAndContact } from "@/components/sections/StackAndContact";
import { getPortfolioData } from "@/lib/sheets";

export default async function HomePage() {
  const { profile, projects, experience, stack } = await getPortfolioData();

  return (
    <main className="min-h-screen bg-obsidian text-ink">
      <Header logoUrl={profile.logoUrl} resumeUrl={profile.resumeUrl} />
      <Hero profile={profile} />
      <SelectedWork projects={projects} />
      <Experience experience={experience} />
      <StackAndContact profile={profile} stack={stack} />
    </main>
  );
}
