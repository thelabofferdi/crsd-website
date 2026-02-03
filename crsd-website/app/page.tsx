import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import PartnersSection from '@/components/PartnersSection';
import SolutionsDynamicSection from '@/components/SolutionsDynamicSection';
import TeamSection from '@/components/TeamSection';
import ProjetsSection from '@/components/ProjetsSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <PartnersSection />
      <SolutionsDynamicSection />
      <TeamSection />
      <ProjetsSection />
      <CTASection />
      <Footer />
    </main>
  );
}

