import { useEffect, useRef, useState } from 'react';
import AddProjectDialog from './AddProjectDialog';
import ProjectPreview from './ProjectPreview';
import './orbital.css';

export default function OrbitalApp({ projects, core }) {
  const [added, setAdded] = useState([]);
  const [replay, setReplay] = useState(0);
  const [selection, setSelection] = useState(null);
  const [adding, setAdding] = useState(false);
  const hoverTimer = useRef(null);
  const orbitSettled = useRef(false);
  const trigger = useRef(null);
  const allProjects = [...projects, ...added];

  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  function open(project, button, pinned) {
    clearTimeout(hoverTimer.current);
    trigger.current = button;
    setSelection({ project, pinned });
  }

  function closePreview() {
    if (selection?.pinned) trigger.current?.focus({ preventScroll: true });
    setSelection(null);
  }

  function replayOrbit() {
    clearTimeout(hoverTimer.current);
    orbitSettled.current = false;
    setSelection(null);
    setReplay(value => value + 1);
  }

  function addProject(project) {
    setAdded(items => [...items, project]);
    setAdding(false);
    replayOrbit();
  }

  return (
    <main className="orbital">
      <header>
        <span>INTERACTIVE DEVELOPER PORTFOLIO</span>
        <button id="replay" onClick={replayOrbit}>↻ Replay</button>
      </header>
      <div className="stage" id="stage" onPointerLeave={() => {
        clearTimeout(hoverTimer.current);
        if (!selection?.pinned) setSelection(null);
      }}>
        <div key={replay} id="nodes" className={allProjects.length > 8 ? 'dense' : ''}>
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
                onPointerEnter={event => {
                  if (event.pointerType !== 'mouse' || selection || !orbitSettled.current) return;
                  const button = event.currentTarget;
                  clearTimeout(hoverTimer.current);
                  hoverTimer.current = setTimeout(() => open(project, button, false), 240);
                }}
                onPointerLeave={() => clearTimeout(hoverTimer.current)}
                onClick={event => open(project, event.currentTarget, true)}>
                <span className="node-label"><b>{project.icon}</b><span>{project.name}</span></span>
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
      <footer>
        <span id="count">{allProjects.length} PROJECTS</span>
        <button id="add" disabled={allProjects.length >= 12} onClick={() => {
          clearTimeout(hoverTimer.current);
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
