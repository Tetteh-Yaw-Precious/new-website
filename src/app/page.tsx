import Hero from '@/components/home/Hero';
import ProblemStatement from '@/components/home/ProblemStatement';
import WhoWeServe from '@/components/home/WhoWeServe';
import PlatformOverview from '@/components/home/PlatformOverview';
import TrustSignals from '@/components/home/TrustSignals';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProblemStatement />
      <WhoWeServe />
      <PlatformOverview />
      <TrustSignals />
    </>
  );
}
