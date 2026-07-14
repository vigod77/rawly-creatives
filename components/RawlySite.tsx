"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import {
  WHATSAPP_NUMBER,
  faqs,
  founders,
  introProject,
  longFormFolders,
  longFormProjects,
  network,
  pricingPlans,
  processSteps,
  reelProjects,
  shortFormFolders,
  type PortfolioProject,
  type VaultFolder,
} from "@/data/site";

type ModalProject = PortfolioProject & { video: string };

function buildWhatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header" id="top">
      <a className="brand" href="#project-open" aria-label="Rawly Creatives home">
        <img src="/assets/images/rawly-logo.png" alt="Rawly Creatives logo" />
        <span>Rawly Creatives</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label="Open navigation"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
      </button>
      <nav className={`nav-links${open ? " open" : ""}`} aria-label="Main navigation">
        {[
          ["Home", "#project-open"],
          ["Work", "#work"],
          ["Investment", "#investment"],
          ["Process", "#process"],
          ["Inside Rawly", "#inside"],
        ].map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="nav-cta" href="#booking" onClick={() => setOpen(false)}>
          Book Now
        </a>
      </nav>
    </header>
  );
}

function Hero({ onOpen }: { onOpen: (project: ModalProject) => void }) {
  return (
    <section className="hero section-shell" id="project-open" data-section="Home">
      <div className="hero-copy">
        <p className="section-kicker">Sequence 01 / Rawly Project File</p>
        <h1>RAW IDEAS. REAL IMPACT.</h1>
      </div>

      <button
        className="monitor-rig hero-monitor-trigger"
        type="button"
        aria-label="Play INTRO.mp4 fullscreen"
        onClick={() => onOpen(introProject as ModalProject)}
      >
        <div className="preview-monitor">
          <div className="monitor-top">
            <span>Preview Monitor</span>
            <span>INTRO.mp4</span>
          </div>
          <video
            className="hero-video"
            src="/assets/videos/intro.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          <div className="monitor-controls" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </div>
        <span className="monitor-neck" aria-hidden="true" />
        <span className="monitor-base" aria-hidden="true" />
      </button>

      <div className="hero-console" aria-label="Rawly studio capabilities">
        <span>Raw Footage</span>
        <span>Studio Edit</span>
        <span>Final Export</span>
      </div>

      <div className="hero-actions">
        <a className="button primary" href="#work">
          View Work
        </a>
        <a className="button secondary" href="#booking">
          Start a Project
        </a>
      </div>
    </section>
  );
}

function PortfolioCard({
  project,
  longForm,
  onOpen,
}: {
  project: PortfolioProject;
  longForm?: boolean;
  onOpen: (project: ModalProject) => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !project.video) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.src) video.src = project.video ?? "";
          video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { rootMargin: "160px 0px", threshold: 0.18 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [project.video]);

  if (project.placeholder) {
    return (
      <article className={`portfolio-placeholder${longForm ? " longform-card" : ""}`}>
        <span className="mini-label">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </article>
    );
  }

  return (
    <article
      className={`portfolio-card${longForm ? " longform-card" : ""}`}
      role="button"
      tabIndex={0}
      aria-label={`Open ${project.title} video`}
      onClick={() => project.video && onOpen(project as ModalProject)}
      onKeyDown={(event) => {
        if ((event.key === "Enter" || event.key === " ") && project.video) {
          event.preventDefault();
          onOpen(project as ModalProject);
        }
      }}
    >
      <video ref={videoRef} muted loop playsInline preload="none" />
      <div className="card-info">
        <span>
          {project.category} / {project.client}
        </span>
        <h3>{project.title}</h3>
      </div>
    </article>
  );
}

