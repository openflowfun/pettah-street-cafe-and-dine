/* Pettah Street Cafe & Dine: motion and interface.
   One scroll loop drives every scene. It only writes transform and opacity,
   reads layout once per resize, and sleeps when nothing is moving. */
(() => {
  "use strict";
  const DATA = window.PETTAH;
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const span = (p, a, b) => clamp((p - a) / (b - a));
  const ease = t => t * t * (3 - 2 * t);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const upright = matchMedia("(max-width: 767px), (max-width: 1023px) and (orientation: portrait)");

  /* ---------- Moonstone and mat ---------- */
  const ring = (n, d, extra = "") => {
    let out = "";
    for (let i = 0; i < n; i++) out += `<path d="${d}" transform="rotate(${(360 / n * i).toFixed(3)} 500 500)" ${extra}/>`;
    return out;
  };
  const circles = (...rs) => rs.map(r => `<circle cx="500" cy="500" r="${r}"/>`).join("");
  const svg = body => `<svg viewBox="0 0 1000 1000" aria-hidden="true">${body}</svg>`;
  const vine = () => {
    let d = "", leaves = "";
    const waves = 18, r0 = 412, a0 = 17;
    for (let i = 0; i <= 540; i++) {
      const t = i / 540 * Math.PI * 2, r = r0 + Math.sin(t * waves) * a0;
      d += `${i ? "L" : "M"}${(500 + r * Math.sin(t)).toFixed(1)} ${(500 - r * Math.cos(t)).toFixed(1)}`;
    }
    for (let i = 0; i < waves * 2; i++) {
      const up = i % 2 ? 1 : -1;
      leaves += `<g transform="rotate(${(i + .5) * 10} 500 500)"><path d="M500 ${88 + up * 4}c-7 ${-up * 6} -7 ${-up * 15} 0 ${-up * 20}c7 ${up * 5} 7 ${up * 14} 0 ${up * 20}"/><path d="M500 ${88 + up * 4}c-9 ${-up * 1} -14 ${-up * 7} -14 ${-up * 12}M500 ${88 + up * 4}c9 ${-up * 1} 14 ${-up * 7} 14 ${-up * 12}"/></g>`;
    }
    return `<path d="${d}"/>${leaves}`;
  };
  // The geese (hansa) that walk the inner band of a moonstone
  const goose = "M478 186c5 12 22 15 36 8c9-4 13-11 20-12c-5-4-12-4-17-1c-6-9-17-10-23-4c-3-5-2-11 0-16c2-6-1-11-6-11c-4 0-6 3-6 6l-6 3l7 1c3 6-6 17-5 26zM494 198v10M506 197v11M498 185c6 3 12 1 17-4";
  const petal = (r, h, w) => `M500 ${500 - r}c${-w} ${-h * .3} ${-w} ${-h * .72} 0 ${-h}c${w} ${h * .28} ${w} ${h * .7} 0 ${h}`;

  $$("[data-moonstone]").forEach(el => {
    el.innerHTML =
      svg(circles(498, 490, 448) + ring(64, "M500 50c-9-11-8-22 4-38c1 9 9 14 8 24c-1 7-5 12-12 14")) +
      svg(circles(440, 384) + vine()) +
      svg(circles(376, 284) + ring(22, goose)) +
      svg(circles(276, 150, 142) + ring(18, petal(156, 112, 30)) + ring(18, petal(166, 74, 15)) + ring(10, petal(52, 84, 34)) + circles(46, 34));
  });
  const mat = $("[data-mat]");
  if (mat) {
    mat.setAttribute("fill", "none");
    mat.setAttribute("stroke", "currentColor");
    mat.setAttribute("stroke-width", "2");
    mat.innerHTML = circles(497, 488) + ring(48, petal(424, 60, 20)) + ring(48, petal(432, 30, 8)) + circles(424);
  }

  /* ---------- Opening hours, in New Zealand time ---------- */
  const nzNow = () => {
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-CA", {
      timeZone: DATA.timezone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(new Date()).map(p => [p.type, p.value]));
    return { date: `${parts.year}-${parts.month}-${parts.day}`, mins: +parts.hour * 60 + +parts.minute };
  };
  const addDays = (date, n) => { const d = new Date(date + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const weekday = date => new Date(date + "T12:00:00Z").getUTCDay();
  const hoursFor = date => date in DATA.special ? DATA.special[date] : DATA.hours[weekday(date)];
  const toMins = t => +t.slice(0, 2) * 60 + +t.slice(3);
  const say = t => { const m = toMins(t), h = Math.floor(m / 60); return `${h % 12 || 12}${m % 60 ? ":" + String(m % 60).padStart(2, "0") : ""}${h < 12 ? "am" : "pm"}`; };

  function updateStatus() {
    const now = nzNow(), today = hoursFor(now.date);
    const open = !!today && now.mins >= toMins(today[0]) && now.mins < toMins(today[1]);
    let short, long;
    if (open) {
      short = `Open till ${say(today[1])}`;
      long = `Open now, until ${say(today[1])}`;
    } else {
      let n = today && now.mins < toMins(today[0]) ? 0 : 1;
      while (n < 14 && !hoursFor(addDays(now.date, n))) n++;
      const date = addDays(now.date, n), at = say(hoursFor(date)[0]);
      const when = n === 0 ? "today" : n === 1 ? "tomorrow" : ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][weekday(date)];
      short = `Opens ${at}`;
      long = `Closed now, opens ${at} ${when}`;
    }
    $$("[data-status]").forEach(el => { el.textContent = el.dataset.status === "short" ? short : long; el.dataset.open = open; });
    // The table shows the next seven real days, so holiday hours appear on their own
    for (let n = 0; n < 7; n++) {
      const date = addDays(now.date, n), el = $(`[data-day="${weekday(date)}"]`), h = hoursFor(date);
      el.classList.toggle("today", n === 0);
      $("dd", el).textContent = h ? `${say(h[0])} to ${say(h[1])}` : "Closed";
    }
    const note = $("[data-notice]");
    if (note && DATA.notice && now.date <= DATA.notice.until) {
      note.innerHTML = `<h3>${DATA.notice.title}</h3><p>${DATA.notice.text}</p>`;
      note.hidden = false;
    } else if (note) note.hidden = true;
  }
  updateStatus();
  setInterval(updateStatus, 60000);
  $("[data-year]").textContent = nzNow().date.slice(0, 4);

  /* ---------- Menu ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const imgSrc = key => key.startsWith("../") ? `assets/img/${key.slice(3)}.webp` : `assets/img/menu/${key}.webp`;
  const money = n => "$" + (Number.isInteger(n) ? n : n.toFixed(2));
  const tabRow = $(".tabs__row"), panels = $(".menu__panels"), view = $(".menu__view .capsule");
  panels.textContent = "";

  DATA.menu.forEach((cat, c) => {
    tabRow.insertAdjacentHTML("beforeend",
      `<button type="button" role="tab" id="tab-${cat.id}" aria-controls="panel-${cat.id}" aria-selected="${c === 0}" tabindex="${c ? -1 : 0}">${esc(cat.name)}</button>`);
    let i = 0;
    const groups = cat.groups.map(g => (g.name ? `<h3 class="menu__group">${esc(g.name)}</h3>` : "") + "<ul>" + g.items.map(it => `
      <li class="item" style="--i:${Math.min(i++, 14)}" data-id="${esc(it.id)}"${it.img ? ` data-img="${esc(it.img)}"` : ""}>
        ${it.img ? `<span class="item__thumb capsule"><img src="${esc(imgSrc(it.img))}" alt="" width="480" height="560" loading="lazy" decoding="async"></span>` : ""}
        <span class="item__name">${esc(it.name)}${(it.tags || []).map(t => `<span class="item__tag">${esc(t)}</span>`).join("")}</span>
        <span class="item__price${it.price === null ? " ask" : ""}">${it.price === null ? "Ask in store" : money(it.price)}</span>
        ${it.desc ? `<span class="item__desc">${esc(it.desc)}</span>` : ""}
      </li>`).join("") + "</ul>").join("");
    panels.insertAdjacentHTML("beforeend",
      `<div class="menu__panel" role="tabpanel" id="panel-${cat.id}" aria-labelledby="tab-${cat.id}"${c ? " hidden" : ""}>${cat.note ? `<p class="menu__note">${esc(cat.note)}</p>` : ""}${groups}</div>`);
  });

  let shown = "";
  function preview(key) {
    if (key === shown || !view.offsetParent) return;
    shown = key;
    if (!key) {
      // No photo of this one yet: show the logo rather than somebody else's plate
      $$("img", view).forEach(el => { el.classList.remove("on"); setTimeout(() => el.classList.contains("on") || el.remove(), 850); });
      return;
    }
    const img = new Image();
    img.alt = "";
    img.src = imgSrc(key);
    const go = () => {
      if (shown !== key) return;
      view.append(img);
      img.getBoundingClientRect();
      img.classList.add("on");
      setTimeout(() => { while (view.querySelectorAll("img").length > 1 && view.querySelector("img") !== img) view.querySelector("img").remove(); }, 850);
    };
    img.decode ? img.decode().then(go, go) : (img.onload = go);
  }
  const firstImg = panel => { const el = $("[data-img]", panel); return el && el.dataset.img; };
  panels.addEventListener("pointerover", e => { const el = e.target.closest(".item"); if (el) preview(el.dataset.img || ""); });

  const tabs = $$("[role=tab]", tabRow);
  function selectTab(i, focus) {
    tabs.forEach((t, k) => {
      const on = k === i, panel = $("#" + t.getAttribute("aria-controls"));
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      panel.hidden = !on;
      if (on) {
        $$(".item", panel).forEach(el => { el.classList.remove("item--in"); void el.offsetWidth; el.classList.add("item--in"); });
        preview(firstImg(panel) || "");
      }
    });
    if (focus) tabs[i].focus({ preventScroll: true });
    tabRow.scrollTo({ left: tabs[i].offsetLeft - (tabRow.clientWidth - tabs[i].offsetWidth) / 2, behavior: calm ? "auto" : "smooth" });
    // Keep the top of the new list in view when switching from far down a long one
    const body = $(".menu__body"), y = body.getBoundingClientRect().top;
    if (y < 0) scrollTo({ top: scrollY + y - tabRow.parentElement.offsetHeight - 24, behavior: "instant" });
    measure();
  }
  tabs.forEach((t, i) => t.addEventListener("click", () => selectTab(i)));
  tabRow.addEventListener("keydown", e => {
    const i = tabs.indexOf(document.activeElement), n = tabs.length;
    const to = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (i > -1 && to !== undefined) { e.preventDefault(); selectTab(to, true); }
  });

  /* ---------- Reviews ---------- */
  const quote = $(".quote"), by = $("[data-by]");
  let q = 0;
  const showQuote = i => {
    q = (i + DATA.reviews.length) % DATA.reviews.length;
    const r = DATA.reviews[q];
    quote.innerHTML = r.text.split(" ").map((w, k) => `<span class="w"><i style="--i:${k}">${esc(w)}</i></span>`).join(" ");
    by.textContent = r.by;
  };
  $("[data-next]").addEventListener("click", () => showQuote(q + 1));
  $("[data-prev]").addEventListener("click", () => showQuote(q - 1));
  showQuote(0);

  /* ---------- Catering form: writes an email until there is a backend ---------- */
  const form = $(".form");
  form.addEventListener("submit", e => {
    e.preventDefault();
    $$(".err", form).forEach(el => el.remove());
    let first = null;
    $$("[required]", form).forEach(f => {
      const bad = !f.value.trim();
      f.setAttribute("aria-invalid", bad);
      if (bad) {
        f.insertAdjacentHTML("afterend", `<span class="err">${f.name === "name" ? "Add your name so we know who to ask for" : "Add a number we can call you on"}</span>`);
        first = first || f;
      }
    });
    if (first) return first.focus();
    const v = Object.fromEntries(new FormData(form));
    const lines = [`Name: ${v.name}`, `Phone: ${v.phone}`, v.date && `Date: ${v.date}`, v.people && `People: ${v.people}`, v.note && `\n${v.note}`].filter(Boolean);
    location.href = `mailto:${DATA.email}?subject=${encodeURIComponent("Catering enquiry from " + v.name)}&body=${encodeURIComponent(lines.join("\n"))}`;
  });

  /* ---------- Scenes ---------- */
  let vw = innerWidth, vh = innerHeight;
  const move = (el, x = 0, y = 0, extra = "") => { el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) ${extra}`; };

  const scenes = {
    hero(el) {
      const gate = $(".gate", el), slots = $$(".arcade > .capsule", el), l = $(".wordmark__l", el), r = $(".wordmark__r", el);
      const stones = $$(".moonstone svg", el), foot = $(".hero__foot", el), line = $(".hero__say", el), video = $("video", el);
      let gw = 0, scale = .7, gap = 20;
      return {
        measure() {
          gw = gate.offsetWidth;
          const n = upright.matches ? 2.6 : 5;
          gap = Math.max(14, vw * .018);
          scale = Math.min(.86, (vw - gap * 2 - gap * (Math.ceil(n) - 1)) / (n * gw));
        },
        draw(p) {
          const open = ease(span(p, .04, .5)), words = ease(span(p, .02, .34));
          const s = 1 + (scale - 1) * open, lift = -vh * .07 * open;
          move(gate, 0, lift, `scale(${s.toFixed(4)})`);
          slots.forEach(c => {
            const k = +c.dataset.slot, a = Math.abs(k);
            move(c, k * (gw * scale + gap) * open, lift + (a === 2 ? 1 : .32) * vh * .06 * open, `scale(${(s * .995).toFixed(4)})`);
            c.style.opacity = span(p, .05, .1);
          });
          const off = (vw / 2 + 40) * words;
          move(l, -off); move(r, off);
          l.style.opacity = r.style.opacity = 1 - span(p, .2, .36);
          stones.forEach((s2, i) => { s2.style.transform = calm ? "" : `rotate(${((i % 2 ? -1 : 1) * p * (50 - i * 8)).toFixed(2)}deg)`; });
          foot.style.opacity = p > .005 ? 1 - span(p, .02, .14) : "";
          foot.style.transition = p > .005 ? "none" : "";
          const t = ease(span(p, .42, .62));
          line.style.opacity = t;
          move(line, 0, (1 - t) * 46);
        },
        active(on) { on ? video.play().catch(() => {}) : video.pause(); }
      };
    },

    plates(el) {
      const plates = $$(".plate", el), imgs = plates.map(p => $("img", p)), dishes = $$(".dish", el).map(d => ({ el: d, lines: $$(".mask > span", d), text: d.lastElementChild }));
      const dots = $$(".plates__nav button", el), matEl = $("[data-mat]", el), n = plates.length;
      let size = 0, tall = false, current = -1;
      dots.forEach((b, i) => b.addEventListener("click", () => {
        const s = live.find(x => x.el === el);
        scrollTo({ top: s.top + s.range * (i / (n - 1)), behavior: calm ? "auto" : "smooth" });
      }));
      return {
        measure() { size = plates[0].offsetWidth; tall = upright.matches; },
        draw(p) {
          const raw = p * (n - 1), base = Math.floor(raw), at = base + ease(span(raw - base, .22, .78));
          plates.forEach((pl, i) => {
            const d = i - at, show = Math.abs(d) < 1.3;
            pl.style.visibility = show ? "visible" : "hidden";
            if (!show) return;
            const a = d * 58 * Math.PI / 180, R = size * (tall ? 1.15 : 1.5);
            const x = tall ? R * Math.sin(a) : R * (1 - Math.cos(a)) * .75, y = tall ? R * (1 - Math.cos(a)) * .5 : R * Math.sin(a);
            move(pl, x, y);
            imgs[i].style.transform = calm ? "" : `rotate(${(d * 130 + (raw - i) * 10).toFixed(2)}deg)`;
          });
          matEl.style.transform = calm ? "" : `rotate(${(-raw * 46).toFixed(2)}deg)`;
          dishes.forEach((o, i) => {
            const d = i - at, a = Math.abs(d), show = a < .5;
            o.el.style.visibility = show ? "visible" : "hidden";
            if (!show) return;
            const t = ease(span(a, .04, .46)) * Math.sign(d);
            o.lines.forEach((line, k) => { line.style.transform = `translate3d(0,${(t * (128 + k * 26)).toFixed(1)}%,0)`; });
            o.text.style.opacity = 1 - span(a, .04, .26);
          });
          const c = Math.round(at);
          if (c !== current) { current = c; dots.forEach((b, i) => b.setAttribute("aria-current", i === c)); }
        }
      };
    },

    sambol(el) {
      const canvas = $("canvas", el), ctx = canvas.getContext("2d", { alpha: false }), steps = $$("li", el), script = $(".sambol__script", el), heat = $(".heat", el);
      const N = 74, frames = new Array(N), cuts = [0, 19, 37, 56, 74];
      let last = -1, want = 0, loading = false;
      const paint = () => {
        let f = want;
        while (f > 0 && !frames[f]) f--;
        if (frames[f] && f !== last) { last = f; ctx.drawImage(frames[f], 0, 0, canvas.width, canvas.height); }
      };
      const load = async () => {
        if (loading) return;
        loading = true;
        // Coarse pass first so scrubbing works at once, then fill in between
        const order = [...Array(N).keys()].sort((a, b) => (a % 6 ? 1 : 0) - (b % 6 ? 1 : 0) || a - b);
        const next = async () => {
          while (order.length) {
            const i = order.shift(), img = new Image();
            img.src = `assets/img/sambol/${String(i).padStart(2, "0")}.webp`;
            try { await img.decode(); frames[i] = window.createImageBitmap ? await createImageBitmap(img) : img; if (i <= want) { last = -1; paint(); } } catch (_) {}
          }
        };
        for (let k = 0; k < 4; k++) next();
      };
      new IntersectionObserver((e, o) => { if (e.some(x => x.isIntersecting)) { load(); o.disconnect(); } }, { rootMargin: "250% 0px" }).observe(el);
      return {
        measure() {},
        draw(p) {
          const f = span(p, .02, .94) * (N - 1);
          want = Math.round(f);
          paint();
          steps.forEach((li, i) => {
            const a = cuts[i], b = cuts[i + 1], inn = i ? span(f, a - 1, a + 2.5) : 1, out = i < 3 ? span(f, b - 3.5, b - 1) : 0;
            li.style.opacity = ease(inn) * (1 - ease(out));
            move(li, 0, (1 - ease(inn)) * 34 - ease(out) * 34);
          });
          move(script, vw * (.16 - p * 1.0));
          heat.style.transform = `scaleX(${p.toFixed(4)})`;
        }
      };
    },

    day(el) {
      const skies = $$(".day__sky", el), sun = $(".day__sun", el), vids = $$("video", el), items = $$(".day__list li", el);
      let current = -1, on = false;
      const sync = () => vids.forEach((v, i) => { i === current && on ? v.play().catch(() => {}) : v.pause(); });
      return {
        measure() {},
        draw(p) {
          const f = p * 3.999, i = Math.min(3, Math.floor(f));
          skies.forEach((s, k) => { s.style.opacity = ease(span(f, k + .72, k + 1.28)); });
          const a = Math.PI * (.04 + p * .92);
          move(sun, -Math.cos(a) * vw * .47, -Math.sin(a) * vh * .86 + vh * .02);
          items.forEach((li, k) => {
            const inn = k ? span(f, k - .12, k + .16) : 1, out = k < 3 ? span(f, k + .8, k + .94) : 0;
            li.style.opacity = ease(inn) * (1 - ease(out));
            move(li, 0, (1 - ease(inn)) * 60 - ease(out) * 60);
          });
          if (i !== current) { current = i; vids.forEach((v, k) => v.classList.toggle("on", k === i)); sync(); }
        },
        active(v) { on = v; sync(); }
      };
    }
  };

  /* Lighter effects for the sections that scroll normally. Progress runs 0 to 1 as the block crosses the screen. */
  const drift = [];
  const through = (el, draw) => drift.push({ el, draw });

  $$("[data-weave] i").forEach(i => through(i.parentElement, p => move(i, (p - .5) * vw * .6)));
  $$("[data-rail]").forEach(r => {
    const dir = +r.dataset.rail;
    through(r, p => { const extra = Math.max(0, r.scrollWidth - vw); move(r, dir < 0 ? -extra * p * .92 : -extra * (1 - p) * .92); });
  });
  $$("[data-drift]").forEach(img => through(img.parentElement, p => move(img, 0, calm ? 0 : -p * img.offsetHeight * .12)));
  $$("[data-par]").forEach(c => through(c, p => move(c, 0, calm ? 0 : (p - .5) * vh * +c.dataset.par * 2)));
  $$("[data-lit]").forEach(t => {
    const words = $$("span", t);
    through(t, p => { const k = span(p, .18, .62) * words.length; words.forEach((w, i) => w.classList.toggle("on", i < k)); });
  });
  const coffee = $("[data-coffee]");
  const spots = [[7, 12, .9, 1], [80, 4, 1.3, .8], [9, 70, 1.5, .72], [82, 70, 1, 1.08], [89, 40, 1.8, .6], [2, 40, 1.9, .62], [70, 92, 1.2, .7], [30, 4, .8, .58]];
  const cookies = $$(".cookie", coffee).map((c, i) => {
    const [x, y, speed, s] = spots[i];
    c.style.left = (upright.matches ? (x < 50 ? -7 : 86) : x) + "%"; c.style.top = y + "%";
    return { c, speed, s, turn: (i % 2 ? 1 : -1) * (90 + i * 22) };
  });
  through(coffee, p => cookies.forEach(k => move(k.c, 0, calm ? 0 : (p - .5) * vh * k.speed * .8, `rotate(${calm ? 0 : ((p - .5) * k.turn).toFixed(1)}deg) scale(${k.s})`)));
  const reviewStones = $$(".reviews .moonstone svg");
  through($(".reviews"), p => reviewStones.forEach((s, i) => { s.style.transform = calm ? "" : `rotate(${((i % 2 ? -1 : 1) * p * 70).toFixed(2)}deg)`; }));
  const footStones = $$(".foot .moonstone svg");
  through($(".foot"), p => footStones.forEach((s, i) => { s.style.transform = calm ? "" : `rotate(${((i % 2 ? -1 : 1) * p * 60).toFixed(2)}deg)`; }));

  /* ---------- The loop ---------- */
  const live = $$("[data-scene]").map(el => ({ el, ...scenes[el.dataset.scene](el), p: -1, shown: null }));
  const marks = $$("[data-on]").filter(el => !el.classList.contains("mark"));
  const mark = $(".mark"), up = $(".up"), rail = $(".pace"), railFill = $("i", rail), railGem = $("b", rail);
  // Where the side margin is narrower than the button, only offer it on the way back up
  const tight = matchMedia("(max-width: 1279px)");
  let pageEnd = 1, railH = 0, railP = -1;
  let bands = [], y = scrollY, target = scrollY, prev = scrollY, running = false;

  function measure() {
    vw = root.clientWidth; vh = innerHeight;
    const top = scrollY, box = el => { const b = el.getBoundingClientRect(); return [b.top + top, b.height]; };
    live.forEach(s => { [s.top, s.h] = box(s.el); s.range = Math.max(1, s.h - vh); s.measure(); s.p = -1; });
    drift.forEach(d => {
      // Measure from the parent so our own transform never feeds back into the numbers
      const own = new DOMMatrix(getComputedStyle(d.el).transform);
      [d.top, d.h] = box(d.el); d.top -= own.m42; d.p = -1;
    });
    pageEnd = Math.max(1, root.scrollHeight - vh); railH = rail.offsetHeight; railP = -1;
    bands = marks.map(el => [...box(el), el.dataset.on, !el.dataset.scene && el.id !== "menu"]);
    wake();
  }

  function frame() {
    target = scrollY;
    const gap = target - y;
    y = calm || Math.abs(gap) < .4 || Math.abs(gap) > vh * 2.5 ? target : y + gap * .2;

    for (const s of live) {
      const near = y + vh > s.top - 40 && y < s.top + s.h + 40;
      if (near !== s.shown) { s.shown = near; s.active && s.active(near); }
      const p = clamp((y - s.top) / s.range);
      if (p !== s.p && (near || s.p < 0 || p === 0 || p === 1)) { s.p = p; s.draw(p); }
    }
    for (const d of drift) {
      const p = clamp((y + vh - d.top) / (d.h + vh));
      if (p !== d.p) { d.p = p; d.draw(p); }
    }
    const line = target + 44;
    for (const b of bands) if (line >= b[0] && line < b[0] + b[1]) { if (mark.dataset.on !== b[2]) mark.dataset.on = b[2]; if (!b[3] || target < prev) mark.classList.remove("away"); else if (target > prev) mark.classList.add("away"); break; }
    const rp = clamp(y / pageEnd), mid = target + vh / 2;
    if (rp !== railP) { railP = rp; railFill.style.transform = `scaleY(${rp.toFixed(4)})`; railGem.style.transform = `translateY(${(rp * railH).toFixed(1)}px)`; }
    for (const b of bands) if (mid >= b[0] && mid < b[0] + b[1]) { if (rail.dataset.on !== b[2]) rail.dataset.on = b[2]; break; }
    if (target < vh * .9) up.classList.remove("on");
    else if (!tight.matches || target < prev || target > pageEnd - 60) up.classList.add("on");
    else if (target > prev) up.classList.remove("on");
    prev = target;

    if (y !== target) requestAnimationFrame(frame); else running = false;
  }
  function wake() { if (!running) { running = true; requestAnimationFrame(frame); } }

  addEventListener("scroll", wake, { passive: true });
  $$('a[href="#top"]').forEach(a => a.addEventListener("click", e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); // keeps #top out of the address, which would skip the opening on the next visit
    scrollTo({ top: 0, behavior: calm ? "instant" : "smooth" });
    $("main").focus({ preventScroll: true });
  }));
  let lastW = innerWidth, t;
  addEventListener("resize", () => {
    // Phone address bars change the height constantly; only re-measure when it matters
    if (innerWidth === lastW && Math.abs(innerHeight - vh) < 130 && matchMedia("(pointer: coarse)").matches) return;
    lastW = innerWidth;
    clearTimeout(t); t = setTimeout(measure, 120);
  });
  addEventListener("load", measure);
  document.fonts && document.fonts.ready.then(measure);
  document.addEventListener("visibilitychange", () => live.forEach(s => s.active && s.active(!document.hidden && s.shown)));
  measure();

  /* ---------- One-off reveals ---------- */
  const once = (sel, fn, margin = "0px 0px -18% 0px") => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { fn(e.target); io.unobserve(e.target); } }), { rootMargin: margin });
    $$(sel).forEach(el => io.observe(el));
  };
  once(".map", el => el.classList.add("on"));
  once(".quote", () => showQuote(0));
  $(".foot__by").classList.add("is-waiting");
  once(".foot__by", el => el.classList.remove("is-waiting"), "0px");
  once(".menu", () => preview(firstImg($(".menu__panel"))), "60% 0px 0px 0px");

  /* ---------- Opening: the logo draws itself, then becomes the window ---------- */
  const heroVideo = $(".gate video");
  const ready = new Promise(r => { if (heroVideo.readyState >= 3) r(); else { heroVideo.addEventListener("canplay", r, { once: true }); heroVideo.addEventListener("error", r, { once: true }); } });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const deep = scrollY > vh || location.hash.length > 1;
  Promise.race([Promise.all([ready, wait(calm || deep ? 0 : 2350)]), wait(deep ? 300 : 4500)]).then(() => {
    root.classList.remove("is-loading");
    root.classList.add("is-open"); rail.classList.add("on");
    heroVideo.play().catch(() => {});
    measure();
  });
})();
