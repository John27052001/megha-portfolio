import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Code2,
} from "lucide-react";

const GITHUB = "https://github.com/John27052001";
const LINKEDIN = "https://www.linkedin.com/in/megha-john-babu/";

const projects = [
  {
  title: "SupportFlow AI",
  tag: "AI + support",
  description:
    "A full-stack support inbox for organizing and managing tickets. It includes 7 ticket views, ticket creation, search, assignment, and analytics, plus OpenRouter suggestions for ticket categories, priorities, and reply drafts with human review.",
  stack: [
    "React",
    "TypeScript",
    "Node.js",
    "Express",
    "PostgreSQL",
    "OpenRouter",
    "Zod",
  ],
  github: "https://github.com/John27052001/supportflow-ai-project",
  live: "https://supportflow-ai-project.onrender.com/",
},
  
    {
    title: "AgentFlow",
    tag: "AI + workflow",
    description:
      "A workflow assistant for turning messy notes, feedback, standups, and bug reports into clearer summaries and action items. I focused on making the interaction simple instead of making the AI feel like the product itself.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "API Routes",
    ],
    github: "https://github.com/John27052001/agentflow",
    live: "https://agentflow-zeta-sage.vercel.app/workflow",
  },
  {
    title: "SyncPad",
    tag: "Real-time collaboration",
    description:
      "A real-time collaborative document editor I built to explore synchronization, concurrent editing, version history, and the little details that make collaborative tools feel instant.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "WebSockets"],
    github: "https://github.com/John27052001/syncpad",
    live: "https://syncpad-alpha.vercel.app/",
  },
  {
    title: "Real-Time Chat",
    tag: "Full-stack system",
    description:
      "A multi-user messaging application with authentication, persistent conversations, typing indicators, online status, and Socket.io-based real-time delivery.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
    github: "https://github.com/John27052001/realtime-chat-system",
    live: "https://realtime-chat-system-blue.vercel.app/",
  },
];

const skillGroups = [
  [
    "Languages",
    "TypeScript · JavaScript · Python · Java · C · Go · SQL · C++",
  ],
  ["Frontend", "React · Next.js · Tailwind CSS · HTML · CSS"],
  [
    "Backend",
    "Node.js · NestJS · FastAPI · Express · REST APIs · GraphQL",
  ],
  [
    "Data & real-time",
    "PostgreSQL · MySQL · MongoDB · Redis · WebSockets",
  ],
  [
    "Cloud & tooling",
    "AWS · Docker · GitHub Actions · Linux · Git · Postman",
  ],
  [
    "Concepts",
    "Data Structures · OOPs · System Design"
  ]
];

const experience = [
  {
    role: "Software Engineer Intern",
    company: "Nova Works Corporation",
    date: "Jun 2025 — Dec 2025",
    location: "Sunnyvale, CA",
    summary:
      "Worked across frontend, backend, AI integrations, cloud infrastructure, and deployment automation on production systems.",
    details: [
      "Shipped 10+ production full-stack features using React, TypeScript, Node.js, and REST APIs, improving workflow efficiency by 25%.",
      "Built and optimized 15+ NestJS REST APIs, reducing backend failures by 40% and improving system reliability.",
      "Integrated LLM-powered workflows with validation, error handling, and production safeguards, reducing recurring processing errors by 50%.",
      "Worked with Dockerized services and AWS infrastructure, including EC2, RDS, S3, and CloudWatch, to support production deployments and observability.",
      "Improved external API reliability by using asynchronous request handling, retries, and timeouts for latency-sensitive workflows.",
      "Automated CI/CD with Docker and GitHub Actions, reducing deployment time by 30%.",
    ],
  },
  {
    role: "Software Engineer",
    company: "DevLabs Technologies",
    date: "Apr 2022 — Jul 2023",
    location: "Bangalore, India",
    summary:
      "Built and maintained production web features across React frontends, Node.js integrations, API flows, and application reliability.",
    details: [
      "Built reusable React components and Node.js integrations for production applications serving 1,000+ users.",
      "Improved application load times by 20% through frontend and API-flow optimizations.",
      "Refactored frontend state management and API data flows, reducing UI defects by 25% and improving data consistency.",
      "Collaborated on API design and integration work across frontend and backend components.",
      "Participated in code reviews, debugging, and integration testing to identify issues before release.",
    ],
  },
  {
    role: "Instructional Student Assistant",
    company: "California State University, San Bernardino",
    date: "Sep 2023 — May 2025",
    location: "San Bernardino, CA",
    summary:
      "Supported computer science students with problem-solving, debugging, and technical troubleshooting.",
    details: [
      "Mentored students in data structures and algorithms through structured guidance and code reviews.",
      "Helped students strengthen debugging and problem-solving skills by breaking down implementation issues step by step.",
      "Troubleshot hardware and software issues for students, faculty, and staff to support reliable system access.",
    ],
  },
];

const leadership = [
  {
    title: "International Student Representative",
    organization: "Associated Students, Inc. — CSUSB Board of Directors",
    date: "Aug 2023 — Dec 2024",
    description:
      "Represented international students in university discussions and served as a liaison between students and administration.",
  },
  {
    title: "Hackathon Participant",
    organization: "Devpost",
    date: "2025",
    description:
      "Participated in two online hackathons, including the Adobe Express Add-ons Hackathon and Summer Open 2025, while connecting with other builders around product and engineering ideas.",
  },
];

