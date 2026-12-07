import {
  ArrowUpRight,
  Github,
  Image as ImageIcon,
} from 'lucide-react'
import type { Project } from '../data'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="case-study-card">
      <div className="case-study-visual">
        {project.screenshot ? (
          <img
            src={project.screenshot}
            alt={`${project.name} application screenshot`}
          />
        ) : (
          <div className="case-study-placeholder">
            <span className="placeholder-index">
              PROJECT / {project.number}
            </span>

            <strong>{project.name}</strong>

            <div className="placeholder-symbol">
              <ImageIcon size={30} strokeWidth={1.2} />
            </div>

            <span className="placeholder-notice">
              APPLICATION SCREENSHOT NOT PROVIDED
            </span>
          </div>
        )}

        <span className="case-study-visual-caption">
          {project.screenshot
            ? 'APPLICATION SCREENSHOT'
            : 'VISUAL PLACEHOLDER · NOT AN APPLICATION SCREENSHOT'}
        </span>
      </div>

      <div className="case-study-content">
        <div className="case-study-meta">
          <span className="case-study-category">
            {project.number} / {project.category}
          </span>

          <span className="case-study-status">
            <i />
            {project.status}
          </span>
        </div>

        <h3>{project.name}</h3>

        <p className="case-study-summary">{project.summary}</p>

        <div className="case-study-detail">
          <span>01 / THE PROBLEM</span>
          <p>{project.problem}</p>
        </div>

        <div className="case-study-detail">
          <span>02 / IMPLEMENTATION APPROACH</span>
          <p>{project.solution}</p>
        </div>

        <div className="case-study-detail">
          <span>03 / MY CONTRIBUTION</span>
          <p>{project.contribution}</p>
        </div>

        <div className="case-study-stack">
          <span className="stack-heading">TECHNOLOGY STACK</span>

          <div className="case-study-tags">
            {project.technologies.length > 0 ? (
              project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))
            ) : (
              <span className="stack-pending">
                Stack details pending verification
              </span>
            )}
          </div>
        </div>

        <div className="case-study-links">
          {project.repository ? (
            <a href={project.repository} target="_blank" rel="noreferrer">
              <Github size={16} />
              Repository
              <ArrowUpRight size={14} />
            </a>
          ) : (
            <span className="case-study-link-pending">
              Repository not published
            </span>
          )}

          {project.demo ? (
            <a href={project.demo} target="_blank" rel="noreferrer">
              {project.demoLabel || 'View project'}
              <ArrowUpRight size={15} />
            </a>
          ) : (
            <span className="case-study-link-pending">
              Demo unavailable
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
