import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { TeamSection } from '@/components/TeamSection';
import { PortfolioSection } from '@/components/PortfolioSection';
import { AcademySection } from '@/components/AcademySection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <HeroSection />
      <TeamSection />
      <PortfolioSection />
      <AcademySection />
      <ContactSection />
      <Footer />
    </main>
  );
}