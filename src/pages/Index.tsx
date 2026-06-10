import { useEffect, lazy, Suspense } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StarField from '@/components/StarField';
import HeroSection from '@/components/sections/HeroSection';

// Lazy load sections that are below the fold
const FeaturesSection = lazy(() => import('@/components/sections/FeaturesSection'));
const HowItWorksSection = lazy(() => import('@/components/sections/HowItWorksSection'));
const DemoSection = lazy(() => import('@/components/sections/DemoSection'));
// Loading fallback component
const SectionLoader = () => (
  <div className="w-full h-32 flex items-center justify-center">
    <div className="w-8 h-8 border-4 border-[#00F0FF] border-t-transparent rounded-full animate-spin" />
  </div>
);

export default function Index() {
  useEffect(() => {
    document.title = 'DebtIQ - AI-Powered Technical Debt Management';
  }, []);

  return (
    <div className="min-h-screen relative">
      <StarField />
      <Navbar />
      <HeroSection />
      <Suspense fallback={<SectionLoader />}>
        <FeaturesSection />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <HowItWorksSection />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <DemoSection />
      </Suspense>
      <Footer />
    </div>
  );
}
