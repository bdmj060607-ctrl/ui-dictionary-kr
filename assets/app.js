(function () {
  'use strict';
  const TERMS = window.TERMS;
  const CATS = window.CATS;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* 목록 예시 재생 여부. 이 사전은 움직임을 보여 주는 것이 목적이라 기기의 '동작 줄이기' 설정과
     상관없이 기본으로 재생하고, 원하면 상단 버튼으로 멈출 수 있게 한다. */
  let playing = true;
  try { playing = localStorage.getItem('motion') !== 'off'; } catch (e) {}
  let curId = null; // 지금 상세로 보고 있는 용어
  const wide = window.matchMedia('(min-width: 1100px)'); // 이 폭 이상이면 상세를 분할 보기로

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
  const catOf = id => CATS.find(c => c.id === id);

  /* 데모 CSS 모으기 */
  const css = ordered.filter(t => t.demo && t.demo.css)
    .map(t => t.demo.css.replace(/\$/g, '.d-' + t.id)).join('\n');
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

  function search(q) {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return null;
    const isCho = /^[ㄱ-ㅎ]+$/.test(q.replace(/\s/g, ''));
    const res = [];
    ordered.forEach(t => {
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
    return res.map(r => r.t);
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
        swapped = ordered.filter(t => t._keys.includes(keys)).sort((a, b) => pos(a) - pos(b));
      }
    } else if (hasHangul(raw)) {
      alt = toKeys(raw);
      swapped = search(alt) || [];
      if (!swapped.length) swapped = ordered.filter(t => t._en.includes(keys));
    }
    if (swapped.length) lastSwap = alt;
    return swapped;
  }

  /* ---------- 카드 ---------- */
  function cardHTML(t) {
    return '<a class="card" href="#/' + t.id + '" data-id="' + t.id + '">' +
      '<div class="card-hd"><div class="nm"><h3>' + esc(t.ko) +
      '</h3><span class="en">' + esc(t.ai) + '</span></div><p class="ds">' + esc(t.desc) + '</p></div>' +
      '<div class="stage" data-demo="' + t.id + '"></div></a>';
  }

  const scenes = new WeakMap();
  const visible = new Set();
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      const el = en.target;
      let sc = scenes.get(el);
      if (en.isIntersecting) {
        visible.add(el);
        if (!sc) {
          const t = byId[el.dataset.demo];
          if (!t || !t.demo) return;
          sc = new Scene(el, Object.assign({ id: t.id }, t.demo));
          scenes.set(el, sc);
          sc.render();
        }
        if (playing) sc.start();
      } else {
        visible.delete(el);
        if (sc) sc.stop();
      }
    });
  }, { rootMargin: '80px 0px' });

  const motionBtn = $('#motion');
  function paintMotionBtn() {
    motionBtn.setAttribute('aria-pressed', String(playing));
    motionBtn.innerHTML = playing
      ? '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>예시 멈추기'
      : '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5l12 7-12 7z"/></svg>예시 재생하기';
  }
  motionBtn.addEventListener('click', () => {
    playing = !playing;
    try { localStorage.setItem('motion', playing ? 'on' : 'off'); } catch (e) {}
    paintMotionBtn();
    visible.forEach(el => {
      const sc = scenes.get(el);
      if (!sc) return;
      if (playing) sc.start(); else { sc.stop(); sc.render(); }
    });
  });
  paintMotionBtn();

  function observeAll(root) {
    root.querySelectorAll('.stage[data-demo]').forEach(el => io.observe(el));
  }
  function unobserveAll(root) {
    root.querySelectorAll('.stage[data-demo]').forEach(el => {
      io.unobserve(el);
      visible.delete(el);
      const sc = scenes.get(el);
      if (sc) sc.stop();
    });
  }

  /* ---------- 목록 그리기 ---------- */
  const list = $('#list');
  let curCat = 'all';

  function renderSections() {
    unobserveAll(list);
    const cats = curCat === 'all' ? CATS : CATS.filter(c => c.id === curCat);
    list.innerHTML = cats.map(c =>
      '<section class="sec" id="cat-' + c.id + '"><div class="sec-hd"><h2>' + esc(c.name) + '<span class="cnt">' + c.items.length + '</span></h2><p>' + esc(c.desc) +
      '</p></div><div class="grid">' + c.items.map(cardHTML).join('') + '</div></section>'
    ).join('');
    $('#info').hidden = true;
    $('#empty').hidden = true;
    observeAll(list);
    markSelected();
  }

  function renderResults(q, items) {
    unobserveAll(list);
    $('#info').hidden = false;
    $('#info').textContent = '“' + (lastSwap || q) + '” 검색 결과 ' + items.length + '개';
    $('#empty').hidden = items.length > 0;
    list.innerHTML = items.length ? '<section class="sec" style="margin-top:14px"><div class="grid">' + items.map(cardHTML).join('') + '</div></section>' : '';
    observeAll(list);
    markSelected();
  }

  function refresh() {
    const q = $('#q').value;
    const r = searchSmart(q);
    document.querySelectorAll('.cat-btn').forEach(b => b.setAttribute('aria-pressed', String(!r && b.dataset.cat === curCat)));
    if (r) renderResults(q.trim(), r); else renderSections();
  }

  /* 범주 버튼 */
  $('#cats').innerHTML = '<button class="cat-btn" data-cat="all" aria-pressed="true">전체<small>' + ordered.length + '</small></button>' +
    CATS.map(c => '<button class="cat-btn" data-cat="' + c.id + '" aria-pressed="false">' + esc(c.name) + '<small>' + c.items.length + '</small></button>').join('');
  $('#cats').addEventListener('click', e => {
    const b = e.target.closest('.cat-btn');
    if (!b) return;
    curCat = b.dataset.cat;
    $('#q').value = '';
    refresh();
    const top = $('#main').getBoundingClientRect().top + window.scrollY - 130;
    if (window.scrollY > top) window.scrollTo({ top, behavior: 'smooth' });
  });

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
    if (!acItems.length || document.activeElement !== $('#q')) { closeAc(); return; }
    ac.innerHTML = acItems.map((t, i) =>
      '<li role="option" id="ac-' + i + '" data-id="' + t.id + '"><span class="ac-ko">' + markHit(t.ko, hq) + '</span>' +
      '<span class="ac-en">' + markHit(t.ai, hq) + '</span><span class="ac-cat">' + esc(catOf(t.cat).name) + '</span></li>').join('');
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
    const card = list.querySelector('.card[data-id="' + id + '"]');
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

  $('#stats').textContent = '용어 ' + ordered.length + '개 · 범주 ' + CATS.length + '개';

  /* ---------- 최근 본 카드 ---------- */
  const RECENT_MAX = 8;
  let recent = [];
  try { recent = JSON.parse(localStorage.getItem('recent') || '[]').filter(id => byId[id]).slice(0, RECENT_MAX); } catch (e) { recent = []; }
  function saveRecent() { try { localStorage.setItem('recent', JSON.stringify(recent)); } catch (e) {} }
  function renderRecent(curId) {
    const el = $('#recent');
    el.hidden = recent.length === 0;
    el.innerHTML = '<span class="recent-lb">최근 본</span>' +
      recent.map(id => {
        const t = byId[id];
        return '<a href="#/' + id + '"' + (id === curId ? ' class="cur" aria-current="true"' : '') + '>' + esc(t.ko) + '</a>';
      }).join('') +
      '<button class="recent-clear" type="button">지우기</button>';
  }
  function pushRecent(id) {
    recent = [id].concat(recent.filter(x => x !== id)).slice(0, RECENT_MAX);
    saveRecent();
    renderRecent(id);
  }
  $('#recent').addEventListener('click', e => {
    if (!e.target.closest('.recent-clear')) return;
    recent = [];
    saveRecent();
    renderRecent();
  });
  renderRecent();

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
    document.body.classList.toggle('split', open && isSplit());
    document.body.classList.toggle('locked', open && !isSplit());
    $('.sheet-box').setAttribute('aria-modal', String(!isSplit()));
    markSelected();
  }
  wide.addEventListener('change', applyLayout);

  /* 복사 버튼: 'Copy button' 카드의 예시와 같은 모양. 누르면 2초 동안 체크와 '복사됨'으로 바뀐다 */
  const COPY_IN = I.copy + '<span>복사</span>', COPY_DONE = I.check + '<span>복사됨</span>';
  function copyBtn(text, cls) {
    return '<button type="button" class="cp-btn ' + cls + '" data-copy="' + esc(text) + '">' + COPY_IN + '</button>';
  }

  /* 맨 위로 버튼: 화면 한 번 높이보다 더 내려가면 나타난다 */
  const toTop = $('#to-top');
  const syncTop = () => toTop.classList.toggle('on', window.scrollY > window.innerHeight);
  window.addEventListener('scroll', syncTop, { passive: true });
  syncTop();
  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    $('#q').focus({ preventScroll: true });
  });

  /* 상세 예시: 자동 재생 / 직접 해 보기 */
  let stageMode = 'play';
  try { stageMode = localStorage.getItem('stageMode') === 'live' ? 'live' : 'play'; } catch (e) {}
  function setMode(m) {
    if (!dtScene) return;
    if (m === 'live') dtScene.live(); else dtScene.start();
    $('#dt').querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === m)));
  }
  $('#dt').addEventListener('click', e => {
    const b = e.target.closest('[data-mode]');
    if (!b || b.getAttribute('aria-pressed') === 'true') return;
    stageMode = b.dataset.mode;
    try { localStorage.setItem('stageMode', stageMode); } catch (_) {}
    setMode(stageMode);
  });

  $('#dt').addEventListener('pointerdown', e => {
    if (stageMode === 'live' || !e.target.closest('#dt-stage')) return;
    const t = byId[curId];
    if (!t || !t.demo.live) return;
    stageMode = 'live';
    try { localStorage.setItem('stageMode', stageMode); } catch (_) {}
    setMode(stageMode);
  });

  /* 구성 요소(Anatomy): 예시 위에 번호를 달고, 목록에 마우스를 올리면 그 부분을 테두리로 보여 준다 */
  let anatRaf = 0, anatHot = -1;
  function stopAnat() { cancelAnimationFrame(anatRaf); anatRaf = 0; }
  function startAnat(t) {
    stopAnat();
    anatHot = -1;
    const box = $('#anat');
    if (!t.parts) { box.innerHTML = ''; return; }
    box.innerHTML = t.parts.map((p, i) => '<span class="pm" data-i="' + i + '">' + (i + 1) + '</span>').join('') + '<i class="pr"></i>';
    const marks = box.querySelectorAll('.pm'), ring = box.querySelector('.pr');
    const tick = () => {
      anatRaf = requestAnimationFrame(tick);
      const root = dtScene && dtScene.root;
      if (!root) return;
      const B = box.getBoundingClientRect();
      t.parts.forEach((p, i) => {
        const el = root.querySelector(p[0]);
        const m = marks[i];
        if (!el) { m.hidden = true; return; }
        const r = el.getBoundingClientRect();
        let L = B.left, T = B.top, R = B.right, D = B.bottom;
        for (let a = el.parentElement; a && a !== box.parentNode; a = a.parentElement) {
          if (getComputedStyle(a).overflow === 'visible') continue;
          const c = a.getBoundingClientRect();
          const cl = c.left + a.clientLeft, ct = c.top + a.clientTop;
          L = Math.max(L, cl); T = Math.max(T, ct); R = Math.min(R, cl + a.clientWidth); D = Math.min(D, ct + a.clientHeight);
        }
        const ax = p[3] == null ? 1 : p[3], ay = p[4] == null ? 0 : p[4];
        const x = r.left - B.left + r.width * ax, y = r.top - B.top + r.height * ay;
        const seen = (r.width || r.height) && (!el.checkVisibility || el.checkVisibility({ opacityProperty: true, visibilityProperty: true }));
        m.hidden = !seen || r.bottom <= T + 1 || r.top >= D - 1 || r.right <= L + 1 || r.left >= R - 1 || x + B.left < L - 4 || y + B.top < T - 4 || x + B.left > R + 4 || y + B.top > D + 4;
        if (m.hidden) { if (i === anatHot) ring.style.display = 'none'; return; }
        m.style.transform = 'translate(' + Math.round(x - 7) + 'px,' + Math.round(y - 7) + 'px)';
        m.classList.toggle('hot', i === anatHot);
        if (i === anatHot) {
          ring.style.cssText = 'display:block;left:' + (r.left - B.left - 3) + 'px;top:' + (r.top - B.top - 3) + 'px;width:' + (r.width + 6) + 'px;height:' + (r.height + 6) + 'px';
        }
      });
      if (anatHot < 0) ring.style.display = 'none';
    };
    tick();
  }
  const hotOf = e => { const li = e.target.closest('.parts li, .anat .pm'); return li ? +li.dataset.i : -1; };
  $('#dt').addEventListener('pointerover', e => { anatHot = hotOf(e); });
  $('#dt').addEventListener('pointerleave', () => { anatHot = -1; });

  function openDetail(t) {
    const c = catOf(t.cat);
    const i = ordered.indexOf(t);
    const prev = ordered[i - 1], next = ordered[i + 1];
    const rel = t.rel.map(id => byId[id]).filter(Boolean);
    $('#dt').innerHTML =
      '<p class="dt-cat">' + esc(c.name) + '</p>' +
      '<div class="dt-nm"><h2 id="dt-name">' + esc(t.ko) + '</h2><span class="en">' + esc(t.ai) + '</span>' +
      copyBtn(t.ai, 'name-copy') + '</div>' +
      '<p class="dt-ds">' + esc(t.desc) + '</p>' +
      (t.demo.live ? '<div class="mode" role="group" aria-label="예시 보기 방식"><button type="button" data-mode="play">자동 재생</button><button type="button" data-mode="live">직접 해 보기</button></div>' : '') +
      '<div class="dt-wrap"><div class="stage dt-stage" id="dt-stage"></div><div class="anat" id="anat" aria-hidden="true"></div></div>' +
      (t.parts ? '<div class="dt-sec"><h4>구성 요소</h4><ol class="parts">' + t.parts.map((p, i) =>
        '<li data-i="' + i + '"><span class="pn">' + (i + 1) + '</span><code>' + esc(p[1]) + '</code>' + (p[2] ? '<span class="pk">' + esc(p[2]) + '</span>' : '') + copyBtn(p[1], 'sm') + '</li>').join('') + '</ol></div>' : '') +
      (t.more ? '<div class="dt-sec"><h4>설명</h4><p>' + esc(t.more) + '</p></div>' : '') +
      (t.aka.length ? '<div class="dt-sec"><h4>다른 이름</h4><div class="aka">' + t.aka.map(a => '<span>' + esc(a) + '</span>').join('') + '</div></div>' : '') +
      (t.ask ? '<div class="dt-sec"><h4>이렇게 요청해 보세요</h4><div class="ask"><p>' + esc(t.ask) + '</p>' + copyBtn(t.ask, 'copy') + '</div></div>' : '') +
      (rel.length ? '<div class="dt-sec"><h4>함께 보면 좋은 용어</h4><div class="rel">' + rel.map(r => '<a href="#/' + r.id + '"><b>' + esc(r.ko) + '</b><span>' + esc(r.desc) + '</span></a>').join('') + '</div></div>' : '') +
      '<div class="dt-nav">' + (prev ? '<a href="#/' + prev.id + '">‹ ' + esc(prev.ko) + '</a>' : '<span></span>') +
      (next ? '<a href="#/' + next.id + '">' + esc(next.ko) + ' ›</a>' : '') + '</div>';
    if (dtScene) dtScene.stop();
    dtScene = new Scene($('#dt-stage'), Object.assign({ id: t.id }, t.demo));
    setMode(t.demo.live ? stageMode : 'play');
    startAnat(t);
    if ($('#detail').hidden) {
      lastScroll = window.scrollY;
      $('#detail').hidden = false;
    }
    curId = t.id;
    applyLayout();
    pushRecent(t.id);
    $('.sheet-box').scrollTop = 0;
    document.title = t.ko + ' (' + t.ai + ') · UI 용어 사전';
    $('.x').focus({ preventScroll: true });
  }

  function closeDetail() {
    if (dtScene) { dtScene.stop(); dtScene = null; }
    stopAnat();
    const wasSplit = document.body.classList.contains('split');
    $('#detail').hidden = true;
    curId = null;
    applyLayout();
    renderRecent();
    document.title = 'UI 용어 사전';
    if (location.hash) history.pushState('', document.title, location.pathname + location.search);
    if (!wasSplit) window.scrollTo(0, lastScroll);
  }

  $('#detail').addEventListener('click', e => {
    if (e.target.closest('[data-close]')) closeDetail();
  });

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-copy]');
    if (!b) return;
    e.preventDefault();
    const text = b.dataset.copy;
    const done = () => {
      b.innerHTML = COPY_DONE;
      b.classList.add('on');
      clearTimeout(b._t);
      b._t = setTimeout(() => { b.innerHTML = COPY_IN; b.classList.remove('on'); }, 2000);
    };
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
    if (id && byId[id]) openDetail(byId[id]);
    else if (!$('#detail').hidden) closeDetail();
  }
  window.addEventListener('hashchange', route);

  renderSections();
  route();
})();
