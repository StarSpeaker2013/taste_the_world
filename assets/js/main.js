// =========================================================
// Taste the World — shared site chrome (nav + footer)
// Edit nav/footer text ONCE here; every page picks it up.
// =========================================================

const SITE_NAME = "Taste the World";
const SITE_LOGO = "logo.png";   // shown in nav, replaces emoji if present
const SITE_EMOJI = "🌍";        // fallback if no logo image
const YOUTUBE_URL = "https://www.youtube.com/@tastetheworldclub";
const INSTAGRAM_URL = "https://www.instagram.com/tastetheworld.club/";
const GITHUB_URL = "https://github.com/StarSpeaker2013/taste_the_world";
const CONTACT_EMAIL = "tastetheworldclub@gmail.com";

// ---- Join-Us options shown in the modal (edit here site-wide) ----
const JOIN_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdL-Aq02keZZsdgJH57eDbtHjSxjwm_f60ij9ETdrwIEyZvjA/viewform?usp=dialog";
const JOIN_DISCORD_URL = "https://discord.gg/hh5T7wAz4";

// Kick-Off (June 14) dedicated RSVP form — includes waiver, allergy, etc.
const KICKOFF_RSVP_URL = "https://docs.google.com/forms/d/e/1FAIpQLScYoGW7gK5VGsl7YRMzsSXBXELZYWC3IPuo9j2V59iEnRg8FA/viewform";
const JOIN_OPTIONS = [
  {
    key: "discord",
    icon: "🎮",
    title: "Discord Server",
    desc: "Join our Discord community.",
    cta: "Join Discord ↗",
    url: JOIN_DISCORD_URL,
  },
  {
    key: "wechat",
    icon: "💬",
    title: "WeChat Group",
    desc: "Scan with WeChat to join our parents' chat group.",
    qr: "pic/wechat-qr.png",
  },
  {
    key: "form",
    icon: "📝",
    title: "Sign Up Form",
    desc: "Fill out a quick form so we can keep you in the loop.",
    cta: "Open Form ↗",
    url: JOIN_FORM_URL,
  },
];

// ---- Partners / Sponsors (edit here to update site-wide) ----
const PARTNERS = {
  parent: {
    label: "A club of",
    name: "CAST-LA",
    logo: "pic/castla-logo.png",
    url:  "#",
  },
  sponsors: [],
};

const NAV_LINKS = [
  { href: "index.html",       label: "Home" },
  { href: "about.html",       label: "About" },
  { href: "events.html",      label: "Events" },
  { href: "past-events.html", label: "Past Events" },
  { href: "light-the-world.html", label: "Light the World" },
  { href: "videos.html",      label: "Videos" },
];

// ---- Build nav HTML ----
function renderNav() {
  // Normalize: strip trailing slash, take last segment, strip ".html"
  // Handles "/events.html", "/events", "/", "/foo/", etc.
  let raw = location.pathname.replace(/\/+$/, "");        // trim trailing /
  let seg = raw.split("/").pop().toLowerCase();           // last segment
  seg = seg.replace(/\.html?$/, "");                      // drop .html
  const currentKey = seg || "index";                      // "" -> "index"

  const links = NAV_LINKS.map((l) => {
    const linkKey = l.href.toLowerCase().replace(/\.html?$/, "");
    const isActive = linkKey === currentKey;
    return `<li><a href="${l.href}"${isActive ? ' class="active"' : ""}>${l.label}</a></li>`;
  }).join("");

  return `
    <header class="nav">
      <div class="container nav-inner">
        <a class="logo" href="index.html">
          ${SITE_LOGO
            ? `<img class="logo-img" src="${SITE_LOGO}" alt="${SITE_NAME} logo">`
            : `<span class="logo-emoji">${SITE_EMOJI}</span>`}
          ${SITE_NAME}
        </a>
        <button class="nav-toggle" aria-label="Menu">☰ Menu</button>
        <nav>
          <ul>${links}</ul>
        </nav>
      </div>
    </header>
  `;
}

// ---- Build footer HTML ----
function clubOfHtml(p) {
  if (!p) return "";
  const inner = `
    <span class="club-label">${p.label}</span>
    <img src="${p.logo}" alt="${p.name} logo" class="club-logo" loading="lazy"
         onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'club-name',textContent:'${p.name.replace(/'/g,"\\'")}'}))">
    <span class="club-name">${p.name}</span>
  `;
  return p.url && p.url !== "#"
    ? `<a class="club-of" href="${p.url}" target="_blank" rel="noopener">${inner}</a>`
    : `<span class="club-of">${inner}</span>`;
}

