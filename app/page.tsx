"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const EMAIL = "shubhranshusudeeptapanda@gmail.com";
const RESUME = "/Shubhranshu_Sudeepta_Panda_Resume.pdf";
const GITHUB = "https://github.com/shubhranshu-p";

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    arrow: <path d="M7 17 17 7M7 7h10v10" />,
    right: <path d="M4 12h16m-6-6 6 6-6 6" />,
    down: <path d="M12 4v16m-6-6 6 6 6-6" />,
    download: <path d="M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4" />,
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    github: (
      <path
        d="M9 19c-4.3 1.3-4.3-2.1-6-2.6m12 5v-3.9a3.4 3.4 0 0 0-1-2.6c3.4-.4 7-1.7 7-7.5a5.9 5.9 0 0 0-1.7-4.1 5.4 5.4 0 0 0-.1-4.1S17.9-.2 15 1.8a14.3 14.3 0 0 0-6 0C6.1-.2 4.8.2 4.8.2a5.4 5.4 0 0 0-.1 4.1A5.9 5.9 0 0 0 3 8.4c0 5.8 3.6 7.1 7 7.5a3.4 3.4 0 0 0-1 2.6v3.9"
        transform="translate(0 1) scale(1 .94)"
      />
    ),
    linkedin: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="7.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
        <path d="M7.5 11v6M11.5 17v-6m0 3a3 3 0 0 1 6 0v3" />
      </>
    ),
    location: (
      <>
        <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </>
    ),
    moon: <path d="M20 14a8 8 0 0 1-10-10 8 8 0 1 0 10 10Z" />,
    code: <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18" />,
    layers: (
      <>
        <path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0" />
      </>
    ),
    copy: (
      <>
        <rect x="8" y="8" width="12" height="13" rx="2" />
        <path d="M16 8V3H3v13h5" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    spark: (
      <path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z" />
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const skills = [
  {
    number: "01",
    icon: "code",
    title: "Languages & logic",
    description: "The building blocks.",
    items: ["Java", "SQL", "Data structures", "OOP"],
  },
  {
    number: "02",
    icon: "layers",
    title: "Backend development",
    description: "Where the pieces connect.",
    items: ["Spring Boot", "Spring Security", "REST APIs", "Spring Data JPA"],
  },
  {
    number: "03",
    icon: "database",
    title: "Data & workflow",
    description: "A foundation for dependable software.",
    items: ["MySQL", "Git & GitHub", "Maven", "Postman", "IntelliJ IDEA"],
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections =
      document.querySelectorAll<HTMLElement>("main > section[id]");
    let frame = 0;
    const updateActive = () => {
      frame = 0;
      const readingLine = Math.max(120, window.innerHeight * 0.3);
      let current = "home";
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= readingLine)
          current = section.id;
      });
      setActive(current);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActive);
    };
    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    // Content remains visible without JavaScript or when motion is reduced.
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reveals = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-pending");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 },
    );
    if (!motion.matches)
      reveals.forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight)
          el.classList.add("reveal-pending");
        revealObserver.observe(el);
      });
    const showAll = () => {
      if (motion.matches)
        reveals.forEach((el) => el.classList.remove("reveal-pending"));
    };
    motion.addEventListener("change", showAll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      revealObserver.disconnect();
      motion.removeEventListener("change", showAll);
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [menuOpen]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyStatus("Email copied");
    } catch {
      setCopyStatus(
        "Couldn’t copy. Select the email address or use the email link.",
      );
    }
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopyStatus(""), 4000);
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="topbar">
        <div className="header-inner container">
          <a
            className="brand"
            href="#home"
            aria-label="Shubhranshu home"
            onClick={() => setMenuOpen(false)}
          >
            <span className="brand-name">
              Shubhranshu Sudeepta Panda<span>Developer portfolio</span>
            </span>
          </a>
          <nav
            id="main-nav"
            className={menuOpen ? "is-open" : ""}
            aria-label="Primary navigation"
          >
            {[
              ["projects", "Work"],
              ["about", "About"],
              ["contact", "Contact"],
            ].map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
                <span className="nav-dot" />
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <div className="header-socials" aria-label="Social profiles">
              <a
                className="icon-button"
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
              >
                <Icon name="github" size={22} />
              </a>
              <a
                className="icon-button"
                href="https://linkedin.com/in/shubhranshupanda"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
              >
                <Icon name="linkedin" size={22} />
              </a>
            </div>
            <a
              className="header-resume"
              href={RESUME}
              target="_blank"
              rel="noreferrer"
            >
              Résumé <Icon name="arrow" size={16} />
            </a>
            <button
              className="menu-button icon-button"
              type="button"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="main-nav"
              ref={menuButton}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Icon name={menuOpen ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <section
          className="hero container"
          id="home"
          aria-labelledby="intro-title"
        >
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" /> Java backend developer
            </p>
            <h1 id="intro-title">
              Shubhranshu
              <br />
              <span>Sudeepta Panda.</span>
            </h1>
            <p className="intro">
              Computer Science graduate from VIT–AP, focused on Java, Spring
              Boot, and the systems behind thoughtful software.
            </p>
            <div className="hero-stack">
              <span>Java</span>
              <span>Spring Boot</span>
              <span>REST APIs</span>
            </div>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                Explore my work <Icon name="arrow" size={19} />
              </a>
              <a className="text-link" href={RESUME} download>
                Download résumé <Icon name="download" size={18} />
              </a>
            </div>
            <p className="location">
              <Icon name="location" size={14} /> Based in Odisha, India{" "}
              <span className="small-divider" /> VIT–AP ’26
            </p>
          </div>
          <div className="hero-visual">
            <div className="portrait-topline">
              <span>A LITTLE CODE. A LOT OF CURIOSITY.</span>
              <Icon name="spark" size={18} />
            </div>
            <div className="portrait-frame">
              <Image
                src="/profile.jpg"
                alt="Shubhranshu Sudeepta Panda"
                width={1024}
                height={1024}
                priority
                sizes="(max-width: 820px) 88vw, 38vw"
              />
              <span className="portrait-corner corner-one" />
              <span className="portrait-corner corner-two" />
              <div className="portrait-label">
                <span>Shubhranshu Sudeepta Panda</span>
                <span>Curious by nature. Developer by craft.</span>
              </div>
            </div>
          </div>
          <div className="hero-bottom">
            <a href="#projects">
              <span className="scroll-icon">
                <Icon name="down" size={16} />
              </span>{" "}
              A closer look
            </a>
            <span>CODE WITH INTENT. KEEP LEARNING.</span>
          </div>
        </section>
        <div className="stack-strip">
          <div className="container">
            <span className="mini-label">My core toolkit</span>
            <div>
              <span>Java</span>
              <i /> <span>Spring Boot</span>
              <i />
              <span>REST APIs</span>
              <i />
              <span>MySQL</span>
              <i />
              <span>Git</span>
            </div>
          </div>
        </div>

        <section
          className="section container"
          id="projects"
          aria-labelledby="projects-title"
        >
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow">01 / Projects</p>
              <h2 id="projects-title">
                My <em>projects.</em>
              </h2>
            </div>
            <p>
              Two backend systems I’m planning to build.
              <br />A look at the problems I want to solve.
            </p>
          </div>
          <article className="featured-project" data-reveal>
            <div
              className="project-art civic-art"
              aria-label="IncidentFlow concept: report a ticket, assign and prioritise it, then track its resolution"
              role="img"
            >
              <div className="art-top">
                <span>
                  <span className="art-mark">if.</span> IncidentFlow
                </span>
                <span className="art-tag">SYSTEM CONCEPT</span>
              </div>
              <div className="civic-diagram">
                <span className="diagram-orbit orbit-one" />
                <span className="diagram-orbit orbit-two" />
                <div className="civic-core">
                  <Icon name="layers" size={30} />
                  <span>
                    Every ticket.
                    <br />A clear next step.
                  </span>
                </div>
                <div className="diagram-node node-one">
                  <span>01</span> Report an issue
                  <Icon name="arrow" size={16} />
                </div>
                <div className="diagram-node node-two">
                  <span>02</span> Assign & prioritise
                  <Icon name="check" size={16} />
                </div>
                <div className="diagram-node node-three">
                  <span>03</span> Track resolution
                  <Icon name="check" size={16} />
                </div>
              </div>
              <div className="art-bottom">
                <span>REPORT → ASSIGN → RESOLVE</span>
                <span>Planned workflow</span>
              </div>
            </div>
            <div className="project-copy">
              <div className="project-meta">
                <span>01 / INCIDENT MANAGEMENT</span>
              </div>
              <h3>IncidentFlow</h3>
              <p className="project-subtitle">
                From the first report to resolution.
              </p>
              <p className="project-description">
                A planned backend for routing support tickets through a clear,
                structured workflow, with priorities and ownership at every
                stage.
              </p>
              <div className="project-detail">
                <span>The planned scope</span>
                <p>
                  Ticket assignments, status workflows, role-based access,
                  comments, and SLA tracking.
                </p>
              </div>
              <div className="tags">
                <span>Java</span>
                <span>Spring Boot</span>
                <span>MySQL</span>
              </div>
              <details className="project-scope">
                <summary>
                  Explore the concept <span className="plus">+</span>
                </summary>
                <p>
                  The goal is to connect each ticket to a responsible owner and
                  a visible status, from the initial report to its resolution.
                  Role-based access and SLA tracking are part of the planned
                  design.
                </p>
              </details>
              <span className="code-note">Planning stage · Code to follow</span>
            </div>
          </article>
          <article className="secondary-project" data-reveal>
            <div
              className="sidebar-art event-art"
              role="img"
              aria-label="EventHub concept illustrating a transactional seat reservation workflow"
            >
              <div className="event-ticket">
                <div className="ticket-top">
                  <span>
                    <Icon name="layers" size={20} /> EventHub
                  </span>
                  <span>BOOKING CONCEPT</span>
                </div>
                <div className="ticket-body">
                  <span className="ticket-label">
                    ONE SEAT. ONE RESERVATION.
                  </span>
                  <p>
                    Room for the
                    <br />
                    <em>next experience.</em>
                  </p>
                  <div className="seat-grid">
                    {Array.from({ length: 24 }, (_, i) => (
                      <span
                        key={i}
                        className={
                          i === 9
                            ? "seat-selected"
                            : i % 5 === 0
                              ? "seat-reserved"
                              : ""
                        }
                      />
                    ))}
                  </div>
                  <div className="seat-key">
                    <span>
                      <i />
                      Available
                    </span>
                    <span>
                      <i />
                      Reserved
                    </span>
                    <span>
                      <i />
                      Selected
                    </span>
                  </div>
                </div>
                <div className="ticket-bottom">
                  <span>RESERVE → CONFIRM → ATTEND</span>
                  <Icon name="arrow" size={17} />
                </div>
              </div>
              <span className="illustration-caption">
                Planned reservation flow · Concept illustration
              </span>
            </div>
            <div className="project-copy">
              <div className="project-meta">
                <span>02 / EVENT BOOKING & TICKETING</span>
              </div>
              <h3>EventHub</h3>
              <p className="project-subtitle">A place for every reservation.</p>
              <p className="project-description">
                A planned booking system focused on reliable reservations and
                consistent seat availability, from browsing an event to
                confirming a place.
              </p>
              <div className="project-detail">
                <span>The planned scope</span>
                <p>
                  Event schedules, bookings, cancellations, secure roles, and
                  transactional seat reservations.
                </p>
              </div>
              <div className="tags">
                <span>Java</span>
                <span>Spring Security</span>
                <span>Spring Data JPA</span>
              </div>
              <details className="project-scope">
                <summary>
                  Explore the concept <span className="plus">+</span>
                </summary>
                <p>
                  The goal is to keep seat availability consistent as bookings
                  and cancellations happen. Transactional reservations and
                  clearly defined access roles are central to the planned
                  design.
                </p>
              </details>
              <span className="code-note">Planning stage · Code to follow</span>
            </div>
          </article>
        </section>

        <section
          className="about-section"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow">02 / Skills & credentials</p>
                <h2 id="about-title">
                  Technical <em>skills.</em>
                </h2>
              </div>
              <div className="about-intro">
                <p>
                  I’m interested in what makes software dependable: clear APIs,
                  well-structured data, and careful handling of the details.
                </p>
                <p>
                  My foundation is in Computer Science. My direction is backend
                  development. I’m learning by turning ideas into systems, one
                  thoughtful decision at a time.
                </p>
              </div>
            </div>
            <div className="skills-grid">
              {skills.map((skill) => (
                <article className="skill-card" key={skill.title} data-reveal>
                  <div className="skill-top">
                    <Icon name={skill.icon} size={26} />
                    <span>{skill.number}</span>
                  </div>
                  <h3>{skill.title}</h3>
                  <p>{skill.description}</p>
                  <div className="skill-tags">
                    {skill.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <div className="credentials-grid" data-reveal>
              <article className="education" id="education">
                <p className="mini-label">
                  Education <span>2022 — 2026</span>
                </p>
                <h3>
                  Vellore Institute of
                  <br />
                  Technology, AP
                </h3>
                <p>B.Tech in Computer Science & Engineering</p>
                <div className="education-bottom">
                  <span>Amaravati, India</span>
                  <span>
                    <strong>8.02</strong> / 10 CGPA
                  </span>
                </div>
                <p className="foundation-note">
                  Data structures · DBMS · Operating systems · Computer networks
                </p>
              </article>
              <div className="recognition">
                <article className="achievement">
                  <p className="mini-label">Recognition</p>
                  <div className="achievement-content">
                    <span className="rank">
                      67<sup>th</sup>
                    </span>
                    <div>
                      <h3>
                        PromptWars ×<br />
                        Global Prompt Challenge
                      </h3>
                      <p>Top 80 · Score 89.31 / 100</p>
                    </div>
                  </div>
                  <p className="achievement-host">
                    DEVENGERS · Hack2Skill · Google for Developers
                  </p>
                </article>
                <div className="certifications">
                  <p className="mini-label">Certifications</p>
                  <p>
                    <Icon name="check" size={20} /> Microsoft Certified: Azure
                    AI Fundamentals
                  </p>
                  <p>
                    <Icon name="check" size={20} /> Oracle Cloud Infrastructure
                    2025 Foundations Associate
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="contact-section container"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="contact-heading" data-reveal>
            <div>
              <p className="eyebrow">
                <span className="status-dot" /> 03 / Let’s connect
              </p>
              <h2 id="contact-title">
                Good things start
                <br />
                with a <em>conversation.</em>
              </h2>
              <p>
                Have a role, an idea, or a different perspective?
                <br />
                I’d love to hear from you.
              </p>
            </div>
            <a
              className="contact-arrow"
              href={`mailto:${EMAIL}`}
              aria-label="Email Shubhranshu"
            >
              <Icon name="arrow" size={52} />
            </a>
          </div>
          <div className="contact-links">
            <div className="email-group">
              <a className="email-link" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
              <button
                className="icon-button copy-button"
                onClick={copyEmail}
                aria-label="Copy email address"
                type="button"
              >
                <Icon
                  name={copyStatus === "Email copied" ? "check" : "copy"}
                  size={18}
                />
              </button>
              <span className="copy-status" role="status">
                {copyStatus}
              </span>
            </div>
            <a className="button primary compose-mail" href={`mailto:${EMAIL}`}>
              <Icon name="mail" size={21} /> Write to me
            </a>
          </div>
        </section>
      </main>
      <footer className="site-footer container">
        <a className="monogram" href="#home" aria-label="Shubhranshu home">
          sp<span>.</span>
        </a>
        <p>© {new Date().getFullYear()} Shubhranshu Sudeepta Panda</p>
        <div>
          <a href="/copyright/">Copyright & usage</a>
          <a href="#home">
            Back to top <Icon name="arrow" size={15} />
          </a>
        </div>
      </footer>
    </>
  );
}
