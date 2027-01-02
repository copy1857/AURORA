// 宣傳頁的互動：操作是網頁模擬，數字只用實測（來源與數字.md）。沒有外部程式、不連網。
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], R = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, A = n => `assets/${n}.webp`, wait = ms => new Promise(r => setTimeout(r, calm ? Math.min(ms, 60) : ms));
let en = false; const T = (z, e) => en ? e : z, paints = [], ink = () => R.dataset.style === 'ink';
const css = n => getComputedStyle(R).getPropertyValue(n).trim();

// 1 覆蓋動畫
let run1 = 0; const cov = $('#cover');
function cover0() { run1++; cov.innerHTML = `<img class="on" src="${A('cover-9')}" alt="" style="filter:brightness(.45)">`; $('#go').hidden = false; $('#bar1').style.width = 0; $('#cap1').textContent = T('按「開始遊戲」', 'Press Start game'); $('#re1').hidden = true }
async function cover1() {
  const me = ++run1; $('#go').hidden = true; if (cov.children.length < 10) { cov.innerHTML = ''; for (let i = 0; i < 10; i++) { const m = new Image; m.src = A('cover-' + i); m.alt = ''; cov.append(m) } }
  for (let i = 0; i < 10; i++) { if (me !== run1) return; [...cov.children].forEach((x, j) => x.classList.toggle('on', j === i)); $('#bar1').style.width = (i < 1 ? 45 : i < 2 ? 90 : 100) + '%'; $('#cap1').textContent = i < 2 ? T('動畫覆蓋畫面，遊戲在後面載入', 'Covered: the game loads behind') : i < 9 ? T('載入完成，進入遊戲', 'Ready: diving in') : T('已進入遊戲，減少看到桌面與黑畫面的時間', 'In the game, with less desktop and black screen'); await wait(i < 2 ? 1500 : 130) }
  if (me === run1) $('#re1').hidden = false }
$('#go').onclick = cover1; $('#re1').onclick = cover0; paints.push(cover0);

// 2 強化對比：只比畫面，幀數 README 沒有公開，不寫
const MODES = [['FSR', 'pbz-nofg'], ['FSR＋XeFG 2×', 'pbz-x2'], ['FSR＋XeFG 3×', 'pbz-fsr'], ['FSR＋XeFG 4×', 'pbz-x4']];
let mode = 2; function enh() { const m = MODES[mode]; $('#baT').src = A(m[1]); $('#baN').textContent = m[0]; $$('#modes button').forEach((b, i) => b.setAttribute('aria-pressed', i === mode)) }
MODES.forEach((m, i) => { const b = document.createElement('button'); b.className = 'tg'; b.textContent = m[0]; b.onclick = () => { mode = i; enh() }; $('#modes').append(b) });
$('#ba input').oninput = e => $('#ba').style.setProperty('--x', e.target.value + '%'); paints.push(enh);

// 3 RESUME：切回時間從 30 次紀錄裡抽同一款的
const G = [['影之刃 零', 'Phantom Blade Zero'], ['電馭叛客 2077', 'Cyberpunk 2077'], ['赤血沙漠', 'Crimson Desert']]; let st = [], busy = false, mine = [];
function res0() { st = [{ on: 1 }, { at: Date.now() - 145e3 }, { at: Date.now() - 42e3 }]; mine = []; $('#ms').textContent = '0 ms'; res() }
const ago = t => { const s = Math.floor((Date.now() - t) / 1000); return s < 60 ? s + T(' 秒', ' s') : Math.floor(s / 60) + T(' 分 ', ' min ') + s % 60 + T(' 秒', ' s') };
function res() { $('#cards').innerHTML = ''; G.forEach((g, i) => { const s = st[i], d = document.createElement('div'); d.className = 'g' + (s?.on ? ' on' : ''); d.innerHTML = `<button class="gb" ${i ? '' : `style="background-image:url(${JSON.stringify(A('pbz-native')).replace(/"/g, '')})"`}><b>${g[en ? 1 : 0]}</b><small>${!s ? T('已結束，點一下重新開啟', 'Closed: tap to reopen') : s.on ? T('遊戲中', 'Playing') : T('凍結 ', 'Suspended ') + ago(s.at)}</small></button>` + (s && !s.on ? `<button class="x" aria-label="${T('結束 ', 'Close ')}${g[en ? 1 : 0]}">✕</button>` : ''); d.firstChild.onclick = () => sw(i); const x = d.querySelector('.x'); if (x) x.onclick = () => { st[i] = null; res() }; $('#cards').append(d) });
  $('#mine').textContent = mine.length ? T(`你切了 ${mine.length} 次，中位數 `, `${mine.length} switch${mine.length > 1 ? 'es' : ''}, median `) + (med(mine) / 1000).toFixed(2) + T(' 秒。30 次實測的中位數是 0.78 秒', ' s. Measured over 30: 0.78 s') : T('點選一款凍結中的遊戲', 'Tap a suspended game') }
