// Run after cloning the submission to restore the exercise's nested Git history.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { buildRepo } = require('./setup-repo');

const repo = path.join(__dirname, 'device-api');
const gitDir = path.join(repo, '.git');
if (!fs.existsSync(repo)) throw new Error('Missing device-api directory');
if (fs.existsSync(gitDir)) {
  console.log('device-api already has its Git history.');
  process.exit(0);
}

const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'device-api-history-'));
try {
  buildRepo(temp, { baseOnly: true, printOut: false });
  fs.renameSync(path.join(temp, '.git'), gitDir);
  console.log('Restored device-api Git history (two commits from Nam).');
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}
