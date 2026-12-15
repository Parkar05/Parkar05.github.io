/* Home page interactions: hero canvas, reveal, counters, previews, nav progress */
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- scroll progress + nav state ---------- */
  var bar = document.createElement("div"); bar.className = "scroll-bar"; document.body.appendChild(bar);
  var nav = $(".nav");
  var sections = $$("main > header.hero, main > section[id]");
  var isSub = document.body.classList.contains("proj");
  var labels = { hero: "Home", projects: "Projects", skills: "Skills", experience: "Experience", about: "About", contact: "Contact" };
  var dots = document.createElement("nav"); dots.className = "side-dots"; dots.setAttribute("aria-label", "Section progress");
  sections.forEach(function (s) {
    var id = s.id || "hero"; if (!s.id) s.id = "hero";
    var a = document.createElement("a"); a.href = "#" + id; a.dataset.sec = id;
    a.innerHTML = "<span>" + (labels[id] || id) + "</span>"; dots.appendChild(a);
  });
  if (!isSub && sections.length) document.body.appendChild(dots);
  function onScroll() {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? h.scrollTop / max : 0) + ")";
    if (nav) nav.classList.toggle("scrolled", h.scrollTop > 10);
    var cur = sections.length ? sections[0].id : "", mid = window.innerHeight * 0.35;
    sections.forEach(function (s) { if (s.getBoundingClientRect().top <= mid) cur = s.id; });
    $$(".side-dots a").forEach(function (a) { a.classList.toggle("active", a.dataset.sec === cur); });
    if (!isSub) $$(".nav-links a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("href").split("#")[1] === cur); });
    var tl = $(".timeline"), fill = $(".tl-fill");
    if (tl && fill) {
      var r = tl.getBoundingClientRect(), p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
      fill.style.height = (p * 100) + "%";
    }
  }
  var tl = $(".timeline"); if (tl) { var f = document.createElement("span"); f.className = "tl-fill"; tl.appendChild(f); }
  window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("resize", onScroll);

  /* ---------- rotating headline ---------- */
  var rot = $("#rot");
  if (false) {
    var words = ["clear decisions.", "trusted reports.", "measurable impact.", "daily actions."], wi = 0;
    var typeTo = function (txt, done) {
      var cur = rot.textContent, i = cur.length;
      (function del() {
        if (i > 0) { rot.textContent = cur.slice(0, --i); setTimeout(del, 28); return; }
        var j = 0; (function add() { rot.textContent = txt.slice(0, ++j); if (j < txt.length) setTimeout(add, 55); else done(); })();
      })();
    };
    setInterval(function () { wi = (wi + 1) % words.length; typeTo(words[wi], function () {}); }, 3600);
  }

  /* ---------- reveal on scroll ---------- */
  var groups = [
    [".hero-grid > div:first-child > *", 0.08], [".snap", 0], ["section .eyebrow, section h2, section .sub, .desk-note.home", 0.05],
    [".grid > .card", 0.08], [".skillgrid > .skill", 0.06], [".timeline > .job", 0.05],
    [".about > div:first-child > *, .howiwork .hw", 0.05], [".facts", 0], [".contact", 0],
    [".phead > *", 0.07], [".meta > div", 0.07], [".two > .panel", 0.1], [".pages > .page", 0.05], [".flow", 0], [".note", 0], [".next", 0]
  ];
  groups.forEach(function (g) {
    var els = $$(g[0]);
    els.forEach(function (el, i) { el.classList.add("reveal"); el.style.setProperty("--d", (i % 6) * g[1] + "s"); });
  });
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (ents) {
    ents.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }) : null;
  $$(".reveal").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });

  /* ---------- counters + snapshot tilt ---------- */
  var snap = $(".snap");
  if (snap) {
    var counted = false;
    var runCounters = function () {
      if (counted) return; counted = true; snap.classList.add("in");
      $$(".kpi b", snap).forEach(function (b) {
        var m = b.textContent.match(/^(\d+)(.*)$/); if (!m || reduce) return;
        var end = +m[1], suf = m[2], t0 = null;
        (function step(t) {
          if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 3);
          b.textContent = Math.round(end * e) + suf; if (p < 1) requestAnimationFrame(step);
        })(performance.now());
      });
    };
    var sio = "IntersectionObserver" in window ? new IntersectionObserver(function (e) { if (e[0].isIntersecting) runCounters(); }, { threshold: .3 }) : null;
    sio ? sio.observe(snap) : runCounters();
    if (false) {
      snap.addEventListener("mousemove", function (e) {
        var r = snap.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        snap.style.transform = "perspective(900px) rotateY(" + (x * 7) + "deg) rotateX(" + (-y * 7) + "deg)";
      });
      snap.addEventListener("mouseleave", function () { snap.style.transform = ""; });
    }
  }

  /* ---------- card spotlight ---------- */
  $$(".grid > .card, .skill").forEach(function (c) {
    c.addEventListener("mousemove", function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  /* ---------- skill icons ---------- */
  var ICON = {
    "BI": '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    "Databases": '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    "Python": '<path d="M8 9l-4 3 4 3M16 9l4 3-4 3M14 5l-4 14"/>',
    "Machine": '<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M5 19l3-3M16 8l3-3"/>',
    "Enterprise": '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v16"/>',
    "Business": '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>'
  };
  $$(".skillgrid .skill h4").forEach(function (h) {
    var k = Object.keys(ICON).filter(function (k) { return h.textContent.indexOf(k) === 0; })[0]; if (!k) return;
    h.insertAdjacentHTML("afterbegin", '<span class="sk-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ICON[k] + "</svg></span>");
  });

  /* ---------- project preview illustrations (used when no screenshot is set) ---------- */
  var T = "#2DD4BF", V = "#818CF8", A = "#FBBF24", R = "#F472B6", G = "rgba(148,163,184,.18)", P = "rgba(255,255,255,.04)", S = "rgba(148,163,184,.12)";
  function panel(x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + P + '" stroke="' + S + '"/>'; }
  function line(x, y, w, c, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="6" rx="3" fill="' + c + '" opacity="' + (o || 1) + '"/>'; }
  function kpis(n, y, h) {
    var s = "", w = (600 - (n - 1) * 12) / n;
    for (var i = 0; i < n; i++) { var x = 20 + i * (w + 12); s += panel(x, y, w, h) + line(x + 12, y + 14, w * .45, G) + '<rect x="' + (x + 12) + '" y="' + (y + 28) + '" width="' + (w * .55) + '" height="14" rx="4" fill="' + [T, V, A, T, V][i] + '" opacity=".85"/>'; }
    return s;
  }
  function bars(x, y, w, h, n, vals, cols) {
    var s = panel(x, y, w, h), bw = (w - 30) / n;
    for (var i = 0; i < n; i++) { var v = vals[i % vals.length], bh = (h - 40) * v; s += '<rect x="' + (x + 15 + i * bw + bw * .18) + '" y="' + (y + h - 15 - bh) + '" width="' + (bw * .64) + '" height="' + bh + '" rx="3" fill="' + cols[i % cols.length] + '"/>'; }
    return s;
  }
  function donut(cx, cy, r, p, c) {
    var C = 2 * Math.PI * r;
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + G + '" stroke-width="9"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + c + '" stroke-width="9" stroke-linecap="round" stroke-dasharray="' + (C * p) + " " + C + '" transform="rotate(-90 ' + cx + " " + cy + ')"/>';
  }
  function spark(x, y, w, h, pts, c) {
    var d = pts.map(function (v, i) { return (i ? "L" : "M") + (x + i * w / (pts.length - 1)).toFixed(1) + " " + (y + h - v * h).toFixed(1); }).join(" ");
    return '<path d="' + d + " L" + (x + w) + " " + (y + h) + " L" + x + " " + (y + h) + 'Z" fill="' + c + '" opacity=".12"/><path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  function frame(inner) {
    return '<svg viewBox="0 0 640 336" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0E1A30"/><stop offset="1" stop-color="#0A1222"/></linearGradient></defs><rect width="640" height="336" fill="url(#bg)"/>' +
      '<rect x="0" y="0" width="640" height="28" fill="rgba(255,255,255,.03)"/><circle cx="18" cy="14" r="4" fill="#F87171" opacity=".7"/><circle cx="32" cy="14" r="4" fill="#FBBF24" opacity=".7"/><circle cx="46" cy="14" r="4" fill="#34D399" opacity=".7"/>' +
      '<g transform="translate(0,8)">' + inner + "</g></svg>";
  }
  var PREV = {
    "b2b-360": function () {
      var wf = "", vals = [.75, .2, .15, .3, .12, .82], base = [0, .55, .4, .1, .28, 0], x0 = 32;
      for (var i = 0; i < 6; i++) { var bh = 120 * vals[i], by = 290 - 120 * base[i] - bh; wf += '<rect x="' + (x0 + i * 52) + '" y="' + by + '" width="34" height="' + bh + '" rx="3" fill="' + (i === 0 || i === 5 ? T : i === 3 ? R : V) + '"/>'; }
      return frame(kpis(5, 24, 58) + panel(20, 96, 330, 210) + line(34, 110, 120, G) + wf + panel(362, 96, 258, 100) + line(376, 110, 90, G) + spark(376, 126, 230, 56, [.3, .45, .4, .6, .55, .7, .65, .85, .8], T) + bars(362, 206, 258, 100, 8, [.5, .7, .4, .9, .6, .8, .45, .65], [V, T]));
    },
    "lead-tracking": function () {
      var steps = "", cols = [T, T, V, V, A, A, T];
      for (var i = 0; i < 7; i++) { var x = 26 + i * 85; steps += '<rect x="' + x + '" y="34" width="72" height="34" rx="17" fill="' + cols[i] + '" opacity="' + (i < 5 ? .9 : .35) + '"/>' + (i < 6 ? '<path d="M' + (x + 74) + ' 51h9" stroke="' + G + '" stroke-width="2"/>' : ""); }
      var rows = "";
      for (var r = 0; r < 6; r++) { var y = 162 + r * 24; rows += '<rect x="34" y="' + y + '" width="572" height="18" rx="4" fill="' + (r % 2 ? "transparent" : "rgba(255,255,255,.025)") + '"/>' + line(44, y + 6, 110, G) + line(180, y + 6, 90, G) + '<rect x="300" y="' + (y + 3) + '" width="70" height="12" rx="6" fill="' + [T, V, A, T, R, V][r] + '" opacity=".75"/>' + line(400, y + 6, 60, G) + '<rect x="490" y="' + (y + 6) + '" width="' + (40 + r * 11) + '" height="6" rx="3" fill="' + T + '" opacity=".6"/>'; }
      return frame(steps + kpis(4, 86, 52) + panel(20, 150, 600, 160) + rows);
    },
    "mobility-incentive": function () {
      var g = panel(20, 24, 190, 136) + donut(115, 98, 44, .78, T) + '<text x="115" y="104" text-anchor="middle" font-family="Inter,sans-serif" font-size="18" font-weight="700" fill="#fff">78%</text>';
      var teams = "";
      for (var i = 0; i < 4; i++) { var y = 46 + i * 28; teams += line(236, y + 2, 60, G) + '<rect x="310" y="' + y + '" width="290" height="10" rx="5" fill="' + G + '"/><rect x="310" y="' + y + '" width="' + (290 * [.92, .74, .61, .83][i]) + '" height="10" rx="5" fill="' + [T, V, A, T][i] + '"/>'; }
      return frame(g + panel(222, 24, 398, 136) + teams + bars(20, 172, 380, 136, 12, [.4, .55, .5, .7, .62, .8, .75, .68, .85, .9, .78, .95], [T, V]) + panel(412, 172, 208, 136) + spark(426, 200, 180, 90, [.2, .35, .3, .5, .45, .62, .7, .66, .82], A));
    },
    "enterprise-achievement": function () {
      var d = "";
      for (var i = 0; i < 4; i++) { var cx = 95 + i * 150; d += panel(cx - 65, 24, 130, 120) + donut(cx, 84, 36, [.86, .64, .48, .72][i], [T, V, A, R][i]); }
      var rows = "";
      for (var r = 0; r < 5; r++) { var y = 178 + r * 25; rows += line(36, y + 3, 110, G) + '<rect x="170" y="' + y + '" width="250" height="12" rx="6" fill="' + G + '"/><rect x="170" y="' + y + '" width="' + (250 * [.9, .7, .55, .8, .4][r]) + '" height="12" rx="6" fill="' + [T, V, A, T, R][r] + '"/>' + line(440, y + 3, 50 + r * 6, G); }
      return frame(d + panel(20, 156, 600, 152) + rows + '<rect x="520" y="176" width="86" height="40" rx="8" fill="' + T + '" opacity=".15" stroke="' + T + '" stroke-opacity=".5"/><rect x="532" y="192" width="60" height="8" rx="4" fill="' + T + '"/>');
    }
  };
  /* wide, uncropped preview for the featured 360 card */
  PREV["b2b-360-wide"] = function () {
    var o = '<svg viewBox="0 0 760 470" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="fbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0F1C33"/><stop offset="1" stop-color="#0A1222"/></linearGradient>' +
      '<linearGradient id="fa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + T + '" stop-opacity=".35"/><stop offset="1" stop-color="' + T + '" stop-opacity="0"/></linearGradient></defs>' +
      '<rect width="760" height="470" rx="14" fill="url(#fbg)"/>';
    // sidebar
    o += '<rect x="0" y="0" width="150" height="470" rx="14" fill="rgba(255,255,255,.03)"/><rect x="136" y="0" width="14" height="470" fill="rgba(255,255,255,.03)"/>';
    o += '<rect x="18" y="20" width="26" height="26" rx="7" fill="' + T + '" opacity=".9"/>' + line(52, 30, 70, G);
    var nav = [1, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    nav.forEach(function (a, i) { var y = 72 + i * 36; o += (a ? '<rect x="10" y="' + (y - 9) + '" width="126" height="28" rx="7" fill="' + T + '" opacity=".14"/><rect x="10" y="' + (y - 9) + '" width="3" height="28" rx="1.5" fill="' + T + '"/>' : "") + '<rect x="22" y="' + y + '" width="10" height="10" rx="3" fill="' + (a ? T : G) + '"/>' + line(40, y + 2, [62, 54, 70, 48, 66, 58, 50, 64, 56, 60][i], a ? "rgba(94,234,212,.7)" : G); });
    // header
    o += line(172, 24, 180, "rgba(255,255,255,.35)") + line(172, 40, 110, G) + '<rect x="640" y="20" width="96" height="24" rx="12" fill="' + P + '" stroke="' + S + '"/>' + line(656, 29, 64, G);
    // KPI tiles
    var kc = [T, V, A, T], kw = 132;
    for (var i = 0; i < 4; i++) {
      var x = 172 + i * (kw + 10), y = 62;
      o += panel(x, y, kw, 76) + line(x + 12, y + 12, 56, G) + '<rect x="' + (x + 12) + '" y="' + (y + 26) + '" width="62" height="16" rx="4" fill="#fff" opacity=".9"/>' +
        '<rect x="' + (x + 82) + '" y="' + (y + 27) + '" width="38" height="14" rx="7" fill="' + (i === 2 ? R : T) + '" opacity=".22"/>' +
        '<path class="draw" d="M' + (x + 12) + ' ' + (y + 64) + ' l14 -6 l14 3 l14 -8 l14 2 l14 -9 l14 4 l14 -10 l14 3" fill="none" stroke="' + kc[i] + '" stroke-width="2" stroke-linecap="round"/>';
    }
    // waterfall
    o += panel(172, 150, 330, 170) + line(186, 164, 120, "rgba(255,255,255,.3)");
    var wf = [[.62, 0, T], [.16, .62, V], [.1, .78, V], [-.14, .88, R], [.08, .74, V], [.82, 0, T]], bw = 36;
    wf.forEach(function (b, i) {
      var top = b[0] >= 0 ? b[1] + b[0] : b[1], h = Math.abs(b[0]), x = 196 + i * 50, base = 304, sc = 120;
      o += '<rect class="grow" x="' + x + '" y="' + (base - top * sc) + '" width="' + bw + '" height="' + (h * sc) + '" rx="4" fill="' + b[2] + '"/>';
      if (i < 5) o += '<path d="M' + (x + bw) + ' ' + (base - (b[0] >= 0 ? top : b[1] + b[0]) * sc) + 'h14" stroke="' + G + '" stroke-dasharray="3 3"/>';
    });
    // actual vs budget lines
    o += panel(512, 150, 228, 170) + line(526, 164, 90, "rgba(255,255,255,.3)");
    o += '<path d="M526 290 L556 276 L586 280 L616 258 L646 262 L676 240 L706 232 L726 220 L726 306 L526 306Z" fill="url(#fa)"/>';
    o += '<path class="draw" d="M526 290 L556 276 L586 280 L616 258 L646 262 L676 240 L706 232 L726 220" fill="none" stroke="' + T + '" stroke-width="2.5" stroke-linejoin="round"/>';
    o += '<path d="M526 284 L556 280 L586 272 L616 266 L646 258 L676 252 L706 244 L726 238" fill="none" stroke="' + V + '" stroke-width="2" stroke-dasharray="5 4"/>';
    // donut + horizontal bars + mini columns
    o += panel(172, 332, 170, 122) + donut(222, 393, 32, .72, T) + '<circle cx="222" cy="393" r="32" fill="none" stroke="' + V + '" stroke-width="9" stroke-dasharray="' + (2 * Math.PI * 32 * .18) + ' 999" transform="rotate(169 222 393)"/>' + line(270, 370, 52, G) + line(270, 388, 40, G) + line(270, 406, 46, G);
    o += panel(352, 332, 210, 122);
    [.92, .76, .64, .5, .38].forEach(function (v, i) { var y = 350 + i * 20; o += line(366, y + 1, 40, G) + '<rect x="414" y="' + y + '" width="132" height="8" rx="4" fill="' + G + '"/><rect class="growx" x="414" y="' + y + '" width="' + (132 * v) + '" height="8" rx="4" fill="' + [T, T, V, V, A][i] + '"/>'; });
    o += panel(572, 332, 168, 122);
    [.5, .7, .45, .85, .6, .9, .7, .95].forEach(function (v, i) { o += '<rect class="grow" x="' + (586 + i * 18) + '" y="' + (440 - v * 80) + '" width="11" height="' + (v * 80) + '" rx="2.5" fill="' + (i % 2 ? V : T) + '"/>'; });
    return o + "</svg>";
  };
  var fc = $(".grid > .card.feature");
  if (fc) {
    var body = document.createElement("div"); body.className = "fc-body";
    Array.prototype.slice.call(fc.children).forEach(function (ch) { if (!ch.classList.contains("thumb")) body.appendChild(ch); });
    fc.appendChild(body);
    var hasShot = fc.querySelector(".thumb.has");
    if (!hasShot) {
      var st = document.createElement("div"); st.className = "fc-stats";
      st.innerHTML = [["13", "drill-through pages"], ["70", "tables in one model"], ["400+", "DAX measures"], ["5", "source systems"]]
        .map(function (x) { return '<div><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join("");
      fc.appendChild(st);
    }
  }

  $$(".grid > .card").forEach(function (card) {
    var key = (card.getAttribute("href") || "").replace(/^.*\//, "").replace(".html", "");
    var th = $(".thumb", card);
    if (th && th.classList.contains("has")) return;   // a real screenshot is configured
    if (!PREV[key] || !window.SHOW_ILLUSTRATIONS) return;
    if (!th) { th = document.createElement("div"); th.className = "thumb"; card.insertBefore(th, card.firstChild); }
    var wide = card.classList.contains("feature") && PREV[key + "-wide"];
    th.innerHTML = '<div class="pv" aria-hidden="true">' + (wide ? PREV[key + "-wide"]() : PREV[key]()) + "</div>";
    if (wide) th.classList.add("wide-pv");
  });

  /* ---------- hero canvas: drifting data network + flowing trend lines ---------- */
  var cv = $("#hero-canvas");
  if (cv && !reduce) {
    var ctx = cv.getContext("2d"), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 1.5), pts = [], mouse = { x: -999, y: -999 }, t = 0, running = true;
    var resize = function () {
      var r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(55, W * H / 26000)); pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .12, vy: (Math.random() - .5) * .12, r: Math.random() * 1.6 + .6 });
    };
    resize(); window.addEventListener("resize", resize);
    cv.parentNode.addEventListener("mousemove", function (e) { var r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    cv.parentNode.addEventListener("mouseleave", function () { mouse.x = mouse.y = -999; });
    new IntersectionObserver(function (e) { running = e[0].isIntersecting; if (running) requestAnimationFrame(draw); }).observe(cv);
    var wave = function (yBase, amp, freq, speed, color, width) {
      ctx.beginPath();
      for (var x = 0; x <= W; x += 8) {
        var y = yBase + Math.sin(x * freq + t * speed) * amp + Math.sin(x * freq * 2.3 + t * speed * 1.7) * amp * .35;
        x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
    };
    var draw = function () {
      if (!running) return;
      t += 0.012; ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i]; p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        var dxm = p.x - mouse.x, dym = p.y - mouse.y, dm = Math.sqrt(dxm * dxm + dym * dym);
        
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < 14000) { ctx.strokeStyle = "rgba(148,163,184," + (0.10 * (1 - d / 14000)) + ")"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
        }
        ctx.fillStyle = i % 6 ? "rgba(148,163,184,.35)" : "rgba(45,212,191,.55)";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }
  onScroll();
})();
