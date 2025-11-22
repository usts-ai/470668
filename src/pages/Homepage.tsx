import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import FeaturesSection from '../components/FeaturesSection';
import ProductsSection from '../components/ProductsSection';
import DevisSection from '../components/DevisSection';
import RendezVousSection from '../components/RendezVousSection';
import Footer from '../components/Footer';
import Chatbot from '../components/Chatbot';

const Homepage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <FeaturesSection />
      <ProductsSection />
      <DevisSection />
      <RendezVousSection />
      <Footer />
      <Chatbot />
    </div>
  );
};

export default Homepage;
