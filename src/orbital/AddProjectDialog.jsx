import { useLayoutEffect, useRef } from 'react';

export default function AddProjectDialog({ onAdd, onClose }) {
  const dialog = useRef(null);
  useLayoutEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    onAdd({
      id: crypto.randomUUID(),
      name: data.get('name').trim(),
      icon: '＋',
      category: 'Web Application',
      desc: data.get('desc').trim(),
      tech: data.get('tech').split(',').map(value => value.trim()).filter(Boolean),
      url: data.get('url').trim(),
      git: data.get('git').trim()
    });
  }

  return (
    <dialog id="formDialog" ref={dialog} aria-labelledby="form-title" onCancel={onClose}>
      <form id="form" onSubmit={submit}>
        <h2 id="form-title">프로젝트 추가</h2>
        <label>이름<input name="name" required pattern={'.*\\S.*'} maxLength="30" /></label>
        <label>사이트 URL<input name="url" type="url" pattern="https?://.+" placeholder="https://example.com" /></label>
        <label>GitHub URL<input name="git" type="url" pattern="https?://.+" /></label>
        <label>기술 스택 (쉼표 구분)<input name="tech" /></label>
        <label>설명<input name="desc" /></label>
        <button type="submit">추가</button> <button type="button" id="cancel" onClick={onClose}>취소</button>
      </form>
    </dialog>
  );
}