function renderFooter() {
  const year = new Date().getFullYear();
  const clubHtml = clubOfHtml(PARTNERS.parent);

  return `
    <footer>
      <div class="foot-emoji">🌍🍜🥟🌮🥖🍵</div>
      <p class="copyright-line">
        <span>© ${year} ${SITE_NAME} — Every table is a world.</span>
        ${clubHtml}
      </p>
      <p>
        <a href="mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Hello from ' + SITE_NAME + ' website')}">📮 Contact Us</a>
        &nbsp;•&nbsp;
        <a href="${YOUTUBE_URL}" target="_blank" rel="noopener">YouTube</a>
        &nbsp;•&nbsp;
        <a href="${INSTAGRAM_URL}" target="_blank" rel="noopener">Instagram</a>
        &nbsp;•&nbsp;
        <a href="${JOIN_DISCORD_URL}" target="_blank" rel="noopener">Discord</a>
      </p>
    </footer>
  `;
}

// ---- Inject into placeholders ----
function injectChrome() {
  const navMount = document.getElementById("site-nav");
  if (navMount) navMount.outerHTML = renderNav();

  const footerMount = document.getElementById("site-footer");
  if (footerMount) footerMount.outerHTML = renderFooter();

  injectJoinModal();
}

// =========================================================
// Join-Us modal (Form / WeChat QR / Discord invite)
// =========================================================
function joinOptionHtml(o) {
  const media = o.qr
    ? `<div class="join-qr-wrap">
         <img src="${o.qr}" alt="${o.title} QR code" class="join-qr" loading="lazy"
              onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'join-qr-fallback',innerHTML:'QR coming soon<br><small>(${o.qr})</small>'}))">
       </div>`
    : `<div class="join-icon">${o.icon}</div>`;

  const action = o.url && o.url !== "#"
    ? `<a class="btn primary" href="${o.url}" target="_blank" rel="noopener">${o.cta || "Open ↗"}</a>`
    : (o.qr ? `<span class="join-hint">📱 Scan the QR code</span>` : "");

  return `
    <div class="join-option">
      <div class="join-option-head">
        <span class="join-option-icon">${o.icon}</span>
        <h3>${o.title}</h3>
      </div>
      ${media}
      <p class="join-option-desc">${o.desc}</p>
      ${action}
    </div>
  `;
}

function injectJoinModal() {
  if (document.getElementById("join-modal")) return;
  const modal = document.createElement("div");
  modal.id = "join-modal";
  modal.className = "join-modal";
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = `
    <div class="join-backdrop" data-join-close></div>
    <div class="join-dialog" role="dialog" aria-modal="true" aria-labelledby="join-title">
      <button class="join-close" aria-label="Close" data-join-close>×</button>
      <h2 id="join-title">🍜 Join the Taste the World fam!</h2>
      <p class="join-sub">Pick whichever works best for you — we'll see you soon.</p>
      <div class="join-options">
        ${JOIN_OPTIONS.map(joinOptionHtml).join("")}
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

function openJoinModal() {
  const m = document.getElementById("join-modal");
  if (!m) return;
  m.classList.add("open");
  m.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeJoinModal() {
  const m = document.getElementById("join-modal");
  if (!m) return;
  m.classList.remove("open");
  m.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// "Join Us" links/buttons (data-join or href ending with #join) go straight
// to the Sign Up Form instead of opening the modal.
document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-join], a[href$='#join']");
  if (trigger) {
    e.preventDefault();
    window.open(JOIN_FORM_URL, "_blank", "noopener");
    return;
  }
  if (e.target.closest("[data-join-close]")) {
    closeJoinModal();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeJoinModal();
});

// ---- Mobile nav toggle (delegated, works after injection) ----
document.addEventListener("click", (e) => {
  const toggle = e.target.closest(".nav-toggle");
  if (toggle) {
    const nav = toggle.closest(".nav");
    nav?.classList.toggle("open");
  }
});

// ---- Reveal-on-scroll for .reveal elements ----
function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((el) => io.observe(el));
}

// =========================================================
// Events: load JSON, auto-split upcoming vs past by today
// =========================================================
const EVENTS_JSON_URL = "data/events.json";
const MONTH_SHORT = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

function parseEventDate(iso) {
  // "2026-08-02" -> Date at local midnight (avoid UTC off-by-one)
  if (!iso) return null;
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function formatLongDate(d) {
  if (!d) return "Date TBA";
  return d.toLocaleDateString("en-US", {
    weekday: "short", year: "numeric", month: "short", day: "numeric"
  });
}

function ytEmbedUrl(url) {
  if (!url) return "";
  // Accept full youtube.com/watch?v=ID, youtu.be/ID, or embed URL
  let id = "";
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) id = u.pathname.slice(1);
    else if (u.searchParams.get("v")) id = u.searchParams.get("v");
    else if (u.pathname.includes("/embed/")) id = u.pathname.split("/embed/")[1];
  } catch { /* not a URL — assume raw id */ id = url; }
  return id ? `https://www.youtube.com/embed/${id}` : "";
}

