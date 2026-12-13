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
    {
      platform: "Pinned Reel · 7.1K+ views",
      title: "Crack Production-Level AI Engineer Interviews",
      description: "Key topics and production patterns to prepare for senior AI Engineer interviews.",
      url: "https://www.instagram.com/reel/DfeVMLBtB1d/",
      reelUrl: "https://www.instagram.com/reel/DfeVMLBtB1d/",
    },
    {
      platform: "Pinned Reel · 3.7K+ views",
      title: "Amazon AI Engineer: Production AI Deep Dive",
      description: "Beyond coding: what production-level AI knowledge top tech interviews test.",
      url: "https://www.instagram.com/reel/DfbmH14tlFv/",
      reelUrl: "https://www.instagram.com/reel/DfbmH14tlFv/",
    },
    {
      platform: "Pinned Reel · 2.8K+ views",
      title: "Improve RAG Retrieval Accuracy to 90%+",
      description: "Practical AI Engineer interview prep on boosting RAG retrieval quality.",
      url: "https://www.instagram.com/reel/De9ZKlyttNZ/",
      reelUrl: "https://www.instagram.com/reel/De9ZKlyttNZ/",
    },
  ],
  latest: [
    {
      platform: "Latest Reel · Dec 11, 2026",
      title: "Corporate Life: Reality Behind 9-to-5",
      description: "Reflections on corporate work life and AI.",
      url: "https://www.instagram.com/reel/Dg1HlvfN9Oe/",
      reelUrl: "https://www.instagram.com/reel/Dg1HlvfN9Oe/",
    },
    {
      platform: "Latest Reel · Dec 4, 2026",
      title: "Shift in Interview Preparation",
      description: "Why fundamentals, project depth, and technical clarity matter more than ever.",
      url: "https://www.instagram.com/reel/DgmNs7XN-yr/",
      reelUrl: "https://www.instagram.com/reel/DgmNs7XN-yr/",
    },
    {
      platform: "Latest Reel · Dec 4, 2026",
      title: "System Design: Must-Watch Video",
      description: "Why System Design is a career game-changer for Software & AI Engineers.",
      url: "https://www.instagram.com/reel/DgkL0x_tqII/",
      reelUrl: "https://www.instagram.com/reel/DgkL0x_tqII/",
    },
    {
      platform: "Latest Reel · Dec 3, 2026",
      title: "Campus Placement 2026: Interview Tips",
      description: "Common interview mistakes to avoid when preparing for tech placements.",
      url: "https://www.instagram.com/reel/DgfrflytefU/",
      reelUrl: "https://www.instagram.com/reel/DgfrflytefU/",
    },
    {
      platform: "Latest Reel · Nov 21, 2026",
      title: "Free AI Engineering Learning Roadmap",
      description: "A structured roadmap to become an AI Engineer without getting lost.",
      url: "https://www.instagram.com/reel/DgCKqZetDQc/",
      reelUrl: "https://www.instagram.com/reel/DgCKqZetDQc/",
    },
    {
      platform: "Latest Reel · Nov 19, 2026",
      title: "AI Skills & Career Readiness",
      description: "Why keeping AI skills up to date matters as enterprises invest in AI.",
      url: "https://www.instagram.com/reel/Df7tRDopnHM/",
      reelUrl: "https://www.instagram.com/reel/Df7tRDopnHM/",
    },
  ],
};

let currentSlide = 0;

function toInstagramEmbedUrl(reelUrl) {
  const match = (reelUrl || "").match(/instagram\.com\/(?:reel|p)\/([A-Za-z0-9_-]+)/);
  return match ? `https://www.instagram.com/reel/${match[1]}/embed` : null;
}

function buildReelCard(item, extraClass) {
  const card = document.createElement("article");
  card.className = `card ${extraClass}`.trim();

  const embedSrc = toInstagramEmbedUrl(item.reelUrl);
  const mediaHtml = embedSrc
    ? `<iframe class="reel-frame" src="${embedSrc}" loading="lazy" allowfullscreen></iframe>`
    : "";

  card.innerHTML = `
    <span class="card-tag"></span>
    <h3></h3>
    ${mediaHtml}
    <p></p>
    <a target="_blank" rel="noopener" class="text-link">Watch Video →</a>
  `;
  card.querySelector(".card-tag").textContent = item.platform;
  card.querySelector("h3").textContent = item.title;
  card.querySelector("p").textContent = item.description;
  card.querySelector("a").href = item.reelUrl || item.url;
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
  try {
    const res = await fetch("data/social-feed.json", { cache: "no-store" });
    if (res.ok) {
      const payload = await res.json();
      if (Array.isArray(payload)) {
        renderPinned([]);
        renderCarousel(payload);
        return;
      }
      if (payload && Array.isArray(payload.latest)) {
        renderPinned(payload.pinned || []);
        renderCarousel(payload.latest);
        return;
      }
    }
  } catch {
    // Fall back to default feed when opened locally without a server.
  }
  renderPinned(DEFAULT_FEED.pinned);
  renderCarousel(DEFAULT_FEED.latest);
}

loadReelsFeed();
