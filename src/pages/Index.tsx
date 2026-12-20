import Layout from '@/components/layout/Layout';
import Seo from '@/components/seo/Seo';
import HeroSection from '@/components/home/HeroSection';
import ServicesSection from '@/components/home/ServicesSection';
import ServicesProposesSection from '@/components/home/ServicesProposesSection';
import AboutSection from '@/components/home/AboutSection';
import CTASection from '@/components/home/CTASection';

const Index = () => {
  return (
    <>
      <Seo
        title="Électricien à Salon-de-Provence et Marseille | STB énergie"
        description="STB énergie, électricien à Salon-de-Provence et Marseille : électricité générale, climatisation, domotique, alarme, bornes de recharge. 30 ans d'expérience."
        path="/"
      />
      <Layout>
        <HeroSection />
        <ServicesSection />
        <ServicesProposesSection />
        <AboutSection />
        <CTASection />
      </Layout>
    </>
  );
};

export default Index;
