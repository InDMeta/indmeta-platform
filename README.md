# InDMeta Platform — React / TypeScript / Vite / Tailwind

This is the InDMeta site from the HTML prototype, rebuilt as a real component-based
project in **Lovable's native stack** (Vite + React + TypeScript + Tailwind). Because the
stack matches Lovable exactly, you bring this code *in* and let Lovable iterate on it —
instead of describing it and letting Lovable invent its own version (which is what went
wrong last time).

## Verified
`npm install && npm run build` compiles cleanly (TypeScript + Vite). Run locally with:

```bash
npm install
npm run dev      # http://localhost:5173
```

## Project structure
```
src/
  index.css            ← ALL design tokens + every style class (the visual source of truth)
  data/site.ts         ← all content (tech, divisions, programs, industries, labs, gov, …)
  hooks/useReveal.ts   ← scroll-reveal observer
  components/
    Splash.tsx         ← cinematic loader: particles, %, "…Online" lines, fade+scale+blur exit
    Cursor.tsx         ← precision cursor + magnetic hover
    SoundToggle.tsx    ← optional muted-by-default UI sound
    Nav.tsx  Hero.tsx (HUD + clock + NetworkCanvas)  FutureBand.tsx
    Company.tsx  Divisions.tsx (ecosystem SVG + cards)  Technologies.tsx  Solutions.tsx
    Products.tsx  Programs.tsx  Roadmap.tsx  Industries.tsx  Labs.tsx
    Philosophy.tsx  WhyInDMeta.tsx  Stats.tsx  Government.tsx  Careers.tsx  Contact.tsx
    Footer.tsx
  assets/mark.png, lockup.png   ← real brand logo files
App.tsx                ← renders everything in order
```
To change content, edit `src/data/site.ts`. To change styling, edit `src/index.css`.

## Getting it into Lovable (the reliable way)

Lovable is officially **export-only** — historically there is no clean "import a repo"
button (some 2026 builds added "New Project → Import from GitHub"; try it first if you
see it). The dependable method that always works is the **GitHub sync swap**:

1. **Push this folder to a new GitHub repo** (exclude `node_modules` / `dist`):
   ```bash
   git init && git add . && git commit -m "InDMeta Platform"
   git branch -M main
   git remote add origin https://github.com/<you>/indmeta-platform.git
   git push -u origin main
   ```
2. In **Lovable**: create a new project (its default is Vite + React + TS + Tailwind — same stack).
3. Connect that Lovable project to **GitHub** (Settings → Git/GitHub → it creates a repo
   with two-way sync on `main`).
4. **Clone Lovable's repo**, delete its starter files (keep the `.git` folder), copy this
   project's files in, then `git add . && git commit -m "Import InDMeta" && git push`.
5. Refresh Lovable — it syncs the pushed code and now edits YOUR components.
6. Paste the contents of **`LOVABLE_PROMPT.md`** as your first message so it doesn't redesign.

## Gotchas (from Lovable docs / field reports)
- `tailwind.config.ts` must be at the project root — it is. ✓
- This project uses **no `@/` path aliases**, so there's nothing to misresolve. ✓
- Node is pinned (`engines.node >= 18`) to avoid "builds locally, fails in Lovable." ✓
- No `.env` / secrets needed. ✓
- Don't rename or delete the GitHub repo after connecting — it breaks Lovable sync.

## Known limitations to finish inside Lovable (intentional, not bugs)
- Hero uses the engineered network/blueprint animation (no stock video — that's a brand-safe
  choice; drop real footage into `Hero.tsx` later).
- Single-page scroll. To make nav items real routes (and get room-to-room page transitions),
  add `react-router-dom` and split sections into routes — easy first task for Lovable.