export default function Home() {
  return (
    <main>
      {/* NAVIGATION */}

      <header className="site-header">
        <div className="shell nav-wrap">
          <a href="#home" className="brand">
            Megha John Babu
          </a>

          <nav className="main-nav">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#leadership">Leadership</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="nav-actions">
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>

            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>

            <a href="/resume.pdf" className="resume-link">
              Resume <Download size={15} />
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}

      <section id="home" className="shell hero-section">
        <div className="hero-copy">
          <p className="kicker">Hi, I&apos;m Megha.</p>

          <h1>I build production-ready software across the stack.</h1>

          <p className="hero-intro">
            I&apos;m a full-stack software engineer based in California, with
            hands-on experience shipping production features, backend APIs,
            real-time systems, and cloud-deployed applications. I enjoy owning
            a problem end-to-end, from interface and API design to data,
            reliability, and deployment.
          </p>

          <div className="hero-links">
            <a href="#work" className="primary-link">
              See what I&apos;ve built
              <ArrowUpRight size={17} />
            </a>

            <a
              href="mailto:meghajohnbabu@gmail.com"
              className="text-link"
            >
              meghajohnbabu@gmail.com
            </a>
          </div>

          <div className="hero-meta">
            <span>
              <MapPin size={15} />
              Los Angeles, CA
            </span>

            <span className="available-dot">
              Open to Software Engineer / Full-Stack roles
            </span>
          </div>
        </div>

        <div className="hero-photo-wrap">
          <div className="hero-photo-frame">
            <img
              src="/megha-profile.jpeg"
              alt="Megha John Babu"
              className="hero-photo"
            />
          </div>

        </div>
      </section>

      {/* PROJECTS */}

      <section id="work" className="section-shell">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">PROJECTS</p>

            <h2>Systems I&apos;ve designed, built, and shipped.</h2>
          </div>

          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            className="section-link"
          >
            All repositories
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="project-list">
          {projects.map((project, index) => (
            <article className="project-row" key={project.title}>
              <div className="project-index">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="project-row-main">
                <p className="project-tag">{project.tag}</p>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <p className="stack-line">
                  {project.stack.join(" · ")}
                </p>
              </div>

              <div className="project-row-links">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live
                    <ArrowUpRight size={15} />
                  </a>
                )}

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  Code
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ABOUT */}

      <section id="about" className="soft-section">
        <div className="shell about-grid">
          <div className="about-photo-small">
            <img
              src="/megha-about.jpeg"
              alt="Megha John Babu"
            />
          </div>

          <div>
            <p className="section-number">02 / About</p>

            <h2>
              I like building software that holds up beyond the demo.
            </h2>

            <div className="about-copy">
              <p>
                I&apos;m happiest when I can follow a feature all the way
                through: understand the problem, shape the interface, design
                the API, work with the data, debug the weird edge cases, and
                get it deployed.
              </p>

              <p>
                My background is in full-stack and backend engineering, with
                production experience in React, TypeScript, Node.js, NestJS,
                REST APIs, Docker, CI/CD, and real-time systems. I completed my
                M.S. in Computer Science at California State University, San
                Bernardino.
              </p>

              <p>
                Outside of shipping features, I&apos;m usually learning
                something by building it. Recently that has meant going deeper
                on Go, Redis, Kubernetes, distributed-system fundamentals, and
                the engineering tradeoffs behind scalable backend services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}

      <section className="shell skills-strip">
        <p className="section-number">A few tools I work with</p>

        <div className="skills-list">
          {skillGroups.map(([label, items]) => (
            <div className="skill-line" key={label}>
              <span>{label}</span>
              <p>{items}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}

      <section
        id="experience"
        className="shell section-block"
      >
        <div className="section-heading-row">
          <div>
            <p className="section-number">03 / Experience</p>

            <h2>
              Experience shipping software in real environments.
            </h2>
          </div>

          <a href="/resume.pdf" className="text-link">
            Full resume
            <Download size={15} />
          </a>
        </div>

        <div className="timeline">
          {experience.map((job) => (
            <article
              className="timeline-item"
              key={job.company}
            >
              <div className="timeline-date">
                {job.date}
              </div>

              <div className="timeline-content">
                <div className="timeline-title-row">
                  <div>
                    <h3>{job.role}</h3>

                    <p className="company">
                      {job.company}
                    </p>
                  </div>

                  <span>{job.location}</span>
                </div>

                <p className="job-summary">
                  {job.summary}
                </p>

                {job.details.length > 0 && (
                  <ul>
                    {job.details.map((detail) => (
                      <li key={detail}>
                        {detail}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* LEADERSHIP */}

      <section
        id="leadership"
        className="soft-section"
      >
        <div className="shell leadership-section">
          <div className="section-heading-row">
            <div>
              <p className="section-number">
                04 / Beyond code
              </p>

              <h2>
                Leadership, community, and building with people.
              </h2>
            </div>
          </div>

          <div className="leadership-grid">
            {leadership.map((item) => (
              <article
                className="leadership-card"
                key={item.title}
              >
                <p className="leadership-date">
                  {item.date}
                </p>

                <h3>{item.title}</h3>

                <p className="leadership-org">
                  {item.organization}
                </p>

                <p className="leadership-description">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}

      <section
        id="contact"
        className="shell contact-section"
      >
        <div>
          <p className="section-number light">
            05 / Contact
          </p>

          <h2>
            Have a role or a problem worth building?
          </h2>

          <p>
            I&apos;m currently exploring Software Engineer and
            Full-Stack Engineer opportunities.
          </p>
        </div>

        <div className="contact-links">
          <a href="mailto:meghajohnbabu@gmail.com">
            <Mail size={17} />
            Email me
          </a>

          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={17} />
            LinkedIn
          </a>

          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={17} />
            GitHub
          </a>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="shell footer">
        <span>© 2026 Megha John Babu</span>

        <span className="footer-note">
          <Code2 size={14} />
          Built by me with Next.js + TypeScript.
        </span>
      </footer>
    </main>
  );
}
