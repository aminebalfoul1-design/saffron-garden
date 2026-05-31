# Saffron Garden

Family restaurant website built with Next.js, React, and Tailwind CSS.

## Setup

```bash
npm install
npm run dev
npm run build
```

## Folder Structure

```
public/             Static assets, manifest.json, service worker
src/
  app/              Next.js App Router (layout, page, globals)
  components/
    restaurant/     Page components, Zustand store, skeleton
    ui/             shadcn/ui primitives
  data/             Static menu data and categories
  hooks/            Custom React hooks
  lib/              Utilities
prisma/             Database schema (SQLite)
```
