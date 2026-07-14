const WHATSAPP_NUMBER = "916305050779";

const introProject = {
  title: "INTRO",
  category: "Hero Preview",
  description: "The Rawly Creatives opening sequence and main cinematic showreel.",
  video: "assets/videos/intro.mp4",
  client: "Rawly Creatives",
};

const shortFormFolders = [
  ["Corporate", "https://drive.google.com/drive/folders/1ry6FW-VRVQjdo86mIP4Reb5JTXg_7ShF?usp=drive_link"],
  ["Real Estate", "https://drive.google.com/drive/folders/1vq1xvkTlpWwJAb22yzfBB6I45Jq7Fg-m?usp=drive_link"],
  ["MUN", "https://drive.google.com/drive/folders/1JUfwlq1Ag0T2y8QeEHxSHbYzr44W89Cb?usp=drive_link"],
  ["Pooja", "https://drive.google.com/drive/folders/13Ps_JzxCulb1qij1xPphDhHCP2knpXCn?usp=drive_link"],
  ["Political", "https://drive.google.com/drive/folders/15mzRyf3e8ptiCkMQeqvgN0rD_E722SgL?usp=drive_link"],
  ["Music", "https://drive.google.com/drive/folders/1FdvgtWC9bhzfzSDIvBZUA-u_SMAtp7yc?usp=drive_link"],
  ["Doctor", "https://drive.google.com/drive/folders/1bcvP8d2kSOCsbZ6HzJxEZe17Bq5nb7FO?usp=drive_link"],
  ["Botique", "https://drive.google.com/drive/folders/1DTnCEwpzLiB5qrGkWM6oJKwPAbxkayc5?usp=drive_link"],
];

const longFormFolders = [
  ["SAAS Style edits", "https://drive.google.com/drive/folders/1Tffv_gjYS-5DrdHjgzz2gY7gMSqUtiCV?usp=drive_link"],
  ["Company production", "https://drive.google.com/drive/folders/1aU617WxqZdCSmpUvVv95tEYggUmJQpsD?usp=drive_link"],
  ["Podcast", "https://drive.google.com/drive/folders/1AtS10WlVMf73yA6t2-2fuNuwvvDQ69Fj?usp=drive_link"],
  ["Music", "https://drive.google.com/drive/folders/1SYmyh93l-VgKxauNkvDKOwrIQd2zZasW?usp=drive_link"],
  ["Dance", "https://drive.google.com/drive/folders/1OF0pwL-15pn840yD_HOLZ0aIOLZmiZGp?usp=drive_link"],
  ["Birthday shoots", "https://drive.google.com/drive/folders/1A31BUKoJ1h6Qw0u6bA8acZSNpcVEnQUz?usp=drive_link"],
];

const reelProjects = [
  {
    title: "Doctor",
    category: "Reels",
    description: "A clean, high-trust short-form edit shaped for medical and service brands.",
    video: "assets/videos/doctor.mp4",
    client: "Service Brand",
  },
  {
    title: "For Website",
    category: "Reels",
    description: "A premium vertical cut built to introduce work quickly and hold attention.",
    video: "assets/videos/for-website.mp4",
    client: "Rawly Creatives",
  },
  {
    title: "SHORT 3 Fin",
    category: "Reels",
    description: "A sharp creator-style reel with pacing built for social retention.",
    video: "assets/videos/short-3-fin.mp4",
    client: "KS5",
  },
  {
    title: "Theme Reveal",
    category: "Reels",
    description: "A cinematic event reveal edit designed for hype, mood, and announcement value.",
    video: "assets/videos/theme-reveal.mp4",
    client: "Skyhigh",
  },
];

const longFormProjects = [
  {
    title: "Date Reveal",
    category: "Long Form Content",
    description: "An event-led reveal piece with room for cinematic build-up and story pacing.",
    video: "assets/videos/date-reveal.mp4",
    client: "Skyhigh",
  },
  {
    title: "Long Form Slot 02",
    category: "Coming Soon",
    description: "Reserved for the next podcast, brand film, event recap, or YouTube edit.",
    placeholder: true,
  },
  {
    title: "Long Form Slot 03",
    category: "Coming Soon",
    description: "Add your next long-form video file here when it is ready.",
    placeholder: true,
  },
];

const vaultGroups = [
  {
    heading: "Reels Archive",
    description: "Short-form edits, creator reels, brand promos, vertical content, and category-based reel folders.",
    folders: shortFormFolders.map(([title, url]) => ({
      title,
      url,
      description: `${title} reels and short-form edits from the Rawly archive.`,
    })),
  },
  {
    heading: "Long Form Archive",
    description: "Long-form edits, podcasts, music videos, dance edits, production work, and deeper story formats.",
    folders: longFormFolders.map(([title, url]) => ({
      title,
      url,
      description: `${title} long-form projects and extended edits from the Rawly archive.`,
    })),
  },
];

