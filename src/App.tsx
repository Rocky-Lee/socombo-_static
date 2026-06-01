import FluidBackground from './components/FluidBackground';
import Navigation from './components/Navigation';
import Hero from './sections/Hero';
import Products from './sections/Products';
import Formulations from './sections/Formulations';
import Philosophy from './sections/Philosophy';
import Services from './sections/Services';
import Footer from './sections/Footer';
import useSmoothScroll from './hooks/useSmoothScroll';

export default function App() {
  useSmoothScroll();

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Fluid Background - always behind everything */}
      <FluidBackground />

      {/* Navigation */}
      <Navigation />

      {/* Page Sections */}
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <Products />
        <Formulations />
        <Philosophy />
        <Services />
        <Footer />
      </main>
    </div>
  );
}