const med = a => { const b = [...a].sort((x, y) => x - y), n = b.length; return n % 2 ? b[n >> 1] : (b[n / 2 - 1] + b[n / 2]) / 2 };
function sw(i) { if (busy || st[i]?.on) return; if (!st[i]) { st[i] = { at: Date.now() }; return res() } busy = true; const pool = STEPS.filter(s => s[1] === i), ms = pool[Math.floor(Math.random() * pool.length)][2], t0 = performance.now();
  (function f(t) { const d = Math.max(0, Math.min(ms, t - t0)); $('#ms').textContent = Math.round(d) + ' ms'; if (d < ms) return requestAnimationFrame(f); const o = st.findIndex(s => s?.on); if (o >= 0) st[o] = { at: Date.now() }; st[i] = { on: 1 }; mine.push(ms); busy = false; res() })(t0) }
paints.push(() => st.length ? res() : res0()); setInterval(() => { if (!busy && !document.hidden && !$('#cards').contains(document.activeElement)) res() }, 1000);

// 4 前端面板
const pnl = $('#panel'); let open4 = false, tdp = 35, fan = 1, bri = 70, job4; const FAN = [[20, 20, 22, 28, 38, 52, 74, 100], [22, 26, 32, 40, 52, 68, 86, 100], [30, 38, 48, 60, 72, 84, 95, 100]];
function tog(v = !open4) { open4 = v; pnl.classList.toggle('open', v); pnl.inert = !v; $('#l3').textContent = v ? T('收起 L3＋R3', 'Close L3+R3') : T('按 L3＋R3 叫出', 'Press L3+R3') }
async function write() { const me = {}; job4 = me; const s = $('#rb'); s.className = 'rb'; if (tdp > 55) { s.classList.add('bad'); s.textContent = T(`${tdp} W 超過示範上限 55 W，拒絕寫入`, `${tdp} W is above the 55 W sample limit: refused`); return } s.textContent = T(`寫入 ${tdp} W…`, `Writing ${tdp} W…`); await wait(450); if (job4 !== me) return; s.textContent = T('讀回中…', 'Reading back…'); await wait(450); if (job4 !== me) return; s.classList.add('ok'); s.textContent = T(`讀回 ${tdp} W，一致，已套用`, `Read back ${tdp} W: matches, applied`) }
function curve(c, pts, hot) { const x = c.getContext('2d'), W = c.width, H = c.height; x.clearRect(0, 0, W, H); if (hot) { x.fillStyle = '#c8452c33'; x.fillRect(W * .86, 0, W, H) } x.strokeStyle = css('--acc'); x.lineWidth = 4; x.beginPath(); pts.forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](8 + i * (W - 16) / (pts.length - 1), H - 8 - p * (H - 16) / 100)); x.stroke(); return x }
function pan() { tog(open4); if (pan.en !== en) { pan.en = en; $('#rb').textContent = '' } $('#tdpV').textContent = tdp + ' W'; $('#briV').textContent = bri + '%'; $('#scene').style.filter = `brightness(${.35 + bri / 100 * .75})`; curve($('#fanC'), FAN[fan]); $$('#fans button').forEach((b, i) => b.setAttribute('aria-pressed', i === fan)) }
$('#l3').onclick = () => tog(); $('#tdp').oninput = e => { tdp = +e.target.value; $('#tdpV').textContent = tdp + ' W' }; $('#tdp').onchange = write; $('#bri').oninput = e => { bri = +e.target.value; pan() }; $$('#fans button').forEach((b, i) => b.onclick = () => { fan = i; pan() });
addEventListener('keydown', e => { if (e.key.toLowerCase() === 'p' && !e.ctrlKey && !e.metaKey && !/INPUT/.test(e.target.tagName)) tog(); if (e.key === 'Escape' && open4) tog(false) }); paints.push(pan);

