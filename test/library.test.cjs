const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const { entries, collections, categories } = require('../docs/catalog.js');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const sections = Object.keys(categories).map(key => 'library/' + key + '.md');

test('each card has one row under its primary section on GitHub', () => {
  const sectionsById = new Map(entries.map(entry => [entry.id, entry.categories[0]]));
  for (const file of sections) {
    assert(read('README.md').includes('](' + file + ')'), file);
    const rows = read(file).split(/\r?\n/).filter(line => line.startsWith('| **['));
    for (const row of rows) {
      const id = row.match(/\?item=([\w-]+)/)?.[1];
      assert.equal(sectionsById.get(id), path.basename(file, '.md'), row);
      sectionsById.delete(id);
    }
  }
  assert.deepEqual([...sectionsById.keys()], []);
});

test('README links point to known collections, entries and files', () => {
  for (const [, link] of read('README.md').matchAll(/\]\(([^)]+)\)/g)) {
    if (!link.startsWith('http')) {
      assert(fs.existsSync(path.join(root, link.split('#')[0])), link);
      continue;
    }
    const params = new URL(link).searchParams;
    if (params.has('item')) assert(entries.some(e => e.id === params.get('item')), link);
    if (params.has('collection')) assert(collections.some(c => c.id === params.get('collection')), link);
    if (params.has('template')) assert(fs.existsSync(path.join(root, '.github/ISSUE_TEMPLATE', params.get('template'))), link);
  }
});
