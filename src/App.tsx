import { useState } from 'react';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import FloatingElements from './components/FloatingElements';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import Training from './components/Training';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Coaches from './components/Coaches';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading ? (
        <Loader onComplete={() => setIsLoading(false)} />
      ) : (
        <div id="root-viewport" className="relative min-h-screen bg-brand-dark selection:bg-brand-green selection:text-brand-dark">
          {/* Custom Football interactive cursor */}
          <CustomCursor />

          {/* Floating background physics particles */}
          <FloatingElements />

          {/* Transparent sticky header */}
          <Navbar />

          {/* Core Page Modules */}
          <main>
            {/* Cinematic Hero */}
            <Hero />

            {/* Asymmetric Genesis & Expansion */}
            <About />

            {/* Technical Catalog Pathways */}
            <Programs />

            {/* Comparison Training Systems */}
            <Training />

            {/* Live Fixtures Fixture Board */}
            <Events />

            {/* Filterable Masonry Lightbox Gallery */}
            <Gallery />

            {/* Tactical Coaches Spotlight */}
            <Coaches />

            {/* Auto-sliding Client Testimonials */}
            <Testimonials />

            {/* Interactive Registration Form */}
            <Contact />
          </main>

          {/* Premium Athletic Footer */}
          <Footer />
        </div>
      )}
    </>
  );
}
