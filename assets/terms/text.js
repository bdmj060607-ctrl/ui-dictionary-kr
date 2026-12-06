/* 텍스트 효과 */
(function () {
  const N = 'text';

  T(N, {
    id: 'typewriter', ko: '타이핑', en: 'Typewriter Effect / Typing Animation',
    ai: 'Typewriter effect',
    desc: '글자가 한 자씩 찍히고 끝에서 커서가 깜박이는 효과',
    aka: ['타자기 효과', '타이핑 효과', '타이핑 애니메이션', '한 글자씩 나오기', '글자 애니메이션', 'Typing animation', 'Typed text'],
    find: '글자 한글자씩 써짐 커서 깜빡 타이핑 되는 문구 지웠다 다시 씀',
    more: '글자가 한 자씩 나타나고 끝에서 커서(|)가 깜박이는 텍스트 효과\n## 사용\n- 랜딩 페이지 제목, AI 답변 화면\n## 효과\n- 주목도: 글자가 생기는 움직임이 시선을 끔\n- 실시간 느낌: 누군가 지금 쓰는 것처럼 보임\n## 구현\n- 글자 간격 0.05~0.12초\n- 다 쓰면 잠시 멈췄다가 지우고 다음 문장. 지울 때는 더 빠르게\n## 대안\n- [[rotating-words|단어 교체]]: 한 단어만 바꿀 때\n- [[shimmer|시머]]: 처리 중임을 알릴 때',
    ask: 'hero section 제목 뒤쪽에 typewriter effect를 넣어 줘. ‘디자이너를 위한’, ‘개발자를 위한’, ‘팀을 위한’을 차례로 쓰고 지워 줘. 끝에 깜박이는 커서를 넣어 줘.',
    rel: ['rotating-words', 'text-scramble', 'hero', 'chat-bubble'],
    parts: [
      ['.tt', 'Typed text', '찍히는 글자', 0, .5],
      ['.cr2', 'Blinking cursor', '깜박이는 커서', 1, .5],
    ],
    anat: {
      side: { 1: 'r' },
      html: '<div class="sp"><div class="tw"><span class="tt">새 기능을 소개합</span><i class="cr2"></i></div></div>',
      css: '$ .tw{display:flex;align-items:center;font-size:18px;font-weight:600;min-width:200px}$ .cr2{width:2px;height:22px;background:var(--b);margin-left:2px}',
      init: S => { S.txt('.tt', ''); S.css('.cr2', { animation: 'blink 1s step-end infinite' }); },
      play: async S => {
        await S.type('.tt', '새 기능을 소개합니다', 130);
        await S.w(1000);
        const tt = S.q('.tt');
        while (tt.textContent.length) { tt.textContent = tt.textContent.slice(0, -1); await S.w(45); }
        await S.w(400);
      },
    },
    demo: {
      html: '<div class="scr wide"><div class="t2">새로운 협업 도구</div><div class="hl"><span class="tt"></span><i class="cr2"></i></div><div class="hl">워크스페이스</div></div>',
      css: '$ .hl{font-size:20px;font-weight:800;display:flex;align-items:center;min-height:28px}$ .tt{color:var(--b)}$ .cr2{width:2px;height:20px;background:var(--b);margin-left:2px;animation:blink 1s steps(1) infinite}',
      init: S => {
        S.q('.tt').textContent = '디자이너를 위한';
        S._type = async w => {
          const tt = S.q('.tt');
          while (tt.textContent.length) { tt.textContent = tt.textContent.slice(0, -1); await S.w(45); }
          await S.w(200);
          for (const ch of w) { tt.textContent += ch; await S.w(110); }
        };
      },
      play: async S => {
        await S.w(600);
        await S._type('개발자를 위한'); await S.w(1200);
        await S._type('팀을 위한'); await S.w(1200);
        await S._type('디자이너를 위한'); await S.w(600);
      },
      rest: 0,
    },
  });

  T(N, {
    id: 'letter-stagger', ko: '순차 등장', en: 'Letter Stagger / Split Text Animation',
    ai: 'Letter stagger animation',
    desc: '글자를 하나씩 조금씩 늦게 나타나게 하는 제목 효과',
    aka: ['글자 순차 등장', '글자 하나씩 등장', '스플릿 텍스트', 'Letter stagger', 'Split text', 'Staggered text', 'Text stagger'],
    find: '글자가 하나씩 차례로 올라옴 한 글자씩 나타남 제목 등장 애니메이션 물결처럼',
    more: '제목을 글자 단위로 나누고(split text), 글자마다 조금씩 늦게 나타나게 하는 텍스트 효과\n## 사용\n- 짧은 제목, 첫 화면 문구\n## 효과\n- 주목도: 제목이 살아 움직여 눈길을 끔\n## 구현\n- 글자 간격 30~60ms\n- 글자는 아래에서 올라오거나 흐린 상태에서 선명해짐\n- 긴 문장에 쓰면 읽기 전에 기다려야 함\n## 대안\n- [[stagger|순차 등장]]: 같은 원리를 목록 항목에 쓸 때\n- [[mask-reveal|마스크 리빌]]: 줄 단위로 드러낼 때',
    ask: '첫 화면 제목에 letter stagger animation을 넣어 줘. 글자마다 40ms씩 늦게, 12px 아래에서 올라오며 나타나게 해 줘.',
    rel: ['stagger', 'typewriter', 'fade'],
    demo: {
      html: '<div class="scr wide"><div class="hl">' + [...'새로운 겨울이 왔어요'].map(c => '<span class="ch">' + (c === ' ' ? '&nbsp;' : c) + '</span>').join('') + '</div><div class="t2 mt4">12월 신상품을 만나 보세요</div></div>',
      css: '$ .hl{font-size:22px;font-weight:800;white-space:nowrap}$ .ch{display:inline-block}',
      play: async S => {
        const cs = S.qa('.ch');
        cs.forEach(c => { c.style.opacity = 0; c.style.transform = 'translateY(14px)'; });
        await S.w(300);
        await S.anim(1300, t => cs.forEach((c, i) => { const k = Math.max(0, Math.min(1, (t * 1300 - i * 60) / 500)), e = 1 - Math.pow(1 - k, 3); c.style.opacity = e; c.style.transform = 'translateY(' + 14 * (1 - e) + 'px)'; }), 'lin');
        await S.w(1500);
      },
    },
  });

  T(N, {
    id: 'count-up', ko: '카운트 업', en: 'Count-up / Odometer / Flip Clock',
    ai: 'Count-up number animation',
    desc: '숫자가 올라가거나, 자리마다 굴러가거나, 카드가 넘어가며 바뀜',
    aka: ['숫자 애니메이션', '카운트업 숫자', '카운터 애니메이션', '숫자 롤링', '슬롯 숫자', 'Number Ticker'],
    find: '숫자 올라감 0부터 숫자 증가 애니메이션 누적 숫자 실적 숫자 촤르륵',
    more: '숫자가 바뀌는 과정을 움직임으로 보여 주는 효과\n## 사용\n- count-up: 0부터 목표값까지 빠르게 올라감. 통계·성과 강조\n- odometer: 바뀐 자리의 숫자 띠만 굴러감. 자동차 주행거리계에서 온 이름\n- flip clock: 숫자 카드의 위 절반이 아래로 넘어감. 카운트다운 타이머. split-flap display에서 옴\n## 효과\n- 크기 강조: 올라가는 시간 동안 숫자가 크다는 느낌을 줌\n- 변화 인지: 값이 바뀐 것을 놓치지 않음\n## 구현\n- count-up은 숫자가 화면에 보일 때 시작\n- 끝에서 느려지는 [[easing|이징 곡선]]\n## 대안\n- [[kpi-card|KPI 카드]]: 숫자를 그대로 보여 줄 때',
    ask: '서비스 소개 페이지의 ‘누적 가입자 1,250,000명’에 count-up number animation을 넣어 줘. 숫자가 화면에 보이면 0부터 올라가게 해 줘. 좋아요 수는 odometer 방식으로 바뀐 자릿수만 굴려 줘. 할인 마감 카운트다운은 flip clock으로 보여 줘.',
    rel: ['progress-bar', 'kpi-card', 'fade'],
    parts: [
      ['.n1', 'Count-up number', '올라가는 숫자', 1, .5],
      ['.od', 'Odometer digit reel', '자릿수마다 도는 숫자 띠', 0, .5],
      ['.fc .cd3:nth-child(1)', 'Flip card', '숫자 카드', .5, 1],
      ['.fc .cd3:nth-child(5) .fl2', 'Top flap', '넘어가는 위 절반', 1, .5],
    ],
    anat: {
      cols: [['카운트업', 'Count-up animation', ['.sp:nth-child(1)']], ['오도미터', 'Odometer', ['.sp:nth-child(2)']], ['플립 시계', 'Flip clock', ['.sp:nth-child(3)']]],
      html: '<div class="sp"><span class="cap">누적 가입자</span><div class="n1">12,480명</div></div>' +
        '<div class="sp"><div class="od">' + [['1', '2'], ['2', '3'], ['4', '5'], ['7', '8']].map((d, k) => '<span class="rl' + (k === 3 ? ' mv' : '') + '"><i>' + d[0] + '</i><i>' + d[1] + '</i></span>').join('') + '</div></div>' +
        '<div class="sp"><div class="fc"><span class="cd3">1</span><span class="cd3">2</span><span class="sep">:</span><span class="cd3">4</span><span class="cd3">5<i class="fl2">6</i></span></div></div>',
      css: '$ .n1{font-size:26px;font-weight:800;letter-spacing:-.02em}' +
        '$ .od{display:flex;gap:3px}$ .rl{width:26px;height:36px;overflow:hidden;border-radius:6px;background:#fff;border:1px solid #d1d6db;display:flex;flex-direction:column;align-items:center}$ .rl i{font-style:normal;font-weight:800;font-size:18px;line-height:36px;flex:none}$ .rl.mv i{transform:translateY(-14px)}' +
        '$ .fc{display:flex;align-items:center;gap:3px}$ .cd3{position:relative;width:30px;height:42px;border-radius:6px;background:#1d2129;color:#fff;display:grid;place-items:center;font-weight:800;font-size:20px}$ .cd3::after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:#000}$ .sep{font-weight:800;font-size:18px}' +
        '$ .fl2{position:absolute;left:0;right:0;top:0;height:50%;overflow:hidden;font-style:normal;line-height:42px;text-align:center;background:#2a3039;border-radius:6px 6px 0 0;transform:perspective(80px) rotateX(-50deg);transform-origin:bottom}',
      init: S => { S.txt('.n1', '0명'); S.css('.rl i', { transform: 'translateY(0)' }); S.css('.fl2', { transform: 'perspective(80px) rotateX(0deg)' }); S.txt('.fl2', '5'); },
      // 숫자가 올라가고, 자릿수 띠가 돌고, 위 절반이 넘어간다
      play: async S => {
        await S.w(300);
        await S.anim(1400, t => S.txt('.n1', Math.round(12480 * t).toLocaleString('en-US') + '명'), 'out');
        for (const k of [4, 3, 2, 1]) S.anim(500, t => S.css('.rl:nth-child(' + k + ') i', { transform: 'translateY(' + -36 * t + 'px)' }), 'out').catch(() => {}), await S.w(140);
        await S.w(500);
        S.q('.fc .cd3:nth-child(5)').firstChild.nodeValue = '6';
        await S.anim(500, t => S.css('.fl2', { transform: 'perspective(80px) rotateX(' + -90 * t + 'deg)' }), 'in');
        S.css('.fl2', { visibility: 'hidden' });
        await S.w(1300);
      },
    },
    merged: [
      { id: 'odometer', ko: '오도미터 숫자', part: 'Odometer digit reel', en: 'Odometer / Rolling Digits',
        aka: ['롤링 숫자', '숫자 굴리기', 'Rolling Number', 'Slot Counter'],
        find: '숫자가 자리마다 위로 굴러감 슬롯머신 숫자 자동차 주행거리 숫자 바뀜' },
      { id: 'flip-clock', ko: '플립 시계', part: 'Flip card', en: 'Flip Clock / Split-flap Display',
        aka: ['플립 카운터', '스플릿 플랩', '넘김 숫자', 'Split-flap', 'Flip Counter'],
        find: '숫자 카드가 반으로 접히며 넘어감 공항 출발 안내판 탁상시계 카운트다운 넘기기' },
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="text-align:center"><div class="t2">누적 가입자</div><div class="big n1">0명</div>' +
        '<div class="two mt12"><div><div class="t2">오늘 방문자</div><div class="od mt4"></div></div><div><div class="t2">마감까지</div><div class="fc mt4"><span class="cd3"></span><span class="cd3"></span><span class="sep">:</span><span class="cd3"></span><span class="cd3"></span></div></div></div></div>',
      css: '$ .big{font-size:26px;font-variant-numeric:tabular-nums;color:var(--b)}$ .two{display:flex;justify-content:space-around;padding-top:10px;border-top:1px solid var(--ln)}' +
        '$ .od{display:inline-flex;font-size:24px;font-weight:800;letter-spacing:-0.02em;font-variant-numeric:tabular-nums;height:34px;line-height:34px;overflow:hidden}' +
        '$ .dg{display:flex;flex-direction:column;transition:transform .7s cubic-bezier(.3,.8,.25,1)}$ .dg span{height:34px}$ .cm{padding:0 1px}' +
        '$ .fc{display:inline-flex;align-items:center;gap:3px}$ .sep{font-size:18px;font-weight:800;color:var(--mut)}' +
        '$ .cd3{position:relative;width:24px;height:34px;perspective:160px;font-size:21px;font-weight:800;color:#fff;font-variant-numeric:tabular-nums}' +
        '$ .cd3 .h{position:absolute;left:0;right:0;height:17px;overflow:hidden;background:#2b313b}$ .cd3 .h>span{position:absolute;left:0;right:0;top:0;height:34px;line-height:34px;text-align:center}' +
        '$ .cd3 .t{top:0;border-radius:5px 5px 0 0}$ .cd3 .b{top:17px;border-radius:0 0 5px 5px;border-top:1px solid #161a20}$ .cd3 .b>span{top:-17px}' +
        '$ .cd3 .fl2{transform-origin:bottom;transition:transform .45s cubic-bezier(.5,0,.5,1);z-index:2;backface-visibility:hidden}$ .fl2.go{transform:rotateX(-180deg)}',
      init: S => {
        S._odo = v => {
          const s = v.toLocaleString('en-US'), od = S.q('.od');
          if (od.children.length !== s.length) od.innerHTML = [...s].map(c => c === ',' ? '<span class="cm">,</span>' : '<span class="dg">' + '0123456789'.split('').map(d => '<span>' + d + '</span>').join('') + '</span>').join('');
          [...s].forEach((c, i) => { if (c !== ',') od.children[i].style.transform = 'translateY(' + (-34 * +c) + 'px)'; });
        };
        S._odo(1248);
        S._flipSet = (el, d) => { el.innerHTML = '<span class="h t"><span>' + d + '</span></span><span class="h b"><span>' + d + '</span></span><span class="h t fl2"><span>' + d + '</span></span>'; };
        S._flip = (el, from, to) => {
          el.innerHTML = '<span class="h t"><span>' + to + '</span></span><span class="h b"><span>' + from + '</span></span><span class="h t fl2"><span>' + from + '</span></span>';
          void el.offsetWidth; el.querySelector('.fl2').classList.add('go');
          setTimeout(() => { el.querySelector('.b span').textContent = to; }, 230);
        };
        S.sec = 303;
        S._tick = () => {
          const a = S.sec, b = a - 1, f = v => String(Math.floor(v / 60)).padStart(2, '0') + String(v % 60).padStart(2, '0');
          const fa = f(a), fb = f(b), c = S.qa('.cd3');
          for (let i = 0; i < 4; i++) if (fa[i] !== fb[i]) S._flip(c[i], fa[i], fb[i]);
          S.sec = b;
        };
        const c = S.qa('.cd3'); ['0', '5', '0', '3'].forEach((d, i) => S._flipSet(c[i], d));
      },
      play: async S => {
        await S.anim(1600, t => S.txt('.n1', Math.round(1250000 * t).toLocaleString() + '명'), 'out');
        for (const v of [1263, 1307]) { await S.w(500); S._odo(v); }
        for (let k = 0; k < 4; k++) { await S.w(700); S._tick(); }
        await S.w(900);
        S.txt('.n1', '0명'); S._odo(1248); S.sec = 303; const c = S.qa('.cd3'); ['0', '5', '0', '3'].forEach((d, i) => S._flipSet(c[i], d));
      },
      rest: 300,
    },
  });

  T(N, {
    id: 'text-scramble', ko: '스크램블', en: 'Text Scramble / Decode Effect',
    ai: 'Text scramble effect',
    desc: '무작위 문자가 빠르게 바뀌다가 왼쪽부터 진짜 글자로 맞춰지는 효과',
    aka: ['글자 뒤섞기 효과', '디코드 효과', '해킹 효과', '스크램블 텍스트', 'Decode text', 'Glitch text'],
    find: '글자가 마구 바뀌다가 맞춰짐 해커 영화 암호 풀리는 글자 랜덤 문자 변함',
    more: '글자 자리마다 무작위 문자가 빠르게 바뀌다가 왼쪽부터 하나씩 진짜 글자로 맞춰지는 텍스트 효과\n## 사용\n- 기술·보안 느낌의 제목, 마우스를 올린 링크\n## 효과\n- 분위기: 암호를 푸는 느낌\n## 구현\n- 영문 대문자·숫자, 고정폭 글꼴에서 잘 보임\n- 마우스를 올릴 때 다시 섞이게 하기도 함\n## 대안\n- [[typewriter|타이핑]]: 한 자씩 차례로 나타날 때',
    ask: '메뉴 항목에 마우스를 올리면 text scramble effect를 넣어 줘. 0.6초 동안 무작위 문자로 바뀌다가 왼쪽부터 원래 글자로 맞춰 줘.',
    rel: ['typewriter', 'rotating-words', 'count-up'],
    parts: [
      ['.sc2 .ok', 'Resolved characters', '맞춰진 글자', .5, 1],
      ['.sc2 i', 'Random characters', '무작위 문자', .5, 0],
    ],
    anat: {
      html: '<div class="sp"><div class="sc2"><span class="ok">TEAM F</span><i>#</i><i>%</i><i>&amp;</i></div></div>',
      css: '$ .sc2{font-family:ui-monospace,Menlo,monospace;font-weight:800;font-size:22px;letter-spacing:.06em;min-width:150px}$ .sc2 i{font-style:normal;color:var(--b)}',
      play: async S => {
        const goal = 'TEAM FLOW', mix = '#%&@*?XZ';
        await S.w(300);
        await S.anim(1600, t => { const n = Math.floor(t * goal.length); S.q('.sc2').innerHTML = '<span class="ok">' + goal.slice(0, n) + '</span>' + [...goal.slice(n)].map(c => c === ' ' ? ' ' : '<i>' + mix[Math.floor(Math.random() * mix.length)] + '</i>').join(''); }, 'lin');
        S.q('.sc2').innerHTML = '<span class="ok">' + goal + '</span>';
        await S.w(1300);
      },
    },
    demo: {
      mouse: true,
      html: '<div class="scr wide"><div class="sc2">TEAM FLOW</div><div class="mn2"><span>PRODUCT</span><span>PRICING</span><span>ABOUT</span></div></div>',
      css: '$ .sc2{font:800 22px/1.2 ui-monospace,Menlo,monospace;letter-spacing:.06em}$ .mn2{display:flex;gap:14px;margin-top:12px;font:700 11px ui-monospace,Menlo,monospace;color:var(--mut)}$ .mn2 span.hv{color:var(--ink)}',
      init: S => {
        const CH = 'ABCDEFGHJKLMNPQRSTUVWXYZ#%&*+<>/=?';
        S._scr = async (el, text, ms) => {
          const n = text.length;
          for (let f = 0; f <= n * 3; f++) {
            el.textContent = [...text].map((c, i) => (c === ' ' || i < f / 3) ? c : CH[Math.floor(Math.random() * CH.length)]).join('');
            await S.w(ms || 30);
          }
          el.textContent = text;
        };
      },
      play: async S => {
        await S.w(200);
        await S._scr(S.q('.sc2'), 'TEAM FLOW');
        await S.w(500);
        const it = S.qa('.mn2 span')[1];
        await S.to(it); it.classList.add('hv');
        await S._scr(it, 'PRICING', 25);
        await S.w(600); it.classList.remove('hv'); S.hide();
        await S.w(500);
      },
      rest: 400,
    },
  });

  T(N, {
    id: 'mask-reveal', ko: '마스크 리빌', en: 'Mask Reveal / Line Reveal',
    ai: 'Mask reveal animation',
    desc: '보이지 않는 틀 아래에서 글자 줄이 밀려 올라오며 드러나는 효과',
    aka: ['마스크 등장', '라인 리빌', '줄 단위 등장', '텍스트 리빌', 'Text reveal', 'Line reveal', 'Clip reveal', 'Wipe reveal'],
    find: '글자가 틀 아래에서 올라옴 줄마다 쓱 드러남 가려졌다 나타나는 제목 잘려 보이다 나타남',
    more: '넘침이 잘리는 틀(mask) 안의 글자 줄을 아래에서 위로 밀어 올려 드러내는 텍스트 효과\n## 사용\n- 첫 화면 제목, 잡지형 페이지\n## 효과\n- 단단한 인상: [[fade|페이드]]보다 또렷하고 잡지 같은 느낌\n## 구현\n- 줄마다 조금씩 늦게 시작\n- wipe reveal: 틀을 옆으로 걷어 내며 드러냄\n- CSS overflow: hidden 또는 clip-path\n## 대안\n- [[letter-stagger|글자 순차 등장]]: 글자 단위로 드러낼 때',
    ask: '소개 섹션 제목에 mask reveal animation을 넣어 줘. 각 줄을 overflow hidden 틀에 넣고, 아래에서 0.7초 동안 올라오게 해 줘. 줄마다 0.1초씩 늦게 시작해 줘.',
    rel: ['letter-stagger', 'fade', 'slide'],
    demo: {
      html: '<div class="scr wide"><div class="hl"><span class="mk"><span class="ln">작은 습관이</span></span><span class="mk"><span class="ln">큰 변화를</span></span><span class="mk"><span class="ln">만들어요</span></span></div><div class="wp t2 mt4">하루 10분, 오늘부터 시작하세요</div></div>',
      css: '$ .hl{font-size:22px;font-weight:800;line-height:1.25}$ .mk{display:block;overflow:hidden}$ .ln{display:inline-block}',
      play: async S => {
        const ls = S.qa('.ln');
        ls.forEach(l => l.style.transform = 'translateY(105%)'); S.css('.wp', { clipPath: 'inset(0 100% 0 0)' });
        await S.w(300);
        await S.anim(1100, t => ls.forEach((l, i) => { const k = Math.max(0, Math.min(1, (t * 1100 - i * 150) / 750)), e = 1 - Math.pow(1 - k, 3); l.style.transform = 'translateY(' + 105 * (1 - e) + '%)'; }), 'lin');
        await S.anim(700, t => S.css('.wp', { clipPath: 'inset(0 ' + 100 * (1 - t) + '% 0 0)' }), 'out');
        await S.w(1500);
      },
    },
  });

  T(N, {
    id: 'text-highlight', ko: '하이라이트', en: 'Text Highlight / Marker Animation',
    ai: 'Animated text highlight',
    desc: '형광펜으로 긋듯 글자 뒤에 색이 왼쪽부터 칠해지는 효과',
    aka: ['형광펜 효과', '마커 효과', '밑줄 애니메이션', '강조 표시', 'Marker highlight', 'Highlighter effect', 'Animated underline'],
    find: '형광펜 긋기 노란 색칠 강조 단어 뒤에 색이 칠해짐 밑줄이 그어짐',
    more: '중요한 단어 뒤에 형광펜 같은 색 띠를 왼쪽부터 칠하는 텍스트 효과\n## 사용\n- 소개 문장의 핵심 단어\n## 효과\n- 강조: 한 문장에서 가장 중요한 말에 시선을 모음\n## 구현\n- 화면에 들어올 때 한 번만 칠함\n- 띠를 글자 아래쪽 절반에만 칠하면 손으로 그은 느낌\n- 선만 그으면 animated underline\n- CSS background-size를 0% → 100%\n- 검색어에 색을 칠하는 search highlight와는 다른 것\n## 대안\n- [[mask-reveal|마스크 리빌]]: 문장 전체를 드러낼 때',
    ask: '소개 문장의 ‘10분’과 ‘무료’에 animated text highlight를 넣어 줘. 노란 띠를 글자 아래쪽 절반에 왼쪽부터 0.6초 동안 칠해 줘.',
    rel: ['mask-reveal', 'typewriter', 'hero'],
    demo: {
      html: '<div class="scr wide"><div class="tx2">하루 <mark class="m1">10분</mark>이면 충분해요.<br>첫 달은 <mark class="m2">무료</mark>로 써 보세요.<br>언제든 <u class="u1">해지</u>할 수 있어요.</div></div>',
      css: '$ .tx2{font-size:16px;font-weight:700;line-height:1.7}$ mark{color:inherit;background:linear-gradient(#ffe066,#ffe066) no-repeat 0 85%/0% 45%}$ .u1{text-decoration:none;background:linear-gradient(var(--b),var(--b)) no-repeat 0 100%/0% 2px}',
      play: async S => {
        ['.m1', '.m2'].forEach(m => S.css(m, { backgroundSize: '0% 45%' })); S.css('.u1', { backgroundSize: '0% 2px' });
        await S.w(400);
        await S.anim(600, t => S.css('.m1', { backgroundSize: 100 * t + '% 45%' }), 'out');
        await S.anim(600, t => S.css('.m2', { backgroundSize: 100 * t + '% 45%' }), 'out');
        await S.anim(500, t => S.css('.u1', { backgroundSize: 100 * t + '% 2px' }), 'out');
        await S.w(1500);
      },
    },
  });

  T(N, {
    id: 'rotating-words', ko: '단어 교체', en: 'Word Rotate / Rotating Words',
    ai: 'Word rotate animation',
    desc: '문장은 그대로 두고 한 단어 자리만 몇 초마다 바뀌는 효과',
    aka: ['단어 바꾸기 효과', '단어 회전', '텍스트 로테이터', '바뀌는 문구', 'Word rotator', 'Rotating words', 'Text loop'],
    find: '제목 속 단어 하나만 계속 바뀜 위로 올라가며 다른 단어 문장 일부 회전',
    more: '문장은 그대로 두고 한 단어 자리만 2~3초마다 바꾸는 텍스트 효과\n## 사용\n- 한 제품을 여러 대상에게 소개하는 제목(예: ‘회의를 더 빠르게’, ‘보고서를 더 빠르게’)\n## 효과\n- 공간 절약: 한 줄로 여러 쓰임을 보여 줌\n## 구현\n- 새 단어는 아래에서 올라오고 이전 단어는 위로 사라짐\n- 단어 길이에 맞춰 자리 너비도 부드럽게 바뀜\n## 대안\n- [[typewriter|타이핑]]: 문장 전체를 쓰고 지울 때',
    ask: 'hero section 제목의 앞 단어에 word rotate animation을 넣어 줘. ‘회의’, ‘보고서’, ‘배포’를 2.5초마다 바꿔 줘. 새 단어는 아래에서 올라오게 해 줘.',
    rel: ['typewriter', 'text-scramble', 'hero'],
    parts: [
      ['.rw b', 'Current word', '지금 단어', 0, .5],
      ['.rw .dn', 'Next word', '다음 단어', .5, 1],
      ['.st', 'Static text', '고정된 문장', 1, .5],
    ],
    anat: {
      side: { 0: 'l', 1: 'b' },
      html: '<div class="sp"><div class="hl"><span class="rw"><em class="up">회의</em><b>보고서</b><em class="dn">배포</em></span><span class="st">를 더 빠르게</span></div></div>',
      css: '$ .hl{display:flex;align-items:center;font-size:19px;font-weight:800}$ .rw{position:relative;display:flex;flex-direction:column;align-items:center;padding:0 4px;border-radius:6px;background:var(--b2);color:var(--b)}$ .rw em{font-style:normal;font-size:12px;opacity:.4;line-height:1.2}$ .rw b{line-height:1.3}',
      play: async S => {
        const W = ['회의', '보고서', '배포', '정리'];
        for (let k = 1; k < 5; k++) { await S.w(700); await S.anim(300, t => S.css('.rw', { opacity: 1 - t })); S.txt('.rw .up', W[(k + 3) % 4]); S.txt('.rw b', W[k % 4]); S.txt('.rw .dn', W[(k + 1) % 4]); await S.anim(300, t => S.css('.rw', { opacity: t })); }
        await S.w(400);
      },
    },
    demo: {
      html: '<div class="scr wide"><div class="hl"><span class="rw"><span class="wd on">회의</span><span class="wd">보고서</span><span class="wd">배포</span></span><span class="st">를 더 빠르게</span></div><div class="t2 mt4">팀을 위한 업무 도구</div></div>',
      css: '$ .hl{font-size:22px;font-weight:800;display:flex;align-items:baseline}$ .rw{position:relative;display:inline-block;height:30px;overflow:hidden;color:var(--b);transition:width .35s;vertical-align:bottom}' +
        '$ .wd{position:absolute;left:0;top:0;white-space:nowrap;transform:translateY(100%);opacity:0;transition:transform .4s cubic-bezier(.3,.8,.3,1),opacity .3s}$ .wd.on{transform:none;opacity:1}$ .wd.out{transform:translateY(-100%);opacity:0}',
      init: S => {
        S.ri = 0;
        S._rot = () => {
          const ws = S.qa('.wd'), cur = ws[S.ri % 3], nx = ws[++S.ri % 3];
          nx.classList.remove('out'); void nx.offsetWidth;
          cur.classList.remove('on'); cur.classList.add('out'); nx.classList.add('on');
          S.q('.rw').style.width = nx.offsetWidth + 'px';
          setTimeout(() => cur.classList.remove('out'), 420);
        };
        S.q('.rw').style.width = S.q('.wd.on').offsetWidth + 'px';
      },
      play: async S => {
        for (let k = 0; k < 3; k++) { await S.w(1300); S._rot(); }
        await S.w(600);
      },
      rest: 0,
    },
  });
})();
