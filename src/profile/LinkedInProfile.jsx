import useCardArrival from './useCardArrival.js';

function ProfileImage({ className, image }) {
  const { src, alt, width, height } = image;
  return <img className={className} src={src} alt={alt} width={width} height={height} />;
}

function ProfileCard({ profile }) {
  const { cardRef, intro } = useCardArrival();
  return (
    <>
      {intro && <div className="profile-backdrop" aria-hidden="true" />}
      <section
        id="profile"
        className={'profile panel' + (intro ? ' arriving' : '')}
        aria-labelledby="name"
        ref={cardRef}
        style={intro}
      >
        <div className="profile-content">
          <ProfileImage className="banner" image={profile.banner} />
          <div className="identity">
            <ProfileImage className="portrait" image={profile.portrait} />
            <div className="identity-row">
              <div>
                <h1 id="name">{profile.name}</h1>
                <p className="headline">{profile.headline}</p>
                <p className="handle">{profile.handle}</p>
              </div>
              <div className="actions">
                <a className="button primary" href={profile.githubUrl}>
                  GitHub 프로필 <span aria-hidden="true">↗</span>
                </a>
                <a className="button" href="#case">실무 사례 보기</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const sections = [
  { id: 'about', title: '소개' },
  { id: 'case', title: '실무 사례' },
  { id: 'projects', title: '프로젝트' },
  { id: 'skills', title: '기술 스택', navLabel: '기술' }
];

function ProfileHeader({ profile, viewSwitch }) {
  return (
    <header className="topbar">
      <div className="wrap">
        <a className="brand" href="#profile">
          <span className="monogram" aria-hidden="true">{profile.monogram}</span>
          {profile.portfolioTitle ?? profile.name}
        </a>
        <nav aria-label="프로필 메뉴">
          {sections.map(({ id, title, navLabel }) => (
            <a href={'#' + id} key={id}>{navLabel ?? title}</a>
          ))}
        </nav>
        {viewSwitch}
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

function ProjectLink({ project }) {
  const technologies = (project.tech ?? [])
    .map(item => typeof item === 'string' ? item : item.name)
    .filter(Boolean);

  return (
    <a className="project" href={`./orbital-portfolio.html?project=${encodeURIComponent(project.id)}`}>
      <span className={'orbit' + (project.previewImage ? ' has-image' : '')} aria-hidden="true">
        {project.previewImage
          ? <img src={project.previewImage.src} alt="" />
          : <i />}
      </span>
      <span>
        <strong>{project.name}</strong>
        <small className="project-kind">{project.kind === 'example' ? '예시 프로젝트' : '개인 프로젝트'}</small>
        <small>{project.category} · {project.desc}</small>
        {technologies.length > 0 && <small className="project-tech">{technologies.join(' · ')}</small>}
      </span>
      <span className="arrow" aria-hidden="true">→</span>
    </a>
  );
}

export default function LinkedInProfile({ data, viewSwitch }) {
  const { profile, orbitalProjects, skills, workCase } = data;
  const projects = orbitalProjects.filter(project => project.kind !== 'profile');

  return (
    <div className="linkedin-view">
      <ProfileHeader profile={profile} viewSwitch={viewSwitch} />
      <main className="wrap">
        <ProfileCard profile={profile} />
        <div className="cards">
          <div className="column">
            <ProfileSection id="about" title="소개"><p>{profile.about}</p></ProfileSection>
            <ProfileSection id="case" title="실무 사례">
              <h3>{workCase.title}</h3>
              <p>{workCase.summary}</p>
              <ul className="case-details">{workCase.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
            </ProfileSection>
            <ProfileSection id="projects" title="개인 프로젝트와 예시">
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
    </div>
  );
}
