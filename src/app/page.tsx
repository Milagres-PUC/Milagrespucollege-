import HeroSection from '@/components/home/HeroSection';
import AboutSection from '@/components/home/AboutSection';
import PrincipalMessage from '@/components/home/PrincipalMessage';
import ResultsHighlight from '@/components/home/ResultsHighlight';
import NewsEvents from '@/components/home/NewsEvents';
import StatsSection from '@/components/home/StatsSection';
import Reveal from '@/components/common/Reveal';

export default function Home() {
  return (
    <>
      <HeroSection />
      <Reveal><AboutSection /></Reveal>
      <Reveal><PrincipalMessage /></Reveal>
      <Reveal><ResultsHighlight /></Reveal>
      <Reveal><NewsEvents /></Reveal>
      <Reveal><StatsSection /></Reveal>
    </>
  );
}
