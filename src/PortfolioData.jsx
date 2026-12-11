import { useEffect, useState } from 'react';

const hasStrings = (object, keys) => keys.every(key => typeof object?.[key] === 'string');
const strings = value => Array.isArray(value) && value.every(item => typeof item === 'string');

function validProjectDetails(project) {
  const { implementation, storageNote, tech } = project;
  return (implementation === undefined || (Array.isArray(implementation)
      && implementation.every(row => hasStrings(row, ['area', 'status']))))
    && (storageNote === undefined || typeof storageNote === 'string')
    && Array.isArray(tech)
    && tech.every(item => typeof item === 'string' || (hasStrings(item, ['area', 'name', 'role'])
      && (item.version === undefined || typeof item.version === 'string')));
}

function validPortfolio(data) {
  const profile = data?.profile;
  return hasStrings(profile, ['name', 'headline', 'monogram', 'handle', 'githubUrl', 'about'])
    && (profile.portfolioTitle === undefined || typeof profile.portfolioTitle === 'string')
    && [profile.banner, profile.portrait].every(image => hasStrings(image, ['src', 'alt']))
    && strings(data.skills)
    && hasStrings(data.workCase, ['title', 'intro', 'summary', 'scope'])
    && strings(data.workCase.details)
    && Array.isArray(data.projects)
    && data.projects.every(item => hasStrings(item, ['id', 'name', 'description', 'href'])
      && (item.technologies === undefined || strings(item.technologies))
      && (item.sourceUrl === undefined || typeof item.sourceUrl === 'string'))
    && hasStrings(data.orbitalCore, ['title', 'role', 'stack'])
    && Array.isArray(data.orbitalProjects)
    && data.orbitalProjects.every(item => hasStrings(item, ['id', 'name', 'category', 'desc'])
      && (item.kind === undefined || ['personal', 'example', 'profile'].includes(item.kind))
      && (item.previewImage === undefined || hasStrings(item.previewImage, ['src', 'alt']))
      && validProjectDetails(item));
}

export default function PortfolioData({ children }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch('./data/portfolio.json', {
          signal: controller.signal,
          cache: 'no-cache',
        });
        if (!response.ok) throw new Error('request failed');
        const portfolio = await response.json();
        if (!validPortfolio(portfolio)) throw new TypeError('invalid portfolio');
        if (!controller.signal.aborted) setData(portfolio);
      } catch (cause) {
        if (!controller.signal.aborted) {
          setError(cause instanceof SyntaxError || cause.message === 'invalid portfolio'
            ? 'portfolio.json의 내용과 형식을 확인해 주세요.'
            : '포트폴리오 데이터를 불러올 수 없습니다.');
        }
      }
    }
    load();
    return () => controller.abort();
  }, [attempt]);

  if (data) return children(data);
  return (
    <main aria-live="polite">
      <p>{error || '포트폴리오를 불러오는 중입니다…'}</p>
      {error && <button type="button" onClick={() => {
        setError('');
        setAttempt(previous => previous + 1);
      }}>다시 시도</button>}
    </main>
  );
}
