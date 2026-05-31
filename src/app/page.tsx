'use client';

import { lazy, Suspense, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from '@/components/restaurant/store';
import { StoreHydration } from '@/components/restaurant/hydration';
import Navbar from '@/components/restaurant/Navbar';
import Footer from '@/components/restaurant/Footer';
import { FaWhatsapp } from 'react-icons/fa';

const HomePage = lazy(() => import('@/components/restaurant/HomePage'));
const MenuPage = lazy(() => import('@/components/restaurant/MenuPage'));
const AboutPage = lazy(() => import('@/components/restaurant/AboutPage'));
const ContactPage = lazy(() => import('@/components/restaurant/ContactPage'));
const AdminLoginPage = lazy(() => import('@/components/restaurant/AdminLoginPage'));
const AdminPanel = lazy(() => import('@/components/restaurant/AdminPanel'));

const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.4, ease: 'easeOut' as const },
};

const pageMeta: Record<string, { title: string; description: string }> = {
  home: {
    title: 'Willkommen | Saffron Garden',
    description: 'Authentische Küche aus dem Mittleren Osten & Asien in Berlin. Familienrestaurant mit frischen Zutaten und traditionellen Rezepten.',
  },
  menu: {
    title: 'Speisekarte | Saffron Garden',
    description: 'Entdecken Sie unsere Speisekarte: Vorspeisen, Hauptgerichte, Wraps, Reisgerichte, Getränke und Desserts. Frisch zubereitet mit Liebe.',
  },
  about: {
    title: 'Über uns | Saffron Garden',
    description: 'Unsere Geschichte: Seit 2010 bringen wir authentische Aromen des Mittleren Ostens und Asiens nach Berlin. Lernen Sie unser Team kennen.',
  },
  contact: {
    title: 'Kontakt | Saffron Garden',
    description: 'Kontaktieren Sie Saffron Garden für Reservierungen, Bestellungen oder Fragen. Telefon, WhatsApp, E-Mail — wir sind für Sie da.',
  },
  'admin-login': {
    title: 'Admin Anmeldung | Saffron Garden',
    description: 'Admin-Bereich von Saffron Garden.',
  },
  admin: {
    title: 'Admin Panel | Saffron Garden',
    description: 'Admin-Bereich von Saffron Garden.',
  },
};

function PageSkeleton() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-t-transparent" style={{ borderColor: 'var(--color-border)', borderTopColor: 'var(--color-primary)' }} />
        <p className="font-body text-base" style={{ color: 'var(--color-text-light)' }}>Seite wird geladen…</p>
      </div>
    </div>
  );
}

function WhatsAppFAB() {
  const whatsapp = useAppStore((s) => s.settings.whatsapp);
  return (
    <a
      href={`whatsapp://send?phone=${whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-40 flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-transform duration-300 hover:scale-110 md:bottom-6 md:right-6 md:left-auto"
      style={{ backgroundColor: 'var(--color-whatsapp)' }}
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={26} className="text-white" />
    </a>
  );
}

function SeoHead() {
  const route = useAppStore((s) => s.route);
  const settings = useAppStore((s) => s.settings);

  const meta = pageMeta[route] ?? pageMeta.home;

  useEffect(() => {
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute('content', meta.description);
    } else {
      const newDesc = document.createElement('meta');
      newDesc.name = 'description';
      newDesc.content = meta.description;
      document.head.appendChild(newDesc);
    }
  }, [meta.title, meta.description]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://saffrongarden.de',
    name: settings.restaurantName,
    description: settings.tagline,
    telephone: settings.phone,
    email: settings.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Musterstraße 42',
      addressLocality: 'Berlin',
      postalCode: '10115',
      addressCountry: 'DE',
    },
    openingHoursSpecification: Object.entries(settings.hours).map(([day, hours]) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: day.charAt(0).toUpperCase() + day.slice(1),
      opens: hours.open,
      closes: hours.close,
    })),
    servesCuisine: ['Arabic', 'Turkish', 'Asian'],
    priceRange: '€€',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

function AppContent() {
  const route = useAppStore((s) => s.route);
  const isAdminAuthenticated = useAppStore((s) => s.isAdminAuthenticated);

  const showFooter = !['admin', 'admin-login'].includes(route);

  const renderPage = () => {
    if (route === 'admin' && !isAdminAuthenticated) {
      return <AdminLoginPage />;
    }

    switch (route) {
      case 'home':
        return <HomePage />;
      case 'menu':
        return <MenuPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'admin-login':
        return <AdminLoginPage />;
      case 'admin':
        return isAdminAuthenticated ? <AdminPanel /> : <AdminLoginPage />;
      default:
        return <HomePage />;
    }
  };

  const isFullPage = ['admin', 'admin-login'].includes(route);

  return (
    <div className="flex min-h-screen flex-col" style={{ backgroundColor: 'var(--color-bg)' }}>
      {!isFullPage && <Navbar />}
      <main
        className="flex-1"
        style={{ paddingTop: isFullPage ? 0 : '80px' }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={pageTransition.initial}
            animate={pageTransition.animate}
            exit={pageTransition.exit}
            transition={pageTransition.transition}
          >
            <Suspense fallback={<PageSkeleton />}>
              {renderPage()}
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      {showFooter && <Footer />}
      {!isFullPage && <WhatsAppFAB />}
    </div>
  );
}

export default function Home() {
  return (
    <StoreHydration>
      <SeoHead />
      <AppContent />
    </StoreHydration>
  );
}