// 5 扳機：示意曲線，表達三種手感的差別，不是量測值
const TR = [p => p < 45 ? 12 : p < 62 ? 12 + (p - 45) * 5 : 22, p => 10 + p * .62, p => 8 + p * p / 115]; let gun = 0, pull = 0, shot = false;
function trg() { const pts = Array.from({ length: 51 }, (_, i) => Math.min(100, TR[gun](i * 2))), c = $('#trC'), x = curve(c, pts), f = Math.min(100, TR[gun](pull)); x.fillStyle = css('--ink'); x.beginPath(); x.arc(8 + pull / 100 * (c.width - 16), c.height - 8 - f * (c.height - 16) / 100, 9, 0, 7); x.fill(); $('#res').style.width = f + '%';
  const fired = gun === 0 && pull > 62; if (fired && !shot && navigator.vibrate) navigator.vibrate(30); shot = fired; $$('#scn button').forEach((b, i) => b.setAttribute('aria-pressed', i === gun));
  $('#trT').textContent = !pull ? T('往右拖曳，扣下扳機', 'Drag right to pull') : [fired ? T('越過卡點：已擊發，阻力瞬間消失', 'Past the wall: fired, resistance drops') : pull > 45 ? T('碰到卡點，再用力一點', 'At the wall: push harder') : T('前段阻力很輕', 'Light at first'), T('油門：扣得越深，阻力平均增加', 'Throttle: steadily heavier'), pull > 80 ? T('弓已拉滿，阻力最大', 'Full draw: heaviest') : T('拉弓：拉得越後面，阻力越大', 'Bow: harder the further you draw')][gun] }
$('#tr5').oninput = e => { pull = +e.target.value; trg() }; $$('#scn button').forEach((b, i) => b.onclick = () => { gun = i; pull = 0; $('#tr5').value = 0; trg() }); paints.push(trg);

// 6 Recomp
let s6 = 0, j6 = 0; const need = [['找到原版檔', 'Find your game file'], ['建置', 'Build'], ['準備著色器', 'Shaders'], ['試開一次', 'Test run']];
function rc(done = -1) { const ok = [T('一鍵安裝', 'One-click install'), '', T('開始遊戲', 'Start game'), T('切換到別款', 'Switch away'), T('切回來', 'Switch back')][s6];
  $('#rcB').innerHTML = s6 < 2 ? `<h3>${T('示範專案', 'Sample project')}</h3><p>${s6 ? T('AURORA 正在準備', 'AURORA is preparing it') : T('和其他遊戲在同一個遊戲庫', 'In the same library as your other games')}</p><ul class="ck">` + need.map((n, i) => `<li class="${i <= done ? 'y' : ''}">${n[en ? 1 : 0]}</li>`).join('') + '</ul>' : `<h3>${[, , T('可以玩', 'Ready to play'), T('遊戲中', 'Playing'), T('已凍結', 'Suspended in place')][s6]}</h3><p>${[, , T('所有步驟都完成了', 'All steps done'), T('前端面板、修改器、存檔備份都能使用', 'Overlay, trainer and save backup all work'), T('進度已保留，隨時可以切回', 'Progress kept: switch back any time')][s6]}</p>`;
  const b = $('#rcGo'); b.hidden = s6 === 1; b.textContent = ok; $$('#rcS li').forEach((x, i) => x.classList.toggle('on', i === [0, 1, 1, 2, 3][s6])) }
