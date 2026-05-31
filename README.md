# Excel-bro Khmer — Next.js App Router + Tailwind CSS

A Khmer-language clone of [exceljet.net](https://exceljet.net) built with Next.js 14 App Router and Tailwind CSS.

## Stack

- **Next.js 14** — App Router (`app/` directory)
- **Tailwind CSS 3** — utility-first styling with custom brand tokens
- **Kantumruy Pro** — Google Font for Khmer script
- **No external UI libraries** — all components hand-built

## Project Structure

```
excel-bro-khmer/
├── app/
│   ├── globals.css          # Tailwind base + custom component classes
│   ├── layout.jsx           # Root layout with <html lang="km"> + font
│   └── page.jsx             # Homepage — assembles all sections
├── components/
│   ├── Navbar.jsx           # Sticky nav with mobile hamburger menu
│   ├── Hero.jsx             # Hero with search bar + quick-link pills
│   ├── FormulaCard.jsx      # Reusable card for formulas & functions
│   ├── VideoCard.jsx        # Video thumbnail card with duration badge
│   ├── ArticleRow.jsx       # Article list row with tag + chevron
│   ├── TopicCategories.jsx  # 4-column topic index grid
│   └── Footer.jsx           # Footer with nav links + copyright
├── lib/
│   └── data.js              # All Khmer content (nav, cards, articles, categories)
├── tailwind.config.js       # Custom brand color + Khmer font family
├── postcss.config.js
├── next.config.js
└── package.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Customisation

### Brand color
Edit `tailwind.config.js` → `theme.extend.colors.brand`:
```js
brand: {
  DEFAULT: '#1A6E3C',   // main green
  light: '#e8f5ee',     // tag backgrounds
  hover: '#155c32',     // button hover state
},
```

### Content
All Khmer text lives in `lib/data.js`. Edit the exported arrays to update:
- `navLinks` — top navigation
- `featuredFormulas` — formula cards
- `featuredVideos` — video cards
- `featuredFunctions` — function cards
- `recentArticles` — article rows
- `topicCategories` — category index
- `footerLinks` — footer nav

### Fonts
Fonts are loaded via Google Fonts in `app/layout.jsx`. Swap `Kantumruy Pro` for any other Khmer font (e.g. `Siemreap`, `Battambang`) by updating both the `<link>` tag and `tailwind.config.js` → `fontFamily.khmer`.

## Deployment

Deploy to Vercel in one command:
```bash
npx vercel
```

Or push to GitHub and import the repo at [vercel.com/new](https://vercel.com/new).
