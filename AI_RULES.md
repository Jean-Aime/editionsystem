# Mpho Editions — AI Development Rules

This document outlines the technical stack and development guidelines for the Mpho Editions luxury resort application.

## Tech Stack

- **React 19**: Modern functional components using the latest React features.
- **TypeScript**: Strict type safety for all components, data structures, and hooks.
- **Vite**: High-performance build tool and development server.
- **Tailwind CSS 4**: Utility-first styling with a custom theme for luxury aesthetics.
- **React Router 7**: Client-side routing with support for scroll restoration and dynamic segments.
- **Lucide React**: Consistent, lightweight SVG icon library.
- **Google Fonts**: Specialized typography using 'Cormorant Garamond' (Serif) and 'Montserrat' (Sans-serif).
- **Vercel**: Optimized deployment configuration for Single Page Applications (SPA).

## Library & Implementation Rules

### 1. Styling & Design
- **Tailwind CSS**: Use Tailwind utility classes for all styling. Avoid creating new CSS files.
- **Typography**: 
  - Use `font-cormorant` for elegant headings, titles, and editorial quotes.
  - Use `font-montserrat` for body text, navigation, buttons, and metadata.
- **Color Palette**: Stick to the "Stone" and "Gray" scales for a sophisticated, neutral luxury feel.

### 2. Components
- **Atomic Design**: Keep components small and focused. Create new files in `src/components/` for reusable UI elements.
- **Props**: Always define TypeScript interfaces for component props.
- **Icons**: Exclusively use `lucide-react`. Standardize icon sizes (usually 14-20px) to maintain visual balance.

### 3. Routing
- **React Router**: All routes must be defined in `src/App.tsx`.
- **Navigation**: Use the `Link` component from `react-router-dom` for internal navigation to ensure SPA behavior.
- **Scroll Management**: Ensure the `ScrollToTop` component is active to reset scroll position on route changes.

### 4. Data Management
- **Static Data**: Use `src/data/resorts.ts` as the single source of truth for resorts, articles, and experiences.
- **Images**: Use high-quality Unsplash URLs with appropriate transformation parameters (`w`, `h`, `fit=crop`) to ensure fast loading and consistent aspect ratios.

### 5. Performance & UX
- **Responsive Design**: Every component must be mobile-first and fully responsive.
- **Transitions**: Use Tailwind's `transition` and `duration` classes for subtle hover effects and menu animations.
- **Accessibility**: Ensure proper `aria-label` attributes on icon-only buttons and semantic HTML tags (`<main>`, `<section>`, `<header>`, `<footer>`).

---
*Note: Maintain the "Extraordinary by Nature" editorial tone in all generated content and UI copy.*