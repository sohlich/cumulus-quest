'use strict';
/* Cumulus Quest — vanilla JS single-page app. */

const $app = document.getElementById('app');
const $top = document.getElementById('topbar');
const $toasts = document.getElementById('toasts');
const $modal = document.getElementById('modal');

const S = { courses: null, course: null, state: null, playerId: null, timer: null, keyHandler: null };
const AVATARS = ['🧑‍🚀', '🦊', '🐙', '🦉', '🐉', '🤖', '🦄', '🐧', '🐼', '🦖', '👾', '🧙'];
const LS_KEY = 'cumulus.playerId';
const LS_COURSE = 'cumulus.courseId';

// ── utils ────────────────────────────────────────────────────────────────
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const h = (html) => { $app.innerHTML = html; $app.focus({ preventScroll: true }); window.scrollTo(0, 0); };
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmtTime = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
const lsGet = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const lsSet = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} };

async function api(path, opts = {}) {
  // relative, so a path prefix such as /aws-learning/ is kept
  const res = await fetch('.' + path, {
    method: opts.method || 'GET',
    headers: opts.body ? { 'Content-Type': 'application/json' } : {},
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || res.statusText), { status: res.status });
  return data;
}

const mod = (id) => S.course.modules.find((m) => m.id === id);
const lessonById = (id) => { for (const m of S.course.modules) { const i = m.lessons.findIndex((l) => l.id === id); if (i >= 0) return { m, l: m.lessons[i], i }; } return null; };
const isUnlocked = (mid) => S.state.unlocked.includes(mid);
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

function stopTimers() {
  if (S.timer) clearInterval(S.timer);
  S.timer = null;
  if (S.keyHandler) document.removeEventListener('keydown', S.keyHandler);
  S.keyHandler = null;
}

// ── feedback: toasts, modal, confetti ─────────────────────────────────────
function toast(html, cls = '', icon = '✨', ms = 3800) {
  const el = document.createElement('div');
  el.className = `toast ${cls}`;
  el.innerHTML = `<span class="ic">${icon}</span><div>${html}</div>`;
  $toasts.appendChild(el);
  setTimeout(() => { el.style.transition = 'opacity .4s'; el.style.opacity = 0; setTimeout(() => el.remove(), 400); }, ms);
}

function modal(html) {
  return new Promise((resolve) => {
    $modal.innerHTML = `<div class="panel stack">${html}<div><button class="btn" data-close>Continue</button></div></div>`;
    $modal.hidden = false;
    const close = () => { $modal.hidden = true; $modal.innerHTML = ''; resolve(); };
    $modal.querySelector('[data-close]').onclick = close;
    $modal.onclick = (e) => { if (e.target === $modal) close(); };
  });
}

function confetti(n = 140) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.getElementById('confetti');
  const ctx = c.getContext('2d');
  c.width = innerWidth; c.height = innerHeight;
  const colors = ['#ffb347', '#ff8c42', '#7ee0d3', '#ffd166', '#ff6b8b', '#cfd5ff'];
  const ps = Array.from({ length: n }, () => ({
    x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight / 3,
    vx: (Math.random() - .5) * 14, vy: -Math.random() * 12 - 4,
    r: Math.random() * 6 + 3, c: colors[(Math.random() * colors.length) | 0], a: Math.random() * 6, va: (Math.random() - .5) * .3,
  }));
  let t = 0;
  (function frame() {
    ctx.clearRect(0, 0, c.width, c.height);
    for (const p of ps) {
      p.vy += .35; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.a += p.va;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * .6); ctx.restore();
    }
    if (++t < 160) requestAnimationFrame(frame); else ctx.clearRect(0, 0, c.width, c.height);
  })();
}

async function celebrate(res, prevLevel) {
  if (res.gained > 0) toast(`<b>+${res.gained} XP</b>`, 'xp', '⭐');
  for (const a of res.achievements || []) {
    toast(`<strong>Badge unlocked: ${esc(a.name)}</strong><br><span class="muted">${esc(a.desc)}</span>`, 'ach', a.icon, 5500);
  }
  if (res.achievements?.length) confetti(80);
  if (res.state) {
    S.state = res.state;
    renderTop();
    if (prevLevel && res.state.level.level > prevLevel) {
      confetti(200);
      await modal(`<div class="big">🎉</div><h2>Level ${res.state.level.level}!</h2><p class="muted">You are now a <strong>${esc(res.state.level.title)}</strong>.</p>`);
    }
  }
}

