import Header from '@/components/header';
import Footer from '@/components/footer';
import HeroSection from '@/components/hero-section';
import PropertyListings from '@/components/property-listings';
import MapView from '@/components/map-view';
import FeaturedDevelopments from '@/components/featured-developments';
import ContactSection from '@/components/contact-section';
import ValueProposition from '@/components/value-proposition';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <Header />
      <main>
        <HeroSection />
        <PropertyListings />
        <FeaturedDevelopments />
        <ValueProposition />
        <MapView />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
