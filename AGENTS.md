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

## Project decisions
- Site language and list filters live in the URL search params (`lang`, `service`, `product`), so the server renders the right `lang`/`dir` and reloads keep them.
- All copy is a `{ fa, en }` pair: lists in `src/data/`, one-off strings beside their component via `t()`, so neither language can be missing.
- Pictures are `.webp` files in `src/assets/img`, declared with `picture()` from `src/data/images.ts`, so a missing file fails at once.
- Scroll reveals use `data-reveal` plus `useScrollReveal`, which hides only what is below the screen, so content never depends on the animation.
- Generated images render through `ConceptImage`, which always adds the AI label.
- Sections set a color scope class (`ivory`, `soft`, `sand`, `beige`) that repaints the semantic tokens; components never pick raw colors.
- Fonts are self-hosted through Fontsource, so pages do not depend on Google's servers.
