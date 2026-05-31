"use client";

import { create } from "zustand";
import { menuData, menuCategories } from "@/data/menuData";
import type { MenuDish } from "@/data/menuData";
import { openingHours } from "./data";

export type Route = "home" | "menu" | "about" | "contact" | "admin" | "admin-login";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  date: string;
  read: boolean;
}

export interface RestaurantSettings {
  restaurantName: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  hours: Record<string, { open: string; close: string }>;
  mapsEmbedUrl: string;
}

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "restaurant2024";

const defaultSettings: RestaurantSettings = {
  restaurantName: "Saffron Garden",
  tagline: "Authentische Küche aus dem Mittleren Osten & Asien",
  phone: "+49 30 1234 5678",
  whatsapp: "493012345678",
  email: "hello@saffrongarden.de",
  address: "Musterstraße 42, 10115 Berlin",
  hours: { ...openingHours },
  mapsEmbedUrl: "",
};

function getStored<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

interface AppState {
  route: Route;
  setRoute: (route: Route) => void;
  cart: CartItem[];
  addToCart: (item: { id: string; name: string; price: number; image: string }) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: () => number;
  cartCount: () => number;
  isAdminAuthenticated: boolean;
  loginAdmin: (username: string, password: string) => boolean;
  logoutAdmin: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  favorites: string[];
  toggleFavorite: (itemId: string) => void;
  isFavorite: (itemId: string) => boolean;

  // Menu items managed by admin
  adminMenuItems: MenuDish[];
  setAdminMenuItems: (items: MenuDish[]) => void;
  addMenuItem: (item: MenuDish) => void;
  updateMenuItem: (id: string, updates: Partial<MenuDish>) => void;
  deleteMenuItem: (id: string) => void;

  // Contact messages
  messages: ContactMessage[];
  addMessage: (msg: Omit<ContactMessage, "id" | "date" | "read">) => void;
  toggleMessageRead: (id: string) => void;
  deleteMessage: (id: string) => void;

  // Settings
  settings: RestaurantSettings;
  updateSettings: (updates: Partial<RestaurantSettings>) => void;

  // Admin panel tab
  adminTab: string;
  setAdminTab: (tab: string) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  route: "home",
  setRoute: (route) => {
    set({ route });
    window.location.hash = route;
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  cart: [],
  addToCart: (item) => {
    const { cart } = get();
    const existing = cart.find((c) => c.id === item.id);
    let newCart: CartItem[];
    if (existing) {
      newCart = cart.map((c) =>
        c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
      );
    } else {
      newCart = [...cart, { ...item, quantity: 1 }];
    }
    set({ cart: newCart });
    if (typeof window !== "undefined") {
      localStorage.setItem("saffron_cart", JSON.stringify(newCart));
    }
  },
  removeFromCart: (itemId) => {
    const newCart = get().cart.filter((c) => c.id !== itemId);
    set({ cart: newCart });
    if (typeof window !== "undefined") {
      localStorage.setItem("saffron_cart", JSON.stringify(newCart));
    }
  },
  updateQuantity: (itemId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(itemId);
      return;
    }
    const newCart = get().cart.map((c) =>
      c.id === itemId ? { ...c, quantity } : c
    );
    set({ cart: newCart });
    if (typeof window !== "undefined") {
      localStorage.setItem("saffron_cart", JSON.stringify(newCart));
    }
  },
  clearCart: () => {
    set({ cart: [] });
    if (typeof window !== "undefined") {
      localStorage.removeItem("saffron_cart");
    }
  },
  cartTotal: () => {
    return get().cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  },
  cartCount: () => {
    return get().cart.reduce((sum, item) => sum + item.quantity, 0);
  },

  isAdminAuthenticated: false,
  loginAdmin: (username, password) => {
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      set({ isAdminAuthenticated: true });
      if (typeof window !== "undefined") {
        localStorage.setItem("saffron_admin_auth", "true");
      }
      return true;
    }
    return false;
  },
  logoutAdmin: () => {
    set({ isAdminAuthenticated: false });
    if (typeof window !== "undefined") {
      localStorage.removeItem("saffron_admin_auth");
    }
  },

  mobileMenuOpen: false,
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),

  cartDrawerOpen: false,
  setCartDrawerOpen: (open) => set({ cartDrawerOpen: open }),

  favorites: [],
  toggleFavorite: (itemId) => {
    const { favorites } = get();
    const next = favorites.includes(itemId)
      ? favorites.filter((id) => id !== itemId)
      : [...favorites, itemId];
    set({ favorites: next });
    if (typeof window !== "undefined") {
      localStorage.setItem("saffron_favorites", JSON.stringify(next));
    }
  },
  isFavorite: (itemId) => get().favorites.includes(itemId),

  // Menu items
  adminMenuItems: menuData,
  setAdminMenuItems: (items) => {
    set({ adminMenuItems: items });
    if (typeof window !== "undefined") {
      localStorage.setItem("saffron_admin_menu", JSON.stringify(items));
    }
  },
  addMenuItem: (item) => {
    const items = [...get().adminMenuItems, item];
    set({ adminMenuItems: items });
    if (typeof window !== "undefined") {
      localStorage.setItem("saffron_admin_menu", JSON.stringify(items));
    }
  },
  updateMenuItem: (id, updates) => {
    const items = get().adminMenuItems.map((i) =>
      i.id === id ? { ...i, ...updates } : i
    );
    set({ adminMenuItems: items });
    if (typeof window !== "undefined") {
      localStorage.setItem("saffron_admin_menu", JSON.stringify(items));
    }
  },
  deleteMenuItem: (id) => {
    const items = get().adminMenuItems.filter((i) => i.id !== id);
    set({ adminMenuItems: items });
    if (typeof window !== "undefined") {
      localStorage.setItem("saffron_admin_menu", JSON.stringify(items));
    }
  },

  // Messages
  messages: [],
  addMessage: (msg) => {
    const newMsg: ContactMessage = {
      ...msg,
      id: `msg-${Date.now()}`,
      date: new Date().toISOString(),
      read: false,
    };
    const messages = [newMsg, ...get().messages];
    set({ messages });
    if (typeof window !== "undefined") {
      localStorage.setItem("saffron_messages", JSON.stringify(messages));
    }
  },
  toggleMessageRead: (id) => {
    const messages = get().messages.map((m) =>
      m.id === id ? { ...m, read: !m.read } : m
    );
    set({ messages });
    if (typeof window !== "undefined") {
      localStorage.setItem("saffron_messages", JSON.stringify(messages));
    }
  },
  deleteMessage: (id) => {
    const messages = get().messages.filter((m) => m.id !== id);
    set({ messages });
    if (typeof window !== "undefined") {
      localStorage.setItem("saffron_messages", JSON.stringify(messages));
    }
  },

  // Settings
  settings: defaultSettings,
  updateSettings: (updates) => {
    const settings = { ...get().settings, ...updates };
    set({ settings });
    if (typeof window !== "undefined") {
      localStorage.setItem("saffron_settings", JSON.stringify(settings));
    }
  },

  // Admin panel tab
  adminTab: "dashboard",
  setAdminTab: (tab) => set({ adminTab: tab }),
}));

export { defaultSettings, menuCategories };
