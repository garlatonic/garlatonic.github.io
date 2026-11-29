import defaultSections from './cover-letter.json';

type Passage = {
  heading?: string;
  paragraphs: string[];
};

export type CoverLetterSection = {
  title: string;
  passages: Passage[];
};

function isText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isPassage(value: unknown): value is Passage {
  return typeof value === 'object' && value !== null
    && (!('heading' in value) || isText(value.heading))
    && 'paragraphs' in value && Array.isArray(value.paragraphs)
    && value.paragraphs.length > 0 && value.paragraphs.every(isText);
}

function isSection(value: unknown): value is CoverLetterSection {
  return typeof value === 'object' && value !== null
    && 'title' in value && isText(value.title)
    && 'passages' in value && Array.isArray(value.passages)
    && value.passages.length > 0 && value.passages.every(isPassage);
}

export function isCoverLetterSections(value: unknown): value is CoverLetterSection[] {
  return Array.isArray(value) && value.length > 0 && value.every(isSection);
}

export const coverLetterSections: CoverLetterSection[] = defaultSections;

if (!isCoverLetterSections(coverLetterSections)) {
  throw new Error('cover-letter.json의 제목, 소제목, 문단 형식을 확인해 주세요.');
}
