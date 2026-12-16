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

- Edit the introduction in `src/app/page.tsx` and the timeline in `src/components/Resume.tsx`.
- Add a project in `src/app/projects/<slug>/page.mdx`. The project export supplies the archive and sitemap. The path defines the public URL.
- The Mosaed feature and interactive case study use `src/components/Mosaed.tsx` and `src/components/MosaedTour.tsx`. The mobile and web captures in `public/projects/mosaed` use demo records.
- The booking previews in `src/components/SelectedProjects.tsx` use artwork from the [Ehjezlee](https://play.google.com/store/apps/details?id=com.move_fwd.ehjezly_customer) and [Malaeb](https://play.google.com/store/apps/details?id=com.stepfwd.malaeb_client) store listings.
- Shared page styles live in `src/styles/portfolio.css`. Update `src/app/opengraph-image.jpg` when the featured work changes.

## License

This project started from Tailwind UI’s Spotlight template.
This site template is a commercial product and is licensed under the [Tailwind UI license](https://tailwindui.com/license).