// ── top bar ───────────────────────────────────────────────────────────────
function renderTop() {
  if (!S.state) { $top.hidden = true; return; }
  const st = S.state;
  const lv = st.level;
  const span = lv.next ? lv.next - lv.floor : 1;
  const into = lv.next ? st.xp - lv.floor : 1;
  const route = location.hash.split('/')[1] || '';
  const nav = [...(S.courses.length > 1 ? [['courses', 'Courses']] : []), ['', 'Map'], ['badges', 'Badges'], ['review', 'Review'], ['leaderboard', 'Leaderboard']];
  $top.hidden = false;
  $top.innerHTML = `
    <a class="brand" href="#/"><img class="logo" src="favicon.svg" alt="">Cumulus Quest</a>
    <div class="who">
      <div class="avatar" title="${esc(st.player.name)}">${esc(st.player.avatar)}</div>
      <div class="xpwrap">
        <div class="xpline"><span><b>Lv ${lv.level}</b> · ${esc(lv.title)}</span><span class="mono">${st.xp}${lv.next ? ' / ' + lv.next : ''} XP</span></div>
        <div class="bar"><i style="width:${Math.min(100, pct(into, span))}%"></i></div>
      </div>
      <div class="chips">
        <span class="chip flame" title="Daily streak">🔥 ${st.streak}</span>
        <span class="chip" title="Badges">🏅 ${st.achievements.length}</span>
      </div>
    </div>
    <nav class="nav">${nav.map(([r, label]) => `<a href="#/${r}" class="${route === r ? 'active' : ''}">${label}</a>`).join('')}
      <a href="#/switch" title="Switch player">⇄</a></nav>`;
}

async function refreshState() {
  S.state = await api(`/api/players/${S.playerId}/courses/${S.course.id}/state`);
  renderTop();
}

const goHome = () => { if (location.hash === '#/' || location.hash === '') router(); else location.hash = '#/'; };

// ── views ─────────────────────────────────────────────────────────────────
async function viewWelcome() {
  S.state = null; renderTop();
  const { players } = await api('/api/players');
  let avatar = AVATARS[0];
  h(`
    <section class="hero">
      <div class="cloud">☁️</div>
      <h1>Cumulus Quest</h1>
      <p>Level up through ${S.courses.map((c) => `<strong>${esc(c.title)}</strong>`).join(', ')}: read bite-size lessons, clear knowledge checks to unlock the next island, and pass the final exam.</p>
    </section>
    <div class="stack">
      ${players.length ? `<section class="panel stack"><h2>Continue as…</h2><div class="players">
        ${players.map((p) => `<button class="player-card" data-id="${esc(p.id)}"><span class="avatar">${esc(p.avatar)}</span><span><strong>${esc(p.name)}</strong><br><small class="muted">Lv ${p.level.level} · ${p.xp} XP</small></span></button>`).join('')}
      </div></section>` : ''}
      <section class="panel stack">
        <h2>${players.length ? 'New adventurer' : 'Create your adventurer'}</h2>
        <form id="newp" class="stack">
          <input type="text" name="name" maxlength="32" placeholder="Your name" autocomplete="off" required>
          <div class="emoji-pick">${AVATARS.map((a, i) => `<button type="button" data-a="${a}" class="${i === 0 ? 'on' : ''}">${a}</button>`).join('')}</div>
          <div class="row"><button class="btn" type="submit">Start the quest →</button><span class="error" id="err"></span></div>
        </form>
      </section>
    </div>`);
  $app.querySelectorAll('.player-card').forEach((b) => (b.onclick = () => { S.playerId = b.dataset.id; lsSet(LS_KEY, S.playerId); goHome(); }));
  $app.querySelectorAll('.emoji-pick button').forEach((b) => (b.onclick = () => {
    $app.querySelectorAll('.emoji-pick button').forEach((x) => x.classList.remove('on'));
    b.classList.add('on'); avatar = b.dataset.a;
  }));
  document.getElementById('newp').onsubmit = async (e) => {
    e.preventDefault();
    try {
      const { player } = await api('/api/players', { method: 'POST', body: { name: e.target.elements.namedItem('name').value, avatar } });
      S.playerId = player.id; lsSet(LS_KEY, player.id);
      goHome();
    } catch (err) { document.getElementById('err').textContent = err.message; }
  };
}