function Portfolio({ onOpen }: { onOpen: (project: ModalProject) => void }) {
  return (
    <section className="section-shell portfolio" id="work" data-section="Work">
      <div className="section-heading">
        <p className="section-kicker">Final Cuts</p>
        <h2>Selected work, loaded like a premium media bin.</h2>
      </div>

      <div className="portfolio-block">
        <div className="block-heading">
          <div>
            <p className="track-label-text">Track 01</p>
            <h3>Reels</h3>
          </div>
          <a className="text-link" href="#vault">
            Open Reels Archive
          </a>
        </div>
        <div className="portfolio-grid">
          {reelProjects.map((project) => (
            <PortfolioCard key={project.title} project={project} onOpen={onOpen} />
          ))}
        </div>
      </div>

      <div className="portfolio-block longform-block">
        <div className="block-heading">
          <div>
            <p className="track-label-text">Track 02</p>
            <h3>Long Form Content</h3>
          </div>
          <a className="text-link" href="#vault">
            Open Long Form Vault
          </a>
        </div>
        <div className="portfolio-grid longform-grid">
          {longFormProjects.map((project) => (
            <PortfolioCard key={project.title} project={project} longForm onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  );
}

function VaultCard({ folder }: { folder: VaultFolder }) {
  return (
    <article className="vault-card">
      <div className="vault-icon" aria-hidden="true">
        <span />
      </div>
      <span>Opens in Google Drive</span>
      <h3>{folder.title}</h3>
      <p>{folder.description}</p>
      <a className="button secondary vault-open" href={folder.url} target="_blank" rel="noopener noreferrer">
        Open Folder
      </a>
    </article>
  );
}

function VaultGroup({
  heading,
  folders,
}: {
  heading: string;
  folders: VaultFolder[];
}) {
  return (
    <section className="vault-group">
      <div className="vault-group-heading">
        <h3>{heading}</h3>
      </div>
      <div className="vault-folder-grid">
        {folders.map((folder) => (
          <VaultCard key={folder.title} folder={folder} />
        ))}
      </div>
    </section>
  );
}

function Vault() {
  return (
    <section className="section-shell vault" id="vault" data-section="Vault">
      <div className="section-heading">
        <p className="section-kicker">Rawly Vault</p>
        <h2>Explore more projects.</h2>
      </div>
      <div className="vault-grid">
        <VaultGroup
          heading="Reels Archive"
          folders={shortFormFolders}
        />
        <VaultGroup
          heading="Long Form Archive"
          folders={longFormFolders}
        />
      </div>
    </section>
  );
}

function Pricing() {
  const quoteMessage = "Hi Rawly Creatives, I want to enquire about pricing for a project.";

  return (
    <section className="section-shell pricing" id="investment" data-section="Investment">
      <div className="section-heading pricing-heading">
        <p className="section-kicker">Studio Rate Board</p>
        <h2>Investment Starts Here</h2>
      </div>

      <div className="pricing-studio">
        <div className="pricing-studio-bar" aria-hidden="true">
          <span className="pricing-studio-title"><i /> Rawly Project Estimates</span>
          <span>Basic Scope / Custom Direction</span>
        </div>

        <div className="pricing-offer-grid">
          {pricingPlans.map((plan, index) => {
            const message = `Hi Rawly Creatives, I want to enquire about ${plan.title}.`;

            return (
              <article className={`pricing-offer${index === 2 ? " pricing-offer-shoot" : ""}`} key={plan.title}>
                <div className="pricing-offer-top">
                  <span>{index === 2 ? "Production" : "Edit"} {String(index + 1).padStart(2, "0")}</span>
                  <span>Starting Package</span>
                </div>

                <div className="pricing-track-visual" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>

                <div className="pricing-offer-body">
                  <div className="pricing-offer-copy">
                    <h3>{plan.title}</h3>
                    <p>{plan.description}</p>
                  </div>

                  <div className="pricing-offer-rate">
                    <span>Starting from</span>
                    <strong>{plan.price}</strong>
                    <small>{plan.unit}</small>
                  </div>

                  <ul className="pricing-offer-details">
                    {plan.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>

                <div className="pricing-offer-footer">
                  <p>{plan.note}</p>
                  <a className="button secondary" href={buildWhatsappUrl(message)} target="_blank" rel="noopener noreferrer">
                    {plan.cta}
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="pricing-studio-quote">
          <p>
            Prices are starting points for basic videos. Final quotes depend on complexity, requirements, shoot needs,
            location, and delivery expectations.
          </p>
          <div className="pricing-studio-actions">
            <a className="button primary" href={buildWhatsappUrl(quoteMessage)} target="_blank" rel="noopener noreferrer">
              Get the Right Quote
            </a>
            <a className="button secondary" href="#booking">
              Send Project Brief
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="section-shell process" id="process" data-section="Process">
      <div className="section-heading">
        <p className="section-kicker">From Brief to Final Export</p>
        <h2>A clean creative workflow from raw input to ready-to-post content.</h2>
      </div>
      <div className="process-track">
        {processSteps.map(([title, description], index) => (
          <article className="process-step" key={title}>
            <div className="process-node">{String(index + 1).padStart(2, "0")}</div>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function InsideRawly() {
  const cards = [
    ["Raw Clips", "BTS and Shoot Days", "Proof of the real production process behind campaigns, launches, and event content."],
    ["Edit Notes", "Timeline Breakdowns", "Creative decisions, pacing, sound choices, graphics, and refinement before export."],
    ["Before / After", "Raw to Final", "Transforming footage, ideas, and references into polished content systems."],
  ];

  return (
    <section className="section-shell inside" id="inside" data-section="Inside Rawly">
      <div className="section-heading">
        <p className="section-kicker">Inside the Timeline</p>
        <h2>See what happens before the final cut.</h2>
      </div>
      <div className="inside-grid">
        {cards.map(([label, title, description]) => (
          <article className="glass-card" key={title}>
            <span className="mini-label">{label}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Network() {
  return (
    <section className="section-shell network" data-section="Network">
      <div className="section-heading">
        <p className="section-kicker">Rawly Network</p>
        <h2>Follow the brands and proof behind the work.</h2>
      </div>
      <div className="network-grid">
        {network.map((item) => (
          <a className="network-card" href={item.href} key={item.title} target="_blank" rel="noopener noreferrer">
            <span>{item.handle}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

function Founders() {
  return (
    <section className="section-shell founders" id="founders" data-section="Founders">
      <div className="section-heading">
        <p className="section-kicker">Know Your Founders</p>
        <h2>Meet the people shaping the Rawly project file.</h2>
      </div>
      <div className="founder-grid">
        {founders.map((founder) => (
          <article className="founder-card" key={founder.name}>
            <img src={founder.image} alt={founder.name} loading="lazy" />
            <div>
              <span>{founder.role}</span>
              <h3>{founder.name}</h3>
              <p>{founder.bio}</p>
              <a className="founder-instagram" href={founder.instagram} target="_blank" rel="noopener noreferrer">
                View Instagram
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Booking() {
  const directMessage = "Hi Rawly Creatives, I want to discuss a project. Please help me with the next steps.";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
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
  }

  return (
    <section className="section-shell booking" id="booking" data-section="Booking">
      <div className="booking-copy">
        <p className="section-kicker">Export Your Project</p>
        <h2>Tell us what you are building. We will shape it into premium content.</h2>
        <a className="button whatsapp" href={buildWhatsappUrl(directMessage)} target="_blank" rel="noopener noreferrer">
          Message us on WhatsApp
        </a>
      </div>
      <form className="booking-form" onSubmit={handleSubmit}>
        <label>
          Client Name
          <input name="name" type="text" required placeholder="Your name" />
        </label>
        <label>
          Brand / Business Name
          <input name="brand" type="text" placeholder="Brand or business" />
        </label>
        <label>
          Service Required
          <select name="service" required defaultValue="">
            <option value="">Select service</option>
            <option>Reels and Short-form Content</option>
            <option>Long-form Video Editing</option>
            <option>Shoot + Edit</option>
            <option>Podcast Editing</option>
            <option>Motion Graphics</option>
            <option>Social Media Management</option>
            <option>Event Content</option>
            <option>Brand Content Package</option>
          </select>
        </label>
        <label>
          Project Type
          <input name="type" type="text" placeholder="Launch, event, creator edit, campaign..." />
        </label>
        <label>
          Budget Range
          <select name="budget" defaultValue="">
            <option value="">Select range</option>
            <option>Below Rs. 10,000</option>
            <option>Rs. 10,000 - Rs. 25,000</option>
            <option>Rs. 25,000 - Rs. 50,000</option>
            <option>Rs. 50,000+</option>
          </select>
        </label>
        <label>
          Timeline / Deadline
          <input name="deadline" type="text" placeholder="When do you need it?" />
        </label>
        <label className="full">
          Reference Links
          <input name="references" type="url" placeholder="Drive, Instagram, YouTube, moodboard..." />
        </label>
        <label>
          Contact Number
          <input name="phone" type="tel" required placeholder="+91..." />
        </label>
        <label className="full">
          Message / Project Details
          <textarea
            name="message"
            rows={5}
            placeholder="Share the raw idea, footage status, goals, and deliverables."
          />
        </label>
        <button className="button primary full" type="submit">
          Export Request
        </button>
      </form>
    </section>
  );
}

function Faq() {
  const [openItems, setOpenItems] = useState<Set<string>>(() => new Set([faqs[0][0]]));

  return (
    <section className="section-shell faq" data-section="FAQ">
      <div className="section-heading">
        <p className="section-kicker">FAQ</p>
        <h2>Quick answers before you book.</h2>
      </div>
      <div className="faq-list">
        {faqs.map(([question, answer]) => {
          const open = openItems.has(question);
          return (
            <article className={`faq-item${open ? " open" : ""}`} key={question}>
              <button
                className="faq-question"
                type="button"
                aria-expanded={open}
                onClick={() => {
                  setOpenItems((current) => {
                    const next = new Set(current);
                    if (next.has(question)) next.delete(question);
                    else next.add(question);
                    return next;
                  });
                }}
              >
                <strong>{question}</strong>
                <span>{open ? "-" : "+"}</span>
              </button>
              <div className="faq-answer">
                <p>{answer}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function FinalCta() {
  const directMessage = "Hi Rawly Creatives, I want to discuss a project. Please help me with the next steps.";

  return (
    <section className="final-cta section-shell">
      <p className="section-kicker">Final Export</p>
      <h2>Have raw footage, an idea, or a brand that needs content?</h2>
      <div className="hero-actions">
        <a className="button primary" href="#booking">
          Book a Project
        </a>
        <a className="button secondary" href="#work">
          View Portfolio
        </a>
        <a className="button whatsapp" href={buildWhatsappUrl(directMessage)} target="_blank" rel="noopener noreferrer">
          WhatsApp Us
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer" id="final-delivery" data-section="Final Delivery">
      <div>
        <img src="/assets/images/rawly-logo.png" alt="Rawly Creatives logo" />
        <p>Rawly Creatives builds premium edits, visuals, campaigns, and content systems.</p>
      </div>
      <nav aria-label="Footer navigation">
        <a href="#work">Work</a>
        <a href="#investment">Investment</a>
        <a href="#process">Process</a>
        <a href="#booking">Book Now</a>
      </nav>
      <p className="copyright">© 2026 Rawly Creatives. All rights reserved.</p>
    </footer>
  );
}

function VideoModal({
  project,
  onClose,
}: {
  project: ModalProject | null;
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!project) return undefined;

    document.body.style.overflow = "hidden";
    videoRef.current?.play().catch(() => undefined);

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="video-modal open" role="dialog" aria-label="Project video player" onClick={onClose}>
      <button className="modal-close" type="button" aria-label="Close video" onClick={onClose}>
        Close
      </button>
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <video ref={videoRef} src={project.video} controls playsInline />
        <div className="modal-info">
          <span>
            {project.category} / {project.client}
          </span>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <a className="button primary" href="#booking" onClick={onClose}>
            Book Similar Project
          </a>
        </div>
      </div>
    </div>
  );
}

export default function RawlySite() {
  const [modalProject, setModalProject] = useState<ModalProject | null>(null);
  const closeModal = useMemo(() => () => setModalProject(null), []);

  return (
    <>
      <Header />
      <main>
        <Hero onOpen={setModalProject} />
        <Portfolio onOpen={setModalProject} />
        <Vault />
        <Founders />
        <Network />
        <Pricing />
        <Process />
        <InsideRawly />
        <Booking />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <VideoModal project={modalProject} onClose={closeModal} />
    </>
  );
}
