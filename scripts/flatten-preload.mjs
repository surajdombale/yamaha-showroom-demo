// Some Next.js static builds write preload files as folders (__next.bikes/__PAGE__.txt)
// while the browser asks for __next.bikes.__PAGE__.txt. This puts a copy at the asked-for name.
import { copyFileSync, existsSync, readdirSync } from 'node:fs';
import { join, sep } from 'node:path';
let n = 0;
for (const e of readdirSync('out', { recursive: true, withFileTypes: true })) {
  if (!e.isFile() || !e.name.endsWith('.txt')) continue;
  const file = join(e.parentPath, e.name), parts = file.split(sep), i = parts.findIndex(p => p.startsWith('__next.'));
  if (i < 0 || i === parts.length - 1) continue;
  const to = join(...parts.slice(0, i), parts.slice(i).join('.'));
  if (!existsSync(to)) { copyFileSync(file, to); n++; }
}
console.log(`preload files fixed: ${n}`);
