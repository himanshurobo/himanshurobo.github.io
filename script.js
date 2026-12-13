document.getElementById("year").textContent = new Date().getFullYear();

const toggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (toggle && navLinks) {
  toggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

const DEFAULT_FEED = {
  pinned: [
    "https://www.instagram.com/reel/DfeVMLBtB1d/",
    "https://www.instagram.com/reel/DfbmH14tlFv/",
    "https://www.instagram.com/reel/De9ZKlyttNZ/",
  ],
  latest: [
    "https://www.instagram.com/reel/Dg1HlvfN9Oe/",
    "https://www.instagram.com/reel/DgmNs7XN-yr/",
    "https://www.instagram.com/reel/DgkL0x_tqII/",
    "https://www.instagram.com/reel/DgfrflytefU/",
    "https://www.instagram.com/reel/DgCKqZetDQc/",
    "https://www.instagram.com/reel/Df7tRDopnHM/",
  ],
};

let currentSlide = 0;

function toInstagramEmbedUrl(reelUrl) {
  const match = (reelUrl || "").match(/instagram\.com\/(?:reel|p)\/([A-Za-z0-9_-]+)/);
  return match ? `https://www.instagram.com/reel/${match[1]}/embed` : null;
}

function buildReelCard(entry, extraClass) {
  const reelUrl = typeof entry === "string" ? entry : entry.reelUrl || entry.url;
  const card = document.createElement("article");
  card.className = `card ${extraClass}`.trim();

  const embedSrc = toInstagramEmbedUrl(reelUrl);
  if (embedSrc) {
    const iframe = document.createElement("iframe");
    iframe.className = "reel-frame";
    iframe.src = embedSrc;
    iframe.loading = "lazy";
    iframe.allowFullscreen = true;
    card.appendChild(iframe);
  }

  const link = document.createElement("a");
  link.href = reelUrl;
  link.target = "_blank";
  link.rel = "noopener";
  link.className = "text-link";
  link.textContent = "Open on Instagram →";
  card.appendChild(link);
  return card;
}

function renderPinned(pinnedItems) {
  const section = document.getElementById("pinned-reels-section");
  const grid = document.getElementById("pinned-reels-grid");
  if (!section || !grid) return;

  if (!Array.isArray(pinnedItems) || pinnedItems.length === 0) {
    section.style.display = "none";
    return;
  }

  section.style.display = "";
  grid.innerHTML = "";
  pinnedItems.forEach((item) => grid.appendChild(buildReelCard(item, "")));
}

function renderCarousel(items) {
  const track = document.getElementById("reels-carousel-track");
  const dotsWrap = document.getElementById("carousel-dots");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  if (!track || !dotsWrap) return;

  track.innerHTML = "";
  dotsWrap.innerHTML = "";

  items.forEach((item, idx) => {
    track.appendChild(buildReelCard(item, "carousel-slide"));

    const dot = document.createElement("button");
    dot.className = "carousel-dot" + (idx === 0 ? " active" : "");
    dot.setAttribute("aria-label", `Go to slide ${idx + 1}`);
    dot.addEventListener("click", () => goToSlide(idx));
    dotsWrap.appendChild(dot);
  });

  function goToSlide(index) {
    const slides = track.querySelectorAll(".carousel-slide");
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    const stepPx = slides[0].getBoundingClientRect().width + 18;
    track.style.transform = `translateX(-${currentSlide * stepPx}px)`;
    dotsWrap.querySelectorAll(".carousel-dot").forEach((d, i) => {
      d.classList.toggle("active", i === currentSlide);
    });
  }

  prevBtn?.addEventListener("click", () => goToSlide(currentSlide - 1));
  nextBtn?.addEventListener("click", () => goToSlide(currentSlide + 1));
  window.addEventListener("resize", () => goToSlide(currentSlide));
}

async function loadReelsFeed() {
  const beholdEl = document.getElementById("behold-feed");
  const beholdId =
    beholdEl?.getAttribute("feed-id") ||
    beholdEl?.getAttribute("data-behold-id") ||
    "";
  const useBehold = Boolean(beholdId && beholdId !== "YOUR_BEHOLD_FEED_ID");

  const fallbackEl = document.getElementById("fallback-carousel");
  const fallbackControls = document.getElementById("fallback-carousel-controls");
  if (useBehold) {
    if (fallbackEl) fallbackEl.style.display = "none";
    if (fallbackControls) fallbackControls.style.display = "none";
  } else if (beholdEl) {
    beholdEl.style.display = "none";
  }

  try {
    const res = await fetch("data/social-feed.json", { cache: "no-store" });
    if (res.ok) {
      const payload = await res.json();
      if (payload && Array.isArray(payload.latest)) {
        renderPinned(payload.pinned || []);
        if (!useBehold) renderCarousel(payload.latest);
        return;
      }
    }
  } catch {
    // Fall back to default feed when opened locally without a server.
  }
  renderPinned(DEFAULT_FEED.pinned);
  if (!useBehold) renderCarousel(DEFAULT_FEED.latest);
}

loadReelsFeed();
