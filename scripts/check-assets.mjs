// Fails if index.html / script.js reference a local file that does not exist,
// or if a localhost API URL ships to production.
import { readFileSync, existsSync } from 'node:fs';

const files = ['index.html', 'script.js'];
let failed = false;
for (const f of files) {
  const text = readFileSync(f, 'utf8');
  if (text.includes('localhost:4000')) {
    console.error(`${f}: localhost contact URL must not ship to production`);
    failed = true;
  }
  const refs = [...text.matchAll(/(?:src|href)="([^"#]+)"|(?:thumb|file|verify):\s*"([^"]+)"/g)]
    .map(m => m[1] || m[2])
    .filter(u => u && !u.includes('${') && !/^(https?:|mailto:|tel:|data:)/.test(u));
  for (const ref of refs) {
    const path = decodeURIComponent(ref.split('?')[0]);
    if (!existsSync(path)) {
      console.error(`${f}: missing referenced file: ${ref}`);
      failed = true;
    }
  }
}
if (failed) process.exit(1);
console.log('Asset check passed.');
