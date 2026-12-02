import { useLayoutEffect } from 'react';
import ProfileCard from './ProfileCard.jsx';
import './profile.css';

const sections = [
  { id: 'about', title: '소개' },
  { id: 'projects', title: '프로젝트' },
  { id: 'skills', title: '기술 스택', navLabel: '기술' }
];

function ProfileHeader({ profile }) {
  return (
    <header className="topbar">
      <div className="wrap">
        <a className="brand" href="#profile">
          <span className="monogram" aria-hidden="true">{profile.monogram}</span>
          {profile.name}
        </a>
        <nav aria-label="프로필 메뉴">
          {sections.map(({ id, title, navLabel }) => (
            <a href={'#' + id} key={id}>{navLabel ?? title}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function ProfileSection({ id, title, children }) {
  return (
    <section className="panel section" id={id} aria-labelledby={id + '-title'}>
      <h2 id={id + '-title'}>{title}</h2>
      {children}
    </section>
  );
}

export function ProjectLink({ project }) {
  return (
    <a className="project" href={project.href}>
      <span className="orbit" aria-hidden="true"><i /></span>
      <span>
        <strong>{project.name}</strong>
        <small>{project.description}</small>
      </span>
      <span className="arrow" aria-hidden="true">→</span>
    </a>
  );
}

export default function ProfilePage({ data }) {
  const { profile, projects, skills } = data;

  useLayoutEffect(() => {
    document.title = profile.name + ' · 개발자 프로필';
    const anchor = window.location.hash.slice(1);
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
  }, [profile.name]);

  return (
    <>
      <ProfileHeader profile={profile} />
      <main className="wrap">
        <ProfileCard profile={profile} />
        <div className="cards">
          <div className="column">
            <ProfileSection id="about" title="소개"><p>{profile.about}</p></ProfileSection>
            <ProfileSection id="projects" title="프로젝트">
              {projects.length ? projects.map(project => (
                <ProjectLink key={project.id} project={project} />
              )) : <p>등록된 프로젝트가 없습니다.</p>}
            </ProfileSection>
          </div>
          <ProfileSection id="skills" title="기술 스택">
            {skills.length ? (
              <ul className="tags" aria-label="사용 기술">
                {skills.map(skill => <li key={skill}>{skill}</li>)}
              </ul>
            ) : <p>등록된 기술이 없습니다.</p>}
          </ProfileSection>
        </div>
      </main>
    </>
  );
}
