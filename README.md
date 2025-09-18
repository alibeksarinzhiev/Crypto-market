# Crypto Test

Crypto Test is a web application for tracking cryptocurrency information such as prices, charts, and trading volumes.  
It is built with **Vue 3 + Vite + TypeScript** and follows a **Feature-Sliced Design (FSD)-like architecture** for scalability and maintainability.

---

## 🚀 Tech Stack

- [Vue 3](https://vuejs.org/) — Composition API, `<script setup>`
- [Vite](https://vite.dev/) — Fast bundler and dev server
- [TypeScript](https://www.typescriptlang.org/) — Static typing
- [Axios](https://axios-http.com/) — HTTP client for API requests
- [CSS / TailwindCss] — Styling
- Environment configuration via `.env`

---

## 📦 Project Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check, build and minify for production
npm run build

# Preview production build locally
npm run preview

# Type-check only
npm run type-check


# Project Structure
src/
  app/           # Application entry, root components
  pages/         # Pages (route-level containers)
  entities/      # Business entities (Coin, etc.)
  features/      # Business features (Search, Sorting, etc.)
  shared/        # Reusable modules (UI, API, helpers, lib)
```
