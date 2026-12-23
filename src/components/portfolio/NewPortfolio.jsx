import { createElement, useEffect, useState } from 'react';
import {
  FaArrowDown,
  FaArrowRight,
  FaEnvelope,
  FaGithub,
  FaGitAlt,
  FaLinkedinIn,
  FaNodeJs,
  FaReact,
  FaVuejs,
  FaYoutube,
} from 'react-icons/fa';
import { SiGodotengine, SiUnity, SiUpwork } from 'react-icons/si';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

const SOCIALS = [
  { label: 'LinkedIn', href: 'https://pe.linkedin.com/in/melissahuertadev', icon: FaLinkedinIn },
  { label: 'GitHub', href: 'https://github.com/melissahuertadev', icon: FaGithub },
  { label: 'Upwork', href: 'https://www.upwork.com/freelancers/~0110481d17c5064595', icon: SiUpwork },
  { label: 'Email', href: 'mailto:melissahuerta.dev@gmail.com', icon: FaEnvelope },
];

const STACK = [
  { name: 'Vue', icon: FaVuejs },
  { name: 'React', icon: FaReact },
  { name: 'Node.js', icon: FaNodeJs },
  { name: 'Godot', icon: SiGodotengine },
  { name: 'Unity', icon: SiUnity },
  { name: 'Git', icon: FaGitAlt },
];

