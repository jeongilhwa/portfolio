import useCardArrival from './useCardArrival.js';

export default function FeaturedProject({ profile, workCase, orbitalHref }) {
  const { cardRef, intro } = useCardArrival();

  return (
    <>
      {intro && <div className="profile-backdrop" aria-hidden="true" />}
      <section className={'feature' + (intro ? ' arriving' : '')} aria-labelledby="featured-name" ref={cardRef} style={intro}>
        <div className="feature-copy">
          <p className="kicker">C# / .NET Developer</p>
          <h1 id="featured-name">{profile.name}</h1>
          <p className="feature-role">{profile.headline}</p>
          <p className="feature-description">{workCase.intro}</p>
          <div className="feature-actions">
            <a className="launch" href="#case">실무 사례 보기 <span aria-hidden="true">↓</span></a>
            <a className="source-link" href={profile.githubUrl}>GitHub <span aria-hidden="true">↗</span></a>
            {orbitalHref && <a className="source-link" href={orbitalHref}>Orbital 탐색 <span aria-hidden="true">↗</span></a>}
          </div>
        </div>
        <div className="case-preview" aria-label="대표 실무 사례 요약">
          <p className="case-overline">Selected work / 실무 사례</p>
          <h2>{workCase.title}</h2>
          <p>{workCase.summary}</p>
          <div className="case-meta"><span>업무 영역</span><strong>{workCase.scope}</strong></div>
          <a href="#case">사례 자세히 보기 <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </>
  );
}
