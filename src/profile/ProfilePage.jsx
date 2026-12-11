import { useLayoutEffect, useState } from 'react';
import LinkedInProfile from './LinkedInProfile.jsx';
import './profile.css';
import './linkedin.css';

const showcases = [
  {
    id: 'stackatlas', number: '01', name: 'StackAtlas', type: 'WEB / EXPLORATION',
    lead: '기술을 비교하고, 구성을 눈으로 확인하는 실험실.',
    problem: '기술 정보와 화면 배치 실험이 흩어져 있어 조합을 비교하고 재사용하기 어려웠습니다.',
    action: '기술 카탈로그와 비교 화면, HTML 레이아웃 실험실, 다른 웹페이지에서 쓸 수 있는 그래프 모듈을 구성했습니다.',
    decision: '그래프를 별도 앱 없이 기존 웹페이지에 복사해 사용할 수 있도록 HTML 예제·JS·CSS 파일로 분리했습니다.',
    role: '요구 범위와 배포 단위를 결정하고 구현 결과를 검토했습니다. Codex가 수행한 구현이 포함됩니다.',
    stack: ['React', 'TypeScript', 'ASP.NET Core', 'PostgreSQL'],
    visual: 'atlas'
  },
  {
    id: 'devtools', number: '02', name: 'CodexCliDevelopMode', type: 'WINDOWS / AI TOOL',
    lead: '개발 작업 공간에서 대화를 이어 가고, 기능 초안을 검토하는 도구.',
    problem: 'AI 작업 흐름을 개발 도구 안에서 이어 가면서 요청 상태와 변경 내용을 함께 살펴볼 필요가 있었습니다.',
    action: 'App Server 요청·응답 연결, 스레드 재개·중단, 승인 실패 후 재시도, 편집 중인 기능 초안 검토와 적용 흐름을 구현하고 확인했습니다.',
    decision: '재사용할 채팅 제어 계층을 먼저 분리하고 실제 채팅 경로를 전환하는 순서를 정했습니다.',
    role: '모듈 경계와 전환 시점을 결정했습니다. 구현·테스트·커밋에는 AI 작업이 포함됩니다.',
    stack: ['C# / .NET 10', 'MAUI Blazor Hybrid', 'WebView2', 'JSON-RPC'],
    visual: 'desk', orbitalId: 'devtools'
  },
  {
    id: 'mind-journal', number: '03', name: 'Mind-Journal', type: 'WEB / DATA',
    lead: '기록 데이터의 관계와 실행 조건을 함께 설계한 웹 앱.',
    problem: '데이터 관계와 배포 환경의 실행 여부만으로는 외부에서 실제 접속 가능한지 알기 어려웠습니다.',
    action: '관계와 예시를 설계 문서에서 먼저 확인하고 스키마·고유 제약·컨테이너 상태 점검을 구성했습니다.',
    decision: '앱이 기동된 상태와 외부에서 접속 가능한 상태를 구분해 검증해야 한다는 조건을 정리했습니다.',
    role: '설계 문서, 가입·로그인 요구, 목표 장치와 접속 조건을 정했습니다. AI가 파일 수정·빌드·DB 확인을 수행했습니다.',
    stack: ['.NET', 'PostgreSQL', 'Docker Compose', 'ARM64'],
    visual: 'journal'
  }
];

function ViewSwitch({ linkedin }) {
  const url = new URL(window.location.href);
  url.hash = '';
  if (linkedin) url.searchParams.delete('view');
  else url.searchParams.set('view', 'linkedin');
  return <a className="view-switch" href={url.pathname + url.search}>{linkedin ? '프로젝트 화면' : '프로필 보기'}</a>;
}

function ProjectVisual({ project }) {
  return <div className={`project-art project-art--${project.visual}`} role="img" aria-label={`${project.name}을 표현한 개념 일러스트`}>
    <div className="art-topline"><span>{project.type}</span><span>개념 일러스트 · 실제 화면 캡처 아님</span></div>
    {project.visual === 'atlas' && <div className="atlas-diagram"><span className="atlas-node atlas-node--one">REACT</span><span className="atlas-node atlas-node--two">API</span><span className="atlas-node atlas-node--three">DATA</span><span className="atlas-node atlas-node--four">LAYOUT</span><div className="atlas-center">Stack<br />Atlas</div></div>}
    {project.visual === 'desk' && <div className="desk-window"><div className="desk-bar"><i /><i /><i /><span>WORKSPACE / THREAD 01</span></div><div className="desk-body"><div className="desk-rail"><b>01</b><b>02</b><b>03</b></div><div className="desk-lines"><span /><span /><span /><span /><div className="desk-prompt">› &nbsp; resume thread_01</div></div></div></div>}
    {project.visual === 'journal' && <div className="journal-scene"><div className="journal-sheet"><small>ENTRY / 01</small><strong>Mind<br />Journal</strong><span /><span /><span /></div><div className="journal-disc" /></div>}
    <div className="art-bottomline"><span>SELECTED PROJECT</span><span>EXPLORE THE WORK ↓</span></div>
  </div>;
}

