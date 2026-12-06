import React, { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import churnThumbnail from "../assets/images/churn-thumbnail.svg";
import fakeNewsThumbnail from "../assets/images/fake-news-thumbnail.svg";
import housePriceThumbnail from "../assets/images/house-price-thumbnail.svg";
import profileImage from "../assets/images/profile.jpg";
import salesAnalyticsThumbnail from "../assets/images/sales-analytics-thumbnail.svg";
import resumeFile from "../resume/Resume.pdf";
import "./App.css";

const navigation = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Education", "education"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Contact", "contact"],
];

const skillGroups = [
  {
    name: "Programming",
    skills: ["Python", "SQL", "Java", "JavaScript"],
  },
  {
    name: "Data & machine learning",
    skills: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn"],
  },
  {
    name: "Analytics",
    skills: ["Power BI", "Excel"],
  },
  {
    name: "Web",
    skills: ["HTML", "CSS", "React"],
  },
];

const projects = [
  {
    number: "01",
    title: "Customer Churn Prediction",
    category: "MACHINE LEARNING",
    image: churnThumbnail,
    alt: "Illustrated preview for the customer churn prediction project",
    description:
      "A classification project exploring customer signals and the problem of predicting service churn.",
    stack: ["Python", "Pandas", "Scikit-learn"],
    focus: "Customer churn classification",
  },
  {
    number: "02",
    title: "Sales Data Analysis",
    category: "DATA ANALYTICS",
    image: salesAnalyticsThumbnail,
    alt: "Illustrated preview for the sales data analysis project",
    description:
      "An exploration of sales performance, revenue trends, and product-level results through analysis and visualization.",
    stack: ["Python", "Pandas", "SQL", "Visualization"],
    focus: "Sales trends and product performance",
  },
  {
    number: "03",
    title: "House Price Prediction",
    category: "PREDICTIVE MODELLING",
    image: housePriceThumbnail,
    alt: "Illustrated preview for the house price prediction project",
    description:
      "A machine-learning project using California housing data to explore house-price prediction.",
    stack: ["Python", "Pandas", "Scikit-learn", "Flask"],
    focus: "Housing price prediction",
  },
  {
    number: "04",
    title: "Fake News Detection",
    category: "NATURAL LANGUAGE PROCESSING",
    image: fakeNewsThumbnail,
    alt: "Illustrated preview for the fake news detection project",
    description:
      "An NLP classification project exploring text features to categorize news content.",
    stack: ["Python", "NLP", "TF-IDF", "Scikit-learn"],
    focus: "Text classification",
  },
];

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

function NeuralEarth() {
  useEffect(() => {
    const canvas = document.querySelector(".neural-earth");
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let frameId = 0;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let rotation = 0;

    const points = Array.from({ length: 154 }, (_, index) => {
      const y = 1 - (index / 153) * 2;
      const radius = Math.sqrt(1 - y * y);
      const angle = Math.PI * (3 - Math.sqrt(5)) * index;
      return {
        x: Math.cos(angle) * radius,
        y,
        z: Math.sin(angle) * radius,
      };
    });
    const edges = [];
    for (let first = 0; first < points.length; first += 1) {
      for (let second = first + 1; second < points.length; second += 1) {
        const dx = points[first].x - points[second].x;
        const dy = points[first].y - points[second].y;
        const dz = points[first].z - points[second].z;
        if (dx * dx + dy * dy + dz * dz < 0.13) {
          edges.push([first, second]);
        }
      }
    }

    function resize() {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    }

    function render() {
      context.clearRect(0, 0, width, height);
      const sphereRadius = Math.min(width * 0.39, height * 0.44, 430);
      const centerX = width * 0.77;
      const centerY = height * 0.54;
      const sin = Math.sin(rotation);
      const cos = Math.cos(rotation);
      const projected = points.map((point) => {
        const x = point.x * cos - point.z * sin;
        const z = point.x * sin + point.z * cos;
        const perspective = 1 / (1.7 - z * 0.35);
        return {
          x: centerX + x * sphereRadius * perspective,
          y: centerY + point.y * sphereRadius * perspective,
          z,
          scale: perspective,
        };
      });

      const glow = context.createRadialGradient(
        centerX,
        centerY,
        sphereRadius * 0.1,
        centerX,
        centerY,
        sphereRadius * 1.15,
      );
      glow.addColorStop(0, "rgba(35, 92, 175, 0.12)");
      glow.addColorStop(0.7, "rgba(40, 45, 120, 0.045)");
      glow.addColorStop(1, "rgba(40, 45, 120, 0)");
      context.fillStyle = glow;
      context.beginPath();
      context.arc(centerX, centerY, sphereRadius * 1.15, 0, Math.PI * 2);
      context.fill();

      edges.forEach(([first, second]) => {
        const a = projected[first];
        const b = projected[second];
        if (a.z < -0.3 || b.z < -0.3) return;
        const opacity = Math.max(Math.min(a.z, b.z) * 0.22, 0);
        context.strokeStyle = `rgba(80, 160, 255, ${opacity})`;
        context.lineWidth = 0.7;
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      });

      projected.forEach((point) => {
        if (point.z < -0.25) return;
        context.beginPath();
        context.arc(point.x, point.y, 1.15 * point.scale, 0, Math.PI * 2);
        context.fillStyle = `rgba(126, 190, 255, ${0.22 + point.z * 0.3})`;
        context.fill();
      });

      if (!reducedMotion.matches) {
        rotation += 0.0015;
        frameId = window.requestAnimationFrame(render);
      }
    }

    resize();
    render();
    window.addEventListener("resize", resize);
    const motionChange = () => {
      window.cancelAnimationFrame(frameId);
      render();
    };
    reducedMotion.addEventListener("change", motionChange);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      reducedMotion.removeEventListener("change", motionChange);
    };
  }, []);

  return <canvas className="neural-earth" aria-hidden="true" />;
}

