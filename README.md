# ProfileForge

Build your professional profile once, export it everywhere. ProfileForge is a
static, client-side web app that generates three artifacts from a single source
of data:

- **PDF / DOCX CV** — a printable resume with a clean editorial layout.
- **GitHub profile README** — styled for rendering directly on your GitHub profile.
- **Portfolio project (.zip)** — a real Vite + TypeScript + Tailwind project you can
  unzip, customize, and deploy.

Works fully offline in the browser: all processing happens client-side, data is
stored in `localStorage`, and nothing is uploaded anywhere.

## Features

- **One source of truth** — fill in personal info, education, experience, projects,
  skills, and awards once; every export is derived from the same data.
- **Live previews** — switch between CV, README, and portfolio previews with zoom controls.
- **i18n** — English and Spanish for both the app and every generated artifact.
- **Dark / light themes** — two built-in palettes with no flash of wrong theme on load.
- **Deterministic styling** — inline skill icons (simple-icons / devicon) and a
  hash-based palette so generated artifacts render standalone on GitHub and the web.

## Getting started

```sh
pnpm install
pnpm dev
```

Then open the printed local URL.

## Scripts

| Script              | Description                                  |
| ------------------- | -------------------------------------------- |
| `pnpm dev`          | Start the development server                 |
| `pnpm build`        | Build the static site into `build/`          |
| `pnpm preview`      | Preview the production build locally         |
| `pnpm check`        | Run `svelte-check` type checking             |
| `pnpm pack`         | Package the dist as an npm tarball           |

## Tech stack

- [SvelteKit](https://kit.svelte.dev) (Svelte 5 runes) with `adapter-static`
- [Tailwind CSS](https://tailwindcss.com) v4
- [docx](https://docx.js.org), [jsPDF](https://github.com/parallax/jsPDF), and
  [html2canvas-pro](https://github.com/niklasvh/html2canvas-pro) for exports
- [JSZip](https://stuk.github.io/jszip/) for the portfolio project package

## Project structure

```
src/lib/
  components/   UI: ResumeBuilder shell, forms, previews, ui primitives
  data/         Sample resume data
  export/       Download helpers, PDF and DOCX generation
  generate/     Artifact builders (README, portfolio site, portfolio zip)
  i18n/         Locale detection and message catalogs
  state/        Svelte runes state (resume data, localStorage persistence)
  types/        ResumeData model
  routes/       Static SvelteKit shell
```

## License

[MIT](LICENSE)