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

export default function ProjectPreview({ project, trigger, centered = false, onPin, onClose }) {
  const [details, setDetails] = useState(false);
  const [closing, setClosing] = useState(false);
  const preview = useRef(null);
  const windowRef = useRef(null);
  const closeButton = useRef(null);
  const frontButton = useRef(null);
  const backButton = useRef(null);
  const site = webUrl(project.url);
  const git = webUrl(project.git);

  useLayoutEffect(() => {
    if (!trigger) return;
    const dialog = windowRef.current;
    if (centered) dialog.showModal();
    const node = trigger.getBoundingClientRect();
    const bounds = centered ? document.documentElement : preview.current.parentElement;
    const rect = bounds.getBoundingClientRect();
    const centerX = centered ? bounds.clientWidth / 2 : rect.left + rect.width / 2;
    const centerY = centered ? bounds.clientHeight / 2 : rect.top + rect.height / 2;
    dialog.style.setProperty('--mx', (node.left + node.width / 2 - centerX) * 0.75 + 'px');
    dialog.style.setProperty('--my', (node.top + node.height / 2 - centerY) * 0.75 + 'px');
    if (document.activeElement === trigger) closeButton.current.focus({ preventScroll: true });
    return () => { if (centered && dialog.open) dialog.close(); };
  }, [centered, trigger]);

  useEffect(() => {
    if (centered) return;
    function onKeyDown(event) {
      if (event.key === 'Escape') setClosing(true);
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [centered]);

  useLayoutEffect(() => {
    if (details) backButton.current.focus({ preventScroll: true });
  }, [details]);

  function showDetails() {
    onPin();
    setDetails(true);
  }

  const PreviewWindow = centered ? 'dialog' : 'div';
  return (
    <div ref={preview} className={centered ? undefined : 'overlay'} id="overlay" onClick={event => {
      if (event.target === event.currentTarget) setClosing(true);
    }}>
      <PreviewWindow ref={windowRef} className={'window' + (centered ? ' viewport-preview' : '') + (closing ? ' closing' : '')}
        role={centered ? undefined : 'dialog'}
        aria-label={project.name + ' 프로젝트 미리보기'}
        onCancel={event => { event.preventDefault(); setClosing(true); }}
        onClick={event => {
          if (!centered || event.target !== event.currentTarget) return;
          const box = event.currentTarget.getBoundingClientRect();
          if (event.clientX < box.left || event.clientX > box.right ||
              event.clientY < box.top || event.clientY > box.bottom) setClosing(true);
        }}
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
      </PreviewWindow>
    </div>
  );
}
