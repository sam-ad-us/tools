import { CategoriesSection } from '@/components/sections/categories-section';
import { CtaSection } from '@/components/sections/cta-section';
import { HeroSection } from '@/components/sections/hero-section';

export default function Home() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <CtaSection />
    </>
  );
}
