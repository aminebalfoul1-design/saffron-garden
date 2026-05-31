'use client';

import { useState, useEffect } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiShoppingCart, FiMenu } from 'react-icons/fi';
import { useAppStore } from './store';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';

const navLinks = [
  { label: 'Home', route: 'home' as const },
  { label: 'Speisekarte', route: 'menu' as const },
  { label: 'Über uns', route: 'about' as const },
  { label: 'Kontakt', route: 'contact' as const },
];

export default function Navbar() {
  const { route, setRoute, cartCount, mobileMenuOpen, setMobileMenuOpen, setCartDrawerOpen, settings } =
    useAppStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const count = cartCount();

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-40 bg-white transition-all duration-300"
        style={{
          boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
          height: scrolled ? '64px' : '80px',
        }}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <button
            onClick={() => setRoute('home')}
            className="flex items-center gap-2.5 transition-all duration-300 hover:scale-[1.03]"
          >
            <div
              className="flex h-10 w-10 items-center justify-center rounded-full"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              <span className="font-heading text-lg font-bold text-white">S</span>
            </div>
            <span
              className="font-heading text-xl font-bold"
              style={{ color: 'var(--color-secondary)' }}
            >
              {settings.restaurantName}
            </span>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <button
                key={link.route}
                onClick={() => setRoute(link.route)}
                className="relative px-4 py-2 text-sm font-medium transition-all duration-300 hover:scale-[1.03]"
                style={{
                  color: route === link.route ? 'var(--color-primary)' : 'var(--color-secondary)',
                }}
              >
                {link.label}
                <span
                  className="absolute bottom-0 left-1/2 h-0.5 -translate-x-1/2 transition-all duration-300"
                  style={{
                    backgroundColor: 'var(--color-primary)',
                    width: route === link.route ? '100%' : '0%',
                  }}
                />
              </button>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* WhatsApp */}
            <a
              href={`whatsapp://send?phone=${settings.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-[999px] transition-all duration-300 hover:scale-[1.03]"
              style={{ color: 'var(--color-whatsapp)' }}
              aria-label="WhatsApp kontaktieren"
            >
              <FaWhatsapp size={22} />
            </a>

            {/* Cart */}
            <button
              onClick={() => setCartDrawerOpen(true)}
              className="relative flex h-11 w-11 items-center justify-center rounded-[999px] transition-all duration-300 hover:scale-[1.03]"
              style={{ color: 'var(--color-secondary)' }}
              aria-label="Warenkorb öffnen"
            >
              <FiShoppingCart size={20} />
              {count > 0 && (
                <span
                  className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-[999px] px-1 text-xs font-bold text-white"
                  style={{ backgroundColor: 'var(--color-primary)' }}
                >
                  {count}
                </span>
              )}
            </button>

            {/* Mobile Hamburger */}
            <button
              className="flex h-11 w-11 items-center justify-center rounded-[999px] transition-all duration-300 hover:scale-[1.03] md:hidden"
              style={{ color: 'var(--color-secondary)' }}
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Menü öffnen"
            >
              <FiMenu size={22} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Sheet Drawer */}
      <Drawer
        open={mobileMenuOpen}
        onOpenChange={(open) => setMobileMenuOpen(open)}
        direction="bottom"
      >
        <DrawerContent className="rounded-t-2xl bg-white" style={{ boxShadow: '0 -4px 32px rgba(0,0,0,0.1)' }}>
          <DrawerHeader className="border-b" style={{ borderColor: 'var(--color-border)' }}>
            <DrawerTitle className="font-heading text-lg font-bold" style={{ color: 'var(--color-secondary)' }}>
              Navigation
            </DrawerTitle>
          </DrawerHeader>
          <div className="flex flex-col gap-1 p-4">
            {navLinks.map((link) => (
              <DrawerClose asChild key={link.route}>
                <button
                  onClick={() => setRoute(link.route)}
                  className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-left font-medium transition-all duration-300 hover:scale-[1.03]"
                  style={{
                    backgroundColor: route === link.route ? 'var(--color-highlight)' : 'transparent',
                    color: route === link.route ? 'var(--color-primary)' : 'var(--color-secondary)',
                  }}
                >
                  <span
                    className="h-1 w-1 rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: route === link.route ? 'var(--color-primary)' : 'transparent',
                      width: route === link.route ? '8px' : '4px',
                      height: route === link.route ? '8px' : '4px',
                    }}
                  />
                  {link.label}
                </button>
              </DrawerClose>
            ))}
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
}
