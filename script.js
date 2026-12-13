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

// Instagram @aiwithhimanshurobo latest videos carousel.
// Add specific Reel URLs (e.g. "https://www.instagram.com/reel/SHORTCODE/")
// inside `data/social-feed.json` to render live embedded Instagram players.
const DEFAULT_REELS = [
  {
    platform: "Instagram Reel · @aiwithhimanshurobo",
    title: "Daily AI News & Agentic Workflows",
    description: "Short-form breakdowns of multi-agent AI, LLMs, and real-world architectures.",
    url: "https://www.instagram.com/aiwithhimanshurobo/reels/",
    reelUrl: "",
  },
  {
    platform: "Instagram Reel · @aiwithhimanshurobo",
    title: "GenAI Tools & Production Tips",
    description: "Practical GenAI engineering patterns, RAG pipelines, and cloud tips.",
    url: "https://www.instagram.com/aiwithhimanshurobo/reels/",
    reelUrl: "",
  },
  {
    platform: "YouTube · @aiwithhimanshurobo",
    title: "AI Engineering Deep Dives",
    description: "Full-length architecture walkthroughs and AI leadership insights.",
    url: "https://www.youtube.com/@aiwithhimanshurobo/videos",
    reelUrl: "",
  },
];

let currentSlide = 0;

function toInstagramEmbedUrl(reelUrl) {
  const match = (reelUrl || "").match(/instagram\.com\/(?:reel|p)\/([A-Za-z0-9_-]+)/);
  return match ? `https://www.instagram.com/reel/${match[1]}/embed` : null;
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
    const slide = document.createElement("article");
    slide.className = "card carousel-slide";

    const embedSrc = toInstagramEmbedUrl(item.reelUrl);
    const mediaHtml = embedSrc
      ? `<iframe class="reel-frame" src="${embedSrc}" loading="lazy" allowfullscreen></iframe>`
      : "";

    slide.innerHTML = `
      <span class="card-tag"></span>
      <h3></h3>
      ${mediaHtml}
      <p></p>
      <a target="_blank" rel="noopener" class="text-link">Watch Video →</a>
    `;
    slide.querySelector(".card-tag").textContent = item.platform;
    slide.querySelector("h3").textContent = item.title;
    slide.querySelector("p").textContent = item.description;
    slide.querySelector("a").href = item.reelUrl || item.url;
    track.appendChild(slide);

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

async function loadLatestReels() {
  try {
    const res = await fetch("data/social-feed.json", { cache: "no-store" });
    if (res.ok) {
      const items = await res.json();
      if (Array.isArray(items) && items.length > 0) {
        renderCarousel(items);
        return;
      }
    }
  } catch {
    // Fall back to default @aiwithhimanshurobo cards.
  }
  renderCarousel(DEFAULT_REELS);
}

loadLatestReels();
