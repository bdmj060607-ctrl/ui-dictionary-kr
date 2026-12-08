(function () {
  'use strict';
  const TERMS = window.TERMS;
  const CATS = window.CATS;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let curId = null; // 지금 상세로 보고 있는 용어
  const wide = window.matchMedia('(min-width: 1280px)'); // 이 폭 이상이면 상세를 분할 보기로

  /* ---------- 데이터 정리 ---------- */
  const byId = {};
  const ordered = [];
  CATS.forEach(c => {
    c.items = TERMS.filter(t => t.cat === c.id);
    c.items.forEach(t => ordered.push(t));
  });
  ordered.forEach((t, i) => {
    t.no = i + 1;
    t.aka = t.aka || [];
    t.rel = t.rel || [];
    t.ai = t.ai || t.en;
    /* en 에 적힌 다른 영어 이름도 '다른 이름'에 보여 준다 */
    const low = t.aka.map(a => a.toLowerCase()).concat(t.ai.toLowerCase());
    t.en.split(/\s*\/\s*/).forEach(e => { if (e && !low.includes(e.toLowerCase())) t.aka.push(e); });
    byId[t.id] = t;
  });
  /* 다른 카드의 구성 요소로 합쳐진 용어 (merged). 옛 주소와 검색은 부모 카드로 이어진다 */
  const subOf = {};
  const subs = [];
  ordered.forEach(t => (t.merged || []).forEach(m => {
    m.t = t;
    m.aka = m.aka || [];
    m.pi = (t.parts || []).findIndex(p => p[1] === m.part);
    subOf[m.id] = m;
    subs.push(m);
  }));
  const catOf = id => CATS.find(c => c.id === id);

  /* 견본 (SAMPLES): 카드 없이 그림과 이름만 나열하는 구분(아이콘, 버튼). 누르면 영어 이름이 복사된다.
   * 한 견본이 여러 구분에 들어갈 수 있다 (예: 로딩 버튼은 로딩과 버튼). */
  const SAMPLES = window.SAMPLES || [];
  const smpOf = {};
  SAMPLES.forEach(s => {
    s.sample = true;
    s.aka = s.aka || [];
    smpOf[s.id] = s;
    (s.old || []).forEach(o => { smpOf[o] = s; });
  });
  CATS.forEach(c => {
    c.smps = SAMPLES.filter(s => s.cats.some(k => k[0] === c.id));
    c.count = c.items.length + c.smps.length;
  });
  const smpCats = s => s.cats.map(k => { const c = catOf(k[0]); const sub = k[1] && (c.subs || []).find(x => x[0] === k[1]); return c.name + (sub ? ' · ' + sub[1] : ''); });
  /* 목록 보기: 그림 › 한국어 › 영어. 한국어·영어 글자를 누르면 각각 복사된다 */
  const cpt = (text, en) => '<button type="button" class="cpt' + (en ? ' en' : '') + '" data-copy="' + esc(text) + '">' + esc(text) + '</button>';
  function smpHTML(s, withCat) {
    return '<div class="smp" data-sid="' + s.id + '" data-tip="' + esc(s.desc) + '">' +
      '<span class="smp-fig" aria-hidden="true">' + (s.svg || s.html) + '</span><span class="smp-nm">' + cpt(s.ko) + cpt(s.ai, 1) +
      (withCat ? smpCats(s).map(n => '<small>' + esc(n) + '</small>').join('') : '') + '</span></div>';
  }

  /* 열 나누기: anat.cols = [[한국어, 'English name', [표본 선택자...]], ...]
   * 한 카드에 묶인 용어를 점선으로 나눈 열에 두고, 열 아래 가운데에 이름을 단다. 이름을 누르면 영어 이름이 복사된다 */
  ordered.forEach(t => {
    const a = t.anat;
    if (!a || !a.cols) return;
    const d = document.createElement('div');
    d.innerHTML = a.html;
    a.html = a.cols.map(([ko, en, sels]) => '<div class="col">' +
      sels.map(s => { const e = d.querySelector(':scope > ' + s); return e ? e.outerHTML : ''; }).join('') +
      '<span class="cname"><button type="button" class="cpt" data-copy="' + ko.replace(/"/g, '&quot;') + '">' + ko + '</button><button type="button" class="cpt en" data-copy="' + en.replace(/"/g, '&quot;') + '">' + en + '</button></span></div>').join('');
  });

  /* 데모 CSS 모으기 */
  const css = ordered.filter(t => t.demo && t.demo.css)
    .map(t => t.demo.css.replace(/\$/g, '.d-' + t.id)).join('\n') +
    '\n' + Object.entries(window.POSE_CSS || {}).map(([id, c]) => c.replace(/\$/g, '.d-' + id)).join('\n') +
    '\n' + ordered.filter(t => t.anat && t.anat.css).map(t => t.anat.css.replace(/\$/g, '.ax-' + t.id)).join('\n') +
    '\n' + (window.SAMPLE_CSS || '') + '\n' + SAMPLES.filter(s => s.css).map(s => s.css.replace(/\$/g, '.smp[data-sid="' + s.id + '"]')).join('\n');
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- 검색 ---------- */
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const cho = s => Array.from(s).map(ch => {
    const c = ch.charCodeAt(0) - 0xac00;
    return c >= 0 && c < 11172 ? CHO[Math.floor(c / 588)] : ch;
  }).join('');
  const norm = s => (s || '').toLowerCase().replace(/\s+/g, '');
  const TAILS = ['에서는', '에서', '으로', '에게', '까지', '부터', '처럼', '같은', '하는', '되는', '하고', '이랑', '랑', '로', '을', '를', '이', '가', '은', '는', '의', '에', '도', '와', '과', '요'];
  const stem = w => {
    for (const t of TAILS) if (w.length > t.length + 1 && w.endsWith(t)) return w.slice(0, -t.length);
    return w;
  };
  /* ---------- 한/영 자판 ----------
   * 두벌식 자판에서 같은 키를 누른 글자끼리 바꾼다.
   * 예: 영문 상태로 친 'rjator' = 한글 상태의 '검색', 한글 상태로 친 'ㅅㅐㅐㅣ샤ㅔ' = 'tooltip'
   */
  const K2J = { r: 'ㄱ', R: 'ㄲ', s: 'ㄴ', e: 'ㄷ', E: 'ㄸ', f: 'ㄹ', a: 'ㅁ', q: 'ㅂ', Q: 'ㅃ', t: 'ㅅ', T: 'ㅆ', d: 'ㅇ', w: 'ㅈ', W: 'ㅉ', c: 'ㅊ', z: 'ㅋ', x: 'ㅌ', v: 'ㅍ', g: 'ㅎ',
    k: 'ㅏ', o: 'ㅐ', i: 'ㅑ', O: 'ㅒ', j: 'ㅓ', p: 'ㅔ', u: 'ㅕ', P: 'ㅖ', h: 'ㅗ', y: 'ㅛ', n: 'ㅜ', b: 'ㅠ', m: 'ㅡ', l: 'ㅣ' };
  const J2K = {};
  Object.keys(K2J).forEach(k => { J2K[K2J[k]] = k; });
  const MIX = { ㅘ: 'ㅗㅏ', ㅙ: 'ㅗㅐ', ㅚ: 'ㅗㅣ', ㅝ: 'ㅜㅓ', ㅞ: 'ㅜㅔ', ㅟ: 'ㅜㅣ', ㅢ: 'ㅡㅣ',
    ㄳ: 'ㄱㅅ', ㄵ: 'ㄴㅈ', ㄶ: 'ㄴㅎ', ㄺ: 'ㄹㄱ', ㄻ: 'ㄹㅁ', ㄼ: 'ㄹㅂ', ㄽ: 'ㄹㅅ', ㄾ: 'ㄹㅌ', ㄿ: 'ㄹㅍ', ㅀ: 'ㄹㅎ', ㅄ: 'ㅂㅅ' };
  const UNMIX = {};
  Object.keys(MIX).forEach(k => { UNMIX[MIX[k]] = k; });
  const CHO_L = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const JUNG_L = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
  const JONG_L = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
  const isVowel = j => JUNG_L.includes(j);
  const isCons = j => CHO_L.includes(j) || JONG_L.includes(j) && j !== '';
  /* 한글을 키 입력 순서(영문 키)로 */
  function toKeys(str) {
    let out = '';
    for (const ch of str) {
      const c = ch.charCodeAt(0) - 0xac00;
      let jamo;
      if (c >= 0 && c < 11172) jamo = CHO_L[Math.floor(c / 588)] + JUNG_L[Math.floor(c / 28) % 21] + JONG_L[c % 28];
      else jamo = ch;
      for (const j of jamo) for (const p of (MIX[j] || j)) out += J2K[p] || p;
    }
    return out.toLowerCase();
  }
  /* 영문 키를 두벌식 한글로 조합 */
  function toHangul(str) {
    let out = '', cho = '', jung = '', jong = '';
    const flush = () => {
      if (cho && jung) out += String.fromCharCode(0xac00 + (CHO_L.indexOf(cho) * 21 + JUNG_L.indexOf(jung)) * 28 + JONG_L.indexOf(jong));
      else out += cho + jung;
      cho = jung = jong = '';
    };
    for (const ch of str) {
      const j = K2J[ch] || K2J[ch.toLowerCase()];
      if (!j) { flush(); out += ch; continue; }
      if (isVowel(j)) {
        if (cho && jung && jong) {
          const parts = MIX[jong];
          const move = parts ? parts[1] : jong;
          jong = parts ? parts[0] : '';
          flush();
          cho = move; jung = j;
        } else if (jung && UNMIX[jung + j]) jung = UNMIX[jung + j];
        else if (cho && !jung) jung = j;
        else { flush(); jung = j; }
      } else {
        if (cho && jung && !jong && JONG_L.includes(j)) jong = j;
        else if (cho && jung && jong && UNMIX[jong + j] && JONG_L.includes(UNMIX[jong + j])) jong = UNMIX[jong + j];
        else { flush(); cho = j; }
      }
    }
    flush();
    return out;
  }
  const isLatin = s => /^[a-zA-Z\s]+$/.test(s);
  const hasHangul = s => /[ㄱ-ㅣ가-힣]/.test(s);

  ordered.forEach(t => {
    t._keys = toKeys(t.ko + '|' + t.aka.filter(hasHangul).join('|')).replace(/\s+/g, '');
    t._ko = norm(t.ko);
    t._en = norm(t.ai + '|' + t.en);
    t._aka = norm(t.aka.join('|'));
    t._find = norm((t.find || '') + '|' + t.desc);
    t._more = norm(t.more || '');
    t._cho = cho(t._ko + '|' + t._aka);
  });
  subs.forEach(m => {
    m._keys = toKeys(m.ko + '|' + m.aka.filter(hasHangul).join('|')).replace(/\s+/g, '');
    m._ko = norm(m.ko);
    m._en = norm(m.part + '|' + (m.en || ''));
    m._aka = norm(m.aka.join('|'));
    m._find = norm(m.find || '');
    m._more = '';
    m._cho = cho(m._ko + '|' + m._aka);
    m.no = m.t.no;
  });
  SAMPLES.forEach(m => {
    m._keys = toKeys(m.ko + '|' + m.aka.filter(hasHangul).join('|')).replace(/\s+/g, '');
    m._ko = norm(m.ko);
    m._en = norm(m.ai);
    m._aka = norm(m.aka.join('|'));
    m._find = norm((m.find || '') + '|' + m.desc);
    m._more = '';
    m._cho = cho(m._ko + '|' + m._aka);
    m.no = 1000 + SAMPLES.indexOf(m);
  });
  const entries = ordered.concat(subs, SAMPLES);
  /* 검색 결과 카드마다, 합쳐진 용어 이름으로 찾았으면 그 용어 */
  let lastVia = new Map();
  /* 합쳐진 용어는 부모 카드로 바꾸고, 같은 카드는 점수가 가장 높은 것 하나만 남긴다 */
  function toCards(list) {
    const seen = new Set(), out = [];
    lastVia = new Map();
    list.forEach(e => {
      const t = e.t || e;
      if (seen.has(t)) return;
      seen.add(t);
      out.push(t);
      if (e.t) lastVia.set(t, e);
    });
    return out;
  }

  function search(q) {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return null;
    const isCho = /^[ㄱ-ㅎ]+$/.test(q.replace(/\s/g, ''));
    const res = [];
    entries.forEach(t => {
      let score = 0, hit = 0;
      if (isCho) {
        const k = q.replace(/\s/g, '');
        if (t._cho.includes(k)) { score = t._cho.startsWith(k) ? 50 : 20; hit = words.length; }
      } else {
        const full = norm(q);
        if (t._ko === full || t._en === full) score += 200;
        words.forEach(w0 => {
          const w = stem(w0);
          let s = 0;
          if (t._ko.includes(w)) s = Math.max(s, t._ko.startsWith(w) ? 60 : 40);
          if (t._en.includes(w)) s = Math.max(s, 35);
          if (t._aka.includes(w)) s = Math.max(s, 30);
          if (t._find.includes(w)) s = Math.max(s, w.length > 1 ? 16 : 6);
          if (t._more.includes(w) && w.length > 1) s = Math.max(s, 5);
          if (s) { hit++; score += s; }
        });
      }
      const need = words.length <= 2 ? words.length : Math.ceil(words.length * 0.6);
      if (hit >= need && score > 0) res.push({ t, score, hit });
    });
    res.sort((a, b) => b.hit - a.hit || b.score - a.score || a.t.no - b.t.no);
    return toCards(res.map(r => r.t));
  }

  /* 결과가 없으면 한/영 전환을 잊고 친 것으로 보고 다시 찾는다 */
  let lastSwap = '';
  function searchSmart(q) {
    lastSwap = '';
    const r = search(q);
    if (!r || r.length) return r;
    const raw = q.trim();
    const keys = toKeys(raw).replace(/\s+/g, '');
    if (keys.length < 2) return r;
    let alt = '', swapped = [];
    if (isLatin(raw)) {
      alt = toHangul(raw);
      swapped = search(alt) || [];
      /* 아직 다 치지 않은 글자(예: 'rjat' = '검ㅅ')는 키 순서로 비교 */
      if (!swapped.length) {
        const pos = t => { const i = toKeys(t.ko).replace(/\s+/g, '').indexOf(keys); return i < 0 ? 99 : i; };
        swapped = toCards(entries.filter(t => t._keys.includes(keys)).sort((a, b) => pos(a) - pos(b)));
      }
    } else if (hasHangul(raw)) {
      alt = toKeys(raw);
      swapped = search(alt) || [];
      if (!swapped.length) swapped = toCards(entries.filter(t => t._en.includes(keys)));
    }
    if (swapped.length) lastSwap = alt;
    return swapped;
  }

  /* ---------- 카드 ----------
   * 예시는 대표 장면(pose)에서 멈춰 두고, 용어에 해당하는 부분(focus)만 진하게 보여 준다.
   * 마우스를 올린 카드(터치 화면에서는 화면 가운데 카드) 하나만 처음부터 재생한다. */
  const POSES = window.POSES || {};
  function poseOf(t) {
    const p = t.pose || POSES[t.id] || [];
    return Array.isArray(p) ? { at: p[0], focus: p[1] } : p;
  }
  function cardHTML(t) {
    return '<a class="card" href="#/' + t.id + '" data-id="' + t.id + '">' +
      '<div class="stage" data-demo="' + t.id + '"></div>' +
      '<div class="card-hd"><h3>' + esc(t.ko) + '</h3><span class="en">' + esc(t.ai) + '</span><p class="ds">' + esc(t.desc) + '</p></div></a>';
  }

  const scenes = new WeakMap();
  let active = null; // 지금 재생 중인 카드의 예시 영역
  function sceneOf(el) {
    let sc = scenes.get(el);
    if (!sc) {
      const t = byId[el.dataset.demo];
      if (!t || !t.demo) return null;
      sc = new Scene(el, Object.assign({ id: t.id }, t.demo));
      scenes.set(el, sc);
    }
    return sc;
  }
  function rest(el) {
    const sc = sceneOf(el);
    if (!sc) return;
    const p = poseOf(byId[el.dataset.demo]);
    sc.pose(p.at, p.focus);
  }
  function play(el) {
    if (active === el) return;
    if (active) rest(active);
    active = el;
    const sc = el && sceneOf(el);
    if (sc) sc.start();
  }
  function pause(el) {
    if (active !== el) return;
    active = null;
    rest(el);
  }

  /* 화면 근처에 들어온 카드만 대표 장면을 그린다 */
  const near = new Set();
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      const el = en.target;
      if (en.isIntersecting) { near.add(el); if (!scenes.get(el) && active !== el) rest(el); }
      else { near.delete(el); if (active === el) pause(el); }
    });
    pickMiddle();
  }, { rootMargin: '200px 0px' });

  /* 마우스가 없으면 화면 가운데에 가장 가까운 카드를 재생한다 */
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
  let midRaf = 0;
  function pickMiddle() {
    if (canHover.matches || midRaf) return;
    midRaf = requestAnimationFrame(() => {
      midRaf = 0;
      const c = window.innerHeight / 2;
      let best = null, bd = Infinity;
      near.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        const d = Math.abs((r.top + r.bottom) / 2 - c);
        if (d < bd) { bd = d; best = el; }
      });
      if (best) play(best); else if (active) pause(active);
    });
  }
  window.addEventListener('scroll', pickMiddle, { passive: true });
  window.addEventListener('resize', pickMiddle);

  const stageOf = e => { const c = e.target.closest && e.target.closest('.card'); return c ? c.querySelector('.stage[data-demo]') : null; };
  document.addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse') return;
    const el = stageOf(e);
    if (el) play(el); else if (active && canHover.matches) pause(active);
  });
  document.addEventListener('pointerleave', () => { if (active && canHover.matches) pause(active); });
  document.addEventListener('focusin', e => { const el = stageOf(e); if (el) play(el); });
  document.addEventListener('focusout', e => { const el = stageOf(e); if (el) pause(el); });

  function observeAll(root) {
    root.querySelectorAll('.stage[data-demo]').forEach(el => io.observe(el));
  }
  function unobserveAll(root) {
    root.querySelectorAll('.stage[data-demo]').forEach(el => {
      io.unobserve(el);
      near.delete(el);
      const sc = scenes.get(el);
      if (sc) sc.stop();
    });
    active = null;
  }

  /* ---------- 목록 그리기 ---------- */
  const list = $('#list');
  let curCat = 'all';

  function renderSections() {
    unobserveAll(list);
    const cats = CATS.filter(c => c.count);
    const smpBlock = c => {
      if (!c.smps.length) return '';
      if (!c.subs) return '<div class="smps">' + c.smps.map(s => smpHTML(s)).join('') + '</div>';
      return c.subs.map(([id, name]) => {
        const l = c.smps.filter(s => s.cats.some(k => k[0] === c.id && k[1] === id));
        return l.length ? '<h3 class="sub-hd">' + esc(name) + '</h3><div class="smps">' + l.map(s => smpHTML(s)).join('') + '</div>' : '';
      }).join('');
    };
    list.innerHTML = cats.map(c =>
      '<section class="sec" id="cat-' + c.id + '" data-cat="' + c.id + '"><div class="sec-hd"><h2>' + esc(c.name) + '<code>' + c.id + '</code></h2><p>' + esc(c.desc) +
      '</p></div>' + (c.items.length ? '<div class="grid">' + c.items.map(cardHTML).join('') + '</div>' : '') + smpBlock(c) + '</section>'
    ).join('');
    $('#info').hidden = true;
    $('#empty').hidden = true;
    observeAll(list);
    markSelected();
    watchSecs();
  }

  function renderResults(q, items) {
    unobserveAll(list);
    $('#info').hidden = false;
    $('#info').textContent = '“' + (lastSwap || q) + '” 검색 결과 ' + items.length + '개';
    $('#empty').hidden = items.length > 0;
    const cards = items.filter(t => !t.sample), smps = items.filter(t => t.sample);
    list.innerHTML = items.length ? '<section class="sec" style="margin-top:14px">' + (cards.length ? '<div class="grid">' + cards.map(cardHTML).join('') + '</div>' : '') +
      (smps.length ? '<div class="smps">' + smps.map(s => smpHTML(s, true)).join('') + '</div>' : '') + '</section>' : '';
    observeAll(list);
    markSelected();
    watchSecs();
  }

  function refresh() {
    const q = $('#q').value;
    const r = searchSmart(q);
    if (r) renderResults(q.trim(), r); else renderSections();
  }

  /* 구분 이동: 넓은 화면은 왼쪽 사이드바, 600px 아래는 위 밑줄 탭.
   * '전체' 목록을 스크롤하면 IntersectionObserver 로 지금 보이는 구분을 찾아 선택을 옮긴다.
   * 선택 표시(사이드바 바탕, 탭 밑줄)는 한 장이 미끄러져 움직인다. */
  const total = ordered.length + SAMPLES.length;
  const navCats = CATS.filter(c => c.count);
  $('#side').innerHTML = '<div class="side-in"><i class="ind" aria-hidden="true"></i>' +
    '<button type="button" class="si on" data-cat="all" aria-current="true">전체<small>' + total + '</small></button>' +
    navCats.map(c => '<button type="button" class="si" data-cat="' + c.id + '">' + esc(c.name) + '<small>' + c.count + '</small></button>').join('') + '</div>';
  $('#cats').innerHTML = '<button type="button" class="cat-btn on" data-cat="all" aria-current="true">전체</button>' +
    navCats.map(c => '<button type="button" class="cat-btn" data-cat="' + c.id + '">' + esc(c.name) + '</button>').join('') + '<i class="ind" aria-hidden="true"></i>';
  const navs = [$('#side'), $('#cats')];
  function moveInd(nav, smooth) {
    const ind = nav.querySelector('.ind'), on = nav.querySelector('[data-cat].on');
    if (!ind) return;
    if (!smooth) { ind.style.transition = 'none'; requestAnimationFrame(() => { ind.style.transition = ''; }); }
    if (!on) { ind.classList.remove('on'); if (nav.id === 'cats') ind.style.width = '0'; return; }
    ind.classList.add('on');
    if (nav.id === 'cats') {
      ind.style.width = on.offsetWidth + 'px';
      ind.style.transform = 'translateX(' + on.offsetLeft + 'px)';
      nav.scrollTo({ left: on.offsetLeft - nav.clientWidth / 2 + on.offsetWidth / 2, behavior: smooth ? 'smooth' : 'auto' });
    } else {
      ind.style.height = on.offsetHeight + 'px';
      ind.style.transform = 'translateY(' + on.offsetTop + 'px)';
      const sb = $('#side');
      if (on.offsetTop < sb.scrollTop || on.offsetTop + on.offsetHeight > sb.scrollTop + sb.clientHeight) on.scrollIntoView({ block: 'nearest' });
    }
  }
  let navCur = 'all';
  function setNav(id, smooth) {
    if (id === navCur) return;
    navCur = id;
    navs.forEach(n => {
      n.querySelectorAll('[data-cat]').forEach(b => {
        const on = b.dataset.cat === id;
        b.classList.toggle('on', on);
        if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      });
      moveInd(n, smooth !== false);
    });
  }
  const navTop = () => $('header.top').offsetHeight + ($('#cats').offsetHeight || 0);
  let navLock = 0, navLockT = 0;
  function pickNav() {
    if (navLock || $('#q').value.trim()) return;
    const secs = list.querySelectorAll('section.sec[data-cat]');
    if (!secs.length) return;
    if (window.scrollY < 4) { setNav('all'); return; }
    const y = navTop() + (window.innerHeight - navTop()) * .25;
    let cur = secs[0];
    secs.forEach(sec => { if (sec.getBoundingClientRect().top <= y) cur = sec; });
    setNav(cur.dataset.cat);
  }
  let secIO = null;
  function watchSecs() {
    if (secIO) secIO.disconnect();
    const secs = list.querySelectorAll('section.sec[data-cat]');
    if (!secs.length) { navCur = null; navs.forEach(n => { n.querySelectorAll('[data-cat].on').forEach(b => { b.classList.remove('on'); b.removeAttribute('aria-current'); }); moveInd(n, true); }); return; }
    secIO = new IntersectionObserver(pickNav, { rootMargin: '-' + navTop() + 'px 0px -70% 0px', threshold: [0, 1] });
    secs.forEach(sec => secIO.observe(sec));
    navCur = null;
    pickNav();
  }
  window.addEventListener('scroll', () => { if (window.scrollY < 4) pickNav(); }, { passive: true });
  window.addEventListener('scrollend', () => { navLock = 0; pickNav(); });
  window.addEventListener('resize', () => navs.forEach(n => moveInd(n, false)));
  function goCat(id) {
    if ($('#q').value.trim()) { $('#q').value = ''; refresh(); }
    setNav(id);
    navLock = 1;
    clearTimeout(navLockT);
    navLockT = setTimeout(() => { navLock = 0; pickNav(); }, 1500);
    const sec = $('#cat-' + id);
    const top = id === 'all' || !sec ? 0 : sec.getBoundingClientRect().top + window.scrollY - navTop() + 1;
    window.scrollTo({ top, behavior: 'smooth' });
  }
  navs.forEach(n => n.addEventListener('click', e => {
    const b = e.target.closest('[data-cat]');
    if (b) goCat(b.dataset.cat);
  }));

  /* ---------- 자동완성 ---------- */
  const AC_MAX = 6;
  const ac = $('#ac');
  let acItems = [], acIdx = -1;
  function markHit(name, q) {
    const i = name.toLowerCase().indexOf(q.trim().toLowerCase());
    if (!q.trim() || i < 0) return esc(name);
    const n = q.trim().length;
    return esc(name.slice(0, i)) + '<b>' + esc(name.slice(i, i + n)) + '</b>' + esc(name.slice(i + n));
  }
  function renderAc() {
    const q = $('#q').value;
    const r = q.trim() ? (searchSmart(q) || []) : [];
    const hq = lastSwap || q;
    acItems = r.slice(0, AC_MAX);
    acIdx = -1;
    if ((!acItems.length && !recent.length) || document.activeElement !== $('#q')) { closeAc(); return; }
    ac.innerHTML = acItems.map((t, i) => {
      const m = lastVia.get(t);
      return '<li role="option" id="ac-' + i + '" data-id="' + t.id + '"><span class="ac-ko">' + markHit(m ? m.ko : t.ko, hq) + '</span>' +
        '<span class="ac-en">' + markHit(m ? m.part : t.ai, hq) + '</span><span class="ac-cat">' + (t.sample ? smpCats(t).map(esc).join('<br>') : esc(m ? t.ko + ' 구성 요소' : catOf(t.cat).name)) + '</span></li>';
    }).join('') + recentHTML();
    ac.hidden = false;
    $('#q').setAttribute('aria-expanded', 'true');
  }
  function closeAc() {
    ac.hidden = true;
    ac.innerHTML = '';
    acIdx = -1;
    $('#q').setAttribute('aria-expanded', 'false');
    $('#q').removeAttribute('aria-activedescendant');
  }
  function moveAc(d) {
    if (ac.hidden || !acItems.length) return;
    acIdx += d;
    if (acIdx >= acItems.length) acIdx = -1;
    else if (acIdx < -1) acIdx = acItems.length - 1;
    ac.querySelectorAll('li[data-id]').forEach((li, i) => li.classList.toggle('on', i === acIdx));
    if (acIdx >= 0) $('#q').setAttribute('aria-activedescendant', 'ac-' + acIdx);
    else $('#q').removeAttribute('aria-activedescendant');
  }
  /* 고른 용어의 카드로 스크롤하고 잠깐 강조한다 */
  function jumpTo(id) {
    closeAc();
    $('#q').value = '';
    curCat = 'all';
    refresh();
    $('#q').blur();
    const card = list.querySelector('.card[data-id="' + id + '"]') || list.querySelector('.smp[data-sid="' + id + '"]');
    if (!card) return;
    /* 스크롤이 끝난 뒤에 강조해야 카드가 보이는 동안 깜빡인다 */
    let done = false;
    const flash = () => {
      if (done) return;
      done = true;
      window.removeEventListener('scrollend', flash);
      card.classList.remove('flash');
      void card.offsetWidth;
      card.classList.add('flash');
      setTimeout(() => card.classList.remove('flash'), 2600);
    };
    const r = card.getBoundingClientRect();
    if (r.top > 140 && r.bottom < window.innerHeight) { flash(); return; }
    window.addEventListener('scrollend', flash);
    setTimeout(flash, 1800); // scrollend 를 지원하지 않는 브라우저용
    card.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  ac.addEventListener('mousedown', e => e.preventDefault());
  ac.addEventListener('click', e => {
    const rc = e.target.closest('[data-open]');
    if (rc) { closeAc(); $('#q').blur(); location.hash = '#/' + rc.dataset.open; return; }
    const li = e.target.closest('li[data-id]');
    if (li) jumpTo(li.dataset.id);
  });
  $('#q').addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (ac.hidden) renderAc(); else moveAc(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); moveAc(-1); }
    else if (e.key === 'Enter' && !ac.hidden && acIdx >= 0) { e.preventDefault(); jumpTo(acItems[acIdx].id); }
    else if (e.key === 'Escape' && !ac.hidden) { e.stopPropagation(); closeAc(); }
  });
  $('#q').addEventListener('blur', closeAc);
  $('#q').addEventListener('focus', renderAc);

  let timer;
  $('#q').addEventListener('input', () => { renderAc(); clearTimeout(timer); timer = setTimeout(refresh, 120); });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && document.activeElement !== $('#q') && ($('#detail').hidden || isSplit())) {
      e.preventDefault();
      $('#q').focus();
    } else if (e.key === 'Escape') {
      if (!ac.hidden) closeAc();
      else if (!$('#detail').hidden) closeDetail();
      else if (document.activeElement === $('#q') && $('#q').value) { $('#q').value = ''; refresh(); }
    }
  });


  /* ---------- 최근 본 카드 ---------- */
  const RECENT_MAX = 8;
  let recent = [];
  try {
    recent = JSON.parse(localStorage.getItem('recent') || '[]').map(id => subOf[id] ? subOf[id].t.id : id)
      .filter((id, i, a) => byId[id] && a.indexOf(id) === i).slice(0, RECENT_MAX);
  } catch (e) { recent = []; }
  function saveRecent() { try { localStorage.setItem('recent', JSON.stringify(recent)); } catch (e) {} }
  /* 최근 본 카드: 검색창을 열면 펼친 상자 아래쪽에 칩으로 */
  function recentHTML() {
    if (!recent.length) return '';
    return '<li class="ac-rc" role="presentation"><span class="lb">최근 본</span>' +
      recent.map(id => '<button type="button" class="nchip" data-open="' + id + '">' + esc(byId[id].ko) + '</button>').join('') + '</li>';
  }
  function renderRecent() {}
  function pushRecent(id) {
    recent = [id].concat(recent.filter(x => x !== id)).slice(0, RECENT_MAX);
    saveRecent();
  }

  /* ---------- 상세 보기 ---------- */
  let dtScene = null;
  let lastScroll = 0;
  function isSplit() { return wide.matches; }
  function markSelected() {
    document.querySelectorAll('.card.sel').forEach(c => c.classList.remove('sel'));
    if (curId && isSplit()) document.querySelectorAll('.card[data-id="' + curId + '"]').forEach(c => c.classList.add('sel'));
  }
  /* 상세가 열려 있는 동안 화면 폭이 바뀌면 분할 보기와 겹쳐 보기를 바꾼다 */
  function applyLayout() {
    const open = !$('#detail').hidden;
    if (!$('#detail').classList.contains('out')) document.body.classList.remove('leaving');
    document.body.classList.toggle('split', open && isSplit());
    document.body.classList.toggle('locked', open && !isSplit());
    $('.sheet-box').setAttribute('aria-modal', String(!isSplit()));
    markSelected();
  }
  wide.addEventListener('change', applyLayout);


  /* 맨 위로 버튼: 화면 한 번 높이보다 더 내려가면 나타난다 */
  const toTop = $('#to-top');
  const syncTop = () => toTop.classList.toggle('on', window.scrollY > window.innerHeight);
  window.addEventListener('scroll', syncTop, { passive: true });
  syncTop();
  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    $('#q').focus({ preventScroll: true });
  });


  let anatHot = -1;
  const SVGNS = 'http://www.w3.org/2000/svg';

  /* 구성 요소 그림 (anat)
   * 용어의 구성 요소만 떼어 그린 그림이다. 처음에는 모든 요소가 한꺼번에 보인다.
   * 그림은 .sp(표본) 여러 개로 나뉜다. 번호는 표본 바깥 여백에 두고, 가리킬 점(ax, ay)에서 가장 가까운 변 쪽으로 곧게 선을 긋는다.
   * anat.side: { 번호(0부터): 'l'|'r'|'t'|'b' } 로 방향을 정할 수 있다.
   * 보여 주는 방식 (README '구성 요소 그림 그리기'):
   *   anat.play 만 있으면 애니메이션: Scene 으로 play(S) 를 반복한다. 번호에 마우스를 올리면 멈추고 처음 그림으로 돌아간다.
   *   anat.live 만 있으면 직접 해 보기: live(root, api) 가 그림에 이벤트를 단다. 손을 떼면 번호 선을 다시 잇는다.
   *   둘 다 있으면 넓은 카드: 왼쪽은 번호가 붙은 애니메이션, 오른쪽은 번호 없는 직접 해 보기(anat.tryHtml 이 있으면 그것).
   *   둘 다 없으면 멈춘 그림. */
  let figRO = null, figScene = null, figOff = [];
  function stopFig() {
    if (figRO) { figRO.disconnect(); figRO = null; }
    if (figScene) { figScene.stop(); figScene = null; }
    figOff.forEach(f => { try { f(); } catch (e) { console.error(e); } });
    figOff = [];
  }
  const figMode = a => a.play && a.live ? 'w' : a.play ? 'a' : a.live ? 'd' : 's';
  function figHtml(t) {
    const a = t.anat, m = figMode(a);
    const marks = '<svg class="pl"></svg><i class="pr"></i>' + t.parts.map((p, i) => '<span class="pm" data-i="' + i + '">' + (i + 1) + '</span>').join('');
    // 넓은 카드: 한 상자 안에서 점선으로 나눈다. 왼쪽 애니메이션(번호), 오른쪽 직접 해 보기
    if (m === 'w') return '<div class="fig fig-w" id="fig"><div class="fw"><div class="fc" aria-hidden="true"><p class="fig-cap">애니메이션</p><div class="fx"></div></div>' +
      '<div class="fc fd"><p class="fig-cap">직접 해 보기</p><div class="fx"></div></div></div>' + marks + '</div>';
    return '<div class="fig" id="fig" aria-hidden="true"><div class="fx"></div>' + marks + '</div>';
  }
  const figCls = t => 'dm ax ax-' + t.id + (t.anat.d ? ' d-' + t.id : '');
  /* 넓은 화면에서 표본을 한 줄에 최대 3개 둔다. 들어가지 않으면 열 수를 줄인다 */
  function fitCols(ax) {
    // 열 나누기: 한 줄에 들어가는 만큼 열을 두고, 남는 열은 다음 줄로 보낸다. 열 사이는 점선
    const cols = ax.querySelectorAll(':scope > .col');
    if (cols.length) {
      // 줄 수를 늘려 가며 고른다 (4개면 4 → 2×2 → 1). 한 열만 따로 남는 줄을 줄인다
      let c = cols.length;
      for (let r = 1; c > 1; r++) {
        c = Math.ceil(cols.length / r);
        ax.style.gridTemplateColumns = 'repeat(' + c + ', minmax(max-content, 1fr))';
        if (ax.scrollWidth <= ax.parentElement.clientWidth + 1) break;
      }
      ax.style.gridTemplateColumns = 'repeat(' + c + ', minmax(max-content, 1fr))';
      cols.forEach((e, i) => { e.classList.toggle('cl', i % c > 0); e.classList.toggle('ct', i >= c); });
      return;
    }
    const sps = ax.querySelectorAll(':scope > .sp');
    for (let c = Math.min(3, sps.length || 1); c >= 1; c--) {
      ax.style.setProperty('--c', c);
      const rs = [...sps].map(e => e.getBoundingClientRect());
      const span = rs.length ? Math.max(...rs.map(r => r.right)) - Math.min(...rs.map(r => r.left)) : 0;
      if (span <= ax.clientWidth - 64) break; // 양쪽에 번호 자리(32px)를 남긴다
    }
  }
  function mountFig(host, t, html) {
    host.innerHTML = '<div class="' + figCls(t) + '">' + (html || t.anat.html) + '</div>';
    // 넓은 화면에서 표본을 한 줄에 최대 3개 둔다
    fitCols(host.firstChild);
    return host.firstChild;
  }
  /* 직접 해 보기: live 를 달고, 손을 뗄 때마다 번호 선을 다시 잇는다 */
  function liveFig(root, t, relayout) {
    const api = {
      relayout: relayout || (() => {}),
      /* 끌기 도우미: move(dx, dy, 이벤트, 처음인가) 를 누를 때와 움직일 때마다 부른다 */
      drag(el, move, end) {
        el.style.touchAction = 'none';
        el.addEventListener('pointerdown', e => {
          if (e.button > 0) return;
          e.preventDefault();
          const x0 = e.clientX, y0 = e.clientY;
          if (move(0, 0, e, true) === false) return;
          el.setPointerCapture(e.pointerId);
          const mv = ev => move(ev.clientX - x0, ev.clientY - y0, ev, false);
          const up = ev => {
            el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
            if (end) end(ev.clientX - x0, ev.clientY - y0, ev);
          };
          el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
        });
      },
      /* 0~1 사이로 자른 값 */
      clamp: (v, a, b) => Math.min(b == null ? 1 : b, Math.max(a || 0, v)),
    };
    const off = t.anat.live(root, api);
    if (typeof off === 'function') figOff.push(off);
    if (relayout) {
      const again = () => { relayout(); setTimeout(relayout, 380); };
      ['pointerup', 'pointercancel', 'keyup', 'click'].forEach(ev => root.addEventListener(ev, again));
    }
  }
  function startFig(t) {
    stopFig();
    const box = $('#fig'), mode = figMode(t.anat);
    const fx = box.querySelector('.fx');
    const svg = box.querySelector(':scope > svg'), ring = box.querySelector(':scope > .pr'), marks = box.querySelectorAll(':scope > .pm');
    const lines = t.parts.map(() => {
      const g = document.createElementNS(SVGNS, 'g');
      g.innerHTML = '<line/><circle r="2"/>';
      svg.appendChild(g);
      return g;
    });
    const OFF = 28, MIN = 22, side = (t.anat.side || {});
    let pts = [];
    const layout = () => {
      const B = box.getBoundingClientRect();
      const rel = r => ({ l: r.left - B.left, t: r.top - B.top, r: r.right - B.left, b: r.bottom - B.top, w: r.width, h: r.height });
      // 표본의 영역: 표본 상자와, 그 밖으로 삐져나온 자식까지 합친 범위
      const spBox = sp => {
        const u = rel(sp.getBoundingClientRect());
        if (sp.classList.contains('sp') && getComputedStyle(sp).overflow !== 'visible') return u;
        sp.querySelectorAll('*').forEach(e => {
          if (e.classList.contains('ptr')) return;
          for (let a = e.parentElement; a && a !== sp; a = a.parentElement) if (getComputedStyle(a).overflow !== 'visible') return;
          const r = rel(e.getBoundingClientRect());
          if (!r.w && !r.h) return;
          u.l = Math.min(u.l, r.l); u.t = Math.min(u.t, r.t); u.r = Math.max(u.r, r.r); u.b = Math.max(u.b, r.b);
        });
        return u;
      };
      pts = t.parts.map((p, i) => {
        const el = fx.querySelector('.ax ' + p[0].split(',')[0]);
        if (!el || getComputedStyle(el).visibility === 'hidden') return null;
        let R = rel(el.getBoundingClientRect());
        // 넘친 부분을 자르는 조상(슬라이드 창 등) 밖으로 나간 부분은 빼고, 완전히 밖이면 번호를 숨긴다
        if (R.w && R.h) for (let a = el.parentElement; a && a !== fx; a = a.parentElement) {
          if (getComputedStyle(a).overflow === 'visible') continue;
          const c = rel(a.getBoundingClientRect()), l = Math.max(R.l, c.l), r = Math.min(R.r, c.r), tp = Math.max(R.t, c.t), b = Math.min(R.b, c.b);
          if (r - l < 2 || b - tp < 2) return null;
          R = { l, t: tp, r, b, w: r - l, h: b - tp };
        }
        const P = spBox(el.closest('.sp') || fx.querySelector('.ax'));
        const ax = p[3] == null ? 1 : p[3], ay = p[4] == null ? .5 : p[4];
        const x = R.l + R.w * ax, y = R.t + R.h * ay;
        const d = { l: x - P.l, r: P.r - x, t: y - P.t, b: P.b - y };
        const sd = side[i] || Object.keys(d).reduce((a, k) => d[k] < d[a] ? k : a, 'r');
        // 점이 요소 가장자리에 있으면 바깥으로 조금 빼서 글자에 닿지 않게 한다
        let x2 = x, y2 = y;
        if (sd === 'l' && x <= R.l + 1) x2 = R.l - 3;
        if (sd === 'r' && x >= R.r - 1) x2 = R.r + 3;
        if (sd === 't' && y <= R.t + 1) y2 = R.t - 3;
        if (sd === 'b' && y >= R.b - 1) y2 = R.b + 3;
        const pos = sd === 'l' ? P.l - OFF : sd === 'r' ? P.r + OFF : sd === 't' ? P.t - OFF : P.b + OFF;
        return { i, R, P, x: x2, y: y2, sd, pos, c: sd === 'l' || sd === 'r' ? y2 : x2 };
      });
      // 같은 표본·같은 변에 놓인 번호끼리 겹치지 않게 민다
      const groups = {};
      pts.forEach(q => { if (q) (groups[q.P.l + ',' + q.P.t + q.sd] = groups[q.P.l + ',' + q.P.t + q.sd] || []).push(q); });
      Object.values(groups).forEach(g => {
        g.sort((a, b) => a.c - b.c);
        for (let k = 1; k < g.length; k++) g[k].c = Math.max(g[k].c, g[k - 1].c + MIN);
        // 밀린 만큼 전체를 되돌려 가리킬 점들의 가운데에 맞춘다
        const want = g.reduce((a, q) => a + ((q.sd === 'l' || q.sd === 'r') ? q.y : q.x), 0) / g.length;
        const have = g.reduce((a, q) => a + q.c, 0) / g.length;
        g.forEach(q => { q.c -= (have - want); });
      });
      // 이웃 표본의 번호와 겹치면 변을 따라 비켜 놓는다
      const at = q => (q.sd === 'l' || q.sd === 'r') ? [q.pos, q.c] : [q.c, q.pos];
      const live = pts.filter(Boolean);
      for (let n = 0; n < 4; n++) live.forEach((a, k) => live.slice(k + 1).forEach(q => {
        const [ax1, ay1] = at(a), [bx, by] = at(q);
        if (Math.abs(ax1 - bx) < MIN && Math.abs(ay1 - by) < MIN) q.c += (q.c >= a.c ? 1 : -1) * (MIN - Math.abs(q.c - a.c));
      }));
      draw();
    };
    const draw = () => {
      pts.forEach((q, i) => {
        const m = marks[i], g = lines[i], hot = i === anatHot;
        m.classList.toggle('hot', hot);
        g.classList.toggle('hot', hot);
        if (!q) { m.style.display = 'none'; g.style.display = 'none'; return; }
        m.style.display = ''; g.style.display = '';
        const h = q.sd === 'l' || q.sd === 'r';
        const mx = h ? q.pos : q.c, my = h ? q.c : q.pos;
        m.style.transform = 'translate(' + Math.round(mx - 8) + 'px,' + Math.round(my - 8) + 'px)';
        const ln = g.firstChild, dot = g.lastChild;
        const sx = mx + (q.sd === 'l' ? 8 : q.sd === 'r' ? -8 : 0), sy = my + (q.sd === 't' ? 8 : q.sd === 'b' ? -8 : 0);
        ln.setAttribute('x1', sx); ln.setAttribute('y1', sy); ln.setAttribute('x2', q.x); ln.setAttribute('y2', q.y);
        dot.setAttribute('cx', q.x); dot.setAttribute('cy', q.y);
        if (hot) ring.style.cssText = 'display:block;left:' + (q.R.l - 3) + 'px;top:' + (q.R.t - 3) + 'px;width:' + (q.R.w + 6) + 'px;height:' + (q.R.h + 6) + 'px';
      });
      if (anatHot < 0 || !pts[anatHot]) ring.style.display = 'none';
    };

    if (mode === 'a' || mode === 'w') {
      // 애니메이션: 처음 그림에서 번호 자리를 잡고, 그 뒤 play 를 반복한다.
      // 번호에 마우스를 올리면 멈추고 처음 그림으로 돌아간다.
      const a = t.anat;
      const sc = figScene = new Scene(fx, { id: 'ax-' + t.id, cls: figCls(t).replace(/^dm /, ''), html: a.html, play: a.play, mouse: a.mouse, rest: a.rest,
        // 재생 화면도 멈춘 그림과 같은 열 배치로 둔다. 그래야 번호 선이 가리키는 자리가 맞는다
        init: S => { fitCols(S.root); if (a.init) a.init(S); } });
      let w = 0;
      const still = () => { sc.stop(); mountFig(fx, t); w = box.clientWidth; layout(); };
      box.drawFig = () => {
        if (anatHot >= 0 && sc.running) still();
        else if (anatHot < 0 && !sc.running && figScene === sc) sc.start();
        draw();
      };
      if (mode === 'w') liveFig(mountFig(box.querySelector('.fd .fx'), t, a.tryHtml), t);
      still();
      sc.start();
      // 재생 중에는 화면 너비가 바뀔 때만 번호 자리를 다시 잡는다
      figRO = new ResizeObserver(() => { if (box.clientWidth !== w) { const run = sc.running; still(); if (run) sc.start(); } });
      figRO.observe(box);
    } else {
      const fresh = () => { figOff.forEach(f => f()); figOff = []; mountFig(fx, t); if (mode === 'd') liveFig(fx.firstChild, t, () => requestAnimationFrame(layout)); };
      fresh();
      // 직접 해 보다가 사라진 요소의 번호에 마우스를 올리면 처음 그림으로 돌아간다
      box.drawFig = () => { if (anatHot >= 0 && !pts[anatHot]) { fresh(); layout(); } else draw(); };
      figRO = new ResizeObserver(() => { box.querySelectorAll('.dm.ax').forEach(fitCols); layout(); });
      figRO.observe(box);
      layout();
    }
  }
  const setHot = i => {
    if (i === anatHot) return;
    anatHot = i;
    document.querySelectorAll('#dt .parts li').forEach(li => li.classList.toggle('hot', +li.dataset.i === i));
    const f = $('#fig'); if (f && f.drawFig) f.drawFig();
  };
  /* 목록 줄·번호에 마우스 → 그림 속 요소 강조. 그림 속 요소에 마우스 → 목록 줄 강조 */
  const hotOf = e => {
    const li = e.target.closest('.parts li, .fig .pm');
    if (li) return +li.dataset.i;
    const ax = e.target.closest('#fig .ax');
    const t = curId && byId[curId];
    if (!ax || !t || !t.parts) return -1;
    let best = -1, depth = -1;
    t.parts.forEach((p, i) => {
      const el = e.target.closest(p[0].split(',')[0]);
      if (!el || !ax.contains(el)) return;
      let d = 0; for (let a = el; a && a !== ax; a = a.parentElement) d++;
      if (d > depth) { depth = d; best = i; }
    });
    return best;
  };
  $('#dt').addEventListener('pointerover', e => setHot(hotOf(e)));
  $('#dt').addEventListener('pointerleave', () => setHot(-1));

  let pointTimer = 0;

  // 설명: 첫 줄은 정의, '## 제목'은 소제목, '- '는 항목('  - '는 하위 항목), [[id|글자]]는 다른 카드 링크
  function moreHtml(src) {
    const link = h => h.replace(/\[\[([\w-]+)\|([^\]]+)\]\]/g, (m, id, tx) => '<a class="tl" href="#/' + id + '">' + tx + '</a>')
      .replace(/^([^:<]{2,14}): /, '<b>$1</b>: ');
    if (!/\n(## |- )/.test(src)) return esc(src).split('\n\n').map(p => '<p>' + link(p) + '</p>').join('');
    let out = '', lv = 0;
    const close = to => { while (lv > to) { out += '</li></ul>'; lv--; } };
    for (const raw of src.split('\n')) {
      const m = raw.match(/^( *)- (.*)$/);
      if (m) {
        const d = m[1].length / 2 + 1;
        if (d > lv) { out += '<ul class="mo">'; lv++; } else { close(d); out += '</li>'; }
        out += '<li>' + link(esc(m[2]));
      } else {
        close(0);
        if (raw.startsWith('## ')) out += '<h5>' + esc(raw.slice(3)) + '</h5>';
        else if (raw.trim()) out += '<p>' + link(esc(raw)) + '</p>';
      }
    }
    close(0);
    return out;
  }

  function openDetail(t, pi) {
    const c = catOf(t.cat);
    const i = ordered.indexOf(t);
    const prev = ordered[i - 1], next = ordered[i + 1];
    const rel = t.rel.map(id => byId[id]).filter(Boolean);
    $('#dt').innerHTML =
      '<nav class="crumb" aria-label="위치"><a href="#" data-goto="all">전체</a><span aria-hidden="true">/</span><a href="#" data-goto="' + c.id + '">' + esc(c.name) + '</a></nav>' +
      '<div class="dt-nm"><h2 id="dt-name">' + cpt(t.ko) + '</h2>' + cpt(t.ai, 1) + '</div>' +
      (t.aka.length ? '<div class="chips" aria-label="다른 이름">' + t.aka.map(a => '<button type="button" class="nchip" data-copy="' + esc(a) + '">' + esc(a) + '</button>').join('') + '</div>' : '') +
      (t.anat && t.parts ? figHtml(t) : '<div class="stage dt-stage" id="dt-stage"></div>') +
      (t.parts ? '<div class="dt-sec"><h4>구성 요소</h4><ol class="parts">' + t.parts.map((p, i) =>
        '<li data-i="' + i + '"><span class="pn">' + (i + 1) + '</span>' + (p[2] ? cpt(p[2]) : '') + cpt(p[1], 1) + '</li>').join('') + '</ol></div>' : '') +
      (t.more ? '<div class="dt-sec"><h4>설명</h4>' + moreHtml(t.more) + '</div>' : '') +
      (rel.length ? '<div class="dt-sec"><h4>함께 보면 좋은 용어</h4><div class="rel">' + rel.map(r => '<a href="#/' + r.id + '"><b>' + esc(r.ko) + '</b><span>' + esc(r.desc) + '</span></a>').join('') + '</div></div>' : '') +
      '<div class="dt-nav">' + (prev ? '<a href="#/' + prev.id + '">‹ ' + esc(prev.ko) + '</a>' : '<span></span>') +
      (next ? '<a href="#/' + next.id + '">' + esc(next.ko) + ' ›</a>' : '') + '</div>';
    if (dtScene) { dtScene.stop(); dtScene = null; }
    stopFig();
    // 구성 요소가 있으면 구성 요소 그림, 없으면 예시 자동 재생
    if (t.anat && t.parts) startFig(t);
    else {
      dtScene = new Scene($('#dt-stage'), Object.assign({ id: t.id }, t.demo));
      dtScene.start();
    }
    clearTimeout(closeT);
    $('#detail').classList.remove('out');
    if ($('#detail').hidden) {
      lastScroll = window.scrollY;
      $('#detail').hidden = false;
    } else {
      // 다른 카드로 바뀌면 다시 밀려 들어온다
      const box = $('.sheet-box');
      box.classList.remove('again'); void box.offsetWidth; box.classList.add('again');
    }
    fitChips();
    curId = t.id;
    applyLayout();
    pushRecent(t.id);
    $('.sheet-box').scrollTop = 0;
    document.title = t.ko + ' (' + t.ai + ') · UI 용어 사전';
    $('.sheet-box').focus({ preventScroll: true });
    /* 합쳐진 용어의 옛 주소로 왔으면 그 구성 요소를 잠깐 가리킨다 */
    clearTimeout(pointTimer);
    if (pi >= 0) {
      const li = $('#dt .parts li[data-i="' + pi + '"]');
      if (li) li.classList.add('hot');
      setHot(pi);
      pointTimer = setTimeout(() => { if (li) li.classList.remove('hot'); if (anatHot === pi) setHot(-1); }, 2600);
    }
  }

  let closeT = 0;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  function closeDetail() {
    if (dtScene) { dtScene.stop(); dtScene = null; }
    stopFig();
    const wasSplit = document.body.classList.contains('split');
    // 닫을 때는 밀려 나간 뒤 숨긴다
    const hide = () => { document.body.classList.remove('leaving'); $('#detail').classList.remove('out'); $('#detail').hidden = true; applyLayout(); };
    { if (wasSplit) document.body.classList.add('leaving'); $('#detail').classList.add('out'); clearTimeout(closeT); closeT = setTimeout(hide, 250); }
    curId = null;
    applyLayout();
    renderRecent();
    document.title = 'UI 용어 사전';
    if (location.hash) history.pushState('', document.title, location.pathname + location.search);
    if (!wasSplit) window.scrollTo(0, lastScroll);
  }

  $('#detail').addEventListener('click', e => {
    if (e.target.closest('[data-close]')) closeDetail();
    const g = e.target.closest('[data-goto]');
    if (g) { e.preventDefault(); if (!isSplit()) closeDetail(); goCat(g.dataset.goto); }
  });

  /* 다른 이름 칩: 넘치면 가로 스크롤. 잘린 쪽 끝을 흐리게 하고, 마우스로 끌어도 스크롤된다 */
  function fitChips() {
    const c = $('#dt .chips');
    if (!c) return;
    const f = () => { const m = c.scrollWidth - c.clientWidth; c.classList.toggle('fs', c.scrollLeft > 1); c.classList.toggle('fe', m - c.scrollLeft > 1); };
    c.addEventListener('scroll', f, { passive: true });
    f();
    let down = false, moved = false, x0 = 0, s0 = 0;
    c.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; down = true; moved = false; x0 = e.clientX; s0 = c.scrollLeft; });
    c.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - x0;
      if (!moved && Math.abs(dx) > 4) { moved = true; c.classList.add('drag'); c.setPointerCapture(e.pointerId); }
      if (moved) c.scrollLeft = s0 - dx;
    });
    const up = () => { down = false; setTimeout(() => c.classList.remove('drag'), 0); };
    c.addEventListener('pointerup', up);
    c.addEventListener('pointercancel', up);
    // 끌고 난 뒤의 클릭은 복사하지 않는다
    c.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  }
  window.addEventListener('resize', () => { const c = $('#dt .chips'); if (c) c.dispatchEvent(new Event('scroll')); });

  /* 복사: 글자를 누르면 복사하고 화면 아래에 토스트를 띄운다.
   * 짧은 시간에 여러 건이면 카드 스택(이전 것은 위로·뒤로·흐리게). 각각 2초 뒤 사라진다. 마우스가 없는 기기는 띄우지 않는다 */
  const toasts = $('#toasts');
  function stackToasts() {
    [...toasts.children].filter(x => !x.classList.contains('out')).reverse().forEach((x, i) => {
      x.style.transform = 'translate(-50%,' + (-i * 10) + 'px) scale(' + (1 - i * .05) + ')';
      x.style.opacity = i > 2 ? 0 : 1 - i * .25;
      x.style.zIndex = 10 - i;
    });
  }
  function toast(msg) {
    if (!canHover.matches) return;
    const x = document.createElement('div');
    x.className = 'toast';
    x.textContent = msg;
    toasts.appendChild(x);
    stackToasts();
    setTimeout(() => { x.classList.add('out'); stackToasts(); setTimeout(() => x.remove(), 200); }, 2000);
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-copy]');
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    const text = b.dataset.copy;
    const done = () => toast('복사했습니다: ' + text);
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
    else fallbackCopy(text, done);
  });
  function fallbackCopy(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch (_) { /* 무시 */ }
    ta.remove();
  }

  function route() {
    const id = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    const m = subOf[id];
    if (m) { history.replaceState('', document.title, '#/' + m.t.id); openDetail(m.t, m.pi); }
    else if (id && byId[id]) openDetail(byId[id]);
    else if (id && smpOf[id]) { history.replaceState('', document.title, location.pathname + location.search); if (!$('#detail').hidden) closeDetail(); jumpTo(smpOf[id].id); }
    else if (!$('#detail').hidden) closeDetail();
  }
  window.addEventListener('hashchange', route);

  /* 견본 설명 툴팁: 커서를 따라 움직인다. 마우스가 있는 기기에서만 */
  const tip = document.createElement('div');
  tip.className = 'smp-tip'; tip.setAttribute('role', 'tooltip'); document.body.appendChild(tip);
  let tipRow = null;
  document.addEventListener('mousemove', e => {
    const row = e.target.closest && e.target.closest('.smp[data-tip]');
    if (!row || !row.dataset.tip) { if (tipRow) { tip.classList.remove('on'); tipRow = null; } return; }
    if (row !== tipRow) { tipRow = row; tip.textContent = row.dataset.tip; }
    const w = tip.offsetWidth, h = tip.offsetHeight;
    let x = e.clientX + 14, y = e.clientY + 18;
    if (x + w > innerWidth - 8) x = e.clientX - w - 14;
    if (y + h > innerHeight - 8) y = e.clientY - h - 12;
    tip.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    tip.classList.add('on');
  }, { passive: true });
  document.addEventListener('scroll', () => { if (tipRow) { tip.classList.remove('on'); tipRow = null; } }, { passive: true, capture: true });

  /* 스크롤 바 폭을 재서 --sb에 둔다. 100vw에는 스크롤 바가 들어 있어 가운데 정렬·분할 보기 폭이 어긋난다 */
  const measureSb = () => document.documentElement.style.setProperty('--sb', (innerWidth - document.documentElement.clientWidth) + 'px');
  window.addEventListener('resize', measureSb);
  new ResizeObserver(measureSb).observe(document.body);

  renderSections();
  route();
  measureSb();
})();
