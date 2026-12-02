import { useLayoutEffect } from 'react';
import FeaturedProject from './FeaturedProject.jsx';
import './profile.css';

function SiteHeader({ profile }) {
  return (
    <header className="masthead">
      <div className="page-width masthead-inner">
        <a className="byline" href="#projects">
          <img src={profile.portrait.src} width="42" height="42" alt="" />
          <span><strong>{profile.name}</strong><small>{profile.headline}</small></span>
        </a>
        <nav aria-label="주요 메뉴">
          <a href="#projects">프로젝트</a>
          <a href="#about">개발자 소개</a>
        </nav>
      </div>
    </header>
  );
}

function ProjectList({ projects }) {
  if (!projects.length) return null;
  return (
    <section className="other-projects">
      <h2>다른 프로젝트</h2>
      <ul>
        {projects.map(project => (
          <li key={project.id}>
            <div>
              <h3><a href={project.href}>{project.name}</a></h3>
              <p>{project.description}</p>
            </div>
            <div className="list-actions">
              <a href={project.href}>직접 실행 ↗</a>
              {project.sourceUrl && <a href={project.sourceUrl}>GitHub ↗</a>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Developer({ profile, skills }) {
  return (
    <section id="about" className="developer" aria-labelledby="about-title">
      <div className="developer-copy" id="profile">
        <h2 id="about-title">개발자 소개</h2>
        <p>{profile.about}</p>
        <a className="author-link" href={profile.githubUrl}>{profile.handle} <span aria-hidden="true">↗</span></a>
      </div>
      <div className="developer-tools" id="skills">
        <img className="developer-banner" {...profile.banner} />
        {skills.length > 0 && <ul className="skills-list" aria-label="기술 스택">
          {skills.map(skill => <li key={skill}>{skill}</li>)}
        </ul>}
      </div>
    </section>
  );
}

export default function ProfilePage({ data }) {
  const { profile, projects, skills, orbitalProjects, orbitalCore } = data;
  const [featured, ...others] = projects;

  useLayoutEffect(() => {
    document.title = profile.name + ' · 프로젝트 포트폴리오';
    const anchor = window.location.hash.slice(1);
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
  }, [profile.name]);

  return (
    <>
      <SiteHeader profile={profile} />
      <main className="page-width">
        {featured
          ? <FeaturedProject project={featured} orbitalProjects={orbitalProjects} orbitalCore={orbitalCore} />
          : <section id="projects" className="feature"><div><h1>프로젝트</h1><p>등록된 프로젝트가 없습니다.</p></div></section>}
        <ProjectList projects={others} />
        <Developer profile={profile} skills={skills} />
      </main>
    </>
  );
}
