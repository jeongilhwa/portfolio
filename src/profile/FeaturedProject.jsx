import { useLayoutEffect, useRef, useState } from 'react';
import OrbitalApp from '../orbital/OrbitalApp.jsx';

export default function FeaturedProject({ project, orbitalProjects, orbitalCore }) {
  const cardRef = useRef(null);
  const [intro, setIntro] = useState(null);

  useLayoutEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches || window.location.hash || document.hidden) return;

    const card = cardRef.current;
    const home = card.getBoundingClientRect();
    if (home.bottom <= 0 || home.top >= window.innerHeight) return;

    const viewport = document.documentElement;
    setIntro({
      '--intro-x': ((viewport.clientWidth - home.width) / 2 - home.left) + 'px',
      '--intro-y': ((viewport.clientHeight - home.height) / 2 - home.top) + 'px'
    });

    const events = new AbortController();
    const options = { signal: events.signal };
    const finish = () => {
      events.abort();
      setIntro(null);
    };
    function onCardAnimation(event) {
      if (event.target === card) finish();
    }
    card.addEventListener('animationend', onCardAnimation, options);
    card.addEventListener('animationcancel', onCardAnimation, options);
    for (const event of ['resize', 'scroll', 'pointerdown', 'keydown', 'pagehide']) {
      window.addEventListener(event, finish, { ...options, passive: true });
    }
    motion.addEventListener('change', finish, options);
    document.addEventListener('visibilitychange', finish, options);
    return () => events.abort();
  }, []);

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
