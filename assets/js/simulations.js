/*
 * CONCEPTUAL DEMONSTRATIONS: standalone previews, NOT the Physics prototype.
 * Each uses the standard textbook equation for its setup, integrated per frame.
 * Replace or connect to the real simulation engine later (see README.md).
 */
(function () {
  "use strict";
  var G = 9.8;

  var DEFS = {
    /* Block on incline with friction: a = g(sinθ − μcosθ) when it slides. */
    incline: {
      params: [
        { id: "angle", label: "Angle θ", min: 0, max: 60, step: 1, value: 30, unit: "°", decimals: 0 },
        { id: "mu", label: "Friction μ", min: 0, max: 1, step: 0.01, value: 0.2, unit: "", decimals: 2 }
      ],
      init: function () { return { s: 0, v: 0, hold: 0 }; },
      step: function (st, p, dt) {
        if (st.hold > 0) {
          st.hold += dt;
          if (st.hold > 1.5) { st.s = 0; st.v = 0; st.hold = 0; }
          return;
        }
        var th = p.angle * Math.PI / 180;
        var drive = G * Math.sin(th);
        var fr = G * p.mu * Math.cos(th);
        var a;
        if (st.v > 0) a = drive - fr;
        else if (drive > fr) a = drive - fr;
        else a = 0;
        var nv = st.v + a * dt;
        if (st.v > 0 && nv < 0) nv = 0;
        st.v = nv;
        st.s += st.v * dt;
        if (st.s >= 4) { st.s = 4; st.v = 0; st.hold = dt; }
      },
      draw: function (ctx, w, h, st, p) {
        var th = p.angle * Math.PI / 180;
        var BR = { x: w * 0.9, y: h * 0.84 };
        var L = Math.min(w * 0.8, (h * 0.62) / Math.max(Math.sin(th), 0.0001));
        var TL = { x: BR.x - L * Math.cos(th), y: BR.y - L * Math.sin(th) };
        ctx.fillStyle = "#172033";
        ctx.beginPath(); ctx.moveTo(TL.x, TL.y); ctx.lineTo(BR.x, BR.y); ctx.lineTo(TL.x, BR.y); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#F5B92E"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(TL.x, TL.y); ctx.lineTo(BR.x, BR.y); ctx.stroke();
        var bs = Math.max(w * 0.07, 24);
        var dist = (st.s / 4) * L;
        var P = { x: TL.x + Math.cos(th) * dist, y: TL.y + Math.sin(th) * dist };
        var C = { x: P.x + Math.sin(th) * bs / 2, y: P.y - Math.cos(th) * bs / 2 };
        ctx.save(); ctx.translate(C.x, C.y); ctx.rotate(th);
        ctx.fillStyle = "#F5B92E"; ctx.fillRect(-bs / 2, -bs / 2, bs, bs);
        ctx.restore();
      }
    },

    /* Mass on spring: T = 2π√(m/k). Semi-implicit Euler integration. */
    spring: {
      params: [
        { id: "k", label: "Stiffness k", min: 10, max: 200, step: 1, value: 50, unit: "N/m", decimals: 0 },
        { id: "m", label: "Mass m", min: 0.5, max: 5, step: 0.1, value: 1, unit: "kg", decimals: 1 },
        { id: "amp", label: "Start stretch", min: 0.05, max: 0.4, step: 0.01, value: 0.2, unit: "m", decimals: 2 }
      ],
      init: function (p) { return { x: p.amp, v: 0 }; },
      step: function (st, p, dt) {
        st.v += (-(p.k / p.m) * st.x) * dt;
        st.x += st.v * dt;
      },
      draw: function (ctx, w, h, st) {
        var wallX = w * 0.08, eqX = w * 0.55, scale = (w * 0.3) / 0.4;
        var cy = h * 0.5, bw = w * 0.12, bh = h * 0.26;
        var bx = eqX + st.x * scale;
        ctx.fillStyle = "#3A4660"; ctx.fillRect(wallX - 10, cy - h * 0.3, 10, h * 0.6);
        var left = wallX, right = bx - bw / 2, coils = 16;
        ctx.strokeStyle = "#F5B92E"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(left, cy);
        for (var i = 1; i < coils; i++) {
          ctx.lineTo(left + (right - left) * i / coils, cy + (i % 2 ? -1 : 1) * h * 0.06);
        }
        ctx.lineTo(right, cy); ctx.stroke();
        ctx.fillStyle = "#F5B92E"; ctx.fillRect(bx - bw / 2, cy - bh / 2, bw, bh);
        ctx.setLineDash([4, 4]); ctx.strokeStyle = "#AAB4C3"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(eqX, cy - h * 0.3); ctx.lineTo(eqX, cy + h * 0.3); ctx.stroke();
        ctx.setLineDash([]);
      }
    },

    /* Projectile: R = v² sin2θ / g, flight time T = 2v sinθ / g. */
    projectile: {
      params: [
        { id: "g", label: "Gravity g", min: 1.6, max: 25, step: 0.1, value: 9.8, unit: "m/s²", decimals: 1 },
        { id: "v", label: "Launch speed", min: 5, max: 40, step: 1, value: 20, unit: "m/s", decimals: 0 },
        { id: "angle", label: "Launch angle", min: 10, max: 80, step: 1, value: 45, unit: "°", decimals: 0 }
      ],
      init: function (p) {
        var th = p.angle * Math.PI / 180;
        return { x: 0, y: 0, vx: p.v * Math.cos(th), vy: p.v * Math.sin(th), trail: [], hold: 0, landed: false };
      },
      step: function (st, p, dt) {
        if (st.landed) {
          st.hold += dt;
          if (st.hold > 2) {
            var fresh = DEFS.projectile.init(p);
            for (var k in fresh) st[k] = fresh[k];
          }
          return;
        }
        st.vy -= p.g * dt;
        st.x += st.vx * dt;
        st.y += st.vy * dt;
        st.trail.push([st.x, st.y]);
        if (st.y <= 0) { st.y = 0; st.landed = true; }
      },
      draw: function (ctx, w, h, st, p) {
        var th = p.angle * Math.PI / 180;
        var R = p.v * p.v * Math.sin(2 * th) / p.g;
        var Hmax = (p.v * p.v * Math.pow(Math.sin(th), 2)) / (2 * p.g);
        var x0 = w * 0.07, ground = h * 0.86;
        var scale = Math.min((w * 0.86) / Math.max(R, 0.5), (h * 0.7) / Math.max(Hmax, 0.5));
        ctx.strokeStyle = "#3A4660"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, ground); ctx.lineTo(w, ground); ctx.stroke();
        ctx.fillStyle = "#AAB4C3"; ctx.fillRect(x0 + R * scale - 1, ground - 10, 2, 10);
        ctx.strokeStyle = "rgba(245,185,46,0.6)"; ctx.lineWidth = 2; ctx.beginPath();
        st.trail.forEach(function (pt, i) {
          var X = x0 + pt[0] * scale, Y = ground - pt[1] * scale;
          if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y);
        });
        ctx.stroke();
        ctx.fillStyle = "#F5B92E";
        ctx.beginPath(); ctx.arc(x0 + st.x * scale, ground - st.y * scale, Math.max(w * 0.015, 5), 0, Math.PI * 2); ctx.fill();
      }
    }
  };

  function readoutFor(id, st, p) {
    if (id === "incline") {
      var th = p.angle * Math.PI / 180;
      var net = G * (Math.sin(th) - p.mu * Math.cos(th));
      return "<strong>a = g(sin θ − μ cos θ)</strong><br>" +
        "Acceleration: " + (net > 0 ? net.toFixed(2) + " m/s²" : "0 (friction holds the block)") + "<br>" +
        "Speed: " + st.v.toFixed(2) + " m/s · Distance: " + Math.min(st.s, 4).toFixed(2) + " of 4 m";
    }
    if (id === "spring") {
      var T = 2 * Math.PI * Math.sqrt(p.m / p.k);
      var E = 0.5 * p.k * st.x * st.x + 0.5 * p.m * st.v * st.v;
      return "<strong>T = 2π√(m/k)</strong><br>" +
        "Period: " + T.toFixed(2) + " s · Displacement: " + st.x.toFixed(3) + " m · Energy: " + E.toFixed(2) + " J";
    }
    var th2 = p.angle * Math.PI / 180;
    var R = p.v * p.v * Math.sin(2 * th2) / p.g;
    var Tf = 2 * p.v * Math.sin(th2) / p.g;
    return "<strong>R = v² sin 2θ / g</strong><br>" +
      "Predicted range: " + R.toFixed(1) + " m · Flight time: " + Tf.toFixed(2) + " s";
  }

  function mount(root) {
    var id = root.getAttribute("data-sim");
    var def = DEFS[id];
    if (!def) return;
    // Preview mode: a bare <canvas> (used on chapter cards) has no controls.
    var preview = root.tagName === "CANVAS";
    var canvas = preview ? root : root.querySelector("canvas");
    var controls = preview ? null : root.querySelector(".sim-controls");
    var readout = preview ? null : root.querySelector(".sim-readout");
    var pauseBtn = preview ? null : root.querySelector(".sim-pause");
    var resetBtn = preview ? null : root.querySelector(".sim-reset");
    var ctx = canvas.getContext("2d");
    var params = {}, state, paused = false;

    function reset() { state = def.init(params); }

    def.params.forEach(function (p) {
      params[p.id] = p.value;
      var label = document.createElement("label");
      label.className = "sim-control";
      var span = document.createElement("span");
      var input = document.createElement("input");
      input.type = "range";
      input.min = p.min; input.max = p.max; input.step = p.step; input.value = p.value;
      input.setAttribute("aria-label", p.label);
      function show() { span.textContent = p.label + ": " + Number(params[p.id]).toFixed(p.decimals) + " " + p.unit; }
      input.addEventListener("input", function () {
        params[p.id] = parseFloat(input.value);
        show(); reset();
      });
      show();
      label.appendChild(span); label.appendChild(input);
      if (controls) controls.appendChild(label);
    });

    reset();

    if (pauseBtn) pauseBtn.addEventListener("click", function () {
      paused = !paused;
      pauseBtn.textContent = paused ? "Play" : "Pause";
      pauseBtn.setAttribute("aria-pressed", String(paused));
    });
    if (resetBtn) resetBtn.addEventListener("click", reset);

    var last = performance.now(), lastW = 0, lastH = 0, dpr = window.devicePixelRatio || 1;

    function frame(now) {
      var dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!paused && !document.hidden) {
        for (var i = 0; i < 4; i++) def.step(state, params, dt / 4);
      }
      var w = canvas.clientWidth, h = canvas.clientHeight;
      if (w !== lastW || h !== lastH) {
        lastW = w; lastH = h;
        canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      def.draw(ctx, w, h, state, params);
      if (readout) readout.innerHTML = readoutFor(id, state, params);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function init() { mountAll(); }
  function mountAll() {
    document.querySelectorAll("[data-sim]:not([data-mounted])").forEach(function (el) {
      el.setAttribute("data-mounted", "1");
      mount(el);
    });
  }
  window.SimDemos = { mountAll: mountAll };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
