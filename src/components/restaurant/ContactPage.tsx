'use client';

import { motion } from 'framer-motion';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { useAppStore } from './store';
import {
  subscribeOpen,
  getOpenSnapshot,
  getOpenServerSnapshot,
  subscribeTodayKey,
  getTodayKeySnapshot,
  getTodayKeyServerSnapshot,
  initOpenStore,
  initTodayKeyStore,
} from './clientStores';
import { FaWhatsapp } from 'react-icons/fa';
import { FiMapPin, FiPhone, FiMail, FiClock, FiCheck } from 'react-icons/fi';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const dayLabels: Record<string, string> = {
  monday: 'Montag',
  tuesday: 'Dienstag',
  wednesday: 'Mittwoch',
  thursday: 'Donnerstag',
  friday: 'Freitag',
  saturday: 'Samstag',
  sunday: 'Sonntag',
};

export default function ContactPage() {
  const { addMessage, settings } = useAppStore();
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  // Use useSyncExternalStore to avoid hydration mismatch
  const open = useSyncExternalStore(subscribeOpen, getOpenSnapshot, getOpenServerSnapshot);
  const todayKey = useSyncExternalStore(subscribeTodayKey, getTodayKeySnapshot, getTodayKeyServerSnapshot);

  // Initialize external stores after hydration
  useEffect(() => {
    initOpenStore();
    initTodayKeyStore();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    // Simulate sending delay
    setTimeout(() => {
      addMessage({
        name: form.name,
        email: form.email,
        phone: form.phone,
        message: form.message,
      });
      setSending(false);
      setSubmitted(true);
    }, 1200);
  };

  const inputStyle = (hasFocus?: boolean) => ({
    borderColor: '#e8ddd3',
    color: '#2d2416',
    backgroundColor: '#fdfaf6',
  });

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderColor = '#e8622a';
    e.target.style.boxShadow = '0 0 0 3px rgba(232, 98, 42, 0.15)';
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderColor = '#e8ddd3';
    e.target.style.boxShadow = 'none';
  };

  return (
    <div style={{ backgroundColor: '#fdfaf6' }}>
      {/* ===== PAGE HEADER ===== */}
      <section className="py-16" style={{ backgroundColor: '#fff4ed' }}>
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.h1
            className="font-heading text-4xl font-bold md:text-5xl"
            style={{ color: '#2d2416' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Kontakt
          </motion.h1>
          <motion.p
            className="mt-4 font-body text-lg"
            style={{ color: '#7a6652' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Wir freuen uns auf Ihre Nachricht
          </motion.p>
          <motion.div
            className="mx-auto mt-4 h-1 w-16 rounded-full"
            style={{ backgroundColor: '#e8622a' }}
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </div>
      </section>

      {/* ===== CONTACT INFO + FORM ===== */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2">
            {/* Left Column — Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
            >
              <div className="soft-shadow rounded-2xl bg-white p-8">
                <h2
                  className="font-heading text-2xl font-bold"
                  style={{ color: '#2d2416' }}
                >
                  Kontaktinformationen
                </h2>
                <div
                  className="mt-2 h-1 w-12 rounded-full"
                  style={{ backgroundColor: '#e8622a' }}
                />

                <div className="mt-8 space-y-5">
                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg"
                      style={{ backgroundColor: '#fff4ed' }}
                    >
                      📍
                    </div>
                    <div>
                      <p className="font-heading text-sm font-bold" style={{ color: '#2d2416' }}>
                        Adresse
                      </p>
                      <p className="mt-0.5 font-body text-sm" style={{ color: '#7a6652' }}>
                        {settings.address}
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg"
                      style={{ backgroundColor: '#fff4ed' }}
                    >
                      📞
                    </div>
                    <div>
                      <p className="font-heading text-sm font-bold" style={{ color: '#2d2416' }}>
                        Telefon
                      </p>
                      <a
                        href={`tel:${settings.phone.replace(/\s/g, '')}`}
                        className="mt-0.5 font-body text-sm transition-colors hover:underline"
                        style={{ color: '#e8622a' }}
                      >
                        {settings.phone}
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-4">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg"
                      style={{ backgroundColor: '#f0fdf4' }}
                    >
                      💬
                    </div>
                    <div className="flex-1">
                      <p className="font-heading text-sm font-bold" style={{ color: '#2d2416' }}>
                        WhatsApp
                      </p>
                      <p className="mt-0.5 font-body text-sm" style={{ color: '#7a6652' }}>
                        Schnell & einfach bestellen
                      </p>
                      <a
                        href={`https://wa.me/${settings.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-hover mt-2 inline-flex items-center gap-2 rounded-[999px] px-5 py-2 font-heading text-sm font-bold text-white"
                        style={{ backgroundColor: '#25D366' }}
                      >
                        <FaWhatsapp size={16} />
                        WhatsApp öffnen
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg"
                      style={{ backgroundColor: '#fff4ed' }}
                    >
                      📧
                    </div>
                    <div>
                      <p className="font-heading text-sm font-bold" style={{ color: '#2d2416' }}>
                        E-Mail
                      </p>
                      <a
                        href={`mailto:${settings.email}`}
                        className="mt-0.5 font-body text-sm transition-colors hover:underline"
                        style={{ color: '#e8622a' }}
                      >
                        {settings.email}
                      </a>
                    </div>
                  </div>

                  {/* Working Hours */}
                  <div className="flex items-start gap-4">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg"
                      style={{ backgroundColor: '#fff4ed' }}
                    >
                      🕐
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-heading text-sm font-bold" style={{ color: '#2d2416' }}>
                          Öffnungszeiten
                        </p>
                        <span className="flex items-center gap-1">
                          <span
                            className="inline-block h-2 w-2 rounded-full"
                            style={{
                              backgroundColor: open === null ? 'var(--color-footer-text)' : open ? 'var(--color-open)' : 'var(--color-closed)',
                              boxShadow: open === null
                                ? 'none'
                                : open
                                  ? '0 0 6px rgba(34,197,94,0.4)'
                                  : 'none',
                            }}
                          />
                          <span
                            className="text-xs font-semibold"
                            style={{ color: open === null ? 'var(--color-footer-text)' : open ? 'var(--color-open)' : 'var(--color-closed)' }}
                          >
                            {open === null ? '…' : open ? 'Geöffnet' : 'Geschlossen'}
                          </span>
                        </span>
                      </div>
                      <div className="mt-2 space-y-1">
                        {Object.entries(settings.hours).map(([day, hours]) => {
                          const isToday = day === todayKey;
                          return (
                            <div
                              key={day}
                              className="flex items-center justify-between rounded-lg px-3 py-1.5 text-sm"
                              style={{
                                backgroundColor: isToday ? '#e8622a' : 'transparent',
                              }}
                            >
                              <span
                                className="font-body text-xs font-semibold"
                                style={{ color: isToday ? '#ffffff' : '#7a6652' }}
                              >
                                {dayLabels[day] ?? day}
                                {isToday && (
                                  <span className="ml-1 text-[10px] font-normal opacity-80">
                                    (Heute)
                                  </span>
                                )}
                              </span>
                              <span
                                className="font-body text-xs"
                                style={{ color: isToday ? '#ffffff' : '#7a6652' }}
                              >
                                {hours.open} – {hours.close} Uhr
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column — Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
            >
              <div className="soft-shadow rounded-2xl bg-white p-8">
                <h2
                  className="font-heading text-2xl font-bold"
                  style={{ color: '#2d2416' }}
                >
                  Nachricht senden
                </h2>
                <div
                  className="mt-2 h-1 w-12 rounded-full"
                  style={{ backgroundColor: '#e8622a' }}
                />

                {submitted ? (
                  <motion.div
                    className="mt-8 flex flex-col items-center rounded-2xl py-12 text-center"
                    style={{ backgroundColor: '#f0fdf4' }}
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.5, type: 'spring' }}
                  >
                    <div
                      className="flex h-16 w-16 items-center justify-center rounded-full"
                      style={{ backgroundColor: '#dcfce7' }}
                    >
                      <FiCheck size={28} style={{ color: '#16a34a' }} />
                    </div>
                    <h3
                      className="mt-5 font-heading text-xl font-bold"
                      style={{ color: '#2d2416' }}
                    >
                      Vielen Dank!
                    </h3>
                    <p
                      className="mt-2 font-body text-sm"
                      style={{ color: '#7a6652' }}
                    >
                      Ihre Nachricht wurde gesendet. Wir antworten schnellstmöglich.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: '', email: '', phone: '', message: '' });
                      }}
                      className="btn-hover mt-6 rounded-[999px] px-6 py-2.5 font-heading text-sm font-bold text-white"
                      style={{ backgroundColor: '#e8622a' }}
                    >
                      Neue Nachricht
                    </button>
                  </motion.div>
                ) : (
                  <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1.5 block font-body text-sm font-semibold"
                        style={{ color: '#2d2416' }}
                      >
                        Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Ihr vollständiger Name"
                        className="w-full rounded-xl border px-4 py-3 font-body text-sm outline-none transition-all duration-200"
                        style={inputStyle()}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block font-body text-sm font-semibold"
                        style={{ color: '#2d2416' }}
                      >
                        E-Mail *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="ihre@email.de"
                        className="w-full rounded-xl border px-4 py-3 font-body text-sm outline-none transition-all duration-200"
                        style={inputStyle()}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                      />
                    </div>

                    {/* Telefon */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block font-body text-sm font-semibold"
                        style={{ color: '#2d2416' }}
                      >
                        Telefon
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+49 123 456 7890"
                        className="w-full rounded-xl border px-4 py-3 font-body text-sm outline-none transition-all duration-200"
                        style={inputStyle()}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                      />
                    </div>

                    {/* Nachricht */}
                    <div>
                      <label
                        htmlFor="message"
                        className="mb-1.5 block font-body text-sm font-semibold"
                        style={{ color: '#2d2416' }}
                      >
                        Nachricht *
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Wie können wir Ihnen helfen?"
                        className="w-full resize-none rounded-xl border px-4 py-3 font-body text-sm outline-none transition-all duration-200"
                        style={inputStyle()}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={sending}
                      className="btn-hover flex w-full items-center justify-center gap-2 rounded-[999px] py-3.5 font-heading text-base font-bold text-white transition-all disabled:opacity-70"
                      style={{ backgroundColor: '#e8622a' }}
                    >
                      {sending ? (
                        <>
                          <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Wird gesendet…
                        </>
                      ) : (
                        'Nachricht senden'
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== MAP SECTION ===== */}
      <section className="py-16 md:py-24" style={{ backgroundColor: '#fff4ed' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="font-heading text-3xl font-bold md:text-4xl"
              style={{ color: '#6b4f3a' }}
            >
              So finden Sie uns
            </h2>
            <div
              className="mx-auto mt-4 h-1 w-16 rounded-full"
              style={{ backgroundColor: '#e8622a' }}
            />
          </motion.div>

          <motion.div
            className="overflow-hidden rounded-2xl"
            style={{ boxShadow: '0 4px 24px rgba(0, 0, 0, 0.08)' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {settings.mapsEmbedUrl ? (
              // Google Maps embed URL configured in admin settings
              <iframe
                src={settings.mapsEmbedUrl}
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Standort Saffron Garden"
              />
            ) : (
              <div
                className="flex h-[400px] flex-col items-center justify-center rounded-2xl border-2 border-dashed"
                style={{ backgroundColor: '#ffffff', borderColor: '#e8ddd3' }}
              >
                <FiMapPin size={48} style={{ color: '#e8ddd3' }} />
                <p
                  className="mt-4 font-heading text-lg font-bold"
                  style={{ color: '#2d2416' }}
                >
                  {settings.address}
                </p>
                <p
                  className="mt-1 font-body text-sm"
                  style={{ color: '#7a6652' }}
                >
                  Interaktive Karte wird demnächst verfügbar sein
                </p>
                <a
                  href={`https://www.google.com/maps/search/${encodeURIComponent(settings.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hover mt-4 inline-flex items-center gap-2 rounded-[999px] px-6 py-2.5 font-heading text-sm font-bold text-white"
                  style={{ backgroundColor: '#e8622a' }}
                >
                  <FiMapPin size={16} />
                  Route planen
                </a>
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