$('#rcGo').onclick = async () => { if (s6 === 0) { const me = ++j6; s6 = 1; rc(); for (let i = 0; i < 4; i++) { await wait(650); if (me !== j6) return; rc(i) } await wait(400); if (me !== j6) return; s6 = 2 } else s6 = s6 === 2 ? 3 : s6 === 3 ? 4 : 3; rc() }; $('#rcR').onclick = () => { j6++; s6 = 0; rc() }; paints.push(() => rc(s6 > 1 ? 3 : -1));

// 7 AI 代理的前三條鏈：遊戲與價格都是示範資料，網頁不連網
const box = h => `<div class="ag">${h}</div>`, put = (q, h) => $(q).innerHTML = box(h), add = (q, t, f, c = 'cta') => { const b = document.createElement('button'); b.className = c; if (c === 'cta') b.style.border = 0; b.textContent = t; b.onclick = f; $(q).append(b, ' '); return b };
// 一、推薦
const DEALS = [[['示範動作遊戲', 'Sample action game'], 300, 500, 40, 300, 0, /動作|爽|打|砍|action/i], [['示範探索遊戲', 'Sample exploration game'], 240, 320, 25, 240, 0, /探索|平台|跳|explor|platform/i], [['示範牧場遊戲', 'Sample ranch game'], 40, 200, 80, 40, 1, /牧場|農|輕鬆|休閒|便宜|ranch|farm|cozy|cheap/i]], ASK = [['動作', 'Action'], ['牧場', 'Ranch'], ['便宜的', 'Cheap']];
let said = '', stage = 0, hits = [], shop = [], jd = 0; const why = d => d[5] ? T('新史低', 'New historical low') : T('現價等於史低', 'At its historical low');
async function ask(q) { q = q.trim().slice(0, 24); if (!q) return; const me = ++jd; said = q; hits = DEALS.map((d, i) => i).filter(i => DEALS[i][6].test(q)); stage = 1; deal(); await wait(700); if (me !== jd) return; stage = 2; deal(); await wait(700); if (me === jd) { stage = 3; deal() } }
function deal() { $('#agQ').placeholder = T('例如：動作、牧場', 'e.g. action, ranch'); $('#agW').innerHTML = ''; ASK.forEach(a => add('#agW', a[en ? 1 : 0], () => { $('#agQ').value = a[en ? 1 : 0]; ask(a[en ? 1 : 0]) }, 'tg'));
  const list = hits.length ? hits : [0, 1, 2], q = document.createElement('p'); q.textContent = said ? T('「我喜歡', '"I like ') + said + T('」', '"') : T('「推薦一款我會喜歡的」', '"Recommend something I would like"');
  put('#agA', ''); $('#agA .ag').append(q); if (stage === 1 || stage === 2) $('#agA').insertAdjacentHTML('beforeend', box(`<p>${stage === 1 ? T('挑選你還沒有的遊戲…', 'Picking games you do not own…') : T('查價中…', 'Looking up prices…')}</p>`));
  if (stage === 3) { if (!hits.length) $('#agA').insertAdjacentHTML('beforeend', `<p>${T('示範只有三款，全部列出：', 'This demo has three games, here they are:')}</p>`); list.forEach(i => { const d = DEALS[i], on = shop.includes(i); $('#agA').insertAdjacentHTML('beforeend', box(`<p><b>${d[0][en ? 1 : 0]}</b></p><p>NT$${d[1]}　−${d[3]}%　${T('史低', 'Low')} NT$${d[4]}</p><p>${why(d)}</p>`)); const b = add('#agA', on ? T('已送到 AURORA', 'Sent to AURORA') : T('送到 AURORA', 'Send to AURORA'), () => { shop.unshift(i); deal() }, 'tg'); b.disabled = on }) }
  $('#agS').innerHTML = shop.length ? shop.map(i => box(`<p><b>${DEALS[i][0][en ? 1 : 0]}</b></p><p>NT$${DEALS[i][1]}　−${DEALS[i][3]}%</p><p>${T('推薦理由：', 'Why: ')}${why(DEALS[i])}</p><p>${T('按一下打開購買頁，付款由你自己確認', 'Opens the store page; you pay yourself')}</p>`)).join('') : box(`<p>${T('AI 代理推薦的遊戲：目前沒有', 'Picks: none yet')}</p>`) }
