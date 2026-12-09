import {
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Mail,
  MousePointerClick,
  Palette,
  Sparkles,
  TerminalSquare,
} from "lucide-react";
import { useState } from "react";
import { Header } from "./components/Header";
import { ProjectCard } from "./components/ProjectCard";
import { SkillCloud } from "./components/SkillCloud";
import { projects } from "./data/projects";

function App() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Web & Backend", "Mobile", "Games", "Cloud"];
  const visibleProjects = projects.filter(p => filter === "All" || (filter === "Mobile" ? p.category.includes("Mobile") : filter === "Games" ? p.category.includes("Game") : filter === "Cloud" ? p.category.includes("Cloud") : !/Mobile|Game|Cloud/.test(p.category)));
  return (
    <div id="top">
      <Header />

      <main>
        <section className="hero section-shell" aria-labelledby="hero-title">
          <div className="hero__decor hero__decor--one" aria-hidden="true" />
          <div className="hero__decor hero__decor--two" aria-hidden="true" />
          <div className="hero__decor hero__decor--three" aria-hidden="true" />

          <div className="hero__copy">
            <p className="eyebrow">Full-stack software developer</p>

            <h1 id="hero-title">
              I create software that feels
              <span className="hero__highlight"> intentional.</span>
            </h1>

            <p className="hero__intro">
              I’m Austin Nance, a developer who enjoys expressive,
              user-friendly interfaces, thoughtful interaction design, and
              building systems that people can understand at a glance.
            </p>

            <div className="hero__actions">
              <a className="button button--primary" href="#projects">
                View portfolio
                <ArrowDown size={18} aria-hidden="true" />
              </a>

              <a
                className="button button--secondary"
                href="/Austin-Nance-Resume.pdf"
                download
              >
                <Download size={18} aria-hidden="true" />
                Download résumé
              </a>
            </div>

            <div className="hero__mini-grid" aria-label="Professional focus">
              <div className="mini-card">
                <MousePointerClick aria-hidden="true" />
                <span>User-focused interfaces</span>
              </div>

              <div className="mini-card">
                <TerminalSquare aria-hidden="true" />
                <span>Reliable engineering</span>
              </div>

              <div className="mini-card">
                <Palette aria-hidden="true" />
                <span>Expressive visual design</span>
              </div>
            </div>
          </div>

          <div className="hero__visual">
            <div className="portrait-frame">
              <img
                className="profile-photo"
                src="/images/image0 (1).jpeg"
                alt="Austin Nance professional headshot"
              />

              <div className="portrait-frame__label">
                <Sparkles size={16} aria-hidden="true" />
                Developer · Worldbuilder
              </div>
            </div>

            <div className="availability-card">
              <span className="availability-card__dot" aria-hidden="true" />
              Open to frontend, full-stack, and game development roles
            </div>
          </div>
        </section>

        <section
          id="about"
          className="content-section section-shell"
          aria-labelledby="about-title"
        >
          <div className="section-heading">
            <p className="eyebrow">About me</p>
            <h2 id="about-title">Development with a purpose</h2>
          </div>

          <div className="about-layout">
            <div className="about-copy">
              <p>
                I am a frontend-focused full-stack developer based in Broken
                Arrow, Oklahoma. Through Atlas School, I have built responsive
                applications with React, TypeScript, React Query, Node.js,
                Express, PostgreSQL, Prisma, Redis, and modern testing tools.
              </p>

              <p>
                I also am the creator of <em>Runic Winds</em>, an original action-adventure
                game where I design player-facing systems, menus, interaction
                flows, quests, progression, and gesture-based magic. That work
                has strengthened my interest in UX, especially where design and
                implementation meet.
              </p>

              <p>
                I enjoy creative interfaces when they remain organized:
                strong hierarchy, expressive color, layered information, and
                memorable details without sacrificing clarity.
              </p>
            </div>


          </div>
        </section>

        <section id="skills" className="content-section section-shell" aria-labelledby="skills-title">
          <div className="section-heading"><p className="eyebrow">Technical skills</p><h2 id="skills-title">Technology stack</h2></div>
          <SkillCloud />
        </section>

        <section
          id="projects"
          className="content-section section-shell"
          aria-labelledby="projects-title"
        >
          <div className="section-heading section-heading--split">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 id="projects-title">Projects</h2>
            </div>

            <p>
              Frontend, backend, and game-development work that shows how I
              think about usability, systems, and long-term ownership.
            </p>
          </div>

          <div className="project-filters" role="group" aria-label="Filter projects">{categories.map(category => <button type="button" key={category} aria-pressed={filter === category} className="skill-chip" onClick={() => setFilter(category)}>{category}</button>)}</div>
          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>

        <section
          id="resume"
          className="content-section section-shell"
          aria-labelledby="resume-title"
        >
          <div className="resume-card">
            <div className="resume-card__icon" aria-hidden="true">
              <Download />
            </div>

            <div>
              <p className="eyebrow">Résumé</p>
              <h2 id="resume-title">
                Experience, education, and technical background
              </h2>
              <p>
                Download my current résumé for more detail about my projects,
                coursework, professional experience, and technical skills.
              </p>
            </div>

            <a
              className="button button--primary"
              href="/Austin-Nance-Resume.pdf"
              download
            >
              Download PDF
              <Download size={18} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section
          id="contact"
          className="content-section section-shell"
          aria-labelledby="contact-title"
        >
          <div className="contact-card">
            <div className="contact-card__sparkles" aria-hidden="true">
              ✦ ✧ ✦
            </div>

            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Let's connect</h2>
            <p>
              I’m interested in frontend, full-stack, and game-development
              opportunities. Email is the fastest way to reach me.
            </p>

            <div className="contact-links">
              <a href="mailto:austin.james.nance@gmail.com">
                <Mail size={20} aria-hidden="true" />
                Email
              </a>

              <a
                href="https://github.com/Geccobot"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={20} aria-hidden="true" />
                GitHub
              </a>

              <a
                href="https://linkedin.com/in/austin-nance-759398274"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={20} aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-inner section-shell">
          <p>© {new Date().getFullYear()} Austin Nance</p>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
