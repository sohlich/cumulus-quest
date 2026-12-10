'use strict';
// End-to-end API test: boots the server on a temp DB and plays through the game.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const path = require('node:path');
const os = require('node:os');
const fs = require('node:fs');
const { loadCourses } = require('../content');
const courses = loadCourses();
const course = courses.find((c) => c.id === 'aws-cpe');

const PORT = 18000 + Math.floor(Math.random() * 1000);
const BASE = `http://127.0.0.1:${PORT}`;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cq-'));
let proc;

const api = async (p, opts = {}) => {
  const res = await fetch(BASE + p, {
    method: opts.method || 'GET',
    headers: opts.body ? { 'Content-Type': 'application/json' } : {},
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  return { status: res.status, body: await res.json().catch(() => null) };
};
const allRight = (m) => Object.fromEntries(m.quiz.map((q) => [q.id, q.answer]));

before(async () => {
  proc = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], {
    env: { ...process.env, PORT: String(PORT), DB_PATH: path.join(tmp, 'q.db'), NODE_NO_WARNINGS: '1' },
    stdio: 'ignore',
  });
  for (let i = 0; i < 50; i++) {
    try { if ((await fetch(BASE + '/healthz')).ok) return; } catch {}
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error('server did not start');
});
after(() => { proc.kill(); fs.rmSync(tmp, { recursive: true, force: true }); });

test('course endpoint hides answers', async () => {
  const { body } = await api('/api/courses/aws-cpe');
  assert.equal(body.modules.length, course.modules.length);
  for (const m of body.modules) for (const q of m.quiz) {
    assert.equal(q.answer, undefined);
    assert.equal(q.explain, undefined);
  }
});

test('full playthrough', async () => {
  const { body: { player } } = await api('/api/players', { method: 'POST', body: { name: 'Tester', avatar: '🦊' } });
  assert.ok(player.id);
  assert.equal((await api('/api/players', { method: 'POST', body: { name: 'tester' } })).status, 409);
  const pid = player.id;

  // module 2 locked initially
  assert.equal((await api(`/api/players/${pid}/quiz/m2`, { method: 'POST', body: { answers: {} } })).status, 403);

  // lesson XP once only
  const l1 = await api(`/api/players/${pid}/lessons/m1l1/complete`, { method: 'POST' });
  assert.equal(l1.body.gained, 10);
  assert.ok(l1.body.achievements.some((a) => a.code === 'first_steps'));
  assert.equal((await api(`/api/players/${pid}/lessons/m1l1/complete`, { method: 'POST' })).body.gained, 0);

  // failing quiz: no unlock
  const fail = await api(`/api/players/${pid}/quiz/m1`, { method: 'POST', body: { answers: {} } });
  assert.equal(fail.body.passed, false);
  assert.deepEqual(fail.body.newlyUnlocked, []);

  // perfect quiz: pass + perfect bonus + unlock m2
  const m1 = course.modules[0];
  const win = await api(`/api/players/${pid}/quiz/m1`, { method: 'POST', body: { answers: allRight(m1) } });
  assert.equal(win.body.correct, m1.quiz.length);
  assert.equal(win.body.gained, m1.quiz.length * 10 + 25 + 50);
  assert.deepEqual(win.body.newlyUnlocked, ['m2']);
  // replay gives nothing
  assert.equal((await api(`/api/players/${pid}/quiz/m1`, { method: 'POST', body: { answers: allRight(m1) } })).body.gained, 0);

  // match game
  const pairs = m1.lessons.flatMap((l) => l.terms).length;
  const match = await api(`/api/players/${pid}/match/m1`, { method: 'POST', body: { matched: pairs, mistakes: 0 } });
  assert.equal(match.body.gained, pairs * 2);
  assert.ok(match.body.achievements.some((a) => a.code === 'matchmaker'));

  // boss locked until all modules cleared
  assert.equal((await api(`/api/players/${pid}/courses/aws-cpe/boss/start`, { method: 'POST' })).status, 403);
  let last;
  for (const m of course.modules.slice(1)) {
    last = await api(`/api/players/${pid}/quiz/${m.id}`, { method: 'POST', body: { answers: allRight(m) } });
    assert.equal(last.status, 200, m.id);
  }
  assert.equal(last.body.bossUnlocked, true);

  const exam = await api(`/api/players/${pid}/courses/aws-cpe/boss/start`, { method: 'POST' });
  assert.equal(exam.body.questions.length, course.boss.questionCount);
  assert.equal(exam.body.questions[0].answer, undefined);
  const key = {};
  for (const m of course.modules) for (const q of m.quiz) key[q.id] = q.answer;
  const answers = Object.fromEntries(exam.body.questions.map((q) => [q.id, key[q.id]]));
  const res = await api(`/api/players/${pid}/courses/aws-cpe/boss/submit`, { method: 'POST', body: { token: exam.body.token, answers } });
  assert.equal(res.body.passed, true);
  assert.equal(res.body.pct, 100);
  const codes = res.body.state.achievements.map((a) => a.code);
  for (const c of ['boss_slayer', 'exam_ready', 'speedrunner', 'all_modules', 'security_guard', 'penny_pincher']) assert.ok(codes.includes(c), c);
  // token single-use
  assert.equal((await api(`/api/players/${pid}/courses/aws-cpe/boss/submit`, { method: 'POST', body: { token: exam.body.token, answers } })).status, 410);

  const st = res.body.state;
  assert.equal(st.passedModules.length, course.modules.length);
  assert.equal(st.streak, 1);
  assert.ok(st.level.level >= 5, `level ${st.level.level} xp ${st.xp}`);

  const lb = await api('/api/leaderboard');
  assert.equal(lb.body.players[0].name, 'Tester');
});

test('static + SPA fallback + traversal guard', async () => {
  const idx = await fetch(BASE + '/');
  assert.equal(idx.status, 200);
  assert.match(await idx.text(), /Cumulus Quest/);
  assert.equal((await fetch(BASE + '/app.js')).status, 200);
  assert.notEqual((await fetch(BASE + '/..%2fserver.js')).status, 200);
});
