import { useEffect, useLayoutEffect, useRef, useState } from 'react';

function webUrl(value) {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

function ProjectLink({ href }) {
  if (!href) return <span>미등록 (예시)</span>;
  return <a href={href} target="_blank" rel="noopener noreferrer">{href}</a>;
}

export default function ProjectPreview({ project, trigger, onPin, onClose }) {
  const [details, setDetails] = useState(false);
  const [closing, setClosing] = useState(false);
  const preview = useRef(null);
  const closeButton = useRef(null);
  const frontButton = useRef(null);
  const backButton = useRef(null);
  const site = webUrl(project.url);
  const git = webUrl(project.git);

  useLayoutEffect(() => {
    if (!trigger) return;
    const node = trigger.getBoundingClientRect();
    const stage = preview.current.parentElement.getBoundingClientRect();
    preview.current.style.setProperty('--mx', ((node.x + node.width / 2) - (stage.x + stage.width / 2)) * 0.75 + 'px');
    preview.current.style.setProperty('--my', ((node.y + node.height / 2) - (stage.y + stage.height / 2)) * 0.75 + 'px');
    if (document.activeElement === trigger) closeButton.current.focus({ preventScroll: true });
  }, [trigger]);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') setClosing(true);
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  useLayoutEffect(() => {
    if (details) backButton.current.focus({ preventScroll: true });
  }, [details]);

  function showDetails() {
    onPin();
    setDetails(true);
  }

  return (
    <div ref={preview} className="overlay" id="overlay" onClick={event => {
      if (event.target === event.currentTarget) setClosing(true);
    }}>
      <div className={'window' + (closing ? ' closing' : '')} role="dialog"
        aria-label={project.name + ' 프로젝트 미리보기'}
        onAnimationEnd={event => {
          if (closing && event.target === event.currentTarget) onClose();
        }}>
        <div className="browser">
          <span aria-hidden="true">● ● ●</span><span className="address">{site || 'Sample preview'}</span>
          <button id="close" aria-label="닫기" ref={closeButton} onClick={() => setClosing(true)}>×</button>
        </div>
        <div className="perspective">
          <div className={'card' + (details ? ' flipped' : '')}>
            <section className="face front" inert={details}>
              <div className="preview">
                {site ? <iframe title={project.name + ' website'} src={site}
                  loading="lazy" referrerPolicy="strict-origin-when-cross-origin" /> :
                  <div className="sample" onClick={showDetails}>
                    <small>{project.category.toUpperCase()}</small>
                    <h2>{project.name}</h2><p>{project.desc}</p>
                    <div className="tiles">
                      {['Overview', 'Architecture', 'Features'].map((name, index) => (
                        <div key={name}><b>0{index + 1}</b>{name}</div>
                      ))}
                    </div>
                  </div>}
              </div>
              <button id="flip" className="flip" ref={frontButton} onClick={showDetails}>↻ 프로젝트 상세 정보 보기</button>
            </section>
            <section className="face back" inert={!details}>
              <small>PROJECT DETAILS</small>
              <h2>{project.name}</h2><p>{project.desc}</p>
              <h3>TECHNOLOGY STACK</h3>
              <div className="chips">{project.tech.map((skill, index) => <span className="chip" key={index}>{skill}</span>)}</div>
              <h3>PROJECT URL</h3><ProjectLink href={site} />
              <h3>GITHUB REPOSITORY</h3><ProjectLink href={git} />
              <button id="return" className="flip" ref={backButton} onClick={() => {
                setDetails(false);
                requestAnimationFrame(() => frontButton.current?.focus({ preventScroll: true }));
              }}>↶ 웹사이트 미리보기</button>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
