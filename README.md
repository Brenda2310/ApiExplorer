# Digimon Explorer

A React + TypeScript app that lets you explore and search Digimon using the [Digimon API](https://digimon-api.vercel.app/).

Built as part of **Actividad Obligatoria 2 — API Explorer**.

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/digimon-explorer.git

# Navigate into the project
cd digimon-explorer

# Install dependencies
npm install
```

### Environment Variables

Create a '.env' file in the root of the project (same level as 'package.json'):

```env:
VITE_API_URL=https://your-api-url-here.com/api
```

> ⚠️ Never commit your '.env' file. Make sure it's listed in '.gitignore'.

### Run the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Project Structure

```
src/
├── components/
│   ├── CardGrid.tsx        # Renders the grid of Digimon cards
│   ├── CardItem.tsx        # Individual Digimon card
│   ├── CustomFooter.tsx    # Footer with copyright and year
│   ├── CustomHeader.tsx    # Header with title and subtitle
│   ├── CustomMain.tsx      # Main layout container
│   ├── SearchBar.tsx       # Search input and submit button
│   └── TagHistory.tsx      # Recent searches tag list
├── services/
│   └── digimonService.ts   # API fetch function
├── types/
│   └── Digimon.ts          # Digimon interface
├── App.tsx
├── App.css
└── main.tsx
```

---

## Features

-  Partial search — find Digimon by any part of their name (e.g. "agu" finds Agumon)
-  Search history — recent searches appear as clickable tags below the search bar
-  Single fetch — all Digimon are loaded once on mount and filtered locally for fast performance

---

## Tech Stack

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Digimon API](https://digimon-api.vercel.app/)

---

## Notes

- The 'any' type is strictly forbidden throughout the project.
- All component props are typed via explicit interfaces.
- API URL is stored in '.env' and accessed via 'import.meta.env.VITE_API_URL'.
