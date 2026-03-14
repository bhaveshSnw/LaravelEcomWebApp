import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const NAV_LINKS = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'];

const SKILLS = {
  'Languages': ['PHP', 'Python', 'JavaScript', 'HTML5', 'CSS3'],
  'Frameworks': ['React.js', 'Node.js', 'CodeIgniter 4', 'Laravel', 'Bootstrap'],
  'Databases': ['MySQL', 'PostgreSQL', 'Query Optimization', 'Schema Design'],
  'Tools & DevOps': ['RESTful API', 'Git/GitHub', 'Postman', 'Burp Suite', 'Jira'],
  'Soft Skills': ['Problem Solving', 'Team Collaboration', 'Client Communication', 'End-to-End Delivery'],
};

const PROJECTS = [
  {
    name: 'IoT-Max',
    subtitle: 'IoT Device Management System',
    tech: ['PHP', 'MySQL', 'JavaScript', 'Shell Scripts'],
    color: '#00d4ff',
    icon: '📡',
    points: [
      'Designed and optimized database schemas, views, triggers, and CRUD operations',
      'Implemented real-time monitoring scripts and alert systems',
      'Integrated email notifications and two-factor authentication (2FA) via email OTP',
      'Built firmware management module for remote firmware updates on IoT devices',
      'Developed license management system to track and enforce device licensing',
      'Implemented SD-WAN usage graphs and VPN aggregator gateway management',
    ],
  },
  {
    name: 'STMS',
    subtitle: 'Smart Tower Monitoring System',
    tech: ['Laravel', 'MySQL'],
    color: '#ff6b35',
    icon: '🗼',
    points: [
      'Developed flexible alerting system with email grouping and real-time monitoring APIs',
      'Implemented configurable notification settings for efficient alarm distribution',
      'Built customizable system for scalable and dynamic notification management',
    ],
  },
  {
    name: 'Indio Cloud',
    subtitle: 'Network Access Management Platform',
    tech: ['PHP', 'MySQL', 'JavaScript'],
    color: '#a855f7',
    icon: '☁️',
    points: [
      'Implemented secure user authentication via email-based OTP and password reset',
      'Refactored Super Admin UI with improved UX and robust ACL mechanisms',
      'Redesigned and migrated 11 legacy captive portals to unified modern UI',
      'Strengthened ACL system and Super Admin management',
    ],
  },
  {
    name: 'Indio Connect',
    subtitle: 'Rural Internet Distribution Platform',
    tech: ['PHP', 'MySQL', 'CodeIgniter 4'],
    color: '#10b981',
    icon: '🌐',
    points: [
      'Built and enhanced voucher & data pack distribution system',
      'Worked on FundooTV CMS integration enabling content-based services',
      'Improved revenue reports and transaction modules for rural internet access',
    ],
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);
  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };
  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-brand" onClick={() => scrollTo('about')}>
        <span className="brand-dot"></span>
        <span>Bhavesh<span className="brand-accent">.</span></span>
      </div>
      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span className={menuOpen ? 'open' : ''}></span>
        <span className={menuOpen ? 'open' : ''}></span>
        <span className={menuOpen ? 'open' : ''}></span>
      </button>
      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {NAV_LINKS.map(link => (
          <li key={link}>
            <button className={active === link.toLowerCase() ? 'active' : ''} onClick={() => scrollTo(link)}>
              {link}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Hero() {
  const [typed, setTyped] = useState('');
  const roles = ['Software Developer', 'Full Stack Engineer', 'Backend Specialist', 'IoT Systems Builder'];
  const roleRef = useRef(0);
  const charRef = useRef(0);
  const deletingRef = useRef(false);

  useEffect(() => {
    const roles = ['Software Developer', 'Full Stack Engineer', 'Backend Specialist', 'IoT Systems Builder'];
    const tick = () => {
      const current = roles[roleRef.current];
      if (!deletingRef.current) {
        setTyped(current.slice(0, charRef.current + 1));
        charRef.current++;
        if (charRef.current === current.length) {
          deletingRef.current = true;
          setTimeout(tick, 1800);
          return;
        }
      } else {
        setTyped(current.slice(0, charRef.current - 1));
        charRef.current--;
        if (charRef.current === 0) {
          deletingRef.current = false;
          roleRef.current = (roleRef.current + 1) % roles.length;
        }
      }
      setTimeout(tick, deletingRef.current ? 55 : 90);
    };
    const t = setTimeout(tick, 500);
    return () => clearTimeout(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  
  return (
    <section id="about" className="hero">
      <div className="hero-bg">
        <div className="grid-lines"></div>
        <div className="glow-orb orb1"></div>
        <div className="glow-orb orb2"></div>
        <div className="glow-orb orb3"></div>
      </div>
      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            Available for opportunities
          </div>
          <h1 className="hero-name">
            Bhavesh<br />
            <span className="name-outline">Sonawane</span>
          </h1>
          <div className="hero-role">
            <span className="role-prefix">I'm a </span>
            <span className="role-typed">{typed}<span className="cursor">|</span></span>
          </div>
          <p className="hero-summary">
            Dedicated software engineer with <strong>3+ years</strong> of experience crafting dynamic, 
            scalable server-side applications. Passionate about building systems that solve real-world 
            problems — from IoT device management to rural internet distribution.
          </p>
          <div className="hero-actions">
            <a href="mailto:bhaveshsonawane572@gmail.com" className="btn-primary">
              <span>Get in Touch</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
            <button className="btn-secondary" onClick={() => document.getElementById('experience').scrollIntoView({ behavior: 'smooth' })}>
              View Work
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat"><span className="stat-num">3+</span><span className="stat-label">Years Exp.</span></div>
            <div className="stat-divider"></div>
            <div className="stat"><span className="stat-num">4</span><span className="stat-label">Major Projects</span></div>
            <div className="stat-divider"></div>
            <div className="stat"><span className="stat-num">10+</span><span className="stat-label">Technologies</span></div>
          </div>
        </div>
        <div className="hero-image-wrap">
          <div className="image-ring ring1"></div>
          <div className="image-ring ring2"></div>
          <div className="image-ring ring3"></div>
          <div className="hero-img-container">
            <img src="/bhavesh.jpg" alt="Bhavesh Sonawane" className="hero-img" />
            <div className="img-overlay"></div>
          </div>
          <div className="float-badge badge-php">PHP</div>
          <div className="float-badge badge-react">React</div>
          <div className="float-badge badge-node">Node.js</div>
          <div className="float-badge badge-iot">IoT</div>
        </div>
      </div>
      <div className="scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
}

function Skills() {
  const [ref, inView] = useInView();
  return (
    <section id="skills" className="section skills-section" ref={ref}>
      <div className="section-header">
        <span className="section-label">What I work with</span>
        <h2>Technical <span className="accent">Skills</span></h2>
      </div>
      <div className={`skills-grid ${inView ? 'animate-in' : ''}`}>
        {Object.entries(SKILLS).map(([cat, items], i) => (
          <div className="skill-card" key={cat} style={{ '--delay': `${i * 0.1}s` }}>
            <div className="skill-card-header">
              <span className="skill-cat-label">{cat}</span>
            </div>
            <div className="skill-tags">
              {items.map(s => <span className="skill-tag" key={s}>{s}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  const [ref, inView] = useInView();
  return (
    <section id="experience" className="section exp-section" ref={ref}>
      <div className="section-header">
        <span className="section-label">Where I've worked</span>
        <h2>Work <span className="accent">Experience</span></h2>
      </div>
      <div className={`exp-card ${inView ? 'animate-in' : ''}`}>
        <div className="exp-left">
          <div className="company-logo">IN</div>
          <div className="exp-line"></div>
        </div>
        <div className="exp-right">
          <div className="exp-header">
            <div>
              <h3 className="exp-role">Software Developer</h3>
              <span className="exp-company">Indio Networks Pvt Ltd.</span>
            </div>
            <div className="exp-meta">
              <span className="exp-date">Feb 2023 – Present</span>
              <span className="exp-location">📍 Pune, Maharashtra</span>
            </div>
          </div>
          <p className="exp-desc">
            Building robust, scalable platforms for IoT device management, network access control, 
            and rural internet distribution. Working across the full stack to deliver end-to-end 
            product features in a fast-paced product environment.
          </p>
          <div className="exp-highlights">
            <div className="highlight"><span className="h-icon">🔐</span>Implemented 2FA & secure OTP authentication systems</div>
            <div className="highlight"><span className="h-icon">📊</span>Built real-time monitoring dashboards & alert systems</div>
            <div className="highlight"><span className="h-icon">🔄</span>Migrated 11 legacy portals to unified modern UI</div>
            <div className="highlight"><span className="h-icon">📦</span>Developed firmware & license management modules</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [active, setActive] = useState(null);
  const [ref, inView] = useInView();
  return (
    <section id="projects" className="section projects-section" ref={ref}>
      <div className="section-header">
        <span className="section-label">Things I've built</span>
        <h2>Featured <span className="accent">Projects</span></h2>
      </div>
      <div className={`projects-grid ${inView ? 'animate-in' : ''}`}>
        {PROJECTS.map((p, i) => (
          <div
            className={`project-card ${active === i ? 'expanded' : ''}`}
            key={p.name}
            style={{ '--accent': p.color, '--delay': `${i * 0.12}s` }}
            onClick={() => setActive(active === i ? null : i)}
          >
            <div className="project-top">
              <span className="project-icon">{p.icon}</span>
              <div className="project-info">
                <h3 className="project-name">{p.name}</h3>
                <p className="project-subtitle">{p.subtitle}</p>
              </div>
              <div className="project-arrow">{active === i ? '−' : '+'}</div>
            </div>
            <div className="project-tech">
              {p.tech.map(t => <span className="tech-chip" key={t}>{t}</span>)}
            </div>
            {active === i && (
              <ul className="project-points">
                {p.points.map((pt, j) => <li key={j}><span className="point-dot" style={{ background: p.color }}></span>{pt}</li>)}
              </ul>
            )}
            <div className="card-glow"></div>
          </div>
        ))}
      </div>
      <p className="projects-hint">Click any card to expand details</p>
    </section>
  );
}

function Education() {
  const [ref, inView] = useInView();
  return (
    <section id="education" className="section edu-section" ref={ref}>
      <div className="section-header">
        <span className="section-label">Academic background</span>
        <h2>My <span className="accent">Education</span></h2>
      </div>
      <div className={`edu-card ${inView ? 'animate-in' : ''}`}>
        <div className="edu-icon">🎓</div>
        <div className="edu-content">
          <h3>Bachelor of Computer Science (BCS)</h3>
          <p className="edu-college">MSG College of Arts, Commerce and Science, Malegaon (Nashik)</p>
          <p className="edu-uni">Savitribai Phule Pune University</p>
          <div className="edu-meta">
            <span className="edu-year">📅 2019 – 2022</span>
            <span className="edu-cgpa">⭐ CGPA: 7.43</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [ref, inView] = useInView();
  return (
    <section id="contact" className="section contact-section" ref={ref}>
      <div className={`contact-inner ${inView ? 'animate-in' : ''}`}>
        <div className="section-header">
          <span className="section-label">Let's talk</span>
          <h2>Get In <span className="accent">Touch</span></h2>
        </div>
        <p className="contact-desc">
          I'm always open to exciting opportunities, collaborations, or just a friendly chat about tech.
          Feel free to reach out — I'll get back to you promptly!
        </p>
        <div className="contact-cards">
          <a href="mailto:bhaveshsonawane572@gmail.com" className="contact-card">
            <span className="cc-icon">✉️</span>
            <div>
              <span className="cc-label">Email</span>
              <span className="cc-value">bhaveshsonawane572@gmail.com</span>
            </div>
          </a>
          <a href="tel:+919172067740" className="contact-card">
            <span className="cc-icon">📱</span>
            <div>
              <span className="cc-label">Phone</span>
              <span className="cc-value">+91 9172067740</span>
            </div>
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="contact-card">
            <span className="cc-icon">💼</span>
            <div>
              <span className="cc-label">LinkedIn</span>
              <span className="cc-value">Connect with me</span>
            </div>
          </a>
          <div className="contact-card">
            <span className="cc-icon">📍</span>
            <div>
              <span className="cc-label">Location</span>
              <span className="cc-value">Pune, Maharashtra, India</span>
            </div>
          </div>
        </div>
        <a href="mailto:bhaveshsonawane572@gmail.com" className="btn-primary contact-btn">
          <span>Send a Message</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-brand">Bhavesh Sonawane</span>
        <span className="footer-copy">© 2025 · Built with React · Designed with ❤️</span>
      </div>
    </footer>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState('about');
  useEffect(() => {
    const handler = () => {
      const sections = NAV_LINKS.map(l => l.toLowerCase());
      for (let s of sections.reverse()) {
        const el = document.getElementById(s);
        if (el && window.scrollY >= el.offsetTop - 120) { setActiveSection(s); break; }
      }
    };
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);
  return (
    <div className="App">
      <Navbar active={activeSection} />
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}