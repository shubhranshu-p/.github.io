import Link from "next/link";
import { Icon, type IconName } from "./icons";

const EMAIL = "mailto:shubhranshusudeeptapanda@gmail.com";
const RESUME = "/Shubhranshu_Sudeepta_Panda_Resume.pdf";
const GITHUB = "https://github.com/shubhranshu-p";

const links: { icon: IconName; label: string; href: string }[] = [
  { icon: "github", label: "GitHub", href: GITHUB },
  {
    icon: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/shubhranshupanda",
  },
  {
    icon: "leetcode",
    label: "LeetCode",
    href: "https://leetcode.com/u/shubhranshupanda/",
  },
  { icon: "x", label: "X", href: "https://x.com/shubhranshu_sp" },
  { icon: "email", label: "Email", href: EMAIL },
  { icon: "resume", label: "Résumé (PDF)", href: RESUME },
];

// Remove `status` from a project once its code is on GitHub.
const projects: {
  name: string;
  href: string;
  status?: string;
  description: string;
  stack: string;
}[] = [
  {
    name: "SlotRelay",
    href: `${GITHUB}/SlotRelay`,
    status: "In progress",
    description:
      "A backend for booking sports courts. It is designed around pessimistic locking, so two people can’t book the same slot at the same moment, with a first-come, first-served waitlist for slots that are taken.",
    stack: "Java 17, Spring Boot, Spring Security, MySQL, JUnit 5",
  },
  {
    name: "Ustad",
    href: `${GITHUB}/Ustad`,
    status: "In progress",
    description:
      "A voice-first learning platform. The idea is that an expert records themselves explaining a skill, and Ustad turns the recording into a step-by-step lesson that people can follow, and ask questions about, in Indian languages.",
    stack: "Java 17, Spring Boot, Sarvam AI APIs",
  },
];

const skills = [
  ["Languages", "Java 17, SQL"],
  [
    "Backend",
    "Spring Boot, Spring Security, JWT, Spring Data JPA, Hibernate, REST APIs",
  ],
  ["Database", "MySQL, relational design, transactions, pessimistic locking"],
  ["Tools", "JUnit 5, Git, Maven, Docker, Postman, Swagger/OpenAPI"],
];

export default function Home() {
  return (
    <div className="page">
      <header>
        <h1>Shubhranshu Sudeepta Panda</h1>
        <nav aria-label="Profiles and contact">
          <ul className="icon-links">
            {links.map(({ icon, label, href }) => (
              <li key={label}>
                <a href={href} aria-label={label} title={label}>
                  <Icon name={icon} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <p>
          I’m a Computer Science graduate from VIT-AP University, based in
          Odisha, India. My focus is Java and Spring Boot, and I’m interested in
          building reliable, scalable software.
        </p>
        <p>
          I’m looking for an entry-level Software Engineer or Java Developer
          role, and I’m open to relocating anywhere in India. My{" "}
          <a href={RESUME}>résumé</a> has the details, and{" "}
          <a href={EMAIL}>email</a> is the best way to reach me.
        </p>

        <section>
          <h2>Projects</h2>
          {projects.map((project) => (
            <article key={project.name}>
              <h3>
                <a href={project.href}>
                  {project.name}
                  <Icon name="github" />
                </a>
                {project.status && (
                  <span className="status">{project.status}</span>
                )}
              </h3>
              <p>{project.description}</p>
              <p className="muted">{project.stack}</p>
            </article>
          ))}
        </section>

        <section>
          <h2>Skills</h2>
          <dl>
            {skills.map(([area, items]) => (
              <div key={area}>
                <dt>{area}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2>Education</h2>
          <div className="row">
            <h3>VIT-AP University</h3>
            <span className="muted">2022–2026</span>
          </div>
          <p>B.Tech in Computer Science and Engineering, CGPA 8.02/10</p>
        </section>

        <section>
          <h2>Achievements and certifications</h2>
          <ul>
            <li>Ranked 67th globally in PromptWars x Global Prompt Challenge</li>
            <li>
              Solved 150+ data structures and algorithms problems on LeetCode
            </li>
            <li>
              Oracle Cloud Infrastructure 2025 Certified Foundations Associate
            </li>
            <li>Microsoft Certified: Azure Data Fundamentals (DP-900)</li>
          </ul>
        </section>
      </main>

      <footer className="muted">
        © 2026 Shubhranshu Sudeepta Panda.{" "}
        <Link href="/copyright/">Copyright and usage</Link>
      </footer>
    </div>
  );
}
