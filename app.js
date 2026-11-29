'use strict';
/* しゃべTOEIC — 喋る練習（音声認識）＋電車で読む教材（単語・聞き流し・ダブルパッセージ） */

const UNITS = window.UNITS || [];
const $view = document.getElementById('view');
const INTERVALS = [1, 3, 7, 14, 30];   // 復習の間隔（日）
const PASS = 0.85;                      // 喋る練習の合格ライン（単語の一致率）

/* ---------- 保存データ ---------- */
const KEY = 'shabeToeic.v1';
let S = load();
function load() {
  try { return Object.assign({ items: {}, log: {}, done: {}, settings: { rate: 0.9, speakMode: 'mimic' } }, JSON.parse(localStorage.getItem(KEY) || '{}')); }
  catch { return { items: {}, log: {}, done: {}, settings: { rate: 0.9, speakMode: 'mimic' } }; }
}
function save() { localStorage.setItem(KEY, JSON.stringify(S)); }

function today(offset = 0) {
  const d = new Date(); d.setDate(d.getDate() + offset);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function logAdd(field, n = 1) {
  const t = today(); S.log[t] = S.log[t] || {};
  S.log[t][field] = (S.log[t][field] || 0) + n; save();
}
function markDone(unitId, mode) {
  S.done[unitId] = S.done[unitId] || {}; S.done[unitId][mode] = true; save();
}
// 復習の予定を更新（ok=覚えてた / 合格）
function grade(key, ok) {
  const it = S.items[key] || { stage: -1, tries: 0, oks: 0 };
  it.tries++; if (ok) it.oks++;
  if (ok) { it.stage = Math.min(it.stage + 1, INTERVALS.length - 1); it.due = today(INTERVALS[it.stage]); }
  else { it.stage = 0; it.due = today(1); }
  it.last = today(); S.items[key] = it; save();
}
function dueKeys(prefix) {
  const t = today();
  return Object.keys(S.items).filter(k => k.startsWith(prefix) && S.items[k].due <= t);
}
function unitById(id) { return UNITS.find(u => u.id === Number(id)); }
function parseKey(k) { const [type, uid, idx] = k.split('-'); const u = unitById(uid); return { type, u, idx: Number(idx), item: u && (type === 'p' ? u.phrases : u.words)[Number(idx)] }; }

/* ---------- 読み上げ（お手本の音声） ---------- */
let voices = [];
function loadVoices() { voices = speechSynthesis.getVoices(); }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function pickVoice(lang) {
  return voices.find(v => v.lang === lang && /Google/.test(v.name)) || voices.find(v => v.lang === lang) ||
         voices.find(v => v.lang.startsWith(lang.slice(0, 2)));
}
function say(text, lang = 'en-US', rate) {
  return new Promise(resolve => {
    if (!('speechSynthesis' in window)) return resolve();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang; const v = pickVoice(lang); if (v) u.voice = v;
    u.rate = rate || (lang.startsWith('en') ? S.settings.rate : 1.1);
    u.onend = u.onerror = () => resolve();
    speechSynthesis.speak(u);
  });
}
function stopSay() { if ('speechSynthesis' in window) speechSynthesis.cancel(); }

/* ---------- 音声認識（喋った英語を文字に） ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function listen(onInterim) {
  return new Promise((resolve, reject) => {
    const r = new SR();
    r.lang = 'en-US'; r.interimResults = true; r.maxAlternatives = 3; r.continuous = false;
    let finals = [];
    r.onresult = e => {
      const res = e.results[e.results.length - 1];
      if (res.isFinal) finals = Array.from(res).map(a => a.transcript);
      else onInterim && onInterim(res[0].transcript);
    };
    r.onerror = e => reject(e.error);
    r.onend = () => resolve(finals);
    r.start();
    listen.current = r;
  });
}

/* ---------- 喋った英文とお手本の照らし合わせ ---------- */
const CONTR = { "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are', "it's": 'it is', "that's": 'that is',
  "there's": 'there is', "what's": 'what is', "let's": 'let us', "i'll": 'i will', "we'll": 'we will', "you'll": 'you will',
  "it'll": 'it will', "i've": 'i have', "we've": 'we have', "you've": 'you have', "i'd": 'i would', "we'd": 'we would',
  "you'd": 'you would', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "can't": 'can not', "cannot": 'can not',
  "won't": 'will not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not', "haven't": 'have not',
  "hasn't": 'has not', "wouldn't": 'would not', "couldn't": 'could not', "shouldn't": 'should not', "he's": 'he is', "she's": 'she is' };
const NUMS = { zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10',
  eleven: '11', twelve: '12', fifteen: '15', twenty: '20', thirty: '30', fifty: '50', hundred: '100', first: '1st', second: '2nd', third: '3rd' };
function normWord(w) {
  w = w.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9'%$]/g, '').replace(/^'+|'+$/g, '');
  if (!w) return [];
  if (CONTR[w]) return CONTR[w].split(' ');
  if (NUMS[w]) return [NUMS[w]];
  if (/^\d+(st|nd|rd|th)$/.test(w)) return [w];
  w = w.replace(/^(\d+)(am|pm)$/, '$1 $2');
  return w.split(' ').map(x => x === 'a.m' ? 'am' : x === 'p.m' ? 'pm' : x);
}
function tokens(text) {
  const disp = text.split(/\s+/).filter(Boolean);
  const flat = [];
  disp.forEach((d, i) => normWord(d.replace(/(\d)[:.](\d)/g, '$1$2')).forEach(t => flat.push({ t, i })));
  return { disp, flat };
}
function compare(target, heard) {
  const A = tokens(target), B = tokens(heard);
  const a = A.flat.map(x => x.t), b = B.flat.map(x => x.t);
  const n = a.length, m = b.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
    dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const hitA = new Set();
  for (let i = 0, j = 0; i < n && j < m;) {
    if (a[i] === b[j]) { hitA.add(i); i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
  }
  const dispOk = A.disp.map((_, di) => A.flat.every((f, fi) => f.i !== di || hitA.has(fi)));
  return { score: n ? hitA.size / n : 0, words: A.disp.map((w, i) => ({ w, ok: dispOk[i] })) };
}

/* ---------- 画面の部品 ---------- */
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function setTitle(t, back) {
  document.getElementById('pageTitle').textContent = t;
  const b = document.getElementById('backBtn'); b.hidden = !back; b.onclick = () => { location.hash = back; };
}
function setTab(name) { document.querySelectorAll('#tabbar a').forEach(a => a.classList.toggle('on', a.dataset.tab === name)); }
function render(html) { $view.innerHTML = html; window.scrollTo(0, 0); }
function nextUnit() {
  return UNITS.find(u => { const d = S.done[u.id] || {}; return !(d.speak && d.words && d.read); }) || UNITS[UNITS.length - 1];
}
function streak() {
  let n = 0;
  for (let i = 0; ; i++) {
    const l = S.log[today(-i)];
    if (l && Object.values(l).some(v => v > 0)) n++;
    else if (i === 0) continue; else break;
    if (i > 400) break;
  }
  return n;
}
let cleanup = null;   // 画面を離れるときに音声などを止める

/* ---------- ホーム ---------- */
function viewHome() {
  setTitle('しゃべTOEIC'); setTab('home');
  const u = nextUnit(); const d = S.done[u.id] || {};
  const dueP = dueKeys('p-').length, dueW = dueKeys('w-').length;
  const t = S.log[today()] || {};
  render(`
    <div class="card hero">
      <div class="muted">今日のユニット</div>
      <h3>Unit ${u.id}　${esc(u.title)}</h3>
      <div class="muted small">${esc(u.scene)}</div>
    </div>
    <div class="card steps">
      <a href="#unit/${u.id}/speak"><span class="ic">🎤</span><div><b>家で：喋る練習</b><div class="muted small">フレーズ8文を声に出す（約20分）</div></div><span class="chk">${d.speak ? '✓' : ''}</span></a>
      <a href="#unit/${u.id}/words"><span class="ic">🃏</span><div><b>電車で：単語カード</b><div class="muted small">声を出さんでOK（約10分）</div></div><span class="chk">${d.words ? '✓' : ''}</span></a>
      <a href="#unit/${u.id}/listen"><span class="ic">🎧</span><div><b>電車で：聞き流し</b><div class="muted small">イヤホンでお手本を連続再生（約10分）</div></div><span class="chk">${d.listen ? '✓' : ''}</span></a>
      <a href="#unit/${u.id}/read"><span class="ic">📝</span><div><b>電車で：ダブルパッセージ</b><div class="muted small">2つの文書を照らし合わせて3問（約10分）</div></div><span class="chk">${d.read ? '✓' : ''}</span></a>
    </div>
    <div class="card">
      <div class="row"><b class="grow">🔁 今日の復習</b><a class="btn primary" href="#review">復習する</a></div>
      <div class="muted small">フレーズ ${dueP} 件・単語 ${dueW} 件</div>
    </div>
    <div class="stat3">
      <div><b>${streak()}</b><small>連続日数</small></div>
      <div><b>${t.speak || 0}</b><small>今日喋った回数</small></div>
      <div><b>${(t.word || 0) + (t.quiz || 0)}</b><small>今日の単語・問題</small></div>
    </div>
    ${SR ? '' : '<div class="notice" style="margin-top:12px">このブラウザは音声認識に対応してへんみたい。Android の Chrome で開いてな。</div>'}
  `);
}

/* ---------- ユニット一覧・ユニット画面 ---------- */
function viewUnits() {
  setTitle('ユニット一覧'); setTab('units');
  const lbl = { speak: '喋る', words: '単語', listen: '聞き流し', read: '読解' };
  render(UNITS.map(u => {
    const d = S.done[u.id] || {};
    return `<div class="card"><a class="unit-item" href="#unit/${u.id}"><div class="unit-no">${u.id}</div><div>
      <b>${esc(u.title)}</b><div class="badges">${Object.keys(lbl).map(k => `<span class="badge ${d[k] ? 'done' : ''}">${lbl[k]}</span>`).join('')}</div>
    </div></a></div>`;
  }).join('') + '<p class="muted small center">試作版は5ユニット。使い心地を見て30ユニットまで増やす予定やで。</p>');
}
function viewUnit(u) {
  setTitle(`Unit ${u.id} ${u.title}`, '#units'); setTab('units');
  render(`
    <div class="card"><div class="muted small">${esc(u.scene)}</div></div>
    <div class="modes">
      <a class="card" href="#unit/${u.id}/speak"><span class="ic">🎤</span><b>喋る</b><div class="muted small">家で</div></a>
      <a class="card" href="#unit/${u.id}/words"><span class="ic">🃏</span><b>単語カード</b><div class="muted small">電車で</div></a>
      <a class="card" href="#unit/${u.id}/listen"><span class="ic">🎧</span><b>聞き流し</b><div class="muted small">電車で</div></a>
      <a class="card" href="#unit/${u.id}/read"><span class="ic">📝</span><b>ダブルパッセージ</b><div class="muted small">電車で</div></a>
    </div>
    <h2>このユニットの単語</h2>
    <div class="card">${u.words.map(w => `<div><b>${esc(w.en)}</b> <span class="muted small">(${esc(w.pos)})</span> ${esc(w.ja)}</div>`).join('')}</div>
  `);
}

/* ---------- 喋る練習 ---------- */
// list: [{key, en, ja, words}]  done: 終わったときの処理
function speakSession(list, title, back, onFinish) {
  let i = 0, results = [];
  const mode = () => S.settings.speakMode;
  function card() {
    stopSay();
    if (i >= list.length) return finish();
    const p = list[i]; let revealed = mode() === 'mimic';
    function draw(resultHtml = '') {
      render(`
        <div class="seg">
          <button data-m="mimic" class="${mode() === 'mimic' ? 'on' : ''}">① 真似して言う</button>
          <button data-m="recall" class="${mode() === 'recall' ? 'on' : ''}">② 日本語→英語</button>
        </div>
        <div class="progress"><div style="width:${i / list.length * 100}%"></div></div>
        <div class="card">
          <div class="muted small">${i + 1} / ${list.length}${p.unitTitle ? '　' + esc(p.unitTitle) : ''}</div>
          <div class="prompt-ja">${esc(p.ja)}</div>
          <div class="prompt-en" id="enLine">${revealed ? esc(p.en) : '<span class="hidden-en">（英語で言うてみよう）</span>'}</div>
          ${p.words && p.words.length ? `<div class="keyw">使う単語：${p.words.map(esc).join(', ')}</div>` : ''}
          <div class="row" style="margin-top:10px">
            <button class="btn" id="play">🔊 お手本</button>
            <button class="btn" id="slow">🐢 ゆっくり</button>
            ${revealed ? '' : '<button class="btn" id="reveal">答えを見る</button>'}
          </div>
        </div>
        <div class="center" style="margin:16px 0">
          ${SR ? '<button class="btn mic" id="mic" aria-label="話す">🎤</button><div class="muted small" id="micHint">タップして英語で話す</div>'
               : '<textarea class="typein" id="typein" rows="2" placeholder="音声認識が使えへんので、言うた英文を入力"></textarea><button class="btn" id="typeok" style="margin-top:6px">判定</button>'}
        </div>
        <div id="result">${resultHtml}</div>
      `);
      document.querySelectorAll('.seg button').forEach(b => b.onclick = () => { S.settings.speakMode = b.dataset.m; save(); revealed = mode() === 'mimic'; draw(); });
      document.getElementById('play').onclick = () => say(p.en);
      document.getElementById('slow').onclick = () => say(p.en, 'en-US', 0.65);
      const rv = document.getElementById('reveal'); if (rv) rv.onclick = () => { revealed = true; draw(document.getElementById('result').innerHTML); bindResult(); };
      const mic = document.getElementById('mic');
      if (mic) mic.onclick = async () => {
        if (mic.classList.contains('rec')) { listen.current && listen.current.stop(); return; }
        stopSay(); mic.classList.add('rec'); document.getElementById('micHint').textContent = '聞いてるで…（話し終わったら自動で止まる）';
        try {
          const alts = await listen(t => { document.getElementById('micHint').textContent = t; });
          mic.classList.remove('rec');
          if (!alts.length) { document.getElementById('micHint').textContent = '聞き取れへんかった。もう一回タップしてな'; return; }
          judge(alts);
        } catch (err) {
          mic.classList.remove('rec');
          document.getElementById('micHint').textContent = err === 'not-allowed' ? 'マイクの使用を許可してな（アドレスバーの🔒から）' :
            err === 'network' ? '音声認識にはネット接続が要るで' : '聞き取れへんかった（' + err + '）。もう一回タップしてな';
        }
      };
      const ti = document.getElementById('typeok'); if (ti) ti.onclick = () => judge([document.getElementById('typein').value]);
      bindResult();
    }
    function judge(alts) {
      const best = alts.map(h => ({ h, c: compare(p.en, h) })).sort((x, y) => y.c.score - x.c.score)[0];
      // 「使う単語」（覚えたい単語）が言えてへんかったら、点数が高くても不合格
      const missedKey = (p.words || []).filter(kw => {
        const stems = kw.toLowerCase().split(/\s+/).map(s => s.replace(/[^a-z0-9]/g, '').slice(0, 5)).filter(Boolean);
        const hits = best.c.words.filter(w => stems.some(s => w.w.toLowerCase().replace(/[^a-z0-9]/g, '').startsWith(s)));
        return hits.length && hits.some(w => !w.ok);
      });
      const ok = best.c.score >= PASS && !missedKey.length;
      logAdd('speak'); if (ok) logAdd('speakOk');
      grade(p.key, ok);
      results[i] = Math.max(results[i] || 0, best.c.score);
      revealed = true;
      const pct = Math.round(best.c.score * 100);
      draw(`<div class="card">
        <div class="row"><span class="score ${ok ? 'ok' : 'ng'}">${pct}点</span><span class="grow">${ok ? '👍 合格！' : missedKey.length ? `大事な単語「${esc(missedKey.join(', '))}」が言えてへんで` : '赤い単語を意識してもう一回いこか'}</span></div>
        <div class="diff">${best.c.words.map(w => `<span class="${w.ok ? 'hit' : 'miss'}">${esc(w.w)}</span>`).join('')}</div>
        <div class="heard"><span class="muted small">聞き取った英語：</span><br>${esc(best.h)}</div>
        <div class="row" style="margin-top:12px"><button class="btn grow" id="again">もう一回</button><button class="btn primary grow" id="next">次へ ›</button></div>
      </div>`);
      if (!ok) say(p.en);
    }
    function bindResult() {
      const a = document.getElementById('again'); if (a) a.onclick = () => { revealed = mode() === 'mimic'; draw(); };
      const n = document.getElementById('next'); if (n) n.onclick = () => { i++; card(); };
    }
    draw();
  }
  function finish() {
    const avg = results.length ? Math.round(results.reduce((s, x) => s + (x || 0), 0) / list.length * 100) : 0;
    onFinish && onFinish();
    render(`<div class="card center"><div style="font-size:44px">🎉</div><b>おつかれさん！</b>
      <div class="score ok" style="margin:8px 0">平均 ${avg}点</div>
      <div class="muted small">合格できへんかったフレーズは、明日の復習にまた出てくるで。<br>次は「② 日本語→英語」でも挑戦してみてな。</div>
      <div class="row" style="margin-top:14px"><a class="btn grow" href="${back}">戻る</a><button class="btn primary grow" id="redo">もう一周</button></div></div>`);
    document.getElementById('redo').onclick = () => { i = 0; results = []; card(); };
  }
  setTitle(title, back);
  card();
}
function viewSpeak(u) {
  setTab('units');
  const list = u.phrases.map((p, i) => ({ key: `p-${u.id}-${i}`, ...p }));
  speakSession(list, `喋る：${u.title}`, `#unit/${u.id}`, () => markDone(u.id, 'speak'));
}

/* ---------- 単語カード（声なし） ---------- */
// list: [{key, item, unitTitle}]
function flashSession(list, title, back, onFinish, opts = {}) {
  let i = 0, okN = 0; let dir = opts.dir || 'en';
  setTitle(title, back);
  function card() {
    if (i >= list.length) return finish();
    const { item: w, kind } = list[i];
    let open = false;
    const isPhrase = kind === 'p';
    function draw() {
      const front = isPhrase ? `<div class="prompt-ja">${esc(w.ja)}</div>`
        : dir === 'en' ? `<div class="w">${esc(w.en)}</div><div><span class="pos">${esc(w.pos)}</span></div>`
                       : `<div class="w" style="font-size:24px">${esc(w.ja)}</div><div><span class="pos">${esc(w.pos)}</span></div>`;
      const back_ = isPhrase ? `<div class="prompt-en">${esc(w.en)}</div><div class="muted small">頭の中で言えたら「言えた」</div>`
        : `<div style="font-size:20px;font-weight:700">${dir === 'en' ? esc(w.ja) : esc(w.en)}</div>
           <div class="ex">${esc(w.ex)}<div class="muted small">${esc(w.exJa)}</div></div>`;
      render(`
        ${isPhrase || opts.noDir ? '' : `<div class="seg"><button data-d="en" class="${dir === 'en' ? 'on' : ''}">英 → 日</button><button data-d="ja" class="${dir === 'ja' ? 'on' : ''}">日 → 英</button></div>`}
        <div class="progress"><div style="width:${i / list.length * 100}%"></div></div>
        <div class="muted small">${i + 1} / ${list.length}${list[i].unitTitle ? '　' + esc(list[i].unitTitle) : ''}</div>
        <div class="card flash" id="flash">${front}${open ? `<div class="ans">${back_}</div>` : '<div class="tap-hint">タップで答えを見る</div>'}</div>
        ${open ? `<div class="row"><button class="btn ng grow" id="ng">まだ</button><button class="btn ok grow" id="ok">${isPhrase ? '言えた' : '覚えてた'}</button></div>
                  <div class="center" style="margin-top:10px"><button class="btn" id="play">🔊 発音（イヤホンで）</button></div>` : ''}
      `);
      document.querySelectorAll('.seg button').forEach(b => b.onclick = () => { dir = b.dataset.d; open = false; draw(); });
      document.getElementById('flash').onclick = () => { if (!open) { open = true; draw(); } };
      if (open) {
        document.getElementById('play').onclick = () => say(isPhrase ? w.en : w.en + '. ' + w.ex);
        document.getElementById('ok').onclick = () => next(true);
        document.getElementById('ng').onclick = () => next(false);
      }
    }
    function next(ok) {
      grade(list[i].key, ok); logAdd(isPhrase ? 'silent' : 'word'); if (ok) { okN++; logAdd(isPhrase ? 'silentOk' : 'wordOk'); }
      i++; card();
    }
    draw();
  }
  function finish() {
    onFinish && onFinish();
    render(`<div class="card center"><div style="font-size:44px">🃏</div><b>${list.length}枚中 ${okN}枚 覚えてた！</b>
      <div class="muted small" style="margin-top:6px">「まだ」の分は明日また出てくるで。</div>
      <div class="row" style="margin-top:14px"><a class="btn grow" href="${back}">戻る</a><button class="btn primary grow" id="redo">もう一周</button></div></div>`);
    document.getElementById('redo').onclick = () => { i = 0; okN = 0; card(); };
  }
  card();
}
function viewWords(u) {
  setTab('units');
  const list = u.words.map((w, i) => ({ key: `w-${u.id}-${i}`, item: w, kind: 'w' }));
  flashSession(list, `単語：${u.title}`, `#unit/${u.id}`, () => markDone(u.id, 'words'));
}

/* ---------- 聞き流し ---------- */
function viewListen(u) {
  setTitle(`聞き流し：${u.title}`, `#unit/${u.id}`); setTab('units');
  let playing = false, wake = null, withJa = true;
  const items = [...u.phrases.map(p => ({ en: p.en, ja: p.ja })), ...u.words.map(w => ({ en: w.ex, ja: w.exJa }))];
  render(`
    <div class="seg"><button data-j="1" class="on">英 → 日 → 英</button><button data-j="0">英語だけ</button></div>
    <div class="card row"><button class="btn primary big" id="playAll">▶ 再生</button></div>
    <div class="muted small" style="margin-bottom:8px">フレーズ8文 → 単語の例文12文 の順に流れるで。画面は点けたままにしとくわ。</div>
    <div class="card listen-list">${items.map((x, i) => `<div class="li" id="li${i}"><div>${esc(x.en)}</div><div class="ja">${esc(x.ja)}</div></div>`).join('')}</div>
  `);
  document.querySelectorAll('.seg button').forEach(b => b.onclick = () => {
    withJa = b.dataset.j === '1'; document.querySelectorAll('.seg button').forEach(x => x.classList.toggle('on', x === b));
  });
  const btn = document.getElementById('playAll');
  async function run() {
    playing = true; btn.textContent = '■ 停止';
    try { wake = navigator.wakeLock && await navigator.wakeLock.request('screen'); } catch { wake = null; }
    for (let i = 0; i < items.length && playing; i++) {
      document.querySelectorAll('.li').forEach(e => e.classList.remove('now'));
      const el = document.getElementById('li' + i); if (!el) break;
      el.classList.add('now'); el.scrollIntoView({ block: 'center', behavior: 'smooth' });
      await say(items[i].en); if (!playing) break;
      if (withJa) { await say(items[i].ja, 'ja-JP'); if (!playing) break; await say(items[i].en); }
      await new Promise(r => setTimeout(r, 700));
    }
    if (playing) { markDone(u.id, 'listen'); logAdd('listen'); }
    stop();
  }
  function stop() {
    playing = false; stopSay(); btn.textContent = '▶ 再生';
    if (wake) { wake.release().catch(() => {}); wake = null; }
  }
  btn.onclick = () => playing ? stop() : run();
  cleanup = stop;
}

/* ---------- ダブルパッセージ ---------- */
function viewRead(u) {
  setTitle(`読解：${u.title}`, `#unit/${u.id}`); setTab('units');
  const P = u.passage; const start = Date.now(); let answered = 0, correct = 0;
  const docHtml = (d, di) => `<div class="doc"><div class="doc-head">文書${di + 1}　${esc(d.type)}　${esc(d.title)}</div><div class="doc-body">${
    d.lines.map((l, li) => `<div class="ln ${l.includes(' | ') ? 'tbl' : ''}" id="ln-${di}-${li}">${esc(l) || '&nbsp;'}</div>`).join('')}</div></div>`;
  render(`
    <div class="notice">2つの文書を読んで3問に答えよう。目安は <b>3分</b>。<span class="timer" id="timer">0:00</span></div>
    ${P.docs.map(docHtml).join('')}
    <h2>問題</h2>
    ${P.questions.map((q, qi) => `<div class="card q" id="q${qi}"><div class="qt">${qi + 1}. ${esc(q.q)}</div>
      ${q.choices.map((c, ci) => `<button class="choice" data-q="${qi}" data-c="${ci}">(${'ABCD'[ci]}) ${esc(c)}</button>`).join('')}
      <div class="exp"></div></div>`).join('')}
    <div id="readEnd"></div>
  `);
  const tEl = document.getElementById('timer');
  const tick = setInterval(() => {
    const s = Math.floor((Date.now() - start) / 1000); tEl.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }, 1000);
  cleanup = () => clearInterval(tick);
  document.querySelectorAll('.choice').forEach(b => b.onclick = () => {
    const qi = Number(b.dataset.q), ci = Number(b.dataset.c), q = P.questions[qi];
    const box = document.getElementById('q' + qi); if (box.dataset.done) return; box.dataset.done = '1';
    const ok = ci === q.answer; answered++; if (ok) correct++;
    logAdd('quiz'); if (ok) logAdd('quizOk');
    box.querySelectorAll('.choice').forEach((x, i) => { if (i === q.answer) x.classList.add('right'); else if (i === ci) x.classList.add('wrong'); });
    const evBtn = `<button class="btn" data-ev="${qi}" style="margin-top:8px">📍 根拠の行を見る</button>`;
    box.querySelector('.exp').innerHTML = `<div class="explain"><b>${ok ? '⭕ 正解' : '❌ 不正解'}</b>　${esc(q.explain)}<br>${evBtn}</div>`;
    box.querySelector('[data-ev]').onclick = () => showEvidence(q);
    if (answered === P.questions.length) {
      clearInterval(tick); markDone(u.id, 'read');
      const s = Math.floor((Date.now() - start) / 1000);
      document.getElementById('readEnd').innerHTML = `<div class="card center"><b>${P.questions.length}問中 ${correct}問 正解</b>
        <div class="muted small">かかった時間 ${Math.floor(s / 60)}分${s % 60}秒（目安3分）</div>
        <a class="btn primary" href="#unit/${u.id}" style="margin-top:10px">ユニットに戻る</a></div>`;
    }
  });
  function showEvidence(q) {
    document.querySelectorAll('.ln.ev').forEach(e => e.classList.remove('ev'));
    q.evidence.forEach(e => { const el = document.getElementById(`ln-${e.doc}-${e.line}`); if (el) el.classList.add('ev'); });
    const first = document.getElementById(`ln-${q.evidence[0].doc}-${q.evidence[0].line}`);
    if (first) first.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
}

/* ---------- 復習 ---------- */
function viewReview(sub) {
  setTab('review');
  const P = dueKeys('p-'), W = dueKeys('w-');
  const toList = keys => keys.map(k => { const x = parseKey(k); return x.item ? { key: k, kind: x.type, item: x.item, unitTitle: x.u.title, ...(x.type === 'p' ? x.item : {}) } : null; }).filter(Boolean);
  if (sub === 'speak') return speakSession(toList(P), '復習：喋る', '#review', null);
  if (sub === 'silent') return flashSession([...toList(W), ...toList(P)], '復習：声なし', '#review', null, { noDir: false });
  setTitle('今日の復習');
  render(`
    <div class="card"><b>🎤 喋って復習</b><div class="muted small">フレーズ ${P.length} 件</div>
      <button class="btn primary big" style="margin-top:10px" id="rs" ${P.length ? '' : 'disabled'}>喋って復習する</button></div>
    <div class="card"><b>🚃 電車で復習（声なし）</b><div class="muted small">単語 ${W.length} 件＋フレーズ ${P.length} 件（頭の中で言う）</div>
      <button class="btn primary big" style="margin-top:10px" id="rq" ${P.length + W.length ? '' : 'disabled'}>声なしで復習する</button></div>
    ${P.length + W.length ? '' : '<p class="muted center">今日の復習はなし！ユニットを進めてな。</p>'}
    <p class="muted small">間違えたもの・合格できへんかったものは翌日、覚えてたものは 1→3→7→14→30日後 に出てくるで。</p>
  `);
  document.getElementById('rs').onclick = () => { location.hash = '#review/speak'; };
  document.getElementById('rq').onclick = () => { location.hash = '#review/silent'; };
}

/* ---------- 記録 ---------- */
function viewStats() {
  setTitle('記録'); setTab('stats');
  const days = Array.from({ length: 14 }, (_, i) => today(i - 13));
  const vals = days.map(d => { const l = S.log[d] || {}; return { s: l.speak || 0, w: (l.word || 0) + (l.silent || 0), r: l.quiz || 0 }; });
  const max = Math.max(10, ...vals.map(v => v.s + v.w + v.r));
  const sum = f => Object.values(S.log).reduce((a, l) => a + (l[f] || 0), 0);
  const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
  const wordKeys = Object.keys(S.items).filter(k => k.startsWith('w-'));
  const learned = wordKeys.filter(k => S.items[k].stage >= 2).length;
  const totalWords = UNITS.reduce((a, u) => a + u.words.length, 0);
  render(`
    <div class="stat3">
      <div><b>${streak()}</b><small>連続日数</small></div>
      <div><b>${sum('speak')}</b><small>喋った回数</small></div>
      <div><b>${learned}</b><small>定着した単語</small></div>
    </div>
    <h2>この2週間</h2>
    <div class="card">
      <div class="bars">${vals.map(v => `<div class="b"><i class="s" style="height:${v.s / max * 100}%"></i><i class="w" style="height:${v.w / max * 100}%"></i><i class="r" style="height:${v.r / max * 100}%"></i></div>`).join('')}</div>
      <div class="blabels">${days.map(d => `<span>${Number(d.slice(8))}</span>`).join('')}</div>
      <div class="legend"><span><i style="background:var(--accent)"></i>喋る</span><span><i style="background:#8fc9b8"></i>単語・声なし</span><span><i style="background:#e2b04a"></i>読解</span></div>
    </div>
    <h2>正答率</h2>
    <div class="card">
      <div class="row"><span class="grow">🎤 喋る（合格率）</span><b>${pct(sum('speakOk'), sum('speak'))}%</b></div>
      <div class="meter"><div style="width:${pct(sum('speakOk'), sum('speak'))}%"></div></div>
      <div class="row"><span class="grow">🃏 単語（覚えてた率）</span><b>${pct(sum('wordOk'), sum('word'))}%</b></div>
      <div class="meter"><div style="width:${pct(sum('wordOk'), sum('word'))}%"></div></div>
      <div class="row"><span class="grow">📝 ダブルパッセージ</span><b>${pct(sum('quizOk'), sum('quiz'))}%</b></div>
      <div class="meter"><div style="width:${pct(sum('quizOk'), sum('quiz'))}%"></div></div>
      <div class="row"><span class="grow">📚 単語の定着（3日後の復習まで正解）</span><b>${learned} / ${totalWords}</b></div>
      <div class="meter"><div style="width:${pct(learned, totalWords)}%"></div></div>
    </div>
    <h2>設定</h2>
    <div class="card">
      <div class="row"><span class="grow">お手本の読み上げ速度</span><b id="rateV">${S.settings.rate.toFixed(2)}倍</b></div>
      <input type="range" id="rate" min="0.6" max="1.2" step="0.05" value="${S.settings.rate}">
      <button class="btn" id="test" style="margin-top:6px">🔊 試しに聞く</button>
    </div>
    <div class="card">
      <div class="muted small">記録はこのスマホの中だけに保存してるで（ネットには送らへん）。</div>
      <button class="btn ng" id="reset" style="margin-top:8px">記録を全部消す</button>
    </div>
  `);
  const r = document.getElementById('rate');
  r.oninput = () => { S.settings.rate = Number(r.value); save(); document.getElementById('rateV').textContent = S.settings.rate.toFixed(2) + '倍'; };
  document.getElementById('test').onclick = () => say('Could we reschedule the meeting to Friday afternoon?');
  document.getElementById('reset').onclick = () => {
    if (confirm('記録を全部消してええ？元には戻せへんで。')) { localStorage.removeItem(KEY); S = load(); viewStats(); }
  };
}

/* ---------- 画面の切り替え ---------- */
function route() {
  if (cleanup) { cleanup(); cleanup = null; }
  stopSay(); if (listen.current) { try { listen.current.abort(); } catch {} listen.current = null; }
  const [page, a, b] = (location.hash.slice(1) || 'home').split('/');
  if (page === 'units') return viewUnits();
  if (page === 'unit') {
    const u = unitById(a); if (!u) return viewUnits();
    if (b === 'speak') return viewSpeak(u);
    if (b === 'words') return viewWords(u);
    if (b === 'listen') return viewListen(u);
    if (b === 'read') return viewRead(u);
    return viewUnit(u);
  }
  if (page === 'review') return viewReview(a);
  if (page === 'stats') return viewStats();
  return viewHome();
}
window.addEventListener('hashchange', route);
route();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
