/* 효과 */
(function () {
  const N = 'effect';

  T(N, {
    id: 'page-transition', ko: '화면 전환', en: 'Screen Transition (Push · Modal · Fade · Shared Element)',
    ai: 'Screen transition',
    desc: '화면이 바뀔 때 밀려오거나 커지며 이어지는 움직임',
    aka: ['페이지 트랜지션', '푸시 전환', '슬라이드 전환', '모달 전환', '페이드 전환', '네비게이션 애니메이션'],
    find: '화면 넘어갈 때 옆에서 들어옴 아래에서 올라옴 화면 바뀌는 애니메이션 사진 눌렀더니 그대로 커짐',
    more: '화면이 바뀔 때의 움직임이에요. 대표적인 것은 세 가지예요. push는 오른쪽에서 밀려 들어와요. modal transition은 아래에서 올라와요. fade는 서서히 바뀌어요.\n\nShared element transition은 두 화면에 같이 있는 요소를 끊김 없이 이어서 움직여요. 예: 누른 썸네일이 커지며 다음 화면의 큰 사진이 돼요. 웹에서는 View Transitions API로 만들어요.',
    ask: '목록에서 상세로 갈 때는 push screen transition을 써 줘. 글쓰기 화면은 아래에서 올라오는 modal transition으로 열어 줘. 앨범 사진을 누르면 shared element transition으로 썸네일이 상세 화면의 큰 사진으로 이어지게 해 줘.',
    rel: ['app-bar', 'bottom-sheet', 'lightbox'],
    parts: [
      ['.s1 .nw', 'Push transition', '푸시', .5, 0],
      ['.s2 .nw', 'Modal transition', '모달 전환', 1, .5],
      ['.s3 .nw', 'Fade transition', '페이드', 1, .5],
      ['.s4 .src', 'Shared element', '공유 요소', 1, .5],
    ],
    anat: {
      cols: [['푸시', 'Push transition', ['.s1']], ['모달 전환', 'Modal transition', ['.s2']], ['페이드', 'Fade transition', ['.s3']], ['공유 요소 전환', 'Shared element transition', ['.s4']]],
      side: { 0: 't' },
      html: '<div class="sp s1"><div class="vp"><div class="od">' + '<i class="ln2"></i><i class="ln2"></i><i class="ln2"></i>' + '</div><div class="nw nr"><i class="im c3"></i><i class="ln2"></i></div></div></div>' +
        '<div class="sp s2"><div class="vp"><div class="od"><i class="ln2"></i><i class="ln2"></i><i class="ln2"></i></div><div class="nw nb"><i class="ln2"></i><i class="ln2"></i></div></div></div>' +
        '<div class="sp s3"><div class="vp"><div class="od fo"><i class="ln2"></i><i class="ln2"></i><i class="ln2"></i></div><div class="nw nf"><i class="im c3"></i><i class="ln2"></i></div></div></div>' +
        '<div class="sp s4"><div class="vp"><div class="gd"><i class="c1"></i><i class="c3 src"></i><i class="c2"></i><i class="c4"></i></div><div class="to"></div></div></div>',
      css: '$ .sp{display:flex;flex-direction:column;align-items:center;gap:8px}$ .vp{width:110px;height:140px}$ .od{padding-top:14px}' +
        '$ .nw{position:absolute;background:#fff;padding-top:14px}$ .nr{left:46px;top:0;bottom:0;width:110px;border-left:1px solid #9aa4b0}$ .nb{left:0;right:0;top:56px;bottom:0;border-top:1px solid #9aa4b0;border-radius:10px 10px 0 0;padding-top:12px}' +
        '$ .fo{opacity:.4}$ .nf{inset:0;opacity:.6}$ .im{display:block;height:44px;margin:0 12px 9px;border-radius:6px}' +
        '$ .gd{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:52px 12px 0}$ .gd i{height:34px;border-radius:6px}$ .to{position:absolute;left:8px;right:8px;top:8px;height:36px;border:1px dashed #9aa4b0;border-radius:6px}',
      init: S => { S.css('.s1 .nw', { transform: 'translateX(64px)' }); S.css('.s2 .nw', { transform: 'translateY(86px)' }); S.css('.s3 .nw', { opacity: 0 }); S.css('.s3 .od', { opacity: 1 }); },
      // 네 가지 전환이 차례로 재생된다
      play: async S => {
        await S.w(300);
        await S.anim(600, t => S.css('.s1 .nw', { transform: 'translateX(' + (64 - 110 * t) + 'px)' }), 'out');
        await S.anim(600, t => S.css('.s2 .nw', { transform: 'translateY(' + (86 - 86 * t) + 'px)' }), 'out');
        await S.anim(600, t => { S.css('.s3 .nw', { opacity: t }); S.css('.s3 .od', { opacity: 1 - t }); });
        const a = S.q('.s4 .src').getBoundingClientRect(), b = S.q('.s4 .to').getBoundingClientRect();
        S.css('.s4 .src', { transformOrigin: '0 0', position: 'relative', zIndex: 1 });
        await S.anim(600, t => S.css('.s4 .src', { transform: 'translate(' + (b.left - a.left) * t + 'px,' + (b.top - a.top) * t + 'px) scale(' + (1 + (b.width / a.width - 1) * t) + ',' + (1 + (b.height / a.height - 1) * t) + ')' }));
        S.css('.s4 .gd i:not(.src)', { transition: 'opacity .3s', opacity: .25 });
        await S.w(1300);
      },
    },
    merged: [
      { id: 'shared-element', ko: '공유 요소 전환', part: 'Shared element', en: 'Shared element transition',
        aka: ['히어로 애니메이션', '매직 무브', '컨테이너 트랜스폼', '뷰 트랜지션', 'Hero Transition'],
        find: '사진 눌렀더니 그대로 커지면서 상세 화면 썸네일 확대 전환 이어지는 애니메이션' },
    ],
    demo: {
      html: '<div class="two"><div class="phone p1"><div class="v v0"><div class="t3">목록</div>' + H.rows([['항목 A', '', 'c1'], ['항목 B', '', 'c3']]) + '</div><div class="v v1"><div class="t3">‹ 상세</div><div class="th c1" style="width:100%;height:60px;margin-top:6px"></div></div><div class="v v2"><div class="t3">새 글 쓰기</div><div class="fld mt8" style="height:60px"></div></div><div class="lb5"></div></div>' +
        '<div class="phone p2"><div class="pg"><div class="t3">앨범</div><div class="gd"><i class="c1"></i><i class="c3 src"></i><i class="c2"></i><i class="c4"></i></div></div><div class="big2 c3"></div><div class="dt2"><b>강릉 바다</b><span>2026.11.30</span></div></div></div>',
      css: '$ .two{display:flex;gap:14px}' +
        '$ .v{position:absolute;inset:0;background:#fff;padding:16px 8px;transition:transform .45s cubic-bezier(.3,.8,.3,1),opacity .4s}$ .row{padding:5px 6px;margin-top:6px}$ .th{width:22px;height:22px}' +
        '$ .v1{transform:translateX(100%);box-shadow:-8px 0 16px rgba(0,0,0,.08)}$ .v1.on{transform:none}$ .v0.pushed{transform:translateX(-30%)}$ .v2{transform:translateY(100%);border-radius:14px 14px 0 0;top:10px;box-shadow:0 -6px 16px rgba(0,0,0,.12)}$ .v2.on{transform:none}' +
        '$ .lb5{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);background:var(--ink);color:#fff;font-size:9px;font-weight:800;padding:3px 8px;border-radius:9px;z-index:5;opacity:0;transition:opacity .2s;white-space:nowrap}$ .lb5.on{opacity:1}' +
        '$ .pg{padding:16px 8px}$ .gd{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:6px}$ .gd i{height:58px;border-radius:8px}' +
        '$ .big2{position:absolute;border-radius:8px;opacity:0;z-index:4;transition:all .45s cubic-bezier(.3,.8,.3,1)}$ .dt2{position:absolute;left:10px;top:120px;opacity:0;transition:opacity .3s .2s;z-index:5}$ .dt2 b{display:block;font-size:12px}$ .dt2 span{font-size:9px;color:var(--mut)}$ .dt2.on{opacity:1}' +
        '$ .ph5{position:absolute;inset:0;background:#fff;opacity:0;transition:opacity .35s;z-index:3}',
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
        const src = S.q('.src'), b = S.q('.big2'), ph2 = S.q('.p2');
        const bg = document.createElement('div'); bg.className = 'ph5'; ph2.appendChild(bg);
        await S.tap(src);
        const ph = ph2.getBoundingClientRect(), sr = src.getBoundingClientRect();
        const s = { left: sr.left - ph.left - 5 + 'px', top: sr.top - ph.top - 5 + 'px', width: src.offsetWidth + 'px', height: src.offsetHeight + 'px' };
        b.style.transition = 'none'; Object.assign(b.style, s, { opacity: 1 });
        void b.offsetWidth; b.style.transition = '';
        bg.style.opacity = 1;
        Object.assign(b.style, { left: '0px', top: '0px', width: '140px', height: '110px', borderRadius: '0px' });
        S.on('.dt2'); S.hide();
        await S.w(1400);
        S.off('.dt2'); bg.style.opacity = 0;
        Object.assign(b.style, s, { borderRadius: '8px' });
        await S.w(500);
      },
      rest: 300,
    },
  });

  T(N, {
    id: 'reveal', ko: '스크롤 등장 애니메이션', en: 'Scroll Reveal / Fade-in on Scroll',
    ai: 'Scroll reveal animation',
    desc: '스크롤해서 화면에 들어올 때 요소가 서서히 떠오르며 나타남',
    aka: ['페이드 인 업', '스크롤 애니메이션', '등장 효과', '인뷰 애니메이션', 'AOS'],
    find: '스크롤하면 아래에서 올라오며 나타남 서서히 나타남 스르륵 등장',
    more: '요소가 화면에 들어올 때 아래에서 살짝 올라오며 나타나요. 랜딩 페이지에서 흔해요. 여러 요소를 한꺼번에가 아니라 조금씩 시차를 두고 차례로 보여 주는 것은 staggered animation이에요. 간격은 보통 0.05~0.1초예요. 시선이 위에서 아래로 자연스럽게 흘러요.',
    ask: '소개 페이지의 각 섹션에 scroll reveal animation을 넣어 줘. 화면에 들어오면 20px 아래에서 올라오며 서서히 나타나게 해 줘. 섹션 안의 카드는 staggered animation으로 0.08초씩 시차를 두고 나타나게 해 줘.',
    rel: ['parallax', 'count-up', 'easing', 'skeleton'],
    parts: [
      ['.r2', 'Revealed section', '나타나는 섹션', 1, .5],
      ['.tls', 'Staggered items', '차례로 나타나는 항목', 1, .5],
    ],
    anat: {
      html: '<div class="sp vp"><div class="bk3"><b>쉬운 기록</b>' + [90,70].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div><div class="bk3 r2"><b>똑똑한 분석</b>' + [85,60].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div><div class="bk3"><b>함께 쓰기</b><div class="tls"><i></i><i></i><i></i></div></div></div>',
      css: '$ .vp{width:180px;height:220px;padding-top:10px}$ .bk3{padding:4px 0 8px}$ .bk3 b{display:block;padding:0 12px 6px}$ .r2{opacity:.45;transform:translateY(12px)}' +
        '$ .tls{display:flex;gap:6px;padding:0 12px}$ .tls i{width:40px;height:40px;border-radius:8px;background:#cfe0ff}$ .tls i:nth-child(2){opacity:.55;transform:translateY(8px)}$ .tls i:nth-child(3){opacity:.2;transform:translateY(16px)}',
      init: S => { S.css('.r2', { opacity: 0, transform: 'translateY(16px)' }); S.css('.tls i', { opacity: 0, transform: 'translateY(16px)' }); },
      // 섹션이 아래에서 떠오르고, 항목은 차례로 나타난다
      play: async S => {
        await S.w(400);
        await S.anim(600, t => S.css('.r2', { opacity: t, transform: 'translateY(' + 16 * (1 - t) + 'px)' }), 'out');
        await S.w(200);
        for (const k of [1, 2, 3]) S.anim(500, t => S.css('.tls i:nth-child(' + k + ')', { opacity: t, transform: 'translateY(' + 16 * (1 - t) + 'px)' }), 'out').catch(() => {}), await S.w(160);
        await S.w(1600);
      },
    },
    merged: [
      { id: 'stagger', ko: '스태거', part: 'Staggered items', en: 'Stagger Animation',
        aka: ['순차 애니메이션', '시차 등장', '스태거링', '캐스케이드'],
        find: '하나씩 차례로 나타남 순서대로 등장 줄줄이 나타남 시간차' },
    ],
    demo: {
      html: '<div class="phone"><div class="ct"><div class="bk3 on"><b>쉬운 기록</b>' + H.lines([90, 70]) + '</div><div class="bk3"><b>똑똑한 분석</b>' + H.lines([85, 60]) + '</div><div class="bk3"><b>안전한 보관</b>' + H.lines([80, 70]) + '</div><div class="bk3"><b>함께 쓰기</b><div class="tls"><i class="c1"></i><i class="c3"></i><i class="c4"></i></div></div></div></div>',
      css: '$ .ct{padding:16px 10px}$ .bk3{padding:10px;border-radius:10px;background:var(--bg2);margin-bottom:8px;opacity:0;transform:translateY(18px);transition:all .6s cubic-bezier(.3,.8,.3,1)}$ .bk3.on{opacity:1;transform:none}$ .bk3 b{font-size:11px}' +
        '$ .tls{display:flex;gap:6px;margin-top:6px}$ .tls i{flex:1;height:26px;border-radius:6px;opacity:0;transform:translateY(12px);transition:all .45s cubic-bezier(.3,.8,.3,1)}$ .bk3.on .tls i{opacity:1;transform:none}$ .tls i:nth-child(1){transition-delay:.25s}$ .tls i:nth-child(2){transition-delay:.35s}$ .tls i:nth-child(3){transition-delay:.45s}',
      init: S => {
        S.y = 0;
        S.max = () => Math.max(0, S.q('.ct').offsetHeight - S.q('.phone').clientHeight);
        S.go = y => {
          const ct = S.q('.ct'), ph = S.q('.phone');
          S.y = Math.max(0, Math.min(S.max(), y));
          ct.style.transform = 'translateY(' + -S.y + 'px)';
          S.qa('.bk3').forEach(b => { if (b.offsetTop - S.y < ph.clientHeight - 30) b.classList.add('on'); });
        };
      },
      play: async S => {
        await S.w(300); S.on('.bk3:nth-child(2)');
        await S.to('.phone', { y: .7 });
        await S.drag(0, -50, 1400, t => S.go(t * S.max()), 'lin');
        await S.w(1300); S.hide();
      },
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
    rel: ['hero', 'reveal', 'app-bar'],
    parts: [
      ['.sky', 'Background layer (slowest)', '배경 층 (가장 느림)', 1, .3],
      ['.mt2', 'Middle layer', '가운데 층', 1, .6],
      ['.fg', 'Foreground layer (fastest)', '앞 층 (가장 빠름)', 1, .5],
    ],
    anat: {
      html: '<div class="sp vp"><div class="sky"></div><div class="mt2"></div><div class="fg"><b>겨울 산행</b><span class="cap">지금 떠나 볼까요</span>' + [90,80,70].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div></div>',
      css: '$ .vp{width:180px;height:220px}$ .sky{position:absolute;left:0;right:0;top:0;height:120px;background:#dbe8fb}$ .mt2{position:absolute;left:0;right:0;top:60px;height:70px;background:#9fb3cf;clip-path:polygon(0 100%,0 60%,25% 15%,45% 50%,65% 5%,100% 55%,100% 100%)}' +
        '$ .fg{position:absolute;left:0;right:0;top:128px;bottom:0;background:#fff;border-top:1px solid #d1d6db;padding:10px 0 0;display:flex;flex-direction:column}$ .fg b,$ .fg .cap{padding:0 12px}$ .fg .ln2{margin-top:7px;margin-bottom:0}',
      // 페이지를 내리면 앞 층은 빨리, 뒤 층은 천천히 움직인다
      play: async S => {
        const mv = k => { S.css('.sky', { transform: 'translateY(' + -10 * k + 'px)' }); S.css('.mt2', { transform: 'translateY(' + -30 * k + 'px)' }); S.css('.fg', { transform: 'translateY(' + -90 * k + 'px)' }); };
        await S.w(400); await S.anim(1600, t => mv(t)); await S.w(700); await S.anim(1200, t => mv(1 - t));
      },
    },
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
      ['.sk:nth-child(1)', 'Stacked card', '쌓인 카드', 1, .3],
      ['.sk:nth-child(2)', 'Incoming card', '올라오는 카드', 1, .5],
    ],
    anat: {
      html: '<div class="sp vp">' + [['01', '일정 공유', '#cfe0ff'], ['02', '할 일 정리', '#c3f0dc']].map(c => '<div class="sk" style="background:' + c[2] + '"><em>' + c[0] + '</em><b>' + c[1] + '</b></div>').join('') + '</div>',
      css: '$ .vp{width:180px;height:220px;background:#f8f9fb}$ .sk{position:absolute;left:12px;right:12px;height:130px;border-radius:12px;padding:12px;display:flex;flex-direction:column;border:1px solid rgba(0,0,0,.08)}$ .sk em{font-style:normal;font-weight:800;color:rgba(0,0,0,.35)}' +
        '$ .sk:nth-child(1){top:10px;transform:scale(.92);transform-origin:top}$ .sk:nth-child(2){top:96px}',
      init: S => { S.css('.sk:nth-child(1)', { transform: 'scale(1)' }); S.css('.sk:nth-child(2)', { transform: 'translateY(130px)' }); },
      // 다음 카드가 올라와 앞 카드 위에 쌓이고, 앞 카드는 조금 작아진다
      play: async S => {
        await S.w(400);
        await S.anim(1600, t => { S.css('.sk:nth-child(2)', { transform: 'translateY(' + (130 - 200 * t) + 'px)' }); S.css('.sk:nth-child(1)', { transform: 'scale(' + (1 - .08 * Math.min(1, t * 1.4)) + ')' }); });
        await S.w(1200);
      },
    },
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
    },
  });

  const EZ = [['linear', t => t], ['ease-in', t => t * t * t], ['ease-out', t => 1 - Math.pow(1 - t, 3)], ['spring', t => 1 - Math.exp(-6 * t) * Math.cos(10 * t)]];
  const ezPath = f => 'M' + Array.from({ length: 41 }, (_, i) => (100 * i / 40).toFixed(1) + ' ' + (70 - 55 * f(i / 40)).toFixed(1)).join(' L');

  T(N, {
    id: 'easing', ko: '이징 곡선', en: 'Easing / Spring Animation',
    ai: 'Easing curve',
    desc: '움직임이 빨라지고 느려지고 튕기는 속도 곡선',
    aka: ['이징·스프링', '이징', '이징 커브', '가속 감속', 'ease-in', 'ease-out', '베지어 곡선', '바운스'],
    find: '움직임 부드럽게 천천히 멈춤 가속 감속 튕기며 멈춤 애니메이션 속도',
    more: '움직임의 속도 변화 곡선이에요. linear는 기계적이에요. 처음에 느린 ease-in은 화면 밖으로 나갈 때 맞아요. 끝에서 느려지는 ease-out은 자연스러워요. “더 부드럽게”보다 곡선 이름을 말하면 정확해요.\n\nSpring animation은 목표를 살짝 지나쳤다가 흔들리며 멈춰요. 시간과 곡선 대신 stiffness(단단함)와 damping(멈추는 힘)으로 정해요. 끌던 요소를 놓을 때 자연스러워요.',
    ask: 'bottom sheet가 올라오는 easing curve를 linear에서 ease-out으로 바꿔 줘. 시간은 0.3초로 해 줘. 카드를 끌다가 놓으면 spring animation으로 제자리에 돌아가게 해 줘. stiffness 300, damping 20 정도로 살짝만 튕기게 해 줘.',
    rel: ['reveal', 'pull-to-refresh', 'page-transition', 'drag-drop'],
    parts: [
      ['.s0 svg', 'Linear', '일정한 속도', .5, 0],
      ['.s1 svg', 'Ease-in', '점점 빠르게', .5, 0],
      ['.s2 svg', 'Ease-out', '점점 느리게', .5, 0],
      ['.s3 svg', 'Spring animation', '스프링', .5, 0],
    ],
    anat: {
      cols: [['일정한 속도', 'Linear', ['.s0']], ['점점 빠르게', 'Ease-in', ['.s1']], ['점점 느리게', 'Ease-out', ['.s2']], ['스프링', 'Spring', ['.s3']]],
      html: EZ.map(([n, f], k) => '<div class="sp s' + k + '"><svg viewBox="0 0 100 80"><path class="ax0" d="M0 70 H100 M0 70 V0"/><path class="gl" d="M0 15 H100"/><path d="' + ezPath(f) + '"/></svg></div>').join(''),
      css: '$ .sp{display:flex;flex-direction:column;align-items:center;gap:6px}$ svg{width:110px;height:88px;overflow:visible}$ path{fill:none;stroke:var(--ink);stroke-width:2}$ .ax0{stroke:#c4cad1;stroke-width:1}$ .gl{stroke:#c4cad1;stroke-width:1;stroke-dasharray:3 3}$ .cap{font-family:ui-monospace,monospace}$ .bd{fill:var(--b)}$ .bv{fill:#fff;stroke:var(--b);stroke-width:2}',
      init: S => S.qa('svg').forEach(s => { s.insertAdjacentHTML('beforeend', '<circle class="bd" r="3.5" cx="0" cy="70"/><circle class="bv" r="3.5" cx="0" cy="70"/>'); }),
      // 같은 시간 동안 곡선 위의 점(시간)과 세로축의 점(위치)이 움직인다
      play: async S => {
        await S.w(400);
        await S.anim(1500, t => EZ.forEach(([n, f], k) => { const y = 70 - 55 * f(t); S.attr('.s' + k + ' .bd', 'cx', 100 * t); S.attr('.s' + k + ' .bd', 'cy', y); S.attr('.s' + k + ' .bv', 'cy', y); }), 'lin');
        await S.w(1200);
      },
    },
    merged: [
      { id: 'spring', ko: '스프링 애니메이션', part: 'Spring animation', en: 'Spring animation',
        aka: ['스프링', '스프링 물리', '탄성 애니메이션', 'Spring Physics', 'Bouncy Animation'],
        find: '튕기듯 움직임 용수철 출렁 살짝 넘쳤다 돌아옴 끌었다 놓으면 튕겨 돌아감' },
    ],
    demo: {
      html: '<div class="scr">' + EZ.map(([n], k) => '<div class="ez"><span>' + n + '</span><div class="tk"><i class="e' + (k + 1) + '"></i></div></div>').join('') + '</div>',
      css: '$ .ez{display:flex;align-items:center;gap:8px;padding:5px 0}$ .ez span{width:54px;font-size:10px;font-weight:700;color:#4e5968;font-family:ui-monospace,monospace}$ .tk{flex:1;height:18px;border-radius:9px;background:var(--bg2);position:relative}' +
        '$ .tk i{position:absolute;left:2px;top:2px;width:14px;height:14px;border-radius:50%;background:var(--b)}$ .e2{background:#f76707 !important}$ .e3{background:#0ca678 !important}$ .e4{background:#ae3ec9 !important}',
      play: async S => {
        const W = S.q('.tk').offsetWidth - 18;
        const ds = S.qa('.tk i');
        await S.anim(1300, t => ds.forEach((d, i) => d.style.transform = 'translateX(' + W * EZ[i][1](t) + 'px)'), 'lin');
        await S.w(700);
        await S.anim(500, t => ds.forEach(d => d.style.transform = 'translateX(' + W * (1 - t) + 'px)'));
        await S.w(300);
      },
      rest: 200,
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
      ['.it:nth-child(1)', 'List item', '목록 항목', 1, .5],
      ['.it:nth-child(1) .ic', 'Leading icon', '앞 아이콘', 0, .5],
      ['.it:nth-child(1) .rp', 'Ripple', '물결', .35, .45],
    ],
    anat: {
      html: '<div class="sp sf">' + [[I.bell, '알림 설정'], [I.lock, '개인정보 보호'], [I.globe, '언어']].map((r, k) => '<div class="it">' + r[0] + '<span>' + r[1] + '</span>' + (k ? '' : '<i class="rp"></i>') + '</div>').join('') + '</div>',
      css: '$ .sp{width:220px;overflow:hidden}$ .it{position:relative;display:flex;align-items:center;gap:10px;height:44px;padding:0 14px;overflow:hidden}$ .it+.it{border-top:1px solid var(--ln)}$ .it .ic{width:17px;height:17px;color:#4e5968}' +
        '$ .rp{position:absolute;left:120px;top:-38px;width:120px;height:120px;border-radius:50%;background:rgba(49,130,246,.14);pointer-events:none}' +
        '$ .rp.go{left:0;top:0;width:24px;height:24px;margin:-12px 0 0 -12px;background:rgba(49,130,246,.22);animation:axRp .7s ease-out forwards}@keyframes axRp{to{transform:scale(13);opacity:0}}',
      // 누른 지점에서 물결이 퍼진다
      init: S => S.qa('.rp').forEach(e => e.remove()),
      play: async S => {
        const its = S.qa('.it');
        for (const [i, x] of [[0, .55], [1, .3], [2, .75]]) {
          await S.to(its[i], { x });
          const p = S.pt(its[i], x, .5), q = S.pt(its[i], 0, 0);
          const r = document.createElement('i'); r.className = 'rp go';
          r.style.left = (p.x - q.x) + 'px'; r.style.top = (p.y - q.y) + 'px';
          its[i].appendChild(r);
          await S.tap(null);
          await S.w(500);
        }
        S.hide();
      },
    },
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
    rel: ['modal', 'sticky-header'],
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
    rel: ['press-state', 'card', 'blur'],
    parts: [
      ['.gw:nth-child(1)', 'Card', '카드', 0, .5],
      ['.glow', 'Spotlight', '빛', .5, .5],
    ],
    anat: {
      html: '<div class="sp gs">' + [['빠른 검색', '입력하는 즉시 찾아요'], ['자동 백업', '매일 밤 저장해요'], ['팀 공유', '링크 하나로 함께 봐요']].map((c, k) => '<div class="gw' + (k === 1 ? ' lit"><i class="glow"></i>' : '">') + '<b>' + c[0] + '</b><span>' + c[1] + '</span></div>').join('') + '</div>',
      css: '$ .gs{width:230px;padding:10px;border-radius:12px;background:#0f1216;display:flex;flex-direction:column;gap:8px}$ .gw{position:relative;overflow:hidden;padding:10px 12px;border-radius:8px;border:1px solid #2a3039;color:#fff;display:flex;flex-direction:column;gap:2px}$ .gw span{font-size:11.5px;color:#8b95a1}' +
        '$ .gw b,$ .gw span{position:relative}$ .glow{position:absolute;left:96px;top:-34px;width:110px;height:110px;border-radius:50%;background:radial-gradient(rgba(120,170,255,.45),rgba(120,170,255,0) 70%)}$ .gw.lit{border-color:#4b6fae}$ .gw .glow{pointer-events:none}',
      // 마우스가 있는 카드의 그 자리가 밝아진다
      live: (root, api) => {
        const gs = root.querySelector('.gs'), glow = root.querySelector('.glow');
        let raf = 0;
        gs.addEventListener('pointermove', e => {
          const card = e.target.closest('.gw');
          if (!card) return;
          if (glow.parentElement !== card) {
            root.querySelectorAll('.gw.lit').forEach(c => c.classList.remove('lit'));
            card.classList.add('lit'); card.prepend(glow);
          }
          const r = card.getBoundingClientRect();
          glow.style.left = (e.clientX - r.left - 55) + 'px'; glow.style.top = (e.clientY - r.top - 55) + 'px';
          if (!raf) raf = requestAnimationFrame(() => { raf = 0; api.relayout(); });
        });
      },
    },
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
    },
  });

  T(N, {
    id: 'count-up', ko: '숫자 애니메이션', en: 'Count-up / Odometer / Flip Clock',
    ai: 'Count-up number animation',
    desc: '숫자가 올라가거나, 자리마다 굴러가거나, 카드가 넘어가며 바뀜',
    aka: ['카운트업 숫자', '카운터 애니메이션', '숫자 롤링', '슬롯 숫자', 'Number Ticker'],
    find: '숫자 올라감 0부터 숫자 증가 애니메이션 누적 숫자 실적 숫자 촤르륵',
    more: '숫자가 바뀌는 모습을 보여 주는 효과는 세 가지가 흔해요.\n\nCount-up은 숫자가 0부터 목표값까지 빠르게 올라가요. 통계나 성과를 강조할 때 써요. 숫자가 화면에 보일 때 시작해요.\n\nOdometer는 자릿수마다 0~9가 적힌 세로 띠가 있어요. 값이 바뀌면 바뀐 자리의 띠만 위로 굴러 새 숫자에 멈춰요. 자동차 주행거리계에서 이름이 왔어요.\n\nFlip clock은 숫자 카드가 위·아래 절반으로 나뉘어 있어요. 값이 바뀌면 위 절반이 아래로 넘어가요. 옛날 탁상시계와 공항 안내판(split-flap display)에서 왔어요. 카운트다운 타이머에 자주 써요.',
    ask: '서비스 소개 페이지의 ‘누적 가입자 1,250,000명’에 count-up number animation을 넣어 줘. 숫자가 화면에 보이면 0부터 올라가게 해 줘. 좋아요 수는 odometer 방식으로 바뀐 자릿수만 굴려 줘. 할인 마감 카운트다운은 flip clock으로 보여 줘.',
    rel: ['progress-bar', 'kpi-card', 'reveal'],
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
    id: 'typewriter', ko: '글자 애니메이션', en: 'Typewriter / Rotating Words / Text Scramble / Text Shimmer',
    ai: 'Typewriter text animation',
    desc: '글자가 한 자씩 찍히거나, 단어만 바뀌거나, 뒤섞이거나, 반짝이는 효과',
    aka: ['타자기 효과', '타이핑 효과', '타이핑 애니메이션', '한 글자씩 나오기', 'Typing Animation', 'Typed Text'],
    find: '글자 한글자씩 써짐 커서 깜빡 타이핑 되는 문구 지웠다 다시 씀',
    more: '랜딩 페이지 제목과 AI 화면에서 글자를 움직이는 효과는 네 가지가 흔해요.\n\nTypewriter는 글자가 한 자씩 나타나고 끝에서 커서(|)가 깜박여요. 다 쓰면 잠시 멈췄다가 지우고 다음 문장을 써요.\n\nRotating words는 문장은 그대로 두고 한 단어 자리만 몇 초마다 바뀌어요. 새 단어는 아래에서 올라오고 이전 단어는 위로 사라져요. 단어 길이에 맞춰 너비도 부드럽게 바뀌어요.\n\nText scramble은 글자 자리마다 무작위 문자가 빠르게 바뀌다가 왼쪽부터 하나씩 진짜 글자로 맞춰져요. 암호를 푸는 느낌을 줘요.\n\nText shimmer는 회색 글자 위로 밝은 띠가 계속 지나가요. ‘생각하는 중…’처럼 처리 중인 상태를 글자로 알려요. 회색 상자가 반짝이는 skeleton loader와 원리가 같아요.',
    ask: 'hero section 제목 뒤쪽 단어에 typewriter text animation을 넣어 줘. ‘디자이너를 위한’, ‘개발자를 위한’, ‘팀을 위한’을 차례로 쓰고 지워 줘. 끝에 깜박이는 커서를 넣어 줘. AI 답변을 기다리는 동안 ‘생각하는 중…’ 문구에 shimmering text를 넣어 줘.',
    rel: ['hero', 'skeleton', 'chat-bubble', 'marquee'],
    parts: [
      ['.sc2', 'Text scramble', '글자 뒤섞기', 0, .5],
      ['.rw', 'Rotating words', '단어 바꾸기', .5, 0],
      ['.st', 'Static text', '고정된 문장', 1, .5],
      ['.tw .tt', 'Typewriter text', '타자기 효과', 0, .5],
      ['.cr2', 'Blinking cursor', '깜박이는 커서', 1, .5],
      ['.sh2', 'Text shimmer', '글자 반짝임', .5, 1],
    ],
    anat: {
      cols: [['글자 뒤섞기', 'Text scramble', ['.sp:nth-child(1)']], ['단어 바꾸기', 'Rotating words', ['.sp:nth-child(2)']], ['타자기 효과', 'Typewriter effect', ['.sp:nth-child(3)']], ['글자 반짝임', 'Text shimmer', ['.sp:nth-child(4)']]],
      side: { 5: 'b' },
      html: '<div class="sp"><div class="sc2">TEAM F<i>#</i>O<i>%</i></div></div>' +
        '<div class="sp"><div class="hl"><span class="rw"><em class="up">회의</em><b>보고서</b><em class="dn">배포</em></span><span class="st">를 더 빠르게</span></div></div>' +
        '<div class="sp"><div class="tw"><span class="tt">새 기능을 소개합</span><i class="cr2"></i></div></div>' +
        '<div class="sp"><span class="sh2">생각하는 중…</span></div>',
      css: '$ .sc2{font-family:ui-monospace,Menlo,monospace;font-weight:800;font-size:18px;letter-spacing:.06em}$ .sc2 i{font-style:normal;color:var(--b)}' +
        '$ .hl{display:flex;align-items:center;font-size:17px;font-weight:800}$ .rw{position:relative;display:flex;flex-direction:column;align-items:center;padding:0 4px;border-radius:6px;background:var(--b2);color:var(--b)}$ .rw em{font-style:normal;font-size:11px;opacity:.4;line-height:1.2}$ .rw b{line-height:1.3}' +
        '$ .tw{display:flex;align-items:center;font-size:16px;font-weight:600}$ .cr2{width:2px;height:20px;background:var(--b);margin-left:2px}' +
        '$ .sh2{font-size:15px;font-weight:600;background:linear-gradient(90deg,#8b95a1 30%,#e5e8eb 50%,#8b95a1 70%);-webkit-background-clip:text;background-clip:text;color:transparent}',
      init: S => { S.txt('.tt', ''); S.css('.cr2', { animation: 'blink 1s step-end infinite' }); S.css('.sh2', { backgroundSize: '200% 100%' }); },
      // 네 가지 글자 효과가 함께 재생된다
      play: async S => {
        const goal = 'TEAM FLOW', mix = '#%&@*?', W = ['회의', '보고서', '배포', '정리'];
        await Promise.all([
          S.anim(1600, t => { const n = Math.floor(t * goal.length); S.q('.sc2').innerHTML = goal.slice(0, n) + [...goal.slice(n)].map(c => c === ' ' ? ' ' : '<i>' + mix[Math.floor(Math.random() * mix.length)] + '</i>').join(''); }, 'lin'),
          (async () => { for (let k = 1; k < 4; k++) { await S.w(700); await S.anim(300, t => S.css('.rw', { opacity: 1 - t })); S.txt('.rw .up', W[k - 1]); S.txt('.rw b', W[k]); S.txt('.rw .dn', W[(k + 1) % 4]); await S.anim(300, t => S.css('.rw', { opacity: t })); } })(),
          S.type('.tt', '새 기능을 소개합니다', 140),
          S.anim(2400, t => S.css('.sh2', { backgroundPosition: (100 - 200 * t) + '% 0' }), 'lin'),
        ]);
        await S.w(1200);
      },
    },
    merged: [
      { id: 'rotating-words', ko: '단어 바꾸기 효과', part: 'Rotating words', en: 'Rotating Words / Word Rotator',
        aka: ['단어 회전', '텍스트 로테이터', '바뀌는 문구', 'Word Rotator', 'Text Loop'],
        find: '제목 속 단어 하나만 계속 바뀜 위로 올라가며 다른 단어 문장 일부 회전' },
      { id: 'text-scramble', ko: '글자 뒤섞기 효과', part: 'Text scramble', en: 'Text Scramble / Decode Effect',
        aka: ['디코드 효과', '해킹 효과', '스크램블 텍스트', 'Decode Text', 'Glitch Text'],
        find: '글자가 마구 바뀌다가 맞춰짐 해커 영화 암호 풀리는 글자 랜덤 문자 변함' },
      { id: 'text-shimmer', ko: '글자 반짝임', part: 'Text shimmer', en: 'Text Shimmer',
        aka: ['시머 텍스트', '반짝이는 글자', '생각 중 표시', 'Shimmer Text', 'Loading Text'],
        find: '글자 위로 빛 지나감 반짝이는 글자 생각 중 AI 답변 기다리는 중 회색 글자 빛' },
    ],
    demo: {
      html: '<div class="scr wide"><div class="sc2">TEAM FLOW</div>' +
        '<div class="hl mt8"><span class="rw"><span class="wd on">회의</span><span class="wd">보고서</span><span class="wd">배포</span></span><span class="st">를 더 빠르게</span></div>' +
        '<div class="tw"><span class="tt"></span><i class="cr2"></i></div>' +
        '<div class="ai mt12"><span class="sh2">생각하는 중…</span></div></div>',
      css: '$ .sc2{font:700 12px/1.2 ui-monospace,Menlo,monospace;letter-spacing:.08em;color:var(--mut)}' +
        '$ .hl{font-size:20px;font-weight:800;display:flex;align-items:baseline}$ .rw{position:relative;display:inline-block;height:28px;overflow:hidden;color:var(--b);transition:width .35s;vertical-align:bottom}' +
        '$ .wd{position:absolute;left:0;top:0;white-space:nowrap;transform:translateY(100%);opacity:0;transition:transform .4s cubic-bezier(.3,.8,.3,1),opacity .3s}$ .wd.on{transform:none;opacity:1}$ .wd.out{transform:translateY(-100%);opacity:0}' +
        '$ .tw{font-size:14px;font-weight:700;color:#4e5968;min-height:22px;display:flex;align-items:center}$ .cr2{width:2px;height:16px;background:var(--b);margin-left:2px;animation:blink 1s steps(1) infinite}' +
        '$ .ai{padding:8px 10px;border-radius:10px;box-shadow:inset 0 0 0 1px var(--ln)}' +
        '$ .sh2{font-size:12px;font-weight:700;color:transparent;background:linear-gradient(90deg,#8b95a1 0%,#8b95a1 40%,#e5e8eb 50%,#8b95a1 60%,#8b95a1 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;animation:shm 1.6s linear infinite}' +
        '@keyframes shm{from{background-position:100% 0}to{background-position:-150% 0}}',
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
        S.ri = 0;
        S._rot = () => {
          const ws = S.qa('.wd'), cur = ws[S.ri % 3], nx = ws[++S.ri % 3];
          nx.classList.remove('out'); void nx.offsetWidth;
          cur.classList.remove('on'); cur.classList.add('out'); nx.classList.add('on');
          S.q('.rw').style.width = nx.offsetWidth + 'px';
          setTimeout(() => cur.classList.remove('out'), 420);
        };
        S.q('.rw').style.width = S.q('.wd.on').offsetWidth + 'px';
        S.q('.tt').textContent = '디자이너를 위한';
        S._type = async w => {
          const tt = S.q('.tt');
          while (tt.textContent.length) { tt.textContent = tt.textContent.slice(0, -1); await S.w(45); }
          await S.w(200);
          for (const ch of w) { tt.textContent += ch; await S.w(110); }
        };
      },
      play: async S => {
        await S.w(200);
        await S._scr(S.q('.sc2'), 'TEAM FLOW');
        await S.w(300);
        await S._type('개발자를 위한');
        S._rot(); await S.w(1300);
        await S._type('팀을 위한');
        S._rot(); await S.w(1300);
        S._rot(); await S._type('디자이너를 위한');
        await S.w(600);
      },
      rest: 0,
    },
  });

  T(N, {
    id: 'marquee', ko: '마키 (흐르는 띠)', en: 'Marquee / Logo Ticker',
    ai: 'Infinite marquee (logo ticker)',
    desc: '로고나 문구가 옆으로 끊김 없이 계속 흘러가는 띠',
    aka: ['마키', '흐르는 텍스트', '로고 슬라이더', 'Logo Carousel', 'Infinite Scroll Ticker'],
    find: '옆으로 계속 흘러가는 로고 줄 끝없이 흐르는 문구 띠 고객사 로고 흐름',
    more: '같은 내용을 두 번 이어 붙여 옆으로 계속 흘려요. 끝과 처음이 이어져 끊김이 없어요. 고객사 로고 줄과 할인 문구 띠에 써요. 마우스를 올리면 멈추게 하는 경우가 많아요.\n\n한 줄 공간에서 공지나 순위가 몇 초마다 위로 바뀌는 것은 vertical news ticker예요. 한국 웹에서는 ‘롤링’이라고 불러요.',
    ask: '‘함께하는 회사’ 섹션의 로고들을 infinite marquee로 만들어 줘. 왼쪽으로 30초에 한 바퀴 흐르게 해 줘. 마우스를 올리면 멈추고, 양 끝은 흐리게 해 줘. 헤더 아래 한 줄 공지 영역은 vertical news ticker로 만들어 공지 3개를 3초마다 위로 바꿔 줘.',
    rel: ['carousel', 'scroll-fade', 'banner'],
    parts: [
      ['.mq2', 'Track', '흐르는 띠', .5, 1],
      ['.mq2 .lg:nth-child(2)', 'Item', '항목', .5, 0],
      ['.mqw .fe', 'Edge fade', '가장자리 흐림', 0, .5],
      ['.rl2', 'Vertical news ticker', '롤링 공지', 1, .5],
    ],
    anat: {
      cols: [['롤링 텍스트', 'News ticker', ['.sp:nth-child(1)']], ['마키', 'Marquee', ['.mqw']]],
      side: { 0: 'b', 1: 't' },
      html: '<div class="sp"><div class="rl2"><b>공지</b><div class="vw"><span class="o">겨울 시즌 무료 배송 이벤트</span><span class="n">12/10 새벽 서버 점검 안내</span></div></div></div>' +
        '<div class="sp mqw"><div class="mq2">' + ['▲ Vertex', '● Orbit', '■ Quadra', '✦ Nova', '◆ Prism'].map(x => '<span class="lg">' + x + '</span>').join('') + '</div><i class="fe l"></i><i class="fe r"></i></div>',
      css: '$ .rl2{display:flex;align-items:center;gap:10px;width:240px;height:38px;padding:0 12px;border:1px solid #d1d6db;border-radius:8px;background:#fff;font-size:12px}$ .rl2 b{color:var(--b)}$ .vw{position:relative;flex:1;height:100%;overflow:hidden}' +
        '$ .vw span{position:absolute;left:0;white-space:nowrap}$ .o{top:-2px;opacity:.35}$ .n{top:15px}' +
        '$ .mqw{width:240px;overflow:hidden;padding:6px 0}$ .mq2{display:flex;gap:18px;width:max-content;transform:translateX(-20px)}$ .lg{font-weight:800;color:#4e5968;white-space:nowrap}' +
        '$ .fe{position:absolute;top:0;bottom:0;width:40px}$ .fe.l{left:0;background:linear-gradient(90deg,#f4f6f9,rgba(244,246,249,0))}$ .fe.r{right:0;background:linear-gradient(270deg,#f4f6f9,rgba(244,246,249,0))}',
      init: S => { S.css('.o', { top: '10px', opacity: 1 }); S.css('.n', { top: '38px', opacity: 0 }); },
      // 띠가 옆으로 흐르고, 공지가 위로 넘어간다
      play: async S => {
        const N = ['겨울 시즌 무료 배송 이벤트', '12/10 새벽 서버 점검 안내', '새 결제 수단을 추가했어요'];
        await Promise.all([
          S.anim(4200, t => S.css('.mq2', { transform: 'translateX(' + (-20 - 160 * t) + 'px)' }), 'lin'),
          (async () => { for (let k = 0; k < 2; k++) {
            await S.w(1200); S.txt('.o', N[k]); S.txt('.n', N[k + 1]);
            await S.anim(500, t => { S.css('.o', { top: 10 - 28 * t + 'px', opacity: 1 - t }); S.css('.n', { top: 38 - 28 * t + 'px', opacity: t }); });
            S.css('.o', { top: '10px', opacity: 1 }); S.css('.n', { top: '38px', opacity: 0 }); S.txt('.o', N[k + 1]);
          } })(),
        ]);
        await S.w(600);
      },
    },
    merged: [
      { id: 'rolling-text', ko: '롤링 텍스트', part: 'Vertical news ticker', en: 'Rolling Text / News Ticker',
        aka: ['롤링', '롤링 공지', '실시간 검색어 롤링', '티커', '전광판'],
        find: '공지가 위로 넘어감 한줄 공지 바뀜 실시간 순위 위로 굴러감 흐르는 글자 전광판' },
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide"><div class="rl2"><b>공지</b><div class="vp"><div class="rt2"><span>12/10 새벽 서버 점검 안내</span><span>겨울 시즌 무료 배송 이벤트</span><span>개인정보 처리방침 변경 안내</span><span>12/10 새벽 서버 점검 안내</span></div></div></div><div class="t2 mt12" style="text-align:center">함께하는 회사</div><div class="mqw mt8"><div class="mq2">' + ('<span class="lg">▲ Vertex</span><span class="lg">● Orbit</span><span class="lg">■ Quadra</span><span class="lg">✦ Nova</span><span class="lg">◆ Prism</span>').repeat(2) + '</div></div></div>',
      css: '$ .mqw{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent);mask-image:linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent)}' +
        '$ .mq2{display:flex;width:max-content;animation:mq2 12s linear infinite}$ .mqw.ps .mq2{animation-play-state:paused}@keyframes mq2{to{transform:translateX(-50%)}}' +
        '$ .lg{padding:8px 14px;font-size:13px;font-weight:800;color:#8b95a1;white-space:nowrap;transition:color .2s}$ .mqw.ps .lg{color:#4e5968}' +
        '$ .rl2{display:flex;align-items:center;gap:8px;background:var(--bg2);border-radius:9px;padding:0 10px;height:30px;font-size:11px}$ .rl2 b{color:var(--b);font-size:10.5px;flex:none}' +
        '$ .vp{height:18px;overflow:hidden;flex:1}$ .rt2 span{display:block;height:18px;line-height:18px;white-space:nowrap}',
      init: S => {
        S.ti = 0;
        S.tick = async () => { const i = ++S.ti; await S.anim(400, t => S.css('.rt2', { transform: 'translateY(' + (-18 * (i - 1 + t)) + 'px)' })); if (i === 3) { S.ti = 0; S.css('.rt2', { transform: 'none' }); } };
      },
      play: async S => {
        await S.w(900); await S.tick();
        await S.w(600); await S.to('.mqw'); S.on('.mqw', 'ps'); await S.w(1300); S.off('.mqw', 'ps');
        await S.toXY(30, 10, 500); S.hide(); await S.tick();
        await S.w(1000); await S.tick(); await S.w(300);
      },
    },
  });

})();
