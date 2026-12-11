import { useLayoutEffect, useState } from 'react';
import LinkedInProfile from './LinkedInProfile.jsx';
import './profile.css';
import './linkedin.css';

const showcases = [
  {
    id: 'devtools', number: '01', name: 'CodexCliDevelopMode', type: 'WINDOWS / AI TOOL',
    lead: '개발 작업 공간에서 대화를 이어 가고, 기능 초안을 검토하는 도구.',
    problem: 'AI 작업 흐름을 개발 도구 안에서 이어 가면서 요청 상태와 변경 내용을 함께 살펴볼 필요가 있었습니다.',
    action: 'App Server 요청·응답 연결, 스레드 재개·중단, 승인 실패 후 재시도, 편집 중인 기능 초안 검토와 적용 흐름을 구현하고 확인했습니다.',
    decision: '재사용할 채팅 제어 계층을 먼저 분리하고 실제 채팅 경로를 전환하는 순서를 정했습니다.',
    role: '모듈 경계와 전환 시점을 결정했습니다. 구현·테스트·커밋에는 AI 작업이 포함됩니다.',
    stack: ['C# / .NET 10', 'MAUI Blazor Hybrid', 'WebView2', 'JSON-RPC'],
    visual: 'desk'
  },
  {
    id: 'stackatlas', number: '02', name: 'StackAtlas', type: 'WEB / EXPLORATION',
    lead: '기술을 비교하고, 구성을 눈으로 확인하는 실험실.',
    problem: '기술 정보와 화면 배치 실험이 흩어져 있어 조합을 비교하고 재사용하기 어려웠습니다.',
    action: '기술 카탈로그와 비교 화면, HTML 레이아웃 실험실, 다른 웹페이지에서 쓸 수 있는 그래프 모듈을 구성했습니다.',
    decision: '그래프를 별도 앱 없이 기존 웹페이지에 복사해 사용할 수 있도록 HTML 예제·JS·CSS 파일로 분리했습니다.',
    role: '요구 범위와 배포 단위를 결정하고 구현 결과를 검토했습니다. Codex가 수행한 구현이 포함됩니다.',
    stack: ['React', 'TypeScript', 'ASP.NET Core', 'PostgreSQL'],
    visual: 'atlas'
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
    <div className="art-topline"><span>{project.type}</span><span>개념도 · 실제 화면 아님</span></div>
    {project.visual === 'atlas' && <div className="atlas-diagram"><span className="atlas-node atlas-node--one">REACT</span><span className="atlas-node atlas-node--two">API</span><span className="atlas-node atlas-node--three">DATA</span><span className="atlas-node atlas-node--four">LAYOUT</span><div className="atlas-center">Stack<br />Atlas</div></div>}
    {project.visual === 'desk' && <div className="desk-window"><div className="desk-bar"><i /><i /><i /><span>WORKSPACE / THREAD 01</span></div><div className="desk-body"><div className="desk-rail"><b>01</b><b>02</b><b>03</b></div><div className="desk-lines"><span /><span /><span /><span /><div className="desk-prompt">› &nbsp; resume thread_01</div></div></div></div>}
    {project.visual === 'journal' && <div className="journal-scene"><div className="journal-sheet"><small>ENTRY / 01</small><strong>Mind<br />Journal</strong><span /><span /><span /></div><div className="journal-disc" /></div>}
    <div className="art-bottomline"><span>SELECTED PROJECT</span><span>EXPLORE THE WORK ↓</span></div>
  </div>;
}

function ProjectExplorer() {
  const [selectedId, setSelectedId] = useState(showcases[0].id);
  const project = showcases.find(item => item.id === selectedId) ?? showcases[0];
  return <section className="project-explorer" id="projects" aria-labelledby="projects-title">
    <div className="explorer-heading"><p className="kicker">Selected projects</p><h2 id="projects-title">개인 프로젝트</h2><p>해결하려던 문제와 설계 판단, 직접 맡은 역할을 살펴보세요.</p></div>
    <div className="explorer-grid">
      <div className="project-selector" role="group" aria-label="프로젝트 선택">
        {showcases.map(item => <button key={item.id} type="button" className={`project-option${item.id === project.id ? ' is-active' : ''}`} onClick={() => setSelectedId(item.id)} aria-pressed={item.id === project.id} aria-controls="project-details"><span className="option-number">{item.number} / {item.type}</span><strong>{item.name}</strong><span className="option-arrow" aria-hidden="true">↗</span></button>)}
      </div>
      <div className="project-focus" id="project-details" key={project.id} aria-live="polite" aria-atomic="true">
        <div className="focus-content"><div className="focus-title"><span>{project.type}</span><h2>{project.name}</h2></div><p className="focus-lead">{project.lead}</p>
          <div className="focus-facts"><div><h3>해결할 문제</h3><p>{project.problem}</p></div><div><h3>설계와 내 역할</h3><p>{project.decision} {project.role}</p></div><div><h3>구현 내용</h3><p>{project.action}</p></div></div>
          <div className="focus-footer"><ul aria-label="기술 스택">{project.stack.map(item => <li key={item}>{item}</li>)}</ul></div>
        </div>
        <ProjectVisual project={project} />
      </div>
    </div>
    <a className="orbital-index-link" href="./orbital-portfolio.html">프로젝트 맵으로 탐색 <span aria-hidden="true">↗</span></a>
  </section>;
}

const caseSteps = [
  {
    id: 'collect', number: '01', title: '주문 수집',
    input: ['판매 채널의 주문 응답', 'JSON · XML · HTML 형식'],
    output: ['조회한 주문 정보', '채널별 응답 내용 확인'],
    consideration: 'HTTP 요청과 응답 형식을 분석하고, 비동기 조회의 동시성과 요청 간격을 제어했습니다.'
  },
  {
    id: 'mapping', number: '02', title: '데이터 매핑',
    input: ['채널 A: 주문 · 상품 정보', '채널 B: 주문 · 배송 정보'],
    output: ['내부 주문 모델', '주문 · 상품 · 배송 정보 연결'],
    consideration: '채널마다 다른 데이터를 내부 업무 모델에 맞추되 기존 호출 방식과 모델 호환성을 고려했습니다.'
  },
  {
    id: 'delivery', number: '03', title: '배송 처리',
    input: ['내부 배송 정보', '채널별 배송 입력 업무'],
    output: ['배송 입력 작업', '반복 입력 자동화'],
    consideration: '배송 입력 자동화와 WebView2 연동을 적용하고 공급처별 코드를 분리했습니다.'
  }
];

function WorkCase({ workCase }) {
  const [selectedStep, setSelectedStep] = useState('mapping');
  const step = caseSteps.find(item => item.id === selectedStep);
  return <section className="work-case" id="case" aria-labelledby="case-title">
    <div className="work-case-heading"><p className="kicker">Professional experience</p><h2 id="case-title">{workCase.title}</h2><p>{workCase.summary}</p><p className="case-scope">{workCase.scope}</p></div>
    <div className="work-case-detail">
      <p className="case-index">ORDER → MAPPING → DELIVERY</p>
      <div className="case-steps" role="group" aria-label="판매 채널 연동 단계">
        {caseSteps.map(item => <button key={item.id} type="button" className={`case-step${item.id === selectedStep ? ' is-active' : ''}`} aria-pressed={item.id === selectedStep} aria-controls="case-step-panel" onClick={() => setSelectedStep(item.id)}><span>{item.number}</span><strong>{item.title}</strong><span className="case-step-state">{item.id === selectedStep ? '선택됨' : '보기'}</span></button>)}
      </div>
      <div className="case-step-panel" id="case-step-panel" aria-live="polite" aria-atomic="true">
        <div className="case-panel-heading"><h3>{step.number} {step.title}</h3><span>실무 흐름을 재구성한 예시 · 가상 데이터</span></div>
        <div className="case-example"><div><h4>가상 입력</h4>{step.input.map(line => <p key={line}>{line}</p>)}</div><span className="case-flow-arrow" aria-hidden="true">→</span><div><h4>가상 출력</h4>{step.output.map(line => <p key={line}>{line}</p>)}</div></div>
        <p className="case-consideration"><strong>이 단계에서 고려한 점</strong>{step.consideration}</p>
      </div>
    </div>
  </section>;
}

function Developer({ profile, skills }) {
  return <section id="about" className="developer" aria-labelledby="about-title"><div className="developer-copy"><p className="kicker">About the developer</p><h2 id="about-title">정일화</h2><p>{profile.about}</p><a className="author-link" href={profile.githubUrl}>GitHub에서 더 보기 ↗</a></div><div className="developer-tools">{skills.length > 0 && <ul className="skills-list" aria-label="기술 스택">{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>}</div></section>;
}

function Introduction({ profile }) {
  return <section className="home-intro" aria-labelledby="home-title">
    <p className="kicker">C# / .NET · Windows application</p>
    <h1 id="home-title">판매 채널의 주문·배송 흐름을 연결한 C#/.NET 개발자, 정일화입니다.</h1>
    <div className="intro-bottom"><p>전자상거래 통합 관리용 Windows 앱을 개발·유지보수하며, 외부 주문 데이터 매핑과 배송 입력 자동화를 다뤘습니다.</p><div className="intro-actions"><a className="launch" href="#case">판매 채널 연동 사례 보기 <span aria-hidden="true">↓</span></a><a className="source-link" href={profile.githubUrl}>GitHub <span aria-hidden="true">↗</span></a></div></div>
  </section>;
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
  return <><header className="masthead"><div className="page-width masthead-inner"><a className="byline" href="#top"><span className="brand-mark">JI<span>·</span></span><span><strong>{profile.portfolioTitle ?? profile.name}</strong><small>Software developer / Selected work</small></span></a><nav aria-label="주요 메뉴"><a href="#case">실무 사례</a><a href="#projects">프로젝트</a><a href="#about">소개</a></nav><ViewSwitch linkedin={false} /></div></header><main className="page-width" id="top"><Introduction profile={profile} /><WorkCase workCase={workCase} /><ProjectExplorer /><Developer profile={profile} skills={skills} /></main><footer className="site-footer page-width"><span>JEONG ILHWA / PORTFOLIO</span><a href="#top">맨 위로 ↑</a></footer></>;
}
