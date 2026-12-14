# Feranet

Florian's field notebook — Linux & Windows guides and instant search — built with **Next.js 16**, React 19, Tailwind CSS 4 and a React Three Fiber 3D hero.

- **Landing page** — `/`, with a 3D hero ([`components/three`](components/three))
- **Portfolio** — `/portfolio`, and a printable **CV** — `/cv` (content in [`lib/cv.ts`](lib/cv.ts))
- **Personal links** — LinkedIn, GitHub and SIRET, set in [`lib/site.ts`](lib/site.ts). The contact form is the only way to reach me: the email address is never displayed
- **Wiki** — `/wiki`, generated from the Markdown files in [`content/wiki`](content/wiki)
- **Client space** — its own app (incident tickets and projects): <https://client.feranet.fr> ([Fl0wyn/client.feranet.fr](https://github.com/Fl0wyn/client.feranet.fr)); `/tickets` redirects there, and so does the former address sav.feranet.fr

## Getting started

```sh
git clone https://github.com/Fl0wyn/feranet.fr.git
cd feranet.fr
pnpm install
cp .env.example .env.local
pnpm dev
```

Then open <http://localhost:3000>. Press <kbd>Ctrl</kbd> + <kbd>K</kbd> anywhere to search the wiki and links.

## Languages (EN / FR)

The interface is available in English and French. Like the dark mode, the language follows the browser
preference (`Accept-Language`) until the visitor picks one with the header toggle (stored in the `locale` cookie).
URLs stay the same: [`proxy.ts`](proxy.ts) rewrites each request to `app/[lang]/…`, so every page is prerendered
in both languages. `/fr/...` or `/en/...` links force a language and redirect to the plain URL.

UI strings live in [`lib/i18n/dictionaries.ts`](lib/i18n/dictionaries.ts). Wiki articles stay in English.

## Writing wiki pages

Add a Markdown file to `content/wiki/<section>/<slug>.md` (sections: `linux`, `windows`, `glpi`, `archives`).
The first `# Heading` becomes the page title and the first paragraph its description. GitHub Flavored Markdown,
syntax highlighting (Shiki) and `::: info` / `::: tip` / `::: warning` callouts are supported.

## Contact form

The contact form on the home page (`#contact`) creates a request in the client space for every message, through
its inbound API (`POST https://client.feranet.fr/api/contact`, authenticated with the shared secret `SAV_INBOUND_TOKEN`;
set `SAV_API_URL` to target a local copy). If the client space is unreachable, the email copy still goes out. To also receive each message by email (an HTML message in the site's colors, with a plain-text version and Reply / Open request buttons), install the **Resend** integration from the Vercel
Marketplace: it adds `RESEND_API_KEY` to the project (Vercel has no mail service of its own and recommends an HTTP
API over SMTP). The recipient is set in `CONTACT_TO` (required for the email copy; the address is kept out of the code). Optional:
`CONTACT_FROM` (sender, once `feranet.fr` is verified in Resend) — see [`.env.example`](.env.example). Spam is filtered with a hidden honeypot field and a minimum fill time.

## Scripts

| Command      | Description              |
| ------------ | ------------------------ |
| `pnpm dev`   | Start the dev server     |
| `pnpm build` | Production build         |
| `pnpm start` | Serve the production build |
| `pnpm lint`  | Type-check the project   |
