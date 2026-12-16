import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const docs = resolve(root, 'docs');

rmSync(docs, { recursive: true, force: true });
mkdirSync(docs, { recursive: true });
cpSync(resolve(root, 'public'), docs, { recursive: true });
cpSync(resolve(root, 'index.html'), resolve(docs, 'index.html'));
cpSync(resolve(root, 'tr.html'), resolve(docs, 'tr.html'));

console.log('Built static site into docs/ (index.html, tr.html, public/)');
