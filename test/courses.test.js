'use strict';
// Two courses side by side: progress stays separate, XP is shared, bad content is rejected.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const path = require('node:path');
const os = require('node:os');
const fs = require('node:fs');
const { loadCourses } = require('../content');

const PORT = 19000 + Math.floor(Math.random() * 1000);
const BASE = `http://127.0.0.1:${PORT}`;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cq-multi-'));
let proc;

function writeCourse(root, id, prefix) {
  const dir = path.join(root, id);
  fs.mkdirSync(path.join(dir, 'modules'), { recursive: true });
  const meta = { id, title: id, passPercent: 70, boss: { title: 'Exam', questionCount: 5, minutes: 5 } };
  const mod = { id: `${prefix}m1`, title: 'M', lessons: [{ id: `${prefix}l1`, title: 'L', points: [] }], quiz: [{ id: `${prefix}q1`, q: '?', options: ['a', 'b'], answer: 0 }] };
  fs.writeFileSync(path.join(dir, 'course.js'), `module.exports = ${JSON.stringify(meta)};`);
  fs.writeFileSync(path.join(dir, 'modules', '01.js'), `module.exports = ${JSON.stringify(mod)};`);
}

const api = async (p, body) => {
  const res = await fetch(BASE + p, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {});
  return res.json();
};

before(async () => {
  writeCourse(path.join(tmp, 'ok'), 'one', 'a');
  writeCourse(path.join(tmp, 'ok'), 'two', 'b');
  proc = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], {
    env: { ...process.env, PORT: String(PORT), DB_PATH: path.join(tmp, 'q.db'), CONTENT_DIR: path.join(tmp, 'ok'), NODE_NO_WARNINGS: '1' },
    stdio: 'ignore',
  });
  for (let i = 0; i < 50; i++) {
    try { if ((await fetch(BASE + '/healthz')).ok) return; } catch {}
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error('server did not start');
});
after(() => { proc.kill(); fs.rmSync(tmp, { recursive: true, force: true }); });

test('progress is per course, XP is shared', async () => {
  const { player } = await api('/api/players', { name: 'Multi' });
  await api(`/api/players/${player.id}/quiz/am1`, { answers: { aq1: 0 } });
  const exam = await api(`/api/players/${player.id}/courses/one/boss/start`, {});
  await api(`/api/players/${player.id}/courses/one/boss/submit`, { token: exam.token, answers: { aq1: 0 } });
  const one = await api(`/api/players/${player.id}/courses/one/state`);
  const two = await api(`/api/players/${player.id}/courses/two/state`);
  assert.deepEqual(one.passedModules, ['am1']);
  assert.equal(one.boss.passed, true);
  assert.deepEqual(two.passedModules, []);
  assert.equal(two.boss.passed, false);
  assert.equal(two.bossUnlocked, false);
  assert.deepEqual(two.recent, []);
  assert.equal(two.xp, one.xp);
});

test('duplicate ids across courses are rejected', () => {
  writeCourse(path.join(tmp, 'dup'), 'three', 'c');
  writeCourse(path.join(tmp, 'dup'), 'four', 'c');
  assert.throws(() => loadCourses(path.join(tmp, 'dup')), /already used/);
});
