import { readdirSync, existsSync, rmSync, statSync } from 'fs';
import { join } from 'path';

const nm = new URL('../node_modules', import.meta.url).pathname;

if (!existsSync(nm)) {
  console.log('node_modules not found, nothing to clean');
  process.exit(0);
}

let cleaned = 0;

function cleanDir(dir) {
  let entries;
  try { entries = readdirSync(dir); } catch { return; }
  for (const entry of entries) {
    if (entry.startsWith('.')) continue;
    const pkgPath = join(dir, entry);
    try {
      const stat = statSync(pkgPath);
      if (!stat.isDirectory()) continue;
      if (entry.startsWith('@')) {
        // Scoped package — go one level deeper
        cleanDir(pkgPath);
      } else {
        const nested = join(pkgPath, 'node_modules');
        if (existsSync(nested)) {
          rmSync(nested, { recursive: true, force: true });
          cleaned++;
        }
      }
    } catch {}
  }
}

cleanDir(nm);
console.log(`Cleaned ${cleaned} nested node_modules directories`);
