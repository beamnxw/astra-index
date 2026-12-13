const assert = require('node:assert/strict');
const test = require('node:test');
const { entries, categories, collections, aliases, featured } = require('../docs/catalog.js');
const durations = require('../docs/durations.js');

test('clips have a duration and an inline player source', () => {
  const clips = entries.filter(entry => entry.previewVideo || entry.video);
  assert.equal(Object.keys(durations).length, clips.length);
  for (const clip of clips) {
    if (clip.previewVideo) assert.match(clip.previewVideo, /^https:\/\/.+\.mp4(\?.*)?$/, clip.id);
    assert(Number.isInteger(durations[clip.id]) && durations[clip.id] > 0, clip.id);
  }
  for (const entry of entries.filter(entry => entry.video)) {
    assert.match(entry.video, /^(?:[\w-]{11}|https:\/\/.+)$/, entry.id);
  }
});

test('each resource belongs to exactly one known section', () => {
  const counts = new Map(Object.keys(categories).map(key => [key, 0]));
  for (const entry of entries) {
    const [section] = entry.categories;
    assert.equal(entry.categories.length, 1, entry.id);
    assert(counts.has(section), entry.id);
    counts.set(section, counts.get(section) + 1);
    if (section === 'official') assert.equal(entry.author, 'OpenAI', entry.id);
  }
  for (const [section, size] of counts) assert(size > 0, section);
});

test('cards are distinct and have a source and description', () => {
  const ids = new Set();
  const titles = new Set();
  const sources = new Set();
  for (const entry of entries) {
    assert(entry.title && entry.summary && entry.author && entry.tags.length, entry.id);
    assert.match(entry.source, /^https:\/\//);
    assert(!ids.has(entry.id), entry.id);
    assert(!titles.has(entry.title), entry.title);
    ids.add(entry.id);
    titles.add(entry.title);
    // Original briefs can share a technical reference.
    if (!entry.prompt) {
      const url = entry.source.toLowerCase().replace(/\/$/, '');
      assert(!sources.has(url), entry.source);
      sources.add(url);
    }
  }
});

test('featured entries, collections and old links resolve', () => {
  const ids = new Set(entries.map(entry => entry.id));
  const targets = collections.flatMap(group => [group.cover ?? group.ids[0], ...group.ids]);
  for (const id of [...featured, ...targets, ...Object.values(aliases)]) assert(ids.has(id), id);
});