function eventCardHtml(e, { past = false } = {}) {
  const d = parseEventDate(e.date);
  const monthLabel = e.monthLabel
    || (d ? `${MONTH_SHORT[d.getMonth()]} ${d.getDate()}` : "TBA");
  const dateLine = e.dateLabel
    || (d ? formatLongDate(d) : "Date TBA");

  const ingredients = (e.ingredients && e.ingredients.length)
    ? `<details class="ingredients">
         <summary>🛒 Ingredients (${e.ingredients.length})</summary>
         <ul>${e.ingredients.map(i => `<li>${i}</li>`).join("")}</ul>
       </details>`
    : "";

  const highlights = (e.highlights && e.highlights.length)
    ? `<ul class="event-highlights">
         ${e.highlights.map(h => `<li>${h}</li>`).join("")}
       </ul>`
    : "";

  const notice = e.notice
    ? `<p class="event-notice">${e.notice}</p>`
    : "";

  const flyer = e.flyer
    ? `<a class="event-flyer" href="${e.flyer}" target="_blank" rel="noopener" title="Click to view full flyer">
         <img src="${e.flyer}" alt="${e.title} flyer" loading="lazy">
       </a>
       ${e.flyerZh ? `<a class="flyer-language-link" href="${e.flyerZh}" target="_blank" rel="noopener">查看中文海报 ↗</a>` : ""}`
    : "";

  // Optional photo gallery: array of strings ("pic/x.jpg") or
  // objects ({ src, caption }). Renders a small clickable thumbnail grid.
  const gallery = (e.gallery && e.gallery.length)
    ? `<div class="event-gallery">
         ${e.gallery.map((g) => {
           const src = typeof g === "string" ? g : g.src;
           const caption = typeof g === "string" ? "" : (g.caption || "");
           if (!src) return "";
           const alt = caption || `${e.title} photo`;
           return `<a class="event-gallery-item" href="${src}" target="_blank" rel="noopener"${caption ? ` title="${caption.replace(/"/g, "&quot;")}"` : ""}>
                     <img src="${src}" alt="${alt.replace(/"/g, "&quot;")}" loading="lazy">
                     ${caption ? `<span class="event-gallery-caption">${caption}</span>` : ""}
                   </a>`;
         }).join("")}
       </div>`
    : "";

  // Event-day photos are separate from dish previews and only appear in the archive.
  const eventPhotos = (past && e.eventPhotos && e.eventPhotos.length)
    ? `<section class="event-photos" aria-label="Photos from ${e.title}">
         <h4>📸 Event Photos</h4>
         <div class="event-gallery">
           ${e.eventPhotos.map((photo, index) => {
             const src = typeof photo === "string" ? photo : photo.src;
             const caption = typeof photo === "string" ? "" : (photo.caption || "");
             if (!src) return "";
             const alt = caption || `${e.title} event photo ${index + 1}`;
             return `<a class="event-gallery-item" href="${src}" target="_blank" rel="noopener">
                       <img src="${src}" alt="${alt.replace(/"/g, "&quot;")}" loading="lazy">
                       ${caption ? `<span class="event-gallery-caption">${caption}</span>` : ""}
                     </a>`;
           }).join("")}
         </div>
       </section>`
    : "";

  const embed = ytEmbedUrl(e.youtubeUrl);
  const video = past && embed
    ? `<div class="event-video">
         <iframe src="${embed}" title="${e.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
       </div>`
    : "";

  const action = e.recapUrl
    ? `<a class="btn primary" href="${e.recapUrl}">中文简报 →</a>`
    : past
    ? (e.youtubeUrl
        ? `<a class="btn ghost" href="${e.youtubeUrl}" target="_blank" rel="noopener">Watch recap ↗</a>`
        : `<span class="btn ghost" style="cursor:default;opacity:.7;">Recap coming</span>`)
    : (e.walkIn
        ? "" // no RSVP button for walk-in events
        : (e.joinUrl && e.joinUrl !== "#"
            ? `<a class="btn primary" href="${e.joinUrl}" target="_blank" rel="noopener">RSVP →</a>`
            : `<a class="btn primary" href="#join" data-join>Request to Join →</a>`));

  const rsvpBadge = (!past && e.rsvpCountUrl)
    ? `<span class="rsvp-badge" data-rsvp-url="${e.rsvpCountUrl}" data-event-id="${e.id}">
         <span class="rsvp-dot"></span>👥 <span class="rsvp-count">…</span> going
       </span>`
    : "";

  const host = past && e.host
    ? `<p>Hosted by <a href="about.html#${e.host.profileId}">${e.host.name}</a></p>`
    : "";

  return `
    <div class="event reveal" id="${e.id}">
      <div class="event-date">
        <span class="m">${monthLabel}</span>
        <span class="d">${e.emoji || "🍽️"}</span>
      </div>
      <div>
        <h3>${e.title}</h3>
        ${flyer}
        ${gallery}
        <p>${e.description || ""}</p>
        <small>📅 ${dateLine} &nbsp;•&nbsp; 📍 ${e.location || "Location TBA"} &nbsp;•&nbsp; ${e.audience || ""}</small>
        ${host}
        ${notice}
        ${rsvpBadge}
        ${eventPhotos}
        ${highlights}
        ${ingredients}
        ${video}
      </div>
      ${action}
    </div>
  `;
}

