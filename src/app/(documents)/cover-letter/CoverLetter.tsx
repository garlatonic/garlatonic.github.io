'use client';

import { useRef, useState } from 'react';
import { coverLetterSections, isCoverLetterSections, type CoverLetterSection } from '@/data/cover-letter';
import styles from './cover-letter.module.css';

const defaultJson = JSON.stringify(coverLetterSections, null, 2);
const graphemes = new Intl.Segmenter('ko', { granularity: 'grapheme' });

function SectionCharacterCount({ passages }: Pick<CoverLetterSection, 'passages'>) {
  const text = passages.flatMap(({ heading, paragraphs }) =>
    heading ? [heading, ...paragraphs] : paragraphs
  ).join(' ');
  const label = `${Array.from(graphemes.segment(text)).length}자`;
  return (
    <span
      className={styles.characterCount}
      data-label={label}
      role="note"
      aria-label={`공백 포함 ${label}`}
      title="공백 포함 글자 수"
    />
  );
}

export default function CoverLetter({ applicant, fontClassName }: { applicant: string; fontClassName: string }) {
  const [sections, setSections] = useState(coverLetterSections);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(defaultJson);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const letterBody = useRef<HTMLDivElement>(null);

  function applyDraft() {
    setStatus('');
    let parsed: unknown;
    try {
      parsed = JSON.parse(draft);
    } catch {
      setError('JSON 문법을 확인해 주세요. 따옴표, 쉼표, 괄호가 올바르게 짝을 이루어야 합니다.');
      return;
    }
    if (!isCoverLetterSections(parsed)) {
      setError('각 섹션에 title과 passages 배열을 넣어 주세요. 각 항목에는 paragraphs 배열이 필요하며, 제목과 문단에는 내용을 입력해야 합니다.');
      return;
    }
    setSections(parsed);
    setError('');
    setStatus('입력한 내용으로 자기소개서를 바꿨습니다.');
  }

  function restoreDefault() {
    setDraft(defaultJson);
    setSections(coverLetterSections);
    setError('');
    setStatus('기본 자기소개서를 불러왔습니다.');
  }

  async function copyBody() {
    const body = letterBody.current;
    if (!body) return;
    try {
      await navigator.clipboard.writeText(body.innerText);
      setStatus('자기소개서 본문을 복사했습니다.');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(body);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setStatus('선택된 본문을 브라우저의 복사 명령으로 복사해 주세요.');
    }
  }

  return (
    <>
      <div className={`${styles.tools} ${fontClassName}`}>
        <div className={styles.actions}>
          <button type="button" onClick={copyBody}>본문 복사</button>
          <button type="button" aria-expanded={editing} aria-controls="letter-editor" onClick={() => setEditing(!editing)}>
            JSON 편집
          </button>
        </div>
        <div id="letter-editor" hidden={!editing} className={styles.editor}>
          <label htmlFor="letter-json">자기소개서 JSON</label>
          <p id="letter-hint">내용을 붙여넣고 적용하세요. 새로고침하면 기본 자기소개서로 돌아갑니다.</p>
          <textarea
            id="letter-json"
            value={draft}
            rows={10}
            spellCheck={false}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'letter-hint letter-error' : 'letter-hint'}
            onChange={(event) => {
              setDraft(event.target.value);
              setError('');
              setStatus('');
            }}
          />
          {error && <p id="letter-error" role="alert" className={styles.error}>{error}</p>}
          <div className={styles.actions}>
            <button type="button" onClick={applyDraft}>적용</button>
            <button type="button" onClick={restoreDefault}>기본 내용 복원</button>
          </div>
        </div>
        <p role="status" className={styles.status}>{status}</p>
      </div>
      <article className={`${styles.letter} ${fontClassName}`}>
        <header className={styles.banner}>
          <h1 id="page-title">자기소개서</h1>
          <span lang="en">Cover letter</span>
        </header>
        <div className={styles.letterBody} ref={letterBody}>
          <div className={styles.content}>
            {sections.map(({ title, passages }, sectionIndex) => (
              <section key={sectionIndex} className={styles.section} aria-label={title}>
                <h2 className={styles.sectionHeader}>
                  <span>{title}</span>
                  <SectionCharacterCount passages={passages} />
                </h2>
                {passages.map(({ heading, paragraphs }, passageIndex) => (
                  <div className={styles.passage} key={passageIndex}>
                    {heading && <h3>{heading}</h3>}
                    {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                  </div>
                ))}
              </section>
            ))}
          </div>
          <footer className={styles.signature}>
            <p>위 내용은 사실과 다름이 없음을 확인합니다.</p>
            <p>지원자 <strong>{applicant}</strong></p>
          </footer>
        </div>
      </article>
    </>
  );
}
