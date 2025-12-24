import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import ProductGrid from '../components/ProductGrid';
import AboutSection from '../components/AboutSection';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <ProductGrid />
      <AboutSection />
      <Footer />
    </div>
  );
};

export default HomePage;
