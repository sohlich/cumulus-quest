'use strict';
// Cumulus Quest — zero-dependency Node server.
// Uses the built-in node:sqlite module (Node >= 22.13 / 24) for progress storage.

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');
const { loadCourses } = require('./content');

const PORT = Number(process.env.PORT || 8080);
const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'data', 'quest.db');
const UNLOCK_ALL = /^(1|true|yes)$/i.test(process.env.UNLOCK_ALL || '');
const PUBLIC_DIR = path.join(__dirname, 'public');
const courses = loadCourses(process.env.CONTENT_DIR || undefined);

// ── XP rules ────────────────────────────────────────────────────────────────
const XP = {
  lesson: 10,
  quizCorrect: 10, // per correct answer, awarded only for improvement over best
  quizPerfect: 50, // once per module
  quizPass: 25, // once per module, first time passing
  match: 2, // per pair matched, awarded only for improvement over best
  bossCorrect: 10,
  bossPass: 300,
};

const LEVELS = [
  { xp: 0, title: 'Cloud Curious' },
  { xp: 150, title: 'Console Clicker' },
  { xp: 400, title: 'Region Roamer' },
  { xp: 800, title: 'Availability Ace' },
  { xp: 1300, title: 'Elastic Engineer' },
  { xp: 1900, title: 'Well-Architected Apprentice' },
  { xp: 2600, title: 'Cloud Practitioner' },
  { xp: 3500, title: 'Cumulus Sage' },
];

const ACHIEVEMENTS = {
  first_steps: { name: 'First Steps', desc: 'Complete your first lesson', icon: '👣' },
  quiz_rookie: { name: 'Quiz Rookie', desc: 'Pass your first knowledge check', icon: '🎯' },
  flawless: { name: 'Flawless', desc: 'Get a perfect score on a knowledge check', icon: '💎' },
  bookworm: { name: 'Bookworm', desc: 'Complete 20 lessons', icon: '📚' },
  matchmaker: { name: 'Matchmaker', desc: 'Finish a Term Match round without mistakes', icon: '🧩' },
  streak_3: { name: 'On a Roll', desc: 'Study 3 days in a row', icon: '🔥' },
  streak_7: { name: 'Unstoppable', desc: 'Study 7 days in a row', icon: '☄️' },
  halfway: { name: 'Halfway There', desc: 'Pass half of the module checks', icon: '🧭' },
  all_modules: { name: 'Trailblazer', desc: 'Pass every module check', icon: '🗺️' },
  boss_slayer: { name: 'Citadel Conqueror', desc: 'Pass the final mock exam', icon: '🏆' },
  speedrunner: { name: 'Speedrunner', desc: 'Pass the mock exam in under 20 minutes', icon: '⏱️' },
  exam_ready: { name: 'Exam Ready', desc: 'Score 85%+ on the mock exam', icon: '🎓' },
};

// ── Content indexes ─────────────────────────────────────────────────────────
// Ids are unique across courses (checked by the loader), so one lookup per kind is enough.
const courseById = new Map(courses.map((c) => [c.id, c]));
const moduleById = new Map();
const lessonIndex = new Map(); // lesson id -> module id
const questionIndex = new Map();
for (const c of courses) {
  for (const { code, name, desc, icon } of c.badges) ACHIEVEMENTS[code] = { name, desc, icon };
  for (const m of c.modules) {
    moduleById.set(m.id, { ...m, courseId: c.id });
    for (const l of m.lessons) lessonIndex.set(l.id, m.id);
    for (const q of m.quiz) questionIndex.set(q.id, { ...q, moduleId: m.id });
  }
}
const totalModules = moduleById.size;
const courseOfModule = (moduleId) => courseById.get(moduleById.get(moduleId).courseId);

function requireCourse(id) {
  const c = courseById.get(id);
  if (!c) throw Object.assign(new Error('unknown course'), { status: 404 });
  return c;
}

const COURSE_LIST = courses.map(({ id, title, icon, blurb, modules }) => ({ id, title, icon, blurb, modules: modules.length }));

