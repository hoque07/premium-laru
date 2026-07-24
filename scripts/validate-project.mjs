import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const required = [
  'index.html',
  'src/main.tsx',
  'src/App.tsx',
  'src/styles.css',
  'src/data/products.ts',
  '.github/workflows/deploy.yml',
  'public/images/hero-laru.svg',
  'public/images/tiler-laru.svg',
  'public/images/combo-family.svg',
];

const missing = required.filter((file) => !existsSync(join(root, file)));
if (missing.length) {
  console.error(`Missing required files:\n${missing.join('\n')}`);
  process.exit(1);
}

const products = readFileSync(join(root, 'src/data/products.ts'), 'utf8');
const slugs = [...products.matchAll(/slug:\s*'([^']+)'/g)].map((match) => match[1]);
if (slugs.length < 8 || new Set(slugs).size !== slugs.length) {
  console.error('Product slugs are missing or duplicated.');
  process.exit(1);
}

console.log(`Project validation passed: ${required.length} core files and ${slugs.length} unique products.`);
