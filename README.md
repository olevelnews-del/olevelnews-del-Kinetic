# Landing page (static site)

A standalone, static landing page. No backend, no build step, no internet needed to browse it.

## Run it on Linux Mint

### Option 1: open the file directly (simplest)

1. Open the folder `landing-page` in the file manager (Nemo).
2. Double-click `index.html`, or right-click it and choose **Open With → Firefox** (or Chromium).

Everything works this way, including the simulations and the form validation. The form will show "Registration is not connected yet" because no backend is set up, which is the intended behaviour.

### Option 2: run a local server (recommended for testing)

Linux Mint normally includes Python 3. Open a terminal (Ctrl+Alt+T) and run:

```bash
cd ~/path/to/landing-page
python3 -m http.server 8000
```

Replace `~/path/to/landing-page` with the real folder location. For example, if it is in Downloads:

```bash
cd ~/Downloads/landing-page
python3 -m http.server 8000
```

Then open a browser and go to:

```
http://localhost:8000
```

To stop the server, press **Ctrl+C** in the terminal.

If `python3` is not found, install it with:

```bash
sudo apt update && sudo apt install python3
```

## Project layout

```
landing-page/
├── index.html                 Main page (all 15 sections)
├── README.md                  This file
├── TESTING.md                 Manual test checklist
├── PLACEHOLDERS.md            Everything that must be replaced later
└── assets/
    ├── css/styles.css         Design system (colours, type, layout, components)
    ├── js/config.js           Editable content: brand name, subjects, chapters, form endpoint
    ├── js/simulations.js      Three conceptual physics demos (labelled as demos)
    ├── js/app.js              Renders subjects and chapters, mobile menu, form logic
    └── img/
        ├── favicon.svg        Browser tab icon
        └── og-card.svg        Social-share preview image (SVG)
```

## Editing content

Almost all text that changes over time is in `assets/js/config.js`:

- `brandName`: temporary name, currently "Placeholder Lab".
- `registrationEndpoint`: leave empty for now (see below).
- `SUBJECTS`: subject statuses. Only Physics is marked "available".
- `CHAPTERS`: chapter cards. Currently **sample placeholders**, not verified chapters.

Some headings and paragraphs are written directly in `index.html`.

## Registration form

The form validates input and then sends it to `registrationEndpoint`.

- **While `registrationEndpoint` is empty** (the default), the form does not send anything. It shows: "Registration is not connected yet." This is deliberate, so no fake success is shown.
- **When you set an endpoint** (an HTTPS URL that accepts a JSON POST), the form shows success only if the server replies with HTTP 2xx. Any other result shows an error and keeps the entered data.

The data sent: `name`, `school`, `class` (SSC or HSC), `phone`, `subjects`, `interest`, `consent`, `submittedAt`, `source`.

Do not put secret keys in these files. Keep any credentials on the server side.

## Replacing the demos later

The three simulations are standalone previews written for this site. Each has its equation in a comment in `assets/js/simulations.js`. To connect the real Physics prototype later, either embed it in an `<iframe>` or replace the matching entry in `DEFS` with calls into the prototype's engine.

## Requirements

Any modern browser: Firefox, Chromium, or Chrome. No internet connection is needed to view the page, except that the page uses system fonts only.