// Fetch RSVP counts for any element with .rsvp-badge and update.
// Source of truth for the URL is each event's `rsvpCountUrl` in events.json.
// If a badge has data-event-id, we look up the URL from events.json automatically.
async function loadRsvpCounts(root = document) {
  const badges = root.querySelectorAll(".rsvp-badge");
  if (!badges.length) return;

  // Build event-id -> url map from events.json once
  let urlMap = {};
  try {
    const events = await loadEvents();
    events.forEach(e => { if (e.rsvpCountUrl) urlMap[e.id] = e.rsvpCountUrl; });
  } catch { /* ignore — direct data-rsvp-url still works */ }

  badges.forEach(async (badge) => {
    let url = badge.getAttribute("data-rsvp-url");
    const eid = badge.getAttribute("data-event-id");
    if (!url && eid && urlMap[eid]) url = urlMap[eid];
    if (!url) { badge.style.display = "none"; return; }
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const n = (data.people != null) ? data.people
              : (data.families != null) ? data.families
              : null;
      const countEl = badge.querySelector(".rsvp-count");
      if (n != null && countEl) {
        countEl.textContent = String(n);
        if (data.people != null && data.families != null) {
          badge.title = `${data.families} families`;
        }
        badge.style.display = ""; // un-hide if it was hidden
      } else if (countEl) {
        countEl.textContent = "—";
        badge.style.display = "";
      }
    } catch (err) {
      console.warn("RSVP count fetch failed:", err);
      badge.style.display = "none"; // silently hide on failure
    }
  });
}

