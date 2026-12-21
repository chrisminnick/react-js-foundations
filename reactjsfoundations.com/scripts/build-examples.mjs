// Builds the book's code examples (the original Create React App site in
// examples-app/) so they're served at /examples on the new site.
import { execSync } from 'node:child_process';
import { cpSync, existsSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const appDir = path.join(root, 'examples-app');
const outDir = path.join(root, 'dist', 'examples');

if (process.env.SKIP_EXAMPLES) {
  console.log('SKIP_EXAMPLES is set; not building the code examples.');
  process.exit(0);
}

const run = (cmd) =>
  execSync(cmd, {
    cwd: appDir,
    stdio: 'inherit',
    env: {
      ...process.env,
      PUBLIC_URL: '/examples',
      CI: 'false', // don't fail the build on lint warnings
      GENERATE_SOURCEMAP: 'false',
    },
  });

if (!existsSync(path.join(appDir, 'node_modules'))) {
  run('npm ci --no-audit --no-fund --legacy-peer-deps');
}
run('npx react-scripts build');

rmSync(outDir, { recursive: true, force: true });
cpSync(path.join(appDir, 'build'), outDir, { recursive: true });
console.log('Code examples copied to dist/examples');
