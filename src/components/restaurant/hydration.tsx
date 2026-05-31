"use client";

import { useEffect } from "react";
import { useAppStore } from "./store";
import { menuData } from "@/data/menuData";

export function StoreHydration({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const storedCart = localStorage.getItem("saffron_cart");
    const storedAuth = localStorage.getItem("saffron_admin_auth");

    if (storedCart) {
      try {
        const cart = JSON.parse(storedCart);
        useAppStore.setState({ cart });
      } catch {}
    }
    if (storedAuth === "true") {
      useAppStore.setState({ isAdminAuthenticated: true });
    }

    const storedFavorites = localStorage.getItem("saffron_favorites");
    if (storedFavorites) {
      try {
        const favorites = JSON.parse(storedFavorites);
        if (Array.isArray(favorites)) {
          useAppStore.setState({ favorites });
        }
      } catch {}
    }

    // Hydrate admin menu items
    const storedMenu = localStorage.getItem("saffron_admin_menu");
    if (storedMenu) {
      try {
        const items = JSON.parse(storedMenu);
        if (Array.isArray(items)) {
          useAppStore.setState({ adminMenuItems: items });
        }
      } catch {}
    }

    // Hydrate messages
    const storedMessages = localStorage.getItem("saffron_messages");
    if (storedMessages) {
      try {
        const messages = JSON.parse(storedMessages);
        if (Array.isArray(messages)) {
          useAppStore.setState({ messages });
        }
      } catch {}
    }

    // Hydrate settings
    const storedSettings = localStorage.getItem("saffron_settings");
    if (storedSettings) {
      try {
        const settings = JSON.parse(storedSettings);
        if (settings && typeof settings === "object") {
          useAppStore.setState({ settings });
        }
      } catch {}
    }

    // Hydrate route from hash
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const validRoutes = ["home", "menu", "about", "contact", "admin", "admin-login"];
      if (validRoutes.includes(hash)) {
        useAppStore.setState({ route: hash as "home" | "menu" | "about" | "contact" | "admin" | "admin-login" });
      }
    }

    const handleHashChange = () => {
      const newHash = window.location.hash.replace("#", "");
      const validRoutes = ["home", "menu", "about", "contact", "admin", "admin-login"];
      if (newHash && validRoutes.includes(newHash)) {
        useAppStore.setState({ route: newHash as "home" | "menu" | "about" | "contact" | "admin" | "admin-login" });
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return <>{children}</>;
}
