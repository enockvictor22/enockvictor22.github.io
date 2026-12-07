import { useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Github,
  Globe2,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  MoveUpRight,
  X,
} from 'lucide-react'
import { education, experience, profile, projects, skillGroups } from './data'

const navItems = [
  ['About', '#about'],
  ['Projects', '#projects'],
  ['Capabilities', '#capabilities'],
  ['Background', '#background'],
  ['Contact', '#contact'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Enock Victor home" onClick={closeMenu}>
          <span className="brand-mark">EV.</span>
          <span className="brand-name">ENOCK VICTOR</span>
        </a>

        <button
          className="mobile-menu-toggle"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let's connect <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> SOFTWARE ENGINEERING · {profile.location.toUpperCase()}</div>
            <h1>Building technology<br /><span>that solves</span><br />real problems.</h1>
            <p className="hero-intro">
              I'm <strong>{profile.name}</strong>, a {profile.headline.toLowerCase()} {profile.descriptor.toLowerCase()} I’m interested in practical software, useful systems and thoughtful digital experiences.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight size={16} /></a>
            </div>
            <div className="hero-footnote"><span className="scroll-line" /> A little about how I think, build and grow.</div>
          </div>

          <div className="hero-art" aria-label="Abstract visual representing software systems">
            <div className="art-topline"><span>THINK</span><span>BUILD</span><span>REFINE</span></div>
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-core">
              <span className="core-small">ENOCK</span>
              <span className="core-monogram">EV<span>.</span></span>
              <span className="core-caption">BUILDER IN PROGRESS</span>
            </div>
            <div className="art-node node-one"><Code2 size={17} /><span>CODE</span></div>
            <div className="art-node node-two"><Globe2 size={17} /><span>SYSTEMS</span></div>
            <div className="art-node node-three"><ArrowDown size={17} /><span>LEARN</span></div>
            <div className="art-coordinate">06° 08' N<br />08° 08' E</div>
            <div className="art-index">FIG. 001 / CONTINUOUS DEVELOPMENT</div>
          </div>
        </section>

        <div className="ticker" aria-label="Areas of interest">
          <div className="ticker-track">
            {['FULL-STACK DEVELOPMENT', 'AI-NATIVE APPLICATIONS', 'WORKFLOW AUTOMATION', 'SOFTWARE SYSTEMS', 'PRODUCT THINKING', 'FULL-STACK DEVELOPMENT'].map((item, index) => (
              <span key={`${item}-${index}`}>{item}<i>✳</i></span>
            ))}
          </div>
        </div>

        <section className="section section-about" id="about">
          <div className="section-label"><span>01</span> / ABOUT</div>
          <div className="about-grid">
            <h2>Curiosity is useful.<br /><span>Building is better.</span></h2>
            <div className="about-content">
              <p className="lead">{profile.introduction}</p>
              <p>
                I’m especially interested in the space where engineering meets real operational needs: how people work, where processes break down, and how well-designed software can make those processes clearer and more effective.
              </p>
              <p>
                My direction is deliberate. I’m strengthening my foundations, learning through implementation and working towards the ability to design and build complete software products.
              </p>
              <a className="inline-link" href="#background">More about my background <ArrowRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <div>
              <div className="section-label"><span>02</span> / SELECTED WORK</div>
              <h2>Projects with a<br /><span>purpose behind them.</span></h2>
            </div>
            <p className="heading-aside">A selection of work and product explorations. Each case study will be expanded with verified implementation details.</p>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-visual">
                  <div className="visual-window">
                    <div className="window-bar"><span /><span /><span /><i>{project.number} / PROJECT</i></div>
                    <div className="visual-content">
                      <div className="visual-sidebar"><b>EV.</b><span /><span /><span /><span /></div>
                      <div className="visual-main">
                        <div className="visual-heading">{project.number === '01' ? 'Repair overview' : 'Event participants'}<small>PROJECT PREVIEW</small></div>
                        <div className="visual-stat-row"><i /><i /><i /></div>
                        <div className="visual-chart"><span /><span /><span /><span /><span /><span /><span /></div>
                        <div className="visual-lines"><i /><i /><i /></div>
                      </div>
                    </div>
                  </div>
                  <span className="visual-caption">CONCEPTUAL PROJECT VISUAL</span>
                </div>
                <div className="project-info">
                  <div className="project-meta"><span>{project.number} / {project.category}</span><span className="status">{project.status}</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.summary}</p>
                  <div className="project-detail">
                    <span>THE PROBLEM</span>
                    <p>{project.problem}</p>
                  </div>
                  <div className="project-detail">
                    <span>THE APPROACH</span>
                    <p>{project.solution}</p>
                  </div>
                  <div className="project-tags">
                    {project.technologies.length ? project.technologies.map((tech) => <span key={tech}>{tech}</span>) : <span>Technology stack to be verified</span>}
                  </div>
                  <div className="project-links">
                    {project.repository ? <a href={project.repository} target="_blank" rel="noreferrer">Repository <Github size={15} /></a> : <span className="pending-link">Repository link to add</span>}
                    {project.demo ? <a href={project.demo} target="_blank" rel="noreferrer">View project <ArrowUpRight size={15} /></a> : <span className="pending-link">Live demo to confirm</span>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section capabilities-section" id="capabilities">
          <div className="section-heading">
            <div>
              <div className="section-label"><span>03</span> / CAPABILITIES</div>
              <h2>Foundations first.<br /><span>Progress with purpose.</span></h2>
            </div>
            <p className="heading-aside">A transparent snapshot of my current technical direction. This section should evolve with demonstrated ability.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-top"><span>0{index + 1}</span><Code2 size={19} /></div>
                <h3>{group.title}</h3>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
                <p>{group.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section background-section" id="background">
          <div className="section-label"><span>04</span> / BACKGROUND</div>
          <div className="background-grid">
            <div>
              <h2>Learning, working<br /><span>and becoming.</span></h2>
              <p className="background-intro">The experiences behind my interest in building useful technology.</p>
            </div>
            <div className="timeline">
              <article className="timeline-item">
                <div className="timeline-icon"><GraduationCap size={19} /></div>
                <div><span className="timeline-period">EDUCATION</span><h3>{education.qualification}</h3><h4>{education.institution}</h4><p>{education.note}</p></div>
              </article>
              {experience.map((item) => (
                <article className="timeline-item" key={item.title}>
                  <div className="timeline-icon"><BriefcaseBusiness size={18} /></div>
                  <div><span className="timeline-period">{item.period.toUpperCase()}</span><h3>{item.title}</h3><h4>{item.organization}</h4><p>{item.description}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner">
            <div className="section-label"><span>05</span> / CONTACT</div>
            <h2>Have a problem<br />worth <span>solving?</span></h2>
            <p>I’m open to conversations with fellow builders, technology professionals and teams working on meaningful problems.</p>
            <div className="contact-actions">
              {profile.email ? <a className="button button-light" href={`mailto:${profile.email}`}>Send an email <Mail size={17} /></a> : <span className="contact-note">Professional email address to be added</span>}
              <a className="contact-social" href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub <MoveUpRight size={15} /></a>
              {profile.linkedin && <a className="contact-social" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <MoveUpRight size={15} /></a>}
            </div>
          </div>
          <div className="contact-decoration">EV<span>.</span></div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#home"><span className="brand-mark">EV.</span><span className="brand-name">ENOCK VICTOR</span></a>
        <span>Designed with intention. Built in progress.</span>
        <a href="#home" className="back-top">Back to top ↑</a>
        <span className="copyright">© {new Date().getFullYear()} Enock Victor</span>
      </footer>
    </div>
  )
}

export default App
