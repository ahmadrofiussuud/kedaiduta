import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import MenuHighlights from '@/components/MenuHighlights';
import Gallery from '@/components/Gallery';
import Events from '@/components/Events';
import LocationContact from '@/components/LocationContact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <MenuHighlights />
        <Gallery />
        <Events />
        <LocationContact />
      </main>
      <Footer />
    </>
  );
}
