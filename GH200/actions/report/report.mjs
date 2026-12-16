import { readFileSync, appendFileSync } from 'node:fs';
import { resolve } from 'node:path';
const report = JSON.parse(readFileSync(resolve(process.env.GITHUB_WORKSPACE, process.env.REPORT_PATH), 'utf8'));
if (!Number.isInteger(report.sampleScore) || report.sampleScore < 0 || report.sampleScore > 100) {
  throw new Error('Invalid sampleScore');
}
appendFileSync(process.env.GITHUB_OUTPUT, `score=${report.sampleScore}\n`);
appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### Course build\nSample score: ${report.sampleScore}%\n`);
