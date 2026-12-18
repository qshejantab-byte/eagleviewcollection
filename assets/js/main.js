/* Eagle View Collection — shared behaviour (vanilla JS, no dependencies) */
const P = EV.properties;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Contact & booking links — always filled from config.js */
$$("[data-book]").forEach(a => {
  a.href = P[a.dataset.book].book;
  a.target = "_blank";
  a.rel = "noopener";
  a.setAttribute("aria-label", (a.textContent.trim() + " at " + P[a.dataset.book].name + " (opens booking site)"));
});
$$("[data-tel]").forEach(a => { a.href = "tel:" + P[a.dataset.tel].phone; });
$$("[data-mail]").forEach(a => { a.href = "mailto:" + P[a.dataset.mail].email; });
$$("[data-wa]").forEach(a => { a.href = "https://wa.me/" + P[a.dataset.wa].whatsapp; a.target = "_blank"; a.rel = "noopener"; });
$$("[data-map]").forEach(a => { a.href = P[a.dataset.map].map; a.target = "_blank"; a.rel = "noopener"; });
/* Dates can't be in the past (uses the guest's local date) */
const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
$$("input[type=date]").forEach(i => (i.min = today));
$$("[data-year]").forEach(el => (el.textContent = new Date().getFullYear()));

/* Header state on scroll */
const header = $(".header");
const onScroll = () => header && header.classList.toggle("is-scrolled", scrollY > 40);
addEventListener("scroll", onScroll, { passive: true });
requestAnimationFrame(onScroll); // next frame: avoids forcing a full page layout while the script starts

/* Images that should wait (later slideshow slides) load once the page itself has loaded */
addEventListener("load", () => $$("[data-srcset], [data-src]").forEach(el => {
  if (el.dataset.srcset) el.srcset = el.dataset.srcset;
  if (el.dataset.src) el.src = el.dataset.src;
}));

/* Full-screen menu */
const menuBtn = $(".menu-btn");
const menu = $("#menu");
function setMenu(open) {
  if (!menu) return;
  menu.hidden = !open;
  document.body.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.querySelector("span").textContent = open ? "Close" : "Menu";
  $$("main, footer, .mbar").forEach(el => (el.inert = open)); // keep focus inside the menu
  if (open) $("a", menu).focus();
}
menuBtn && menuBtn.addEventListener("click", () => setMenu(menu.hidden));
menu && $$("a", menu).forEach(a => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", e => { if (e.key === "Escape" && menu && !menu.hidden) { setMenu(false); menuBtn.focus(); } });

/* Reservation panel — each property books through its own system */
const reserve = document.createElement("dialog");
reserve.className = "reserve";
reserve.setAttribute("aria-labelledby", "reserve-title");
reserve.innerHTML = `
  <button class="dialog-close" aria-label="Close">×</button>
  <p class="eyebrow">Reservations</p>
  <h2 id="reserve-title">Where would you like to stay?</h2>
  <p class="reserve-note">Each Eagle View property manages its own reservations. You will continue to that property’s secure booking site, where live availability and rates are shown.</p>
  <ul>${Object.keys(P).map(k => `
    <li>
      <div><strong>${P[k].name}</strong><span>${P[k].place}</span></div>
      <a class="btn btn-sm" href="${P[k].book}" target="_blank" rel="noopener">Check availability<span class="sr"> at ${P[k].name} (opens booking site)</span></a>
      <a class="reserve-tel" href="tel:${P[k].phone}">${P[k].phone.replace(/(\+250)(\d{3})(\d{3})(\d{3})/, "$1 $2 $3 $4")}</a>
    </li>`).join("")}
  </ul>`;
document.body.append(reserve);
$$("[data-reserve]").forEach(b => b.addEventListener("click", e => { e.preventDefault(); setMenu(false); reserve.showModal(); }));

/* Close any dialog with its × button or a click on the backdrop */
document.addEventListener("click", e => {
  const d = e.target.closest("dialog");
  if (e.target.matches(".dialog-close") || e.target.tagName === "DIALOG") d && d.close();
});

/* Reveal on scroll */
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
}), { rootMargin: "0px 0px -8% 0px" });
$$(".reveal").forEach(el => (calm ? el.classList.add("in") : io.observe(el)));

