const fs = require('node:fs');
const student = process.env.INPUT_STUDENT ?? 'Learner';
if (!/^[A-Za-z0-9 _-]{1,40}$/.test(student)) {
  console.error('student must contain 1–40 letters, digits, spaces, underscores, or hyphens');
  process.exitCode = 1;
} else {
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `greeting=Hello, ${student}\n`);
}
