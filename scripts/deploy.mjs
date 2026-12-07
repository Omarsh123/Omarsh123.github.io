// Builds the site and publishes dist/ to the gh-pages branch, which GitHub Pages serves
// at https://omarsh123.github.io. Run: npm run deploy
import { execSync } from 'node:child_process';
import { writeFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');
const run = (cmd, cwd = root, env = {}) =>
  execSync(cmd, { cwd, stdio: 'inherit', env: { ...process.env, ...env } });

const remote = execSync('git remote get-url origin', { cwd: root }).toString().trim();
const source = execSync('git rev-parse --short HEAD', { cwd: root }).toString().trim();

run('npm run build', root, { SITE_URL: 'https://omarsh123.github.io' });
// Without this file GitHub Pages runs Jekyll, which drops the _astro/ folder.
writeFileSync(resolve(dist, '.nojekyll'), '');

rmSync(resolve(dist, '.git'), { recursive: true, force: true });
run('git init -q -b gh-pages', dist);
run('git add -A', dist);
run(`git -c user.name="Omarsh123" -c user.email="Omarsh123@users.noreply.github.com" commit -q -m "Publish site from ${source}"`, dist);
run(`git push -q -f ${remote} gh-pages`, dist);
rmSync(resolve(dist, '.git'), { recursive: true, force: true });
console.log(`Published ${source} to gh-pages. Live in a minute or two at https://omarsh123.github.io`);
