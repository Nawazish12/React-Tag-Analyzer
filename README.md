# HTML Tag Analyzer

Fetch an external HTML document, parse it safely, and explore its tag usage —
sorted by frequency, searchable, and rendered through a hand-rolled virtual
scroller that handles 10,000+ rows without ever putting them all in the DOM.

Built with **React + Vite + TypeScript**, styled with **Tailwind CSS**.

## How it works

1. The default url
   (`https://en.wikipedia.org/api/rest_v1/page/html/COVID-19_pandemic`).
2. The HTML is fetched and parsed with `DOMParser` into a detached document
   (never attached to the page, never executes scripts) — safe parsing of
   untrusted markup.
3. Every element is counted by tag name, sorted by count descending, and
   percentages are computed against the total element count.
4. Results render in a virtualized table: only the rows visible in the
   scrolled viewport (plus a small overscan buffer) are ever mounted, so
   scrolling through tens of thousands of rows stays smooth.
5. The search box filters the in-memory tag list — no re-fetch, no re-parse,
   and the virtualizer still only renders the visible slice of the filtered
   results.

## Running the project

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser (the exact port is also printed in the terminal).


## Project structure

```
src/
├── main.tsx               # app entry point
├── App.tsx                # root component — renders the page
├── pages/
│   └── LandingPage.tsx    # top-level state + orchestration for the whole UI
├── components/
│   ├── Header.tsx         # title/logo header
│   ├── UrlBar.tsx          # URL input + Analyze button
│   ├── StatsGrid.tsx       # the 4 summary stat cards
│   ├── ResultsPanel.tsx    # results card: badge, search, loading/empty states, table
│   ├── SearchBar.tsx       # tag search input
│   ├── TagTable.tsx        # virtualized, scrollable tag list
│   ├── StatusBadge.tsx     # small "Virtualization Active" pill
│   ├── LoadingState.tsx    # spinner shown while fetching
│   ├── EmptyState.tsx      # placeholder for idle/error/no-results states
│   └── icons/              # one SVG per icon, as its own component
├── hooks/
│   └── useVirtualizer.ts  # hand-rolled windowing — no virtualization library
└── lib/
    ├── fetcher.ts          # fetchHtml(url) — fetch + error handling
    ├── parser.ts           # parseHtmlTags(html) — DOMParser, count, sort
    ├── devStress.ts        # dev-only synthetic data generator (10k+ rows)
    └── types.ts            # shared TypeScript types, incl. all component props
```
