import { useState } from 'react';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Features from './sections/Features';
import Services from './sections/Services';
import Inventory from './sections/Inventory';
import Reviews from './sections/Reviews';
import HowItWorks from './sections/HowItWorks';
import ContactForm from './sections/ContactForm';
import Finance from './sections/Finance';
import Footer from './sections/Footer';
import BookingModal from './sections/BookingModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-brandDark text-white antialiased">
      <Navbar onBookClick={() => setIsModalOpen(true)} />
      <main>
        <Hero />
        <Features />
        <Inventory onBookClick={() => setIsModalOpen(true)} />
        <Finance />
        <Services />
        <HowItWorks />
        <Reviews />
        <ContactForm />
      </main>
      <Footer />
      <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}

export default App;