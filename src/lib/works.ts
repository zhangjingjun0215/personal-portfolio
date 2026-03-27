import path from 'path';
import fs from 'fs';
import type { Work } from './types';

const worksDirectory = path.join(process.cwd(), 'src/data/works');

export function getAllWorks(): Work[] {
  if (!fs.existsSync(worksDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(worksDirectory);
  const works = fileNames
    .filter((fileName) => fileName.endsWith('.json'))
    .map((fileName) => {
      const filePath = path.join(worksDirectory, fileName);
      const fileContents = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(fileContents) as Work;
    });

  return works.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getWorkBySlug(slug: string): Work | null {
  const filePath = path.join(worksDirectory, `${slug}.json`);
  if (!fs.existsSync(filePath)) {
    return null;
  }
  const fileContents = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(fileContents) as Work;
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(worksDirectory)) {
    return [];
  }
  const fileNames = fs.readdirSync(worksDirectory);
  return fileNames
    .filter((fileName) => fileName.endsWith('.json'))
    .map((fileName) => fileName.replace(/\.json$/, ''));
}
