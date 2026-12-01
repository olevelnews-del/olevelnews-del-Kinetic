/* Page behaviour: renders data-driven sections, mobile menu, and the registration form. */
(function () {
  "use strict";
  var cfg = window.SITE_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Brand placeholders come from config, so they can be replaced in one place.
  if (cfg.brandName) {
    $$("#brand-name, #footer-brand, #footer-brand-2").forEach(function (el) { el.textContent = cfg.brandName; });
  }
  if (cfg.contactEmail) {
    $("#contact-slot").innerHTML = '<a href="mailto:' + cfg.contactEmail + '">' + cfg.contactEmail + "</a>";
  }
  $("#year").textContent = new Date().getFullYear();

  // ---------- Subjects (from SUBJECTS config) ----------
  function renderSubjects() {
    var grid = $("#subject-grid");
    var subjects = window.SUBJECTS || [];
    var phys = subjects.filter(function (s) { return s.status === "available"; });
    var rest = subjects.filter(function (s) { return s.status !== "available"; });
    var html = "";
    phys.forEach(function (s) {
      html += '<article class="subject featured" aria-labelledby="subj-' + s.id + '">' +
        '<span class="badge available">' + esc(s.statusLabel) + "</span>" +
        '<h3 id="subj-' + s.id + '" style="font-size:2rem;margin-top:8px">' + esc(s.name) + "</h3>" +
        "<p>" + esc(s.blurb) + "</p>" +
        '<a class="btn btn-primary" href="#chapters" style="align-self:flex-start;margin-top:auto">See available chapters</a>' +
        "</article>";
    });
    html += '<div class="subject-small-grid" style="grid-column:1/-1">';
    rest.forEach(function (s) {
      html += '<article class="subject" aria-labelledby="subj-' + s.id + '">' +
        '<span class="badge coming">' + esc(s.statusLabel) + "</span>" +
        '<h3 id="subj-' + s.id + '" style="font-size:1.2rem">' + esc(s.name) + "</h3>" +
        "<p>" + esc(s.blurb) + "</p>" +
        '<button type="button" class="btn btn-outline interest-btn" data-subject="' + esc(s.name) + '" style="min-height:40px;padding:8px 16px;font-size:14px">Tell me when it arrives</button>' +
        "</article>";
    });
    html += "</div>";
    grid.innerHTML = html;
    grid.addEventListener("click", function (e) {
      var b = e.target.closest("[data-subject]");
      if (!b) return;
      var name = b.getAttribute("data-subject");
      $$("input[name=subjects]").forEach(function (cb) { cb.checked = cb.value === name; });
      document.getElementById("early-access").scrollIntoView({ behavior: "smooth" });
    });
  }

  // ---------- Chapters (from CHAPTERS config) ----------
  function renderChapters() {
    var grid = $("#chapter-grid");
    var list = window.CHAPTERS || [];
    if (!list.length) {
      grid.innerHTML = '<div class="quote-empty">Verified chapters will appear here soon.</div>';
      return;
    }
    grid.innerHTML = list.map(function (c) {
      var isSample = c.status !== "available";
      return '<article class="chapter">' +
        '<div class="chapter-preview"><canvas data-sim="' + esc(c.demo || "") + '" data-preview="1" role="img" aria-label="Conceptual preview: ' + esc(c.title) + '"></canvas></div>' +
        '<div class="chapter-body">' +
        '<div class="chapter-meta"><span class="badge ' + (isSample ? "sample" : "available") + '">' + (isSample ? "Sample placeholder" : "Available") + "</span>" +
        (c.demo ? '<span class="tag-demo">Conceptual demo</span>' : "") + "</div>" +
        "<h3>" + esc(c.title) + "</h3>" +
        "<p>" + esc(c.summary) + "</p>" +
        (isSample
          ? '<p class="chapter-note">Placeholder card. The verified chapter will replace this content.</p>' +
            '<a class="btn btn-outline" href="#experience">Try the physics demo above</a>'
          : '<a class="btn btn-primary" href="' + esc(c.url || "#chapters") + '">Explore chapter</a>') +
        "</div></article>";
    }).join("");
  }

  // ---------- Mobile menu ----------
  var toggle = $("#menu-toggle"), links = $("#nav-links");
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  $$("#nav-links a").forEach(function (a) {
    a.addEventListener("click", function () {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  // ---------- Share ----------
  var share = $("#share-btn");
  if (share) share.addEventListener("click", function (e) {
    e.preventDefault();
    var data = { title: document.title, url: location.href };
    if (navigator.share) navigator.share(data).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { share.textContent = "Link copied"; });
  });

  // ---------- Registration form ----------
  var form = $("#interest-form"), statusBox = $("#form-status"), submitBtn = $("#submit-btn");
  // Named access like form.name is unsafe (form.name is the form's own attribute), so use explicit lookups.
  var F = {
    name: $("#f-name"), school: $("#f-school"), "class": $("#f-class"), phone: $("#f-phone"),
    consent: $("#f-consent"), website: form.querySelector("input[name=website]")
  };
  var inFlight = false;

  function setStatus(kind, html) {
    statusBox.className = "form-status show " + kind;
    statusBox.innerHTML = html;
  }
  function setErr(id, field, msg) {
    var el = document.getElementById(id);
    if (el) el.textContent = msg || "";
    if (field) field.setAttribute("aria-invalid", msg ? "true" : "false");
  }
  function normalizePhone(v) { return v.replace(/[\s-]/g, ""); }
  function validPhone(v) { return /^(\+?880|0)?1[3-9]\d{8}$/.test(normalizePhone(v)); }

  function validate() {
    var ok = true, first = null;
    function fail(id, field, msg) { setErr(id, field, msg); ok = false; if (!first) first = field; }
    function pass(id, field) { setErr(id, field, ""); }

    var name = F.name, school = F.school, cls = F["class"], phone = F.phone;
    name.value.trim() ? pass("e-name", name) : fail("e-name", name, "Please enter the student name.");
    school.value.trim() ? pass("e-school", school) : fail("e-school", school, "Please enter the school or college.");
    cls.value ? pass("e-class", cls) : fail("e-class", cls, "Please choose SSC or HSC.");
    if (!phone.value.trim()) fail("e-phone", phone, "Please enter a contact number.");
    else if (!validPhone(phone.value)) fail("e-phone", phone, "Enter a valid Bangladeshi mobile number, for example 01XXXXXXXXX.");
    else pass("e-phone", phone);

    var interestChecked = !!form.querySelector("input[name=interest]:checked");
    if (!interestChecked) { setErr("e-interest", null, "Please choose one option."); ok = false; if (!first) first = form.querySelector("input[name=interest]"); }
    else setErr("e-interest", null, "");

    if (!F.consent.checked) { setErr("e-consent", null, "Please agree so we can contact you about this project."); ok = false; if (!first) first = F.consent; }
    else setErr("e-consent", null, "");

    if (first) first.focus();
    return ok;
  }

  // Clear an error when the user fixes the field.
  form.addEventListener("input", function (e) {
    var t = e.target;
    if (t.name === "name") setErr("e-name", t, t.value.trim() ? "" : "Please enter the student name.");
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (inFlight) return;                       // duplicate-click guard
    if (F.website.value) { setStatus("ok", "Thank you for your interest. We will share updates when more information becomes available."); return; } // honeypot: silently accept bots
    if (!validate()) { setStatus("err", "Please fix the highlighted fields and try again."); return; }

    var endpoint = (cfg.registrationEndpoint || "").trim();
    if (!endpoint) {
      // No backend configured: say so honestly and never claim a successful submission.
      setStatus("info", "Registration is not connected yet. Your details have not been sent. The site owner needs to set up the form backend (see README.md).");
      return;
    }

    var data = {
      name: F.name.value.trim(),
      school: F.school.value.trim(),
      class: F["class"].value,
      phone: normalizePhone(F.phone.value),
      subjects: $$("input[name=subjects]:checked").map(function (c) { return c.value; }),
      interest: form.querySelector("input[name=interest]:checked").value,
      consent: true,
      submittedAt: new Date().toISOString(),
      source: location.pathname
    };

    inFlight = true;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner" aria-hidden="true"></span> Sending...';
    setStatus("info", "Sending your details...");

    var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = setTimeout(function () { if (controller) controller.abort(); }, 15000);

    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: controller ? controller.signal : undefined
    }).then(function (res) {
      if (!res.ok) throw new Error("status " + res.status);
      return res.json().catch(function () { return {}; });
    }).then(function () {
      // Success only after the backend answered OK.
      form.reset();
      F["class"].value = "";
      setStatus("ok", "Thank you for your interest. We will share updates when more information becomes available.");
      submitBtn.textContent = "Registered";
    }).catch(function () {
      setStatus("err", "We could not save your details. Please check your connection and try again. Your details were not confirmed as received.");
      submitBtn.disabled = false;
      submitBtn.textContent = "Register my interest";
    }).finally(function () {
      clearTimeout(timer);
      inFlight = false;
    });
  });

  // ---------- Reveal on scroll (subtle, reduced-motion aware) ----------
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    $$(".card, .subject, .principle, .steps li").forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  renderSubjects();
  renderChapters();
  // Chapter canvases are created after simulations.js has run, so mount them now.
  if (window.SimDemos) window.SimDemos.mountAll();
})();
