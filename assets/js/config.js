/*
 * SITE CONFIGURATION: the single place to edit content that changes over time.
 *
 * - brandName: TEMPORARY placeholder. Replace when the final brand name is decided.
 * - registrationEndpoint: URL of your form backend. Leave empty and the form honestly
 *   shows "not connected yet" instead of faking a success.
 * - CHAPTERS: status "sample" entries are PLACEHOLDERS for layout only, not verified
 *   prototype chapters. Replace them with verified chapter information later.
 */
window.SITE_CONFIG = {
  brandName: "Placeholder Lab",
  tagline: "Don't just read. Experience.",
  contactEmail: "",
  registrationEndpoint: "",
  socialLinks: [],
  analyticsId: "",
  launchNote: "Pricing and the initial package will be announced when they are finalized."
};

window.SUBJECTS = [
  { id: "physics", name: "Physics", status: "available", statusLabel: "Available: selected chapters",
    blurb: "Explore motion, force, energy, gravity, mechanics, and physical relationships." },
  { id: "mathematics", name: "Mathematics", status: "coming", statusLabel: "Coming soon",
    blurb: "Explore equations, graphs, geometry, algebra, and mathematical relationships." },
  { id: "chemistry", name: "Chemistry", status: "coming", statusLabel: "Coming soon",
    blurb: "Explore atoms, molecules, chemical structures, reactions, and chemical processes." },
  { id: "biology", name: "Biology", status: "coming", statusLabel: "Coming soon",
    blurb: "Explore cells, anatomy, biological systems, and living processes." }
];

window.CHAPTERS = [
  { id: "forces-on-slope", title: "Forces on a slope", status: "sample", demo: "incline",
    summary: "What decides whether a block slides down a ramp, and how fast it speeds up." },
  { id: "springs-and-oscillation", title: "Springs and oscillation", status: "sample", demo: "spring",
    summary: "How stiffness and mass change the back-and-forth motion of a spring." },
  { id: "projectile-motion", title: "Projectile motion under gravity", status: "sample", demo: "projectile",
    summary: "How launch speed, angle, and gravity decide where a thrown object lands." }
];
