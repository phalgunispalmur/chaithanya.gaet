import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { ProgramsHighlight } from "@/components/home/ProgramsHighlight";
import { TrustSection } from "@/components/home/TrustSection";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ProgramsHighlight />
      <TrustSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
