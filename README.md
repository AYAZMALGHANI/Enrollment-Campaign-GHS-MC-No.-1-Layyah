# GHS MC No. 1, Bumbay Bazar, Layyah — Admission Campaign 2026–27

A responsive, bilingual (English / Urdu) admission guide for **Government High School, MC No. 1, Bumbay Bazar, Layyah**. The app presents the school's main features as accessible tabs, provides ready-to-adapt advertisement formats, and includes a three-step admission survey for 2026–27.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (normally `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## Add your own photographs

The app intentionally does **not** include generated or stock photographs. Add your own images to `public/images/` using the exact filenames listed in [`public/images/README.md`](public/images/README.md):

| Section | File |
| --- | --- |
| Hero / school exterior | `school-exterior.jpg` |
| Classrooms | `classrooms.jpg` |
| Science Lab | `science-lab.jpg` |
| Computer Lab | `computer-lab.jpg` |
| ECCE Room | `ecce-room.jpg` |
| Quality of Education | `quality-education.jpg` |
| Modern AV Aids | `av-aids.jpg` |
| Character Building | `character-building.jpg` |
| Community Involvement | `community-involvement.jpg` |
| Achievements | `achievements.jpg` |
| Advertisements | `ad-banner.jpg` |
| Survey 2026–27 | `parents-admission.jpg` |

Until a file is present, the relevant section shows a designed placeholder with the expected filename. Add files while the dev server is running and refresh the page; a production build includes the images present in `public/images` at build time.

Recommended image size: 1600 × 1000 px, JPG or PNG, under 500 KB. Follow the school's photo-consent policy for images of minors.

## Content and branding

- School copy, tab content, ad templates, and survey wording live in `src/data.js` and the section components.
- Replace the school name, address, and office details in `src/data.js` if they need to change.
- The header and footer deliberately avoid inventing a phone number or email address. Add them in `SCHOOL.contact` (`phone`, `email`) when official details are available; the survey receipt can then offer an email draft.
- The site uses a system font stack with Urdu-friendly fallbacks; no external fonts or CDN requests are required.

## Survey behaviour

The survey is a three-step form with validation, a review step, and a local application reference (`GHS-26-######`). Submissions are saved in the browser's `localStorage` under `ghs-mc1-applications-2026` (up to 50 records). This keeps the app self-contained and avoids collecting personal data through an unauthenticated endpoint.

The form uses native autocomplete hints (name, phone, email, date of birth) and mobile enter-key hints (`next` / `done`) so parents can move through the steps quickly on a phone without hunting for the buttons.

For production use, connect the form to a school-approved intake service or database. The success screen currently offers printing, PDF saving, and a plain-text download; it also shows a clear note about local storage. A mailto fallback appears automatically if `SCHOOL.contact.email` is set.

## Accessibility

- Semantic landmarks, skip link, visible focus styles, and keyboard-operable tabs (arrow keys, Home, End).
- Form labels, field-level errors, an alert summary, and `aria-live` status messages.
- `prefers-reduced-motion` is respected for animations and smooth scrolling.
- Print styles are included for the application receipt and the flyer ad.

## Project structure

```text
src/
  App.jsx              page shell and language/tab state
  data.js              school copy and tab content
  i18n.js              bilingual helpers
  components/          Header, Icon, Photo, TabPanel
  sections/            Hero, Programmes, Advertisements, Survey, Footer
  styles.css           design system, layout, responsive rules
public/
  images/              your photographs
  favicon.svg
```
