import HeroSection from '@/components/home/HeroSection';
import AboutSection from '@/components/home/AboutSection';
import PrincipalMessage from '@/components/home/PrincipalMessage';
import ResultsHighlight from '@/components/home/ResultsHighlight';
import NewsEvents from '@/components/home/NewsEvents';
import StatsSection from '@/components/home/StatsSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <PrincipalMessage />
      <ResultsHighlight />
      <NewsEvents />
      <StatsSection />
    </>
  );
}
