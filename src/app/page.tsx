import HeroSection from "@/components/HeroSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import BenefitsSection from "@/components/BenefitsSection";
import HowItWorks from "@/components/HowItWorks";
import ComparisonSection from "@/components/ComparisonSection";
import DiscountBanner from "@/components/DiscountBanner";
import TestimonialsSection from "@/components/TestimonialsSection";
import HomeFAQ from "@/components/HomeFAQ";
import CTABanner from "@/components/CTABanner";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts />
      <BenefitsSection />
      <HowItWorks />
      <DiscountBanner />
      <ComparisonSection />
      <TestimonialsSection />
      <HomeFAQ />
      <CTABanner />
    </>
  );
}
