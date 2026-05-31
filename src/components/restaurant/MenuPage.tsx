'use client';

import { useState, useRef, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/components/restaurant/store';
import { menuCategories } from '@/data/menuData';
import type { MenuDish } from '@/data/menuData';
import { FiSearch, FiPlus, FiMinus, FiX, FiShoppingCart } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { MenuSkeleton } from './Skeleton';

const DELIVERY_FEE = 2.5;

export default function MenuPage() {
  const { cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount, adminMenuItems } = useAppStore();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('vorspeisen');
  const [cartOpen, setCartOpen] = useState(false);
  const [orderType, setOrderType] = useState<'abholung' | 'lieferung'>('abholung');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const navRef = useRef<HTMLDivElement>(null);

  const total = cartTotal();
  const count = cartCount();
  const finalTotal = orderType === 'lieferung' ? total + DELIVERY_FEE : total;

  const menuData = adminMenuItems.filter((d) => d.available);

  const filteredCategories = menuCategories.filter((cat) => {
    const items = menuData.filter((d) => d.category === cat.id);
    if (search.trim()) {
      return items.some(
        (d) =>
          d.nameDE.toLowerCase().includes(search.toLowerCase()) ||
          d.nameOriginal.includes(search) ||
          d.description.toLowerCase().includes(search.toLowerCase())
      );
    }
    return items.length > 0;
  });

  const getQty = (id: string) => cart.find((c) => c.id === id)?.quantity ?? 0;

  const scrollToCategory = (catId: string) => {
    setActiveCategory(catId);
    const el = sectionRefs.current[catId];
    if (el) {
      const navH = navRef.current?.offsetHeight ?? 60;
      const top = el.offsetTop - 80 - navH - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const generateWhatsAppMessage = () => {
    const lines = cart.map((c) => `${c.name} x${c.quantity} — ${(c.price * c.quantity).toFixed(2)}€`);
    const type = orderType === 'lieferung' ? 'Lieferung' : 'Abholung';
    let msg = `🍽️ *Neue Bestellung*\n\n${lines.join('\n')}\n\n`;
    msg += `📦 ${type}\n`;
    if (orderType === 'lieferung' && address) msg += `📍 Adresse: ${address}\n`;
    if (notes) msg += `💬 Anmerkungen: ${notes}\n`;
    msg += `\n💰 *Gesamt: ${finalTotal.toFixed(2)}€*`;
    return encodeURIComponent(msg);
  };

  return (
    <div style={{ backgroundColor: 'var(--color-bg)' }}>
      {/* ===== HEADER ===== */}
      <section
        className="relative flex items-end justify-center"
        style={{
          minHeight: '40vh',
          background: 'linear-gradient(135deg, #fff4ed 0%, #fde8d8 40%, #fcd9c0 100%)',
        }}
      >
        <div className="mx-auto w-full max-w-7xl px-4 pb-10 pt-8 text-center sm:px-6 lg:px-8">
          <motion.h1
            className="font-heading text-4xl font-extrabold md:text-5xl"
            style={{ color: 'var(--color-text)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Unsere Speisekarte
          </motion.h1>
          <motion.p
            className="mt-3 font-body text-base md:text-lg"
            style={{ color: 'var(--color-text-light)' }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Frisch zubereitet mit Liebe und Tradition
          </motion.p>
          <motion.div
            className="mx-auto mt-6 max-w-md"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="relative">
              <FiSearch
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2"
                size={18}
                style={{ color: 'var(--color-text-light)' }}
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Gericht suchen..."
                className="w-full rounded-[999px] border py-3.5 pl-11 pr-4 text-base outline-none transition-colors"
                style={{ borderColor: 'var(--color-border)', backgroundColor: '#ffffff', color: 'var(--color-text)' }}
                onFocus={(e) => (e.target.style.borderColor = 'var(--color-primary)')}
                onBlur={(e) => (e.target.style.borderColor = 'var(--color-border)')}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== CATEGORY NAV ===== */}
      <div
        ref={navRef}
        className="sticky top-20 z-30 border-b bg-white py-3"
        style={{ borderColor: 'var(--color-border)', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="hide-scrollbar flex gap-2 overflow-x-auto">
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => scrollToCategory(cat.id)}
                className="shrink-0 rounded-[999px] border px-5 py-2.5 text-sm font-semibold transition-all duration-200"
                style={{
                  backgroundColor: activeCategory === cat.id ? 'var(--color-primary)' : '#ffffff',
                  color: activeCategory === cat.id ? '#ffffff' : 'var(--color-text)',
                  borderColor: activeCategory === cat.id ? 'var(--color-primary)' : 'var(--color-border)',
                }}
              >
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ===== MENU SECTIONS ===== */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Suspense fallback={<MenuSkeleton />}>
          {filteredCategories.map((cat) => {
            const items = menuData.filter(
              (d) =>
                d.category === cat.id &&
                (search.trim() === '' ||
                  d.nameDE.toLowerCase().includes(search.toLowerCase()) ||
                  d.nameOriginal.includes(search) ||
                  d.description.toLowerCase().includes(search.toLowerCase()))
            );
            if (items.length === 0) return null;

            return (
              <div
                key={cat.id}
                ref={(el) => { sectionRefs.current[cat.id] = el; }}
                className="mb-12"
              >
                <div className="mb-6 flex items-center gap-4">
                  <h2 className="font-heading text-2xl font-bold" style={{ color: 'var(--color-text)' }}>
                    {cat.icon} {cat.name}
                  </h2>
                  <div className="h-px flex-1" style={{ backgroundColor: 'var(--color-border)' }} />
                </div>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
                  {items.map((dish) => (
                    <MenuItemRow
                      key={dish.id}
                      dish={dish}
                      qty={getQty(dish.id)}
                      onAdd={() => addToCart({ id: dish.id, name: dish.nameDE, price: dish.price, image: dish.image })}
                      onInc={() => addToCart({ id: dish.id, name: dish.nameDE, price: dish.price, image: dish.image })}
                      onDec={() => {
                        const q = getQty(dish.id);
                        if (q <= 1) removeFromCart(dish.id);
                        else updateQuantity(dish.id, q - 1);
                      }}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </Suspense>

        {filteredCategories.length === 0 && (
          <div className="py-20 text-center">
            <p className="font-heading text-2xl font-bold" style={{ color: 'var(--color-secondary)' }}>
              Keine Gerichte gefunden
            </p>
            <p className="mt-2 text-base" style={{ color: 'var(--color-text-light)' }}>
              Versuchen Sie einen anderen Suchbegriff
            </p>
          </div>
        )}

        {/* Allergen note */}
        <div
          className="mt-4 rounded-2xl p-4 text-center text-base"
          style={{ backgroundColor: 'var(--color-highlight)', color: 'var(--color-text-light)' }}
        >
          ℹ️ Allergene auf Anfrage. Bitte informieren Sie unser Personal.
        </div>
      </div>

      {/* ===== FLOATING CART BUTTON ===== */}
      <AnimatePresence>
        {count > 0 && !cartOpen && (
          <motion.button
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={() => setCartOpen(true)}
            className="fixed bottom-20 right-6 z-40 flex items-center gap-3 rounded-[999px] px-6 py-4 font-heading text-base font-bold text-white shadow-lg transition-transform hover:scale-[1.03] md:bottom-6"
            style={{ backgroundColor: 'var(--color-primary)', boxShadow: '0 8px 32px rgba(232,98,42,0.4)' }}
          >
            <FiShoppingCart size={20} />
            <span>{count} Artikel</span>
            <span className="font-price text-lg">€{finalTotal.toFixed(2)}</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* ===== CART PANEL (vaul Drawer for mobile) ===== */}
      <Drawer open={cartOpen} onOpenChange={setCartOpen}>
        <DrawerContent className="rounded-t-3xl bg-white md:hidden" style={{ maxHeight: '80vh' }}>
          <DrawerHeader className="border-b pb-3" style={{ borderColor: 'var(--color-border)' }}>
            <DrawerTitle className="font-heading text-lg font-bold" style={{ color: 'var(--color-secondary)' }}>
              Warenkorb ({cart.reduce((s, c) => s + c.quantity, 0)})
            </DrawerTitle>
          </DrawerHeader>
          <CartContent
            cart={cart}
            orderType={orderType}
            setOrderType={setOrderType}
            address={address}
            setAddress={setAddress}
            notes={notes}
            setNotes={setNotes}
            total={total}
            finalTotal={finalTotal}
            onClose={() => setCartOpen(false)}
            onRemove={removeFromCart}
            onUpdateQty={updateQuantity}
            onClear={clearCart}
            onAdd={(c) => addToCart({ id: c.id, name: c.name, price: c.price, image: c.image })}
            whatsappLink={`https://wa.me/493012345678?text=${generateWhatsAppMessage()}`}
          />
        </DrawerContent>
      </Drawer>

      {/* Desktop: right sidebar */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-50 hidden bg-black/40 md:block"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
            />
            <motion.div
              className="fixed right-0 top-0 z-50 hidden h-full w-96 flex-col bg-white md:flex"
              style={{ boxShadow: '-4px 0 24px rgba(0,0,0,0.1)' }}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            >
              <CartContent
                cart={cart}
                orderType={orderType}
                setOrderType={setOrderType}
                address={address}
                setAddress={setAddress}
                notes={notes}
                setNotes={setNotes}
                total={total}
                finalTotal={finalTotal}
                onClose={() => setCartOpen(false)}
                onRemove={removeFromCart}
                onUpdateQty={updateQuantity}
                onClear={clearCart}
                onAdd={(c) => addToCart({ id: c.id, name: c.name, price: c.price, image: c.image })}
                whatsappLink={`https://wa.me/493012345678?text=${generateWhatsAppMessage()}`}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ===== MENU ITEM ROW ===== */
function MenuItemRow({
  dish,
  qty,
  onAdd,
  onInc,
  onDec,
}: {
  dish: MenuDish;
  qty: number;
  onAdd: () => void;
  onInc: () => void;
  onDec: () => void;
}) {
  const badgeMap: Record<string, { label: string; color: string }> = {
    scharf: { label: '🌶️ Scharf', color: '#fef2f2' },
    vegan: { label: '🌱 Vegan', color: '#f0fdf4' },
    beliebt: { label: '⭐ Beliebt', color: '#fffbeb' },
    halal: { label: '🍖 Halal', color: '#eff6ff' },
    vegetarisch: { label: '🥬 Vegetarisch', color: '#f0fdf4' },
  };

  return (
    <motion.div
      className="flex items-center gap-4 rounded-2xl bg-white p-3 md:p-4"
      style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35 }}
    >
      <img
        src={dish.image}
        alt={dish.nameDE}
        className="h-20 w-20 shrink-0 rounded-xl object-cover"
        loading="lazy"
      />
      <div className="min-w-0 flex-1">
        <h3 className="font-heading text-base font-bold leading-tight" style={{ color: 'var(--color-text)' }}>
          {dish.nameDE}
        </h3>
        <p className="text-base" style={{ color: 'var(--color-text-light)' }}>
          {dish.nameOriginal}
        </p>
        <p className="mt-1 line-clamp-2 text-base leading-relaxed" style={{ color: 'var(--color-text-light)' }}>
          {dish.description}
        </p>
        {dish.badges.length > 0 && (
          <div className="mt-1.5 flex flex-wrap gap-1">
            {dish.badges.map((b) => {
              const info = badgeMap[b];
              return info ? (
                <span
                  key={b}
                  className="rounded-[999px] px-2 py-0.5 text-xs font-semibold"
                  style={{ backgroundColor: info.color, color: 'var(--color-text)' }}
                >
                  {info.label}
                </span>
              ) : null;
            })}
          </div>
        )}
      </div>
      <div className="flex shrink-0 flex-col items-end gap-2">
        <span className="font-price text-base font-medium" style={{ color: 'var(--color-primary)' }}>
          €{dish.price.toFixed(2)}
        </span>
        {qty === 0 ? (
          <button
            onClick={onAdd}
            className="btn-hover flex h-11 w-11 items-center justify-center rounded-full text-white"
            style={{ backgroundColor: 'var(--color-primary)' }}
            aria-label="Hinzufügen"
          >
            <FiPlus size={18} />
          </button>
        ) : (
          <div className="flex items-center gap-1.5">
            <button
              onClick={onDec}
              className="flex h-11 w-11 items-center justify-center rounded-full border transition-transform hover:scale-105"
              style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}
              aria-label="Weniger"
            >
              <FiMinus size={16} />
            </button>
            <span className="font-heading w-6 text-center text-base font-bold" style={{ color: 'var(--color-text)' }}>
              {qty}
            </span>
            <button
              onClick={onInc}
              className="flex h-11 w-11 items-center justify-center rounded-full text-white transition-transform hover:scale-105"
              style={{ backgroundColor: 'var(--color-primary)' }}
              aria-label="Mehr"
            >
              <FiPlus size={16} />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

/* ===== CART CONTENT ===== */
function CartContent({
  cart,
  orderType,
  setOrderType,
  address,
  setAddress,
  notes,
  setNotes,
  total,
  finalTotal,
  onClose,
  onRemove,
  onUpdateQty,
  onClear,
  onAdd,
  whatsappLink,
}: {
  cart: { id: string; name: string; price: number; image: string; quantity: number }[];
  orderType: 'abholung' | 'lieferung';
  setOrderType: (t: 'abholung' | 'lieferung') => void;
  address: string;
  setAddress: (a: string) => void;
  notes: string;
  setNotes: (n: string) => void;
  total: number;
  finalTotal: number;
  onClose: () => void;
  onRemove: (id: string) => void;
  onUpdateQty: (id: string, q: number) => void;
  onClear: () => void;
  onAdd: (item: { id: string; name: string; price: number; image: string }) => void;
  whatsappLink: string;
}) {
  return (
    <>
      {/* Header (desktop only — mobile header is in DrawerHeader) */}
      <div className="hidden items-center justify-between border-b px-5 py-4 md:flex" style={{ borderColor: 'var(--color-border)' }}>
        <h2 className="font-heading text-lg font-bold" style={{ color: 'var(--color-secondary)' }}>
          Warenkorb ({cart.reduce((s, c) => s + c.quantity, 0)})
        </h2>
        <button onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-gray-100">
          <FiX size={20} style={{ color: 'var(--color-text-light)' }} />
        </button>
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto px-5 py-3" style={{ maxHeight: '40vh' }}>
        {cart.length === 0 ? (
          <div className="py-12 text-center">
            <FiShoppingCart size={40} className="mx-auto" style={{ color: 'var(--color-border)' }} />
            <p className="mt-3 font-heading font-bold" style={{ color: 'var(--color-secondary)' }}>
              Warenkorb ist leer
            </p>
            <p className="text-sm" style={{ color: 'var(--color-text-light)' }}>
              Fügen Sie Gerichte hinzu
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {cart.map((c) => (
              <div key={c.id} className="flex items-center gap-3 rounded-xl p-2.5" style={{ backgroundColor: 'var(--color-bg)' }}>
                <img src={c.image} alt={c.name} className="h-12 w-12 shrink-0 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="font-heading text-sm font-bold truncate" style={{ color: 'var(--color-text)' }}>{c.name}</p>
                  <p className="font-price text-sm" style={{ color: 'var(--color-primary)' }}>€{(c.price * c.quantity).toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => c.quantity <= 1 ? onRemove(c.id) : onUpdateQty(c.id, c.quantity - 1)}
                    className="flex h-11 w-11 items-center justify-center rounded-full border transition-transform hover:scale-105"
                    style={{ borderColor: 'var(--color-primary)', color: 'var(--color-primary)' }}
                    aria-label="Weniger"
                  >
                    <FiMinus size={14} />
                  </button>
                  <span className="font-heading w-6 text-center text-base font-bold" style={{ color: 'var(--color-text)' }}>{c.quantity}</span>
                  <button
                    onClick={() => onAdd({ id: c.id, name: c.name, price: c.price, image: c.image })}
                    className="flex h-11 w-11 items-center justify-center rounded-full text-white transition-transform hover:scale-105"
                    style={{ backgroundColor: 'var(--color-primary)' }}
                    aria-label="Mehr"
                  >
                    <FiPlus size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      {cart.length > 0 && (
        <div className="border-t px-5 py-4" style={{ borderColor: 'var(--color-border)' }}>
          {/* Special instructions */}
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Besondere Wünsche oder Anmerkungen..."
            rows={2}
            className="mb-3 w-full rounded-xl border px-3 py-2.5 text-base outline-none resize-none transition-colors"
            style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)', backgroundColor: 'var(--color-bg)' }}
            onFocus={(e) => (e.target.style.borderColor = 'var(--color-primary)')}
            onBlur={(e) => (e.target.style.borderColor = 'var(--color-border)')}
          />

          {/* Order type toggle */}
          <div className="mb-3 flex rounded-[999px] border p-1" style={{ borderColor: 'var(--color-border)' }}>
            {(['abholung', 'lieferung'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setOrderType(t)}
                className="flex-1 rounded-[999px] py-2.5 text-sm font-semibold transition-all"
                style={{
                  backgroundColor: orderType === t ? 'var(--color-primary)' : 'transparent',
                  color: orderType === t ? '#ffffff' : 'var(--color-text-light)',
                }}
              >
                {t === 'abholung' ? '📦 Abholung' : '🛵 Lieferung'}
              </button>
            ))}
          </div>

          {/* Address input */}
          {orderType === 'lieferung' && (
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Lieferadresse eingeben..."
              className="mb-3 w-full rounded-xl border px-3 py-3 text-base outline-none transition-colors"
              style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)', backgroundColor: 'var(--color-bg)' }}
              onFocus={(e) => (e.target.style.borderColor = 'var(--color-primary)')}
              onBlur={(e) => (e.target.style.borderColor = 'var(--color-border)')}
            />
          )}

          {/* Totals */}
          <div className="mb-3 space-y-1 text-base">
            <div className="flex justify-between" style={{ color: 'var(--color-text-light)' }}>
              <span>Zwischensumme</span>
              <span className="font-price">€{total.toFixed(2)}</span>
            </div>
            {orderType === 'lieferung' && (
              <div className="flex justify-between" style={{ color: 'var(--color-text-light)' }}>
                <span>Liefergebühr</span>
                <span className="font-price">€{DELIVERY_FEE.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between border-t pt-2" style={{ borderColor: 'var(--color-border)' }}>
              <span className="font-heading font-bold" style={{ color: 'var(--color-text)' }}>Gesamt</span>
              <span className="font-price text-xl font-medium" style={{ color: 'var(--color-primary)' }}>€{finalTotal.toFixed(2)}</span>
            </div>
          </div>

          {/* WhatsApp order button */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onClear()}
            className="btn-hover flex w-full items-center justify-center gap-2 rounded-[999px] py-3.5 font-heading text-base font-bold text-white"
            style={{ backgroundColor: 'var(--color-whatsapp)', boxShadow: '0 4px 16px rgba(37,211,102,0.3)' }}
          >
            <FaWhatsapp size={20} />
            Via WhatsApp bestellen
          </a>

          <button
            onClick={onClear}
            className="mt-2 w-full py-2 text-center text-sm transition-colors hover:text-red-500"
            style={{ color: 'var(--color-text-light)' }}
          >
            Warenkorb leeren
          </button>
        </div>
      )}
    </>
  );
}
