'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { useAppStore } from './store';
import { menuCategories } from '@/data/menuData';
import type { MenuDish } from '@/data/menuData';
import {
  FiLogOut,
  FiHome,
  FiBookOpen,
  FiMail,
  FiSettings,
  FiEdit,
  FiTrash2,
  FiPlus,
  FiCheck,
  FiX,
  FiChevronDown,
  FiChevronUp,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

type AdminTab = 'dashboard' | 'speisekarte' | 'nachrichten' | 'einstellungen';

const sidebarItems: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <FiHome size={18} /> },
  { id: 'speisekarte', label: 'Speisekarte', icon: <FiBookOpen size={18} /> },
  { id: 'nachrichten', label: 'Nachrichten', icon: <FiMail size={18} /> },
  { id: 'einstellungen', label: 'Einstellungen', icon: <FiSettings size={18} /> },
];

const badgeOptions: { id: MenuDish['badges'][number]; label: string }[] = [
  { id: 'scharf', label: '🌶️ Scharf' },
  { id: 'vegan', label: '🌱 Vegan' },
  { id: 'beliebt', label: '⭐ Beliebt' },
  { id: 'halal', label: '🍖 Halal' },
  { id: 'vegetarisch', label: '🥬 Vegetarisch' },
];

const emptyDish: Omit<MenuDish, 'id'> = {
  nameDE: '',
  nameOriginal: '',
  description: '',
  price: 0,
  category: 'vorspeisen',
  image: '',
  badges: [],
  available: true,
};