/* Hero slideshow */
$$("[data-slides]").forEach(box => {
  const slides = $$(".slide", box);
  const dots = $$("[data-slide-to]", box.parentElement);
  let i = 0, timer;
  const go = n => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("is-on", k === i));
    dots.forEach((d, k) => d.setAttribute("aria-current", k === i));
  };
  const play = () => { clearInterval(timer); if (!calm) timer = setInterval(() => go(i + 1), 6500); };
  dots.forEach((d, k) => d.addEventListener("click", () => { go(k); play(); }));
  go(0); play();
});

/* Filters (e.g. room types) */
$$("[data-filters]").forEach(group => {
  const items = $$("[data-cat]", $(group.dataset.filters));
  $$("button", group).forEach(btn => btn.addEventListener("click", () => {
    $$("button", group).forEach(b => b.setAttribute("aria-pressed", b === btn));
    items.forEach(it => (it.hidden = btn.dataset.filter !== "all" && !it.dataset.cat.includes(btn.dataset.filter)));
  }));
});

/* Rail previous / next buttons (mouse users) */
$$("[data-rail]").forEach(nav => {
  const rail = $(nav.dataset.rail);
  const [prev, next] = $$("button", nav);
  const update = () => {
    prev.disabled = rail.scrollLeft < 8;
    next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8;
  };
  const move = dir => rail.scrollBy({ left: dir * rail.clientWidth * 0.8, behavior: calm ? "auto" : "smooth" });
  prev.onclick = () => move(-1);
  next.onclick = () => move(1);
  rail.addEventListener("scroll", update, { passive: true });
  $$("[data-filters] button").forEach(b => b.addEventListener("click", () => { rail.scrollLeft = 0; update(); }));
  requestAnimationFrame(update);
});

/* Mobile booking bar: show after the hero, hide over the booking section and footer */
const mbar = $(".mbar");
if (mbar) {
  const covered = new Set();
  const show = () => mbar.classList.toggle("is-on", scrollY > innerHeight * 0.7 && !covered.size);
  const watch = new IntersectionObserver(es => {
    es.forEach(e => (e.isIntersecting ? covered.add(e.target) : covered.delete(e.target)));
    show();
  });
  $$("#book, .closing, .footer").forEach(el => watch.observe(el));
  addEventListener("scroll", show, { passive: true });
}

/* Tabs (e.g. neighbourhood guide) */
$$("[role=tablist]").forEach(list => {
  const tabs = $$("[role=tab]", list);
  const show = t => tabs.forEach(x => {
    x.setAttribute("aria-selected", x === t);
    x.tabIndex = x === t ? 0 : -1;
    $("#" + x.getAttribute("aria-controls")).hidden = x !== t;
  });
  tabs.forEach((t, k) => {
    t.addEventListener("click", () => show(t));
    t.addEventListener("keydown", e => {
      const n = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (n) { const nx = tabs[(k + n + tabs.length) % tabs.length]; show(nx); nx.focus(); }
    });
  });
});

/* Image swap on hover/focus (index lists, experiences) */
$$("[data-swap]").forEach(box => {
  const img = $(box.dataset.swap);
  $$("[data-img]", box).forEach(item => {
    const set = () => {
      $$("[data-img]", box).forEach(x => x.classList.toggle("is-active", x === item));
      if (img.getAttribute("src") === item.dataset.img) return;
      img.classList.add("is-fading");
      const next = new Image();
      next.src = item.dataset.img;
      // swap only once the new image is decoded and the fade-out has finished
      Promise.all([next.decode().catch(() => {}), new Promise(r => setTimeout(r, calm ? 0 : 200))]).then(() => {
        img.src = next.src; img.alt = item.dataset.alt || ""; img.classList.remove("is-fading");
      });
    };
    item.addEventListener("mouseenter", set);
    item.addEventListener("focusin", set);
  });
});