$('#agF').onsubmit = e => { e.preventDefault(); ask($('#agQ').value) }; paints.push(deal);
// 二、安裝：A 對到一份、B 對到兩份、C 沒有對到
const OPT = [[92, 120, 8, '1.2 GB'], [85, 40, 15, '600 MB'], [70, 12, 21, '2.1 GB']]; let pj = -1, ps = 0, pn = 0, jp = 0;
function rag() { $('#rpG').innerHTML = ''; OPT.forEach((_, i) => { const b = add('#rpG', T('示範遊戲 ', 'Sample ') + 'ABC'[i], async () => { const me = ++jp; pj = i; ps = 1; rag(); await wait(800); if (me === jp) { ps = 2; rag() } }, 'tg'); b.setAttribute('aria-pressed', i === pj) });
  const n = pj < 0 ? '' : T('示範遊戲 ', 'Sample ') + 'ABC'[pj], o = OPT[pj]; put('#rpA', `<p>${ps ? T('「我有', '"I own ') + n + T('，能裝嗎？」', ', can I install it?"') : T('「我有這款，能裝嗎？」', '"I own this one, can I install it?"')}</p>`);
  if (ps === 1) $('#rpA').insertAdjacentHTML('beforeend', box(`<p>${T('正在尋找對應的專案…', 'Matching projects…')}</p>`));
  if (ps > 1) { $('#rpA').insertAdjacentHTML('beforeend', box(`<p>${T('可玩程度', 'Playable')} <b>${o[0]}%</b>　${o[1]} ${T('則回報', 'reports')}</p><p>${T('已知問題', 'Known issues')} ${o[2]}　${T('大小', 'Size')} ${o[3]}</p><p>${[T('原版檔：已找到', 'Your file: matched'), T('原版檔：找到兩份', 'Your file: two candidates'), T('原版檔：沒有找到', 'Your file: not found')][pj]}</p>`)); if (ps === 2) add('#rpA', T('幫我裝這款', 'Install this one'), async () => { const me = ++jp; ps = 3; for (pn = 0; pn < 6; pn++) { rag(); await wait(650); if (me !== jp) return; if (pj && pn === 0) { ps = 4; return rag() } } rag() }) }
  if (ps === 3 && pn > 5) $('#rpA').insertAdjacentHTML('beforeend', box(`<p>${T('安裝完成，回去就能玩', 'Done. Go and play')}</p>`)); if (ps === 4) $('#rpA').insertAdjacentHTML('beforeend', box(`<p>${T('已停下，需要你在 AURORA 決定', 'Stopped: you need to decide in AURORA')}</p>`));
  put('#rpS', ps < 3 ? `<p>${T('等待指令', 'Waiting')}</p>` : ps === 4 ? `<p><b>${pj === 1 ? T('找到兩份原版檔，請選擇一份', 'Two files found: choose one') : T('找不到原版檔', 'Your file was not found')}</b></p><p>${pj === 1 ? T('AURORA 不會自己猜', 'AURORA does not guess') : T('請放入你自己擁有的原版檔，AURORA 不協助取得', 'Add the copy you own; AURORA does not help obtain one')}</p>` : `<ul class="ck">${[T('找到原版檔、核對版本', 'Find your file, match version'), T('下載並核對', 'Download and verify'), T('建置', 'Build'), T('設定', 'Set up'), T('背景準備著色器', 'Prepare shaders'), T('自動關閉、回報', 'Close and report')].map((x, i) => `<li class="${i < pn ? 'y' : ''}">${x}</li>`).join('')}</ul>`) }
