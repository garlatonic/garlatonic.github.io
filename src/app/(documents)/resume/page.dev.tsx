import type { Metadata } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { education, workExperience } from '@/data/about';
import { resumeSkills, workHighlights } from '@/data/resume';
import DocumentHeader from '../_components/DocumentHeader';
import { formatPeriod } from '../formatPeriod';
import styles from './resume.module.css';

export const metadata: Metadata = { title: '이력서' };

const pretendard = localFont({
  src: './fonts/PretendardVariable.woff2',
  weight: '100 900',
  display: 'swap',
});

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.section} aria-label={title}>
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

function EntryHeader({ title, date }: { title: string; date: string }) {
  return (
    <header className={styles.entryHeader}>
      <h3>{title}</h3>
      <span className={styles.date}>{date}</span>
    </header>
  );
}

export default function ResumePage() {
  return (
    <article className={`${styles.resume} ${pretendard.className}`} aria-labelledby="page-title">
      <DocumentHeader />

      <p className={styles.intro}>작은 디테일이 사용자 경험을 바꾼다고 믿는 프론트엔드 개발자입니다. 카페24와 NHN Shopby 기반의 쇼핑몰 구축 프로젝트에서 기획·디자인 단계부터 기능 동작과 구현 가능성을 검토하고, 다양한 디바이스와 브라우저 환경을 고려하며 작업해 왔습니다. 최근에는 Shopify 기반 데모 스토어의 기획과 커스터마이징을 담당하며 스토어 구축 과정 전반의 경험을 확장하고 있습니다.</p>

      <Section title="경력">
        {workExperience.map((job) => (
          <article className={styles.entry} key={job.company}>
            <EntryHeader title={job.company} date={formatPeriod(job.period)} />
            <p className={styles.meta}>{job.position}</p>
            <ul className={styles.bullets}>
              {(workHighlights[job.company] ?? [job.summary]).map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </Section>

      <Section title="학력">
        <dl className={styles.qualifications}>
          <div><dt>조선대학교 <span>기계공학과 · 정보통신공학과</span></dt><dd className={styles.date}>2015.03 ~ 2020.02</dd></div>
        </dl>
      </Section>

      <Section title="교육">
        <dl className={styles.qualifications}>
          <div><dt>{education.title} <span>수료</span></dt><dd className={styles.date}>{formatPeriod(education.period)}</dd></div>
        </dl>
      </Section>

      <Section title="기술">
        <ul className={styles.bullets}>
          {resumeSkills.map(({ title, items }) => (
            <li key={title}><strong>{title}:</strong> {items.join(', ')}</li>
          ))}
        </ul>
      </Section>
    </article>
  );
}