function publicCourse(course) {
  return {
    id: course.id,
    title: course.title,
    blurb: course.blurb,
    mapTitle: course.mapTitle,
    passPercent: course.passPercent,
    boss: course.boss,
    levels: LEVELS,
    achievements: ACHIEVEMENTS,
    xpRules: XP,
    modules: course.modules.map((m) => ({
      id: m.id,
      title: m.title,
      icon: m.icon,
      blurb: m.blurb,
      lessons: m.lessons,
      quiz: m.quiz.map(({ id, q, options }) => ({ id, q, options })),
      matchPairs: m.lessons.flatMap((l) => l.terms || []).length,
    })),
  };
}
const PUBLIC_COURSE_JSON = new Map(courses.map((c) => [c.id, JSON.stringify(publicCourse(c))]));

// ── Database ────────────────────────────────────────────────────────────────
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
const db = new DatabaseSync(DB_PATH);
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
  PRAGMA busy_timeout = 5000;
  CREATE TABLE IF NOT EXISTS players (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL UNIQUE COLLATE NOCASE,
    avatar TEXT NOT NULL DEFAULT '🧑‍🚀',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS xp_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    kind TEXT NOT NULL,
    ref TEXT NOT NULL,
    xp INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX IF NOT EXISTS idx_xp_player ON xp_events(player_id);
  CREATE TABLE IF NOT EXISTS lesson_progress (
    player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    lesson_id TEXT NOT NULL,
    completed_at TEXT NOT NULL DEFAULT (datetime('now')),
    PRIMARY KEY (player_id, lesson_id)
  );
  CREATE TABLE IF NOT EXISTS quiz_attempts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    module_id TEXT NOT NULL,
    correct INTEGER NOT NULL,
    total INTEGER NOT NULL,
    duration_ms INTEGER,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX IF NOT EXISTS idx_quiz_player ON quiz_attempts(player_id, module_id);
  CREATE TABLE IF NOT EXISTS question_stats (
    player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    question_id TEXT NOT NULL,
    seen INTEGER NOT NULL DEFAULT 0,
    correct INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (player_id, question_id)
  );
  CREATE TABLE IF NOT EXISTS achievements (
    player_id TEXT NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    code TEXT NOT NULL,
    unlocked_at TEXT NOT NULL DEFAULT (datetime('now')),
    PRIMARY KEY (player_id, code)
  );
`);

const stmt = {
  listPlayers: db.prepare(`
    SELECT p.id, p.name, p.avatar, COALESCE(SUM(x.xp), 0) AS xp
    FROM players p LEFT JOIN xp_events x ON x.player_id = p.id
    GROUP BY p.id ORDER BY xp DESC, p.name ASC`),
  getPlayer: db.prepare('SELECT id, name, avatar, created_at FROM players WHERE id = ?'),
  insertPlayer: db.prepare('INSERT INTO players (id, name, avatar) VALUES (?, ?, ?)'),
  deletePlayer: db.prepare('DELETE FROM players WHERE id = ?'),
  xpTotal: db.prepare('SELECT COALESCE(SUM(xp), 0) AS xp FROM xp_events WHERE player_id = ?'),
  xpByRef: db.prepare('SELECT COALESCE(SUM(xp), 0) AS xp FROM xp_events WHERE player_id = ? AND kind = ? AND ref = ?'),
  hasXp: db.prepare('SELECT 1 FROM xp_events WHERE player_id = ? AND kind = ? AND ref = ? LIMIT 1'),
  addXp: db.prepare('INSERT INTO xp_events (player_id, kind, ref, xp) VALUES (?, ?, ?, ?)'),
  activityDays: db.prepare(`SELECT DISTINCT date(created_at, 'localtime') AS d FROM xp_events WHERE player_id = ? ORDER BY d DESC`),
  lessons: db.prepare('SELECT lesson_id FROM lesson_progress WHERE player_id = ?'),
  completeLesson: db.prepare('INSERT OR IGNORE INTO lesson_progress (player_id, lesson_id) VALUES (?, ?)'),
  quizBest: db.prepare(`SELECT module_id, MAX(correct) AS best, MAX(total) AS total, COUNT(*) AS attempts
                        FROM quiz_attempts WHERE player_id = ? GROUP BY module_id`),
  quizBestFor: db.prepare('SELECT MAX(correct) AS best FROM quiz_attempts WHERE player_id = ? AND module_id = ?'),
  insertAttempt: db.prepare('INSERT INTO quiz_attempts (player_id, module_id, correct, total, duration_ms) VALUES (?, ?, ?, ?, ?)'),
  attempts: db.prepare(`SELECT module_id, correct, total, duration_ms, created_at FROM quiz_attempts
                        WHERE player_id = ? ORDER BY id DESC`),
  qstat: db.prepare(`INSERT INTO question_stats (player_id, question_id, seen, correct) VALUES (?, ?, 1, ?)
                     ON CONFLICT(player_id, question_id) DO UPDATE SET seen = seen + 1, correct = correct + excluded.correct`),
  weakQuestions: db.prepare(`SELECT question_id, seen, correct FROM question_stats
                             WHERE player_id = ? AND correct < seen ORDER BY (seen - correct) DESC, seen DESC`),
  achievements: db.prepare('SELECT code, unlocked_at FROM achievements WHERE player_id = ?'),
  unlock: db.prepare('INSERT OR IGNORE INTO achievements (player_id, code) VALUES (?, ?)'),
};

function tx(fn) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const r = fn();
    db.exec('COMMIT');
    return r;
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
}

// ── Game logic ──────────────────────────────────────────────────────────────
function levelFor(xp) {
  let idx = 0;
  for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i].xp) idx = i;
  const cur = LEVELS[idx];
  const next = LEVELS[idx + 1] || null;
  return {
    level: idx + 1,
    title: cur.title,
    floor: cur.xp,
    next: next ? next.xp : null,
    nextTitle: next ? next.title : null,
  };
}

function streakFor(playerId) {
  const days = stmt.activityDays.all(playerId).map((r) => r.d);
  if (!days.length) return 0;
  const toKey = (d) => d.toISOString().slice(0, 10);
  const local = (offsetDays) => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    d.setUTCDate(d.getUTCDate() - offsetDays);
    return toKey(d);
  };
  let start = days[0] === local(0) ? 0 : days[0] === local(1) ? 1 : -1;
  if (start < 0) return 0;
  const set = new Set(days);
  let n = 0;
  while (set.has(local(start + n))) n++;
  return n;
}

function bestScores(playerId) {
  const out = {};
  for (const r of stmt.quizBest.all(playerId)) {
    out[r.module_id] = { best: r.best, total: r.total, attempts: r.attempts };
  }
  return out;
}

function passed(best, total, course) {
  return total > 0 && (best / total) * 100 >= course.passPercent;
}

// XP, level, streak and badges are global. Everything else is scoped to one course.
function playerState(playerId, course) {
  const player = stmt.getPlayer.get(playerId);
  if (!player) return null;
  const { modules } = course;
  const moduleIds = new Set(modules.map((m) => m.id));
  const xp = stmt.xpTotal.get(playerId).xp;
  const lessons = stmt.lessons.all(playerId).map((r) => r.lesson_id)
    .filter((id) => moduleIds.has(lessonIndex.get(id)));
  const quiz = {};
  const match = {};
  const boss = { best: 0, attempts: 0, passed: false };
  for (const [k, v] of Object.entries(bestScores(playerId))) {
    if (k.startsWith('match:')) {
      if (moduleIds.has(k.slice(6))) match[k.slice(6)] = v;
    } else if (k === course.bossKey) {
      Object.assign(boss, v, { passed: passed(v.best, v.total, course) });
    } else if (moduleIds.has(k)) {
      quiz[k] = v;
    }
  }
  const cleared = (id) => Boolean(quiz[id]) && passed(quiz[id].best, quiz[id].total, course);
  const unlocked = modules.filter((m, i) => UNLOCK_ALL || i === 0 || cleared(modules[i - 1].id)).map((m) => m.id);
  const passedModules = modules.filter((m) => cleared(m.id)).map((m) => m.id);
  const weak = stmt.weakQuestions.all(playerId).map((r) => {
    const q = questionIndex.get(r.question_id);
    return q && moduleIds.has(q.moduleId) ? { id: q.id, moduleId: q.moduleId, q: q.q, seen: r.seen, correct: r.correct } : null;
  }).filter(Boolean).slice(0, 10);
  const recent = stmt.attempts.all(playerId)
    .filter((r) => moduleIds.has(r.module_id.replace(/^match:/, '')) || r.module_id === course.bossKey)
    .slice(0, 15)
    .map((r) => (r.module_id === course.bossKey ? { ...r, module_id: 'boss' } : r));
  return {
    courseId: course.id,
    player,
    xp,
    level: levelFor(xp),
    streak: streakFor(playerId),
    lessons,
    totalLessons: modules.reduce((n, m) => n + m.lessons.length, 0),
    quiz,
    match,
    boss,
    unlocked,
    passedModules,
    bossUnlocked: UNLOCK_ALL || passedModules.length === modules.length,
    achievements: stmt.achievements.all(playerId),
    recent,
    weak,
  };
}

function award(playerId, kind, ref, xp) {
  if (xp > 0) stmt.addXp.run(playerId, kind, ref, xp);
  return xp;
}

function checkAchievements(playerId, course, ctx = {}) {
  const st = playerState(playerId, course);
  const { modules } = course;
  const lessonsRead = stmt.lessons.all(playerId).length;
  const want = [];
  if (lessonsRead >= 1) want.push('first_steps');
  if (lessonsRead >= 20) want.push('bookworm');
  if (st.passedModules.length >= 1) want.push('quiz_rookie');
  if (st.passedModules.length >= Math.ceil(modules.length / 2)) want.push('halfway');
  if (st.passedModules.length === modules.length) want.push('all_modules');
  for (const [mid, s] of Object.entries(st.quiz)) {
    if (s.best === s.total) {
      want.push('flawless');
      for (const b of course.badges) if (b.aceModule === mid) want.push(b.code);
    }
  }
  if (st.streak >= 3) want.push('streak_3');
  if (st.streak >= 7) want.push('streak_7');
  if (ctx.perfectMatch) want.push('matchmaker');
  if (st.boss.passed) want.push('boss_slayer');
  if (ctx.bossPct >= 85) want.push('exam_ready');
  if (ctx.bossPassed && ctx.durationMs > 0 && ctx.durationMs < 20 * 60 * 1000) want.push('speedrunner');
  const newly = [];
  for (const code of new Set(want)) {
    const r = stmt.unlock.run(playerId, code);
    if (r.changes > 0) newly.push({ code, ...ACHIEVEMENTS[code] });
  }
  return newly;
}

function grade(questions, answers) {
  const results = [];
  let correct = 0;
  for (const q of questions) {
    const given = answers[q.id];
    const ok = Number.isInteger(given) && given === q.answer;
    if (ok) correct++;
    results.push({ id: q.id, given: Number.isInteger(given) ? given : null, answer: q.answer, correct: ok, explain: q.explain });
  }
  return { correct, total: questions.length, results };
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Boss exams are issued with a token so grading uses exactly the questions served.
const bossSessions = new Map(); // token -> { playerId, ids, startedAt }
function cleanupBoss() {
  const cutoff = Date.now() - 3 * 60 * 60 * 1000;
  for (const [k, v] of bossSessions) if (v.startedAt < cutoff) bossSessions.delete(k);
}

// ── HTTP helpers ────────────────────────────────────────────────────────────
function send(res, status, body, headers = {}) {
  const isStr = typeof body === 'string' || Buffer.isBuffer(body);
  res.writeHead(status, {
    'Content-Type': isStr ? headers['Content-Type'] || 'text/plain; charset=utf-8' : 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...headers,
  });
  res.end(isStr ? body : JSON.stringify(body));
}

function readJson(req, limit = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) {
        reject(Object.assign(new Error('payload too large'), { status: 413 }));
        req.destroy();
      } else chunks.push(c);
    });
    req.on('end', () => {
      if (!chunks.length) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(Object.assign(new Error('invalid JSON'), { status: 400 }));
      }
    });
    req.on('error', reject);
  });
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};

function serveStatic(req, res, pathname) {
  let rel = decodeURIComponent(pathname);
  if (rel === '/' || !path.extname(rel)) rel = '/index.html';
  const file = path.normalize(path.join(PUBLIC_DIR, rel));
  if (!file.startsWith(PUBLIC_DIR + path.sep)) return send(res, 403, 'forbidden');
  fs.readFile(file, (err, data) => {
    if (err) return send(res, 404, 'not found');
    send(res, 200, data, {
      'Content-Type': MIME[path.extname(file)] || 'application/octet-stream',
      'Cache-Control': rel === '/index.html' ? 'no-cache' : 'public, max-age=300',
    });
  });
}

// ── Routes ──────────────────────────────────────────────────────────────────
const routes = [];
const route = (method, pattern, handler) => {
  const keys = [];
  const re = new RegExp('^' + pattern.replace(/:(\w+)/g, (_, k) => (keys.push(k), '([^/]+)')) + '$');
  routes.push({ method, re, keys, handler });
};

function requirePlayer(id) {
  const p = stmt.getPlayer.get(id);
  if (!p) throw Object.assign(new Error('player not found'), { status: 404 });
  return p;
}

route('GET', '/healthz', () => ({ ok: true }));

route('GET', '/api/courses', () => ({ courses: COURSE_LIST }));

route('GET', '/api/courses/:courseId', (req, res, { courseId }) => {
  send(res, 200, PUBLIC_COURSE_JSON.get(requireCourse(courseId).id), { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-cache' });
  return undefined;
});

route('GET', '/api/players', () => ({ players: stmt.listPlayers.all().map((p) => ({ ...p, level: levelFor(p.xp) })) }));

route('POST', '/api/players', async (req) => {
  const body = await readJson(req);
  const name = String(body.name || '').trim().slice(0, 32);
  const avatar = String(body.avatar || '🧑‍🚀').slice(0, 16);
  if (name.length < 2) throw Object.assign(new Error('name must be at least 2 characters'), { status: 400 });
  const id = crypto.randomUUID();
  try {
    stmt.insertPlayer.run(id, name, avatar);
  } catch (e) {
    if (String(e.message).includes('UNIQUE')) throw Object.assign(new Error('that name is taken'), { status: 409 });
    throw e;
  }
  return { player: stmt.getPlayer.get(id) };
});

route('DELETE', '/api/players/:id', (req, res, { id }) => {
  requirePlayer(id);
  stmt.deletePlayer.run(id);
  return { ok: true };
});

route('GET', '/api/players/:id/courses/:courseId/state', (req, res, { id, courseId }) => {
  const st = playerState(id, requireCourse(courseId));
  if (!st) throw Object.assign(new Error('player not found'), { status: 404 });
  return st;
});

route('POST', '/api/players/:id/lessons/:lessonId/complete', (req, res, { id, lessonId }) => {
  requirePlayer(id);
  if (!lessonIndex.has(lessonId)) throw Object.assign(new Error('unknown lesson'), { status: 404 });
  const course = courseOfModule(lessonIndex.get(lessonId));
  const st = playerState(id, course);
  if (!st.unlocked.includes(lessonIndex.get(lessonId))) throw Object.assign(new Error('module locked'), { status: 403 });
  return tx(() => {
    const r = stmt.completeLesson.run(id, lessonId);
    const gained = r.changes > 0 ? award(id, 'lesson', lessonId, XP.lesson) : 0;
    const achievements = checkAchievements(id, course);
    return { gained, achievements, state: playerState(id, course) };
  });
});

route('POST', '/api/players/:id/quiz/:moduleId', async (req, res, { id, moduleId }) => {
  requirePlayer(id);
  const mod = moduleById.get(moduleId);
  if (!mod) throw Object.assign(new Error('unknown module'), { status: 404 });
  const course = courseOfModule(moduleId);
  const before = playerState(id, course);
  if (!before.unlocked.includes(moduleId)) throw Object.assign(new Error('module locked'), { status: 403 });
  const body = await readJson(req);
  const answers = body.answers && typeof body.answers === 'object' ? body.answers : {};
  const g = grade(mod.quiz, answers);
  return tx(() => {
    const prevBest = stmt.quizBestFor.get(id, moduleId).best ?? 0;
    stmt.insertAttempt.run(id, moduleId, g.correct, g.total, Number(body.durationMs) || null);
    for (const r of g.results) stmt.qstat.run(id, r.id, r.correct ? 1 : 0);
    let gained = 0;
    const breakdown = [];
    if (g.correct > prevBest) {
      const x = award(id, 'quiz', moduleId, (g.correct - prevBest) * XP.quizCorrect);
      gained += x;
      breakdown.push({ label: `New best: ${g.correct}/${g.total}`, xp: x });
    }
    const isPass = passed(g.correct, g.total, course);
    if (isPass && !stmt.hasXp.get(id, 'quiz-pass', moduleId)) {
      gained += award(id, 'quiz-pass', moduleId, XP.quizPass);
      breakdown.push({ label: 'Module cleared', xp: XP.quizPass });
    }
    if (g.correct === g.total && !stmt.hasXp.get(id, 'quiz-perfect', moduleId)) {
      gained += award(id, 'quiz-perfect', moduleId, XP.quizPerfect);
      breakdown.push({ label: 'Perfect score bonus', xp: XP.quizPerfect });
    }
    const achievements = checkAchievements(id, course);
    const after = playerState(id, course);
    const newlyUnlocked = after.unlocked.filter((m) => !before.unlocked.includes(m));
    return { ...g, passed: isPass, gained, breakdown, achievements, newlyUnlocked, bossUnlocked: after.bossUnlocked && !before.bossUnlocked, state: after };
  });
});

route('POST', '/api/players/:id/match/:moduleId', async (req, res, { id, moduleId }) => {
  requirePlayer(id);
  const mod = moduleById.get(moduleId);
  if (!mod) throw Object.assign(new Error('unknown module'), { status: 404 });
  const course = courseOfModule(moduleId);
  const st = playerState(id, course);
  if (!st.unlocked.includes(moduleId)) throw Object.assign(new Error('module locked'), { status: 403 });
  const body = await readJson(req);
  const pairs = mod.lessons.flatMap((l) => l.terms || []).length;
  const matched = Math.max(0, Math.min(pairs, Number(body.matched) || 0));
  const mistakes = Math.max(0, Number(body.mistakes) || 0);
  const score = Math.max(0, matched - Math.floor(mistakes / 2));
  const key = 'match:' + moduleId;
  return tx(() => {
    const prev = stmt.quizBestFor.get(id, key).best ?? 0;
    stmt.insertAttempt.run(id, key, score, pairs, Number(body.durationMs) || null);
    const gained = score > prev ? award(id, 'match', moduleId, (score - prev) * XP.match) : 0;
    const achievements = checkAchievements(id, course, { perfectMatch: matched === pairs && mistakes === 0 });
    return { score, pairs, gained, achievements, state: playerState(id, course) };
  });
});

route('POST', '/api/players/:id/courses/:courseId/boss/start', (req, res, { id, courseId }) => {
  requirePlayer(id);
  const course = requireCourse(courseId);
  const st = playerState(id, course);
  if (!st.bossUnlocked) throw Object.assign(new Error('pass every module check to unlock the boss'), { status: 403 });
  cleanupBoss();
  const pool = course.modules.flatMap((m) => m.quiz.map((q) => questionIndex.get(q.id)));
  const picked = shuffle(pool).slice(0, course.boss.questionCount);
  const token = crypto.randomUUID();
  bossSessions.set(token, { playerId: id, courseId, ids: picked.map((q) => q.id), startedAt: Date.now() });
  return {
    token,
    minutes: course.boss.minutes,
    questions: picked.map(({ id: qid, q, options, moduleId }) => ({ id: qid, q, options, moduleId })),
  };
});

route('POST', '/api/players/:id/courses/:courseId/boss/submit', async (req, res, { id, courseId }) => {
  requirePlayer(id);
  const body = await readJson(req);
  const sess = bossSessions.get(body.token);
  if (!sess || sess.playerId !== id || sess.courseId !== courseId) throw Object.assign(new Error('exam session expired — start again'), { status: 410 });
  bossSessions.delete(body.token);
  const durationMs = Date.now() - sess.startedAt;
  const course = requireCourse(sess.courseId);
  const questions = sess.ids.map((qid) => questionIndex.get(qid));
  const g = grade(questions, body.answers || {});
  const timedOut = durationMs > course.boss.minutes * 60 * 1000 + 15000;
  const pct = Math.round((g.correct / g.total) * 100);
  const isPass = !timedOut && pct >= course.passPercent;
  return tx(() => {
    const prevBest = stmt.quizBestFor.get(id, course.bossKey).best ?? 0;
    stmt.insertAttempt.run(id, course.bossKey, g.correct, g.total, durationMs);
    for (const r of g.results) stmt.qstat.run(id, r.id, r.correct ? 1 : 0);
    let gained = 0;
    const breakdown = [];
    if (g.correct > prevBest) {
      const x = award(id, 'boss', course.bossKey === 'boss' ? 'best' : course.bossKey, (g.correct - prevBest) * XP.bossCorrect);
      gained += x;
      breakdown.push({ label: `New best: ${g.correct}/${g.total}`, xp: x });
    }
    if (isPass && !stmt.hasXp.get(id, 'boss-pass', course.bossKey)) {
      gained += award(id, 'boss-pass', course.bossKey, XP.bossPass);
      breakdown.push({ label: 'Final exam passed', xp: XP.bossPass });
    }
    const achievements = checkAchievements(id, course, { bossPct: isPass ? pct : 0, bossPassed: isPass, durationMs });
    const results = g.results.map((r) => ({ ...r, q: questionIndex.get(r.id).q, options: questionIndex.get(r.id).options, moduleId: questionIndex.get(r.id).moduleId }));
    return { correct: g.correct, total: g.total, pct, passed: isPass, timedOut, durationMs, results, gained, breakdown, achievements, state: playerState(id, course) };
  });
});

route('GET', '/api/leaderboard', () => {
  const rows = stmt.listPlayers.all().map((p) => {
    const states = courses.map((c) => playerState(p.id, c));
    return { id: p.id, name: p.name, avatar: p.avatar, xp: p.xp, level: levelFor(p.xp), streak: states[0].streak, passed: states.reduce((n, s) => n + s.passedModules.length, 0), boss: states.some((s) => s.boss.passed), badges: states[0].achievements.length };
  });
  return { players: rows, totalModules };
});

// ── Server ──────────────────────────────────────────────────────────────────
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const pathname = url.pathname;
  try {
    for (const r of routes) {
      if (r.method !== req.method) continue;
      const m = pathname.match(r.re);
      if (!m) continue;
      const params = Object.fromEntries(r.keys.map((k, i) => [k, decodeURIComponent(m[i + 1])]));
      const out = await r.handler(req, res, params);
      if (out !== undefined) send(res, 200, out);
      return;
    }
    if (pathname.startsWith('/api/')) return send(res, 404, { error: 'not found' });
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, { error: 'method not allowed' });
    serveStatic(req, res, pathname);
  } catch (e) {
    const status = e.status || 500;
    if (status >= 500) console.error(e);
    send(res, status, { error: e.message || 'internal error' });
  }
});

server.listen(PORT, () => {
  console.log(`Cumulus Quest listening on :${PORT} (db: ${DB_PATH}${UNLOCK_ALL ? ', all modules unlocked' : ''})`);
});

function shutdown() {
  server.close(() => {
    try { db.close(); } catch {}
    process.exit(0);
  });
  setTimeout(() => process.exit(0), 5000).unref();
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
