
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import QuickLinks from '../components/QuickLinks';

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <QuickLinks />
      <Footer />
    </div>
  );
};

export default Index;
