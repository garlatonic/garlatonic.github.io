import type { Metadata } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { education, workExperience } from '@/data/about';
import { companyAchievements, companyDetails, courseDetails, projectDetails, type DetailGroup } from '@/data/career';
import { projects } from '@/data/projects';
import DocumentHeader from '../_components/DocumentHeader';
import { formatPeriod } from '../formatPeriod';
import sheet from '../resume/resume.module.css';
import styles from './career.module.css';

export const metadata: Metadata = { title: '경력기술서' };

const pretendard = localFont({
  src: '../resume/fonts/PretendardVariable.woff2',
  weight: '100 900',
  display: 'swap',
});

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className={sheet.bullets}>
      {items.map((item) => (
        <li key={item}>
          {item.split(/<\/?strong>/g).map((text, index) =>
            index % 2 === 1 ? <strong key={index}>{text}</strong> : text
          )}
        </li>
      ))}
    </ul>
  );
}

function DetailList({ groups }: { groups: DetailGroup[] }) {
  return (
    <ul className={styles.details}>
      {groups.map(({ title, items }) => (
        <li key={title}>
          <strong>{title}</strong>
          <BulletList items={items} />
        </li>
      ))}
    </ul>
  );
}

function ProjectEntry({ slug }: { slug: string }) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) return null;
  const detail = projectDetails[slug];

  return (
    <article className={styles.project}>
      <header>
        <h4>{project.title}</h4>
        <p className={styles.meta}>{formatPeriod(project.period)}</p>
      </header>
      <p className={styles.description}>{detail?.description ?? project.description}</p>
      <section className={styles.projectSection}>
        <h5>담당 업무</h5>
        {detail ? <DetailList groups={detail.responsibilities} /> : <BulletList items={project.roles} />}
      </section>
      {detail && (
        <section className={styles.projectSection}>
          <h5>성과</h5>
          {Array.isArray(detail.achievements) ? (
            <BulletList items={detail.achievements} />
          ) : (
            <section className={styles.caseStudy}>
              <h6>{detail.achievements.title}</h6>
              <DetailList groups={detail.achievements.groups} />
            </section>
          )}
        </section>
      )}
    </article>
  );
}

function CareerSection({ title, printContext, children }: { title: string; printContext?: string; children: ReactNode }) {
  return (
    <section className={styles.section} data-start-page={printContext ? true : undefined}>
      <h3>{title}</h3>
      {printContext && <p className={styles.printContext}>{printContext}</p>}
      {children}
    </section>
  );
}

type ExperienceProps = {
  title: string;
  period: string;
  position: string;
  summary: string;
  startPrintPage?: boolean;
  children: ReactNode;
};

function Experience({ title, period, position, summary, startPrintPage, children }: ExperienceProps) {
  return (
    <article className={styles.experience} data-start-page={startPrintPage}>
      <header className={styles.overview}>
        <h2>{title}</h2>
        <p className={styles.meta}>{position} · <span>{formatPeriod(period)}</span></p>
        <p className={styles.summary}>{summary}</p>
      </header>
      {children}
    </article>
  );
}

export default function CareerPage() {
  return (
    <article className={`${sheet.resume} ${pretendard.className} ${styles.document}`} aria-labelledby="page-title">
      <DocumentHeader />
      {workExperience.map((job) => {
        const detail = companyDetails[job.company];
        const achievements = companyAchievements[job.company];
        return (
          <Experience
            key={job.company}
            title={job.company}
            period={job.period}
            position={job.position}
            summary={detail?.summary ?? job.summary}
          >
            <CareerSection title="담당 업무">
              {detail ? (
                <>
                  <DetailList groups={detail.responsibilities} />
                  <p className={styles.summary}><strong>주요 기술 및 플랫폼</strong> · {detail.technologies.join(' · ')}</p>
                </>
              ) : <BulletList items={job.responsibilities} />}
            </CareerSection>
            {achievements && (
              <CareerSection title="핵심 성과">
                <DetailList groups={achievements} />
              </CareerSection>
            )}
            {job.projectSlugs.length > 0 && (
              <CareerSection title="프로젝트" printContext={job.company}>
                {job.projectSlugs.map((slug) => <ProjectEntry key={slug} slug={slug} />)}
              </CareerSection>
            )}
          </Experience>
        );
      })}
      <Experience
        title={education.title}
        startPrintPage
        period={education.period}
        position={courseDetails.track}
        summary={courseDetails.summary}
      >
        <CareerSection title="교육 내용">
          <BulletList items={courseDetails.curriculum} />
        </CareerSection>
        <CareerSection title="수료 성과">
          <BulletList items={courseDetails.awards} />
        </CareerSection>
        <CareerSection title="프로젝트">
          <ProjectEntry slug={courseDetails.projectSlug} />
        </CareerSection>
      </Experience>
    </article>
  );
}
