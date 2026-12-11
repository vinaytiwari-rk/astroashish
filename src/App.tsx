import { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import CosmicAtmosphere from './components/CosmicAtmosphere';
import HeroSection from './components/HeroSection';
import PanchangWidget from './components/PanchangWidget';
import SacredMarquee from './components/SacredMarquee';
import QuickCategoryStrip from './components/QuickCategoryStrip';
import SacredDeitiesSection from './components/SacredDeitiesSection';
import AboutAndMediaSection from './components/AboutAndMediaSection';
import ServicesSection from './components/ServicesSection';
import StoreAndCartSection, { type CartEntry } from './components/StoreAndCartSection';
import VastuRemediesSection from './components/VastuRemediesSection';
import GalleryAndSocialFeedSection from './components/GalleryAndSocialFeedSection';
import KnowledgeAndProcessSection from './components/KnowledgeAndProcessSection';
import NumerologyCalculator from './components/NumerologyCalculator';
import BookingAndFooter from './components/BookingAndFooter';
import { useSiteData } from './hooks/useSiteData';

const AdminDashboard = lazy(() => import('./components/AdminDashboard'));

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
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [isAdminRoute, setIsAdminRoute] = useState(
    () => window.location.pathname === '/admin' || window.location.hash === '#admin'
  );

  const {
    paintings,
    storeProducts,
    services,
    testimonials,
    galleryPhotos,
    socialPosts,
    articles,
    siteSettings,
    refresh,
  } = useSiteData();

  useEffect(() => {
    const onNav = () => {
      setIsAdminRoute(
        window.location.pathname === '/admin' || window.location.hash === '#admin'
      );
    };
    window.addEventListener('popstate', onNav);
    window.addEventListener('hashchange', onNav);
    return () => {
      window.removeEventListener('popstate', onNav);
      window.removeEventListener('hashchange', onNav);
    };
  }, []);

  if (isAdminRoute) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#090605] text-[#FDE68A] flex items-center justify-center font-serif text-xl">
            Loading Admin Studio...
          </div>
        }
      >
        <AdminDashboard
          paintings={paintings}
          storeProducts={storeProducts}
          services={services}
          testimonials={testimonials}
          galleryPhotos={galleryPhotos}
          socialPosts={socialPosts}
          articles={articles}
          siteSettings={siteSettings}
          onRefresh={refresh}
          onExit={() => {
            window.history.pushState({}, '', '/');
            setIsAdminRoute(false);
          }}
        />
      </Suspense>
    );
  }

  const visiblePaintings = paintings.filter((p) => p.isVisible !== false);
  const visibleStore = storeProducts.filter((p) => p.isVisible !== false);
  const visibleServices = services.filter((s) => s.isVisible !== false);
  const visibleGallery = galleryPhotos.filter((g) => g.isVisible !== false);
  const visibleSocial = socialPosts.filter((sp) => sp.isVisible !== false);
  const visibleArticles = articles.filter((a) => a.isVisible !== false);
  const cartCount = cart.reduce((sum, entry) => sum + entry.qty, 0);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#090605] text-white">
      <CosmicAtmosphere />

      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        marqueeText={siteSettings.marqueeText}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'hi' : 'en'))}
      />
      <main className="relative z-10 flex-1">
        <HeroSection siteSettings={siteSettings} lang={lang} />
        <PanchangWidget />
        <SacredMarquee />
        {siteSettings.showQuickStrip && <QuickCategoryStrip />}
        {siteSettings.showDeities && <SacredDeitiesSection />}
        {(siteSettings.showAbout || siteSettings.showTestimonials) && (
          <AboutAndMediaSection
            testimonials={testimonials}
            showAbout={siteSettings.showAbout}
            showTestimonials={siteSettings.showTestimonials}
            philosophyQuote={siteSettings.philosophyQuote}
            gurujiPhotoUrl={siteSettings.gurujiPhotoUrl}
          />
        )}
        {siteSettings.showServices && <ServicesSection services={visibleServices} />}
        {(siteSettings.showPaintings || siteSettings.showCustomRoom) && (
          <>
            <SacredMarquee items={VASTU_MARQUEE_ITEMS} reverse />
            <VastuRemediesSection
              paintings={visiblePaintings}
              showPaintings={siteSettings.showPaintings}
              showCustomRoom={siteSettings.showCustomRoom}
            />
          </>
        )}
        {siteSettings.showStore && (
          <StoreAndCartSection
            products={visibleStore}
            cart={cart}
            setCart={setCart}
            cartOpen={cartOpen}
            setCartOpen={setCartOpen}
          />
        )}
        {(siteSettings.showGallery || siteSettings.showSocialFeed) && (
          <GalleryAndSocialFeedSection
            galleryPhotos={visibleGallery}
            socialPosts={visibleSocial}
            showGallery={siteSettings.showGallery}
            showSocialFeed={siteSettings.showSocialFeed}
            youtubeChannelId={siteSettings.youtubeChannelId}
            instagramFeedUrl={siteSettings.instagramFeedUrl}
          />
        )}
        {siteSettings.showKnowledge && <KnowledgeAndProcessSection articles={visibleArticles} />}
        {siteSettings.showTools && <NumerologyCalculator />}
        {siteSettings.showBooking && <BookingAndFooter />}
      </main>
    </div>
  );
}

export default App;