paints.push(rag);
// 三、更新
const UP = [['A', 'v1.2.0 → v1.2.1', '15 MB', '92% → 95%', 1], ['B', 'v0.8 → v0.9', '240 MB', '85% → 85%', 0], ['C', 'v2.0 → v2.1', '60 MB', '70% → 81%', 1]]; let us = 0, uw = [1, 1, 1], ur = [], ju = 0;
async function goUp(w) { const me = ++ju; uw = w; us = 2; ur = []; for (let i = 0; i < 3; i++) { if (!uw[i]) continue; ur[i] = 'r'; upd(); await wait(900); if (me !== ju) return; ur[i] = UP[i][4] ? 'y' : 'n' } us = 3; upd() }
function upd() { const nm = i => T('示範遊戲 ', 'Sample ') + UP[i][0]; $('#upB').innerHTML = ''; if (us < 2) { add('#upB', T('全部更新', 'Update all'), () => goUp([1, 1, 1])); add('#upB', T('選擇遊戲', 'Choose'), () => { us = 1; upd() }, 'tg'); add('#upB', T('這次不更新', 'Not now'), () => { us = 4; upd() }, 'tg') } else add('#upB', T('重來', 'Start over'), () => { ju++; us = 0; uw = [1, 1, 1]; upd() }, 'tg');
  put('#upA', `<p>${T('有 3 款可以更新：', '3 games have updates:')}</p>` + UP.map((u, i) => `<label class="up">${us === 1 ? `<input type="checkbox" ${uw[i] ? 'checked' : ''} data-i="${i}">` : ''}<span><b>${nm(i)}</b>　${u[1]}　${u[2]}<br>${T('可玩程度', 'Playable')} ${u[3]}</span></label>`).join('')); $$('#upA input').forEach(x => x.onchange = () => { uw[x.dataset.i] = x.checked ? 1 : 0 }); if (us === 1) add('#upA', T('更新勾選的遊戲', 'Update selected'), () => uw.some(Boolean) && goUp(uw));
  if (us === 3) { const ok = ur.filter(x => x === 'y').length, no = ur.filter(x => x === 'n').length; $('#upA').insertAdjacentHTML('beforeend', box(`<p>${T(`更新結束：${ok} 款成功`, `Finished: ${ok} updated`)}${no ? T('。示範遊戲 B 沒有成功：下載的檔案核對不符，保留舊版', '. Sample B failed: the download did not match its hash, so the old version stays') : ''}</p>`)) }
  put('#upS', us < 2 ? `<p>${T('等待指令', 'Waiting')}</p>` : us === 4 ? `<p>${T('這次不更新，沒有更動任何檔案', 'Skipped, nothing changed')}</p>` : UP.map((u, i) => !uw[i] ? '' : `<p>${{ y: '✓ ', n: '✕ ', r: '… ' }[ur[i]] || '○ '}${nm(i)}　${{ y: T('更新完成', 'Updated'), n: T('沒有成功，繼續更新下一款', 'Failed, next one continues'), r: T('更新中', 'Updating') }[ur[i]] || T('等待中', 'Queued')}</p>`).join('')) }
paints.push(upd);

// 8 風格與桌布
let wp = 0; const WP = ['pbz-native', 'cover-9', 'pbz-fsr']; function thm() { $('#wall').style.backgroundImage = `url(${A(WP[wp])})`; $$('#wps button').forEach((b, i) => b.setAttribute('aria-pressed', i === wp)); $('#thI').src = A(ink() ? 'panel-ink' : 'panel-paper'); $('#thN').textContent = ink() ? T('水墨', 'Ink wash') : T('紙雕', 'Papercut') }
function style() { R.dataset.style = ink() ? 'paper' : 'ink'; all() } $('#sty').onclick = $('#sty2').onclick = style; $$('#wps button').forEach((b, i) => b.onclick = () => { wp = i; thm() }); $('#clr').oninput = e => $('#glass').style.opacity = 1 - e.target.value / 100; paints.push(thm);

