import { useEffect, useState } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  Menu,
  X,
} from 'lucide-react';
import '../styles/Homepage.css';

/* ------------------------------------------------------------------ */
/*  DATA                                                             */
/* ------------------------------------------------------------------ */

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/hanaaden', icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hana-aden-631345325', icon: Linkedin },
  { label: 'Email', href: 'mailto:hanaadenabdi@gmail.com', icon: Mail },
];

const STATS = [
  { label: 'Languages', value: '4 Spoken Languages (English, Somali, Arabic, Turkish)' },
  { label: 'Frontend', value: 'React.js, Next.js, TypeScript, Tailwind CSS' },
  { label: 'Backend', value: 'Node.js, Express, PostgreSQL, SQL' },
  { label: 'Specialties', value: 'Full-Stack Development, Mentorship, Administration' },
];

const EXPERIENCE = [
  {
    role: 'Frontend Developer',
    company: 'SpireX Foundation · Internship',
    period: 'Jul 2026 — Present',
    location: 'India · Remote',
    points: [
      'Developing and enhancing high-performance frontend interfaces with modern web technologies.',
      'Integrating AI-driven enhancements to optimize workflow efficiency and user engagement.',
    ],
  },
  {
    role: 'Mentor',
    company: 'Code the Dream · Seasonal',
    period: 'Jul 2026 — Present',
    location: 'Remote',
    points: [
      'Guiding student developers through React.js development concepts and best practices.',
      'Reviewing code, debugging frontend architectures, and fostering technical growth.',
    ],
  },
  {
    role: 'Full Stack Engineer',
    company: 'Kernelstack · Self-employed',
    period: 'May 2026 — Present',
    location: 'Remote',
    points: [
      'Architecting end-to-end web applications across the full developer stack.',
      'Designing database schemas, server APIs, and responsive client interfaces.',
    ],
  },
  {
    role: 'Junior Web Developer',
    company: 'SENOVARA · Part-time',
    period: 'Nov 2025 — Present',
    location: 'Kenya · Remote',
    points: [
      'Building production-ready user interfaces with strong focus on frontend responsive design.',
      'Collaborating with engineering teams to deploy performant web applications.',
    ],
  },
  {
    role: 'Affiliate Marketer',
    company: 'Digistore24 DACH · Full-time',
    period: 'Mar 2023 — Aug 2025',
    location: 'Somalia · Remote',
    points: [
      'Managed digital marketing strategies and affiliate growth channels.',
      'Analyzed campaign performance metrics to drive conversion optimization.',
    ],
  },
  {
    role: 'Administrative Assistant',
    company: 'British International College · Part-time',
    period: 'Jan 2024 — Jul 2025',
    location: 'Somalia · On-site',
    points: [
      'Handled institutional administration, logistics, and supervisory duties.',
      'Coordinated operational communication across campus departments.',
    ],
  },
];

const PROJECTS = [
  {
    fig: '01',
    title: 'Cleaning Service System',
    image: '/konso.png',
    description:
      'Service booking and management platform handling appointments, customer scheduling, cleaner assignments, and tracking income vs. operational expense records.',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL'],
    github: 'https://github.com/hanaaden',
  },
  {
    fig: '02',
    title: 'Ecommerce web app and its dashboards',
    image: '/xclassoc.png',
    description:
      'Full-featured ecommerce store platform with product catalog navigation, dynamic cart, order management, and responsive checkout.',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL'],
    github: 'https://github.com/hanaaden',
  },
  {
    fig: '03',
    title: 'Cargo Management System',
    image: '/hfb.png',
    description:
      'Comprehensive end-to-end cargo platform built collaboratively in a team setting. Features role-based team management, shipment tracking, inventory logistics, and integrated accounting modules for expense tracking.',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL'],
    github: 'https://github.com/hanaaden',
  },
];

const NAV_LINKS = ['About', 'Experience', 'Projects', 'Contact'];

