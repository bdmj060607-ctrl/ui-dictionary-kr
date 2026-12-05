/* 바 */
(function () {
  const N = 'bars';

  T(N, {
    id: 'sticky-header', ko: '스크롤 헤더', en: 'Sticky Header / Hide-on-scroll Header / Collapsing Header',
    ai: 'Scroll-aware header',
    desc: '스크롤할 때 헤더가 위에 붙거나, 숨거나, 작아지는 방식',
    aka: ['스티키 헤더', '고정 헤더', '플로팅 헤더', 'Fixed Header', '스크롤 헤더'],
    find: '스크롤해도 위에 고정 따라오는 상단 바 붙어있는 헤더 스크롤하면 헤더 사라짐 제목 작아짐',
    more: 'Sticky header는 스크롤해도 화면 맨 위에 남아요. 스크롤이 시작되면 아래에 선이나 배경을 더하는 경우가 많아요.\n\nHide-on-scroll header는 아래로 스크롤하면 숨어요. 위로 조금만 올려도 다시 보여요. 읽는 동안 화면을 넓게 쓸 수 있어요.\n\nCollapsing header는 처음에 제목을 크게 보여 줘요. 스크롤하면 큰 제목이 작아져 바 가운데로 들어가요. iOS에서는 large title, Android에서는 collapsing toolbar라고 해요.',
    ask: '헤더를 sticky header로 만들어 줘. 스크롤이 시작되면 헤더 아래에 1px 선을 넣어 줘. 모바일에서는 hide-on-scroll header로 바꿔서 아래로 스크롤하면 숨겨 줘. 목록 화면 제목은 collapsing header로 만들어 줘.',
    rel: ['app-bar', 'gnb', 'sticky-cta', 'parallax'],
    parts: [
      ['.s1 .hd', 'Sticky header', '붙어 있는 헤더', 1, .5],
      ['.s1 .ct', 'Scrolling content', '스크롤되는 내용', 0, .5],
      ['.s2 .hd', 'Hide-on-scroll header', '스크롤 시 숨는 헤더', 1, .5],
      ['.s3 .lt', 'Collapsing header', '접히는 헤더 (큰 제목)', 0, .5],
    ],
    anat: {
      cols: [['스티키 헤더', 'Sticky header', ['.s1']], ['숨는 헤더', 'Hide-on-scroll header', ['.s2']], ['접히는 헤더', 'Collapsing header', ['.s3']]],
      html: '<div class="sp s1 vp"><div class="hd"><b>피드</b>' + I.bell + '</div><div class="ct">' + [80,60,90,70,85,55,75].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div></div>' +
        '<div class="sp s2"><div class="hd gh"><b>피드</b>' + I.bell + '</div><div class="vp"><div class="ct">' + [80,60,90,70,85,55,75,65].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div></div></div>' +
        '<div class="sp s3 vp"><div class="hd nb"><span></span>' + I.search + '</div><div class="lt">장바구니</div><div class="ct">' + [80,60,90,70].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div></div>',
      css: '$ .hd{display:flex;align-items:center;justify-content:space-between;height:40px;padding:0 12px;background:#fff;border-bottom:1px solid #d1d6db}$ .hd .ic{width:17px;height:17px}$ .ct{padding-top:12px}' +
        '$ .s1 .ct{opacity:.9}$ .gh{width:150px;border:1px dashed #9aa4b0;border-radius:10px 10px 0 0;color:#9aa4b0;margin-bottom:-1px;position:relative}' +
        '$ .s3 .nb{border-bottom:0}$ .lt{font-size:22px;font-weight:800;letter-spacing:-.02em;padding:0 12px}$ .s3 .ct{padding-top:8px}$ .hd,$ .lt{position:relative;z-index:2}$ .lt{background:#fff}$ .gh{transition:transform .25s}$ .gh.sol{border:0;border-bottom:1px solid #d1d6db;border-radius:0;color:var(--ink)}$ .s2 .vp{width:150px;height:170px}$ .nb span{font-weight:700;opacity:0;transition:opacity .2s}$ .nb.on span{opacity:1}',
      // 스크롤하면 왼쪽 헤더는 붙어 있다. 가운데 헤더는 내릴 때 숨고 올릴 때 나온다. 오른쪽 큰 제목은 접혀서 헤더로 들어간다
      init: S => { S.on('.gh', 'sol'); S.txt('.nb span', '장바구니'); },
      play: async S => {
        const ct = S.qa('.ct'), lt = S.q('.lt');
        const scroll = (d, f) => S.anim(900, t => { ct.forEach(c => { c.style.transform = 'translateY(' + (-d * (f ? 1 - t : t)) + 'px)'; }); });
        await S.to('.s2 .vp', { y: .7 }); S.down();
        S.off('.gh', 'sol');
        await S.anim(900, t => {
          ct.forEach(c => { c.style.transform = 'translateY(' + (-60 * t) + 'px)'; });
          lt.style.fontSize = 22 - 9 * t + 'px'; lt.style.height = 30 - 30 * t + 'px'; lt.style.opacity = 1 - t;
          S.css('.gh', { transform: 'translateY(' + (-8 * t) + 'px)' });
        });
        S.on('.nb'); S.down(false); await S.w(900);
        S.down(); S.on('.gh', 'sol'); S.css('.gh', { transform: '' });
        await S.anim(700, t => { ct[1].style.transform = 'translateY(' + (-60 + 30 * t) + 'px)'; });
        S.down(false); S.hide(); await S.w(900);
      },
    },
    merged: [
      { id: 'hide-header', ko: '스크롤 시 숨는 헤더', part: 'Hide-on-scroll header',
        aka: ['자동 숨김 헤더', '스마트 헤더', 'Headroom', 'Auto-hide Header', 'Quick Return'],
        find: '내리면 헤더 사라짐 올리면 다시 나타남 스크롤 방향 따라 숨는 상단 바' },
      { id: 'large-title', ko: '접히는 헤더', part: 'Collapsing header', en: 'Collapsing header',
        aka: ['라지 타이틀', '컬랩싱 툴바', '축소 헤더', 'Shrinking Header', 'Large Title'],
        find: '스크롤하면 제목이 작아짐 큰 제목 줄어드는 헤더 아이폰 설정 제목' },
    ],
    demo: {
      html: '<div class="two"><div class="phone p1"><div class="hd"><b>피드</b>' + I.bell + '</div><div class="ct">' + H.rows([['오늘의 소식', '방금', 'c1'], ['새 댓글 3개', '5분 전', 'c2'], ['주간 리포트', '1시간 전', 'c3'], ['사진 12장 추가', '어제', 'c4'], ['친구 요청', '어제', 'c5'], ['이벤트 안내', '2일 전', 'c6'], ['업데이트', '3일 전', 'c1']]) + '</div></div>' +
        '<div class="phone p2"><div class="stat"><span>9:41</span><span>●●●</span></div><div class="v1"><div class="nb"><span></span><b class="sm2">장바구니</b><span>' + I.search + '</span></div><div class="ct"><div class="lt">장바구니</div>' + H.rows([['데님 재킷', '59,000원', 'c3'], ['니트 머플러', '29,000원', 'c1'], ['가죽 장갑', '39,000원', 'c6'], ['울 양말', '9,000원', 'c2'], ['캔버스 백', '25,000원', 'c4']]) + '</div></div></div></div>',
      css: '$ .two{display:flex;gap:14px}' +
        '$ .hd{position:absolute;top:0;left:0;right:0;height:38px;padding:14px 12px 0;display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,.92);z-index:2;border-bottom:1px solid transparent;transition:border-color .25s,transform .3s}' +
        '$ .hd.on{border-bottom-color:var(--ln)}$ .hd.hid{transform:translateY(-40px)}$ .hd .ic{width:14px;height:14px}' +
        '$ .p1 .ct{padding:44px 8px 8px}$ .row{padding:5px 6px}$ .th{width:22px;height:22px}' +
        '$ .v1{position:absolute;top:14px;left:0;right:0;bottom:0;background:#fff;overflow:hidden}' +
        '$ .nb{position:absolute;top:0;left:0;right:0;z-index:2;display:flex;align-items:center;justify-content:space-between;height:30px;padding:0 6px;font-size:11px;background:#fff;border-bottom:1px solid transparent;transition:border-color .2s}$ .nb.on{border-bottom-color:var(--ln)}' +
        '$ .nb span{width:24px;height:24px;display:grid;place-items:center}$ .nb .ic{width:14px;height:14px}$ .sm2{opacity:0;transition:opacity .2s}$ .nb.on .sm2{opacity:1}' +
        '$ .p2 .ct{padding:30px 8px 8px}$ .lt{font-size:20px;font-weight:800;padding:0 4px 6px;transform-origin:left center}',
      init: S => {
        S.col = t => {
          const ct = S.q('.p2 .ct'), lt = S.q('.lt');
          ct.style.transform = 'translateY(' + (-40 * t) + 'px)';
          lt.style.opacity = String(Math.max(0, 1 - t * 1.4)); lt.style.transform = 'scale(' + (1 - .3 * t) + ')';
          S.q('.nb').classList.toggle('on', t > .5);
        };
      },
      play: async S => {
        await S.to('.p1', { y: .75 });
        S.on('.hd');
        const ct = S.q('.p1 .ct');
        await S.drag(0, -60, 900, t => ct.style.transform = 'translateY(' + (-150 * t) + 'px)', 'out');
        await S.w(700);
        await S.to('.p1', { y: .8 });
        S.on('.hd', 'hid');
        await S.drag(0, -20, 500, t => ct.style.transform = 'translateY(' + (-150 - 30 * t) + 'px)', 'out');
        await S.w(700);
        S.off('.hd', 'hid');
        await S.drag(0, 60, 900, t => ct.style.transform = 'translateY(' + (-180 + 180 * t) + 'px)', 'out');
        S.off('.hd');
        await S.to('.p2', { y: .8 });
        await S.drag(0, -40, 800, t => S.col(t), 'out');
        await S.w(900);
        await S.to('.p2', { y: .4 });
        await S.drag(0, 40, 800, t => S.col(1 - t), 'out');
        S.hide();
      },
    },
  });

  T(N, {
    id: 'floating-toolbar', ko: '플로팅 툴바', en: 'Floating Toolbar',
    ai: 'Floating toolbar',
    desc: '편집 화면 위에 떠 있는 도구 버튼 묶음',
    aka: ['도구 막대', '툴 팔레트', '하단 툴바', 'Tool Palette', 'Dock'],
    find: '그림판 도구 모음 떠있는 아이콘 묶음 펜 선택 도구 아래쪽 떠 있는 바',
    more: '편집 화면 위에 도구 버튼을 한 줄로 띄워 둬요. 고른 도구는 진하게 표시해요. 디자인 툴과 화이트보드에서 흔해요. 페이지 이동 메뉴인 floating navbar와 달리 지금 화면에서 쓰는 도구를 담아요. 글자를 드래그해 고르면 그 바로 위에 작은 서식 툴바가 뜨기도 해요. 이것을 text selection toolbar(bubble menu)라고 해요. 굵게, 기울임, 링크 같은 버튼이 있고 선택을 풀면 사라져요.',
    ask: '캔버스 아래 가운데에 floating toolbar를 넣어 줘. 도구는 선택, 펜, 도형, 글자야. 고른 도구는 검은 배경으로 표시해 줘.',
    rel: ['gnb', 'icon-button', 'tabs'],
    parts: [
      ['.tb2', 'Toolbar', '툴바', .5, 1],
      ['.tl:nth-child(2)', 'Tool button', '도구 버튼', .5, 0],
      ['.tl.on', 'Active tool', '고른 도구', 0, .5],
      ['.sp2', 'Separator', '구분선', .5, 0],
      ['.bm', 'Text selection toolbar', '선택 툴바', 1, .5],
      ['.sel2', 'Text selection', '선택한 글자', .5, 1],
    ],
    anat: {
      html: '<div class="sp"><div class="tb2 sf"><span class="tl on">' + I.arrowUp + '</span><span class="tl">' + I.edit + '</span><span class="tl">' + I.grid + '</span><span class="tl">T</span><i class="sp2"></i><span class="tl">' + I.trash + '</span></div></div>' +
        '<div class="sp s2"><div class="bm"><span><b>B</b></span><span><i>I</i></span><span>' + I.link + '</span></div><div class="tx3"><span class="sel2">가입 절차</span> 줄이기</div></div>',
      css: '$ .tb2{display:flex;align-items:center;gap:2px;padding:4px;border-radius:12px}$ .tl{width:34px;height:34px;display:grid;place-items:center;border-radius:8px;font-weight:700;font-size:15px}$ .tl .ic{width:18px;height:18px}$ .tl.on{background:var(--b2);color:var(--b)}' +
        '$ .sp2{width:1px;height:22px;background:#d1d6db;margin:0 3px}' +
        '$ .s2{display:flex;flex-direction:column;align-items:flex-start}$ .bm{display:flex;gap:2px;padding:3px;border-radius:8px;background:#1d2129;color:#fff;margin-bottom:6px}$ .bm span{width:28px;height:26px;display:grid;place-items:center}$ .bm .ic{width:14px;height:14px}' +
        '$ .tx3{font-size:16px;font-weight:600}$ .sel2{background:#cfe0ff}',
    },
    merged: [
      { id: 'bubble-menu', ko: '선택 툴바', part: 'Text selection toolbar', en: 'Bubble menu',
        aka: ['버블 메뉴', '플로팅 서식 툴바', '인라인 툴바', 'Selection Toolbar', 'Floating Format Bar'],
        find: '글자 선택하면 위에 뜨는 굵게 기울임 링크 버튼 드래그하면 나타나는 툴바 노션' },
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide cv" style="height:170px;padding:0"><svg class="ink" viewBox="0 0 300 170"><path class="pth" d="M60 90 C 90 40, 130 40, 150 80 S 210 120, 240 60" fill="none" stroke="#191f28" stroke-width="3" stroke-linecap="round"/></svg><div class="sh"></div><div class="tx3"><span class="sel2">가입 절차</span> 줄이기</div>' +
        '<div class="bm"><span><b>B</b></span><span><i>I</i></span><span>' + I.link + '</span></div>' +
        '<div class="tb2"><span class="tl on">' + I.arrowUp + '</span><span class="tl">' + I.edit + '</span><span class="tl">' + I.grid + '</span><span class="tl">T</span><i class="sp2"></i><span class="tl">' + I.trash + '</span></div></div>',
      css: '$ .cv{background:#fafbfc;background-image:radial-gradient(#dfe3e8 1px,transparent 1px);background-size:14px 14px}$ .ink{position:absolute;inset:0;width:100%;height:100%}' +
        '$ .pth{stroke-dasharray:320;stroke-dashoffset:320}$ .sh{position:absolute;left:30px;top:24px;width:54px;height:38px;border-radius:8px;background:#e8f1fe;border:1.5px solid var(--b)}' +
        '$ .tb2{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);display:flex;align-items:center;gap:2px;padding:4px;border-radius:12px;background:#fff;box-shadow:0 2px 12px rgba(20,30,60,.16)}' +
        '$ .tl{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;color:#4e5968;font-weight:700;font-size:13px;transition:all .2s}$ .tl:first-child .ic{transform:rotate(-30deg)}$ .tl .ic{width:14px;height:14px}$ .tl.on{background:var(--ink);color:#fff}' +
        '$ .sp2{width:1px;height:18px;background:var(--ln);margin:0 3px}' +
        '$ .tx3{position:absolute;right:22px;top:40px;font-size:11.5px;font-weight:600;color:#333d4b}$ .sel2.on{background:#cfe1fd}$ .sel2.bd{font-weight:900}' +
        '$ .bm{position:absolute;right:40px;top:12px;display:flex;gap:1px;padding:3px;border-radius:8px;background:var(--ink);opacity:0;transform:translateY(4px);transition:opacity .15s,transform .15s;pointer-events:none}$ .bm.on{opacity:1;transform:none;pointer-events:auto}' +
        '$ .bm span{width:22px;height:20px;display:grid;place-items:center;border-radius:5px;color:#fff;font-size:11px}$ .bm span .ic{width:12px;height:12px}$ .bm span.hov{background:rgba(255,255,255,.18)}',
      init: S => S.css('.pth', { strokeDashoffset: 320 }),
      play: async S => {
        await S.tap('.tl:nth-child(2)'); S.off('.tl'); S.on('.tl:nth-child(2)');
        await S.toXY(60, 90, 500);
        S.down();
        await S.anim(1000, t => {
          const p = S.q('.pth'), L = p.getTotalLength(), pt = p.getPointAtLength(L * t);
          p.style.strokeDashoffset = 320 - L * t;
          const R = S.q('.cv').getBoundingClientRect(), RR = S.root.getBoundingClientRect();
          S._setPtr(pt.x * R.width / 300 + R.left - RR.left, pt.y * R.height / 170 + R.top - RR.top);
        });
        S.down(false);
        await S.w(500);
        await S.tap('.tl:nth-child(1)'); S.off('.tl'); S.on('.tl:nth-child(1)');
        await S.w(400);
        await S.to('.sel2', { x: 0, y: .5 }); S.down();
        const a = S.pt('.sel2', 0, .5), b = S.pt('.sel2', 1, .5);
        await S.anim(600, t => S._setPtr(a.x + (b.x - a.x) * t, a.y));
        S.down(false); S.on('.sel2'); S.on('.bm');
        await S.w(400);
        await S.to('.bm span:nth-child(1)'); S.on('.bm span:nth-child(1)', 'hov'); await S.tap(null); S.on('.sel2', 'bd');
        await S.w(700);
        S.off('.bm span', 'hov'); S.off('.bm'); S.off('.sel2');
        await S.w(700); S.off('.sel2', 'bd'); S.hide();
      },
    },
  });

  T(N, {
    id: 'sticky-cta', ko: '하단 고정 버튼', en: 'Sticky CTA / Bottom Button Bar',
    ai: 'Sticky bottom CTA',
    desc: '스크롤해도 화면 아래에 붙어 있는 핵심 행동 버튼',
    aka: ['하단 CTA', '플로팅 버튼 바', '고정 버튼', '바텀 버튼', '스티키 버튼'],
    find: '화면 아래 고정된 구매 버튼 스크롤해도 아래 붙은 버튼 결제 버튼 하단',
    more: '가장 중요한 버튼을 화면 아래에 고정해요. 스크롤해도 언제든 누를 수 있어요. 버튼 위에 흰 그라데이션을 깔아 내용을 자연스럽게 가려요.',
    ask: '상품 상세 화면에 sticky bottom CTA를 넣어 줘. 버튼은 ‘장바구니’와 ‘바로 구매’야. 버튼 영역 위쪽에 흰 그라데이션을 깔아 줘.',
    rel: ['sticky-header', 'button', 'fab'],
    parts: [
      ['.cta .btn', 'Sticky CTA button', '고정 버튼', 1, .5],
      ['.fd', 'Fade overlay', '위쪽 흐림 배경', 0, .5],
      ['.ct', 'Scrolling content', '스크롤되는 내용', 0, .3],
    ],
    anat: {
      html: '<div class="sp vp"><div class="ct">' + [90,70,85,60,80,90,65,75,85,70].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div><i class="fd"></i><div class="cta"><span class="ib">' + I.heart + '</span><span class="btn grow">구매하기</span></div></div>',
      css: '$ .vp{width:170px;height:200px}$ .ct{padding-top:12px}$ .fd{position:absolute;left:0;right:0;bottom:52px;height:34px;background:linear-gradient(rgba(255,255,255,0),#fff)}' +
        '$ .cta{z-index:2;position:absolute;left:0;right:0;bottom:0;display:flex;gap:6px;padding:8px;background:#fff;border-top:1px solid var(--ln)}$ .ib{width:36px;height:36px;display:grid;place-items:center;border-radius:8px;border:1px solid #d1d6db}$ .ib .ic{width:17px;height:17px}$ .btn{height:36px;border-radius:8px}',
      // 내용을 스크롤해도 아래 버튼 줄은 그 자리에 붙어 있다
      play: async S => {
        await S.to('.ct', { y: .5 }); S.down();
        await S.anim(1400, t => S.css('.ct', { transform: 'translateY(' + (-90 * t) + 'px)' }));
        S.down(false); await S.w(500); S.down();
        await S.anim(900, t => S.css('.ct', { transform: 'translateY(' + (-90 + 90 * t) + 'px)' }));
        S.down(false); S.hide(); await S.w(600);
      },
    },
    demo: {
      html: '<div class="phone"><div class="ct"><div class="th c4" style="width:100%;height:70px"></div><div class="t3 mt8">한라봉 선물세트</div><div class="sm mut">29,900원</div>' + H.lines([90, 80, 85, 70, 90, 60, 80, 75]) + '</div><div class="cta"><span class="ib">' + I.heart + '</span><button class="btn grow">구매하기</button></div></div>',
      css: '$ .ct{padding:10px}$ .cta{position:absolute;left:0;right:0;bottom:0;padding:16px 8px 8px;display:flex;gap:6px;background:linear-gradient(rgba(255,255,255,0),#fff 35%)}' +
        '$ .ib{width:32px;height:32px;border-radius:9px;box-shadow:inset 0 0 0 1.5px var(--ln);display:grid;place-items:center;color:var(--mut)}$ .ib .ic{width:15px;height:15px}',
      play: async S => {
        const ct = S.q('.ct');
        await S.to('.phone', { y: .4 });
        await S.drag(0, -50, 1000, t => ct.style.transform = 'translateY(' + (-70 * t) + 'px)', 'out');
        await S.w(400);
        await S.tap('.cta .btn');
        await S.w(300);
        await S.to('.phone', { y: .3 });
        await S.drag(0, 50, 800, t => ct.style.transform = 'translateY(' + (-70 + 70 * t) + 'px)', 'out');
        S.hide();
      },
    },
  });

  T(N, {
    id: 'scroll-progress', ko: '스크롤 진행 표시', en: 'Scroll Progress Bar / Reading Progress',
    ai: 'Reading progress bar',
    desc: '글을 얼마나 읽었는지 화면 맨 위 얇은 막대로 보여 줌',
    aka: ['읽기 진행률', '리딩 프로그레스', '스크롤 인디케이터'],
    find: '맨 위 얇은 줄 읽은 만큼 차는 막대 스크롤 위치 표시 블로그 진행률',
    more: '긴 글을 내릴수록 화면 맨 위의 얇은 막대가 채워져요. 남은 분량을 알 수 있어요.',
    ask: '블로그 글 화면 맨 위에 3px 두께의 reading progress bar를 붙여 줘. 읽은 만큼 파란색으로 채워 줘.',
    rel: ['progress-bar', 'scrollspy', 'sticky-header'],
    parts: [
      ['.pb', 'Progress track', '진행 막대 자리', 1, .5],
      ['.pb i', 'Progress fill', '읽은 만큼 채워진 부분', .5, 0],
    ],
    anat: {
      html: '<div class="sp vp"><div class="pb"><i></i></div><div class="ct"><b>겨울 여행지 5곳</b>' + [95,85,90,70,92,80,88,60].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div></div>',
      css: '$ .pb{position:relative;z-index:2;height:4px;background:var(--ln)}$ .pb i{display:block;width:40%;height:100%;background:var(--b)}$ .ct{padding-top:12px}$ .ct b{display:block;padding:0 12px 10px}',
      // 글을 내려 읽는 만큼 맨 위 막대가 찬다
      init: S => S.css('.pb i', { width: '0%' }),
      play: async S => {
        await S.to('.ct', { y: .6 }); S.down();
        await S.anim(2000, t => { S.css('.ct', { transform: 'translateY(' + (-80 * t) + 'px)' }); S.css('.pb i', { width: t * 100 + '%' }); }, 'lin');
        S.down(false); S.hide(); await S.w(900);
      },
    },
    demo: {
      html: '<div class="phone"><div class="pb"><i></i></div><div class="ct"><div class="t3">겨울 여행지 5곳</div><div class="sm mut">5분 읽기</div><div class="th c3" style="width:100%;height:50px;margin-top:6px"></div>' + H.lines([95, 85, 90, 70, 92, 80, 88, 60, 90, 85, 75, 90, 66]) + '</div></div>',
      css: '$ .pb{position:absolute;top:0;left:0;right:0;height:3px;background:var(--ln);z-index:2}$ .pb i{display:block;height:100%;width:0;background:var(--b)}$ .ct{padding:12px 10px}',
      play: async S => {
        const ct = S.q('.ct');
        await S.to('.phone', { y: .6 });
        for (const [a, b] of [[0, .45], [.45, 1]]) {
          await S.drag(0, -40, 1000, t => { const p = a + (b - a) * t; ct.style.transform = 'translateY(' + (-150 * p) + 'px)'; S.css('.pb i', { width: p * 100 + '%' }); }, 'out');
          await S.w(500);
          if (a === 0) await S.to('.phone', { y: .6, d: 300 });
        }
        S.hide();
      },
    },
  });

  T(N, {
    id: 'cookie-banner', ko: '쿠키 동의 배너', en: 'Cookie Consent Banner',
    ai: 'Cookie consent banner',
    desc: '웹사이트 하단에 뜨는 쿠키 사용 동의 요청 띠',
    aka: ['쿠키 배너', '쿠키 팝업', '쿠키 동의', '개인정보 동의 배너', 'Cookie Notice'],
    find: '쿠키 허용 모두 허용 거부 웹사이트 아래 쿠키 안내 동의 배너',
    more: '쿠키 사용 동의를 받는 배너예요. 보통 웹사이트 아래에 떠요. 유럽 서비스에서는 법으로 요구되는 경우가 많아요.',
    ask: '사이트에 처음 들어오면 하단에 cookie consent banner를 보여 줘. 버튼은 ‘모두 허용’, ‘필수만 허용’, ‘설정’이야. 하나를 고르면 다시 보여 주지 마.',
    rel: ['banner', 'modal'],
    demo: {
      html: '<div class="scr wide" style="padding:12px;height:172px"><div class="t1">마켓</div>' + H.lines([90, 70, 85, 60, 80]) + '<div class="ck2"><div class="grow"><b>쿠키를 사용해요</b><div class="sm mut">더 나은 경험을 위해 쿠키를 저장해요</div></div><div class="cb2"><button class="btn sm2 gr">필수만</button><button class="btn sm2 aa">모두 허용</button></div></div></div>',
      css: '$ .ck2{position:absolute;left:8px;right:8px;bottom:8px;background:#fff;border-radius:12px;padding:9px;display:flex;align-items:center;gap:8px;box-shadow:0 8px 24px rgba(0,0,0,.16),0 0 0 1px rgba(0,0,0,.04);transform:translateY(130%);transition:transform .4s cubic-bezier(.3,.8,.3,1)}$ .ck2.on{transform:none}' +
        '$ .ck2 b{font-size:11px}$ .cb2{display:flex;flex-direction:column;gap:4px}',
      play: async S => {
        await S.w(600); S.on('.ck2'); await S.w(1300);
        await S.tap('.aa'); S.off('.ck2'); await S.w(600); S.hide();
      },
    },
  });
})();