function viewMap() {
  const st = S.state;
  const mods = S.course.modules;
  const current = mods.find((m) => isUnlocked(m.id) && !st.passedModules.includes(m.id));
  const stops = mods.map((m, i) => {
    const locked = !isUnlocked(m.id);
    const done = st.passedModules.includes(m.id);
    const q = st.quiz[m.id];
    const lessonsDone = m.lessons.filter((l) => st.lessons.includes(l.id)).length;
    const cls = locked ? 'locked' : done ? 'done' : current && current.id === m.id ? 'current' : '';
    return `
      <div class="stop ${i % 2 ? 'r' : ''}">
        <a class="node ${cls}" href="${locked ? 'javascript:void 0' : '#/m/' + m.id}" ${locked ? 'aria-disabled="true" title="Pass the previous module check to unlock"' : ''}>
          ${esc(m.icon)}${locked ? '<span class="lockicon">🔒</span>' : ''}${q ? `<span class="badge">${pct(q.best, q.total)}%</span>` : ''}
        </a>
        <div class="label">
          <span class="tag">Island ${i + 1}</span>
          <h3>${esc(m.title)}</h3>
          <div class="muted">${esc(m.blurb)}</div>
          <div class="mini"><span>📖 ${lessonsDone}/${m.lessons.length}</span>${st.match[m.id] ? `<span>🧩 ${st.match[m.id].best}/${st.match[m.id].total}</span>` : ''}</div>
        </div>
      </div>`;
  }).join('');
  const boss = S.course.boss;
  const bossCls = st.bossUnlocked ? (st.boss.passed ? 'done' : current ? '' : 'current') : 'locked';
  const done = st.passedModules.length;
  h(`
    <div class="map-head spread">
      <div><h1>${esc(S.course.mapTitle || 'The Archipelago')}</h1><p class="muted">Clear each island's knowledge check (${S.course.passPercent}%+) to unlock the next.</p></div>
      <div class="panel" style="padding:14px 18px;min-width:230px">
        <div class="xpline"><span>Islands cleared</span><b class="mono">${done}/${mods.length}</b></div>
        <div class="bar mint"><i style="width:${pct(done, mods.length)}%"></i></div>
        <div class="xpline" style="margin-top:8px"><span>Lessons read</span><b class="mono">${st.lessons.length}/${st.totalLessons}</b></div>
        <div class="bar"><i style="width:${pct(st.lessons.length, st.totalLessons)}%"></i></div>
      </div>
    </div>
    ${current ? `<div class="panel spread" style="margin:16px 0"><div><span class="tag">Next up</span><h3 style="margin:0">${esc(current.icon)} ${esc(current.title)}</h3></div><a class="btn" href="#/m/${current.id}">Continue →</a></div>` : ''}
    <div class="trail" id="trail">
      <svg class="path" id="trailsvg" preserveAspectRatio="none"></svg>
      ${stops}
      <div class="stop ${mods.length % 2 ? 'r' : ''}">
        <a class="node boss ${bossCls}" href="${st.bossUnlocked ? '#/boss' : 'javascript:void 0'}">🏰${!st.bossUnlocked ? '<span class="lockicon">🔒</span>' : ''}${st.boss.attempts ? `<span class="badge">${pct(st.boss.best, st.boss.total)}%</span>` : ''}</a>
        <div class="label"><span class="tag" style="color:var(--rose)">Final boss</span><h3>${esc(boss.title)}</h3><div class="muted">${esc(boss.blurb)}</div></div>
      </div>
    </div>`);
  drawTrail();
}

function drawTrail() {
  const trail = document.getElementById('trail');
  const svg = document.getElementById('trailsvg');
  if (!trail || !svg) return;
  const box = trail.getBoundingClientRect();
  const pts = [...trail.querySelectorAll('.node')].map((n) => { const r = n.getBoundingClientRect(); return [r.left - box.left + r.width / 2, r.top - box.top + r.height / 2]; });
  svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
  let d = '';
  pts.forEach(([x, y], i) => {
    if (!i) { d += `M${x},${y}`; return; }
    const [px, py] = pts[i - 1];
    const my = (py + y) / 2;
    d += ` C${px},${my} ${x},${my} ${x},${y}`;
  });
  svg.innerHTML = `<path d="${d}"/>`;
}
window.addEventListener('resize', () => { if (document.getElementById('trail')) drawTrail(); });

function viewModule(id) {
  const m = mod(id);
  if (!m) return viewNotFound();
  if (!isUnlocked(id)) { toast('That island is still locked.', '', '🔒'); location.hash = '#/'; return; }
  const st = S.state;
  const q = st.quiz[id];
  const mt = st.match[id];
  const allRead = m.lessons.every((l) => st.lessons.includes(l.id));
  h(`
    <a class="back" href="#/">← Map</a>
    <div class="panel stack">
      <div class="module-hero"><span class="big">${esc(m.icon)}</span><div><span class="tag">Island ${S.course.modules.indexOf(m) + 1}</span><h1>${esc(m.title)}</h1><p class="muted" style="margin:0">${esc(m.blurb)}</p></div></div>
    </div>
    <div class="stack" style="margin-top:16px">
      <section class="panel stack">
        <h2>📖 Lessons</h2>
        <ul class="lesson-list">${m.lessons.map((l, i) => {
          const done = st.lessons.includes(l.id);
          return `<li><a href="#/l/${l.id}"><span class="check ${done ? 'on' : ''}">${done ? '✓' : i + 1}</span><span style="flex:1">${esc(l.title)}</span><span class="muted mono">${done ? '' : '+10 XP'}</span></a></li>`;
        }).join('')}</ul>
      </section>
      <div class="activities">
        <section class="panel activity">
          <span class="icon">🎯</span><h3>Knowledge check</h3>
          <p class="muted" style="margin:0">${m.quiz.length} questions · ${S.course.passPercent}% unlocks the next island.${allRead ? '' : ' Tip: read the lessons first.'}</p>
          ${q ? `<div class="xpline"><span>Best</span><b class="mono">${q.best}/${q.total} (${pct(q.best, q.total)}%)</b></div><div class="bar mint"><i style="width:${pct(q.best, q.total)}%"></i></div>` : ''}
          <div><a class="btn" href="#/q/${id}">${q ? 'Retry' : 'Start'} check</a></div>
        </section>
        <section class="panel activity">
          <span class="icon">🧩</span><h3>Term Match</h3>
          <p class="muted" style="margin:0">Pair ${m.matchPairs} key terms with their definitions against the clock.</p>
          ${mt ? `<div class="xpline"><span>Best</span><b class="mono">${mt.best}/${mt.total}</b></div>` : ''}
          <div><a class="btn mint" href="#/match/${id}">Play</a></div>
        </section>
      </div>
    </div>`);
}

