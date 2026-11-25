#!/usr/bin/env node
// Neuen Beitrag anlegen:  npm run new -- "Titel des Beitrags" --category tech
import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const title = args.find((a) => !a.startsWith('--')) ?? '';
const catIndex = args.indexOf('--category');
const category = catIndex >= 0 ? args[catIndex + 1] : 'notizen';

if (!title) {
  console.error('Bitte einen Titel angeben:  npm run new -- "Mein Titel" --category tech');
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .normalize('NFD')
  .replace(/[̀-ͯ]/g, '')
  .replace(/ß/g, 'ss')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

const file = join('src', 'content', 'blog', `${slug}.md`);
if (existsSync(file)) {
  console.error(`Existiert bereits: ${file}`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  file,
  `---
title: '${title.replace(/'/g, "''")}'
description: ''
pubDate: ${today}
category: ${category}
tags: []
draft: true
---

Hier beginnt der Beitrag.
`,
);
console.log(`Angelegt: ${file}  (draft: true – zum Veröffentlichen auf false setzen)`);