// 9 修改器與存檔
let hp = 70, tr8 = [false, false], saves = [['今天 21:40', 'Today 21:40', 'Lv.32'], ['今天 18:05', 'Today 18:05', 'Lv.30'], ['昨天 23:12', 'Yesterday 23:12', 'Lv.27']], cur = 'Lv.33', pick8 = 0; const dlg = $('#dlg');
function t8() { $('#hp').style.width = hp + '%'; $('#hpT').textContent = tr8[0] ? T('無限生命：不會扣血', 'Infinite health: no damage') : hp ? T('生命 ', 'Health ') + hp + '%' : T('已經倒下。打開無限生命再試一次', 'Down. Turn on infinite health'); $('#cur').textContent = T('目前存檔：', 'Current save: ') + cur;
  $('#svs').innerHTML = ''; saves.forEach((s, i) => { const b = document.createElement('button'); b.className = 'sv'; b.innerHTML = `<span>${s[en ? 1 : 0]}　${s[2]}</span><b>${T('還原', 'Restore')}</b>`; b.onclick = () => { pick8 = i; $('#dlgT').textContent = T(`還原到「${s[0]}」？目前的存檔會先另外備份。`, `Restore "${s[1]}"? Your current save is kept first.`); dlg.showModal(); $('#no').focus() }; $('#svs').append(b) }) }
$('#hit').onclick = () => { hp = tr8[0] ? 100 : Math.max(0, hp - (tr8[1] ? 5 : 20)); t8() }; $$('.sw').forEach((b, i) => b.onclick = () => { tr8[i] = !tr8[i]; b.setAttribute('aria-checked', tr8[i]); if (!i && tr8[0]) hp = 100; t8() });
$('#no').onclick = () => dlg.close(); $('#yes').onclick = () => { const s = saves[pick8]; saves.unshift(['剛剛備份', 'Just kept', cur]); cur = s[2]; saves = saves.slice(0, 4); dlg.close(); t8() }; paints.push(t8);

// 語言、共用
for (let i = 0; i < 27; i++) { const d = document.createElement('i'); if (i < 5) d.className = 'y'; $('#dots').append(d) }
$$('[data-en]').forEach(x => x.dataset.zh = x.innerHTML);
function all() { $$('[data-en]').forEach(x => { if (en) x.textContent = x.dataset.en; else x.innerHTML = x.dataset.zh }); paints.forEach(f => f()) }
// 標題與無障礙說明也跟著語言換
const LBL = [['#sty', '切換紙雕與水墨', 'Switch between Papercut and Ink wash'], ['#agQ', '喜歡的遊戲類型', 'Game genres you like'], ['#ba input', '左右對比', 'Compare before and after'], ['#panel', '前端面板', 'Overlay'], ['#tr5', '扳機深度', 'Trigger depth'], ['#dots', '27 個裡有 5 個', '5 of 27'], ['[data-sw="0"]', '無限生命', 'Infinite health'], ['[data-sw="1"]', '減傷', 'Less damage']];
function words() { document.title = T('AURORA｜遊戲強化中心，不是啟動器', 'AURORA | A game enhancement center with an AI agent, not a launcher'); $('#sty').textContent = T('紙雕 ⇄ 水墨', 'Papercut ⇄ Ink'); LBL.forEach(([q, z, e]) => $(q)?.setAttribute('aria-label', T(z, e))) }
$$('.sw').forEach((b, i) => b.dataset.sw = i);
$('#lang').onclick = () => { en = !en; R.lang = en ? 'en' : 'zh-Hant'; words(); $('#lang').textContent = en ? '繁體中文' : 'English'; all() }; all();
if (/[?&]lang=en\b/.test(location.search) || !/[?&]lang=/.test(location.search) && !/^zh/i.test(navigator.language || 'zh')) $('#lang').click();
