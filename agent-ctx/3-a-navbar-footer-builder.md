# Task 3-a: Navbar + Footer Builder

## Work Completed
- Created `Navbar.tsx` at `/home/z/my-project/src/components/restaurant/Navbar.tsx`
  - Responsive sticky navbar with scroll-based height transition (h-20 → h-16 past 50px)
  - Logo: round terracotta div with "S" + "Saffron Garden" text in Nunito Bold
  - Desktop center nav links with terracotta animated underline for active route
  - Right side: WhatsApp (FaWhatsapp), Cart (FiShoppingCart) with badge count, Mobile hamburger (FiMenu)
  - Mobile: vaul-based bottom sheet Drawer with styled nav links and terracotta active indicator
  - Uses `useAppStore` for route, setRoute, cartCount, mobileMenuOpen, setMobileMenuOpen, setCartDrawerOpen

- Created `Footer.tsx` at `/home/z/my-project/src/components/restaurant/Footer.tsx`
  - Dark warm brown (#2d2416) background with #e8ddd3 text
  - 3-column grid on desktop, stacked on mobile
  - Column 1: Brand name, description, social icons (FaInstagram, FaFacebookF, FaTripadvisor)
  - Column 2: Quick Links using setRoute from store
  - Column 3: Contact info (address, phone, email), opening hours with live open/closed indicator
  - Live indicator uses `isRestaurantOpen()` from data module, updates every 60s
  - Bottom bar with separator and copyright

- Lint passes (only pre-existing layout font warning)