function SectionHeading({ eyebrow, title, accent, description }) {
  return (
    <div className="section-heading reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h2>
        {title} <span>{accent}</span>
      </h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("portfolio-theme") || "dark";
    } catch {
      return "dark";
    }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [expandedProject, setExpandedProject] = useState(null);
  const [contactStatus, setContactStatus] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const isSendingRef = useRef(false);

  const roles = ["Data Scientist", "Data Analyst", "Python Developer"];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Theme still works for the current page when storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [roles.length]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((element) => {
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateCursor = (event) => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    };
    window.addEventListener("pointermove", updateCursor, { passive: true });
    return () => window.removeEventListener("pointermove", updateCursor);
  }, []);

  async function handleContactSubmit(event) {
    event.preventDefault();
    setContactStatus(null);

    if (isSendingRef.current) return;

    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      setContactStatus({
        type: "error",
        message: "Please complete all required fields with a valid email address.",
      });
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !subject || !message) {
      setContactStatus({
        type: "error",
        message: "Please complete all fields before sending your message.",
      });
      return;
    }

    if (!emailPattern.test(email)) {
      const emailInput = form.elements.namedItem("email");
      if (emailInput instanceof HTMLInputElement) {
        emailInput.setCustomValidity("Enter a valid email address.");
        emailInput.reportValidity();
        emailInput.setCustomValidity("");
      }
      setContactStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } =
      import.meta.env;
    if (
      !VITE_EMAILJS_SERVICE_ID ||
      !VITE_EMAILJS_TEMPLATE_ID ||
      !VITE_EMAILJS_PUBLIC_KEY
    ) {
      setContactStatus({
        type: "error",
        message:
          "Email delivery is not configured yet. Please try again after EmailJS setup is completed.",
      });
      return;
    }

    const templateParams = {
      from_name: name,
      from_email: email,
      subject,
      message,
    };

    isSendingRef.current = true;
    setIsSending(true);
    try {
      await emailjs.send(
        VITE_EMAILJS_SERVICE_ID,
        VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        { publicKey: VITE_EMAILJS_PUBLIC_KEY },
      );
      form.reset();
      setContactStatus({
        type: "success",
        message: "Message sent successfully!",
      });
    } catch (error) {
      const detail =
        error && typeof error.text === "string" ? ` ${error.text}` : "";
      setContactStatus({
        type: "error",
        message: `Your message could not be sent. Please try again or email me directly.${detail}`,
      });
    } finally {
      isSendingRef.current = false;
      setIsSending(false);
    }
  }

  return (
    <div className={`site-shell ${theme === "light" ? "light-theme" : ""}`}>
      <NeuralEarth />
      <div className="cursor-glow" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Munna Kumar home">
          MK<span>.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav
          className={`site-nav ${menuOpen ? "menu-open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            <span aria-hidden="true">{theme === "dark" ? "◐" : "◑"}</span>
            <span>{theme === "dark" ? "Light" : "Dark"}</span>
          </button>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="status-dot" />
              DATA SCIENCE · CLASS OF 2027
            </p>
            <h1>
              <span>Munna</span>
              <br />
              <span>Kumar</span>
            </h1>
            <p className="hero-role">
              Curious about <span key={roles[roleIndex]}>{roles[roleIndex]}</span>
              <i aria-hidden="true" />
            </p>
            <p className="hero-intro">
              B.Tech Data Science student turning questions into thoughtful
              experiments, useful insights, and practical machine-learning
              projects.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore projects <ArrowIcon />
              </a>
              <a
                className="button button-secondary"
                href={resumeFile}
                download="Munna-Kumar-Resume.pdf"
              >
                Download resume <ArrowIcon diagonal />
              </a>
            </div>
            <div className="hero-socials">
              <a
                href="https://www.linkedin.com/in/munna-kumar-65b981307"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <ArrowIcon diagonal />
              </a>
              <a href="mailto:kumarmunna09441@gmail.com">
                Email <ArrowIcon diagonal />
              </a>
              <span className="social-unavailable" title="GitHub profile URL was not provided">
                GitHub profile not provided
              </span>
            </div>
          </div>

          <div className="hero-portrait reveal">
            <div className="portrait-orbit orbit-one" />
            <div className="portrait-orbit orbit-two" />
            <div className="portrait-frame">
              <img
                src={profileImage}
                alt="Portrait of Munna Kumar"
                fetchpriority="high"
              />
            </div>
            <div className="portrait-caption">
              <span className="caption-line" />
              <span>LEARNING · BUILDING · ITERATING</span>
            </div>
            <div className="float-label label-top">DATA / 01</div>
            <div className="float-label label-bottom">INDIA · 2023—27</div>
          </div>
          <a className="scroll-cue" href="#about">
            <span className="scroll-line" />
            Scroll to explore
          </a>
        </section>

        <section className="section-wrap about-section" id="about">
          <SectionHeading
            eyebrow="A LITTLE CONTEXT"
            title="Built on"
            accent="curiosity."
            description="A student of data, a builder of small experiments, and always learning."
          />
          <div className="about-layout">
            <div className="about-copy reveal">
              <p className="large-copy">
                I’m Munna Kumar, a B.Tech student specializing in Data Science
                (2023–2027).
              </p>
              <p>
                I enjoy exploring how data can help explain real-world
                questions—from understanding customer behavior to making sense
                of text and trends. My current work spans analysis,
                visualization, and introductory machine-learning projects.
              </p>
              <p>
                I value clear thinking, reproducible workflows, and honest
                communication about what a project does—and what it does not
                yet show.
              </p>
              <a className="text-link" href="#contact">
                Let’s connect <ArrowIcon />
              </a>
            </div>
            <div className="about-note reveal">
              <span className="note-index">01 / APPROACH</span>
              <div className="note-mark" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <h3>From raw data to useful questions.</h3>
              <p>
                Explore the problem. Understand the data. Build and communicate
                a thoughtful solution.
              </p>
              <div className="note-foot">
                <span>OPEN MIND</span>
                <span>↓</span>
                <span>ITERATIVE WORK</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <SectionHeading
            eyebrow="TOOLS I’M LEARNING & USING"
            title="Technical"
            accent="toolkit."
            description="A growing set of tools for analysis, modelling, visualization, and the web."
          />
          <div className="skills-groups">
            {skillGroups.map((group, groupIndex) => (
              <article
                className="skill-group reveal"
                key={group.name}
                style={{ "--group-index": groupIndex }}
              >
                <div className="skill-group-heading">
                  <span className="skill-count">0{groupIndex + 1}</span>
                  <h3>{group.name}</h3>
                </div>
                <div className="skill-list">
                  {group.skills.map((skill) => (
                    <span className="skill-pill" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap education-section" id="education">
          <SectionHeading
            eyebrow="THE FOUNDATION"
            title="Education &"
            accent="learning."
          />
          <article className="education-card reveal">
            <div className="education-date">
              <span>2023</span>
              <span className="date-rule" />
              <span>2027</span>
            </div>
            <div className="education-main">
              <p className="eyebrow">BACHELOR’S DEGREE · IN PROGRESS</p>
              <h3>B.Tech in Computer Science</h3>
              <p>Specialization in Data Science</p>
            </div>
            <p className="education-meta">
              Institution details were not provided.
            </p>
          </article>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title="Projects in"
            accent="practice."
            description="Explorations across analytics, prediction, and language. Repository links and measured outcomes were not provided."
          />
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card reveal" key={project.number}>
                <div className="project-visual">
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    width="720"
                    height="450"
                  />
                  <span className="project-number">{project.number}</span>
                  <span className="project-category">{project.category}</span>
                </div>
                <div className="project-info">
                  <div className="project-title-line">
                    <h3>{project.title}</h3>
                    <button
                      className="project-arrow"
                      type="button"
                      aria-label={`${expandedProject === project.number ? "Hide" : "Show"} details for ${project.title}`}
                      aria-expanded={expandedProject === project.number}
                      aria-controls={`project-details-${project.number}`}
                      onClick={() =>
                        setExpandedProject((current) =>
                          current === project.number ? null : project.number,
                        )
                      }
                    >
                      <ArrowIcon diagonal />
                    </button>
                  </div>
                  <p>{project.description}</p>
                  <div className="project-focus">
                    <span>PROJECT FOCUS</span>
                    <span>{project.focus}</span>
                  </div>
                  <div className="project-tags">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <div className="project-foot">
                    <span>Repository link not provided</span>
                    <span>Results not provided</span>
                  </div>
                  {expandedProject === project.number && (
                    <div
                      className="project-details"
                      id={`project-details-${project.number}`}
                    >
                      <p>
                        Detailed workflow steps, source repository, and
                        verified evaluation results were not included in the
                        supplied project materials.
                      </p>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
          <p className="project-disclaimer">
            Project previews are locally stored illustrations. Detailed
            notebooks, source repositories, and verified evaluation metrics
            were not included with the supplied materials.
          </p>
        </section>

        <section className="section-wrap beyond-section" id="experience">
          <SectionHeading
            eyebrow="BEYOND THE PROJECTS"
            title="Experience &"
            accent="recognition."
            description="Keeping this portfolio factual: no unverified roles, certificates, or awards are listed."
          />
          <div className="beyond-grid">
            <article className="placeholder-card reveal">
              <span className="placeholder-icon" aria-hidden="true">↗</span>
              <p className="eyebrow">EXPERIENCE</p>
              <h3>Learning through hands-on work</h3>
              <p>
                No verified employment or internship details were supplied.
                Add a role, organization, dates, and responsibilities when
                available.
              </p>
              <span className="placeholder-status">DETAILS TO BE ADDED</span>
            </article>
            <article className="placeholder-card reveal">
              <span className="placeholder-icon" aria-hidden="true">✳</span>
              <p className="eyebrow">CERTIFICATIONS</p>
              <h3>Credentials, when verified</h3>
              <p>
                No certificate names, issuing organizations, or completion
                dates were supplied.
              </p>
              <span className="placeholder-status">DETAILS TO BE ADDED</span>
            </article>
            <article className="placeholder-card reveal">
              <span className="placeholder-icon" aria-hidden="true">⌁</span>
              <p className="eyebrow">ACHIEVEMENTS</p>
              <h3>Work over unsupported claims</h3>
              <p>
                No verified awards, rankings, or achievement records were
                supplied for publication.
              </p>
              <span className="placeholder-status">DETAILS TO BE ADDED</span>
            </article>
          </div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <SectionHeading
            eyebrow="OPEN TO A CONVERSATION"
            title="Let’s make"
            accent="something useful."
            description="Have an opportunity, a project idea, or a thoughtful question? Send a note."
          />
          <div className="contact-layout">
            <div className="contact-aside reveal">
              <p className="eyebrow">GET IN TOUCH</p>
              <a className="contact-email" href="mailto:kumarmunna09441@gmail.com">
                kumarmunna09441
                <br />
                @gmail.com
                <ArrowIcon diagonal />
              </a>
              <div className="contact-aside-bottom">
                <span>BASED IN INDIA</span>
                <a
                  href="https://www.linkedin.com/in/munna-kumar-65b981307"
                  target="_blank"
                  rel="noreferrer"
                >
                  FIND ME ON LINKEDIN <ArrowIcon diagonal />
                </a>
              </div>
            </div>
            <form
              className="contact-form reveal"
              onSubmit={handleContactSubmit}
              noValidate
              aria-busy={isSending}
            >
              <label>
                Full Name
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  onInput={(event) => event.currentTarget.setCustomValidity("")}
                />
              </label>
              <label>
                Email address
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  onInput={(event) => event.currentTarget.setCustomValidity("")}
                />
              </label>
              <label>
                Subject
                <input
                  name="subject"
                  type="text"
                  required
                  minLength={2}
                  onInput={(event) => event.currentTarget.setCustomValidity("")}
                />
              </label>
              <label>
                Message
                <textarea
                  name="message"
                  rows="4"
                  required
                  minLength={10}
                  onInput={(event) => event.currentTarget.setCustomValidity("")}
                />
              </label>
              <button
                className="button button-primary submit-button"
                type="submit"
                disabled={isSending}
              >
                {isSending ? "Sending…" : "Send message"} <ArrowIcon />
              </button>
              {contactStatus && (
                <p
                  className={`form-status form-status-${contactStatus.type}`}
                  role={contactStatus.type === "error" ? "alert" : "status"}
                  aria-live="polite"
                >
                  <span aria-hidden="true">
                    {contactStatus.type === "success" ? "✓" : "!"}
                  </span>
                  {contactStatus.message}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#home" aria-label="Back to top">
          MK<span>.</span>
        </a>
        <p>Thoughtful work. Honest progress.</p>
        <span>© {new Date().getFullYear()} Munna Kumar</span>
        <a className="back-top" href="#home">
          BACK TO TOP ↑
        </a>
      </footer>
    </div>
  );
}

export default App;
