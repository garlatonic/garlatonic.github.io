import { resumeContact } from '@/data/resume';
import { EmailIcon, GithubIcon, PortfolioIcon } from '../resume/Icons';
import styles from '../resume/resume.module.css';

export default function DocumentHeader() {
  return (
    <header className={styles.masthead}>
      <div className={styles.identity}>
        <h1 id="page-title">{resumeContact.name}</h1>
        <address className={styles.contacts}>
          <a href={`mailto:${resumeContact.email}`}><EmailIcon />{resumeContact.email}</a>
          <a href="https://garlatonic.github.io" aria-label="포트폴리오 garlatonic.github.io"><PortfolioIcon />garlatonic.github.io</a>
          <a href="https://github.com/garlatonic" aria-label="GitHub github.com/garlatonic"><GithubIcon />github.com/garlatonic</a>
        </address>
      </div>
      <p className={styles.role} lang="en"><span>FRONTEND<br />DEVELOPER</span></p>
    </header>
  );
}
