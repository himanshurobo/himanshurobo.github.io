document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation toggle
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

// Top scroll progress bar
const progressBar = document.getElementById("scroll-progress");
window.addEventListener("scroll", () => {
  if (!progressBar) return;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
});

// Copy email button with instant feedback
const copyBtn = document.getElementById("copy-email-btn");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("himanshurobo@gmail.com");
      const orig = copyBtn.textContent;
      copyBtn.textContent = "Copied!";
      setTimeout(() => {
        copyBtn.textContent = orig;
      }, 1800);
    } catch {
      window.location.href = "mailto:himanshurobo@gmail.com";
    }
  });
}

// Interactive AI Architecture Case Studies switcher
const ARCH_CASES = {
  "multi-agent": {
    tag: "Case Study 01 · Agentic AI",
    title: "Enterprise Multi-Agent Orchestration",
    nodes: [
      { label: "Client Intent" },
      { label: "Orchestrator Agent", accent: true },
      { label: "Supervisor Agent" },
      { label: "Utility Agents & Tools" },
    ],
    desc: "Dynamic workflow orchestration separating planning, supervision, and specialized tool execution—enabling governed, auditable enterprise automation in production.",
    pills: ["Orchestrator / Supervisor", "Azure / OpenAI", "Enterprise Governance"],
  },
  rag: {
    tag: "Case Study 02 · Patent US-12671663-B2",
    title: "Multimodal RAG & Conversational Commerce",
    nodes: [
      { label: "Video / PDF / PPT" },
      { label: "Azure AI Search", accent: true },
      { label: "Vector + RAG Engine" },
      { label: "OpenAI Assistant" },
    ],
    desc: "End-to-end multimodal ingestion and retrieval pipeline extracting structured insights across diverse media to power conversational commerce.",
    pills: ["Azure AI Search", "Multimodal RAG", "OpenAI", "US-12671663-B2"],
  },
  analytics: {
    tag: "Case Study 03 · Cloud Analytics",
    title: "Customer Intelligence & Churn Platform on AWS",
    nodes: [
      { label: "Customer Events" },
      { label: "Feature & Tiering Engine", accent: true },
      { label: "Churn & Segmentation ML" },
      { label: "Loyalty Campaigns" },
    ],
    desc: "Enterprise customer analytics platform predicting churn, computing dynamic tiering, and driving targeted retention and loyalty campaigns.",
    pills: ["AWS", "Churn Prediction", "Dynamic Tiering", "Segmentation"],
  },
};

document.querySelectorAll(".arch-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const key = tab.getAttribute("data-arch");
    const data = ARCH_CASES[key];
    if (!data) return;

    document.querySelectorAll(".arch-tab").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    document.getElementById("arch-tag").textContent = data.tag;
    document.getElementById("arch-title").textContent = data.title;
    document.getElementById("arch-desc").textContent = data.desc;

    const flowEl = document.getElementById("arch-flow");
    flowEl.innerHTML = "";
    data.nodes.forEach((node, idx) => {
      if (idx > 0) {
        const arrow = document.createElement("span");
        arrow.className = "arch-arrow";
        arrow.textContent = "→";
        flowEl.appendChild(arrow);
      }
      const span = document.createElement("span");
      span.className = "arch-node" + (node.accent ? " accent" : "");
      span.textContent = node.label;
      flowEl.appendChild(span);
    });

    const pillsEl = document.getElementById("arch-pills");
    pillsEl.innerHTML = "";
    data.pills.forEach((pillText) => {
      const pill = document.createElement("span");
      pill.className = "stack-pill";
      pill.textContent = pillText;
      pillsEl.appendChild(pill);
    });
  });
});

// Scroll-reveal animation for sections and cards
const revealTargets = document.querySelectorAll(".section, .metric-card");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  revealTargets.forEach((el) => {
    el.classList.add("reveal");
    revealObserver.observe(el);
  });
}

// Active nav-link highlight on scroll
const sections = document.querySelectorAll("section[id]");
if ("IntersectionObserver" in window && sections.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          document.querySelectorAll(".nav-links a").forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  sections.forEach((sec) => navObserver.observe(sec));
}

// Fallback Reels carousel (used only if Behold Feed ID is unset)
const DEFAULT_FEED = {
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
    return;
  }
  if (beholdEl) beholdEl.style.display = "none";

  try {
    const res = await fetch("data/social-feed.json", { cache: "no-store" });
    if (res.ok) {
      const payload = await res.json();
      if (payload && Array.isArray(payload.latest)) {
        renderCarousel(payload.latest);
        return;
      }
    }
  } catch {
    // Fall back to default feed when opened locally without a server.
  }
  renderCarousel(DEFAULT_FEED.latest);
}

loadReelsFeed();
