import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { resumeContact } from '@/data/resume';
import CoverLetter from './CoverLetter';

export const metadata: Metadata = { title: '자기소개서' };

const pretendard = localFont({
  src: '../resume/fonts/PretendardVariable.woff2',
  weight: '100 900',
  display: 'swap',
});

export default function CoverLetterPage() {
  return <CoverLetter applicant={resumeContact.name} fontClassName={pretendard.className} />;
}
