/* eslint-disable @typescript-eslint/no-require-imports */

const esbuild = require('esbuild');

esbuild.build({
  entryPoints: ['./index.ts'],
  bundle: true,
  platform: 'node',
  target: 'node20',
  outdir: 'dist',
  sourcemap: true,
  minify: false,
}).then(() => {
  console.log('Build completed!');
}).catch((err) => {
  console.error('Build failed:', err);
  process.exit(1);
});