export default function AdminPanel() {
  const {
    logoutAdmin,
    setRoute,
    adminMenuItems,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    messages,
    toggleMessageRead,
    deleteMessage,
    settings,
    updateSettings,
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuDish | null>(null);
  const [form, setForm] = useState<Omit<MenuDish, 'id'>>(emptyDish);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [expandedMsg, setExpandedMsg] = useState<string | null>(null);
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Settings form state
  const [settingsForm, setSettingsForm] = useState(settings);

  const handleLogout = () => {
    logoutAdmin();
    setRoute('home');
  };

  const openAddModal = () => {
    setEditingItem(null);
    setForm({ ...emptyDish });
    setModalOpen(true);
  };

  const openEditModal = (item: MenuDish) => {
    setEditingItem(item);
    setForm({
      nameDE: item.nameDE,
      nameOriginal: item.nameOriginal,
      description: item.description,
      price: item.price,
      category: item.category,
      image: item.image,
      badges: [...item.badges],
      available: item.available,
    });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (editingItem) {
      updateMenuItem(editingItem.id, { ...form });
    } else {
      const newItem: MenuDish = {
        id: `item-${Date.now()}`,
        ...form,
      };
      addMenuItem(newItem);
    }
    setModalOpen(false);
    setEditingItem(null);
  };

  const handleDelete = (id: string) => {
    deleteMenuItem(id);
    setDeleteConfirm(null);
  };

  const handleSettingsSave = () => {
    updateSettings(settingsForm);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2000);
  };

  // Stats
  const totalItems = adminMenuItems.length;
  const availableItems = adminMenuItems.filter((i) => i.available).length;
  const avgPrice =
    adminMenuItems.length > 0
      ? adminMenuItems.reduce((sum, item) => sum + item.price, 0) / adminMenuItems.length
      : 0;
  const unreadMessages = messages.filter((m) => !m.read).length;

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.target.style.borderColor = '#e8622a';
    e.target.style.boxShadow = '0 0 0 2px rgba(232, 98, 42, 0.15)';
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.target.style.borderColor = '#e8ddd3';
    e.target.style.boxShadow = 'none';
  };

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: '#fdfaf6' }}>
      {/* ===== SIDEBAR (Desktop) ===== */}
      <aside
        className="hidden w-64 flex-col md:flex"
        style={{ backgroundColor: '#2d2416' }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-6" style={{ borderBottom: '1px solid rgba(232,221,211,0.1)' }}>
          <div
            className="flex h-10 w-10 items-center justify-center rounded-full"
            style={{ backgroundColor: '#e8622a' }}
          >
            <span className="font-heading text-lg font-bold text-white">S</span>
          </div>
          <div>
            <span className="font-heading text-base font-bold" style={{ color: '#e8ddd3' }}>
              Saffron Garden
            </span>
            <p className="text-xs" style={{ color: '#b8a898' }}>Admin</p>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-3 py-4">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="mb-1 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-all duration-200"
              style={{
                backgroundColor: activeTab === item.id ? 'rgba(232,98,42,0.15)' : 'transparent',
                color: activeTab === item.id ? '#e8622a' : '#b8a898',
              }}
            >
              {item.icon}
              {item.label}
              {item.id === 'nachrichten' && unreadMessages > 0 && (
                <span
                  className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-xs font-bold text-white"
                  style={{ backgroundColor: '#e8622a' }}
                >
                  {unreadMessages}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="px-3 py-4" style={{ borderTop: '1px solid rgba(232,221,211,0.1)' }}>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 hover:bg-red-500/10"
            style={{ color: '#ef4444' }}
          >
            <FiLogOut size={18} />
            Abmelden
          </button>
        </div>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <div className="flex flex-1 flex-col">
        {/* Mobile top bar */}
        <div
          className="flex items-center justify-between px-4 py-3 md:hidden"
          style={{ backgroundColor: '#ffffff', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}
        >
          <div className="flex items-center gap-2">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-full"
              style={{ backgroundColor: '#e8622a' }}
            >
              <span className="font-heading text-sm font-bold text-white">S</span>
            </div>
            <span className="font-heading text-sm font-bold" style={{ color: '#6b4f3a' }}>Admin</span>
          </div>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-lg"
            style={{ color: '#6b4f3a' }}
          >
            {mobileMenuOpen ? <FiX size={20} /> : <FiChevronDown size={20} />}
          </button>
        </div>

        {/* Mobile tab bar */}
        {mobileMenuOpen && (
          <motion.div
            className="flex flex-col gap-1 px-3 py-3 md:hidden"
            style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e8ddd3' }}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
          >
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setMobileMenuOpen(false); }}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium"
                style={{
                  backgroundColor: activeTab === item.id ? '#fff4ed' : 'transparent',
                  color: activeTab === item.id ? '#e8622a' : '#6b4f3a',
                }}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium"
              style={{ color: '#ef4444' }}
            >
              <FiLogOut size={18} />
              Abmelden
            </button>
          </motion.div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {activeTab === 'dashboard' && <DashboardTab totalItems={totalItems} availableItems={availableItems} avgPrice={avgPrice} unreadMessages={unreadMessages} />}
          {activeTab === 'speisekarte' && (
            <SpeisekarteTab
              items={adminMenuItems}
              onAdd={openAddModal}
              onEdit={openEditModal}
              onDelete={(id) => setDeleteConfirm(id)}
              onToggleAvailable={(id, available) => updateMenuItem(id, { available })}
            />
          )}
          {activeTab === 'nachrichten' && (
            <NachrichtenTab
              messages={messages}
              expandedMsg={expandedMsg}
              setExpandedMsg={setExpandedMsg}
              onToggleRead={toggleMessageRead}
              onDelete={deleteMessage}
            />
          )}
          {activeTab === 'einstellungen' && (
            <EinstellungenTab
              form={settingsForm}
              setForm={setSettingsForm}
              onSave={handleSettingsSave}
              saved={settingsSaved}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          )}
        </div>
      </div>

      {/* ===== ADD/EDIT MODAL ===== */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <motion.div
            className="absolute inset-0 bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setModalOpen(false)}
          />
          <motion.div
            className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 md:p-8"
            style={{ boxShadow: '0 8px 40px rgba(0,0,0,0.15)' }}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <h2 className="mb-6 font-heading text-xl font-bold" style={{ color: '#6b4f3a' }}>
              {editingItem ? 'Gericht bearbeiten' : 'Neues Gericht'}
            </h2>

            <div className="space-y-4">
              {/* Name DE */}
              <div>
                <label className="mb-1 block text-sm font-medium" style={{ color: '#2d2416' }}>
                  Name (DE) *
                </label>
                <input
                  value={form.nameDE}
                  onChange={(e) => setForm({ ...form, nameDE: e.target.value })}
                  className="w-full rounded-xl border py-2.5 px-4 text-sm outline-none transition-all duration-200"
                  style={{ borderColor: '#e8ddd3', color: '#2d2416' }}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  placeholder="z.B. Hummus mit Fladenbrot"
                />
              </div>

              {/* Name Original */}
              <div>
                <label className="mb-1 block text-sm font-medium" style={{ color: '#2d2416' }}>
                  Name (Original)
                </label>
                <input
                  value={form.nameOriginal}
                  onChange={(e) => setForm({ ...form, nameOriginal: e.target.value })}
                  className="w-full rounded-xl border py-2.5 px-4 text-sm outline-none transition-all duration-200"
                  style={{ borderColor: '#e8ddd3', color: '#2d2416' }}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  placeholder="z.B. حمص"
                />
              </div>

              {/* Description */}
              <div>
                <label className="mb-1 block text-sm font-medium" style={{ color: '#2d2416' }}>
                  Beschreibung *
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full resize-none rounded-xl border py-2.5 px-4 text-sm outline-none transition-all duration-200"
                  style={{ borderColor: '#e8ddd3', color: '#2d2416' }}
                  rows={3}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  placeholder="Gerichtbeschreibung"
                />
              </div>

              {/* Price + Category */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-sm font-medium" style={{ color: '#2d2416' }}>
                    Preis (€) *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    value={form.price || ''}
                    onChange={(e) => setForm({ ...form, price: parseFloat(e.target.value) || 0 })}
                    className="w-full rounded-xl border py-2.5 px-4 text-sm outline-none transition-all duration-200"
                    style={{ borderColor: '#e8ddd3', color: '#2d2416' }}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium" style={{ color: '#2d2416' }}>
                    Kategorie *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full rounded-xl border py-2.5 px-4 text-sm outline-none transition-all duration-200"
                    style={{ borderColor: '#e8ddd3', color: '#2d2416', backgroundColor: '#fff' }}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  >
                    {menuCategories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.icon} {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Image URL */}
              <div>
                <label className="mb-1 block text-sm font-medium" style={{ color: '#2d2416' }}>
                  Bild-URL
                </label>
                <input
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className="w-full rounded-xl border py-2.5 px-4 text-sm outline-none transition-all duration-200"
                  style={{ borderColor: '#e8ddd3', color: '#2d2416' }}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  placeholder="https://..."
                />
              </div>

              {/* Badges */}
              <div>
                <label className="mb-2 block text-sm font-medium" style={{ color: '#2d2416' }}>
                  Eigenschaften
                </label>
                <div className="flex flex-wrap gap-2">
                  {badgeOptions.map((badge) => {
                    const isSelected = form.badges.includes(badge.id);
                    return (
                      <button
                        key={badge.id}
                        type="button"
                        onClick={() => {
                          const next = isSelected
                            ? form.badges.filter((b) => b !== badge.id)
                            : [...form.badges, badge.id];
                          setForm({ ...form, badges: next as MenuDish['badges'] });
                        }}
                        className="rounded-[999px] border px-3 py-1.5 text-xs font-semibold transition-all duration-200"
                        style={{
                          borderColor: isSelected ? '#e8622a' : '#e8ddd3',
                          backgroundColor: isSelected ? '#e8622a' : '#ffffff',
                          color: isSelected ? '#ffffff' : '#6b4f3a',
                        }}
                      >
                        {badge.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Available toggle */}
              <label className="flex cursor-pointer items-center gap-3">
                <div
                  className="relative h-6 w-11 rounded-full transition-colors duration-200"
                  style={{ backgroundColor: form.available ? '#22c55e' : '#e8ddd3' }}
                  onClick={() => setForm({ ...form, available: !form.available })}
                >
                  <div
                    className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200"
                    style={{ left: form.available ? '22px' : '2px' }}
                  />
                </div>
                <span className="text-sm font-medium" style={{ color: '#2d2416' }}>
                  {form.available ? 'Verfügbar' : 'Nicht verfügbar'}
                </span>
              </label>
            </div>

            {/* Buttons */}
            <div className="mt-6 flex items-center gap-3">
              <button
                onClick={handleSave}
                className="btn-hover flex-1 rounded-[999px] py-2.5 font-heading text-sm font-bold text-white"
                style={{ backgroundColor: '#e8622a' }}
              >
                {editingItem ? 'Änderungen speichern' : 'Gericht hinzufügen'}
              </button>
              <button
                onClick={() => { setModalOpen(false); setEditingItem(null); }}
                className="flex-1 rounded-[999px] border py-2.5 font-heading text-sm font-semibold transition-colors duration-200 hover:bg-[#fff4ed]"
                style={{ borderColor: '#e8ddd3', color: '#6b4f3a' }}
              >
                Abbrechen
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* ===== DELETE CONFIRMATION ===== */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <motion.div
            className="absolute inset-0 bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setDeleteConfirm(null)}
          />
          <motion.div
            className="relative z-10 w-full max-w-sm rounded-2xl bg-white p-6"
            style={{ boxShadow: '0 8px 40px rgba(0,0,0,0.15)' }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h3 className="font-heading text-lg font-bold" style={{ color: '#2d2416' }}>
              Gericht löschen?
            </h3>
            <p className="mt-2 text-sm" style={{ color: '#7a6652' }}>
              Dieses Gericht wird unwiderruflich entfernt.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 rounded-[999px] py-2.5 font-heading text-sm font-bold text-white"
                style={{ backgroundColor: '#ef4444' }}
              >
                Löschen
              </button>
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 rounded-[999px] border py-2.5 font-heading text-sm font-semibold"
                style={{ borderColor: '#e8ddd3', color: '#6b4f3a' }}
              >
                Abbrechen
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

/* ===== DASHBOARD TAB ===== */
function DashboardTab({
  totalItems,
  availableItems,
  avgPrice,
  unreadMessages,
}: {
  totalItems: number;
  availableItems: number;
  avgPrice: number;
  unreadMessages: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="font-heading text-2xl font-bold" style={{ color: '#2d2416' }}>
        Dashboard
      </h1>
      <p className="mt-1 text-sm" style={{ color: '#7a6652' }}>
        Willkommen im Admin-Bereich von Saffron Garden
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard icon="🍽️" value={totalItems} label="Gerichte gesamt" bg="#fff4ed" />
        <StatCard icon="✅" value={availableItems} label="Verfügbar" bg="#f0fdf4" />
        <StatCard icon="💰" value={`€${avgPrice.toFixed(2)}`} label="Durchschnittspreis" bg="#fffbeb" />
        <StatCard icon="📬" value={unreadMessages} label="Ungelesene Nachrichten" bg="#eff6ff" />
      </div>

      {/* Quick actions */}
      <div className="mt-8 rounded-2xl bg-white p-6" style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
        <h2 className="font-heading text-lg font-bold" style={{ color: '#6b4f3a' }}>
          Schnellzugriff
        </h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href="https://wa.me/493012345678"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-hover inline-flex items-center gap-2 rounded-[999px] px-5 py-2.5 text-sm font-bold text-white"
            style={{ backgroundColor: '#25D366' }}
          >
            <FaWhatsapp size={16} />
            WhatsApp öffnen
          </a>
        </div>
      </div>
    </motion.div>
  );
}

function StatCard({ icon, value, label, bg }: { icon: string; value: number | string; label: string; bg: string }) {
  return (
    <div className="rounded-2xl bg-white p-5" style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
      <div className="flex items-center gap-3">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-full text-xl"
          style={{ backgroundColor: bg }}
        >
          {icon}
        </div>
        <div>
          <div className="font-heading text-xl font-bold" style={{ color: '#2d2416' }}>{value}</div>
          <div className="text-xs" style={{ color: '#7a6652' }}>{label}</div>
        </div>
      </div>
    </div>
  );
}

/* ===== SPEISEKARTE TAB ===== */
function SpeisekarteTab({
  items,
  onAdd,
  onEdit,
  onDelete,
  onToggleAvailable,
}: {
  items: MenuDish[];
  onAdd: () => void;
  onEdit: (item: MenuDish) => void;
  onDelete: (id: string) => void;
  onToggleAvailable: (id: string, available: boolean) => void;
}) {
  // Group items by category
  const grouped = menuCategories.map((cat) => ({
    ...cat,
    items: items.filter((i) => i.category === cat.id),
  })).filter((g) => g.items.length > 0);

  const badgeMap: Record<string, { label: string; color: string }> = {
    scharf: { label: '🌶️ Scharf', color: '#fef2f2' },
    vegan: { label: '🌱 Vegan', color: '#f0fdf4' },
    beliebt: { label: '⭐ Beliebt', color: '#fffbeb' },
    halal: { label: '🍖 Halal', color: '#eff6ff' },
    vegetarisch: { label: '🥬 Vegetarisch', color: '#f0fdf4' },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold" style={{ color: '#2d2416' }}>
            Speisekarte
          </h1>
          <p className="mt-1 text-sm" style={{ color: '#7a6652' }}>
            {items.length} Gerichte verwalten
          </p>
        </div>
        <button
          onClick={onAdd}
          className="btn-hover flex items-center gap-2 rounded-[999px] px-5 py-2.5 text-sm font-bold text-white"
          style={{ backgroundColor: '#e8622a' }}
        >
          <FiPlus size={16} />
          Neues Gericht
        </button>
      </div>

      <div className="mt-6 space-y-8">
        {grouped.map((group) => (
          <div key={group.id}>
            <h2 className="mb-4 font-heading text-lg font-bold" style={{ color: '#6b4f3a' }}>
              {group.icon} {group.name}
            </h2>
            <div className="space-y-3">
              {group.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 rounded-2xl bg-white p-4 transition-colors hover:bg-[#fff8f2]"
                  style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}
                >
                  {/* Thumbnail */}
                  <img
                    src={item.image}
                    alt={item.nameDE}
                    className="h-14 w-14 shrink-0 rounded-xl object-cover"
                    loading="lazy"
                  />

                  {/* Info */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-heading text-sm font-bold truncate" style={{ color: '#2d2416' }}>
                        {item.nameDE}
                      </h3>
                      <span className="font-price text-sm font-medium" style={{ color: '#e8622a' }}>
                        €{item.price.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-xs" style={{ color: '#7a6652' }}>{item.nameOriginal}</p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {item.badges.map((b) => {
                        const info = badgeMap[b];
                        return info ? (
                          <span
                            key={b}
                            className="rounded-[999px] px-2 py-0.5 text-[10px] font-semibold"
                            style={{ backgroundColor: info.color, color: '#2d2416' }}
                          >
                            {info.label}
                          </span>
                        ) : null;
                      })}
                    </div>
                  </div>

                  {/* Available toggle */}
                  <button
                    onClick={() => onToggleAvailable(item.id, !item.available)}
                    className="shrink-0"
                    title={item.available ? 'Verfügbar' : 'Nicht verfügbar'}
                  >
                    <div
                      className="relative h-6 w-11 rounded-full transition-colors duration-200"
                      style={{ backgroundColor: item.available ? '#22c55e' : '#e8ddd3' }}
                    >
                      <div
                        className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200"
                        style={{ left: item.available ? '22px' : '2px' }}
                      />
                    </div>
                  </button>

                  {/* Actions */}
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      onClick={() => onEdit(item)}
                      className="rounded-full p-2 transition-colors hover:bg-[#fff4ed]"
                      style={{ color: '#e8622a' }}
                      aria-label={`Bearbeiten ${item.nameDE}`}
                    >
                      <FiEdit size={16} />
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="rounded-full p-2 transition-colors hover:bg-red-50 text-red-500"
                      aria-label={`Löschen ${item.nameDE}`}
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

/* ===== NACHRICHTEN TAB ===== */
function NachrichtenTab({
  messages,
  expandedMsg,
  setExpandedMsg,
  onToggleRead,
  onDelete,
}: {
  messages: { id: string; name: string; email: string; phone: string; message: string; date: string; read: boolean }[];
  expandedMsg: string | null;
  setExpandedMsg: (id: string | null) => void;
  onToggleRead: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString('de-DE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return iso;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="font-heading text-2xl font-bold" style={{ color: '#2d2416' }}>
        Nachrichten
      </h1>
      <p className="mt-1 text-sm" style={{ color: '#7a6652' }}>
        {messages.length} Nachricht{messages.length !== 1 ? 'en' : ''} erhalten
      </p>

      {messages.length === 0 ? (
        <div className="mt-12 text-center">
          <FiMail size={40} className="mx-auto" style={{ color: '#e8ddd3' }} />
          <p className="mt-3 font-heading font-bold" style={{ color: '#6b4f3a' }}>
            Keine Nachrichten
          </p>
          <p className="text-xs" style={{ color: '#7a6652' }}>
            Kontaktanfragen erscheinen hier
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className="rounded-2xl bg-white transition-colors"
              style={{
                boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                borderLeft: msg.read ? 'none' : '4px solid #e8622a',
              }}
            >
              <button
                onClick={() => setExpandedMsg(expandedMsg === msg.id ? null : msg.id)}
                className="flex w-full items-center gap-4 p-4 text-left"
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-heading text-sm font-bold text-white"
                  style={{ backgroundColor: msg.read ? '#b8a898' : '#e8622a' }}
                >
                  {msg.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-heading text-sm font-bold truncate" style={{ color: '#2d2416' }}>
                      {msg.name}
                    </span>
                    {!msg.read && (
                      <span className="rounded-[999px] bg-[#e8622a] px-2 py-0.5 text-[10px] font-bold text-white">
                        Neu
                      </span>
                    )}
                  </div>
                  <p className="text-xs truncate" style={{ color: '#7a6652' }}>
                    {msg.email} — {formatDate(msg.date)}
                  </p>
                </div>
                {expandedMsg === msg.id ? (
                  <FiChevronUp size={16} style={{ color: '#7a6652' }} />
                ) : (
                  <FiChevronDown size={16} style={{ color: '#7a6652' }} />
                )}
              </button>

              {expandedMsg === msg.id && (
                <motion.div
                  className="px-4 pb-4"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.2 }}
                >
                  <div
                    className="rounded-xl p-4 text-sm"
                    style={{ backgroundColor: '#fdfaf6', color: '#2d2416' }}
                  >
                    {msg.phone && (
                      <p className="mb-2 text-xs" style={{ color: '#7a6652' }}>
                        📞 {msg.phone}
                      </p>
                    )}
                    <p className="font-body leading-relaxed">{msg.message}</p>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      onClick={() => onToggleRead(msg.id)}
                      className="rounded-[999px] border px-4 py-1.5 text-xs font-semibold transition-colors hover:bg-[#fff4ed]"
                      style={{ borderColor: '#e8ddd3', color: '#6b4f3a' }}
                    >
                      {msg.read ? 'Als ungelesen' : 'Als gelesen'}
                    </button>
                    <button
                      onClick={() => onDelete(msg.id)}
                      className="rounded-[999px] border border-red-200 px-4 py-1.5 text-xs font-semibold text-red-500 transition-colors hover:bg-red-50"
                    >
                      Löschen
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

/* ===== EINSTELLUNGEN TAB ===== */
function EinstellungenTab({
  form,
  setForm,
  onSave,
  saved,
  onFocus,
  onBlur,
}: {
  form: Record<string, unknown>;
  setForm: (form: Record<string, unknown>) => void;
  onSave: () => void;
  saved: boolean;
  onFocus: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
}) {
  const f = form as {
    restaurantName: string;
    tagline: string;
    phone: string;
    whatsapp: string;
    email: string;
    address: string;
    hours: Record<string, { open: string; close: string }>;
    mapsEmbedUrl: string;
  };

  const setF = (updates: Partial<typeof f>) => {
    setForm({ ...form, ...updates });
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

  const inputCls = 'w-full rounded-xl border py-2.5 px-4 text-sm outline-none transition-all duration-200';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="font-heading text-2xl font-bold" style={{ color: '#2d2416' }}>
        Einstellungen
      </h1>
      <p className="mt-1 text-sm" style={{ color: '#7a6652' }}>
        Restaurantinformationen bearbeiten
      </p>

      <div className="mt-6 rounded-2xl bg-white p-6" style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
        <div className="space-y-5">
          {/* Restaurant Name */}
          <div>
            <label className="mb-1 block text-sm font-medium" style={{ color: '#2d2416' }}>
              Restaurantname
            </label>
            <input
              value={f.restaurantName}
              onChange={(e) => setF({ restaurantName: e.target.value })}
              className={inputCls}
              style={{ borderColor: '#e8ddd3', color: '#2d2416' }}
              onFocus={onFocus}
              onBlur={onBlur}
            />
          </div>

          {/* Tagline */}
          <div>
            <label className="mb-1 block text-sm font-medium" style={{ color: '#2d2416' }}>
              Untertitel
            </label>
            <input
              value={f.tagline}
              onChange={(e) => setF({ tagline: e.target.value })}
              className={inputCls}
              style={{ borderColor: '#e8ddd3', color: '#2d2416' }}
              onFocus={onFocus}
              onBlur={onBlur}
            />
          </div>

          {/* Phone + WhatsApp */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium" style={{ color: '#2d2416' }}>
                Telefon
              </label>
              <input
                value={f.phone}
                onChange={(e) => setF({ phone: e.target.value })}
                className={inputCls}
                style={{ borderColor: '#e8ddd3', color: '#2d2416' }}
                onFocus={onFocus}
                onBlur={onBlur}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium" style={{ color: '#2d2416' }}>
                WhatsApp-Nummer
              </label>
              <input
                value={f.whatsapp}
                onChange={(e) => setF({ whatsapp: e.target.value })}
                className={inputCls}
                style={{ borderColor: '#e8ddd3', color: '#2d2416' }}
                onFocus={onFocus}
                onBlur={onBlur}
                placeholder="493012345678"
              />
            </div>
          </div>

          {/* Email + Address */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium" style={{ color: '#2d2416' }}>
                E-Mail
              </label>
              <input
                value={f.email}
                onChange={(e) => setF({ email: e.target.value })}
                className={inputCls}
                style={{ borderColor: '#e8ddd3', color: '#2d2416' }}
                onFocus={onFocus}
                onBlur={onBlur}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium" style={{ color: '#2d2416' }}>
                Adresse
              </label>
              <input
                value={f.address}
                onChange={(e) => setF({ address: e.target.value })}
                className={inputCls}
                style={{ borderColor: '#e8ddd3', color: '#2d2416' }}
                onFocus={onFocus}
                onBlur={onBlur}
              />
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <label className="mb-3 block text-sm font-medium" style={{ color: '#2d2416' }}>
              Öffnungszeiten
            </label>
            <div className="space-y-2">
              {Object.entries(f.hours).map(([day, hours]) => (
                <div key={day} className="flex items-center gap-3">
                  <span className="w-24 text-xs font-semibold" style={{ color: '#7a6652' }}>
                    {dayLabels[day] ?? day}
                  </span>
                  <input
                    type="time"
                    value={hours.open}
                    onChange={(e) =>
                      setF({
                        hours: { ...f.hours, [day]: { ...hours, open: e.target.value } },
                      })
                    }
                    className="rounded-lg border px-2 py-1.5 text-xs outline-none"
                    style={{ borderColor: '#e8ddd3', color: '#2d2416' }}
                  />
                  <span className="text-xs" style={{ color: '#7a6652' }}>bis</span>
                  <input
                    type="time"
                    value={hours.close}
                    onChange={(e) =>
                      setF({
                        hours: { ...f.hours, [day]: { ...hours, close: e.target.value } },
                      })
                    }
                    className="rounded-lg border px-2 py-1.5 text-xs outline-none"
                    style={{ borderColor: '#e8ddd3', color: '#2d2416' }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Maps Embed URL */}
          <div>
            <label className="mb-1 block text-sm font-medium" style={{ color: '#2d2416' }}>
              Google Maps Embed-URL
            </label>
            <input
              value={f.mapsEmbedUrl}
              onChange={(e) => setF({ mapsEmbedUrl: e.target.value })}
              className={inputCls}
              style={{ borderColor: '#e8ddd3', color: '#2d2416' }}
              onFocus={onFocus}
              onBlur={onBlur}
              placeholder="https://www.google.com/maps/embed?pb=..."
            />
          </div>
        </div>

        {/* Save button */}
        <div className="mt-6 flex items-center gap-3">
          <button
            onClick={onSave}
            className="btn-hover rounded-[999px] px-8 py-2.5 font-heading text-sm font-bold text-white"
            style={{ backgroundColor: '#e8622a' }}
          >
            {saved ? '✓ Gespeichert!' : 'Einstellungen speichern'}
          </button>
          {saved && (
            <motion.span
              className="text-sm font-medium"
              style={{ color: '#22c55e' }}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              Änderungen übernommen
            </motion.span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
