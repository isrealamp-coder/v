import { BookingForm } from './components/BookingForm';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { ServicesSection } from './components/ServicesSection';
import { Testimonials } from './components/Testimonials';
import { VideoProofSection } from './components/VideoProofSection';
import { WalletSection } from './components/WalletSection';
import { WhyVerands } from './components/WhyVerands';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#1A2B3C]">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <VideoProofSection />
        <ServicesSection />
        <WalletSection />
        <WhyVerands />
        <Testimonials />
        <BookingForm />
        <FaqSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