function viewLesson(id) {
  const found = lessonById(id);
  if (!found) return viewNotFound();
  const { m, l, i } = found;
  if (!isUnlocked(m.id)) { location.hash = '#/'; return; }
  const done = S.state.lessons.includes(id);
  const next = m.lessons[i + 1];
  const prev = m.lessons[i - 1];
  h(`
    <a class="back" href="#/m/${m.id}">← ${esc(m.title)}</a>
    <article class="panel stack lesson-body">
      <span class="tag">Lesson ${i + 1} of ${m.lessons.length}</span>
      <h1>${esc(l.title)}</h1>
      <ul>${l.points.map((p) => `<li>${md(p)}</li>`).join('')}</ul>
      ${(l.deeper || []).map((d) => `<details><summary>🔬 ${esc(d.title)}</summary><ul>${d.points.map((p) => `<li>${md(p)}</li>`).join('')}</ul></details>`).join('')}
      ${l.links?.length ? `<h3>📚 Further reading</h3><ul>${l.links.filter((x) => /^https?:\/\//.test(x.url)).map((x) => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.label)}</a></li>`).join('')}</ul>` : ''}
      ${l.terms?.length ? `<h3>🔑 Key terms</h3><div class="terms">${l.terms.map((t) => `<div class="term"><b>${esc(t.t)}</b>${esc(t.d)}</div>`).join('')}</div>` : ''}
    </article>
    <div class="spread" style="margin-top:16px">
      <div>${prev ? `<a class="btn ghost" href="#/l/${prev.id}">← ${esc(prev.title)}</a>` : ''}</div>
      <div class="row">
        <button class="btn" id="complete">${done ? (next ? 'Next lesson →' : 'Back to island →') : 'Complete lesson · +10 XP'}</button>
      </div>
    </div>`);
  document.getElementById('complete').onclick = async () => {
    if (!done) {
      const prevLevel = S.state.level.level;
      try {
        const res = await api(`/api/players/${S.playerId}/lessons/${id}/complete`, { method: 'POST' });
        await celebrate(res, prevLevel);
      } catch (e) { toast(esc(e.message), '', '⚠️'); return; }
    }
    location.hash = next ? `#/l/${next.id}` : `#/m/${m.id}`;
  };
}

function viewQuiz(id) {
  const m = mod(id);
  if (!m) return viewNotFound();
  if (!isUnlocked(id)) { location.hash = '#/'; return; }
  const qs = m.quiz;
  const answers = {};
  let idx = 0;
  const started = Date.now();

  const render = () => {
    const q = qs[idx];
    h(`
      <a class="back" href="#/m/${id}">← ${esc(m.title)}</a>
      <section class="panel">
        <div class="qhead"><span class="tag">Knowledge check · ${esc(m.title)}</span><span class="mono muted">${idx + 1} / ${qs.length}</span></div>
        <div class="bar"><i style="width:${pct(idx, qs.length)}%"></i></div>
        <div class="question">${esc(q.q)}</div>
        <div class="options">${q.options.map((o, i) => `<button class="option ${answers[q.id] === i ? 'sel' : ''}" data-i="${i}"><span class="k">${i + 1}</span>${esc(o)}</button>`).join('')}</div>
        <div class="spread" style="margin-top:18px">
          <button class="btn ghost small" id="prev" ${idx === 0 ? 'disabled' : ''}>← Back</button>
          <button class="btn" id="next" ${answers[q.id] == null ? 'disabled' : ''}>${idx === qs.length - 1 ? 'Submit answers' : 'Next →'}</button>
        </div>
        <p class="muted" style="font-size:.8rem;margin:12px 0 0">Keys: 1–${q.options.length} to choose, Enter to continue.</p>
      </section>`);
    $app.querySelectorAll('.option').forEach((b) => (b.onclick = () => { answers[q.id] = Number(b.dataset.i); render(); }));
    document.getElementById('prev').onclick = () => { idx--; render(); };
    document.getElementById('next').onclick = advance;
  };
  const advance = async () => {
    if (answers[qs[idx].id] == null) return;
    if (idx < qs.length - 1) { idx++; render(); return; }
    stopTimers();
    const prevLevel = S.state.level.level;
    try {
      const res = await api(`/api/players/${S.playerId}/quiz/${id}`, { method: 'POST', body: { answers, durationMs: Date.now() - started } });
      renderQuizResult(m, res);
      if (res.passed) confetti();
      await celebrate(res, prevLevel);
      for (const nm of res.newlyUnlocked || []) toast(`New island unlocked: <strong>${esc(mod(nm).title)}</strong>`, 'ach', '🗺️', 5000);
      if (res.bossUnlocked) toast(`<strong>${esc(S.course.boss.title)} is open!</strong>`, 'ach', '🏰', 6000);
    } catch (e) { toast(esc(e.message), '', '⚠️'); }
  };
  S.keyHandler = (e) => {
    const q = qs[idx];
    if (!q) return;
    const n = Number(e.key);
    if (n >= 1 && n <= q.options.length) { answers[q.id] = n - 1; render(); }
    else if (e.key === 'Enter') advance();
  };
  document.addEventListener('keydown', S.keyHandler);
  render();
}

function scoreRing(correct, total, passedFlag) {
  const p = pct(correct, total);
  const r = 64, c = 2 * Math.PI * r;
  return `<div class="score-ring"><svg width="150" height="150"><circle cx="75" cy="75" r="${r}" stroke="rgba(255,255,255,.08)" stroke-width="12" fill="none"/>
    <circle cx="75" cy="75" r="${r}" stroke="${passedFlag ? 'var(--mint)' : 'var(--rose)'}" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p / 100)}"/></svg><div class="num">${p}%</div></div>`;
}

function reviewList(items, lookup) {
  return items.map((r, n) => {
    const q = lookup(r.id);
    return `<div class="review-item ${r.correct ? 'ok' : 'ko'}">
      <div class="spread"><strong>${n + 1}. ${esc(q.q)}</strong><span>${r.correct ? '✅' : '❌'}</span></div>
      <div class="options" style="margin-top:10px">${q.options.map((o, i) => `<div class="option ${i === r.answer ? 'right' : i === r.given ? 'wrong' : ''}" style="cursor:default"><span class="k">${i + 1}</span>${esc(o)}</div>`).join('')}</div>
      ${r.explain ? `<div class="explain">💡 ${esc(r.explain)}</div>` : ''}
    </div>`;
  }).join('');
}

function renderQuizResult(m, res) {
  const qById = (qid) => m.quiz.find((q) => q.id === qid);
  const next = S.course.modules[S.course.modules.indexOf(m) + 1];
  h(`
    <a class="back" href="#/m/${m.id}">← ${esc(m.title)}</a>
    <section class="panel stack" style="text-align:center">
      ${scoreRing(res.correct, res.total, res.passed)}
      <h1>${res.passed ? (res.correct === res.total ? 'Flawless!' : 'Island cleared!') : 'Not quite yet'}</h1>
      <p class="muted">${res.correct} of ${res.total} correct · ${S.course.passPercent}% needed to pass</p>
      ${res.breakdown.length ? `<ul class="breakdown" style="max-width:380px;margin:0 auto">${res.breakdown.map((b) => `<li><span>${esc(b.label)}</span><b>+${b.xp} XP</b></li>`).join('')}</ul>` : '<p class="muted">No new XP — beat your best score to earn more.</p>'}
      <div class="row" style="justify-content:center">
        <a class="btn ghost" href="#/q/${m.id}">Retry</a>
        ${res.passed && next ? `<a class="btn" href="#/m/${next.id}">Next island: ${esc(next.title)} →</a>` : ''}
        ${res.passed && !next ? `<a class="btn" href="#/boss">To the final exam →</a>` : ''}
        ${!res.passed ? `<a class="btn" href="#/m/${m.id}">Review lessons</a>` : ''}
      </div>
    </section>
    <h2 style="margin-top:24px">Review</h2>
    <div class="stack">${reviewList(res.results, qById)}</div>`);
}

function viewMatch(id) {
  const m = mod(id);
  if (!m) return viewNotFound();
  if (!isUnlocked(id)) { location.hash = '#/'; return; }
  const pairs = m.lessons.flatMap((l) => l.terms || []).map((t, i) => ({ ...t, k: i }));
  const terms = shuffle(pairs);
  const defs = shuffle(pairs);
  let selT = null, selD = null, matched = 0, mistakes = 0;
  const started = Date.now();
  h(`
    <a class="back" href="#/m/${id}">← ${esc(m.title)}</a>
    <section class="panel stack">
      <div class="spread"><div><span class="tag">Term Match</span><h2 style="margin:0">${esc(m.icon)} ${esc(m.title)}</h2></div>
        <div class="row"><span class="chip">✅ <span id="mm">0</span>/${pairs.length}</span><span class="chip">❌ <span id="mx">0</span></span><span class="timer" id="mt">00:00</span></div></div>
      <p class="muted" style="margin:0">Pick a term, then its definition. Every two mistakes cost a point.</p>
      <div class="match-board">
        <div class="match-col">${terms.map((t) => `<button class="tile" data-k="${t.k}" data-side="t">${esc(t.t)}</button>`).join('')}</div>
        <div class="match-col">${defs.map((t) => `<button class="tile def" data-k="${t.k}" data-side="d">${esc(t.d)}</button>`).join('')}</div>
      </div>
    </section>`);
  S.timer = setInterval(() => { const el = document.getElementById('mt'); if (el) el.textContent = fmtTime(Date.now() - started); }, 500);
  const check = async () => {
    if (!selT || !selD) return;
    const a = selT, b = selD;
    selT = selD = null;
    if (a.dataset.k === b.dataset.k) {
      a.classList.add('gone'); b.classList.add('gone');
      document.getElementById('mm').textContent = ++matched;
      if (matched === pairs.length) {
        stopTimers();
        const prevLevel = S.state.level.level;
        try {
          const res = await api(`/api/players/${S.playerId}/match/${id}`, { method: 'POST', body: { matched, mistakes, durationMs: Date.now() - started } });
          confetti(90);
          h(`<a class="back" href="#/m/${id}">← ${esc(m.title)}</a>
            <section class="panel stack" style="text-align:center"><div style="font-size:3.5rem">🧩</div><h1>${mistakes === 0 ? 'Perfect match!' : 'All matched!'}</h1>
            <p class="muted">Score ${res.score}/${res.pairs} · ${mistakes} mistakes · ${fmtTime(Date.now() - started)}</p>
            <p>${res.gained ? `<strong style="color:var(--sun)">+${res.gained} XP</strong>` : '<span class="muted">Beat your best score to earn more XP.</span>'}</p>
            <div class="row" style="justify-content:center"><a class="btn ghost" href="#/match/${id}">Play again</a><a class="btn" href="#/m/${id}">Back to island</a></div></section>`);
          await celebrate(res, prevLevel);
        } catch (e) { toast(esc(e.message), '', '⚠️'); }
      }
    } else {
      mistakes++;
      document.getElementById('mx').textContent = mistakes;
      [a, b].forEach((el) => { el.classList.add('shake'); setTimeout(() => el.classList.remove('shake', 'sel'), 380); });
      return;
    }
  };
  $app.querySelectorAll('.tile').forEach((el) => (el.onclick = () => {
    const side = el.dataset.side;
    if (side === 't') { selT?.classList.remove('sel'); selT = el; } else { selD?.classList.remove('sel'); selD = el; }
    el.classList.add('sel');
    check();
  }));
}

function viewBoss() {
  const st = S.state;
  const boss = S.course.boss;
  if (!st.bossUnlocked) {
    h(`<a class="back" href="#/">← Map</a><section class="panel boss-hero stack"><div class="castle">🏰🔒</div><h1>${esc(boss.title)}</h1>
      <p class="muted">The gates open once every island's knowledge check is cleared. ${st.passedModules.length}/${S.course.modules.length} done.</p></section>`);
    return;
  }
  h(`<a class="back" href="#/">← Map</a>
    <section class="panel boss-hero stack">
      <div class="castle">🏰</div><h1>${esc(boss.title)}</h1>
      <p class="muted">${esc(boss.blurb)}</p>
      <div class="row" style="justify-content:center">
        <span class="chip">❓ ${boss.questionCount} questions</span><span class="chip">⏳ ${boss.minutes} min</span><span class="chip">🎯 ${S.course.passPercent}% to pass</span>
        ${st.boss.attempts ? `<span class="chip">🏅 Best ${pct(st.boss.best, st.boss.total)}%</span>` : ''}
      </div>
      <p class="muted" style="font-size:.9rem">${esc(boss.note || 'No feedback until you submit; you can flag questions to revisit.')} Passing grants <strong>+${S.course.xpRules.bossPass} XP</strong>.</p>
      <div><button class="btn" id="go">Start the exam ⚔️</button></div>
    </section>`);
  document.getElementById('go').onclick = startBoss;
}

async function startBoss() {
  let exam;
  try { exam = await api(`/api/players/${S.playerId}/courses/${S.course.id}/boss/start`, { method: 'POST' }); }
  catch (e) { toast(esc(e.message), '', '⚠️'); return; }
  const answers = {}, flags = new Set();
  const deadline = Date.now() + exam.minutes * 60 * 1000;
  let idx = 0, submitted = false;
  const qs = exam.questions;

  const render = () => {
    const q = qs[idx];
    const m = mod(q.moduleId);
    h(`
      <section class="panel stack">
        <div class="spread"><span class="tag" style="color:var(--rose)">🏰 Final exam · Q${idx + 1}/${qs.length}</span>
          <div class="row"><span class="muted" style="font-size:.85rem">${Object.keys(answers).length} answered</span><span class="timer" id="bt">--:--</span></div></div>
        <div class="bar"><i style="width:${pct(Object.keys(answers).length, qs.length)}%"></i></div>
        <div class="muted" style="font-size:.8rem">${esc(m?.icon || '')} ${esc(m?.title || '')}</div>
        <div class="question" style="margin-top:0">${esc(q.q)}</div>
        <div class="options">${q.options.map((o, i) => `<button class="option ${answers[q.id] === i ? 'sel' : ''}" data-i="${i}"><span class="k">${i + 1}</span>${esc(o)}</button>`).join('')}</div>
        <div class="spread">
          <div class="row"><button class="btn ghost small" id="prev" ${idx === 0 ? 'disabled' : ''}>← Prev</button>
            <button class="btn ghost small" id="flag">${flags.has(q.id) ? '🚩 Unflag' : '🏳️ Flag'}</button></div>
          <div class="row">${idx < qs.length - 1 ? '<button class="btn small" id="next">Next →</button>' : ''}<button class="btn ${idx === qs.length - 1 ? '' : 'ghost'} small" id="submit">Submit exam</button></div>
        </div>
        <div class="qnav">${qs.map((x, i) => `<button class="${answers[x.id] != null ? 'ans' : ''} ${flags.has(x.id) ? 'flag' : ''} ${i === idx ? 'cur' : ''}" data-j="${i}">${i + 1}</button>`).join('')}</div>
      </section>`);
    tick();
    $app.querySelectorAll('.option').forEach((b) => (b.onclick = () => { answers[q.id] = Number(b.dataset.i); render(); }));
    $app.querySelectorAll('.qnav button').forEach((b) => (b.onclick = () => { idx = Number(b.dataset.j); render(); }));
    document.getElementById('prev').onclick = () => { idx--; render(); };
    document.getElementById('flag').onclick = () => { flags.has(q.id) ? flags.delete(q.id) : flags.add(q.id); render(); };
    const nx = document.getElementById('next'); if (nx) nx.onclick = () => { idx++; render(); };
    document.getElementById('submit').onclick = () => {
      const left = qs.length - Object.keys(answers).length;
      if (left > 0 && !confirmInline(left)) return;
      submit();
    };
  };
  // Avoid native confirm() dialogs; use a two-click confirmation instead.
  let armed = false;
  const confirmInline = (left) => {
    if (armed) return true;
    armed = true;
    toast(`${left} unanswered — click Submit again to finish anyway.`, '', '⚠️');
    setTimeout(() => (armed = false), 4000);
    return false;
  };
  const tick = () => {
    const el = document.getElementById('bt');
    const left = deadline - Date.now();
    if (el) { el.textContent = fmtTime(left); el.classList.toggle('low', left < 5 * 60 * 1000); }
    if (left <= 0 && !submitted) { toast('Time is up!', '', '⏰'); submit(); }
  };
  const submit = async () => {
    if (submitted) return;
    submitted = true;
    stopTimers();
    const prevLevel = S.state.level.level;
    try {
      const res = await api(`/api/players/${S.playerId}/courses/${S.course.id}/boss/submit`, { method: 'POST', body: { token: exam.token, answers } });
      const byMod = {};
      for (const r of res.results) { (byMod[r.moduleId] ||= { c: 0, t: 0 }); byMod[r.moduleId].t++; if (r.correct) byMod[r.moduleId].c++; }
      h(`<a class="back" href="#/">← Map</a>
        <section class="panel stack boss-hero">
          ${scoreRing(res.correct, res.total, res.passed)}
          <h1>${res.passed ? 'Exam passed! 🏆' : res.timedOut ? 'Out of time…' : 'Not passed… for now'}</h1>
          <p class="muted">${res.correct}/${res.total} correct · ${fmtTime(res.durationMs)}${S.course.boss.scaledScore ? ` · scaled ≈ ${Math.round(100 + (res.pct / 100) * 900)}/1000` : ''}</p>
          ${res.breakdown.length ? `<ul class="breakdown" style="max-width:380px;margin:0 auto">${res.breakdown.map((b) => `<li><span>${esc(b.label)}</span><b>+${b.xp} XP</b></li>`).join('')}</ul>` : ''}
          <div class="row" style="justify-content:center"><a class="btn ghost" href="#/review">Review weak spots</a><button class="btn" id="again">Try again</button></div>
        </section>
        <section class="panel stack" style="margin-top:16px"><h2>By island</h2>
          ${Object.entries(byMod).map(([mid, v]) => `<div><div class="xpline"><span>${esc(mod(mid).icon)} ${esc(mod(mid).title)}</span><b class="mono">${v.c}/${v.t}</b></div><div class="bar ${pct(v.c, v.t) >= 70 ? 'mint' : ''}"><i style="width:${pct(v.c, v.t)}%"></i></div></div>`).join('')}
        </section>
        <h2 style="margin-top:24px">Review</h2>
        <div class="stack">${reviewList(res.results, (qid) => res.results.find((r) => r.id === qid))}</div>`);
      document.getElementById('again').onclick = () => viewBoss();
      if (res.passed) confetti(260);
      await celebrate(res, prevLevel);
    } catch (e) { toast(esc(e.message), '', '⚠️'); }
  };
  S.timer = setInterval(tick, 1000);
  S.keyHandler = (e) => {
    const q = qs[idx];
    const n = Number(e.key);
    if (n >= 1 && n <= q.options.length) { answers[q.id] = n - 1; render(); }
    else if (e.key === 'ArrowRight' && idx < qs.length - 1) { idx++; render(); }
    else if (e.key === 'ArrowLeft' && idx > 0) { idx--; render(); }
  };
  document.addEventListener('keydown', S.keyHandler);
  render();
}

function viewBadges() {
  const have = new Map(S.state.achievements.map((a) => [a.code, a.unlocked_at]));
  const all = Object.entries(S.course.achievements);
  h(`<h1>Badges</h1><p class="muted">${have.size} of ${all.length} unlocked.</p>
    <div class="grid">${all.map(([code, a]) => `<div class="badge-card ${have.has(code) ? '' : 'off'}"><span class="ic">${a.icon}</span><strong>${esc(a.name)}</strong><small>${esc(a.desc)}</small>${have.has(code) ? `<small class="mono">${esc(have.get(code).slice(0, 10))}</small>` : ''}</div>`).join('')}</div>
    <h2 style="margin-top:28px">Levels</h2>
    <div class="panel"><table class="lb"><tr><th>Lv</th><th>Title</th><th>XP</th></tr>
    ${S.course.levels.map((l, i) => `<tr class="${S.state.level.level === i + 1 ? 'me' : ''}"><td class="rank">${i + 1}</td><td>${esc(l.title)}</td><td class="mono">${l.xp}</td></tr>`).join('')}</table></div>`);
}

async function viewLeaderboard() {
  const { players, totalModules } = await api('/api/leaderboard');
  h(`<h1>Leaderboard</h1><p class="muted">Everyone studying on this server.</p>
    <div class="panel"><table class="lb"><thead><tr><th>#</th><th>Player</th><th>Level</th><th>XP</th><th>Islands</th><th>🔥</th><th>🏅</th></tr></thead><tbody>
    ${players.map((p, i) => `<tr class="${p.id === S.playerId ? 'me' : ''}"><td class="rank">${['🥇', '🥈', '🥉'][i] || i + 1}</td><td>${esc(p.avatar)} ${esc(p.name)}${p.boss ? ' 🏆' : ''}</td><td>${p.level.level} · <span class="muted">${esc(p.level.title)}</span></td><td class="mono">${p.xp}</td><td class="mono">${p.passed}/${totalModules}</td><td class="mono">${p.streak}</td><td class="mono">${p.badges}</td></tr>`).join('')}
    </tbody></table></div>`);
}

function viewReview() {
  const st = S.state;
  const recent = st.recent.filter((r) => !r.module_id.startsWith('match:'));
  h(`<h1>Review</h1><p class="muted">Questions you have missed most, and your recent attempts.</p>
    <section class="panel stack"><h2>🎯 Weak spots</h2>
      ${st.weak.length ? st.weak.map((w) => `<div class="review-item ko"><div class="spread"><strong>${esc(w.q)}</strong><span class="mono muted">${w.correct}/${w.seen}</span></div>
        <div class="muted" style="font-size:.85rem;margin-top:6px">${esc(mod(w.moduleId).icon)} ${esc(mod(w.moduleId).title)} · <a href="#/m/${w.moduleId}">revisit island</a></div></div>`).join('') : '<p class="muted">No misses yet — keep going!</p>'}
    </section>
    <section class="panel stack" style="margin-top:16px"><h2>🕑 Recent attempts</h2>
      ${recent.length ? `<table class="lb"><tr><th>When</th><th>What</th><th>Score</th><th>Time</th></tr>${recent.map((r) => `<tr><td class="mono">${esc(r.created_at.slice(0, 16))}</td><td>${r.module_id === 'boss' ? '🏰 Final exam' : esc(mod(r.module_id)?.title || r.module_id)}</td><td class="mono">${r.correct}/${r.total}</td><td class="mono">${r.duration_ms ? fmtTime(r.duration_ms) : '–'}</td></tr>`).join('')}</table>` : '<p class="muted">Nothing yet.</p>'}
    </section>`);
}

function viewNotFound() {
  h(`<section class="panel stack" style="text-align:center"><div style="font-size:3rem">🌫️</div><h1>Lost in the clouds</h1><a class="btn" href="#/">Back to the map</a></section>`);
}

function viewCourses() {
  h(`<h1>Courses</h1><p class="muted">XP, level, streak and badges count across all courses.</p>
    <div class="stack">${S.courses.map((c) => `<section class="panel spread"><div><h3 style="margin:0">${esc(c.icon)} ${esc(c.title)}${c.id === S.course.id ? ' <span class="tag">Current</span>' : ''}</h3><div class="muted">${esc(c.blurb)} · ${c.modules} modules</div></div><a class="btn" href="#/c/${c.id}">Open →</a></section>`).join('')}</div>`);
}

async function selectCourse(id) {
  const known = S.courses.find((c) => c.id === id) || S.courses[0];
  if (S.course?.id !== known.id) S.course = await api(`/api/courses/${known.id}`);
  lsSet(LS_COURSE, known.id);
}

// ── router ────────────────────────────────────────────────────────────────
async function router() {
  stopTimers();
  const parts = location.hash.replace(/^#\/?/, '').split('/');
  const [r, arg] = parts;
  try {
    if (!S.courses) S.courses = (await api('/api/courses')).courses;
    if (r === 'c') { await selectCourse(arg); location.hash = '#/'; return; }
    if (!S.course) await selectCourse(lsGet(LS_COURSE));
    if (r === 'switch') { S.playerId = null; lsSet(LS_KEY, null); history.replaceState(null, '', '#/'); return viewWelcome(); }
    if (!S.playerId) S.playerId = lsGet(LS_KEY);
    if (!S.playerId) return viewWelcome();
    try { await refreshState(); }
    catch (e) { if (e.status === 404) { S.playerId = null; lsSet(LS_KEY, null); return viewWelcome(); } throw e; }
    switch (r) {
      case '': case undefined: return viewMap();
      case 'courses': return viewCourses();
      case 'm': return viewModule(arg);
      case 'l': return viewLesson(arg);
      case 'q': return viewQuiz(arg);
      case 'match': return viewMatch(arg);
      case 'boss': return viewBoss();
      case 'badges': return viewBadges();
      case 'leaderboard': return viewLeaderboard();
      case 'review': return viewReview();
      default: return viewNotFound();
    }
  } catch (e) {
    console.error(e);
    h(`<section class="panel stack"><h2>Something went wrong</h2><p class="error">${esc(e.message)}</p><a class="btn" href="#/">Retry</a></section>`);
  }
}

window.addEventListener('hashchange', router);
router();
