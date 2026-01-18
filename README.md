# CA Monk Blog – Frontend Assignment

A modern blog platform built with React + TypeScript. Features a split-view interface for browsing and reading articles, powered by TanStack Query for data management and styled with Tailwind CSS + shadcn/ui.



## 🚀 Features
- Split-view layout: browse the list while reading details side-by-side.
- Responsive design: tuned for desktop and mobile.
- Real-time updates: TanStack Query caching and auto-refetch.
- Create post: modal form that refreshes the list instantly.
- Polished UI: Tailwind + shadcn/ui aligned to CA Monk branding.

## Tech Stack
- React 18 + TypeScript
- Vite
- TanStack Query
- Tailwind CSS 3.4.x + tailwindcss-animate
- shadcn/ui primitives
- JSON Server (mock backend)

## Requirements
- Node.js 18+
- npm 9+

## Setup
1) Install dependencies
```bash
npm install
```

2) Start the mock API (JSON Server)
```bash
npm run server
```
API: http://localhost:3001

3) Start the app (dev server)
```bash
npm run dev
```
App: http://localhost:5173

## Available Scripts
- `npm run dev` – Vite dev server
- `npm run build` – Production build
- `npm run preview` – Preview built app
- `npm run server` – JSON Server API on port 3001

## Project Structure (key paths)
- src/main.tsx – App entry
- src/App.tsx – Layout shell
- src/components/BlogList.tsx – Blog list UI
- src/components/BlogDetail.tsx – Single blog view
- src/components/CreateBlogModal.tsx – Blog creation form
- src/lib/api.ts – API client
- src/types/index.ts – Type definitions

## API Endpoints (JSON Server)
- GET /blogs – List blogs
- GET /blogs/:id – Blog by ID
- POST /blogs – Create blog

## Notes on Styling
- Tailwind config: tailwind.config.js includes tailwindcss-animate; PostCSS is set in postcss.config.js.
- Global styles: src/index.css defines design tokens and Tailwind layers.

## Common Troubleshooting
- Tailwind animations: ensure tailwindcss-animate is in tailwind.config.js and no stray `@import tw-animate-css` remains in src/index.css.
- Stale styles: delete node_modules/.vite and restart the dev server.

## Sample Blog Object
```json
{
  "id": 1,
  "title": "Future of Fintech",
  "category": ["FINANCE", "TECH"],
  "description": "Exploring how AI and blockchain are reshaping financial services",
  "date": "2026-01-11T09:12:45.120Z",
  "coverImage": "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg",
  "content": "Full blog content..."
}
```

## Author
Shagun Sahu – Frontend Developer Intern Applicant
