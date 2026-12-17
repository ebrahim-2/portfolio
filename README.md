# Ebrahim Alkhamesi

Personal portfolio at [ebrahim.pro](https://ebrahim.pro), built with Next.js, React, TypeScript and MDX.

## Local development

```sh
bun install --frozen-lockfile
bun run dev
```

Open [localhost:3000](http://localhost:3000). Set `NEXT_PUBLIC_SITE_URL` to override the default public address used for metadata and the sitemap.

Run `bun run lint` and `bun run build` before publishing. Use `bun run start` to preview the production build.

## Changing the portfolio

- Edit the introduction and chapters in `src/app/page.tsx`. The About page uses `src/components/Resume.tsx` for work history.
- Add a project in `src/app/projects/<slug>/page.mdx`. The project export supplies the archive and sitemap. The path defines the public URL.
- The Mosaed feature and interactive case study use `src/components/Mosaed.tsx` and `src/components/MosaedTour.tsx`. The mobile and web captures in `public/projects/mosaed` use demo records.
- The booking previews in `src/components/SelectedProjects.tsx` use artwork from the [Ehjezlee](https://play.google.com/store/apps/details?id=com.move_fwd.ehjezly_customer) and [Malaeb](https://play.google.com/store/apps/details?id=com.stepfwd.malaeb_client) store listings.
- Shared page styles live in `src/styles/portfolio.css`. Update `src/app/opengraph-image.jpg` when the featured work changes.

## Interactive homepage

The year links and chapter selection live in `src/components/Retro.tsx`. Match each year to a scene in `Display.ts` and a static fallback in `public/terminal-YYYY.webp`. The Three.js computer uses a canvas texture. Touch browsers defer loading the model until interaction. Reduced motion and data saver use the static artwork. Magnet and Decrypted Text are adapted from React Bits.

The ledger simulation in `LedgerDemo.tsx` uses local component state and sample amounts. It never sends a transaction. The terminal accepts only predefined portfolio commands.

## Checking a release

Start the production build on loopback with `bun run start --hostname 127.0.0.1 --port 3387`. In a second shell run `node scripts/check-local-load.mjs` for two 10-second samples at 10 and 100 requests per second. The script requests HTML and an image directly and skips redirects. It measures local responses, excluding CDN, remote latency, JavaScript execution and third-party services.

Before a campaign, verify the deployed cache headers and hit rate, hosting bandwidth limits and Speed Insights data collection. Compare field performance and errors against the actual traffic curve.

## License

This project started from Tailwind UI’s Spotlight template.
This site template is a commercial product and is licensed under the [Tailwind UI license](https://tailwindui.com/license).
