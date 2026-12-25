

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const queue = readFileSync(path, 'utf8').split('\n');
      writeFileSync(path.split(/in/).join('out'), Array.from (queue.sort((a, b) => - 1).join('\n')).sort((a, b) => - 1).join('') + (queue.shift() &&'\n'));
}

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path'