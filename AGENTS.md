<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- **One static page.** The site is a single prerendered route (`src/routes/index.tsx`) whose menu links are in-page hash anchors; no backend, auth, database or server functions. Why: it must deploy as static files on Render (`dist/client`) and run without Lovable.
- **Business details live in `src/config/siteConfig.ts`.** Components never hard-code contact details, navigation or brand lines; links are built in `src/lib/contact.ts`. Why: the owner updates details in one place.
- **One section per file in `src/components/`**, composed in `src/routes/index.tsx`. Why: matches the structure the owner asked for.
- **Motion is CSS only** (utilities in `src/styles.css`), guarded by `prefers-reduced-motion`; no animation libraries. Why: performance and minimal dependencies.
