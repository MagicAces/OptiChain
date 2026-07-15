# OptiChain Consulting — Website

Modern, animated marketing site for **OptiChain Consulting** — a Ghana-based supply
chain advisory & business-setup firm.

_Empowering Supply Chains. Enabling Growth._

Built with **Vite + React + TypeScript + Tailwind CSS v4 + Motion**.

---

## Quick start (run it locally)

```bash
npm install
npm run dev
```

Then open the URL it prints (default http://localhost:5173).

Other commands:

```bash
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

---

## Deploying (GitHub) — pick one

### Option A — automatic (recommended)

A GitHub Actions workflow is already included at
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

1. Create a new GitHub repo and push this project to it.
2. On GitHub: **Settings → Pages → Build and deployment → Source = "GitHub Actions"**.
3. Every push to `main` now auto-builds and deploys.
   Your site goes live at **`https://<your-username>.github.io/<repo-name>/`**.

The workflow automatically sets the correct base path from your repo name — nothing to edit.

### Option B — manual, one command

```bash
npm run deploy
```

This builds and pushes `dist/` to a `gh-pages` branch using the `gh-pages` package.
If you use this route, set the base path to your repo name first — see below.

### Base path note

For a GitHub **project** site (`https://user.github.io/repo/`), assets must be served
from `/repo/`. This is controlled by the `DEPLOY_BASE` env var read in
[`vite.config.ts`](vite.config.ts):

- **Option A** sets it for you.
- **Option B** / custom host: build with it set, e.g. (PowerShell)
  `$env:DEPLOY_BASE="/your-repo-name/"; npm run build`
- Deploying to a **custom domain** or a user/organization root site
  (`https://user.github.io/`)? Leave `DEPLOY_BASE` unset — the default `/` is correct.

You can also deploy the `dist/` folder to **Vercel** or **Netlify** with zero config
(no base path needed there).

---

## ✏️ Swapping the founder photos (placeholders → real)

The two founder portraits are **temporary placeholders**. To use the real photos:

1. Prepare two images — a portrait crop (roughly **4:5**, e.g. 560×680px) works best.
   JPG or WebP, ideally under ~300 KB each.
2. Drop them into [`public/team/`](public/team/), replacing these exact files:
   - `public/team/matilda.jpg` → Matilda Ogolo
   - `public/team/vivian.jpg`  → Vivian Adu Amankwa
3. Keep the **same file names** and nothing else needs to change. (Prefer different
   names? Update the `photo:` paths in [`src/data/site.ts`](src/data/site.ts).)

If an image is ever missing, the card gracefully falls back to the founder's initials
in a branded gradient — so the site never looks broken.

---

## Editing content

Nearly all text — headline, services, strengths, process steps, founder bios,
stats, contact email — lives in one file:

**[`src/data/site.ts`](src/data/site.ts)**

Change copy there and it updates across the site. The contact email and location are
also set there (currently `matilda.bemps@gmail.com`, Accra, Ghana).

### The contact form (make it deliver real emails)

Out of the box the form opens the visitor's email app pre-filled (works anywhere, no
backend). To have submissions land in an inbox automatically:

1. Go to **[web3forms.com](https://web3forms.com)**, enter the OptiChain email, and copy
   the free **access key** (no account needed).
2. Paste it into `web3formsKey` in [`src/data/site.ts`](src/data/site.ts).

That's it — the form now sends real emails, with sending / success / error states handled
for you. Leave the key blank to keep the mail-app fallback.

---

## Project structure

```
public/team/           founder photos (swap these)
src/
  data/site.ts         ← all site content lives here
  index.css            design tokens (colors, fonts) + animations
  components/          Hero, Services, Team, Process, Contact, …
```

## Themes — Midnight & Daylight

The site ships with **two themes**, switchable via the sun/moon toggle in the nav:

- **Midnight** (default) — the bold dark look: deep navy, glowing emerald/cyan.
- **Daylight** — a warm, premium "trusted advisor" look: off-white, deep-navy
  text, emerald as a refined accent.

The choice persists per visitor (localStorage). To change the **default** for
first-time visitors, edit the fallback in the theme script at the bottom of
[`index.html`](index.html) (`'light'` or `'dark'`).

Both themes are driven by CSS variables in [`src/index.css`](src/index.css)
(`:root` for dark, `:root[data-theme="light"]` for light), so brand colours can
be tuned in one place.

## Design system

- **Signature gradient:** emerald → teal → cyan (growth & supply-chain flow)
- **Accent:** warm gold
- **Type:** Outfit (headings) · Inter (body) · JetBrains Mono (labels)

Respects `prefers-reduced-motion`, keyboard focus states, WCAG AA contrast in
both themes, and is fully responsive.
