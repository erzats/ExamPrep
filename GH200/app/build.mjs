import { mkdir, writeFile } from 'node:fs/promises';
import { percentage } from './src/score.mjs';

await mkdir('dist', { recursive: true });
await writeFile('dist/report.json', JSON.stringify({
  app: 'gh200-course-app', sampleScore: percentage(8, 10),
  commit: process.env.BUILD_COMMIT ?? 'local'
}, null, 2) + '\n');
console.log('Built dist/report.json');