/* ------------------------------------------------------------------ */
/*  NAV                                                              */
/* ------------------------------------------------------------------ */

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <a href="#top" className="nav__brand">
        Hana Aden
      </a>

      <nav className="nav__links">
        {NAV_LINKS.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`} className="nav__link">
            {link}
          </a>
        ))}
      </nav>

      <button
        className="nav__toggle"
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle menu"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <nav className="nav__mobile">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="nav__mobile-link"
              onClick={() => setOpen(false)}
            >
              {link}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  HERO                                                             */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__inner">
        <div className="hero__copy">
          <p className="hero__dwg">NO. 001 — INTRODUCTION</p>

          <h1 className="hero__name">
            Hana
            Aden
          </h1>

          <p className="hero__role">Full Stack Engineer</p>

          <p className="hero__tagline">
            I build modern web applications and mentor developers. Multilingual speaker fluent in 4 languages with experience across frontend design, AI integration, and full-stack development.
          </p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              View Projects
            </a>
            <a href="/Hana_Aden_Resume.pdf" className="btn btn--ghost">
              Résumé
            </a>
          </div>

          <div className="hero__socials">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social"
                aria-label={label}
              >
                <Icon size={17} />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="figure">
          <span className="figure__tick figure__tick--tl" />
          <span className="figure__tick figure__tick--tr" />
          <span className="figure__tick figure__tick--bl" />
          <span className="figure__tick figure__tick--br" />

          <img src="/me.png" alt="Hana Aden" className="figure__img" />

          <div className="figure__caption">
            <span>FIG. 01</span>
            <span>H. ADEN — REV. A</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  ABOUT                                                            */
/* ------------------------------------------------------------------ */

function About() {
  return (
    <section id="about" className="about">
      <div className="section-head">
        <p className="section-eyebrow">NO. 002 — BACKGROUND</p>
        <h2 className="section-title">
          Who is <span className="accent">Hana Aden</span>
        </h2>
      </div>

      <div className="about__grid">
        <div className="about__copy">
          <p>
            I'm a developer and tech mentor who focuses on building efficient, user-centered web applications. interned at SpireX Foundation and mentoring at Code the Dream, I actively build and help others master modern tech stacks.
          </p>
          <p>
            Fluent in 4 languages, I bring strong collaboration skills across remote teams worldwide, combining technical skills in React and full-stack development with a background in marketing and administration.
          </p>
          <blockquote className="about__quote">
            "Code isn't just about making things work — it's about making things last, we need human not tools as developera"
          </blockquote>
        </div>

        <div className="spec-table">
          {STATS.map((stat) => (
            <div key={stat.label} className="spec-row">
              <span className="spec-row__label">{stat.label}</span>
              <span className="spec-row__value">{stat.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  EXPERIENCE                                                       */
/* ------------------------------------------------------------------ */

function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="section-head">
        <p className="section-eyebrow"> NO. 003 — TIMELINE</p>
        <h2 className="section-title">
          Work <span className="accent">Experience</span>
        </h2>
      </div>

      <div className="ruler">
        {EXPERIENCE.map((job, i) => (
          <div key={i} className="ruler__item">
            <div className="ruler__mark">
              <span className="ruler__period">{job.period}</span>
            </div>
            <div className="ruler__content">
              <h3 className="ruler__role">{job.role}</h3>
              <p className="ruler__company">
                {job.company} {job.location && <span className="ruler__location">· {job.location}</span>}
              </p>
              <ul className="ruler__points">
                {job.points.map((point, j) => (
                  <li key={j}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  PROJECTS                                                         */
/* ------------------------------------------------------------------ */

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="section-head">
        <p className="section-eyebrow"> NO. 004 — SELECTED WORK</p>
        <h2 className="section-title">
          Featured <span className="accent">Projects</span>
        </h2>
      </div>

      <div className="projects__grid">
        {PROJECTS.map((project) => (
          <article key={project.title} className="project-card">
            <span className="project-card__fig">FIG. {project.fig}</span>
            <h3 className="project-card__title">{project.title}</h3>

            <div className="project-card__img-wrapper">
              <img
                src={project.image}
                alt={`${project.title} Screenshot`}
                className="project-card__img"
              />
            </div>

            <p className="project-card__desc">{project.description}</p>

            <div className="project-card__tech">
              {project.tech.map((tag) => (
                <span key={tag} className="project-card__tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="project-card__links">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card__link"
              >
                GitHub
              </a>
          
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CONTACT / FOOTER                                                 */
/* ------------------------------------------------------------------ */

function Contact() {
  const year = new Date().getFullYear();

  return (
    <section id="contact" className="contact">
      <div className="contact__inner">
        <p className="section-eyebrow">NO. 005 — GET IN TOUCH</p>
        <h2 className="contact__title">
          Let's build something <span className="accent">worth shipping</span>.
        </h2>
        <p className="contact__copy">
          Open to frontend, full-stack, and software engineering opportunities. Email is the best way to reach me.
        </p>

        <a href="mailto:hanaadenabdi@gmail.com" className="btn btn--primary">
          hanaadenabdi@gmail.com
        </a>
      </div>

      <footer className="title-block">
        <div className="title-block__cell">
          <span>NAME</span>
          <strong>Hana Aden</strong>
        </div>
        <div className="title-block__cell">
          <span>PRIMARY ROLE</span>
          <strong>Frontend / Full Stack Engineer</strong>
        </div>
        <div className="title-block__cell">
          <span>LANGUAGES</span>
          <strong>4 Languages Spoken</strong>
        </div>
        <div className="title-block__cell">
          <span>YEAR</span>
          <strong>{year}</strong>
        </div>
      </footer>
    </section>
  );
}

export default function Homepage() {
  return (
    <div className="app">
      <Nav />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Contact />
    </div>
  );
}