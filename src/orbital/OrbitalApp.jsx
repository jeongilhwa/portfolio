import { useEffect, useRef, useState } from 'react';
import AddProjectDialog from './AddProjectDialog';
import ProjectPreview from './ProjectPreview';
import './orbital.css';

export default function OrbitalApp({ projects, core, title, embedded = false }) {
  const [added, setAdded] = useState([]);
  const [replay, setReplay] = useState(0);
  const [selection, setSelection] = useState(null);
  const [adding, setAdding] = useState(false);
  const hoverTimer = useRef(null);
  const lastHover = useRef(null);
  const orbitSettled = useRef(false);
  const trigger = useRef(null);
  const allProjects = [...projects, ...added];

  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  useEffect(() => {
    if (embedded) return;
    const requestedId = new URLSearchParams(window.location.search).get('project');
    const project = projects.find(item => item.id === requestedId);
    if (project) setSelection({ project, pinned: true });
  }, [embedded, projects]);

  function open(project, button, pinned) {
    cancelHover();
    trigger.current = button;
    setSelection({ project, pinned });
  }

  function closePreview() {
    if (selection?.pinned) trigger.current?.focus({ preventScroll: true });
    setSelection(null);
  }

  function replayOrbit() {
    cancelHover();
    orbitSettled.current = false;
    setSelection(null);
    setReplay(value => value + 1);
  }

  function addProject(project) {
    setAdded(items => [...items, project]);
    setAdding(false);
    replayOrbit();
  }

  function queuePreview(event, project) {
    if (event.pointerType !== 'mouse' || selection || (!embedded && !orbitSettled.current)) return;
    const button = event.currentTarget;
    // A closing modal can expose the same button under a stationary pointer.
    // Wait for actual pointer movement before starting another preview.
    const { clientX: x, clientY: y } = event;
    if (embedded && !event.movementX && !event.movementY &&
        lastHover.current?.button === button && lastHover.current.x === x && lastHover.current.y === y) return;
    lastHover.current = { button, x, y };
    if (hoverTimer.current !== null) return;
    hoverTimer.current = setTimeout(() => {
      hoverTimer.current = null;
      open(project, button, false);
    }, 240);
  }

  function cancelHover() {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
  }

  const stage = (
    <div className="stage" id={embedded ? undefined : 'stage'} onPointerLeave={() => {
      cancelHover();
      if (!embedded && !selection?.pinned) setSelection(null);
    }}>
      <div key={replay} id={embedded ? undefined : 'nodes'} className={allProjects.length > 8 ? 'nodes dense' : 'nodes'}>
        {allProjects.map((project, index) => (
          <div key={project.id} className="ray" onAnimationEnd={event => {
            if (event.animationName === 'orbit-spread' && index === allProjects.length - 1) {
              orbitSettled.current = true;
            }
          }} style={{
            '--angle': (index * 360 / allProjects.length - 90) + 'deg',
            '--delay': index * 65 + 'ms'
          }}>
            <button className="node" aria-label={project.name}
              onFocus={() => { if (selection) setSelection(null); }}
              onPointerEnter={embedded ? undefined : event => queuePreview(event, project)}
              onPointerMove={embedded ? event => queuePreview(event, project) : undefined}
              onPointerLeave={cancelHover}
              onClick={event => open(project, event.currentTarget, true)}>
              {project.previewImage
                ? <img className="node-photo" src={project.previewImage.src} alt="" />
                : <b aria-hidden="true">{project.icon}</b>}
              <span className="node-label">{project.name}</span>
            </button>
          </div>
        ))}
      </div>
      <div className="core">
        <small>{core?.role}</small><strong>{core?.title || 'Portfolio'}</strong><small>{core?.stack}</small>
      </div>
      {!allProjects.length && <p className="empty">등록된 프로젝트가 없습니다.</p>}
      {selection && <ProjectPreview key={selection.project.id} project={selection.project}
        trigger={trigger.current} onClose={closePreview}
        onPin={() => setSelection({ ...selection, pinned: true })} />}
    </div>
  );

  if (embedded) return <div className="orbital orbital-embedded">{stage}</div>;

  return (
    <main className="orbital">
      <header>
        <a href="./index.html">← 프로젝트 인덱스</a>
        <span>{title}</span>
        <button id="replay" onClick={replayOrbit}>↻ Replay</button>
      </header>
      {stage}
      <footer>
        <span id="count">{allProjects.length} PROJECTS</span>
        <button id="add" disabled={allProjects.length >= 12} onClick={() => {
          cancelHover();
          setSelection(null);
          setAdding(true);
        }}>＋ Add Project</button>
        <span>HOVER → PREVIEW · CLICK → DETAILS</span>
      </footer>
      <p className="hint">예시 프로젝트는 샘플 화면을 표시합니다. 실제 URL을 추가하면 iframe으로 로드합니다. 사이트의 보안 정책에 따라 삽입이 차단될 수 있습니다.</p>
      {adding && <AddProjectDialog onAdd={addProject} onClose={() => setAdding(false)} />}
    </main>
  );
}