const CATEGORIES = ['Web', 'Games', 'Showcase'];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="new-header">
      <a className="wordmark" href="#hero" aria-label="Melissa Huerta, home">
        MH<span>.</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((value) => !value)}
      >
        <span />
        <span />
      </button>
      <nav className={menuOpen ? 'new-nav is-open' : 'new-nav'} aria-label="Main navigation">
        {NAV_ITEMS.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
        ))}
        <a className="version-link" href="/v2026" onClick={closeMenu}>v. 2026</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="new-hero" id="hero">
      <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
      <div className="hero-content reveal">
        <p className="eyebrow"><span /> Software developer · Lima, Peru</p>
        <h1>Melissa<br /><em>Huerta</em></h1>
        <p className="hero-intro">
          I create thoughtful digital experiences at the intersection of
          <strong> code, games and human stories.</strong>
        </p>
        <div className="hero-actions">
          <a className="primary-action" href="#projects">Explore my work <FaArrowRight /></a>
          <a className="text-action" href="#about">A little about me <FaArrowDown /></a>
        </div>
      </div>
      <div className="hero-side-note" aria-hidden="true">Portfolio · 2027</div>
      <div className="hero-socials" aria-label="Social links">
        {SOCIALS.map(({ label, href, icon }) => (
          <a key={label} href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer" aria-label={label}>
            {createElement(icon)}
          </a>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="new-section about-section" id="about">
      <div className="section-heading reveal">
        <span className="section-number">01</span>
        <p>About me</p>
      </div>
      <div className="about-grid">
        <div className="portrait-wrap reveal">
          <div className="portrait-frame">
            <img src="/assets/profile.png" alt="Melissa Huerta" />
          </div>
          <span className="portrait-caption">Software developer.<br />Game creator.</span>
        </div>
        <div className="about-copy reveal">
          <p className="about-lead">
            I build applications and games that connect people and spark creativity.
          </p>
          <div className="about-details">
            <p>
              I’m a Software Developer and Game Creator who enjoys transforming ideas
              into useful, playful and memorable experiences.
            </p>
            <p>
              I’m always exploring new technologies, learning continuously and finding
              thoughtful ways to bring code and creativity together.
            </p>
          </div>
          <a className="inline-link" href="#contact">Let’s create something <FaArrowRight /></a>
        </div>
      </div>
    </section>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => event.key === 'Escape' && onClose();
    document.body.classList.add('modal-open');
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="project-modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close project details">×</button>
        <div className="modal-media">
          {project.category === 'Showcase' ? (
            <iframe src={project.embedLink} title={project.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
          ) : (
            <img src={project.image} alt="" />
          )}
        </div>
        <div className="modal-copy">
          <p className="project-category">{project.category}</p>
          <h3 id="modal-title">{project.title}</h3>
          <div className="modal-description" dangerouslySetInnerHTML={{ __html: project.long_description }} />
          <div className="modal-actions">
            <a className="primary-action" href={project.link} target="_blank" rel="noreferrer">
              {project.category === 'Showcase' ? <FaYoutube /> : <FaArrowRight />}
              {project.category === 'Showcase' ? 'View playlist' : 'Visit project'}
            </a>
            {project.codeLink && <a className="text-action" href={project.codeLink} target="_blank" rel="noreferrer"><FaGithub /> See code</a>}
          </div>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const [projects, setProjects] = useState([]);
  const [category, setCategory] = useState('Web');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    fetch('/data/projects.json')
      .then((response) => response.json())
      .then(setProjects)
      .catch((error) => console.error('Error loading projects:', error));
  }, []);

  const filteredProjects = projects.filter((project) => project.category === category);

  return (
    <section className="new-section projects-section" id="projects">
      <div className="section-heading reveal">
        <span className="section-number">02</span>
        <p>Selected work</p>
      </div>
      <div className="projects-top reveal">
        <h2>Ideas shaped<br />into experiences.</h2>
        <div className="category-tabs" role="tablist" aria-label="Project categories">
          {CATEGORIES.map((item) => (
            <button key={item} type="button" className={category === item ? 'is-active' : ''} onClick={() => setCategory(item)}>{item}</button>
          ))}
        </div>
      </div>
      <div className="projects-grid">
        {filteredProjects.map((project, index) => (
          <article className="project-card" key={project.id}>
            <button className="project-image" type="button" onClick={() => setSelectedProject(project)} aria-label={`View ${project.title}`}>
              <img src={project.image} alt="" />
              <span>{String(index + 1).padStart(2, '0')}</span>
            </button>
            <div className="project-info">
              <div>
                <p className="project-category">{project.category} · {project.stack.join(' / ')}</p>
                <h3>{project.title}</h3>
              </div>
              <button type="button" className="round-action" onClick={() => setSelectedProject(project)} aria-label={`Open ${project.title} details`}><FaArrowRight /></button>
            </div>
          </article>
        ))}
      </div>
      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
}

function TechStack() {
  return (
    <section className="new-section stack-section" id="stack">
      <div className="section-heading reveal">
        <span className="section-number">03</span>
        <p>Tech stack</p>
      </div>
      <div className="stack-intro reveal">
        <h2>Tools I use to<br /><em>make ideas real.</em></h2>
        <p>A focused toolkit, always evolving with every new challenge.</p>
      </div>
      <div className="stack-list">
        {STACK.map(({ name, icon }, index) => (
          <div className="stack-item reveal" key={name}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            {createElement(icon)}
            <strong>{name}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="section-heading reveal">
        <span className="section-number">04</span>
        <p>Contact</p>
      </div>
      <div className="contact-copy reveal">
        <p>Have an idea in mind?</p>
        <h2>Let’s make<br /><em>something meaningful.</em></h2>
        <a className="contact-email" href="mailto:melissahuerta.dev@gmail.com">melissahuerta.dev@gmail.com <FaArrowRight /></a>
      </div>
      <div className="contact-socials reveal">
        {SOCIALS.map(({ label, href, icon }) => (
          <a key={label} href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
            {createElement(icon)}<span>{label}</span><FaArrowRight className="social-arrow" />
          </a>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="new-footer">
      <p>© {new Date().getFullYear()} Melissa Huerta</p>
      <p>Made with <span>♥</span> in Peru</p>
      <a href="/v2026">View portfolio v. 2026</a>
    </footer>
  );
}

function NewPortfolio() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="new-portfolio">
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <TechStack />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default NewPortfolio;