async function loadEvents() {
  try {
    const res = await fetch(EVENTS_JSON_URL, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to load events.json");
    const data = await res.json();
    return Array.isArray(data.events) ? data.events : [];
  } catch (err) {
    console.error(err);
    return [];
  }
}

function todayMidnight() {
  const t = new Date();
  return new Date(t.getFullYear(), t.getMonth(), t.getDate());
}

// Auto "🔜 NEXT UP" banner shown at the top of the home page.
// Renders the soonest upcoming event into #home-next-event using the
// existing .kickoff-banner styles. Hides itself if nothing is upcoming.
function renderHomeNextEvent(events) {
  const mount = document.getElementById("home-next-event");
  if (!mount) return;

  const today = todayMidnight();
  const upcoming = events
    .filter(e => {
      const d = parseEventDate(e.date);
      return d && d >= today;
    })
    .sort((a, b) => parseEventDate(a.date) - parseEventDate(b.date));

  if (!upcoming.length) {
    mount.innerHTML = "";
    return;
  }

  const e = upcoming[0];
  const d = parseEventDate(e.date);
  const dateLine = e.dateLabel || (d ? formatLongDate(d) : "Date TBA");

  // Collect ALL hero images: flyer (if any) + every gallery image.
  // When the event has 2+ images the banner auto-rotates between them.
  const galleryUrls = (e.gallery || [])
    .map(g => (typeof g === "string" ? g : g.src))
    .filter(Boolean);
  const heroImages = [e.flyer, ...galleryUrls]
    .filter(Boolean)
    .filter((src, i, arr) => arr.indexOf(src) === i); // dedupe

  let heroHtml;
  if (heroImages.length) {
    const first = heroImages[0];
    // Stash full list on the wrapper so setupNextEventRotation() can cycle through.
    const imgsAttr = heroImages.join("|");
    heroHtml = `
      <a class="kickoff-flyer" href="events.html#${e.id}" title="See full event details"
         data-rotate-images="${imgsAttr}">
        <img src="${first}" alt="${e.title}" loading="lazy" class="kickoff-flyer-img">
      </a>`;
  } else {
    heroHtml = `
      <a class="kickoff-flyer kickoff-flyer-emoji" href="events.html#${e.id}" title="See full event details">
        <span class="kickoff-emoji">${e.emoji || "🍽️"}</span>
      </a>`;
  }

  const pills = (e.highlights && e.highlights.length)
    ? `<ul class="kickoff-pills">
         ${e.highlights.slice(0, 3).map(h => `<li>${h}</li>`).join("")}
       </ul>`
    : "";

  const rsvpBadge = e.rsvpCountUrl
    ? `<span class="rsvp-badge" data-rsvp-url="${e.rsvpCountUrl}" data-event-id="${e.id}">
         <span class="rsvp-dot"></span>👥 <span class="rsvp-count">…</span> going
       </span>`
    : "";

  const rsvpBtn = e.walkIn
    ? `<a class="btn primary" href="events.html#${e.id}">Event details →</a>`
    : (e.joinUrl && e.joinUrl !== "#"
        ? `<a class="btn primary" href="${e.joinUrl}" target="_blank" rel="noopener">RSVP →</a>`
        : `<a class="btn primary" href="#join" data-join>Request to Join →</a>`);

  mount.innerHTML = `
    <aside class="kickoff-banner" data-banner-tag="🔜 NEXT UP" aria-label="Next upcoming event">
      ${heroHtml}
      <div class="kickoff-body">
        <h2>${e.emoji ? e.emoji + " " : ""}${e.title}</h2>
        <p class="kickoff-when">📅 ${dateLine}</p>
        <p class="kickoff-where">📍 ${e.location || "Location TBA"}${e.audience ? " &nbsp;•&nbsp; " + e.audience : ""}</p>
        ${rsvpBadge}
        ${pills}
        <div class="kickoff-cta">
          ${rsvpBtn}
          <a class="btn ghost" href="events.html">All events →</a>
        </div>
      </div>
    </aside>
  `;

  loadRsvpCounts(mount);
  setupNextEventRotation(mount);
}

// Cycle through every image stashed in data-rotate-images (pipe-separated)
// every N seconds with a soft fade. No-ops if only 0 or 1 image.
function setupNextEventRotation(root = document) {
  const wrap = root.querySelector(".kickoff-flyer[data-rotate-images]");
  if (!wrap) return;
  const imgEl = wrap.querySelector("img.kickoff-flyer-img");
  if (!imgEl) return;

  const images = (wrap.getAttribute("data-rotate-images") || "")
    .split("|")
    .map(s => s.trim())
    .filter(Boolean);
  if (images.length < 2) return;

  // Pre-load the rest so swaps are instant (no flicker).
  images.slice(1).forEach(src => { const p = new Image(); p.src = src; });

  const ROTATE_MS = 4000;
  const FADE_MS = 350;
  let idx = 0;

  setInterval(() => {
    idx = (idx + 1) % images.length;
    imgEl.style.opacity = "0";
    setTimeout(() => {
      imgEl.src = images[idx];
      imgEl.style.opacity = "1";
    }, FADE_MS);
  }, ROTATE_MS);
}

async function renderUpcomingEvents() {
  const mount = document.getElementById("upcoming-events");
  if (!mount) return;
  const events = await loadEvents();
  const today = todayMidnight();
  const upcoming = events
    .filter(e => {
      const d = parseEventDate(e.date);
      return d && d >= today;
    })
    .sort((a, b) => parseEventDate(a.date) - parseEventDate(b.date));

  if (!upcoming.length) {
    mount.innerHTML = `
      <div class="empty">
        <span class="big-emoji">📅</span>
        <h2>No upcoming events yet</h2>
        <p>New events are added regularly — check back soon!</p>
      </div>`;
    return;
  }

  mount.innerHTML = upcoming.map(e => eventCardHtml(e, { past: false })).join("");
  setupReveal();
  loadRsvpCounts(mount);
}

async function renderPastEvents() {
  const mount = document.getElementById("past-events");
  if (!mount) return;
  const events = await loadEvents();
  const today = todayMidnight();
  const past = events
    .filter(e => {
      const d = parseEventDate(e.date);
      return d && d < today;
    })
    .sort((a, b) => parseEventDate(b.date) - parseEventDate(a.date)); // newest first

  if (!past.length) {
    mount.innerHTML = `
      <div class="empty">
        <span class="big-emoji">🍳</span>
        <h2>The kitchen is warming up…</h2>
        <p>Our very first event is just around the corner. Come back soon to see
           photos, posters, and the dishes we cooked together — or join us and
           help write the first chapter!</p>
        <a class="btn primary" href="events.html">See Upcoming Events</a>
      </div>`;
    return;
  }

  mount.innerHTML = past.map(e => eventCardHtml(e, { past: true })).join("");
  setupReveal();
  // Event anchors only exist after the archive data has loaded.
  const target = document.getElementById(location.hash.slice(1));
  if (target && mount.contains(target)) target.scrollIntoView({ behavior: "instant" });
}

// ---- Culinary journey (home page) ----
async function setupJourney(events) {
  const root = document.querySelector(".food-map");
  if (!root) return;
  const today = todayMidnight();
  const stops = events.filter(e => e.map && parseEventDate(e.date))
    .sort((a, b) => parseEventDate(a.date) - parseEventDate(b.date));
  const next = stops.findIndex(e => parseEventDate(e.date) >= today);
  if (next !== -1) stops.splice(next + 1);
  if (!stops.length) return;

  const stage = root.querySelector(".journey");
  const image = stage.querySelector(".food-map-image");
  const card = stage.querySelector(".journey-card");
  const toggle = root.querySelector(".journey-toggle");
  const list = root.querySelector(".food-map-links");
  const response = await fetch(image.src);
  if (!response.ok) throw new Error(`Map request failed: ${response.status}`);
  const source = new DOMParser().parseFromString(await response.text(), "image/svg+xml");
  const land = source.querySelector("svg > g");
  if (!land) throw new Error("Missing country outlines in world map");
  land.classList.add("land");
  const world = stage.querySelector(".journey-world");
  const countries = new Map(stops.filter((_, i) => i !== next)
    .map(event => [event.map.country, event.title.split(" — ")[0]]));
  const overview = land.cloneNode(true);
  overview.querySelectorAll("path").forEach(path => {
    path.classList.toggle("visited", countries.has(path.id));
    path.removeAttribute("id");
  });
  world.querySelector("svg").append(overview);
  world.querySelector("strong").textContent = `${countries.size} ${countries.size === 1 ? "country" : "countries"} visited`;
  world.querySelector("span").textContent = [...countries.values()].join(" · ");

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.classList.add("food-map-image");
  svg.setAttribute("aria-label", "Culinary journey by country");
  svg.append(land);
  function draw(tag, attrs) {
    const el = document.createElementNS(svg.namespaceURI, tag);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    svg.append(el);
    return el;
  }

  const xs = stops.map(e => e.map.x);
  const ys = stops.map(e => e.map.y);
  const width = Math.max(210, Math.max(...xs) - Math.min(...xs) + 60,
    (Math.max(...ys) - Math.min(...ys) + 75) * 1.5);
  const left = (Math.min(...xs) + Math.max(...xs) - width) / 2;
  const top = (Math.min(...ys) + Math.max(...ys) - width / 1.5) / 2 - 6;
  svg.setAttribute("viewBox", `${left} ${top} ${width} ${width / 1.5}`);

  const routes = stops.slice(1).map((event, i) => {
    const a = stops[i].map, b = event.map;
    const cx = (a.x + b.x) / 2 + (b.y - a.y) * .32;
    const cy = (a.y + b.y) / 2 - (b.x - a.x) * .32;
    return draw("path", { class: "route", d: `M${a.x},${a.y} Q${cx},${cy} ${b.x},${b.y}` });
  });
  const items = stops.map((event, i) => {
    const { country, x, y } = event.map;
    const outline = land.querySelector(`#${country}`);
    if (!outline) throw new Error(`Unknown country on map: ${country}`);
    const [name, dish] = event.title.split(" — ");
    const href = `${i === next ? "events" : "past-events"}.html#${event.id}`;
    const link = draw("a", { href, "aria-label": event.title });
    land.insertBefore(link, outline);
    link.append(outline);
    outline.classList.toggle("next", i === next);
    const pin = draw("circle", { cx: x, cy: y, r: 4, class: i === next ? "pin next-pin" : "pin" });
    const label = draw("text", { x, y: y + 1.7, "text-anchor": "middle", "font-size": 5, "font-weight": 800 });
    label.textContent = i + 1;
    const marker = draw("a", { href, tabindex: -1, "aria-label": event.title });
    marker.append(pin, label);
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = `${i + 1}. ${name}${i === next ? " · Next" : ""}`;
    const li = document.createElement("li");
    li.append(button);
    button.addEventListener("click", () => {
      paused = true;
      arrive(i);
      sync();
    });
    return { outline, pin, li, button, name, dish, href };
  });
  const pulse = draw("circle", { class: "pulse", r: 5, "pointer-events": "none" });
  const plane = draw("path", {
    d: "M8 0 Q7 -1.5 4 -1.5 H2 L-2 -7 H-4 L-3 -1.5 H-6 L-8 -4 H-9 L-8 0 L-9 4 H-8 L-6 1.5 H-3 L-4 7 H-2 L2 1.5 H4 Q7 1.5 8 0Z",
    fill: "#fff", stroke: "#2a1f1a", "stroke-width": .8, "pointer-events": "none"
  });
  image.replaceWith(svg);
  list.replaceChildren(...items.map(item => item.li));
  stage.classList.add("ready");
  world.hidden = false;
  card.hidden = false;
  toggle.hidden = stops.length < 2;

  const last = stops.length - 1;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let index, elapsed, previous, frame;
  let visible = false, hovering = false, paused = reduced.matches;
  function arrive(i) {
    index = i;
    elapsed = 0;
    const event = stops[i];
    const { name, dish, href } = items[i];
    const date = parseEventDate(event.date);
    const photo = event.gallery?.[0] || event.eventPhotos?.[0] || event.flyer;
    const img = card.querySelector("img");
    img.hidden = !photo;
    if (photo) img.src = typeof photo === "string" ? photo : photo.src;
    card.href = href;
    card.querySelector(".journey-date").textContent =
      `${i === next ? "Next stop" : `Stop ${i + 1}`} · ${MONTH_SHORT[date.getMonth()]} ${date.getFullYear()}`;
    const heading = card.querySelector("strong");
    heading.textContent = name;
    if (!reduced.matches) {
      heading.animate([{ transform: "translateY(5px)", opacity: .5 }, { transform: "none", opacity: 1 }], 350);
    }
    card.querySelector(".journey-dish").textContent = dish || "";
    card.querySelector(".journey-action").textContent = i === next ? "Event details →" : "View memories →";
    items.forEach(({ outline, pin, button }, j) => {
      outline.classList.toggle("visited", j <= i);
      outline.classList.toggle("current", j === i);
      pin.classList.toggle("current-pin", j === i);
      if (j === i) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });
    routes.forEach((route, j) => route.style.display = j < i ? "" : "none");
    pulse.setAttribute("cx", event.map.x);
    pulse.setAttribute("cy", event.map.y);
    plane.style.display = "none";
  }

  const stopMs = 3000;
  const flightMs = 1200;
  function tick(now) {
    elapsed += previous === undefined ? 0 : now - previous;
    previous = now;
    if (index === last) {
      if (elapsed >= stopMs) arrive(0);
    } else if (elapsed >= stopMs + flightMs) {
      arrive(index + 1);
    } else if (elapsed >= stopMs) {
      const route = routes[index];
      route.style.display = "";
      const distance = route.getTotalLength() * (elapsed - stopMs) / flightMs;
      const p = route.getPointAtLength(distance);
      const q = route.getPointAtLength(distance + .1);
      const angle = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
      plane.style.display = "";
      plane.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${angle})`);
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    previous = undefined;
    const playing = visible && !hovering && !paused && last > 0;
    stage.classList.toggle("playing", playing);
    toggle.textContent = !paused ? "Pause journey" : index === last ? "Replay journey" : "Play journey";
    if (playing) frame = requestAnimationFrame(tick);
  }
  toggle.addEventListener("click", () => {
    if (paused && index === last) arrive(0);
    paused = !paused;
    sync();
  });
  card.addEventListener("pointerenter", e => {
    if (e.pointerType === "mouse") { hovering = true; sync(); }
  });
  card.addEventListener("pointerleave", () => { hovering = false; sync(); });
  card.addEventListener("focus", () => { paused = true; sync(); });
  arrive(reduced.matches ? last : 0);
  sync();
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .25;
      sync();
    }, { threshold: .25 }).observe(stage);
  } else {
    visible = true;
    sync();
  }
}

// ---- Hero photo carousel (home page) ----
// If the carousel has a data-images-dir attribute, we fetch that folder's
// `index.json` (generated by scripts/build-manifest.js) and build the slides
// dynamically — so adding a new photo just means dropping it into the folder
// and re-running the manifest script. Otherwise we fall back to any
// hard-coded <img class="carousel-img"> children.
async function setupHeroCarousel() {
  const carousel = document.getElementById("hero-carousel");
  if (!carousel) return;

  const dir = carousel.getAttribute("data-images-dir");
  if (dir) {
    try {
      const res = await fetch(`${dir}/index.json`, { cache: "no-store" });
      if (res.ok) {
        const files = await res.json();
        const alt = carousel.getAttribute("data-alt") || "";
        const dotsWrap = carousel.querySelector("#hero-carousel-dots");
        const frag = document.createDocumentFragment();
        files.forEach((name, i) => {
          const img = document.createElement("img");
          img.className = "carousel-img" + (i === 0 ? " is-active" : "");
          img.src = `${dir}/${name}`;
          img.alt = alt;
          img.loading = i === 0 ? "eager" : "lazy";
          frag.appendChild(img);
        });
        // Insert images before the dots container so dots stay at the end.
        carousel.insertBefore(frag, dotsWrap);
      }
    } catch (err) {
      console.warn("Hero carousel manifest load failed:", err);
    }
  }

  const slides = Array.from(carousel.querySelectorAll(".carousel-img"));
  if (!slides.length) return;

  const dotsWrap = document.getElementById("hero-carousel-dots");
  let index = slides.findIndex(s => s.classList.contains("is-active"));
  if (index < 0) index = 0;

  function updateBackground() {
    carousel.style.setProperty("--slide-background", `url("${slides[index].src}")`);
  }
  updateBackground();
  if (slides.length === 1) return;

  // Build navigation dots
  const dots = slides.map((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Show photo ${i + 1}`);
    if (i === index) dot.classList.add("is-active");
    dot.addEventListener("click", () => show(i, true));
    dotsWrap && dotsWrap.appendChild(dot);
    return dot;
  });

  function show(next, fromClick) {
    slides[index].classList.remove("is-active");
    dots[index] && dots[index].classList.remove("is-active");
    index = (next + slides.length) % slides.length;
    updateBackground();
    slides[index].classList.add("is-active");
    dots[index] && dots[index].classList.add("is-active");
    if (fromClick) restart();
  }

  let timer;
  function restart() {
    clearInterval(timer);
    timer = setInterval(() => show(index + 1, false), 4000);
  }

  // Pause on hover for readability
  carousel.addEventListener("mouseenter", () => clearInterval(timer));
  carousel.addEventListener("mouseleave", restart);

  restart();
}

function setupWebAnalytics() {
  if (location.hostname !== "tastetheworld.club") return;

  const beacon = document.createElement("script");
  beacon.type = "module";
  beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
  beacon.setAttribute("data-cf-beacon", JSON.stringify({ token: "169e3e3a03ed48ac8bbde941b06ae657" }));
  document.body.appendChild(beacon);
}

// ---- Boot ----
function init() {
  injectChrome();
  setupWebAnalytics();
  setupReveal();
  if (document.getElementById("home-next-event")) {
    loadEvents().then(events => {
      renderHomeNextEvent(events);
      setupJourney(events).catch(err => console.error("Journey map failed:", err));
    });
  }
  renderUpcomingEvents();
  renderPastEvents();
  setupHeroCarousel();
  loadRsvpCounts(document); // also pick up any hard-coded badges (e.g. home banner)
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}