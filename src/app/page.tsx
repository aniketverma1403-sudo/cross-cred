
import { Navbar } from "@/components/ui/layout/navbar";
import { Footer } from "@/components/ui/layout/footer";

import { HeroSection } from "@/components/ui/marketing/hero-section";
import { FeaturesSection } from "@/components/ui/marketing/features-section";
import { HowItWorks } from "@/components/ui/marketing/how-it-works";
import { SecuritySection } from "@/components/ui/marketing/security-section";
import { CTASection } from "@/components/ui/marketing/cta-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">

      <Navbar />

      <HeroSection />

      <FeaturesSection />

      <HowItWorks />

      <SecuritySection />

      <CTASection />

      <Footer />

    </main>
  );
}
