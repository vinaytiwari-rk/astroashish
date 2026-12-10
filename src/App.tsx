import { useState } from 'react';
import Navbar from './components/Navbar';
import CosmicAtmosphere from './components/CosmicAtmosphere';
import HeroSection from './components/HeroSection';
import SacredMarquee from './components/SacredMarquee';
import QuickCategoryStrip from './components/QuickCategoryStrip';
import SacredDeitiesSection from './components/SacredDeitiesSection';
import AboutAndMediaSection from './components/AboutAndMediaSection';
import ServicesSection from './components/ServicesSection';
import StoreAndCartSection, { type CartEntry } from './components/StoreAndCartSection';
import VastuRemediesSection from './components/VastuRemediesSection';
import KnowledgeAndProcessSection from './components/KnowledgeAndProcessSection';
import NumerologyCalculator from './components/NumerologyCalculator';
import BookingAndFooter from './components/BookingAndFooter';

const VASTU_MARQUEE_ITEMS = [
  'Sunrise Art — New Beginnings & Positivity',
  'Yantra Art — Sacred Geometry Artwork',
  '7 Running Horses Vastu Painting',
  'Golden Waterfall & Lotus Art',
  'Send Your Room Photo & Wall Dimensions',
  'Handmade Acrylic & Gold-Leaf Canvas',
  'Custom Framing & Vastu Placement Guidance',
];

export function App() {
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const cartCount = cart.reduce((sum, entry) => sum + entry.qty, 0);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#090605] text-white">
      {/* Site-wide Constellations, Stars, Sun, Moon, Rahu & Ketu Background */}
      <CosmicAtmosphere />

      <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />
      <main className="relative z-10 flex-1">
        <HeroSection />
        <SacredMarquee />
        <QuickCategoryStrip />
        <SacredDeitiesSection />
        <AboutAndMediaSection />
        <ServicesSection />
        <SacredMarquee items={VASTU_MARQUEE_ITEMS} reverse />
        <VastuRemediesSection />
        <StoreAndCartSection
          cart={cart}
          setCart={setCart}
          cartOpen={cartOpen}
          setCartOpen={setCartOpen}
        />
        <KnowledgeAndProcessSection />
        <NumerologyCalculator />
        <BookingAndFooter />
      </main>
    </div>
  );
}

export default App;