/* Lightbox for galleries */
const lb = document.createElement("dialog");
lb.className = "lightbox";
lb.setAttribute("aria-label", "Image viewer");
lb.innerHTML = `<button class="dialog-close" aria-label="Close">×</button>
  <button class="lb-nav lb-prev" aria-label="Previous image">‹</button>
  <figure><img alt=""><figcaption></figcaption></figure>
  <button class="lb-nav lb-next" aria-label="Next image">›</button>`;
document.body.append(lb);
let group = [], at = 0;
const showLb = n => {
  at = (n + group.length) % group.length;
  const a = group[at], im = $("img", a), big = $("img", lb);
  big.classList.add("is-fading");
  big.onload = () => big.classList.remove("is-fading");
  big.src = a.href;
  big.alt = im ? im.alt : "";
  $("figcaption", lb).textContent = im ? im.alt : "";
};
$$("[data-gallery] a").forEach(a => a.addEventListener("click", e => {
  e.preventDefault();
  group = $$("a", a.closest("[data-gallery]"));
  showLb(group.indexOf(a));
  lb.showModal();
}));
$(".lb-prev", lb).onclick = () => showLb(at - 1);
$(".lb-next", lb).onclick = () => showLb(at + 1);
lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") showLb(at - 1); if (e.key === "ArrowRight") showLb(at + 1); });

/* Background video: the poster image shows at once; the video downloads only after the page has loaded,
   then fades in. Skipped for reduced motion or Data Saver (guests can still press Play). */
$$(".video-toggle").forEach(btn => {
  const v = $("video", btn.parentElement);
  const load = () => { if (!v.src) v.src = matchMedia("(max-width: 760px)").matches ? v.dataset.videoSm : v.dataset.video; };
  v.addEventListener("playing", () => v.classList.add("is-playing"));
  const set = playing => {
    if (playing) { load(); v.play().catch(() => {}); } else v.pause();
    btn.textContent = playing ? "Pause" : "Play";
    btn.setAttribute("aria-label", (playing ? "Pause" : "Play") + " background video");
    btn.setAttribute("aria-pressed", !playing);
  };
  const quiet = calm || (navigator.connection && navigator.connection.saveData);
  quiet ? set(false) : addEventListener("load", () => set(true));
  btn.addEventListener("click", () => set(v.paused));
});

/* Enquiry forms — compose an email or WhatsApp message (no fake submission) */
$$("form[data-enquiry]").forEach(form => {
  const p = P[form.dataset.enquiry];
  // Show only the channels this property really has (set in config.js); hide the form if it has none
  const can = { mail: !!p.email, wa: !!p.whatsapp };
  $$("button[value]", form).forEach(b => (b.hidden = !can[b.value]));
  form.hidden = !can.mail && !can.wa;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const via = e.submitter ? e.submitter.value : "mail";
    const lines = $$("[name]", form).filter(f => f.value).map(f => `${f.dataset.label || f.name}: ${f.value}`);
    const subject = `${form.dataset.subject || "Enquiry"}: ${p.name}`;
    const body = `Hello ${p.name},\n\n${lines.join("\n")}\n\nThank you.`;
    const url = via === "wa"
      ? `https://wa.me/${p.whatsapp}?text=${encodeURIComponent(subject + "\n\n" + body)}`
      : `mailto:${p.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(url, via === "wa" ? "_blank" : "_self");
    const note = $(".form-status", form);
    note.textContent = via === "wa"
      ? "WhatsApp has opened with your message. Please press send there. Your request is confirmed only when the team replies."
      : "Your email app has opened with your message. Please press send there. Your request is confirmed only when the team replies.";
  });
});
