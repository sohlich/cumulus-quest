'use strict';
// Loads every course in ./courses/<id>/ (course.js + modules/*.js) and validates it,
// so that a content mistake stops the server at startup instead of corrupting progress.
const fs = require('node:fs');
const path = require('node:path');

function loadCourses(dir = path.join(__dirname, 'courses')) {
  const courses = fs.readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => {
      const base = path.resolve(dir, e.name);
      const meta = require(path.join(base, 'course.js'));
      const modules = fs.readdirSync(path.join(base, 'modules'))
        .filter((f) => f.endsWith('.js'))
        .sort()
        .map((f) => require(path.join(base, 'modules', f)));
      return { badges: [], bossKey: `boss:${meta.id}`, ...meta, modules };
    })
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.id.localeCompare(b.id));
  validate(courses);
  return courses;
}

// Progress is stored by id alone, so ids must be unique across ALL courses.
function validate(courses) {
  const seen = new Map();
  const claim = (kind, id, where) => {
    const fail = (why) => { throw new Error(`content: ${kind} id "${id}" in ${where} ${why}`); };
    if (!/^[A-Za-z0-9_-]+$/.test(id || '') && !(kind === 'boss' && /^boss(:[A-Za-z0-9_-]+)?$/.test(id))) fail('is missing or has invalid characters');
    const key = `${kind}:${id}`;
    if (seen.has(key)) fail(`is already used in ${seen.get(key)}`);
    seen.set(key, where);
  };
  if (!courses.length) throw new Error('content: no courses found');
  for (const c of courses) {
    claim('course', c.id, c.title);
    claim('boss', c.bossKey, c.id);
    if (!c.modules.length) throw new Error(`content: course ${c.id} has no modules`);
    for (const m of c.modules) {
      claim('module', m.id, c.id);
      if (m.id === 'boss') throw new Error('content: "boss" is reserved and cannot be a module id');
      for (const l of m.lessons) claim('lesson', l.id, c.id);
      for (const q of m.quiz) {
        claim('question', q.id, c.id);
        if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) {
          throw new Error(`content: question ${q.id} has an answer index outside its options`);
        }
      }
    }
    for (const b of c.badges) {
      claim('badge', b.code, c.id);
      if (!c.modules.some((m) => m.id === b.aceModule)) throw new Error(`content: badge ${b.code} refers to unknown module ${b.aceModule}`);
    }
  }
}

module.exports = { loadCourses };
