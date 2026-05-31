'use client';

import { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import { motion, useInView } from 'framer-motion';
import { useAppStore } from './store';
import { menuCategories } from '@/data/menuData';
import { testimonials } from './data';
import {
  subscribeTodayKey,
  getTodayKeySnapshot,
  getTodayKeyServerSnapshot,
  initTodayKeyStore,
  initOpenStore,
} from './clientStores';
import { FiHeart, FiMapPin, FiClock, FiPhone } from 'react-icons/fi';
import { FaWhatsapp, FaGoogle } from 'react-icons/fa';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

function AnimatedNumber({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target]);

  return (
    <span ref={ref} className="font-heading text-3xl font-bold md:text-4xl" style={{ color: 'var(--color-primary)' }}>
      {count}{suffix}
    </span>
  );
}

export default function HomePage() {
  const { setRoute, addToCart, toggleFavorite, isFavorite, adminMenuItems, settings } = useAppStore();
  const [activeReview, setActiveReview] = useState(0);

  const popularItems = adminMenuItems.filter((item) => item.badges.includes('beliebt') && item.available).slice(0, 4);
  const displayReviews = testimonials.slice(0, 3);

  useEffect(() => {
    if (displayReviews.length <= 1) return;
    const interval = setInterval(() => {
      setActiveReview((prev) => (prev + 1) % displayReviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [displayReviews.length]);

  const todayKey = useSyncExternalStore(subscribeTodayKey, getTodayKeySnapshot, getTodayKeyServerSnapshot);

  // Initialize external stores after hydration to avoid mismatch
  useEffect(() => {
    initTodayKeyStore();
    initOpenStore();
  }, []);

  const dayLabels: Record<string, string> = {
    monday: 'Montag', tuesday: 'Dienstag', wednesday: 'Mittwoch',
    thursday: 'Donnerstag', friday: 'Freitag', saturday: 'Samstag', sunday: 'Sonntag',
  };

  return (
    <div>
      {/* ===== SECTION 1: HERO ===== */}
      <section className="relative overflow-hidden" style={{ minHeight: '80vh' }}>
        <div className="mx-auto flex min-h-[80vh] max-w-7xl flex-col-reverse items-center gap-8 px-4 py-12 sm:px-6 md:flex-row md:gap-12 md:py-0 lg:px-8 lg:gap-16">
          {/* Content - 55% */}
          <motion.div
            className="w-full md:w-[55%]"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <span
              className="inline-block rounded-[999px] px-4 py-1.5 text-sm font-semibold"
              style={{ backgroundColor: 'var(--color-highlight)', color: 'var(--color-primary)' }}
            >
              🍽️ Seit 2010 in Berlin
            </span>

            <h1
              className="mt-5 font-heading text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl"
              style={{ color: 'var(--color-text)' }}
            >
              Herzlich Willkommen
            </h1>

            <p
              className="mt-4 font-body text-lg md:text-xl"
              style={{ color: 'var(--color-text-light)' }}
            >
              Authentische Küche aus dem Mittleren Osten &amp; Asien
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => setRoute('menu')}
                className="btn-hover rounded-[999px] px-7 py-3.5 font-heading text-base font-bold text-white"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                Speisekarte ansehen
              </button>
              <button
                onClick={() => setRoute('contact')}
                className="btn-hover rounded-[999px] border-2 px-7 py-3.5 font-heading text-base font-bold"
                style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}
              >
                Tisch reservieren
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 text-sm font-body font-medium" style={{ color: 'var(--color-text-light)' }}>
              <span className="flex items-center gap-1.5">⭐ 4.8 Google</span>
              <span className="flex items-center gap-1.5">👨‍👩‍👧 Familienfreundlich</span>
              <span className="flex items-center gap-1.5">🚗 Parkplatz vorhanden</span>
            </div>
          </motion.div>

          {/* Image - 45% */}
          <motion.div
            className="w-full md:w-[45%]"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          >
            <div className="overflow-hidden rounded-3xl" style={{ boxShadow: '0 8px 40px rgba(0,0,0,0.12)' }}>
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=700&fit=crop"
                alt="Saffron Garden Restaurant"
                className="h-[340px] w-full object-cover md:h-[480px] lg:h-[540px]"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== SECTION 2: WARUM WIR? ===== */}
      <section className="py-16 md:py-24" style={{ backgroundColor: 'var(--color-highlight)' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-12 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
          >
            <h2 className="font-heading text-3xl font-bold md:text-4xl" style={{ color: 'var(--color-secondary)' }}>
              Warum wir?
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full" style={{ backgroundColor: 'var(--color-primary)' }} />
          </motion.div>

          <motion.div
            className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {[
              { icon: '🥬', title: 'Frische Zutaten', desc: 'Täglich frisch vom Markt' },
              { icon: '👨‍🍳', title: 'Hausgemacht', desc: 'Traditionelle Familienrezepte' },
              { icon: '👨‍👩‍👧', title: 'Familienportionen', desc: 'Großzügig und zum Teilen' },
              { icon: '🛵', title: 'Schnelle Lieferung', desc: 'In 30 Min. bei Ihnen' },
            ].map((f) => (
              <motion.div
                key={f.title}
                variants={fadeUp}
                className="soft-shadow rounded-2xl bg-white p-6 text-center md:p-8"
              >
                <div
                  className="mx-auto flex h-14 w-14 items-center justify-center rounded-full text-2xl md:h-16 md:w-16 md:text-3xl"
                  style={{ backgroundColor: 'var(--color-highlight)' }}
                >
                  {f.icon}
                </div>
                <h3 className="mt-4 font-heading text-base font-bold md:text-lg" style={{ color: 'var(--color-text)' }}>
                  {f.title}
                </h3>
                <p className="mt-1 text-xs md:text-sm" style={{ color: 'var(--color-text-light)' }}>
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== SECTION 3: BELIEBTE GERICHTE ===== */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-10 flex items-end justify-between"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
          >
            <div>
              <h2 className="font-heading text-3xl font-bold md:text-4xl" style={{ color: 'var(--color-secondary)' }}>
                Beliebte Gerichte
              </h2>
              <div className="mt-4 h-1 w-16 rounded-full" style={{ backgroundColor: 'var(--color-primary)' }} />
            </div>
            <button
              onClick={() => setRoute('menu')}
              className="hidden text-sm font-semibold transition-colors hover:underline md:block"
              style={{ color: 'var(--color-primary)' }}
            >
              Alle ansehen →
            </button>
          </motion.div>

          <motion.div
            className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory md:grid md:grid-cols-4 md:overflow-x-visible md:pb-0 hide-scrollbar"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {popularItems.map((item) => (
              <DishCard
                key={item.id}
                item={item}
                onAdd={() => addToCart({ id: item.id, name: item.nameDE, price: item.price, image: item.image })}
                onToggleFavorite={() => toggleFavorite(item.id)}
                isFav={isFavorite(item.id)}
              />
            ))}
          </motion.div>

          <div className="mt-6 text-center md:hidden">
            <button
              onClick={() => setRoute('menu')}
              className="text-sm font-semibold"
              style={{ color: 'var(--color-primary)' }}
            >
              Alle ansehen →
            </button>
          </div>
        </div>
      </section>

      {/* ===== SECTION 4: LIVE ORDER BANNER ===== */}
      <section className="relative overflow-hidden" style={{ backgroundColor: 'var(--color-primary)' }}>
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 1200 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,60 C200,120 400,0 600,60 C800,120 1000,0 1200,60 L1200,120 L0,120Z' fill='%23ffffff'/%3E%3C/svg%3E")`,
            backgroundSize: '1200px 120px',
            backgroundRepeat: 'repeat',
            backgroundPosition: 'bottom',
          }}
        />
        <motion.div
          className="relative mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-14 sm:flex-row sm:justify-between sm:py-16 md:px-8 lg:px-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center gap-3 sm:justify-start">
              <FaWhatsapp size={28} className="text-white" />
              <h3 className="font-heading text-2xl font-bold text-white md:text-3xl">
                Jetzt bestellen via WhatsApp
              </h3>
            </div>
            <p className="mt-2 font-body text-sm md:text-base" style={{ color: 'rgba(255,255,255,0.85)' }}>
              Wir antworten innerhalb 5 Minuten
            </p>
          </div>
          <a
            href="whatsapp://send?phone=493012345678"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-hover flex items-center gap-3 rounded-[999px] px-8 py-4 font-heading text-base font-bold text-white transition-transform hover:scale-[1.03]"
            style={{ backgroundColor: 'var(--color-whatsapp)', boxShadow: '0 4px 20px rgba(37,211,102,0.4)' }}
          >
            <FaWhatsapp size={22} />
            +49 30 1234 5678
          </a>
        </motion.div>
      </section>

      {/* ===== SECTION 5: ÜBER UNS SNIPPET ===== */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            {/* Image with floating badge */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
            >
              <div className="overflow-hidden rounded-3xl" style={{ boxShadow: '0 8px 40px rgba(0,0,0,0.1)' }}>
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop"
                  alt="Saffron Garden Restaurant"
                  className="h-[320px] w-full object-cover md:h-[420px]"
                  loading="lazy"
                />
              </div>
              <div
                className="absolute -bottom-4 -right-2 flex items-center gap-2 rounded-2xl bg-white px-5 py-3 md:-bottom-6 md:-right-4"
                style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}
              >
                <span className="text-2xl">👨‍🍳</span>
                <div>
                  <span className="font-heading text-lg font-bold" style={{ color: 'var(--color-primary)' }}>15 Jahre</span>
                  <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>Erfahrung</p>
                </div>
              </div>
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--color-primary)' }}>
                Über uns
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl" style={{ color: 'var(--color-text)' }}>
                Geschmack, der verbindet
              </h2>
              <p className="mt-5 font-body leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
                Seit 2010 bringen wir die authentischen Aromen des Mittleren Ostens und Asiens nach Berlin.
                Jedes Gericht wird mit Liebe und nach überlieferten Familienrezepten zubereitet — frisch,
                großzügig und voller Geschmack.
              </p>
              <p className="mt-3 font-body leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
                Bei uns wird jeder Gast wie Familie behandelt. Ob entspanntes Abendessen zu zweit
                oder große Familienfeier — bei Saffron Garden finden alle ihren Platz.
              </p>

              <button
                onClick={() => setRoute('about')}
                className="btn-hover mt-6 rounded-[999px] px-6 py-3 font-heading text-sm font-bold text-white"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                Unsere Geschichte →
              </button>

              {/* Animated numbers */}
              <div className="mt-8 flex gap-8 md:gap-12">
                <div>
                  <AnimatedNumber target={15} suffix="+" />
                  <p className="mt-1 text-sm" style={{ color: 'var(--color-text-light)' }}>Jahre</p>
                </div>
                <div>
                  <AnimatedNumber target={80} suffix="+" />
                  <p className="mt-1 text-sm" style={{ color: 'var(--color-text-light)' }}>Gerichte</p>
                </div>
                <div>
                  <AnimatedNumber target={200} suffix="+" />
                  <p className="mt-1 text-sm" style={{ color: 'var(--color-text-light)' }}>tägliche Gäste</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== SECTION 6: KUNDENMEINUNGEN ===== */}
      <section className="py-16 md:py-24" style={{ backgroundColor: 'var(--color-highlight)' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-12 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
          >
            <h2 className="font-heading text-3xl font-bold md:text-4xl" style={{ color: 'var(--color-secondary)' }}>
              Kundenmeinungen
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full" style={{ backgroundColor: 'var(--color-primary)' }} />
          </motion.div>

          {/* Desktop: 3 cards */}
          <motion.div
            className="hidden gap-6 md:grid md:grid-cols-3"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {displayReviews.map((review, i) => (
              <motion.div
                key={review.id}
                variants={fadeUp}
                className="soft-shadow rounded-2xl bg-white p-6"
                style={{ transform: `rotate(${(i - 1) * 1}deg)` }}
              >
                <Stars rating={review.rating} />
                <p className="mt-4 font-body text-sm italic leading-relaxed" style={{ color: 'var(--color-secondary)' }}>
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-heading text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                    {review.name}
                  </span>
                  <span className="text-xs" style={{ color: 'var(--color-text-light)' }}>{review.date}</span>
                </div>
                <div className="mt-2 flex items-center gap-1 text-xs" style={{ color: 'var(--color-text-light)' }}>
                  <FaGoogle size={10} />
                  <span>Google Bewertung</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Mobile: 1 card with dot navigation */}
          <div className="md:hidden">
            <motion.div
              className="soft-shadow rounded-2xl bg-white p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Stars rating={displayReviews[activeReview]?.rating ?? 5} />
              <p className="mt-4 font-body text-sm italic leading-relaxed" style={{ color: 'var(--color-secondary)' }}>
                &ldquo;{displayReviews[activeReview]?.text}&rdquo;
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-heading text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                  {displayReviews[activeReview]?.name}
                </span>
                <span className="text-xs" style={{ color: 'var(--color-text-light)' }}>{displayReviews[activeReview]?.date}</span>
              </div>
              <div className="mt-2 flex items-center gap-1 text-xs" style={{ color: 'var(--color-text-light)' }}>
                <FaGoogle size={10} />
                <span>Google Bewertung</span>
              </div>
            </motion.div>
            <div className="mt-4 flex justify-center gap-2">
              {displayReviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveReview(i)}
                  className="h-2 w-2 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: i === activeReview ? 'var(--color-primary)' : 'var(--color-border)',
                    transform: i === activeReview ? 'scale(1.3)' : 'scale(1)',
                  }}
                  aria-label={`Bewertung ${i + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="mt-8 text-center">
            <a
              href="https://google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:underline"
              style={{ color: 'var(--color-primary)' }}
            >
              <FaGoogle size={14} />
              Alle Bewertungen auf Google
            </a>
          </div>
        </div>
      </section>

      {/* ===== SECTION 7: ÖFFNUNGSZEITEN & STANDORT ===== */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-12 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
          >
            <h2 className="font-heading text-3xl font-bold md:text-4xl" style={{ color: 'var(--color-secondary)' }}>
              Öffnungszeiten &amp; Standort
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full" style={{ backgroundColor: 'var(--color-primary)' }} />
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Left: Hours */}
            <motion.div
              className="soft-shadow rounded-2xl bg-white p-6 md:p-8"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full"
                  style={{ backgroundColor: 'var(--color-highlight)' }}
                >
                  <FiClock size={18} style={{ color: 'var(--color-primary)' }} />
                </div>
                <h3 className="font-heading text-xl font-bold" style={{ color: 'var(--color-text)' }}>
                  Öffnungszeiten
                </h3>
              </div>
              <div className="space-y-2">
                {Object.entries(settings.hours).map(([day, hours]) => {
                  const isToday = day === todayKey;
                  return (
                    <div
                      key={day}
                      className="flex items-center justify-between rounded-xl px-4 py-2.5"
                      style={{
                        backgroundColor: isToday ? 'var(--color-primary)' : 'var(--color-bg)',
                      }}
                    >
                      <span
                        className="font-heading text-sm font-bold"
                        style={{ color: isToday ? '#ffffff' : 'var(--color-text)' }}
                      >
                        {dayLabels[day] ?? day}
                        {isToday && (
                          <span className="ml-2 text-xs font-normal opacity-80">(Heute)</span>
                        )}
                      </span>
                      <span
                        className="font-body text-sm"
                        style={{ color: isToday ? '#ffffff' : 'var(--color-text-light)' }}
                      >
                        {hours.open} – {hours.close} Uhr
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Right: Location */}
            <motion.div
              className="soft-shadow rounded-2xl bg-white p-6 md:p-8"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full"
                  style={{ backgroundColor: 'var(--color-highlight)' }}
                >
                  <FiMapPin size={18} style={{ color: 'var(--color-primary)' }} />
                </div>
                <h3 className="font-heading text-xl font-bold" style={{ color: 'var(--color-text)' }}>
                  Standort
                </h3>
              </div>

              {/* Map placeholder */}
              <div
                className="flex h-44 flex-col items-center justify-center rounded-2xl border-2 border-dashed"
                style={{ backgroundColor: 'var(--color-highlight)', borderColor: 'var(--color-border)' }}
              >
                <span className="text-3xl">📍</span>
                <p className="mt-2 font-heading text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                  {settings.address}
                </p>
                <p className="mt-0.5 text-xs" style={{ color: 'var(--color-text-light)' }}>
                  Interaktive Karte demnächst
                </p>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-3">
                  <FiMapPin size={16} style={{ color: 'var(--color-primary)' }} />
                  <span className="text-sm" style={{ color: 'var(--color-text-light)' }}>
                    {settings.address}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <FiPhone size={16} style={{ color: 'var(--color-primary)' }} />
                  <span className="text-sm" style={{ color: 'var(--color-text-light)' }}>
                    {settings.phone}
                  </span>
                </div>
              </div>

              <a
                href={`https://www.google.com/maps/search/${encodeURIComponent(settings.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hover mt-5 flex w-full items-center justify-center gap-2 rounded-[999px] py-3 font-heading text-sm font-bold text-white"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                <FiMapPin size={16} />
                Route planen
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ===== DISH CARD ===== */
function DishCard({
  item,
  onAdd,
  onToggleFavorite,
  isFav,
}: {
  item: { id: string; nameDE: string; nameOriginal: string; description: string; price: number; category: string; image: string; badges: string[] };
  onAdd: () => void;
  onToggleFavorite: () => void;
  isFav: boolean;
}) {
  const categoryInfo = menuCategories.find((c) => c.id === item.category);
  const categoryColors: Record<string, string> = {
    vorspeisen: '#f59e0b',
    hauptgerichte: '#8b5cf6',
    wraps: '#ef4444',
    reisgerichte: '#10b981',
    getraenke: '#06b6d4',
    desserts: '#ec4899',
  };
  const catColor = categoryColors[item.category] ?? '#e8622a';

  return (
    <motion.div
      className="min-w-[260px] snap-start md:min-w-0"
      variants={fadeUp}
    >
      <div className="soft-shadow overflow-hidden rounded-2xl bg-white">
        {/* Image */}
        <div className="relative overflow-hidden">
          <img
            src={item.image}
            alt={item.nameDE}
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
            loading="lazy"
          />
          {/* Favorite heart */}
          <button
            onClick={(e) => { e.stopPropagation(); onToggleFavorite(); }}
            className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm transition-transform hover:scale-110"
            aria-label="Als Favorit merken"
          >
            <FiHeart
              size={20}
              style={{ color: isFav ? 'var(--color-closed)' : 'var(--color-text-light)' }}
              fill={isFav ? 'var(--color-closed)' : 'none'}
            />
          </button>
          {/* Category tag */}
          {categoryInfo && (
            <span
              className="absolute left-3 top-3 rounded-[999px] px-3 py-1 text-xs font-bold text-white"
              style={{ backgroundColor: catColor }}
            >
              {categoryInfo.icon} {categoryInfo.name}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-heading text-base font-bold" style={{ color: 'var(--color-text)' }}>
            {item.nameDE}
          </h3>
          <p className="text-xs" style={{ color: 'var(--color-text-light)' }}>
            {item.nameOriginal}
          </p>
          <p className="mt-1.5 line-clamp-2 text-sm" style={{ color: 'var(--color-text-light)' }}>
            {item.description}
          </p>
          <div className="mt-3 flex items-center justify-between">
            <span className="font-price text-lg font-medium" style={{ color: 'var(--color-primary)' }}>
              €{item.price.toFixed(2)}
            </span>
            <button
              onClick={onAdd}
              className="btn-hover flex h-11 items-center rounded-[999px] px-5 text-xs font-bold text-white"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              Bestellen
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ===== STARS ===== */
function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className="text-base"
          style={{ color: i < rating ? 'var(--color-primary)' : 'var(--color-border)' }}
        >
          ★
        </span>
      ))}
    </div>
  );
}