const services = [
  ["Video Editing", "Cinematic edits, pacing, sound, color, graphics, and delivery-ready exports."],
  ["Reels & Short-form Content", "High-retention vertical edits for Instagram, YouTube Shorts, and brand growth."],
  ["Long-form Video Editing", "Story-led edits for YouTube, events, launches, podcasts, and brand films."],
  ["Podcast Editing", "Clean episode edits, promo cuts, audio cleanup, reels, and episode-ready exports."],
  ["Motion Graphics", "Animated text, logo motion, explainers, visual transitions, and premium movement."],
  ["Thumbnails", "Clickable visual hooks for YouTube, podcasts, reels, campaigns, and launches."],
  ["Posters & Social Media Creatives", "Premium posters, carousels, event creatives, and social visuals."],
  ["Content Strategy", "Creative direction, posting plans, content pillars, hooks, and campaign thinking."],
  ["Social Media Management", "Content planning, publishing support, brand consistency, and growth systems."],
  ["Event Content", "Hype reels, recap videos, date reveals, theme reveals, and launch assets."],
  ["Brand Launch Content", "Launch films, teasers, reels, posters, graphics, and content packages."],
  ["Creator Content Packages", "Repeatable edits and visuals for creators who need consistent output."],
];

const processSteps = [
  ["Brief", "We understand the goal, audience, content type, and timeline."],
  ["Research", "References, platform behavior, tone, and visual direction are shaped."],
  ["Raw Content", "Footage, brand assets, scripts, and reference links are collected."],
  ["Edit", "The core cut, pacing, graphics, sound, and polish come together."],
  ["Review", "Feedback is handled cleanly so the edit moves forward fast."],
  ["Final Export", "The final files are prepared for the right platforms and formats."],
  ["Delivery", "You get ready-to-post assets with clear next steps for publishing."],
];

const faqs = [
  ["What services does Rawly Creatives offer?", "Video editing, reels, long-form edits, podcasts, motion graphics, thumbnails, posters, content strategy, social media management, event content, and brand content packages."],
  ["Do you only edit videos or also shoot content?", "We can handle editing-only projects and shoot-based projects depending on the brief, location, and timeline."],
  ["Can I book only editing?", "Yes. You can send footage, references, brand assets, and goals, and we can take it from raw files to final exports."],
  ["Do you handle social media management?", "Yes. We can help with content planning, posting support, campaign visuals, and consistent brand output."],
  ["How do I share my footage?", "Most clients share footage through Google Drive. You can include the Drive link in the enquiry form or send it through WhatsApp."],
  ["How long does delivery take?", "Delivery depends on content type, complexity, revisions, and urgency. Reels are usually faster than long-form edits or full campaign packages."],
  ["Can I view more work before booking?", "Yes. Featured work is shown on the website, and Rawly Vault opens categorized Google Drive folders with more projects."],
  ["Where does the Rawly Vault open?", "The active Rawly Vault cards open external Google Drive folders in a new browser tab."],
];