function ProjectExplorer() {
  const [selectedId, setSelectedId] = useState(showcases[0].id);
  const project = showcases.find(item => item.id === selectedId) ?? showcases[0];
  const orbitalHref = `./orbital-portfolio.html?project=${encodeURIComponent(project.orbitalId ?? project.id)}`;
  return <section className="project-explorer" id="projects" aria-labelledby="projects-title">
    <div className="explorer-heading"><p className="kicker">Selected projects / 2026</p><h1 id="projects-title">무엇을 만들고,<br /><em>어떻게 결정했는가.</em></h1><p>화면과 구조를 먼저 살펴보고, 프로젝트 안에서 내 역할과 판단을 읽을 수 있습니다.</p></div>
    <div className="explorer-grid">
      <div className="project-selector" role="group" aria-label="프로젝트 선택">
        {showcases.map(item => <button key={item.id} type="button" className={`project-option${item.id === project.id ? ' is-active' : ''}`} onClick={() => setSelectedId(item.id)} aria-pressed={item.id === project.id} aria-controls="project-details"><span className="option-number">{item.number} / {item.type}</span><strong>{item.name}</strong><span className="option-arrow" aria-hidden="true">↗</span></button>)}
        <a className="orbital-index-link" href="./orbital-portfolio.html">전체 프로젝트를 Orbital로 탐색 <span aria-hidden="true">↗</span></a>
      </div>
      <div className="project-focus" id="project-details" key={project.id} aria-live="polite" aria-atomic="true">
        <ProjectVisual project={project} />
        <div className="focus-content"><div className="focus-title"><span>{project.type}</span><h2>{project.name}</h2></div><p className="focus-lead">{project.lead}</p>
          <div className="focus-facts"><div><h3>문제</h3><p>{project.problem}</p></div><div><h3>실제 동작</h3><p>{project.action}</p></div><div><h3>기술적 판단</h3><p>{project.decision}</p></div><div><h3>개인 역할</h3><p>{project.role}</p></div></div>
          <div className="focus-footer"><ul aria-label="기술 스택">{project.stack.map(item => <li key={item}>{item}</li>)}</ul><a href={orbitalHref}>미리보기 · 상세 보기 <span aria-hidden="true">↗</span></a></div>
        </div>
      </div>
    </div>
  </section>;
}

function WorkCase({ workCase }) {
  return <section className="work-case" id="case" aria-labelledby="case-title"><div className="work-case-heading"><p className="kicker">Professional experience</p><h2 id="case-title">실무에서는, 여러 흐름을 하나로 연결했습니다.</h2><p>{workCase.intro}</p></div><div className="work-case-detail"><span className="case-index">CASE / COMMERCE SYSTEMS</span><h3>{workCase.title}</h3><p>{workCase.summary}</p><ul>{workCase.details.map(detail => <li key={detail}>{detail}</li>)}</ul></div></section>;
}

function Developer({ profile, skills }) {
  return <section id="about" className="developer" aria-labelledby="about-title"><div className="developer-copy"><p className="kicker">About the developer</p><h2 id="about-title">정일화</h2><p>{profile.about}</p><a className="author-link" href={profile.githubUrl}>GitHub에서 더 보기 ↗</a></div><div className="developer-tools">{skills.length > 0 && <ul className="skills-list" aria-label="기술 스택">{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>}</div></section>;
}

export default function ProfilePage({ data }) {
  const { profile, skills, workCase } = data;
  const linkedin = new URLSearchParams(window.location.search).get('view') === 'linkedin';
  useLayoutEffect(() => {
    document.title = (profile.portfolioTitle ?? profile.name) + (linkedin ? ' · 개발자 프로필' : '');
    const anchor = window.location.hash.slice(1);
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
  }, [profile.portfolioTitle, profile.name, linkedin]);
  if (linkedin) return <LinkedInProfile data={data} viewSwitch={<ViewSwitch linkedin />} />;
  return <><header className="masthead"><div className="page-width masthead-inner"><a className="byline" href="#top"><span className="brand-mark">JI<span>·</span></span><span><strong>{profile.portfolioTitle ?? profile.name}</strong><small>Software developer / Selected work</small></span></a><nav aria-label="주요 메뉴"><a href="#projects">프로젝트</a><a href="#case">실무 사례</a><a href="#about">소개</a></nav><ViewSwitch linkedin={false} /></div></header><main className="page-width" id="top"><ProjectExplorer /><WorkCase workCase={workCase} /><Developer profile={profile} skills={skills} /></main><footer className="site-footer page-width"><span>JEONG ILHWA / PORTFOLIO</span><a href="#top">맨 위로 ↑</a></footer></>;
}
