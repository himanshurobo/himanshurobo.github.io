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

// Render latest social media posts with clickable hyperlinks.
// You can optionally populate `data/social-feed.json` via GitHub Actions,
// or replace YOUTUBE_CHANNEL_ID below to pull live YouTube RSS items.
const DEFAULT_SOCIAL_POSTS = [
  {
    platform: "YouTube · @aiwithhimanshurobo",
    title: "Latest AI & Agentic Engineering Videos",
    description: "Watch tutorials, LLM architecture breakdowns, and daily AI reels.",
    url: "https://www.youtube.com/@aiwithhimanshurobo/videos",
  },
  {
    platform: "YouTube · @himanshurobo",
    title: "Tech, Projects & Robotics Showcase",
    description: "Explore computer vision, robotics, and engineering demos.",
    url: "https://www.youtube.com/@himanshurobo/videos",
  },
  {
    platform: "Instagram · @aiwithhimanshurobo",
    title: "Latest AI Reels & Quick Insights",
    description: "Follow short-form AI news, tools, and GenAI updates on Instagram.",
    url: "https://www.instagram.com/aiwithhimanshurobo/",
  },
];

function renderSocialPosts(posts) {
  const container = document.getElementById("latest-posts");
  if (!container) return;
  container.innerHTML = "";

  posts.slice(0, 3).forEach((post) => {
    const card = document.createElement("article");
    card.className = "card project-card";
    card.innerHTML = `
      <span class="card-tag"></span>
      <h3></h3>
      <p></p>
      <a target="_blank" rel="noopener" class="text-link">View Latest Post →</a>
    `;
    card.querySelector(".card-tag").textContent = post.platform;
    card.querySelector("h3").textContent = post.title;
    card.querySelector("p").textContent = post.description;
    card.querySelector("a").href = post.url;
    container.appendChild(card);
  });
}

async function loadLatestSocialPosts() {
  try {
    const res = await fetch("data/social-feed.json", { cache: "no-store" });
    if (res.ok) {
      const items = await res.json();
      if (Array.isArray(items) && items.length > 0) {
        renderSocialPosts(items);
        return;
      }
    }
  } catch {
    // Fall back to default channel links below.
  }
  renderSocialPosts(DEFAULT_SOCIAL_POSTS);
}

loadLatestSocialPosts();
