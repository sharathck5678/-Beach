import { Header } from "@/components/layout/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { EditorialPillarsSection } from "@/components/sections/EditorialPillarsSection";
import { VillasSection } from "@/components/sections/VillasSection";
import { ExperienceExplorerSection } from "@/components/sections/ExperienceExplorerSection";
import { HostsSection } from "@/components/sections/HostsSection";
import { FestiveSection } from "@/components/sections/FestiveSection";
import { AwardsSection } from "@/components/sections/AwardsSection";
import { FooterSection } from "@/components/sections/FooterSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1E1C1A]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ManifestoSection />
        <EditorialPillarsSection />
        <VillasSection />
        <ExperienceExplorerSection />
        <HostsSection />
        <FestiveSection />
        <AwardsSection />
      </main>
      <FooterSection />
    </div>
  );
}
