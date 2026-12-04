/* 상단·하단 바 */
(function () {
  const N = 'bars';

  T(N, {
    id: 'gnb', ko: 'GNB (글로벌 내비게이션)', en: 'Global Navigation Bar',
    ai: 'Top navigation bar',
    desc: '사이트 어디서나 맨 위에 보이는 주 메뉴',
    aka: ['헤더 메뉴', '상단 메뉴', '메인 메뉴', '내비게이션 바', 'Navbar'],
    find: '맨 위 메뉴 상단 메뉴 줄 홈페이지 위쪽 메뉴 헤더',
    more: '모든 페이지 맨 위에 있는 주 메뉴예요. 한국 웹 업계에서는 GNB라고 불러요. AI에게는 top navigation bar라고 말하세요.',
    ask: 'top navigation bar의 메뉴에 마우스를 올리면 그 메뉴 아래로 밑줄이 이동하게 해 줘.',
    rel: ['lnb', 'megamenu', 'sticky-header'],
    parts: [
      ['.lg', 'Logo', '로고', 0, 0],
      ['.mn span:nth-child(2)', 'Nav link', '메뉴', .5, 0],
      ['.ind', 'Active indicator', '현재 위치 표시', .5, 1],
      ['.hd > .ic:last-child', 'Utility icons', '검색·계정 아이콘', 1, 0],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="padding:0"><div class="hd"><div class="lg"></div><div class="mn"><span>홈</span><span>쇼핑</span><span>이벤트</span><span>고객센터</span><i class="ind"></i></div>' + I.search + I.user + '</div><div class="bd"><div class="t1">이번 주 추천</div>' + H.lines([90, 70, 80]) + '</div></div>',
      css: '$ .hd{display:flex;align-items:center;gap:12px;padding:12px 14px;border-bottom:1px solid var(--ln);color:#4e5968}' +
        '$ .lg{width:18px;height:18px;border-radius:6px;background:var(--b);flex:none}' +
        '$ .mn{display:flex;gap:11px;position:relative;flex:1}' +
        '$ .mn span{font-weight:700;color:var(--mut);transition:color .2s;font-size:11.5px;white-space:nowrap}' +
        '$ .mn span.on{color:var(--ink)}' +
        '$ .ind{position:absolute;bottom:-13px;height:2.5px;border-radius:2px;background:var(--ink);transition:left .3s,width .3s}' +
        '$ .bd{padding:14px}',
      init: S => { S.on('.mn span:nth-child(1)'); S.place('.ind', '.mn span:nth-child(1)', { instant: true }); },
      play: async S => {
        for (const n of [2, 3, 4, 2]) {
          const s = '.mn span:nth-child(' + n + ')';
          await S.to(s, { y: .7 });
          S.off('.mn span'); S.on(s); S.place('.ind', s);
          await S.w(650);
        }
        await S.tap('.mn span:nth-child(2)');
        S.hide();
      },
      live: S => {
        S.onTap('.mn span', s => { S.off('.mn span'); s.classList.add('on'); S.place('.ind', s); });
      },
    },
  });

  T(N, {
    id: 'tab-bar', ko: '탭 바', en: 'Tab Bar / Bottom Navigation',
    ai: 'Bottom tab bar',
    desc: '앱 맨 아래에 고정된 주요 화면 이동 버튼 줄',
    aka: ['하단 내비게이션', '바텀 내비게이션', '하단 탭', '바텀 탭 바', 'GNB(앱)'],
    find: '앱 아래 메뉴 하단 아이콘 메뉴 홈 검색 마이 아래쪽 버튼 줄',
    more: '앱의 주요 화면 3~5개를 오가는 메뉴예요. 화면 맨 아래에 고정돼요. iOS에서는 tab bar, Android에서는 bottom navigation이라고 해요. 화면 안의 내용만 바꾸는 탭(tabs)과는 달라요.',
    ask: '앱 하단에 bottom tab bar를 고정해 줘. 항목은 홈, 검색, 찜, 마이 4개야. 선택된 항목은 아이콘과 글자를 진하게 해 줘.',
    rel: ['tabs', 'gnb', 'fab'],
    parts: [
      ['.tb', 'Tab bar', '탭 바', 1, 0],
      ['.tb span:nth-child(2)', 'Tab item', '탭', .5, 0],
      ['.tb span.on .ic', 'Active icon', '고른 탭 아이콘', 1, 0],
    ],
    demo: {
      html: '<div class="phone"><div class="stat"><span>9:41</span><span>●●●</span></div><div class="pg"><div class="t1 tt">홈</div>' + H.lines([90, 70, 80, 55]) + '</div><div class="tb"><span>' + I.home + '홈</span><span>' + I.search + '검색</span><span>' + I.heart + '찜</span><span>' + I.user + '마이</span></div></div>',
      css: '$ .pg{padding:10px 12px}$ .tt{transition:opacity .15s}' +
        '$ .tb{position:absolute;left:0;right:0;bottom:0;height:42px;border-top:1px solid var(--ln);background:#fff;display:flex;padding-bottom:4px}' +
        '$ .tb span{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:8px;color:#b0b8c1;font-weight:700;transition:color .2s,transform .12s}' +
        '$ .tb span .ic{width:15px;height:15px}$ .tb span.on{color:var(--ink)}',
      init: S => S.on('.tb span:nth-child(1)'),
      play: async S => {
        for (const n of [2, 4, 3, 1]) {
          const s = '.tb span:nth-child(' + n + ')';
          await S.tap(s);
          S.off('.tb span'); S.on(s);
          S.css('.tt', { opacity: 0 }); await S.w(150);
          S.txt('.tt', S.q(s).textContent); S.css('.tt', { opacity: 1 });
          await S.w(650);
        }
        S.hide();
      },
      live: S => {
        S.onTap('.tb span', s => { S.off('.tb span'); s.classList.add('on'); S.txt('.tt', s.textContent); });
      },
    },
  });

  T(N, {
    id: 'app-bar', ko: '상단 앱 바', en: 'Top App Bar / Navigation Bar',
    ai: 'Top app bar',
    desc: '화면 맨 위에서 뒤로 가기, 제목, 주요 버튼을 담는 줄',
    aka: ['내비게이션 바', '툴바', '헤더', '타이틀 바', '앱 헤더'],
    find: '화면 위 제목 줄 뒤로가기 화살표 위쪽 바 상단 제목',
    more: '화면 맨 위의 줄이에요. 왼쪽에 뒤로 가기, 가운데에 제목, 오른쪽에 액션 아이콘이 있어요. iOS에서는 navigation bar라고 해요.',
    ask: '상품 상세 화면에 top app bar를 넣어 줘. 왼쪽은 뒤로 가기, 가운데는 상품명, 오른쪽은 공유와 장바구니 아이콘이야.',
    rel: ['large-title', 'icon-button', 'tab-bar'],
    demo: {
      html: '<div class="phone"><div class="stat"><span>9:41</span><span>●●●</span></div><div class="v1"><div class="ab"><span></span><b>장바구니</b><span>' + I.search + '</span></div><div class="pg">' + H.rows([['데님 재킷', '59,000원', 'c3'], ['니트 머플러', '29,000원', 'c1'], ['가죽 장갑', '39,000원', 'c6']]) + '</div></div><div class="v2"><div class="ab"><span class="bk">' + I.chevL + '</span><b>데님 재킷</b><span>' + I.share + '</span></div><div class="pg"><div class="im c3"></div><div class="t3 mt8">데님 재킷</div><div class="sm mut">59,000원</div></div></div></div>',
      css: '$ .v1,$ .v2{position:absolute;top:14px;left:0;right:0;bottom:0;background:#fff;transition:transform .35s cubic-bezier(.3,.8,.3,1)}' +
        '$ .v2{transform:translateX(100%);box-shadow:-6px 0 14px rgba(0,0,0,.08)}$ .on.v2{transform:none}$ .on.v1{transform:translateX(-30%)}' +
        '$ .ab{display:flex;align-items:center;justify-content:space-between;height:30px;padding:0 6px;border-bottom:1px solid var(--ln);font-size:11px}' +
        '$ .ab span{width:24px;height:24px;display:grid;place-items:center;border-radius:6px}$ .ab .ic{width:14px;height:14px}' +
        '$ .pg{padding:8px}$ .row{padding:5px 6px}$ .th{width:22px;height:22px}$ .im{height:70px;border-radius:10px}',
      play: async S => {
        await S.tap('.v1 .row:nth-child(1)');
        S.on('.v1'); S.on('.v2');
        await S.w(1100);
        await S.tap('.bk');
        S.off('.v1'); S.off('.v2');
        await S.w(500); S.hide();
      },
    },
  });

  T(N, {
    id: 'sticky-header', ko: '스티키 헤더', en: 'Sticky Header',
    ai: 'Sticky header',
    desc: '스크롤해도 화면 위에 붙어 따라오는 머리 영역',
    aka: ['고정 헤더', '플로팅 헤더', 'Fixed Header'],
    find: '스크롤해도 위에 고정 따라오는 상단 바 붙어있는 헤더',
    more: '스크롤해도 헤더가 화면 맨 위에 남아요. 스크롤이 시작되면 그림자나 배경을 더하는 경우가 많아요.',
    ask: '헤더를 sticky header로 만들어 줘. 스크롤이 시작되면 헤더 아래에 옅은 그림자를 넣어 줘.',
    rel: ['large-title', 'gnb', 'sticky-cta'],
    parts: [
      ['.hd', 'Sticky header', '붙어 있는 헤더', 1, 0],
      ['.ct', 'Scrolling content', '스크롤되는 내용', 1, .3],
    ],
    demo: {
      html: '<div class="phone"><div class="hd"><b>피드</b>' + I.bell + '</div><div class="ct">' + H.rows([['오늘의 소식', '방금', 'c1'], ['새 댓글 3개', '5분 전', 'c2'], ['주간 리포트', '1시간 전', 'c3'], ['사진 12장 추가', '어제', 'c4'], ['친구 요청', '어제', 'c5'], ['이벤트 안내', '2일 전', 'c6'], ['업데이트', '3일 전', 'c1']]) + '</div></div>',
      css: '$ .hd{position:absolute;top:0;left:0;right:0;height:38px;padding:14px 12px 0;display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,.92);z-index:2;transition:box-shadow .25s}' +
        '$ .hd.on{box-shadow:0 4px 10px rgba(0,0,0,.08)}$ .hd .ic{width:14px;height:14px}' +
        '$ .ct{padding:44px 8px 8px}$ .row{padding:5px 6px}$ .th{width:22px;height:22px}',
      play: async S => {
        await S.to('.phone', { y: .75 });
        S.on('.hd');
        const ct = S.q('.ct');
        await S.drag(0, -60, 900, t => ct.style.transform = 'translateY(' + (-150 * t) + 'px)', 'out');
        await S.w(900);
        await S.to('.phone', { y: .35 });
        await S.drag(0, 60, 900, t => ct.style.transform = 'translateY(' + (-150 + 150 * t) + 'px)', 'out');
        S.off('.hd');
        S.hide();
      },
      live: S => {
        let y = 0;
        S.scrollable('.phone', dy => { y = Math.max(-170, Math.min(0, y - dy)); S.q('.ct').style.transform = 'translateY(' + y + 'px)'; S.q('.hd').classList.toggle('on', y < -4); });
      },
    },
  });

  T(N, {
    id: 'large-title', ko: '접히는 헤더', en: 'Collapsing Header / Large Title',
    ai: 'Collapsing header',
    desc: '큰 제목이 스크롤하면 작아지며 상단 바로 들어감',
    aka: ['라지 타이틀', '컬랩싱 툴바', '축소 헤더', 'Shrinking Header'],
    find: '스크롤하면 제목이 작아짐 큰 제목 줄어드는 헤더 아이폰 설정 제목',
    more: '처음에는 제목이 크게 보여요. 스크롤하면 제목이 작아져 상단 바 가운데로 들어가요. iOS에서는 large title, Android에서는 collapsing toolbar라고 해요.',
    ask: '설정 화면 제목을 collapsing header로 만들어 줘. 처음에는 크게 보여 주고, 스크롤하면 작아지며 상단 바 가운데로 들어가게 해 줘.',
    rel: ['sticky-header', 'app-bar', 'parallax'],
    parts: [
      ['.lt', 'Large title', '큰 제목', 1, 0],
      ['.nb', 'Navigation bar', '상단 바', 1, 0],
    ],
    demo: {
      html: '<div class="phone"><div class="nb"><span class="sm2">설정</span></div><div class="ct"><div class="lt">설정</div>' + H.rows([['알림', '', 'c3'], ['개인정보', '', 'c2'], ['화면', '', 'c4'], ['소리', '', 'c1'], ['언어', '', 'c5'], ['도움말', '', 'c6']]) + '</div></div>',
      css: '$ .nb{position:absolute;top:0;left:0;right:0;height:36px;padding-top:12px;display:grid;place-items:center;z-index:2;background:rgba(255,255,255,0);transition:background .2s,box-shadow .2s}' +
        '$ .nb.on{background:rgba(255,255,255,.95);box-shadow:0 1px 0 var(--ln)}' +
        '$ .sm2{font-weight:700;font-size:11px;opacity:0;transition:opacity .2s}$ .nb.on .sm2{opacity:1}' +
        '$ .ct{padding:36px 8px 8px}$ .lt{font-size:22px;font-weight:800;padding:0 4px 8px;transform-origin:left center}' +
        '$ .row{padding:5px 6px}$ .th{width:20px;height:20px}',
      play: async S => {
        await S.to('.phone', { y: .8 });
        const ct = S.q('.ct'), lt = S.q('.lt');
        await S.drag(0, -50, 900, t => {
          ct.style.transform = 'translateY(' + (-60 * t) + 'px)';
          lt.style.opacity = String(1 - t * 1.4);
          lt.style.transform = 'scale(' + (1 - .3 * t) + ')';
          if (t > .5) S.on('.nb'); else S.off('.nb');
        }, 'out');
        await S.w(1000);
        await S.to('.phone', { y: .35 });
        await S.drag(0, 50, 900, t => {
          const u = 1 - t;
          ct.style.transform = 'translateY(' + (-60 * u) + 'px)';
          lt.style.opacity = String(1 - u * 1.4);
          lt.style.transform = 'scale(' + (1 - .3 * u) + ')';
          if (u > .5) S.on('.nb'); else S.off('.nb');
        }, 'out');
        S.hide();
      },
      live: S => {
        const ct = S.q('.ct'), lt = S.q('.lt');
        let y = 0;
        S.scrollable('.phone', dy => {
          y = Math.max(0, Math.min(120, y + dy));
          const t = Math.min(1, y / 60);
          ct.style.transform = 'translateY(' + -y + 'px)';
          lt.style.opacity = String(1 - t * 1.4); lt.style.transform = 'scale(' + (1 - .3 * t) + ')';
          S.q('.nb').classList.toggle('on', t > .5);
        });
      },
    },
  });

  T(N, {
    id: 'hide-header', ko: '스크롤 시 숨는 헤더', en: 'Hide-on-Scroll Header',
    ai: 'Hide-on-scroll header',
    desc: '아래로 스크롤하면 숨고, 위로 올리면 다시 나타나는 헤더',
    aka: ['자동 숨김 헤더', '스마트 헤더', 'Headroom', 'Auto-hide Header', 'Quick Return'],
    find: '내리면 헤더 사라짐 올리면 다시 나타남 스크롤 방향 따라 숨는 상단 바',
    more: '읽는 동안에는 헤더를 숨겨 화면을 넓게 써요. 위로 조금만 스크롤해도 헤더가 다시 내려와요. 항상 붙어 있는 sticky header와 달라요.',
    ask: '모바일 헤더를 hide-on-scroll header로 만들어 줘. 아래로 스크롤하면 위로 밀어 숨기고, 위로 스크롤하면 바로 다시 보여 줘.',
    rel: ['sticky-header', 'large-title', 'app-bar'],
    demo: {
      html: '<div class="phone"><div class="hd"><b>뉴스</b>' + I.search + '</div><div class="ct">' + H.rows([['오늘의 주요 소식', '방금', 'c3'], ['날씨: 오후부터 눈', '10분 전', 'c6'], ['주간 경제 정리', '1시간 전', 'c4'], ['새 전시 소식', '어제', 'c5'], ['교통 안내', '어제', 'c1'], ['스포츠 결과', '2일 전', 'c2'], ['인터뷰 모음', '3일 전', 'c3']]) + '</div></div>',
      css: '$ .hd{position:absolute;top:14px;left:0;right:0;height:30px;padding:0 12px;display:flex;justify-content:space-between;align-items:center;background:#fff;z-index:2;border-bottom:1px solid var(--ln);transition:transform .3s}' +
        '$ .hd.hid{transform:translateY(-44px)}$ .hd .ic{width:14px;height:14px}$ .ct{padding:48px 8px 8px}$ .row{padding:5px 6px}$ .th{width:22px;height:22px}',
      play: async S => {
        const ct = S.q('.ct');
        await S.to('.phone', { y: .8 });
        S.on('.hd', 'hid');
        await S.drag(0, -60, 900, t => ct.style.transform = 'translateY(' + (-130 * t) + 'px)', 'out');
        await S.w(700);
        await S.to('.phone', { y: .55 });
        S.off('.hd', 'hid');
        await S.drag(0, 20, 500, t => ct.style.transform = 'translateY(' + (-130 + 30 * t) + 'px)', 'out');
        await S.w(900);
        await S.drag(0, 50, 600, t => ct.style.transform = 'translateY(' + (-100 + 100 * t) + 'px)', 'out');
        S.hide();
      },
      live: S => {
        const ct = S.q('.ct'), hd = S.q('.hd'), ph = S.q('.phone');
        let y = 0, last = 0;
        ph.style.touchAction = 'none';
        const move = dy => { y = Math.max(-160, Math.min(0, y + dy)); ct.style.transform = 'translateY(' + y + 'px)'; if (dy < 0 && y < -10) hd.classList.add('hid'); if (dy > 0) hd.classList.remove('hid'); };
        S.wheel(ph, e => { move(-e.deltaY * .4); });
        S.grab(ph, (x, yy, phs) => { if (phs !== 'down') move(yy - last); last = yy; });
      },
    },
  });

  T(N, {
    id: 'floating-navbar', ko: '플로팅 내비게이션 바', en: 'Floating Navbar',
    ai: 'Floating navbar',
    desc: '화면 가장자리에서 떨어져 둥글게 떠 있는 상단 메뉴',
    aka: ['플로팅 헤더', '알약형 내비게이션', 'Pill Navbar', 'Floating Header'],
    find: '위에 떠 있는 둥근 메뉴 바 알약 모양 상단 메뉴 가장자리에서 떨어진 헤더',
    more: '상단 메뉴를 화면 끝에 붙이지 않고 조금 띄워요. 모서리를 둥글게 하고 그림자를 줘요. 스크롤해도 같은 자리에 떠 있어요. 랜딩 페이지에서 자주 써요.',
    ask: '사이트 상단 메뉴를 floating navbar로 바꿔 줘. 화면 위에서 12px 띄우고 모서리를 완전히 둥글게 해 줘. 스크롤하면 반투명 흰 배경을 넣어 줘.',
    rel: ['gnb', 'sticky-header', 'floating-toolbar'],
    parts: [
      ['.fn', 'Container', '바', 1, 0],
      ['.fn b', 'Logo', '로고', 0, 0],
      ['.fn .ni:nth-child(2)', 'Nav link', '메뉴 링크', .5, 0],
      ['.fn .btn', 'CTA button', '행동 버튼', 1, 1],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="padding:0;height:170px"><div class="pg"><div class="hero2"><div class="t1">일정을 한곳에서</div><div class="t2 mt4">팀 캘린더와 할 일을 함께 관리해요</div></div>' + H.lines([90, 75, 85, 60, 92, 70, 80, 66]) + '</div>' +
        '<div class="fn"><b>Plan</b><span class="nl"><span class="ni on">기능</span><span class="ni">요금</span><span class="ni">고객</span></span><span class="btn sm2">시작</span></div></div>',
      css: '$ .pg{padding:52px 14px 14px}$ .hero2{padding:8px 0 6px}' +
        '$ .fn{position:absolute;top:10px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:10px;padding:5px 5px 5px 12px;border-radius:20px;background:rgba(255,255,255,.9);box-shadow:0 2px 10px rgba(20,30,60,.14);white-space:nowrap;transition:box-shadow .3s}' +
        '$ .fn b{font-size:11px}$ .nl{display:flex;gap:2px}$ .ni{font-size:10px;font-weight:600;color:var(--mut);padding:4px 7px;border-radius:10px;transition:all .2s}$ .ni.on{color:var(--ink);background:var(--bg2)}$ .fn .btn{height:24px;border-radius:12px}',
      play: async S => {
        const pg = S.q('.pg');
        await S.to('.scr', { y: .7 });
        await S.drag(0, -40, 900, t => pg.style.transform = 'translateY(' + (-70 * t) + 'px)', 'out');
        await S.w(400);
        await S.tap('.ni:nth-child(2)'); S.off('.ni'); S.on('.ni:nth-child(2)');
        await S.w(700);
        await S.to('.scr', { y: .6 });
        await S.drag(0, 40, 800, t => pg.style.transform = 'translateY(' + (-70 + 70 * t) + 'px)', 'out');
        S.off('.ni'); S.on('.ni:nth-child(1)');
        S.hide();
      },
      live: S => {
        S.qa('.ni').forEach(n => { n.style.cursor = 'pointer'; n.addEventListener('click', () => { S.off('.ni'); n.classList.add('on'); }); });
        const pg = S.q('.pg'), scr = S.q('.scr');
        let y = 0;
        S.wheel(scr, e => { y = Math.max(-90, Math.min(0, y - e.deltaY * .4)); pg.style.transform = 'translateY(' + y + 'px)'; });
      },
    },
  });

  T(N, {
    id: 'floating-toolbar', ko: '플로팅 툴바', en: 'Floating Toolbar',
    ai: 'Floating toolbar',
    desc: '편집 화면 위에 떠 있는 도구 버튼 묶음',
    aka: ['도구 막대', '툴 팔레트', '하단 툴바', 'Tool Palette', 'Dock'],
    find: '그림판 도구 모음 떠있는 아이콘 묶음 펜 선택 도구 아래쪽 떠 있는 바',
    more: '편집 화면 위에 도구 버튼을 한 줄로 띄워 둬요. 고른 도구는 진하게 표시해요. 디자인 툴과 화이트보드에서 흔해요. 페이지 이동 메뉴인 floating navbar와 달리 지금 화면에서 쓰는 도구를 담아요.',
    ask: '캔버스 아래 가운데에 floating toolbar를 넣어 줘. 도구는 선택, 펜, 도형, 글자야. 고른 도구는 검은 배경으로 표시해 줘.',
    rel: ['floating-navbar', 'icon-button', 'segmented'],
    parts: [
      ['.tb2', 'Toolbar', '툴바', 1, 0],
      ['.tl:nth-child(2)', 'Tool button', '도구 버튼', .5, 0],
      ['.tl.on', 'Active tool', '고른 도구', 0, 0],
      ['.sp2', 'Separator', '구분선', .5, 0],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide cv" style="height:170px;padding:0"><svg class="ink" viewBox="0 0 300 170"><path class="pth" d="M60 90 C 90 40, 130 40, 150 80 S 210 120, 240 60" fill="none" stroke="#191f28" stroke-width="3" stroke-linecap="round"/></svg><div class="sh"></div>' +
        '<div class="tb2"><span class="tl on">' + I.arrowUp + '</span><span class="tl">' + I.edit + '</span><span class="tl">' + I.grid + '</span><span class="tl">T</span><i class="sp2"></i><span class="tl">' + I.trash + '</span></div></div>',
      css: '$ .cv{background:#fafbfc;background-image:radial-gradient(#dfe3e8 1px,transparent 1px);background-size:14px 14px}$ .ink{position:absolute;inset:0;width:100%;height:100%}' +
        '$ .pth{stroke-dasharray:320;stroke-dashoffset:320}$ .sh{position:absolute;left:30px;top:24px;width:54px;height:38px;border-radius:8px;background:#e8f1fe;border:1.5px solid var(--b)}' +
        '$ .tb2{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);display:flex;align-items:center;gap:2px;padding:4px;border-radius:12px;background:#fff;box-shadow:0 2px 12px rgba(20,30,60,.16)}' +
        '$ .tl{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;color:#4e5968;font-weight:700;font-size:13px;transition:all .2s}$ .tl:first-child .ic{transform:rotate(-30deg)}$ .tl .ic{width:14px;height:14px}$ .tl.on{background:var(--ink);color:#fff}' +
        '$ .sp2{width:1px;height:18px;background:var(--ln);margin:0 3px}',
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
        await S.w(600); S.hide();
      },
      live: S => {
        S.qa('.tl').forEach(n => { n.style.cursor = 'pointer'; n.addEventListener('click', () => { S.off('.tl'); n.classList.add('on'); }); });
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
      ['.cta .btn', 'Sticky CTA button', '고정 버튼', 1, 0],
      ['.cta', 'Fade overlay', '위쪽 흐림 배경', 0, 0],
      ['.ct', 'Scrolling content', '스크롤되는 내용', 1, 0],
    ],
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
      live: S => {
        let y = 0;
        S.scrollable('.phone', dy => { y = Math.max(-90, Math.min(0, y - dy)); S.q('.ct').style.transform = 'translateY(' + y + 'px)'; });
        S.pressable('.cta .btn, .cta .ib');
      },
    },
  });

  T(N, {
    id: 'bulk-action-bar', ko: '일괄 작업 바', en: 'Bulk Action Bar',
    ai: 'Bulk action bar',
    desc: '목록에서 여러 항목을 체크하면 나타나는 ‘N개 선택됨’ 작업 막대',
    aka: ['선택 작업 바', '일괄 처리 바', '컨텍스추얼 액션 바', 'Contextual Action Bar', 'Batch Actions'],
    find: '여러개 체크하면 아래 위에 나타나는 바 3개 선택됨 삭제 이동 한꺼번에 처리',
    more: '목록에서 항목을 하나라도 고르면 나타나요. ‘3개 선택됨’과 삭제, 이동 같은 버튼이 있어요. 고른 것을 모두 풀면 사라져요. 메일함과 파일 목록에서 흔해요.',
    ask: '파일 목록에 bulk action bar를 넣어 줘. 항목을 하나 이상 체크하면 화면 아래에 ‘N개 선택됨’, ‘이동’, ‘삭제’ 버튼이 있는 바를 띄워 줘. 선택을 모두 풀면 숨겨 줘.',
    rel: ['checkbox', 'table', 'snackbar', 'sticky-cta'],
    parts: [
      ['.ba', 'Action bar', '작업 바', 1, 0],
      ['.ba .cnt2', 'Selection count', '고른 개수', .5, 0],
      ['.ba .btn:last-child', 'Bulk action', '일괄 작업 버튼', 1, 0],
      ['.fr:nth-child(1) .cb', 'Row checkbox', '행 체크박스', 0, 0],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="padding:8px;height:180px">' + ['기획서.pdf', '회의록.docx', '로고 시안.png', '예산표.xlsx'].map(f => '<div class="fr"><i class="cb">' + I.check + '</i>' + I.file + '<span>' + f + '</span></div>').join('') +
        '<div class="ba"><span class="cnt2">0개 선택됨</span><span class="btn sm2 gr">이동</span><span class="btn sm2" style="background:var(--red)">삭제</span></div></div>',
      css: '$ .fr{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:7px;font-size:11px;font-weight:600;transition:background .15s}$ .fr>.ic{width:13px;height:13px;color:var(--mut)}$ .fr.on{background:var(--b2)}' +
        '$ .cb{width:14px;height:14px;border-radius:4px;box-shadow:inset 0 0 0 1.5px #c4cad1;display:grid;place-items:center;color:#fff;transition:all .15s;flex:none}$ .cb .ic{width:10px;height:10px;opacity:0}$ .fr.on .cb{background:var(--b);box-shadow:none}$ .fr.on .cb .ic{opacity:1}' +
        '$ .ba{position:absolute;left:10px;right:10px;bottom:8px;display:flex;align-items:center;gap:6px;padding:6px 6px 6px 12px;border-radius:10px;background:var(--ink);color:#fff;transform:translateY(60px);transition:transform .25s cubic-bezier(.3,.8,.3,1)}$ .ba.on{transform:none}$ .cnt2{flex:1;font-size:11px;font-weight:700}$ .ba .gr{background:rgba(255,255,255,.14);color:#fff}',
      play: async S => {
        const sync = () => { const n = S.qa('.fr.on').length; S.txt('.cnt2', n + '개 선택됨'); S.q('.ba').classList.toggle('on', n > 0); };
        for (const n of [1, 3, 4]) { await S.tap('.fr:nth-child(' + n + ') .cb'); S.tg('.fr:nth-child(' + n + ')'); sync(); await S.w(350); }
        await S.to('.ba .btn:last-child'); await S.w(500); await S.tap('.ba .btn:last-child');
        S.qa('.fr.on').forEach(f => { f.style.transition = 'opacity .25s'; f.style.opacity = '.2'; });
        await S.w(500);
        S.qa('.fr').forEach(f => { f.classList.remove('on'); f.style.opacity = ''; }); sync();
        await S.w(700); S.hide();
      },
      live: S => {
        const sync = () => { const n = S.qa('.fr.on').length; S.txt('.cnt2', n + '개 선택됨'); S.q('.ba').classList.toggle('on', n > 0); };
        S.qa('.fr').forEach(f => { f.style.cursor = 'pointer'; f.addEventListener('click', () => { f.classList.toggle('on'); sync(); }); });
        S.qa('.ba .btn').forEach(b => { b.style.cursor = 'pointer'; b.addEventListener('click', () => { S.qa('.fr').forEach(f => f.classList.remove('on')); sync(); }); });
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
      ['.pb', 'Progress track', '진행 막대 자리', .9, 1],
      ['.pb i', 'Progress fill', '읽은 만큼 채워진 부분', 1, 1, S => S.css('.pb i', { width: '40%' })],
    ],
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
      live: S => {
        let p = 0;
        S.scrollable('.phone', dy => { p = Math.max(0, Math.min(1, p + dy / 300)); S.q('.ct').style.transform = 'translateY(' + (-150 * p) + 'px)'; S.css('.pb i', { width: p * 100 + '%' }); });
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
    rel: ['banner', 'layer-popup'],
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
