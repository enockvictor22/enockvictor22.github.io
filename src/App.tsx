import { useEffect, useState } from 'react'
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
  const [activeSection, setActiveSection] = useState('')

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]')

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id)
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0, 0.15, 0.3, 0.5, 0.75],
      }
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Enock Victor home" onClick={closeMenu}>
          <span className="brand-mark">EV.</span>
          <span className="brand-name">Enock Victor</span>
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
          {navItems.map(([label, href]) => {
            const sectionId = href.slice(1)

            return (
              <a
                key={label}
                href={href}
                onClick={closeMenu}
                className={activeSection === sectionId ? 'is-active' : ''}
                aria-current={activeSection === sectionId ? 'location' : undefined}
              >
                {label}
              </a>
            )
          })}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let's Connect <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              SOFTWARE ENGINEERING
              <span className="eyebrow-divider">/</span>
              BUILDING WITH PURPOSE
            </div>

            <h1>
              Engineering useful solutions for <span>real-world problems.</span>
            </h1>

            <p className="hero-intro">
              I'm <strong>Enock Victor</strong>, a software engineer developing
              towards AI-native full-stack engineering. I build practical
              software, explore useful systems and learn by turning problems
              into working products.
            </p>

            <div className="hero-actions">
              <a className="button button-dark" href="#projects">
                Explore Projects <ArrowUpRight size={17} />
              </a>

              <a
                className="hero-secondary"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} />
                GitHub Profile
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="hero-footnote">
              <span className="scroll-line" />
              Learning through implementation. Building with intention.
            </div>
          </div>

          <div
            className="engineering-panel"
            role="img"
            aria-label="Engineering identity illustration showing Enock Victor at the centre of connected code, systems and product thinking concepts"
          >
            <div className="engineering-panel-top">
              <span>ENGINEERING / 001</span>
              <span className="panel-status">
                <i />
                IN DEVELOPMENT
              </span>
            </div>

            <div className="engineering-grid">
              <div className="engineering-line line-horizontal" />
              <div className="engineering-line line-vertical" />

              <div className="engineering-orbit orbit-outer" />
              <div className="engineering-orbit orbit-inner" />

              <div className="engineering-node engineering-node-code">
                <Code2 size={19} />
                <span>CODE</span>
                <small>Implementation</small>
              </div>

              <div className="engineering-node engineering-node-systems">
                <Globe2 size={19} />
                <span>SYSTEMS</span>
                <small>Architecture</small>
              </div>

              <div className="engineering-node engineering-node-product">
                <ArrowDown size={19} />
                <span>PRODUCT</span>
                <small>Problem solving</small>
              </div>

              <div className="engineering-core">
                <span className="engineering-core-label">ENOCK VICTOR</span>
                <strong>EV<span>.</span></strong>
                <span className="engineering-core-caption">
                  SOFTWARE ENGINEERING
                </span>
              </div>

              <span className="engineering-coordinate coordinate-one">01 / BUILD</span>
              <span className="engineering-coordinate coordinate-two">02 / LEARN</span>
              <span className="engineering-coordinate coordinate-three">03 / REFINE</span>
            </div>

            <div className="engineering-panel-bottom">
              <span>THINK IN SYSTEMS</span>
              <span>BUILD USEFUL THINGS</span>
            </div>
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
      <div className="section-label"><span>03</span> / TECHNICAL CAPABILITIES</div>
      <h2>Building the<br /><span>engineering foundations.</span></h2>
    </div>
    <p className="heading-aside">
      An honest view of the technologies I use, the skills I am developing
      and the engineering problems I want to explore.
    </p>
  </div>

  <div className="capability-grid">
    {skillGroups.map((group) => (
      <article className="capability-card" key={group.title}>
        <div className="capability-card-top">
          <span>{group.number}</span>
          <Code2 size={19} />
        </div>

        <h3>{group.title}</h3>

        {group.items.length > 0 ? (
          <ul className="capability-items">
            {group.items.map((item) => (
              <li key={item.name}>
                <span>{item.name}</span>
                <small>{item.status}</small>
              </li>
            ))}
          </ul>
        ) : (
          <div className="capability-empty">
            <span>Area under development</span>
          </div>
        )}

        <p className="capability-note">{group.note}</p>
      </article>
    ))}
  </div>

  <div className="capability-footnote">
    <span className="capability-footnote-dot" />
    Skills are presented according to current use and learning status, not
    self-assigned proficiency scores.
  </div>
</section>

<section className="section background-section" id="background">
  <div className="section-label"><span>04</span> / PROFESSIONAL BACKGROUND</div>

  <div className="background-grid">
    <div className="background-heading">
      <h2>Learning, working<br /><span>and becoming.</span></h2>
      <p className="background-intro">
        My academic foundation and professional experience form part of
        the perspective I bring to technology and problem-solving.
      </p>
    </div>

    <div className="background-records">
      <article className="background-entry education-entry">
        <div className="background-entry-icon">
          <GraduationCap size={20} />
        </div>

        <div className="background-entry-content">
          <span className="background-entry-label">EDUCATION</span>
          <h3>{education.qualification}</h3>
          <h4>{education.institution}</h4>
          <p>{education.note}</p>
        </div>

        <span className="background-entry-index">01</span>
      </article>

      <div className="experience-heading">
        <span>PROFESSIONAL EXPERIENCE</span>
        <div />
      </div>

      <div className="experience-timeline">
        {experience.map((item, index) => (
          <article className="experience-entry" key={item.title}>
            <div className="experience-marker">
              <BriefcaseBusiness size={18} />
            </div>

            <div className="experience-entry-content">
              <span className="background-entry-label">{item.period}</span>
              <h3>{item.title}</h3>
              <h4>{item.organization}</h4>
              <p>{item.description}</p>
            </div>

            <span className="background-entry-index">
              {String(index + 2).padStart(2, '0')}
            </span>
          </article>
        ))}
      </div>
    </div>
  </div>
</section>

<section className="contact-section" id="contact">
          <div className="contact-inner">
            <div className="section-label"><span>05</span> / CONTACT</div>
            <h2>Have a problem<br />worth <span>solving?</span></h2>
            <p>I’m open to conversations with fellow builders, technology professionals and teams working on meaningful problems.</p>
            <div className="contact-actions">
              {profile.email && (
                <a className="button button-light" href={`mailto:${profile.email}`}>
                  Send an email <Mail size={17} />
                </a>
              )}
              {profile.github && (
                <a className="contact-social" href={profile.github} target="_blank" rel="noopener noreferrer">
                  <Github size={18} /> GitHub <MoveUpRight size={15} />
                </a>
              )}
              {profile.linkedin && (
                <a className="contact-social" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin size={18} /> LinkedIn <MoveUpRight size={15} />
                </a>
              )}
            </div>
          </div>
          <div className="contact-decoration" aria-hidden="true">EV<span>.</span></div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#home" aria-label="Enock Victor, back to home">
          <span className="brand-mark">EV.</span>
          <span className="brand-name">Enock Victor</span>
        </a>

        <span className="footer-tagline">Designed with intention. Built in progress.</span>

        <nav className="footer-links" aria-label="Professional links">
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          )}
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          )}
          <a href="#home" className="back-top">Back to top ↑</a>
        </nav>

        <span className="copyright">© {new Date().getFullYear()} Enock Victor</span>
      </footer>
    </div>
  )
}

export default App
