import { useLayoutEffect, useRef, useState } from 'react';
import ProjectDetails from './ProjectDetails.jsx';

function webUrl(value) {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

function ProjectLink({ href, example }) {
  if (!href) return <span>{example ? '예시 항목' : '공개 링크 없음'}</span>;
  return <a href={href} target="_blank" rel="noopener noreferrer">{href}</a>;
}

export default function ProjectPreview({ project, trigger, onPin, onClose }) {
  const [details, setDetails] = useState(false);
  const [closing, setClosing] = useState(false);
  const windowRef = useRef(null);
  const closeButton = useRef(null);
  const frontButton = useRef(null);
  const detailsTitle = useRef(null);
  const site = webUrl(project.url);
  const git = webUrl(project.git);

  useLayoutEffect(() => {
    const dialog = windowRef.current;
    dialog.showModal();
    if (!trigger) {
      dialog.style.setProperty('--mx', '0px');
      dialog.style.setProperty('--my', '0px');
      closeButton.current.focus({ preventScroll: true });
      return () => { if (dialog.open) dialog.close(); };
    }
    const node = trigger.getBoundingClientRect();
    const centerX = document.documentElement.clientWidth / 2;
    const centerY = document.documentElement.clientHeight / 2;
    dialog.style.setProperty('--mx', (node.left + node.width / 2 - centerX) * 0.75 + 'px');
    dialog.style.setProperty('--my', (node.top + node.height / 2 - centerY) * 0.75 + 'px');
    if (document.activeElement === trigger) closeButton.current.focus({ preventScroll: true });
    return () => { if (dialog.open) dialog.close(); };
  }, [trigger]);

  useLayoutEffect(() => {
    if (details) {
      detailsTitle.current.parentElement.scrollTop = 0;
      detailsTitle.current.focus({ preventScroll: true });
    }
  }, [details]);

  function showDetails() {
    onPin();
    setDetails(true);
  }

  return (
      <dialog ref={windowRef} className={'window viewport-preview' + (closing ? ' closing' : '')}
        aria-label={project.name + ' 프로젝트 미리보기'}
        onCancel={event => { event.preventDefault(); setClosing(true); }}
        onClick={event => {
          if (event.target !== event.currentTarget) return;
          const box = event.currentTarget.getBoundingClientRect();
          if (event.clientX < box.left || event.clientX > box.right ||
              event.clientY < box.top || event.clientY > box.bottom) setClosing(true);
        }}
        onAnimationEnd={event => {
          if (closing && event.target === event.currentTarget) onClose();
        }}>
        <div className="browser">
          <span aria-hidden="true">● ● ●</span><span className="address">{site || (project.kind === 'example' ? '예시 미리보기' : '프로젝트 개요 · 실제 화면 아님')}</span>
          {site && <a className="visit-site" href={site} target="_blank" rel="noopener noreferrer">
            사이트 가기 <span aria-hidden="true">↗</span>
          </a>}
          <button id="close" aria-label="닫기" ref={closeButton} onClick={() => setClosing(true)}>×</button>
        </div>
        <div className="perspective">
          <div className={'card' + (details ? ' flipped' : '')}>
            <section className="face front" inert={details}>
              <div className="preview">
                {project.previewImage ? (
                  <button type="button" className="preview-photo" onClick={showDetails}
                    aria-label={project.name + ' 상세 정보 보기'}>
                    <img src={project.previewImage.src} alt={project.previewImage.alt} />
                  </button>
                ) : site ? <iframe title={project.name + ' website'} src={site}
                  loading="lazy" referrerPolicy="strict-origin-when-cross-origin" /> :
                  <div className="sample">
                    <small>{project.category.toUpperCase()}</small>
                    <h2>{project.name}</h2><p>{project.desc}</p>
                    {project.kind === 'example' && <div className="tiles">
                      {['Overview', 'Architecture', 'Features'].map((name, index) => (
                        <div key={name}><b>0{index + 1}</b>{name}</div>
                      ))}
                    </div>}
                  </div>}
              </div>
              <button id="flip" className="flip" ref={frontButton} onClick={showDetails}>↻ 프로젝트 상세 정보 보기</button>
            </section>
            <section className="face back" inert={!details}>
              <small>PROJECT DETAILS</small>
              <h2 ref={detailsTitle} tabIndex={-1}>{project.name}</h2><p>{project.desc}</p>
              <ProjectDetails project={project} />
              <h3>PROJECT URL</h3><ProjectLink href={site} example={project.kind === 'example'} />
              <h3>GITHUB REPOSITORY</h3><ProjectLink href={git} example={project.kind === 'example'} />
              <button id="return" className="flip" onClick={() => {
                setDetails(false);
                requestAnimationFrame(() => frontButton.current?.focus({ preventScroll: true }));
              }}>↶ 프로젝트 미리보기</button>
            </section>
          </div>
        </div>
      </dialog>
  );
}
