import { useLayoutEffect, useRef, useState } from 'react';

function ProfileImage({ className, image }) {
  const { src, alt, width, height } = image;
  return <img className={className} src={src} alt={alt} width={width} height={height} />;
}

export default function ProfileCard({ profile }) {
  const cardRef = useRef(null);
  const contentRef = useRef(null);
  const [intro, setIntro] = useState(null);

  useLayoutEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches || window.location.hash || document.hidden) return;

    const card = cardRef.current;
    const home = card.getBoundingClientRect();
    if (home.bottom <= 0 || home.top >= window.innerHeight) return;

    const viewport = document.documentElement;
    const fit = Math.min(viewport.clientWidth / home.width, viewport.clientHeight / home.height);
    setIntro({
      '--home-x': (home.left + home.width / 2) + 'px',
      '--home-y': (home.top + home.height / 2) + 'px',
      '--home-width': home.width + 'px',
      '--home-height': home.height + 'px',
      '--content-width': contentRef.current.getBoundingClientRect().width + 'px',
      '--start-scale': Math.min(0.72, fit * 0.72),
      '--peak-scale': fit,
      '--peak-width': viewport.clientWidth / fit + 'px',
      '--peak-height': viewport.clientHeight / fit + 'px'
    });

    const events = new AbortController();
    const options = { signal: events.signal };
    const finish = () => {
      events.abort();
      setIntro(null);
    };
    card.addEventListener('animationend', finish, options);
    card.addEventListener('animationcancel', finish, options);
    for (const event of ['resize', 'scroll', 'pointerdown', 'keydown', 'pagehide']) {
      window.addEventListener(event, finish, { ...options, passive: true });
    }
    motion.addEventListener('change', finish, options);
    document.addEventListener('visibilitychange', finish, options);
    return () => events.abort();
  }, []);

  return (
    <>
      {intro && (
        <>
          <div style={{ height: intro['--home-height'] }} aria-hidden="true" />
          <div className="profile-backdrop" aria-hidden="true" />
        </>
      )}
      <section
        id="profile"
        className={'profile panel' + (intro ? ' arriving' : '')}
        aria-labelledby="name"
        ref={cardRef}
        style={intro}
      >
        <div className="profile-content" ref={contentRef}>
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
                <a className="button" href="#projects">프로젝트 보기</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
