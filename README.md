# NeuralEdge website

The corporate landing page for **NeuralEdge**, an AI Solutions and Business Transformation
company: AI consulting, custom AI agents and business automation.

It is a single page with twelve sections (navigation, hero, problem, services, benefits,
how we work, about, principles, project discussion, FAQ, contact and footer). There is no
backend, database, sign-in or payment system: the build produces plain static files.

## Built with

- React 19 and TypeScript
- Vite (through TanStack Start, which renders the page to static HTML at build time)
- Tailwind CSS v4
- Lucide React icons
- CSS-only animations, which respect the visitor's reduced-motion setting

## Project structure

```
src/
  config/siteConfig.ts   Contact details, navigation, tagline: edit business details here
  lib/contact.ts         Builds the WhatsApp and email links from siteConfig
  components/            One file per page section (Navbar, Hero, Services, FAQ, ...)
  components/ui/         Shared building blocks (button, accordion)
  hooks/                 Scroll tracking for the navigation
  routes/index.tsx       The page: page title, description and section order
  routes/__root.tsx      HTML shell, fonts, favicon
  styles.css             Design system: colours, fonts, animations
public/
  favicon.svg
  robots.txt
```

## Local setup

You need Node.js 20 or newer.

```sh
git clone <your-repository-url>
cd <repository-name>
npm install
npm run dev
```

## Commands

| Command           | What it does                                          |
| ----------------- | ----------------------------------------------------- |
| `npm run dev`     | Starts the local development server                   |
| `npm run build`   | Creates the production build                          |
| `npm run preview` | Serves the production build locally                   |
| `npm test`        | Runs the tests (WhatsApp and email link construction) |
| `npm run lint`    | Checks the code style                                 |

## Production build

```sh
npm install && npm run build
```

The finished static site is written to **`dist/client`**: `index.html`, the `assets`
folder, `favicon.svg` and `robots.txt`. That folder can be uploaded to any static host.
(`dist/server` is also produced; a static host does not need it.)

## Updating contact details

Open `src/config/siteConfig.ts` and change the values under `contact`:

```ts
const contact = {
  email: "you@example.com",
  whatsappNumber: "+234 800 000 0000", // international format, with country code
  whatsappMessage: "Hello NeuralEdge, ...", // prefilled in the WhatsApp chat
  emailSubject: "Project enquiry for NeuralEdge",
};
```

Every button, the contact section and the footer read from this one place. If a value is
left as `""`, the site shows "coming soon" for it instead of a broken link.

## GitHub export

In Lovable, connect the project to GitHub (GitHub button in the editor). Every change is
then committed to your repository, and the code there runs without Lovable.

## Deploying with GitHub Actions

The workflow in `.github/workflows/deploy.yml` builds the site and deploys it to GitHub
Pages whenever changes are pushed to `main`. It can also be started manually from the
repository's **Actions** tab. The workflow publishes `dist/client` and configures the
correct base path for the repository, so local development continues to use `/`.

Before the first run, enable Pages in **Settings > Pages** and select **GitHub Actions** as
the deployment source. The published URL is shown in the deployment job and under
**Settings > Pages**.

## Still to add

- **Sitemap.** `sitemap.xml` needs the site's final web address. Once the domain is known,
  add `public/sitemap.xml` listing `https://<your-domain>/` and add the line
  `Sitemap: https://<your-domain>/sitemap.xml` to `public/robots.txt`.
- **Proof.** The principles section (`src/components/Credibility.tsx`) is ready to take
  genuine testimonials, client logos or results when they exist.
