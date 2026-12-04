/* 효과 */
(function () {
  const N = 'effect';

  T(N, {
    id: 'page-transition', ko: '화면 전환', en: 'Screen Transition (Push · Modal · Fade)',
    ai: 'Screen transition',
    desc: '화면이 바뀔 때 옆에서 밀려오거나 아래서 올라오는 움직임',
    aka: ['페이지 트랜지션', '푸시 전환', '슬라이드 전환', '모달 전환', '페이드 전환', '네비게이션 애니메이션'],
    find: '화면 넘어갈 때 옆에서 들어옴 아래에서 올라옴 화면 바뀌는 애니메이션',
    more: '화면이 바뀔 때의 움직임이에요. 대표적인 것은 세 가지예요. push는 오른쪽에서 밀려 들어와요. modal transition은 아래에서 올라와요. fade는 서서히 바뀌어요.',
    ask: '목록에서 상세로 갈 때는 push screen transition을 써 줘. 글쓰기 화면은 아래에서 올라오는 modal transition으로 열어 줘.',
    rel: ['shared-element', 'app-bar', 'bottom-sheet'],
    demo: {
      html: '<div class="phone"><div class="v v0"><div class="t3">목록</div>' + H.rows([['항목 A', '', 'c1'], ['항목 B', '', 'c3']]) + '</div><div class="v v1"><div class="t3">‹ 상세</div><div class="th c1" style="width:100%;height:60px;margin-top:6px"></div></div><div class="v v2"><div class="t3">새 글 쓰기</div><div class="fld mt8" style="height:60px"></div></div><div class="lb5"></div></div>',
      css: '$ .v{position:absolute;inset:0;background:#fff;padding:16px 8px;transition:transform .45s cubic-bezier(.3,.8,.3,1),opacity .4s}$ .row{padding:5px 6px;margin-top:6px}$ .th{width:22px;height:22px}' +
        '$ .v1{transform:translateX(100%);box-shadow:-8px 0 16px rgba(0,0,0,.08)}$ .v1.on{transform:none}$ .v0.pushed{transform:translateX(-30%)}$ .v2{transform:translateY(100%);border-radius:14px 14px 0 0;top:10px;box-shadow:0 -6px 16px rgba(0,0,0,.12)}$ .v2.on{transform:none}' +
        '$ .lb5{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);background:var(--ink);color:#fff;font-size:9px;font-weight:800;padding:3px 8px;border-radius:9px;z-index:5;opacity:0;transition:opacity .2s;white-space:nowrap}$ .lb5.on{opacity:1}',
      play: async S => {
        S.txt('.lb5', '푸시 (Push)'); S.on('.lb5');
        await S.w(400); S.on('.v1'); S.on('.v0', 'pushed'); await S.w(1100);
        S.off('.v1'); S.off('.v0', 'pushed'); await S.w(700);
        S.txt('.lb5', '모달 (Modal)');
        S.on('.v2'); await S.w(1100); S.off('.v2'); await S.w(700);
        S.txt('.lb5', '페이드 (Fade)');
        S.css('.v1', { transition: 'opacity .5s', transform: 'none', opacity: 0 }); await S.w(50); S.css('.v1', { opacity: 1 }); await S.w(1100);
        S.css('.v1', { opacity: 0 }); await S.w(500);
        S.off('.lb5');
      },
      rest: 300,
    },
  });

  T(N, {
    id: 'shared-element', ko: '공유 요소 전환', en: 'Shared Element Transition',
    ai: 'Shared element transition',
    desc: '누른 썸네일이 그대로 커지며 다음 화면의 큰 이미지가 됨',
    aka: ['히어로 애니메이션', '매직 무브', '컨테이너 트랜스폼', '뷰 트랜지션', 'Hero Transition'],
    find: '사진 눌렀더니 그대로 커지면서 상세 화면 썸네일 확대 전환 이어지는 애니메이션',
    more: '두 화면에 같이 있는 요소를 끊김 없이 이어서 움직여요. 예: 누른 썸네일이 커지며 다음 화면의 큰 사진이 돼요. 웹에서는 View Transitions API로 만들어요.',
    ask: '앨범 목록의 사진을 누르면 shared element transition을 넣어 줘. 썸네일이 커지면서 상세 화면의 큰 사진으로 이어지게 해 줘.',
    rel: ['page-transition', 'lightbox', 'card'],
    demo: {
      html: '<div class="phone"><div class="pg"><div class="t3">앨범</div><div class="gd"><i class="c1"></i><i class="c3 src"></i><i class="c2"></i><i class="c4"></i></div></div><div class="big2 c3"></div><div class="dt2"><b>강릉 바다</b><span>2026.11.30</span></div></div>',
      css: '$ .pg{padding:16px 8px}$ .gd{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:6px}$ .gd i{height:58px;border-radius:8px}' +
        '$ .big2{position:absolute;border-radius:8px;opacity:0;z-index:4;transition:all .45s cubic-bezier(.3,.8,.3,1)}$ .dt2{position:absolute;left:10px;top:120px;opacity:0;transition:opacity .3s .2s;z-index:5}$ .dt2 b{display:block;font-size:12px}$ .dt2 span{font-size:9px;color:var(--mut)}$ .dt2.on{opacity:1}' +
        '$ .ph5{position:absolute;inset:0;background:#fff;opacity:0;transition:opacity .35s;z-index:3}',
      play: async S => {
        const src = S.q('.src'), b = S.q('.big2');
        const r = () => { const p = S.pt(src, 0, 0); return { left: p.x + 'px', top: p.y + 'px', width: src.offsetWidth + 'px', height: src.offsetHeight + 'px' }; };
        const bg = document.createElement('div'); bg.className = 'ph5'; S.q('.phone').appendChild(bg);
        await S.tap(src);
        const ph = S.q('.phone').getBoundingClientRect(), R = S.root.getBoundingClientRect();
        const o = { x: ph.left - R.left + 5, y: ph.top - R.top + 5 };
        const s = r(); b.style.transition = 'none'; Object.assign(b.style, { left: parseFloat(s.left) - o.x + 'px', top: parseFloat(s.top) - o.y + 'px', width: s.width, height: s.height, opacity: 1 });
        void b.offsetWidth; b.style.transition = '';
        bg.style.opacity = 1;
        Object.assign(b.style, { left: '0px', top: '0px', width: '140px', height: '110px', borderRadius: '0px' });
        S.on('.dt2'); S.hide();
        await S.w(1400);
        S.off('.dt2'); bg.style.opacity = 0;
        Object.assign(b.style, { left: parseFloat(s.left) - o.x + 'px', top: parseFloat(s.top) - o.y + 'px', width: s.width, height: s.height, borderRadius: '8px' });
        await S.w(500);
      },
    },
  });

  T(N, {
    id: 'reveal', ko: '스크롤 등장 애니메이션', en: 'Scroll Reveal / Fade-in on Scroll',
    ai: 'Scroll reveal animation',
    desc: '스크롤해서 화면에 들어올 때 요소가 서서히 떠오르며 나타남',
    aka: ['페이드 인 업', '스크롤 애니메이션', '등장 효과', '인뷰 애니메이션', 'AOS'],
    find: '스크롤하면 아래에서 올라오며 나타남 서서히 나타남 스르륵 등장',
    more: '요소가 화면에 들어올 때 아래에서 살짝 올라오며 나타나요. 랜딩 페이지에서 흔해요.',
    ask: '소개 페이지의 각 섹션에 scroll reveal animation을 넣어 줘. 화면에 들어오면 20px 아래에서 올라오며 서서히 나타나게 해 줘.',
    rel: ['stagger', 'parallax', 'count-up'],
    demo: {
      html: '<div class="phone"><div class="ct"><div class="bk3 on"><b>쉬운 기록</b>' + H.lines([90, 70]) + '</div><div class="bk3"><b>똑똑한 분석</b>' + H.lines([85, 60]) + '</div><div class="bk3"><b>안전한 보관</b>' + H.lines([80, 70]) + '</div><div class="bk3"><b>어디서나 동기화</b>' + H.lines([90, 55]) + '</div></div></div>',
      css: '$ .ct{padding:16px 10px}$ .bk3{padding:10px;border-radius:10px;background:var(--bg2);margin-bottom:8px;opacity:0;transform:translateY(18px);transition:all .6s cubic-bezier(.3,.8,.3,1)}$ .bk3.on{opacity:1;transform:none}$ .bk3 b{font-size:11px}',
      play: async S => {
        const ct = S.q('.ct'), bks = S.qa('.bk3');
        await S.w(300); bks[1].classList.add('on');
        await S.to('.phone', { y: .7 });
        await S.drag(0, -50, 1400, t => {
          const y = 140 * t; ct.style.transform = 'translateY(' + -y + 'px)';
          bks.forEach(b => { if (b.offsetTop - y < 150) b.classList.add('on'); });
        }, 'lin');
        await S.w(900); S.hide();
      },
    },
  });

  T(N, {
    id: 'stagger', ko: '스태거', en: 'Stagger Animation',
    ai: 'Staggered animation',
    desc: '여러 요소가 한꺼번에가 아니라 조금씩 시차를 두고 차례로 등장',
    aka: ['순차 애니메이션', '시차 등장', '스태거링', '캐스케이드'],
    find: '하나씩 차례로 나타남 순서대로 등장 줄줄이 나타남 시간차',
    more: '여러 요소가 한꺼번에 나타나지 않고 조금씩 시차를 두고 나타나요. 간격은 보통 0.05~0.1초예요. 시선이 위에서 아래로 자연스럽게 흘러요.',
    ask: '검색 결과 목록에 staggered animation을 넣어 줘. 항목마다 0.06초씩 시차를 두고 아래에서 위로 나타나게 해 줘.',
    rel: ['reveal', 'easing', 'skeleton'],
    demo: {
      html: '<div class="scr"><div class="ls">' + H.rows([['아메리카노', '4,500원', 'c4'], ['카페 라테', '5,000원', 'c1'], ['바닐라 라테', '5,500원', 'c3'], ['녹차 라테', '5,500원', 'c2']]) + '</div></div>',
      css: '$ .row{padding:5px 7px;opacity:0;transform:translateY(12px);transition:all .45s cubic-bezier(.3,.8,.3,1)}$ .th{width:22px;height:22px}$ .row.on{opacity:1;transform:none}',
      play: async S => {
        for (const r of S.qa('.row')) { r.classList.add('on'); await S.w(110); }
        await S.w(1500);
        S.off('.row'); await S.w(500);
      },
      rest: 0,
    },
  });

  T(N, {
    id: 'parallax', ko: '패럴랙스 스크롤', en: 'Parallax Scrolling',
    ai: 'Parallax scrolling',
    desc: '스크롤할 때 배경과 앞의 요소가 서로 다른 속도로 움직임',
    aka: ['시차 스크롤', '패럴랙스', '패럴렉스', '깊이감 스크롤'],
    find: '배경은 천천히 앞은 빠르게 깊이감 스크롤 입체감 다른 속도',
    more: '스크롤할 때 배경은 천천히, 앞의 요소는 빠르게 움직여요. 깊이감을 줘요. 너무 강하면 어지러울 수 있어요.',
    ask: '랜딩 페이지 hero section의 배경 이미지에 parallax scrolling을 넣어 줘. 배경은 스크롤 속도의 절반으로 움직이게 해 줘.',
    rel: ['hero', 'reveal', 'large-title'],
    parts: [
      ['.sky', 'Background layer (slowest)', '배경 층 (가장 느림)', .8, .2],
      ['.mt2', 'Middle layer', '가운데 층', .9, .3],
      ['.fg', 'Foreground layer (fastest)', '앞 층 (가장 빠름)', 1, .1],
    ],
    demo: {
      html: '<div class="phone"><div class="sky"></div><div class="mt2"></div><div class="fg"><b>겨울 산행</b><span>지금 떠나 볼까요</span><div class="body">' + H.lines([90, 80, 85, 70, 92, 60]) + '</div></div></div>',
      css: '$ .sky{position:absolute;left:0;right:0;top:0;height:200px;background:linear-gradient(#89a7ff,#ffd5c2)}' +
        '$ .mt2{position:absolute;left:-10px;right:-10px;top:60px;height:80px;background:linear-gradient(135deg,transparent 50%,#5c6bc0 50%) 0 0/60px 60px repeat-x,linear-gradient(225deg,transparent 50%,#5c6bc0 50%) 30px 0/60px 60px repeat-x;opacity:.75}' +
        '$ .fg{position:absolute;left:0;right:0;top:96px}$ .fg b{display:block;color:#fff;font-size:15px;padding:0 10px;text-shadow:0 1px 4px rgba(0,0,0,.2)}$ .fg span{display:block;color:#fff;font-size:9px;padding:0 10px 10px}$ .body{background:#fff;padding:6px 10px 40px;border-radius:12px 12px 0 0}',
      play: async S => {
        await S.to('.phone', { y: .75 });
        const go = async (a, b) => S.drag(0, (a - b) * .5, 1000, t => { const y = a + (b - a) * t; S.css('.fg', { transform: 'translateY(' + -y + 'px)' }); S.css('.mt2', { transform: 'translateY(' + -y * .4 + 'px)' }); S.css('.sky', { transform: 'translateY(' + -y * .15 + 'px)' }); });
        await go(0, 80); await S.w(400);
        await S.to('.phone', { y: .35, d: 300 });
        await go(80, 0);
        S.hide();
      },
      live: S => {
        let y = 0;
        S.scrollable('.phone', dy => { y = Math.max(0, Math.min(90, y + dy)); S.css('.fg', { transform: 'translateY(' + -y + 'px)' }); S.css('.mt2', { transform: 'translateY(' + -y * .4 + 'px)' }); S.css('.sky', { transform: 'translateY(' + -y * .15 + 'px)' }); });
      },
    },
  });

  T(N, {
    id: 'stacking-cards', ko: '쌓이는 카드 스크롤', en: 'Stacking Cards on Scroll',
    ai: 'Stacking cards scroll effect',
    desc: '스크롤하면 다음 카드가 올라와 앞 카드 위에 겹겹이 쌓임',
    aka: ['스택 카드', '스티키 카드 스택', '카드 쌓기', 'Sticky Stacking Cards', 'Card Stack Scroll'],
    find: '스크롤하면 카드가 위에 쌓임 카드 겹침 앞 카드 작아지고 뒤로 밀림 고정되며 쌓이는',
    more: '카드마다 position: sticky를 줘서 위쪽에 차례로 붙게 해요. 다음 카드가 올라와 앞 카드를 덮어요. 덮인 카드는 살짝 작아지거나 어두워져요. 기능 소개나 작업 사례를 순서대로 보여 줄 때 써요.',
    ask: '기능 소개 섹션을 stacking cards scroll effect로 만들어 줘. 카드가 화면 위에서 24px 지점에 붙게 해 줘. 다음 카드가 덮으면 앞 카드를 95%로 줄여 줘.',
    rel: ['reveal', 'sticky-header', 'parallax'],
    parts: [
      ['.sk:nth-child(1)', 'Stacked card', '쌓인 카드', 1, 0],
      ['.sk:nth-child(2)', 'Incoming card', '올라오는 카드', 1, 0],
    ],
    demo: {
      html: '<div class="phone"><div class="vp3">' + [['01', '일정 공유', 'c3'], ['02', '할 일 정리', 'c2'], ['03', '자동 알림', 'c4']].map((c, i) => '<div class="sk ' + c[2] + '" data-i="' + i + '"><em>' + c[0] + '</em><b>' + c[1] + '</b></div>').join('') + '</div></div>',
      css: '$ .vp3{position:absolute;inset:14px 0 0;overflow:hidden;touch-action:none}$ .sk{position:absolute;left:10px;right:10px;height:110px;border-radius:14px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 -4px 12px rgba(0,0,0,.08);transform-origin:top center}' +
        '$ .sk em{font-style:normal;font-size:10px;font-weight:800;opacity:.6}$ .sk b{font-size:14px}',
      init: S => {
        const ks = S.qa('.sk');
        S._stack = y => {
          ks.forEach((k, i) => {
            const natural = 14 + i * 130 - y, top = 10 + i * 6;
            const pos = Math.max(top, natural);
            const covered = Math.max(0, Math.min(1, (top + 130 - (14 + (i + 1) * 130 - y)) / 130));
            const next = ks[i + 1] ? covered : 0;
            k.style.transform = 'translateY(' + pos + 'px) scale(' + (1 - .06 * next) + ')';
            k.style.filter = 'brightness(' + (1 - .12 * next) + ')';
            k.style.zIndex = i;
          });
        };
        S._stack(0);
      },
      play: async S => {
        await S.to('.phone', { y: .8 });
        await S.drag(0, -60, 1800, t => S._stack(270 * t), 'io');
        await S.w(700);
        await S.to('.phone', { y: .3 });
        await S.drag(0, 60, 1200, t => S._stack(270 * (1 - t)), 'io');
        S.hide();
      },
      live: S => {
        const vp = S.q('.vp3');
        let y = 0, last = 0;
        const set = v => { y = Math.max(0, Math.min(270, v)); S._stack(y); };
        S.wheel(vp, e => { set(y + e.deltaY * .5); });
        S.grab(vp, (x, yy, ph) => { if (ph !== 'down') set(y - (yy - last)); last = yy; });
      },
    },
  });

  T(N, {
    id: 'easing', ko: '이징', en: 'Easing',
    ai: 'Easing curve',
    desc: '움직임이 시작·끝에서 빨라지고 느려지는 속도 곡선',
    aka: ['이징 커브', '가속 감속', 'ease-in', 'ease-out', '베지어 곡선', '스프링', '바운스'],
    find: '움직임 부드럽게 천천히 멈춤 가속 감속 튕기며 멈춤 애니메이션 속도',
    more: '움직임의 속도 변화 곡선이에요. linear는 기계적이에요. 끝에서 느려지는 ease-out은 자연스러워요. 살짝 넘쳤다 돌아오는 spring은 경쾌해요. “더 부드럽게”보다 곡선 이름을 말하면 정확해요.',
    ask: 'bottom sheet가 올라오는 easing curve를 linear에서 ease-out으로 바꿔 줘. 시간은 0.3초로 해 줘. 버튼을 누를 때는 살짝 튕기는 spring을 써 줘.',
    rel: ['stagger', 'overscroll', 'page-transition'],
    demo: {
      html: '<div class="scr"><div class="ez"><span>linear</span><div class="tk"><i class="e1"></i></div></div><div class="ez"><span>ease-in</span><div class="tk"><i class="e2"></i></div></div><div class="ez"><span>ease-out</span><div class="tk"><i class="e3"></i></div></div><div class="ez"><span>spring</span><div class="tk"><i class="e4"></i></div></div></div>',
      css: '$ .ez{display:flex;align-items:center;gap:8px;padding:5px 0}$ .ez span{width:54px;font-size:10px;font-weight:700;color:#4e5968;font-family:ui-monospace,monospace}$ .tk{flex:1;height:18px;border-radius:9px;background:var(--bg2);position:relative}' +
        '$ .tk i{position:absolute;left:2px;top:2px;width:14px;height:14px;border-radius:50%;background:var(--b)}$ .e2{background:#f76707 !important}$ .e3{background:#0ca678 !important}$ .e4{background:#ae3ec9 !important}',
      play: async S => {
        const W = S.q('.tk').offsetWidth - 18;
        const f = [t => t, t => t * t * t, t => 1 - Math.pow(1 - t, 3), t => 1 - Math.exp(-6 * t) * Math.cos(10 * t)];
        const ds = S.qa('.tk i');
        await S.anim(1300, t => ds.forEach((d, i) => d.style.transform = 'translateX(' + W * f[i](t) + 'px)'), 'lin');
        await S.w(700);
        await S.anim(500, t => ds.forEach(d => d.style.transform = 'translateX(' + W * (1 - t) + 'px)'));
        await S.w(300);
      },
      rest: 200,
    },
  });

  T(N, {
    id: 'spring', ko: '스프링 애니메이션', en: 'Spring Animation',
    ai: 'Spring animation',
    desc: '용수철처럼 목표를 살짝 지나쳤다가 흔들리며 멈추는 움직임',
    aka: ['스프링 물리', '탄성 애니메이션', '바운스', 'Spring Physics', 'Bouncy Animation'],
    find: '튕기듯 움직임 용수철 출렁 살짝 넘쳤다 돌아옴 끌었다 놓으면 튕겨 돌아감',
    more: '시간과 곡선 대신 stiffness(단단함)와 damping(멈추는 힘)으로 움직임을 정해요. 목표를 살짝 지나쳤다가 흔들리며 자리를 잡아요. 끌던 요소를 놓을 때 자연스러워요. easing curve의 한 종류로 보기도 해요.',
    ask: '카드를 끌다가 놓으면 spring animation으로 제자리에 돌아가게 해 줘. stiffness 300, damping 20 정도로 살짝만 튕기게 해 줘.',
    rel: ['easing', 'drag-drop', 'swipe'],
    parts: [
      ['.bx2', 'Dragged element', '움직이는 요소', 1, 0],
      ['.home', 'Rest position', '돌아갈 자리', 0, 1],
    ],
    demo: {
      html: '<div class="scr wide" style="height:170px"><div class="t2">끌었다가 놓아 보세요</div><i class="home"></i><div class="bx2">' + I.heart + '</div></div>',
      css: '$ .home{position:absolute;left:50%;top:60%;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:16px;border:1.5px dashed #c4cad1}' +
        '$ .bx2{position:absolute;left:50%;top:60%;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:16px;background:var(--b);color:#fff;display:grid;place-items:center;box-shadow:0 6px 14px rgba(49,130,246,.35);touch-action:none}$ .bx2 .ic{width:22px;height:22px}$.live .bx2{cursor:grab}',
      init: S => {
        S._spring = (x0, y0, done) => {
          let x = x0, y = y0, vx = 0, vy = 0, last = performance.now();
          const k = 260, c = 14, el = S.q('.bx2');
          const step = now => {
            const dt = Math.min(.032, (now - last) / 1000); last = now;
            vx += (-k * x - c * vx) * dt; vy += (-k * y - c * vy) * dt; x += vx * dt; y += vy * dt;
            el.style.transform = 'translate(' + x + 'px,' + y + 'px)';
            if (Math.abs(x) + Math.abs(y) + Math.abs(vx) + Math.abs(vy) > .3 && S.q('.bx2') === el) requestAnimationFrame(step);
            else { el.style.transform = ''; if (done) done(); }
          };
          requestAnimationFrame(step);
        };
      },
      play: async S => {
        const el = S.q('.bx2');
        for (const [dx, dy] of [[-90, -40], [80, 30]]) {
          await S.to('.bx2'); S.down();
          const p = S.pt('.bx2');
          await S.anim(600, t => { el.style.transform = 'translate(' + dx * t + 'px,' + dy * t + 'px)'; S._setPtr(p.x + dx * t, p.y + dy * t); });
          S.down(false); S.hide();
          await new Promise(r => S._spring(dx, dy, r));
          await S.w(500);
        }
      },
      live: S => {
        const el = S.q('.bx2');
        let ox, oy, dx = 0, dy = 0;
        S.grab(el, (x, y, ph) => {
          if (ph === 'down') { ox = x; oy = y; return; }
          dx = x - ox; dy = y - oy;
          el.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
          if (ph === 'up') S._spring(dx, dy);
        });
      },
    },
  });

  T(N, {
    id: 'shake', ko: '흔들림 피드백', en: 'Shake Animation (Error)',
    ai: 'Shake animation',
    desc: '틀렸을 때 입력칸이 좌우로 부르르 떨리는 반응',
    aka: ['셰이크', '흔들기', '도리도리 애니메이션', '오류 진동'],
    find: '비밀번호 틀리면 흔들림 좌우로 떨림 부르르 고개 젓기 에러',
    more: '틀렸을 때 입력칸이 좌우로 떨리는 반응이에요. 빨간 테두리, 오류 메시지와 함께 써요. 휴대폰에서는 진동을 함께 주기도 해요.',
    ask: '잠금 화면에서 비밀번호 4자리가 틀리면 점들에 shake animation을 넣어 줘. 점을 빨갛게 바꾼 다음 지워 줘.',
    rel: ['validation', 'otp'],
    demo: {
      html: '<div class="scr" style="text-align:center"><div class="t3 tt">비밀번호를 입력하세요</div><div class="pd"><i></i><i></i><i></i><i></i></div></div>',
      css: '$ .pd{display:flex;justify-content:center;gap:12px;margin-top:14px}$ .pd i{width:14px;height:14px;border-radius:50%;box-shadow:inset 0 0 0 2px #c4cad1;transition:all .1s}$ .pd i.on{background:var(--ink);box-shadow:none}' +
        '$ .pd.err i{background:var(--red)}$ .pd.sh{animation:sh .45s}@keyframes sh{15%,55%{transform:translateX(-9px)}35%,75%{transform:translateX(9px)}90%{transform:translateX(-3px)}}$ .tt.err{color:var(--red)}',
      play: async S => {
        for (const d of S.qa('.pd i')) { d.classList.add('on'); await S.w(220); }
        S.on('.pd', 'err'); S.on('.pd', 'sh'); S.on('.tt', 'err'); S.txt('.tt', '비밀번호가 틀렸어요');
        await S.w(700);
        S.off('.pd', 'sh'); S.off('.pd', 'err'); S.off('.pd i');
        await S.w(900);
        S.off('.tt', 'err'); S.txt('.tt', '비밀번호를 입력하세요');
      },
    },
  });

  T(N, {
    id: 'ripple', ko: '리플 효과', en: 'Ripple Effect',
    ai: 'Ripple effect',
    desc: '누른 지점에서 물결이 퍼지는 터치 반응',
    aka: ['물결 효과', '잉크 효과', '터치 피드백', 'Ink Ripple'],
    find: '누르면 물결 퍼짐 동그랗게 번지는 효과 클릭 효과 안드로이드',
    more: '누른 위치에서 원이 퍼지는 터치 반응이에요. Material Design의 대표적인 피드백이에요.',
    ask: '목록 항목과 버튼에 ripple effect를 넣어 줘. 누른 위치에서 연한 회색 원이 퍼지게 해 줘.',
    rel: ['button', 'press-state'],
    parts: [
      ['.it:nth-child(1)', 'List item', '목록 항목', 1, 0],
      ['.it:nth-child(1) .ic', 'Leading icon', '앞 아이콘', 0, 0],
    ],
    demo: {
      html: '<div class="scr" style="padding:6px"><div class="it">' + I.bell + '<span>알림 설정</span></div><div class="it">' + I.lock + '<span>개인정보 보호</span></div><div class="it">' + I.globe + '<span>언어</span></div></div>',
      css: '$ .it{position:relative;overflow:hidden;display:flex;align-items:center;gap:10px;padding:12px 10px;border-radius:10px;font-weight:600}$ .it .ic{color:var(--mut)}' +
        '$ .rp{position:absolute;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;background:rgba(49,130,246,.22);animation:rp .6s ease-out forwards;pointer-events:none}@keyframes rp{to{transform:scale(18);opacity:0}}',
      play: async S => {
        const its = S.qa('.it');
        for (const [i, x] of [[0, .3], [1, .75], [2, .5]]) {
          await S.to(its[i], { x });
          const p = S.pt(its[i], x, .5), q = S.pt(its[i], 0, 0);
          const r = document.createElement('i'); r.className = 'rp';
          r.style.left = (p.x - q.x) + 'px'; r.style.top = (p.y - q.y) + 'px';
          its[i].appendChild(r);
          await S.tap(null);
          await S.w(450);
        }
        S.hide();
      },
      live: S => {
        S.qa('.it').forEach(it => {
          it.style.cursor = 'pointer';
          it.addEventListener('pointerdown', e => {
            const r = it.getBoundingClientRect(), d = document.createElement('i');
            d.className = 'rp'; d.style.left = (e.clientX - r.left) + 'px'; d.style.top = (e.clientY - r.top) + 'px';
            it.appendChild(d); setTimeout(() => d.remove(), 700);
          });
        });
      },
    },
  });

  T(N, {
    id: 'confetti', ko: '컨페티', en: 'Confetti',
    ai: 'Confetti animation',
    desc: '축하할 때 색종이 조각이 터져 흩날리는 효과',
    aka: ['폭죽 효과', '축하 애니메이션', '색종이 효과', '파티클'],
    find: '색종이 터짐 축하 폭죽 빵빠레 완료 축하 효과',
    more: '축하할 때 색종이 조각이 터져 흩날리는 효과예요. 목표 달성이나 첫 구매처럼 특별한 순간에만 써요.',
    ask: '첫 주문을 완료하면 화면 위에서 confetti animation을 터뜨려 줘. ‘첫 주문 축하해요!’ 문구도 보여 줘.',
    rel: ['success-check', 'count-up'],
    demo: {
      html: '<div class="scr" style="text-align:center;overflow:visible"><div class="t1">첫 주문 축하해요!</div><div class="t2">1,000 포인트를 드렸어요</div></div><div class="cf"></div>',
      css: '$ .cf{position:absolute;inset:0;pointer-events:none}$ .cf i{position:absolute;left:50%;top:45%;width:7px;height:10px;border-radius:2px}',
      play: async S => {
        const cf = S.q('.cf');
        const cols = ['#3182f6', '#f04452', '#ffc23d', '#12b886', '#ae3ec9', '#ff922b'];
        const ps = [];
        for (let i = 0; i < 46; i++) {
          const e = document.createElement('i');
          e.style.background = cols[i % cols.length];
          cf.appendChild(e);
          const a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 110;
          ps.push({ e, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90, r: Math.random() * 720 });
        }
        await S.anim(1800, (t, raw) => {
          const s = raw * 1.8;
          ps.forEach(p => { p.e.style.transform = 'translate(' + p.vx * s + 'px,' + (p.vy * s + 140 * s * s) + 'px) rotate(' + p.r * s + 'deg)'; p.e.style.opacity = 1 - raw * raw; });
        }, 'lin');
        await S.w(300);
      },
    },
  });

  T(N, {
    id: 'blur', ko: '배경 블러', en: 'Background Blur / Glassmorphism',
    ai: 'Background blur (glassmorphism)',
    desc: '뒤 배경을 뿌옇게 흐려 반투명 유리처럼 보이게 하는 효과',
    aka: ['글래스모피즘', '반투명 유리 효과', '프로스티드 글라스', '백드롭 블러', '블러 처리'],
    find: '뿌옇게 흐림 반투명 유리 뒤가 비치는 배경 흐리게 블러',
    more: '뒤 배경을 흐리게 비춰 보여 주는 반투명 면이에요. iOS 상단 바가 대표적이에요. 이런 스타일을 glassmorphism이라고 해요. CSS의 backdrop-filter로 만들어요.',
    ask: '상단 바에 background blur를 넣어 줘. 흰색 70% 반투명 배경에 backdrop-filter blur를 줘서 뒤 내용이 흐리게 비치게 해 줘.',
    rel: ['dim', 'sticky-header'],
    demo: {
      html: '<div class="phone"><div class="ct"><div class="th c1" style="width:100%;height:50px"></div><div class="th c3" style="width:100%;height:50px;margin-top:6px"></div><div class="th c2" style="width:100%;height:50px;margin-top:6px"></div><div class="th c5" style="width:100%;height:50px;margin-top:6px"></div></div><div class="gl"><b>둘러보기</b></div><div class="gl2"><span>' + I.home + '</span><span>' + I.search + '</span><span>' + I.user + '</span></div></div>',
      css: '$ .ct{padding:40px 8px}$ .gl{position:absolute;left:0;right:0;top:0;height:36px;padding:14px 10px 0;background:rgba(255,255,255,.6);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font-size:11px;z-index:2}' +
        '$ .gl2{position:absolute;left:12px;right:12px;bottom:8px;height:34px;border-radius:17px;background:rgba(255,255,255,.55);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:flex;justify-content:space-around;align-items:center;box-shadow:0 4px 14px rgba(0,0,0,.1),inset 0 0 0 1px rgba(255,255,255,.6)}$ .gl2 .ic{width:15px;height:15px}',
      play: async S => {
        const ct = S.q('.ct');
        await S.anim(2200, t => ct.style.transform = 'translateY(' + (-60 * Math.sin(t * Math.PI)) + 'px)');
        await S.w(300);
      },
      rest: 200,
    },
  });

  T(N, {
    id: 'cursor-spotlight', ko: '커서 스포트라이트', en: 'Cursor Spotlight / Glow Hover',
    ai: 'Cursor spotlight hover effect',
    desc: '마우스가 있는 자리만 은은하게 밝아지며 카드 테두리가 빛남',
    aka: ['마우스 글로우', '스포트라이트 카드', '커서 따라 빛', 'Glow Card', 'Mouse Follow Glow'],
    find: '마우스 따라 빛나는 카드 커서 위치 밝아짐 테두리 빛 어두운 카드 글로우',
    more: '카드 위에서 마우스를 움직이면 그 자리에 둥근 빛이 따라다녀요. 가까운 테두리도 함께 밝아져요. 어두운 배경의 랜딩 페이지에서 자주 써요. CSS 변수에 마우스 좌표를 넣고 radial-gradient로 만들어요.',
    ask: '어두운 기능 카드 3개에 cursor spotlight hover effect를 넣어 줘. 마우스 위치에 지름 200px의 옅은 흰 빛을 따라다니게 해 줘. 가까운 카드 테두리도 밝게 해 줘.',
    rel: ['hover', 'card', 'blur'],
    parts: [
      ['.gw:nth-child(1)', 'Card', '카드', 0, 0],
      ['.gw:nth-child(2)', 'Spotlight', '빛', .5, .5],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide gs" style="background:#0f1216">' + [['빠른 검색', '입력하는 즉시 찾아요'], ['자동 백업', '매일 밤 저장해요'], ['팀 공유', '링크 하나로 함께 봐요']].map(c => '<div class="gw"><b>' + c[0] + '</b><span>' + c[1] + '</span></div>').join('') + '</div>',
      css: '$ .gs{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;padding:10px;--mx:-200px;--my:-200px}' +
        '$ .gw{position:relative;height:110px;border-radius:12px;padding:10px;display:flex;flex-direction:column;justify-content:flex-end;gap:3px;color:#e9edf2;background:#1a1f26;overflow:hidden}' +
        '$ .gw::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;background:radial-gradient(120px circle at var(--x,-200px) var(--y,-200px),rgba(255,255,255,.55),rgba(255,255,255,.07) 70%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}' +
        '$ .gw::after{content:"";position:absolute;inset:0;background:radial-gradient(90px circle at var(--x,-200px) var(--y,-200px),rgba(255,255,255,.12),transparent 70%)}' +
        '$ .gw b{font-size:11px;position:relative;z-index:1}$ .gw span{font-size:9px;color:#8b95a1;position:relative;z-index:1}',
      init: S => {
        S._glow = (x, y) => S.qa('.gw').forEach(g => {
          const r = g.getBoundingClientRect(), R = S.root.getBoundingClientRect();
          g.style.setProperty('--x', (x - (r.left - R.left)) + 'px'); g.style.setProperty('--y', (y - (r.top - R.top)) + 'px');
        });
      },
      play: async S => {
        const a = S.pt('.gw:nth-child(1)', .3, .3), b = S.pt('.gw:nth-child(3)', .7, .7);
        await S.toXY(a.x, a.y, 500);
        await S.anim(2200, t => { const x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * (.5 - .5 * Math.cos(t * Math.PI * 2)); S._setPtr(x, y); S._glow(x, y); }, 'lin');
        await S.anim(900, t => { const x = b.x + (a.x - b.x) * t * .5, y = b.y; S._setPtr(x, y); S._glow(x, y); });
        S.hide(); S._glow(-500, -500); await S.w(300);
      },
      live: S => {
        const gs = S.q('.gs');
        gs.addEventListener('pointermove', e => { const R = S.root.getBoundingClientRect(); S._glow(e.clientX - R.left, e.clientY - R.top); });
        gs.addEventListener('pointerleave', () => S._glow(-500, -500));
      },
    },
  });

  T(N, {
    id: 'count-up', ko: '카운트업 숫자', en: 'Count-up Animation / Number Ticker',
    ai: 'Count-up number animation',
    desc: '숫자가 0부터 목표값까지 빠르게 올라가며 표시됨',
    aka: ['숫자 애니메이션', '카운터 애니메이션', '숫자 롤링', '슬롯 숫자'],
    find: '숫자 올라감 0부터 숫자 증가 애니메이션 누적 숫자 실적 숫자 촤르륵',
    more: '숫자가 0부터 목표값까지 빠르게 올라가요. 통계나 성과를 강조할 때 써요. 숫자가 화면에 보일 때 시작해요.',
    ask: '서비스 소개 페이지의 ‘누적 가입자 1,250,000명’에 count-up number animation을 넣어 줘. 숫자가 화면에 보이면 0부터 올라가게 해 줘.',
    rel: ['progress-ring', 'kpi-card', 'reveal'],
    demo: {
      html: '<div class="scr" style="text-align:center"><div class="t2">누적 가입자</div><div class="big n1">0명</div><div class="hstack mt8" style="justify-content:center;gap:18px"><div><div class="t2">평점</div><b class="n2">0.0</b></div><div><div class="t2">재구매율</div><b class="n3">0%</b></div></div></div>',
      css: '$ .big{font-size:26px;font-variant-numeric:tabular-nums;color:var(--b)}$ b{font-size:15px;font-variant-numeric:tabular-nums}',
      play: async S => {
        await S.anim(1800, t => { S.txt('.n1', Math.round(1250000 * t).toLocaleString() + '명'); S.txt('.n2', (4.8 * t).toFixed(1)); S.txt('.n3', Math.round(87 * t) + '%'); }, 'out');
        await S.w(1300);
      },
    },
  });

  T(N, {
    id: 'odometer', ko: '오도미터 숫자', en: 'Odometer / Rolling Digits',
    ai: 'Odometer number animation',
    desc: '자릿수마다 숫자 띠가 위로 굴러가며 새 값으로 바뀜',
    aka: ['롤링 숫자', '슬롯 숫자', '숫자 굴리기', 'Rolling Number', 'Slot Counter'],
    find: '숫자가 자리마다 위로 굴러감 슬롯머신 숫자 자동차 주행거리 숫자 바뀜',
    more: '자릿수마다 0~9가 적힌 세로 띠가 있어요. 값이 바뀌면 띠가 위로 굴러 새 숫자에 멈춰요. 자동차 주행거리계에서 이름이 왔어요. 값을 한 번에 세어 올리는 count-up과 달리 바뀐 자리만 굴러가요.',
    ask: '좋아요 수에 odometer number animation을 넣어 줘. 숫자가 바뀌면 바뀐 자릿수만 위로 굴려 줘. 시간은 0.6초야.',
    rel: ['count-up', 'flip-clock', 'kpi-card'],
    parts: [
      ['.od', 'Digit reel', '자릿수마다 도는 숫자 띠', .9, -.1],
    ],
    demo: {
      html: '<div class="scr" style="text-align:center"><div class="t2">오늘 방문자</div><div class="od mt4"></div><div class="mt8"><span class="btn sm2 gr plus">+ 새로고침</span></div></div>',
      css: '$ .od{display:inline-flex;font-size:34px;font-weight:800;letter-spacing:-0.02em;font-variant-numeric:tabular-nums;height:40px;line-height:40px;overflow:hidden}' +
        '$ .dg{display:flex;flex-direction:column;transition:transform .7s cubic-bezier(.3,.8,.25,1)}$ .dg span{height:40px}$ .cm{padding:0 1px}',
      init: S => {
        S._odo = v => {
          const s = v.toLocaleString('en-US'), od = S.q('.od');
          if (od.children.length !== s.length) od.innerHTML = [...s].map(c => c === ',' ? '<span class="cm">,</span>' : '<span class="dg">' + '0123456789'.split('').map(d => '<span>' + d + '</span>').join('') + '</span>').join('');
          [...s].forEach((c, i) => { if (c !== ',') od.children[i].style.transform = 'translateY(' + (-40 * +c) + 'px)'; });
        };
        S._odo(1248);
      },
      play: async S => {
        for (const v of [1263, 1307, 1312]) { await S.w(700); await S.tap('.plus'); S._odo(v); await S.w(700); }
        S.hide();
      },
      live: S => {
        let v = 1248; const b = S.q('.plus'); b.style.cursor = 'pointer';
        b.addEventListener('click', () => { v += 1 + Math.floor(Math.random() * 60); S._odo(v); });
      },
    },
  });

  T(N, {
    id: 'flip-clock', ko: '플립 시계', en: 'Flip Clock / Split-flap Display',
    ai: 'Flip clock animation',
    desc: '숫자 카드의 위 절반이 아래로 넘어가며 다음 숫자로 바뀜',
    aka: ['플립 카운터', '스플릿 플랩', '넘김 숫자', 'Split-flap', 'Flip Counter'],
    find: '숫자 카드가 반으로 접히며 넘어감 공항 출발 안내판 탁상시계 카운트다운 넘기기',
    more: '숫자 카드가 위·아래 절반으로 나뉘어 있어요. 값이 바뀌면 위 절반이 아래로 넘어가요. 옛날 탁상시계와 공항 안내판에서 왔어요. 카운트다운 타이머에 자주 써요.',
    ask: '할인 마감 카운트다운을 flip clock animation으로 보여 줘. 시, 분, 초 카드를 나눠 줘. 초가 바뀔 때마다 위 절반이 아래로 넘어가게 해 줘.',
    rel: ['odometer', 'count-up'],
    parts: [
      ['.fc .cd3:nth-child(1)', 'Flip card', '숫자 카드', 0, 0],
      ['.fc .cd3:nth-child(4) .fl2', 'Top flap', '넘어가는 위 절반', 1, .3],
      ['.fc .sep', 'Separator', '구분 기호', .5, 0],
    ],
    demo: {
      html: '<div class="scr" style="text-align:center"><div class="t2">마감까지</div><div class="fc mt8"><span class="cd3"></span><span class="cd3"></span><span class="sep">:</span><span class="cd3"></span><span class="cd3"></span></div></div>',
      css: '$ .fc{display:inline-flex;align-items:center;gap:4px}$ .sep{font-size:22px;font-weight:800;color:var(--mut)}' +
        '$ .cd3{position:relative;width:32px;height:44px;perspective:200px;font-size:28px;font-weight:800;color:#fff;font-variant-numeric:tabular-nums}' +
        '$ .cd3 .h{position:absolute;left:0;right:0;height:22px;overflow:hidden;background:#2b313b}$ .cd3 .h>span{position:absolute;left:0;right:0;top:0;height:44px;line-height:44px;text-align:center}' +
        '$ .cd3 .t{top:0;border-radius:6px 6px 0 0}$ .cd3 .b{top:22px;border-radius:0 0 6px 6px;border-top:1px solid #161a20}$ .cd3 .b>span{top:-22px}' +
        '$ .cd3 .fl2{transform-origin:bottom;transition:transform .45s cubic-bezier(.5,0,.5,1);z-index:2;backface-visibility:hidden}$ .fl2.go{transform:rotateX(-180deg)}',
      init: S => {
        const cell = (d, n) => '<span class="h t"><span>' + n + '</span></span><span class="h b"><span>' + d + '</span></span><span class="h t fl2"><span>' + d + '</span></span>';
        S._flipSet = (el, d, n) => { el.innerHTML = cell(d, n == null ? d : n); };
        S._flip = async (el, from, to) => {
          el.innerHTML = '<span class="h t"><span>' + to + '</span></span><span class="h b"><span>' + from + '</span></span><span class="h t fl2"><span>' + from + '</span></span>';
          void el.offsetWidth; el.querySelector('.fl2').classList.add('go');
          setTimeout(() => { el.querySelector('.b span').textContent = to; }, 230);
        };
        const c = S.qa('.cd3'); ['0', '5', '0', '3'].forEach((d, i) => S._flipSet(c[i], d));
      },
      play: async S => {
        const c = S.qa('.cd3');
        for (const [a, b] of [['3', '2'], ['2', '1'], ['1', '0']]) { await S.w(800); S._flip(c[3], a, b); }
        await S.w(800); S._flip(c[3], '0', '9'); S._flip(c[2], '0', '5'); S._flip(c[1], '5', '4');
        await S.w(1200);
      },
      rest: 400,
    },
  });

  T(N, {
    id: 'typewriter', ko: '타자기 효과', en: 'Typewriter Effect',
    ai: 'Typewriter text animation',
    desc: '글자가 한 자씩 찍히고 끝에 커서가 깜박이는 효과',
    aka: ['타이핑 효과', '타이핑 애니메이션', '한 글자씩 나오기', 'Typing Animation', 'Typed Text'],
    find: '글자 한글자씩 써짐 커서 깜빡 타이핑 되는 문구 지웠다 다시 씀',
    more: '글자가 한 자씩 나타나고 끝에서 커서(|)가 깜박여요. 다 쓰면 잠시 멈췄다가 지우고 다음 문장을 써요. 랜딩 페이지 제목과 AI 답변 화면에서 자주 봐요.',
    ask: 'hero section 제목 뒤쪽 단어에 typewriter text animation을 넣어 줘. ‘디자이너를 위한’, ‘개발자를 위한’, ‘팀을 위한’을 차례로 쓰고 지워 줘. 끝에 깜박이는 커서를 넣어 줘.',
    rel: ['rotating-words', 'text-scramble', 'hero'],
    demo: {
      html: '<div class="scr"><div class="t2">새 협업 도구</div><div class="tw mt4"><span class="tt"></span><i class="cr2"></i></div><div class="t1" style="font-size:18px">일정 관리</div></div>',
      css: '$ .tw{font-size:18px;font-weight:800;color:var(--b);min-height:26px;display:flex;align-items:center}$ .cr2{width:2px;height:20px;background:var(--b);margin-left:2px;animation:blink 1s steps(1) infinite}',
      play: async S => {
        const tt = S.q('.tt');
        for (const w of ['디자이너를 위한', '개발자를 위한', '팀을 위한']) {
          for (const ch of w) { tt.textContent += ch; await S.w(110); }
          await S.w(1100);
          while (tt.textContent.length) { tt.textContent = tt.textContent.slice(0, -1); await S.w(45); }
          await S.w(250);
        }
      },
      rest: 0,
    },
  });

  T(N, {
    id: 'rotating-words', ko: '단어 바꾸기 효과', en: 'Rotating Words / Word Rotator',
    ai: 'Rotating words text animation',
    desc: '문장 속 한 단어만 위아래로 넘어가며 다른 단어로 바뀜',
    aka: ['단어 회전', '텍스트 로테이터', '바뀌는 문구', 'Word Rotator', 'Text Loop'],
    find: '제목 속 단어 하나만 계속 바뀜 위로 올라가며 다른 단어 문장 일부 회전',
    more: '문장은 그대로 두고 한 단어 자리만 몇 초마다 바뀌어요. 새 단어는 아래에서 올라오고 이전 단어는 위로 사라져요. 단어 길이에 맞춰 너비도 부드럽게 바뀌어요. 한 줄 공지를 통째로 바꾸는 vertical news ticker와 달리 문장 안의 단어만 바꿔요.',
    ask: 'hero 제목 ‘___를 더 빠르게’의 빈칸에 rotating words text animation을 넣어 줘. ‘회의’, ‘보고서’, ‘배포’를 2초마다 아래에서 위로 바꿔 줘.',
    rel: ['typewriter', 'rolling-text', 'hero'],
    parts: [
      ['.rw .wd.on', 'Rotating word', '바뀌는 단어', 1, 0],
      ['.st', 'Static text', '고정된 문장', 1, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="hl"><span class="rw"><span class="wd on">회의</span><span class="wd">보고서</span><span class="wd">배포</span></span><span class="st">를 더 빠르게</span></div><div class="t2 mt8">팀 업무를 자동으로 정리해요</div></div>',
      css: '$ .hl{font-size:20px;font-weight:800;display:flex;align-items:baseline;flex-wrap:wrap}$ .rw{position:relative;display:inline-block;height:28px;overflow:hidden;color:var(--b);transition:width .35s;vertical-align:bottom}' +
        '$ .wd{position:absolute;left:0;top:0;white-space:nowrap;transform:translateY(100%);opacity:0;transition:transform .4s cubic-bezier(.3,.8,.3,1),opacity .3s}$ .wd.on{transform:none;opacity:1}$ .wd.out{transform:translateY(-100%);opacity:0}',
      init: S => { const w = S.q('.wd.on'); S.q('.rw').style.width = w.offsetWidth + 'px'; },
      play: async S => {
        const ws = S.qa('.wd');
        for (let i = 1; i <= 3; i++) {
          await S.w(1400);
          const cur = ws[(i - 1) % 3], nx = ws[i % 3];
          nx.classList.remove('out'); void nx.offsetWidth;
          cur.classList.remove('on'); cur.classList.add('out'); nx.classList.add('on');
          S.q('.rw').style.width = nx.offsetWidth + 'px';
          setTimeout(() => cur.classList.remove('out'), 420);
        }
      },
      rest: 0,
    },
  });

  T(N, {
    id: 'text-shimmer', ko: '글자 반짝임', en: 'Text Shimmer',
    ai: 'Shimmering text (loading text shimmer)',
    desc: '글자 위로 밝은 빛줄기가 지나가며 처리 중임을 알림',
    aka: ['시머 텍스트', '반짝이는 글자', '생각 중 표시', 'Shimmer Text', 'Loading Text'],
    find: '글자 위로 빛 지나감 반짝이는 글자 생각 중 AI 답변 기다리는 중 회색 글자 빛',
    more: '회색 글자 위로 밝은 띠가 왼쪽에서 오른쪽으로 계속 지나가요. ‘생각하는 중…’처럼 처리 중인 상태를 글자로 알려요. AI 채팅 화면에서 흔해요. 회색 상자가 반짝이는 skeleton loader와 원리가 같아요.',
    ask: 'AI 답변을 기다리는 동안 ‘생각하는 중…’ 문구에 shimmering text를 넣어 줘. 회색 글자 위로 밝은 띠가 1.5초마다 지나가게 해 줘.',
    rel: ['skeleton', 'typing-indicator', 'spinner'],
    demo: {
      html: '<div class="scr"><div class="bq">이번 달 매출을 요약해 줘</div><div class="sh2 mt12">생각하는 중…</div><div class="sh2 s2 mt4">자료 3개를 읽고 있어요</div></div>',
      css: '$ .bq{margin-left:auto;width:max-content;max-width:80%;padding:7px 10px;border-radius:12px 12px 3px 12px;background:var(--b);color:#fff;font-size:11px;font-weight:600}' +
        '$ .sh2{font-size:13px;font-weight:700;color:transparent;background:linear-gradient(90deg,#8b95a1 0%,#8b95a1 40%,#e5e8eb 50%,#8b95a1 60%,#8b95a1 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;animation:shm 1.6s linear infinite}' +
        '$ .s2{font-size:10.5px;font-weight:500;animation-delay:.2s}@keyframes shm{from{background-position:100% 0}to{background-position:-150% 0}}',
      play: async S => { await S.w(3000); },
      rest: 0,
    },
  });

  T(N, {
    id: 'text-scramble', ko: '글자 뒤섞기 효과', en: 'Text Scramble / Decode Effect',
    ai: 'Text scramble (decode) animation',
    desc: '무작위 글자가 빠르게 바뀌다가 하나씩 제 글자로 맞춰짐',
    aka: ['디코드 효과', '해킹 효과', '스크램블 텍스트', 'Decode Text', 'Glitch Text'],
    find: '글자가 마구 바뀌다가 맞춰짐 해커 영화 암호 풀리는 글자 랜덤 문자 변함',
    more: '글자 자리마다 무작위 문자가 빠르게 바뀌어요. 왼쪽부터 하나씩 진짜 글자로 맞춰져요. 암호를 푸는 느낌을 줘요. 기술 제품 랜딩 페이지와 마우스를 올린 메뉴에 써요.',
    ask: '메뉴 링크에 마우스를 올리면 text scramble animation을 넣어 줘. 무작위 영문과 기호로 0.5초 동안 바뀌다가 왼쪽부터 원래 글자로 맞춰 줘.',
    rel: ['typewriter', 'text-shimmer', 'hover'],
    demo: {
      mouse: true,
      html: '<div class="scr" style="background:#111418;color:#e9edf2"><div class="sc2">NAME&nbsp;THE&nbsp;UI</div><div class="mn2 mt12"><span>WORK</span><span>ABOUT</span><span>CONTACT</span></div></div>',
      css: '$ .sc2{font:700 20px/1.2 ui-monospace,Menlo,monospace;letter-spacing:.04em}$ .mn2{display:flex;gap:14px;font:600 11px ui-monospace,Menlo,monospace;color:#8b95a1}$ .mn2 span.on{color:#fff}',
      init: S => {
        const CH = 'ABCDEFGHJKLMNPQRSTUVWXYZ#%&*+<>/=?';
        S._scr = async (el, text) => {
          const n = text.length;
          for (let f = 0; f <= n * 3; f++) {
            el.textContent = [...text].map((c, i) => (c === ' ' || i < f / 3) ? c : CH[Math.floor(Math.random() * CH.length)]).join('');
            await S.w(28);
          }
          el.textContent = text;
        };
      },
      play: async S => {
        await S.w(300);
        await S._scr(S.q('.sc2'), 'NAME THE UI');
        await S.w(400);
        for (const n of [1, 3]) {
          const s = '.mn2 span:nth-child(' + n + ')';
          await S.to(s); S.on(s); await S._scr(S.q(s), S.q(s).textContent); await S.w(300); S.off(s);
        }
        S.hide();
      },
    },
  });

  T(N, {
    id: 'marquee', ko: '마키 (흐르는 띠)', en: 'Marquee / Logo Ticker',
    ai: 'Infinite marquee (logo ticker)',
    desc: '로고나 문구가 옆으로 끊김 없이 계속 흘러가는 띠',
    aka: ['마키', '흐르는 텍스트', '로고 슬라이더', 'Logo Carousel', 'Infinite Scroll Ticker'],
    find: '옆으로 계속 흘러가는 로고 줄 끝없이 흐르는 문구 띠 고객사 로고 흐름',
    more: '같은 내용을 두 번 이어 붙여 옆으로 계속 흘려요. 끝과 처음이 이어져 끊김이 없어요. 고객사 로고 줄과 할인 문구 띠에 써요. 마우스를 올리면 멈추게 하는 경우가 많아요. 한 줄씩 위로 바뀌는 vertical news ticker와 달라요.',
    ask: '‘함께하는 회사’ 섹션의 로고들을 infinite marquee로 만들어 줘. 왼쪽으로 30초에 한 바퀴 흐르게 해 줘. 마우스를 올리면 멈추고, 양 끝은 흐리게 해 줘.',
    rel: ['rolling-text', 'carousel', 'scroll-fade'],
    parts: [
      ['.mq2', 'Track', '흐르는 띠', .15, 1],
      ['.mq2 .lg:nth-child(2)', 'Item', '항목', .5, 0],
      ['.mqw', 'Edge fade', '가장자리 흐림', .04, .5],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide"><div class="t2" style="text-align:center">함께하는 회사</div><div class="mqw mt8"><div class="mq2">' + ('<span class="lg">▲ Vertex</span><span class="lg">● Orbit</span><span class="lg">■ Quadra</span><span class="lg">✦ Nova</span><span class="lg">◆ Prism</span>').repeat(2) + '</div></div></div>',
      css: '$ .mqw{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent);mask-image:linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent)}' +
        '$ .mq2{display:flex;width:max-content;animation:mq2 12s linear infinite}$ .mqw.ps .mq2{animation-play-state:paused}@keyframes mq2{to{transform:translateX(-50%)}}' +
        '$ .lg{padding:8px 14px;font-size:13px;font-weight:800;color:#8b95a1;white-space:nowrap;transition:color .2s}$ .mqw.ps .lg{color:#4e5968}',
      play: async S => {
        await S.w(1500); await S.to('.mqw'); S.on('.mqw', 'ps'); await S.w(1300); S.off('.mqw', 'ps');
        await S.toXY(30, 10, 500); S.hide(); await S.w(800);
      },
      live: S => {
        const w = S.q('.mqw');
        w.addEventListener('pointerenter', () => w.classList.add('ps'));
        w.addEventListener('pointerleave', () => w.classList.remove('ps'));
      },
    },
  });

  T(N, {
    id: 'rolling-text', ko: '롤링 텍스트', en: 'Rolling Text / News Ticker',
    ai: 'Vertical news ticker',
    desc: '한 줄 공지나 순위가 위로 굴러가며 바뀌는 영역',
    aka: ['롤링', '롤링 공지', '실시간 검색어 롤링', '티커', '전광판'],
    find: '공지가 위로 넘어감 한줄 공지 바뀜 실시간 순위 위로 굴러감 흐르는 글자 전광판',
    more: '한 줄 공간에서 공지나 순위가 몇 초마다 위로 바뀌어요. 한국 웹에서는 ‘롤링’이라고 불러요. 글자가 옆으로 계속 흘러가는 형태는 marquee라고 해요.',
    ask: '헤더 아래 한 줄 공지 영역을 vertical news ticker로 만들어 줘. 공지 3개를 3초마다 위로 바꿔 줘.',
    rel: ['carousel', 'banner', 'marquee'],
    demo: {
      html: '<div class="scr"><div class="rl2"><b>공지</b><div class="vp"><div class="rt2"><span>12/10 새벽 서버 점검 안내</span><span>겨울 시즌 무료 배송 이벤트</span><span>개인정보 처리방침 변경 안내</span><span>12/10 새벽 서버 점검 안내</span></div></div></div><div class="rk mt8"><b>인기</b><div class="vp"><div class="rt3"><span><em>1</em>패딩</span><span><em>2</em>가습기</span><span><em>3</em>전기장판</span><span><em>1</em>패딩</span></div></div></div><div class="mq mt8"><div class="mqi">오늘만 전 상품 10% 추가 할인 · 무료 배송 · 신규 가입 쿠폰 지급 오늘만 전 상품 10% 추가 할인 · 무료 배송 · 신규 가입 쿠폰 지급 </div></div></div>',
      css: '$ .rl2,$ .rk{display:flex;align-items:center;gap:8px;background:var(--bg2);border-radius:9px;padding:0 10px;height:30px;font-size:11px}$ .rl2 b,$ .rk b{color:var(--b);font-size:10.5px;flex:none}' +
        '$ .vp{height:18px;overflow:hidden;flex:1}$ .rt2 span,$ .rt3 span{display:block;height:18px;line-height:18px;white-space:nowrap}$ .rt3 em{font-style:normal;font-weight:800;margin-right:6px;color:var(--red)}' +
        '$ .mq{overflow:hidden;background:var(--ink);color:#fff;border-radius:9px;height:26px;display:flex;align-items:center;font-size:10.5px;font-weight:600}$ .mqi{white-space:nowrap;animation:mq 9s linear infinite;padding-left:10px}@keyframes mq{to{transform:translateX(-50%)}}',
      play: async S => {
        for (let i = 1; i <= 3; i++) {
          await S.w(1000);
          await S.anim(400, t => { S.css('.rt2', { transform: 'translateY(' + (-18 * (i - 1 + t)) + 'px)' }); S.css('.rt3', { transform: 'translateY(' + (-18 * (i - 1 + t)) + 'px)' }); });
        }
        S.css('.rt2,.rt3', { transform: 'none' });
      },
      rest: 0,
    },
  });
})();
