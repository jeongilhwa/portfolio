import useCardArrival from './useCardArrival.js';
import OrbitalApp from '../orbital/OrbitalApp.jsx';

export default function FeaturedProject({ project, orbitalProjects, orbitalCore }) {
  const { cardRef, intro } = useCardArrival();
  const hasOrbit = project.preview === 'orbital';
  return (
    <>
      {intro && <div className="profile-backdrop" aria-hidden="true" />}
      <section
        id="projects"
        className={'feature' + (hasOrbit ? ' with-preview' : '') + (intro ? ' arriving' : '')}
        aria-labelledby="featured-name"
        ref={cardRef}
        style={intro}
      >
        <div className="feature-copy">
          <p className="kicker">Featured project</p>
          <h1 id="featured-name">{project.name}</h1>
          <p className="feature-description">{project.description}</p>
          {project.technologies?.length > 0 && (
            <ul className="project-tech" aria-label="프로젝트 기술">
              {project.technologies.map(tech => <li key={tech}>{tech}</li>)}
            </ul>
          )}
          <div className="feature-actions">
            <a className="launch" href={project.href}>직접 실행 <span aria-hidden="true">↗</span></a>
            {project.sourceUrl && <a className="source-link" href={project.sourceUrl}>GitHub <span aria-hidden="true">↗</span></a>}
          </div>
        </div>
        {hasOrbit && (
          <figure className="live-preview" aria-label={project.name + ' 미리보기'}>
            <OrbitalApp embedded projects={orbitalProjects} core={orbitalCore} />
          </figure>
        )}
      </section>
    </>
  );
}
