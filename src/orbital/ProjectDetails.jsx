export default function ProjectDetails({ project }) {
  return (
    <>
      <section className="detail-section" aria-labelledby="scope-title">
        <h3 id="scope-title">현재 구현 범위</h3>
        {project.implementation?.length ? (
          <table className="scope-table" aria-labelledby="scope-title">
            <thead><tr><th scope="col">구분</th><th scope="col">현재 상태</th></tr></thead>
            <tbody>
              {project.implementation.map(({ area, status }, index) => (
                <tr key={index}><th scope="row">{area}</th><td>{status}</td></tr>
              ))}
            </tbody>
          </table>
        ) : <p className="detail-empty">아직 등록된 구현 범위가 없습니다.</p>}
        {project.storageNote && <p className="storage-note">{project.storageNote}</p>}
      </section>
      <section className="detail-section" aria-labelledby="stack-title">
        <h3 id="stack-title">기술 구성</h3>
        {project.tech.length ? (
          <table className="stack-table" aria-labelledby="stack-title">
            <thead>
              <tr><th scope="col">영역</th><th scope="col">기술</th><th scope="col">버전</th><th scope="col">역할</th></tr>
            </thead>
            <tbody>
              {project.tech.map((item, index) => {
                const tech = typeof item === 'string' ? { name: item } : item;
                return (
                  <tr key={index}>
                    <td>{tech.area || '—'}</td><th scope="row">{tech.name}</th>
                    <td>{tech.version || '미등록'}</td><td>{tech.role || '—'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : <p className="detail-empty">아직 등록된 기술이 없습니다.</p>}
      </section>
    </>
  );
}
