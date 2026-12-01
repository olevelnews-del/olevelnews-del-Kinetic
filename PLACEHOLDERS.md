# Placeholders to replace before launch

Everything below is temporary. Do not launch until each item is replaced or confirmed.

## Brand and identity
- [ ] **Brand name** ("Placeholder Lab"). Change in `assets/js/config.js` (`brandName`) and in `index.html` (page title, nav, footer, and the logo text).
- [ ] **Logo** (currently a simple yellow tile with a circle icon). Replace the SVG in `index.html` and `assets/img/favicon.svg`.
- [ ] **Social-share image** (`assets/img/og-card.svg`). Export a 1200×630 PNG or JPG and update `og:image`. Some platforms do not accept SVG.
- [ ] **Canonical URL and absolute `og:image` link**, after the domain is known.

## Content that must be verified
- [ ] **Physics chapter cards** (`CHAPTERS` in `config.js`). Currently sample titles and summaries. Replace with verified chapters from the prototype. Set `status` to `"available"` and add a `url` to each chapter's page.
- [ ] **Physics "available" claim.** Confirm which chapters truly work before the site says "available."
- [ ] **Conceptual demos.** Each is a standalone demonstration, not the prototype. Replace or link to the real simulations once verified.
- [ ] **Hero and "What we are building" illustrations.** These are conceptual. Replace with real screenshots when the product is ready.

## Pricing and purchasing
- [ ] **Pricing section.** Currently says pricing will be announced. Update only when the price and package are finalised.
- [ ] **FAQ answer on cost**. Currently says the price has not been decided.

## Contact and legal
- [ ] **Contact details** (`contactEmail` in `config.js`). Currently blank, so the footer shows "to be added."
- [ ] **Privacy Policy** (`#privacy` in the footer). Currently one placeholder line. Write and review the real policy, including how student data is stored and deleted.
- [ ] **Terms and Conditions**. Currently a link to a placeholder. Write the real terms.
- [ ] **Consent wording** on the form. Review with a privacy advisor, especially for students under 18.

## Social and links
- [ ] **Social media links** (`socialLinks` in `config.js`). Currently empty, so none are shown. Add only real URLs.
- [ ] **Facebook, YouTube, Instagram, WhatsApp** links. Add only once the accounts exist.

## Registration backend
- [ ] **Form endpoint** (`registrationEndpoint` in `config.js`). Currently empty, so the form shows "not connected." Set up a backend that accepts a JSON POST, then test it.
- [ ] **Data storage and retention**. Decide where submissions are stored and how they are deleted on request.

## Analytics
- [ ] **Analytics** (`analyticsId` in `config.js`). Currently empty and not wired to any script. Add only with a privacy-respecting setup and a consent decision.

## Future content
- [ ] **Videos.** Two videos to produce: a 30–60 second phone clip of one physics experiment, and a screen recording of a real simulation with narration. Add them in the "Try the experience" section.
- [ ] **Student feedback.** The page has no testimonials, on purpose. Add only real, approved feedback.
- [ ] **Subject-interest and suggestion collection.** Currently handled through the form. Set up the backend before relying on it.
