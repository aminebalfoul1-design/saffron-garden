'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { FaInstagram, FaFacebookF, FaTripadvisor } from 'react-icons/fa';
import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';
import { useAppStore } from './store';
import {
  subscribeOpen,
  getOpenSnapshot,
  getOpenServerSnapshot,
  initOpenStore,
  getYearSnapshot,
  getYearServerSnapshot,
  emptySubscribe,
} from './clientStores';

const quickLinks = [
  { label: 'Home', route: 'home' as const },
  { label: 'Speisekarte', route: 'menu' as const },
  { label: 'Über uns', route: 'about' as const },
  { label: 'Kontakt', route: 'contact' as const },
];

const dayLabels: Record<string, string> = {
  monday: 'Mon',
  tuesday: 'Tue',
  wednesday: 'Wed',
  thursday: 'Thu',
  friday: 'Fri',
  saturday: 'Sat',
  sunday: 'Sun',
};

export default function Footer() {
  const { setRoute, settings } = useAppStore();
  const open = useSyncExternalStore(subscribeOpen, getOpenSnapshot, getOpenServerSnapshot);
  const year = useSyncExternalStore(emptySubscribe, getYearSnapshot, getYearServerSnapshot);

  // Initialize external stores after hydration to avoid mismatch
  useEffect(() => {
    initOpenStore();
  }, []);

  return (
    <footer style={{ backgroundColor: 'var(--color-footer-bg)', color: 'var(--color-footer-heading)' }}>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Column 1: Brand & Social */}
          <div>
            <h3 className="font-heading text-2xl font-bold" style={{ color: 'var(--color-footer-heading)' }}>
              {settings.restaurantName}
            </h3>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--color-footer-text)' }}>
              {settings.tagline}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-[999px] transition-all duration-300 hover:scale-[1.03]"
                style={{ backgroundColor: 'var(--color-footer-social)', color: 'var(--color-footer-heading)' }}
                aria-label="Instagram"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-[999px] transition-all duration-300 hover:scale-[1.03]"
                style={{ backgroundColor: 'var(--color-footer-social)', color: 'var(--color-footer-heading)' }}
                aria-label="Facebook"
              >
                <FaFacebookF size={16} />
              </a>
              <a
                href="https://tripadvisor.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-[999px] transition-all duration-300 hover:scale-[1.03]"
                style={{ backgroundColor: 'var(--color-footer-social)', color: 'var(--color-footer-heading)' }}
                aria-label="TripAdvisor"
              >
                <FaTripadvisor size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4
              className="font-heading text-lg font-bold"
              style={{ color: 'var(--color-footer-heading)' }}
            >
              Quick Links
            </h4>
            <ul className="mt-4 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.route}>
                  <button
                    onClick={() => setRoute(link.route)}
                    className="py-1 text-sm transition-all duration-300 hover:scale-[1.03]"
                    style={{ color: 'var(--color-footer-text)', minHeight: '44px' }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Hours */}
          <div>
            <h4
              className="font-heading text-lg font-bold"
              style={{ color: 'var(--color-footer-heading)' }}
            >
              Kontakt
            </h4>
            <div className="mt-4 flex flex-col gap-3">
              <div className="flex items-start gap-2.5">
                <FiMapPin size={16} className="mt-0.5 shrink-0" style={{ color: 'var(--color-primary)' }} />
                <span className="text-sm" style={{ color: 'var(--color-footer-text)' }}>
                  {settings.address}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <FiPhone size={16} className="shrink-0" style={{ color: 'var(--color-primary)' }} />
                <a
                  href={`tel:${settings.phone.replace(/\s/g, '')}`}
                  className="text-sm transition-all duration-300 hover:underline"
                  style={{ color: 'var(--color-footer-text)' }}
                >
                  {settings.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <FiMail size={16} className="shrink-0" style={{ color: 'var(--color-primary)' }} />
                <a
                  href={`mailto:${settings.email}`}
                  className="text-sm transition-all duration-300 hover:scale-[1.03]"
                  style={{ color: 'var(--color-footer-text)' }}
                >
                  {settings.email}
                </a>
              </div>
            </div>

            {/* Opening Hours with Live Indicator */}
            <div className="mt-6">
              <div className="flex items-center gap-2">
                <FiClock size={16} style={{ color: 'var(--color-primary)' }} />
                <h5 className="font-heading text-sm font-bold" style={{ color: 'var(--color-footer-heading)' }}>
                  Öffnungszeiten
                </h5>
                <span className="ml-auto flex items-center gap-1.5">
                  <span
                    className="inline-block h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: open === null ? 'var(--color-footer-text)' : open ? 'var(--color-open)' : 'var(--color-closed)',
                      boxShadow: open === null
                        ? 'none'
                        : open
                          ? '0 0 6px rgba(34,197,94,0.5)'
                          : '0 0 6px rgba(239,68,68,0.5)',
                    }}
                  />
                  <span
                    className="text-xs font-medium"
                    style={{ color: open === null ? 'var(--color-footer-text)' : open ? 'var(--color-open)' : 'var(--color-closed)' }}
                  >
                    {open === null ? '…' : open ? 'Geöffnet' : 'Geschlossen'}
                  </span>
                </span>
              </div>
              <div className="mt-2 flex flex-col gap-1">
                {Object.entries(settings.hours).map(([day, hours]) => (
                  <div
                    key={day}
                    className="flex items-center justify-between text-xs"
                    style={{ color: 'var(--color-footer-text)' }}
                  >
                    <span>{dayLabels[day] ?? day}</span>
                    <span>
                      {hours.open} – {hours.close}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        style={{ borderTop: '1px solid rgba(232,221,211,0.15)' }}
      >
        <p className="py-6 text-center text-xs" style={{ color: 'var(--color-footer-text)' }}>
          © {year || new Date().getFullYear()} {settings.restaurantName}. Alle Rechte vorbehalten.
        </p>
      </div>
    </footer>
  );
}