function createPortfolioCard(project) {
  if (project.placeholder) {
    const placeholder = document.createElement("article");
    placeholder.className = `portfolio-placeholder${project.category === "Coming Soon" ? " longform-card" : ""}`;
    placeholder.innerHTML = `
      <span class="mini-label">${project.category}</span>
      <h3>${project.title}</h3>
    `;
    return placeholder;
  }

  const card = document.createElement("article");
  const isLongForm = project.category === "Long Form Content";
  card.className = `portfolio-card${isLongForm ? " longform-card" : ""}`;
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Open ${project.title} video`);
  card.innerHTML = `
    <video muted loop playsinline preload="none" data-src="${project.video}"></video>
    <div class="card-info">
      <span>${project.category} / ${project.client}</span>
      <h3>${project.title}</h3>
    </div>
  `;

  const open = () => openModal(project);
  card.addEventListener("click", open);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  });
  return card;
}

function renderPortfolio() {
  const reelsGrid = document.querySelector("#reelsGrid");
  const longFormGrid = document.querySelector("#longFormGrid");
  reelProjects.forEach((project) => reelsGrid.appendChild(createPortfolioCard(project)));
  longFormProjects.forEach((project) => longFormGrid.appendChild(createPortfolioCard(project)));
}

function renderVault() {
  const vaultGrid = document.querySelector("#vaultGrid");
  vaultGroups.forEach((group) => {
    const section = document.createElement("section");
    section.className = "vault-group";
    section.innerHTML = `
      <div class="vault-group-heading">
        <h3>${group.heading}</h3>
        <p>${group.description}</p>
      </div>
      <div class="vault-folder-grid">
        ${group.folders.map((folder) => `
          <article class="vault-card">
            <div class="vault-icon" aria-hidden="true"><span></span></div>
            <span>Opens in Google Drive</span>
            <h3>${folder.title}</h3>
            <p>${folder.description}</p>
            <a class="button secondary vault-open" href="${folder.url}" target="_blank" rel="noopener noreferrer">Open Folder</a>
          </article>
        `).join("")}
      </div>
    `;
    vaultGrid.appendChild(section);
  });
}

function renderServices() {
  const servicesGrid = document.querySelector("#servicesGrid");
  services.forEach(([title, description]) => {
    const card = document.createElement("article");
    card.className = "service-card";
    card.innerHTML = `<h3>${title}</h3><p>${description}</p>`;
    servicesGrid.appendChild(card);
  });
}

function renderProcess() {
  const processTrack = document.querySelector("#processTrack");
  processSteps.forEach(([title, description], index) => {
    const step = document.createElement("article");
    step.className = "process-step";
    step.innerHTML = `
      <div class="process-node">${String(index + 1).padStart(2, "0")}</div>
      <h3>${title}</h3>
      <p>${description}</p>
    `;
    processTrack.appendChild(step);
  });
}

function renderFaqs() {
  const faqList = document.querySelector("#faqList");
  faqs.forEach(([question, answer], index) => {
    const item = document.createElement("article");
    item.className = `faq-item${index === 0 ? " open" : ""}`;
    item.innerHTML = `
      <button class="faq-question" type="button" aria-expanded="${index === 0 ? "true" : "false"}">
        <strong>${question}</strong>
        <span>${index === 0 ? "-" : "+"}</span>
      </button>
      <div class="faq-answer"><p>${answer}</p></div>
    `;
    item.querySelector("button").addEventListener("click", () => {
      const isOpen = item.classList.toggle("open");
      item.querySelector("button").setAttribute("aria-expanded", String(isOpen));
      item.querySelector("span").textContent = isOpen ? "-" : "+";
    });
    faqList.appendChild(item);
  });
}

function observePreviewVideos() {
  const videos = document.querySelectorAll(".portfolio-card video[data-src]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          if (!video.src) {
            video.src = video.dataset.src;
          }
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    { rootMargin: "160px 0px", threshold: 0.18 },
  );

  videos.forEach((video) => observer.observe(video));
}

const modal = document.querySelector("#videoModal");
const modalVideo = document.querySelector("#modalVideo");
const modalTitle = document.querySelector("#modalTitle");
const modalCategory = document.querySelector("#modalCategory");

function openModal(project) {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  modalVideo.src = project.video;
  modalTitle.textContent = project.title;
  modalCategory.textContent = `${project.category} / ${project.client}`;
  modalVideo.play().catch(() => {});
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  modalVideo.pause();
  modalVideo.removeAttribute("src");
  modalVideo.load();
  document.body.style.overflow = "";
}

function setupModal() {
  document.querySelector(".hero-monitor-trigger").addEventListener("click", () => openModal(introProject));
  document.querySelector(".modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
  });
}

function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  const links = document.querySelectorAll(".nav-links a");

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  const sections = document.querySelectorAll("[data-section]");
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;
      const id = visible.target.id || "top";
      links.forEach((link) => {
        const href = link.getAttribute("href").replace("#", "");
        link.classList.toggle("active", href === id || (href === "top" && id === "top"));
      });
    },
    { threshold: [0.18, 0.32, 0.48] },
  );

  sections.forEach((section) => observer.observe(section));
}

function buildWhatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function setupBooking() {
  const directMessage =
    "Hi Rawly Creatives, I want to discuss a project. Please help me with the next steps.";
  document.querySelector("#whatsappDirect").href = buildWhatsappUrl(directMessage);
  document.querySelector("#whatsappFinal").href = buildWhatsappUrl(directMessage);

  document.querySelector("#bookingForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [
      "Hi Rawly Creatives, I want to book a project.",
      "",
      `Client Name: ${form.get("name") || "-"}`,
      `Brand / Business: ${form.get("brand") || "-"}`,
      `Service Required: ${form.get("service") || "-"}`,
      `Project Type: ${form.get("type") || "-"}`,
      `Budget Range: ${form.get("budget") || "-"}`,
      `Timeline / Deadline: ${form.get("deadline") || "-"}`,
      `Reference Links: ${form.get("references") || "-"}`,
      `Contact Number: ${form.get("phone") || "-"}`,
      `Project Details: ${form.get("message") || "-"}`,
    ].join("\n");

    window.open(buildWhatsappUrl(message), "_blank", "noopener,noreferrer");
  });
}

renderPortfolio();
renderVault();
renderServices();
renderProcess();
renderFaqs();
observePreviewVideos();
setupModal();
setupNavigation();
setupBooking();
