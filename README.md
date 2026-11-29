# Varenne

A complete React / Vite architecture studio website inspired by the editorial composition and interaction patterns of kononenkogroup.com, with original Varenne branding, a slate / cool white / ink navy palette and neutral AI-generated imagery.

## Run and build

```sh
npm install
npm run dev
npm run build
npm run check
npm run preview
```

The build emits a static HTML entry point for every route, plus a sitemap, robots.txt and 404 entry. The React application handles navigation, native back/forward history, and cross-page section links. No router or backend service is required.

## Pages

- `/`: the refined landing page, including interactive sketch fading, eight selected projects, the rotating philosophy graphic, light/dark transition, studio photo orbit, and editorial footer.
- `/work`: grid, list, and draggable / keyboard-pannable gallery views, with zoom/reset controls.
- `/work/<project-slug>`: eight project pages, each with metadata, narrative, spatial and elevation concept drawings, detail/masonry/slider photo modes, keyboard-accessible full-screen image viewer, and next-project navigation.
- `/about`: studio philosophy, office directory, team portraits and selected design studies.
- `/contact`: contact channels and a project enquiry flow that prepares a reviewable email draft. It does not transmit form data to a server.
- `/legal`: site information and illustrative-content disclosure.

## Content and imagery

All project and studio content is illustrative, including locations, names, areas and contact details. Replace `hello@varenne.studio` and the office information with real business details before using the site for an operating studio. The enquiry tool opens the visitor’s email app; it does not claim to submit a message or connect to a nonexistent backend.

All generated photographs are stored in `public/images/`. See `IMAGE-PROMPTS.md` for the prompt brief set. Architectural concept diagrams are native SVG rendered by React. Project and team records live in `src/data.js`.

## Validation

`npm run check` validates all static page entries, required project content, generated image files, metadata, sitemap and 404 support. Browser QA covers real navigation, portfolio view switching, project gallery controls, lightbox navigation, enquiry drafting/editing and desktop/mobile fit.
