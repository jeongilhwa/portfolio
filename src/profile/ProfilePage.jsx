import { useLayoutEffect } from 'react';
import FeaturedProject from './FeaturedProject.jsx';
import LinkedInProfile from './LinkedInProfile.jsx';
import './profile.css';
import './linkedin.css';

function ViewSwitch({ linkedin }) {
  const otherView = new URL(window.location.href);
  otherView.hash = '';
  if (linkedin) otherView.searchParams.delete('view');
  else otherView.searchParams.set('view', 'linkedin');
  return (
    <a className="view-switch" href={otherView.pathname + otherView.search}>
      {linkedin ? '프로젝트 스타일' : '링크드인 스타일'}
    </a>
  );
}

function SiteHeader({ profile }) {
  return (
    <header className="masthead">
      <div className="page-width masthead-inner">
        <a className="byline" href="#top">
          <img src={profile.portrait.src} width="42" height="42" alt="" />
          <span><strong>{profile.portfolioTitle ?? profile.name}</strong><small>{profile.headline}</small></span>
        </a>
        <nav aria-label="주요 메뉴">
          <a href="#case">실무 사례</a>
          <a href="#projects">프로젝트</a>
          <a href="#about">개발자 소개</a>
        </nav>
        <ViewSwitch linkedin={false} />
      </div>
    </header>
  );
}

function ProjectList({ projects, title = '개인 프로젝트', id }) {
  return (
    <section className="other-projects" id={id}>
      <h2>{title}</h2>
      {!projects.length && <p>등록된 프로젝트가 없습니다.</p>}
      <ul>
        {projects.map(project => (
          <li key={project.id}>
            <div>
              <h3><a href={project.href}>{project.name}</a></h3>
              <p>{project.description}</p>
            </div>
            <div className="list-actions">
              <a href={project.href}>탐색하기 ↗</a>
              {project.sourceUrl && <a href={project.sourceUrl}>GitHub ↗</a>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function WorkCase({ workCase }) {
  return (
    <section className="work-case" id="case" aria-labelledby="case-title">
      <div className="work-case-heading">
        <p className="kicker">Professional experience</p>
        <h2 id="case-title">{workCase.title}</h2>
        <p>{workCase.summary}</p>
      </div>
      <div className="work-case-detail">
        <h3>수행 내용</h3>
        <ul>{workCase.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
      </div>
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
  const { profile, projects, skills, workCase } = data;
  const orbital = projects.find(project => project.id === 'orbital-portfolio');
  const linkedin = new URLSearchParams(window.location.search).get('view') === 'linkedin';

  useLayoutEffect(() => {
    document.title = (profile.portfolioTitle ?? profile.name) + (linkedin ? ' · 개발자 프로필' : '');
    const anchor = window.location.hash.slice(1);
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
  }, [profile.portfolioTitle, profile.name, linkedin]);

  if (linkedin) return <LinkedInProfile data={data} viewSwitch={<ViewSwitch linkedin />} />;

  return (
    <>
      <SiteHeader profile={profile} />
      <main className="page-width" id="top">
        <FeaturedProject profile={profile} workCase={workCase} orbitalHref={orbital?.href} />
        <WorkCase workCase={workCase} />
        <ProjectList projects={projects} id="projects" />
        <Developer profile={profile} skills={skills} />
      </main>
    </>
  );
}
