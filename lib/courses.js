import fs from 'node:fs/promises';
import path from 'node:path';

const file = path.join(process.cwd(), 'data', 'courses.json');

export async function getCourses() {
  const raw = await fs.readFile(file, 'utf8');
  return JSON.parse(raw);
}

export async function getCourse(slug) {
  const list = await getCourses();
  return list.find((c) => c.slug === slug) || null;
}
