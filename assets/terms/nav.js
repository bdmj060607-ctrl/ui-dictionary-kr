/* 이동·내비게이션 */
(function () {
  const N = 'nav';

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
    id: 'lnb', ko: 'LNB (로컬 내비게이션)', en: 'Local Navigation Bar',
    ai: 'Sidebar navigation',
    desc: '한 섹션 안에서만 쓰는 하위 메뉴',
    aka: ['사이드 메뉴', '서브 메뉴', '좌측 메뉴', 'SNB'],
    find: '왼쪽 메뉴 옆 메뉴 마이페이지 메뉴 하위 메뉴',
    more: '한 섹션 안의 세부 페이지를 오가는 메뉴예요. 보통 왼쪽에 세로 목록으로 있어요. 한국 웹 업계에서는 LNB라고 불러요.',
    ask: '마이페이지 왼쪽에 sidebar navigation을 넣어 줘. 항목은 주문 내역, 쿠폰, 포인트, 회원 정보야. 현재 페이지 항목은 배경색으로 강조해 줘.',
    rel: ['gnb', 'tabs', 'drawer'],
    parts: [
      ['.as', 'Sidebar', '옆 메뉴', 1, 0],
      ['.hl', 'Active item', '고른 항목', 1, .5],
      ['.mc', 'Content area', '내용 영역', 1, 0],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="padding:0"><div class="tp"><div class="lg"></div><span>마이페이지</span></div><div class="bx"><div class="as"><i class="hl"></i><span>주문 내역</span><span>쿠폰</span><span>포인트</span><span>회원 정보</span></div><div class="mc"><div class="t1 tt">주문 내역</div>' + H.lines([90, 75, 85, 60]) + '</div></div></div>',
      css: '$ .tp{display:flex;gap:8px;align-items:center;padding:10px 12px;border-bottom:1px solid var(--ln);font-weight:700;font-size:11px;color:var(--mut)}' +
        '$ .lg{width:14px;height:14px;border-radius:5px;background:var(--b)}' +
        '$ .bx{display:flex}$ .as{width:92px;padding:8px;border-right:1px solid var(--ln);position:relative;display:flex;flex-direction:column;gap:2px}' +
        '$ .as span{position:relative;padding:6px 8px;font-size:11px;font-weight:600;color:#4e5968;border-radius:7px;transition:color .2s}' +
        '$ .as span.on{color:var(--b)}' +
        '$ .hl{position:absolute;left:8px;right:8px;border-radius:7px;background:var(--b2);transition:top .3s,height .3s}' +
        '$ .mc{flex:1;padding:12px}$ .tt{transition:opacity .2s}',
      init: S => { S.on('.as span:nth-of-type(1)'); S.place('.hl', '.as span:nth-of-type(1)', { v: true, instant: true }); },
      play: async S => {
        for (const n of [2, 3, 1]) {
          const s = '.as span:nth-of-type(' + n + ')';
          await S.tap(s);
          S.off('.as span'); S.on(s); S.place('.hl', s, { v: true });
          S.css('.tt', { opacity: 0 }); await S.w(180);
          S.txt('.tt', S.q(s).textContent); S.css('.tt', { opacity: 1 });
          await S.w(800);
        }
        S.hide();
      },
      live: S => {
        S.onTap('.as span', s => {
          S.off('.as span'); s.classList.add('on'); S.place('.hl', s, { v: true });
          S.txt('.tt', s.textContent);
        });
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
    id: 'hamburger', ko: '햄버거 메뉴', en: 'Hamburger Menu',
    ai: 'Hamburger menu',
    desc: '가로줄 세 개 아이콘, 누르면 숨은 메뉴가 열림',
    aka: ['햄버거 버튼', '삼선 메뉴', '≡ 아이콘', '메뉴 버튼'],
    find: '줄 세 개 가로줄 3개 버튼 삼선 메뉴 아이콘',
    more: '가로줄 세 개 아이콘이에요. 누르면 숨은 메뉴가 열려요. 열리면 아이콘이 X로 바뀌기도 해요.',
    ask: '모바일 화면에서는 상단 메뉴를 hamburger menu로 접어 줘. 누르면 아이콘을 X로 바꾸고 메뉴를 펼쳐 줘.',
    rel: ['drawer', 'kebab', 'gnb'],
    parts: [
      ['.hb', 'Hamburger button', '세 줄 버튼', 0, 0],
      ['.mnu', 'Menu panel', '펼쳐진 메뉴', 1, 0],
    ],
    demo: {
      html: '<div class="scr" style="padding:0;height:168px"><div class="hd"><b class="hb"><i></i><i></i><i></i></b><span class="t3">마켓</span>' + I.cart + '</div><div class="mnu"><span>신상품</span><span>베스트</span><span>할인</span><span>브랜드</span></div><div class="bd">' + H.lines([90, 70, 80, 60]) + '</div></div>',
      css: '$ .hd{display:flex;align-items:center;gap:10px;padding:12px 14px;color:#4e5968;position:relative;z-index:2;background:#fff}' +
        '$ .hd .t3{flex:1;color:var(--ink)}' +
        '$ .hb{width:30px;height:30px;display:flex;flex-direction:column;justify-content:center;gap:4px;padding:0 6px;border-radius:8px;transition:transform .12s,background .2s}' +
        '$ .hb i{display:block;height:2px;border-radius:2px;background:var(--ink);transition:transform .3s,opacity .2s}' +
        '$ .hb.on i:nth-child(1){transform:translateY(6px) rotate(45deg)}$ .hb.on i:nth-child(2){opacity:0}$ .hb.on i:nth-child(3){transform:translateY(-6px) rotate(-45deg)}' +
        '$ .mnu{position:absolute;left:0;right:0;top:54px;z-index:3;max-height:0;transition:max-height .35s;padding:0 14px;overflow:hidden;background:#fff;box-shadow:0 10px 16px rgba(0,0,0,.08)}$ .mnu.on{max-height:130px}' +
        '$ .mnu span{display:block;padding:6px 0;font-weight:700;font-size:12px}' +
        '$ .bd{padding:4px 14px 14px}',
      play: async S => {
        await S.tap('.hb');
        S.on('.hb'); S.on('.mnu');
        await S.w(1400);
        await S.tap('.hb');
        S.off('.hb'); S.off('.mnu');
        await S.w(500);
        S.hide();
      },
      live: S => {
        S.onTap('.hb', () => { S.tg('.hb'); S.tg('.mnu'); });
        S.onTap('.mnu span', () => { S.off('.hb'); S.off('.mnu'); });
      },
    },
  });

  T(N, {
    id: 'drawer', ko: '내비게이션 드로어', en: 'Navigation Drawer',
    ai: 'Navigation drawer',
    desc: '옆에서 서랍처럼 밀려 나오는 메뉴 패널',
    aka: ['사이드 메뉴', '사이드 드로어', '슬라이드 메뉴', '오프캔버스 메뉴', '전체 메뉴'],
    find: '왼쪽에서 나오는 메뉴 옆에서 튀어나오는 메뉴 서랍 슬라이드 메뉴',
    more: '평소에는 숨어 있는 메뉴 패널이에요. hamburger menu를 누르면 옆에서 나와요. 뒤 화면은 어둡게 덮여요. 오른쪽에서 나오는 정보 패널은 side panel이라고 해요.',
    ask: 'hamburger menu를 누르면 왼쪽에서 navigation drawer가 나오게 해 줘. 너비는 화면의 80%로 해 줘. 바깥 backdrop을 누르면 닫히게 해 줘.',
    rel: ['hamburger', 'side-sheet', 'dim'],
    parts: [
      ['.mb', 'Menu button', '메뉴 버튼', 1, 0],
      ['.dr', 'Drawer', '옆 서랍', 1, 0],
      ['.dim', 'Backdrop', '어두운 배경', .9, .5],
    ],
    demo: {
      html: '<div class="phone"><div class="stat"><span>9:41</span><span>●●●</span></div><div class="hd"><span class="mb">' + I.menu + '</span><b>홈</b></div><div class="pg">' + H.lines([90, 70, 80, 60, 75]) + '</div><div class="dim"></div><div class="dr"><div class="pf"><div class="av">홍</div><div><b>홍길동</b><div class="sm mut">내 정보</div></div></div><span>' + I.home + '홈</span><span>' + I.bookmark + '저장함</span><span>' + I.bell + '알림</span><span>' + I.sliders + '설정</span></div></div>',
      css: '$ .hd{display:flex;gap:8px;align-items:center;padding:6px 10px;font-size:12px}$ .mb{width:24px;height:24px;display:grid;place-items:center;border-radius:6px}' +
        '$ .pg{padding:4px 12px}' +
        '$ .dr{position:absolute;top:0;bottom:0;left:0;width:78%;background:#fff;z-index:6;transform:translateX(-102%);transition:transform .35s cubic-bezier(.2,.8,.2,1);padding:22px 10px 10px;box-shadow:4px 0 18px rgba(0,0,0,.15)}' +
        '$ .dr.on{transform:none}' +
        '$ .pf{display:flex;gap:8px;align-items:center;padding:0 4px 10px;border-bottom:1px solid var(--ln);margin-bottom:6px;font-size:11px}$ .pf .av{width:26px;height:26px}' +
        '$ .dr span{display:flex;gap:8px;align-items:center;padding:7px 6px;font-size:11px;font-weight:600;color:#333}$ .dr span .ic{width:14px;height:14px;color:var(--mut)}',
      play: async S => {
        await S.tap('.mb');
        S.on('.dr'); S.on('.dim');
        await S.w(1300);
        await S.tap('.dim', { x: .9, y: .5, nopress: true });
        S.off('.dr'); S.off('.dim');
        await S.w(400);
        S.hide();
      },
      live: S => {
        S.onTap('.mb', () => { S.on('.dr'); S.on('.dim'); });
        S.q('.dim').style.pointerEvents = 'auto';
        S.onTap('.dim', () => { S.off('.dr'); S.off('.dim'); });
        S.onTap('.dr span', () => { S.off('.dr'); S.off('.dim'); });
      },
    },
  });

  T(N, {
    id: 'breadcrumb', ko: '브레드크럼', en: 'Breadcrumb',
    ai: 'Breadcrumbs',
    desc: '지금 위치까지 거쳐 온 경로를 보여 주는 링크 줄',
    aka: ['빵 부스러기', '경로 표시', '위치 표시', '로케이션 바'],
    find: '홈 > 카테고리 > 상품 경로 위치 화살표로 이어진 링크 상위 폴더',
    more: '‘홈 › 패션 › 원피스’처럼 지금 위치까지의 경로를 보여 줘요. 앞 단계를 누르면 그 페이지로 돌아가요.',
    ask: '상품 상세 페이지 제목 위에 breadcrumbs를 넣어 줘. 형식은 ‘홈 › 카테고리 › 상품명’이야. 각 단계를 누르면 그 페이지로 이동하게 해 줘.',
    rel: ['lnb', 'app-bar', 'tree'],
    parts: [
      ['.bc span:nth-child(1)', 'Ancestor link', '상위 단계 링크', 0, 0],
      ['.bc span.cur', 'Current page', '현재 페이지', 1, 0],
      ['.bc span:nth-child(2)', 'Separator', '구분 기호', 0, 1],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide"><div class="bc"><span class="on">홈</span><span>패션</span><span>여성</span><span>원피스</span></div><div class="t1 mt8 tt">홈</div>' + H.lines([85, 65, 75]) + '</div>',
      css: '$ .bc{display:flex;align-items:center;font-size:11px;font-weight:600;color:var(--mut);height:18px}' +
        '$ .bc span{display:none;align-items:center}$ .bc span.on{display:inline-flex;animation:bcIn .3s}' +
        '$ .bc span+span::before{content:"›";margin:0 6px;color:#c4cad1}' +
        '$ .bc span:last-of-type.on, $ .bc span.cur{color:var(--ink)}' +
        '$ .bc span.hov{color:var(--b);text-decoration:underline}' +
        '@keyframes bcIn{from{opacity:0;transform:translateX(-6px)}}',
      play: async S => {
        const sp = S.qa('.bc span');
        for (let i = 1; i < 4; i++) {
          await S.w(650);
          sp.forEach(e => e.classList.remove('cur'));
          sp[i].classList.add('on', 'cur');
          S.txt('.tt', sp[i].textContent);
        }
        await S.w(700);
        await S.to(sp[1]);
        sp[1].classList.add('hov');
        await S.w(400);
        await S.tap(sp[1]);
        sp[1].classList.remove('hov');
        sp[2].classList.remove('on'); sp[3].classList.remove('on', 'cur'); sp[1].classList.add('cur');
        S.txt('.tt', '패션');
        await S.w(600);
        S.hide();
      },
      live: S => {
        const sp = S.qa('.bc span');
        sp.forEach(e => e.classList.add('on'));
        const cur = i => { sp.forEach((e, j) => { e.classList.toggle('on', j <= i); e.classList.toggle('cur', j === i); }); S.txt('.tt', sp[i].textContent); };
        cur(3);
        S.hoverable('.bc span', 'hov');
        S.onTap('.bc span', (e, i) => { if (i < 3) cur(i); setTimeout(() => cur(3), 1500); });
      },
    },
  });

  T(N, {
    id: 'pagination', ko: '페이지네이션', en: 'Pagination',
    ai: 'Pagination',
    desc: '긴 목록을 여러 쪽으로 나눠 번호로 넘기는 UI',
    aka: ['페이징', '쪽 번호', '페이지 번호'],
    find: '페이지 넘기기 쪽 넘기기 1 2 3 4 5 번호 다음 페이지 이전 페이지 숫자 버튼 게시판 아래',
    more: '긴 목록을 쪽으로 나눠요. 번호를 눌러 쪽을 넘겨요. 게시판과 검색 결과에서 많이 써요. 계속 이어서 불러오는 방식은 infinite scroll이라고 해요.',
    ask: '게시판 목록 아래에 pagination을 넣어 줘. 번호는 한 번에 5개를 보여 줘. 양옆에 이전/다음 화살표를 둬.',
    rel: ['infinite-scroll', 'load-more', 'table'],
    parts: [
      ['.pn span:nth-child(1)', 'Previous button', '이전 버튼', 0, 0],
      ['.pn span.on', 'Current page', '현재 페이지', 1, 0],
      ['.pn span:nth-child(4)', 'Page number', '쪽 번호', .5, 0],
      ['.pn span:last-child', 'Next button', '다음 버튼', 1, 0],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr"><div class="ls">' + H.rows([['공지사항 안내', '2026.12.01', 'c3'], ['배송 일정 변경', '2026.11.28', 'c1'], ['이벤트 당첨자', '2026.11.20', 'c2']]) + '</div><div class="pn"><span>' + I.chevL + '</span><span class="on">1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>' + I.chevR + '</span></div></div>',
      css: '$ .ls{transition:opacity .2s}$ .row{padding:5px 8px}$ .th{width:22px;height:22px}' +
        '$ .pn{display:flex;justify-content:center;gap:3px;margin-top:10px}' +
        '$ .pn span{width:24px;height:24px;border-radius:7px;display:grid;place-items:center;font-size:11px;font-weight:700;color:#4e5968;transition:all .2s}' +
        '$ .pn span .ic{width:13px;height:13px}$ .pn span.on{background:var(--ink);color:#fff}',
      play: async S => {
        const titles = [
          [['주문 취소 방법', '2026.11.18', 'c4'], ['적립금 사용 안내', '2026.11.10', 'c5'], ['교환 신청하기', '2026.11.02', 'c6']],
          [['회원 등급 안내', '2026.10.30', 'c2'], ['쿠폰 사용법', '2026.10.21', 'c1'], ['포장 옵션', '2026.10.15', 'c3']],
        ];
        for (const [n, data] of [[3, titles[0]], [4, titles[1]]]) {
          const s = '.pn span:nth-child(' + n + ')';
          await S.tap(s);
          S.off('.pn span'); S.on(s);
          S.css('.ls', { opacity: 0 }); await S.w(200);
          S.q('.ls').innerHTML = H.rows(data); S.css('.ls', { opacity: 1 });
          await S.w(700);
        }
        S.hide();
      },
      live: S => {
        const sets = [['공지사항 안내', '배송 일정 변경', '이벤트 당첨자'], ['주문 취소 방법', '적립금 사용 안내', '교환 신청하기'], ['회원 등급 안내', '쿠폰 사용법', '포장 옵션'], ['반품 절차', '영수증 발급', '선물 포장'], ['1:1 문의 안내', '앱 업데이트', '이용약관 변경']];
        const nums = S.qa('.pn span').slice(1, 6);
        let cur = 0;
        const go = i => {
          cur = Math.max(0, Math.min(4, i));
          nums.forEach((n, j) => n.classList.toggle('on', j === cur));
          S.q('.ls').innerHTML = H.rows(sets[cur].map((t, k) => [t, '2026.' + (12 - cur) + '.' + (20 - k * 7), 'c' + ((cur + k) % 6 + 1)]));
        };
        S.onTap('.pn span', (e, i) => go(i === 0 ? cur - 1 : i === 6 ? cur + 1 : i - 1));
      },
    },
  });

  T(N, {
    id: 'tabs', ko: '탭', en: 'Tabs',
    ai: 'Tabs',
    desc: '같은 화면 안에서 콘텐츠 영역을 바꿔 보는 UI',
    aka: ['탭 메뉴', '상단 탭', '탭 바(콘텐츠)'],
    find: '메뉴 위에 밑줄 이동 카테고리 전환 상단 탭 글자 아래 줄',
    more: '나란히 있는 제목을 누르면 아래 내용이 바뀌어요. 선택된 탭 아래에서 밑줄이 따라 움직이는 형태가 흔해요. 화면 맨 아래 고정 메뉴는 bottom tab bar라고 해요.',
    ask: '목록 위에 ‘추천 / 내 주변’ tabs를 넣어 줘. 선택된 탭 아래의 밑줄이 미끄러지며 이동하게 해 줘.',
    rel: ['segmented', 'tab-bar', 'chip'],
    parts: [
      ['.tbs span:nth-child(1)', 'Tab', '탭', 1, 0],
      ['.ind', 'Active indicator', '선택 표시줄', .5, 1],
      ['.ls', 'Tab panel', '탭 내용', 1, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="t1">장소를 둘러보세요</div><div class="tbs"><span class="on">추천</span><span>내 주변</span><i class="ind"></i></div><div class="ls">' + H.rows([['모노 커피', '인기 장소', 'c4'], ['포레스트 스튜디오', '새로 오픈', 'c2']]) + '</div></div>',
      css: '$ .tbs{display:flex;position:relative;margin-top:10px;border-bottom:1px solid var(--ln)}' +
        '$ .tbs span{flex:1;text-align:center;padding:8px 0;font-weight:700;color:var(--mut);transition:color .2s}$ .tbs span.on{color:var(--b)}' +
        '$ .ind{position:absolute;bottom:-1px;height:2.5px;background:var(--b);border-radius:2px;transition:left .3s,width .3s}' +
        '$ .ls{margin-top:8px;transition:opacity .2s,transform .25s}$ .ls.out{opacity:0;transform:translateX(-8px)}',
      init: S => S.place('.ind', '.tbs span:nth-child(1)', { instant: true }),
      play: async S => {
        const sets = { 2: [['동네 빵집', '320m', 'c1'], ['한강 산책로', '1.2km', 'c3']], 1: [['모노 커피', '인기 장소', 'c4'], ['포레스트 스튜디오', '새로 오픈', 'c2']] };
        for (const n of [2, 1]) {
          const s = '.tbs span:nth-child(' + n + ')';
          await S.tap(s);
          S.off('.tbs span'); S.on(s); S.place('.ind', s);
          S.on('.ls', 'out'); await S.w(200);
          S.q('.ls').innerHTML = H.rows(sets[n]); S.off('.ls', 'out');
          await S.w(1000);
        }
        S.hide();
      },
      live: S => {
        const sets = { 2: [['동네 빵집', '320m', 'c1'], ['한강 산책로', '1.2km', 'c3']], 1: [['모노 커피', '인기 장소', 'c4'], ['포레스트 스튜디오', '새로 오픈', 'c2']] };
        S.qa('.tbs span').forEach((b, i) => {
          b.style.cursor = 'pointer';
          b.addEventListener('click', () => {
            if (b.classList.contains('on')) return;
            const s = '.tbs span:nth-child(' + (i + 1) + ')';
            S.off('.tbs span'); S.on(s); S.place('.ind', s);
            S.q('.ls').innerHTML = H.rows(sets[i + 1]);
          });
        });
      },
    },
  });

  T(N, {
    id: 'segmented', ko: '세그먼트 컨트롤', en: 'Segmented Control',
    ai: 'Segmented control',
    desc: '붙어 있는 버튼 묶음에서 보기 옵션 하나를 고르는 UI',
    aka: ['세그먼티드 버튼', '토글 버튼 그룹', '스위치 탭', '알약 탭'],
    find: '알약 모양 선택 일간 주간 월간 붙어있는 버튼 보기 전환',
    more: '붙어 있는 버튼 중 하나를 골라요. 선택 표시가 고른 칸으로 미끄러져요. 같은 데이터를 다른 방식으로 볼 때 써요. 완전히 다른 내용을 오갈 때는 tabs를 써요.',
    ask: '소비 내역 그래프 위에 ‘일간 / 주간 / 월간’ segmented control을 넣어 줘. 선택하면 흰 배경이 그 칸으로 미끄러지게 해 줘.',
    rel: ['tabs', 'toggle', 'radio'],
    parts: [
      ['.sg', 'Segmented control', '묶인 버튼', 0, 0],
      ['.sg span:nth-of-type(1)', 'Segment', '선택지', .5, 0],
      ['.pill', 'Selected segment', '고른 칸', 1, 1],
    ],
    demo: {
      html: '<div class="scr"><div class="t1">소비 내역</div><div class="t2">기간별 소비를 확인해 보세요</div><div class="sg"><i class="pill"></i><span>일간</span><span class="on">주간</span><span>월간</span></div><div class="t2 mt8">선택한 기간의 소비</div><div class="big amt">780,000원</div></div>',
      css: '$ .sg{position:relative;display:flex;background:var(--bg2);border-radius:10px;padding:3px;margin-top:10px}' +
        '$ .sg span{position:relative;flex:1;text-align:center;padding:6px 0;font-weight:700;color:var(--mut);font-size:11px;transition:color .2s;z-index:1}$ .sg span.on{color:var(--ink)}' +
        '$ .pill{position:absolute;top:3px;bottom:3px;border-radius:8px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.1);transition:left .3s cubic-bezier(.3,.8,.3,1),width .3s}' +
        '$ .amt{transition:opacity .15s}',
      init: S => S.place('.pill', '.sg span:nth-of-type(2)', { instant: true }),
      play: async S => {
        for (const [n, v] of [[3, '3,120,000원'], [1, '42,500원'], [2, '780,000원']]) {
          const s = '.sg span:nth-of-type(' + n + ')';
          await S.tap(s);
          S.off('.sg span'); S.on(s); S.place('.pill', s);
          S.css('.amt', { opacity: 0 }); await S.w(150);
          S.txt('.amt', v); S.css('.amt', { opacity: 1 });
          await S.w(750);
        }
        S.hide();
      },
      live: S => {
        const V = ['42,500원', '780,000원', '3,120,000원'];
        S.onTap('.sg span', (s, i) => { S.off('.sg span'); s.classList.add('on'); S.place('.pill', s); S.txt('.amt', V[i]); });
      },
    },
  });

  T(N, {
    id: 'dropdown-menu', ko: '드롭다운 메뉴', en: 'Dropdown Menu',
    ai: 'Dropdown menu',
    desc: '버튼을 누르면 아래로 펼쳐지는 명령 목록',
    aka: ['드롭다운', '풀다운 메뉴', '메뉴 버튼'],
    find: '누르면 아래로 펼쳐지는 메뉴 화살표 버튼 목록 펼침',
    more: '버튼을 누르면 아래로 명령 목록이 펼쳐져요. 값을 고르는 select와 모양이 비슷해요. 그러나 dropdown menu는 할 일을 고르는 데 써요.',
    ask: '‘새로 만들기’ 버튼 바로 아래에 dropdown menu를 열어 줘. 항목은 문서, 폴더, 파일 업로드야.',
    rel: ['select', 'kebab', 'context-menu', 'split-button'],
    parts: [
      ['.bt', 'Trigger button', '여는 버튼', 1, 0],
      ['.dd', 'Menu', '메뉴', 1, 0],
      ['.dd span:nth-child(2)', 'Menu item', '메뉴 항목', 1, .5],
      ['.dd span:nth-child(1) .ic', 'Item icon', '항목 아이콘', 0, 0],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr" style="height:170px"><button class="btn bt">' + I.plus + '새로 만들기' + I.chevD + '</button><div class="dd"><span>' + I.file + '문서</span><span>' + I.folder + '폴더</span><span>' + I.upload + '파일 업로드</span></div></div>',
      css: '$ .bt .ic{width:14px;height:14px}$ .bt .ic:last-child{transition:transform .25s}$ .bt.on .ic:last-child{transform:rotate(180deg)}' +
        '$ .dd{position:absolute;left:14px;top:52px;width:150px;background:#fff;border-radius:12px;padding:5px;box-shadow:0 8px 24px rgba(0,0,0,.14),0 0 0 1px rgba(0,0,0,.04);transform-origin:top left;transform:scale(.92) translateY(-6px);opacity:0;transition:all .2s}' +
        '$ .dd.on{opacity:1;transform:none}' +
        '$ .dd span{display:flex;gap:8px;align-items:center;padding:7px 8px;border-radius:8px;font-weight:600;transition:background .15s}$ .dd span .ic{width:14px;height:14px;color:var(--mut)}$ .dd span.hv{background:var(--bg2)}',
      play: async S => {
        await S.tap('.bt');
        S.on('.bt'); S.on('.dd');
        for (const n of [1, 2]) {
          await S.to('.dd span:nth-child(' + n + ')', { x: .4 });
          S.off('.dd span', 'hv'); S.on('.dd span:nth-child(' + n + ')', 'hv');
          await S.w(350);
        }
        await S.tap('.dd span:nth-child(2)');
        S.off('.dd'); S.off('.bt');
        await S.w(500); S.hide();
      },
      live: S => {
        S.onTap('.bt', () => { S.tg('.bt'); S.tg('.dd'); });
        S.hoverable('.dd span', 'hv');
        S.onTap('.dd span', () => { S.off('.dd'); S.off('.bt'); });
        S.root.addEventListener('click', () => { S.off('.dd'); S.off('.bt'); });
      },
    },
  });

  T(N, {
    id: 'megamenu', ko: '메가 메뉴', en: 'Mega Menu',
    ai: 'Mega menu',
    desc: '상단 메뉴에 올리면 큰 판 전체에 하위 메뉴가 펼쳐짐',
    aka: ['전체 메뉴', '풀다운 메가 메뉴', '카테고리 메뉴'],
    find: '마우스 올리면 큰 메뉴판 여러 열 하위 카테고리 쇼핑몰 카테고리',
    more: '상단 메뉴에 마우스를 올리면 넓은 패널이 내려와요. 패널 안에 하위 메뉴가 여러 열로 있어요. 하위 메뉴가 많은 쇼핑몰에서 많이 써요.',
    ask: 'top navigation bar의 ‘카테고리’에 마우스를 올리면 mega menu가 내려오게 해 줘. 화면 폭 전체를 쓰고, 패션, 뷰티, 리빙 세 열로 나눠 줘.',
    rel: ['gnb', 'dropdown-menu'],
    parts: [
      ['.ct', 'Trigger', '여는 메뉴', .5, 0],
      ['.mm', 'Mega menu panel', '큰 메뉴 판', 1, 0],
      ['.mm div:nth-child(2) b', 'Column heading', '열 제목', 1, 0],
      ['.mm div:nth-child(2) span:nth-of-type(1)', 'Link', '링크', 1, .5],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="padding:0;height:170px"><div class="hd"><div class="lg"></div><span class="ct">카테고리</span><span>브랜드</span><span>이벤트</span></div><div class="mm"><div><b>패션</b><span>아우터</span><span>상의</span><span>하의</span></div><div><b>뷰티</b><span>스킨케어</span><span>메이크업</span><span>향수</span></div><div><b>리빙</b><span>가구</span><span>조명</span><span>주방</span></div></div><div class="bd">' + H.lines([90, 70, 80]) + '</div></div>',
      css: '$ .hd{display:flex;gap:14px;align-items:center;padding:11px 14px;border-bottom:1px solid var(--ln);font-weight:700;font-size:11px;color:var(--mut)}' +
        '$ .lg{width:16px;height:16px;border-radius:5px;background:var(--b)}$ .hd span.on{color:var(--b)}' +
        '$ .mm{position:absolute;left:0;right:0;top:41px;background:#fff;display:flex;gap:6px;padding:12px 14px;box-shadow:0 10px 18px rgba(0,0,0,.1);clip-path:inset(0 0 100% 0);transition:clip-path .3s;z-index:3}' +
        '$ .mm.on{clip-path:inset(0 0 -20px 0)}' +
        '$ .mm div{flex:1;display:flex;flex-direction:column;gap:5px;font-size:11px;color:#4e5968}$ .mm b{color:var(--ink);font-size:12px}' +
        '$ .bd{padding:12px 14px}',
      play: async S => {
        await S.to('.ct');
        S.on('.ct'); S.on('.mm');
        await S.w(500);
        await S.to('.mm div:nth-child(2) span:nth-of-type(2)', { d: 600 });
        await S.w(600);
        await S.to('.bd', { y: 1.4 });
        S.off('.ct'); S.off('.mm');
        await S.w(400); S.hide();
      },
      live: S => {
        const ct = S.q('.ct'), mm = S.q('.mm');
        let t;
        const open = () => { clearTimeout(t); ct.classList.add('on'); mm.classList.add('on'); };
        const close = () => { t = setTimeout(() => { ct.classList.remove('on'); mm.classList.remove('on'); }, 200); };
        [ct, mm].forEach(e => { e.addEventListener('pointerenter', open); e.addEventListener('pointerleave', close); });
        S.qa('.mm span').forEach(s => { s.style.cursor = 'pointer'; s.addEventListener('pointerenter', () => s.style.color = 'var(--b)'); s.addEventListener('pointerleave', () => s.style.color = ''); });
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
    id: 'step-indicator', ko: '스텝 인디케이터', en: 'Stepper / Step Indicator',
    ai: 'Stepper',
    desc: '여러 단계 중 지금 몇 번째 단계인지 보여 주는 표시',
    aka: ['스테퍼', '진행 단계', '프로그레스 스텝', '단계 표시', '위저드 단계'],
    find: '1단계 2단계 3단계 동그라미 숫자 선으로 연결 결제 단계 회원가입 단계',
    more: '여러 단계 중 지금 몇 번째인지 보여 줘요. 끝난 단계는 체크 표시, 현재 단계는 강조색으로 보여 줘요. 회원가입과 결제 과정에서 많이 써요. 숫자를 올리고 내리는 quantity stepper와는 달라요.',
    ask: '결제 화면 위에 3단계 stepper를 넣어 줘. 단계는 ‘정보 입력 → 결제 → 완료’야. 끝난 단계는 체크 표시로 바꿔 줘.',
    rel: ['progress-bar', 'onboarding', 'quantity-stepper'],
    parts: [
      ['.st:nth-child(1) i', 'Step marker', '단계 번호', 0, 0],
      ['.st:nth-child(1) span', 'Step label', '단계 이름', 1, 1],
      ['.ln', 'Connector', '연결선', .5, 0],
      ['.st.on i', 'Current step', '지금 단계', 1, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="sp"><div class="st on"><i>1</i><span>정보 입력</span></div><div class="ln"><b></b></div><div class="st"><i>2</i><span>결제</span></div><div class="ln"><b></b></div><div class="st"><i>3</i><span>완료</span></div></div><div class="bd">' + H.lines([90, 65]) + '</div><button class="btn full nx">다음</button></div>',
      css: '$ .sp{display:flex;align-items:flex-start}$ .st{display:flex;flex-direction:column;align-items:center;gap:4px;width:54px;font-size:10px;font-weight:700;color:var(--mut)}' +
        '$ .st i{font-style:normal;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--bg2);color:var(--mut);transition:all .3s;font-size:11px}' +
        '$ .st.on{color:var(--ink)}$ .st.on i{background:var(--b);color:#fff;box-shadow:0 0 0 4px var(--b2)}$ .st.ok i{background:var(--b);color:#fff;box-shadow:none}$ .st.ok{color:var(--ink)}' +
        '$ .ln{flex:1;height:3px;border-radius:2px;background:var(--ln);margin-top:11px;overflow:hidden}$ .ln b{display:block;height:100%;width:0;background:var(--b);transition:width .4s}$ .ln.on b{width:100%}' +
        '$ .bd{margin:6px 0 12px}',
      play: async S => {
        const st = S.qa('.st'), ln = S.qa('.ln');
        for (let i = 0; i < 2; i++) {
          await S.tap('.nx');
          st[i].classList.remove('on'); st[i].classList.add('ok'); st[i].querySelector('i').innerHTML = I.check;
          ln[i].classList.add('on');
          await S.w(350);
          st[i + 1].classList.add('on');
          if (i === 1) S.txt('.nx', '완료');
          await S.w(700);
        }
        S.hide();
      },
      live: S => {
        const st = S.qa('.st'), ln = S.qa('.ln');
        let i = 0;
        S.onTap('.nx', () => {
          if (i >= 2) {
            i = 0;
            st.forEach((s, j) => { s.className = 'st' + (j === 0 ? ' on' : ''); s.querySelector('i').textContent = j + 1; });
            ln.forEach(l => l.classList.remove('on')); S.txt('.nx', '다음'); return;
          }
          st[i].classList.remove('on'); st[i].classList.add('ok'); st[i].querySelector('i').innerHTML = I.check;
          ln[i].classList.add('on'); i++;
          st[i].classList.add('on');
          S.txt('.nx', i === 2 ? '처음으로' : '다음');
        });
      },
    },
  });

  T(N, {
    id: 'scrollspy', ko: '목차 하이라이트', en: 'Table of Contents / Scrollspy',
    ai: 'Scrollspy table of contents',
    desc: '스크롤 위치에 맞춰 옆 목차의 현재 항목이 강조됨',
    aka: ['스크롤스파이', '목차', 'TOC', '앵커 메뉴', '플로팅 목차'],
    find: '옆에 목차 읽는 위치 표시 스크롤 따라 목차 강조 문서 목차',
    more: '긴 글 옆에 목차가 고정돼요. 지금 읽는 섹션이 목차에서 자동으로 강조돼요. 목차를 누르면 그 섹션으로 이동해요.',
    ask: '긴 글 오른쪽에 scrollspy table of contents를 고정해 줘. 스크롤하면 지금 읽는 섹션을 목차에서 진하게 표시해 줘.',
    rel: ['sticky-header', 'scroll-progress', 'link'],
    demo: {
      html: '<div class="scr wide" style="padding:0;height:170px;display:flex"><div class="art"><div class="ct"><div class="h">1. 시작하기</div>' + H.lines([95, 80, 90, 60]) + '<div class="h">2. 설치</div>' + H.lines([90, 85, 70, 92]) + '<div class="h">3. 사용법</div>' + H.lines([88, 76, 94, 66, 80]) + '</div></div><div class="toc"><b>목차</b><span class="on">시작하기</span><span>설치</span><span>사용법</span></div></div>',
      css: '$ .art{flex:1;overflow:hidden;padding:12px 12px 0;border-right:1px solid var(--ln)}$ .h{font-weight:800;font-size:12px;margin:12px 0 2px}$ .h:first-child{margin-top:0}' +
        '$ .toc{width:86px;padding:12px 10px;display:flex;flex-direction:column;gap:6px;font-size:10px}$ .toc b{font-size:10px;color:var(--mut)}' +
        '$ .toc span{color:var(--mut);font-weight:600;padding-left:7px;border-left:2px solid transparent;transition:all .2s}$ .toc span.on{color:var(--b);border-color:var(--b)}',
      play: async S => {
        const ct = S.q('.ct'), tocs = S.qa('.toc span'), hs = S.qa('.h');
        const tops = hs.map(h => h.offsetTop - hs[0].offsetTop);
        await S.to('.art', { y: .7 });
        S.down();
        let y = 0;
        const go = async to => {
          const y0 = y;
          await S.anim(1100, t => {
            y = y0 + (to - y0) * t;
            ct.style.transform = 'translateY(' + -y + 'px)';
            let k = 0; tops.forEach((tp, i) => { if (y >= tp - 20) k = i; });
            tocs.forEach((e, i) => e.classList.toggle('on', i === k));
          });
        };
        S.down(false);
        await go(tops[1]); await S.w(500);
        await go(tops[2]); await S.w(700);
        await S.tap(tocs[0]);
        await go(0);
        S.hide();
      },
    },
  });

  T(N, {
    id: 'kebab', ko: '케밥 메뉴', en: 'Kebab Menu (⋮)',
    ai: 'Kebab menu',
    desc: '세로 점 세 개 아이콘, 누르면 추가 옵션이 나옴',
    aka: ['더보기 버튼', '세로 점 세 개', '오버플로 메뉴', '⋮ 버튼', '옵션 메뉴'],
    find: '점 세 개 세로 점3개 더보기 아이콘 ⋮ 옵션 버튼',
    more: '세로 점 세 개(⋮) 버튼이에요. 누르면 수정, 삭제 같은 추가 옵션이 나와요. 점이 가로로 있으면 meatball menu라고 해요.',
    ask: '댓글마다 오른쪽 끝에 kebab menu(⋮)를 넣어 줘. 누르면 수정과 삭제가 있는 작은 메뉴를 열어 줘.',
    rel: ['meatball', 'dropdown-menu', 'hamburger', 'action-sheet'],
    parts: [
      ['.kb', 'Kebab button (⋮)', '세로 점 세 개 버튼', 1, 0],
      ['.pm', 'Overflow menu', '숨은 메뉴', 1, 0],
    ],
    demo: {
      html: '<div class="scr" style="height:170px"><div class="cm"><div class="av a3">민</div><div class="grow"><div class="t3">민지</div><div class="sm mut">사진 너무 예뻐요!</div></div><span class="kb">' + I.moreV + '</span></div><div class="cm mt8"><div class="av a2">준</div><div class="grow"><div class="t3">준호</div><div class="sm mut">저도 가 보고 싶네요</div></div><span class="kb">' + I.moreV + '</span></div><div class="pm"><span>' + I.edit + '수정</span><span class="rd">' + I.trash + '삭제</span></div></div>',
      css: '$ .cm{display:flex;gap:8px;align-items:center}$ .kb{width:26px;height:26px;display:grid;place-items:center;border-radius:50%;color:#4e5968;transition:background .2s,transform .12s}$ .kb.on{background:var(--bg2)}' +
        '$ .pm{position:absolute;right:16px;top:44px;width:104px;background:#fff;border-radius:11px;padding:4px;box-shadow:0 8px 22px rgba(0,0,0,.15),0 0 0 1px rgba(0,0,0,.04);transform-origin:top right;transform:scale(.85);opacity:0;transition:all .18s}' +
        '$ .pm.on{opacity:1;transform:none}$ .pm span{display:flex;gap:7px;align-items:center;padding:7px;font-weight:600;border-radius:7px}$ .pm .ic{width:13px;height:13px}$ .rd{color:var(--red)}',
      play: async S => {
        await S.tap('.kb');
        S.on('.kb'); S.on('.pm');
        await S.w(1300);
        await S.tap('.pm span:nth-child(1)');
        S.off('.pm'); S.off('.kb');
        await S.w(400); S.hide();
      },
      live: S => {
        S.onTap('.kb', k => { const on = !S.q('.pm').classList.contains('on'); S.off('.kb'); S.q('.pm').classList.toggle('on', on); k.classList.toggle('on', on); });
        S.onTap('.pm span', () => { S.off('.pm'); S.off('.kb'); });
        S.root.addEventListener('click', () => { S.off('.pm'); S.off('.kb'); });
      },
    },
  });

  T(N, {
    id: 'meatball', ko: '미트볼 메뉴', en: 'Meatball Menu (⋯)',
    ai: 'Meatball menu',
    desc: '가로 점 세 개 아이콘, 누르면 추가 옵션이 나옴',
    aka: ['가로 점 세 개', '더보기', '⋯ 버튼', '오버플로 메뉴'],
    find: '점 세 개 가로 점3개 ... 더보기 아이콘 게시물 옵션',
    more: '가로 점 세 개(⋯) 버튼이에요. 역할은 kebab menu와 같아요. 카드 오른쪽 위와 iOS 앱에서 자주 보여요.',
    ask: '게시물 카드 오른쪽 위에 meatball menu(⋯)를 넣어 줘. 누르면 공유, 저장, 신고 옵션을 보여 줘.',
    rel: ['kebab', 'action-sheet', 'popover'],
    parts: [
      ['.mb', 'Meatball button (⋯)', '가로 점 세 개 버튼', 1, 0],
      ['.pm', 'Overflow menu', '숨은 메뉴', 1, 0],
    ],
    demo: {
      html: '<div class="scr" style="height:174px"><div class="hstack"><div class="av a5">하</div><div class="grow"><div class="t3">하늘사진관</div><div class="sm mut">2시간 전</div></div><span class="mb">' + I.moreH + '</span></div><div class="im c3"></div><div class="pm"><span>' + I.share + '공유</span><span>' + I.bookmark + '저장</span><span class="rd">' + I.alert + '신고</span></div></div>',
      css: '$ .mb{width:28px;height:28px;display:grid;place-items:center;border-radius:50%;color:#4e5968;transition:background .2s,transform .12s}$ .mb.on{background:var(--bg2)}' +
        '$ .im{height:90px;border-radius:12px;margin-top:10px}' +
        '$ .pm{position:absolute;right:14px;top:46px;width:100px;background:#fff;border-radius:11px;padding:4px;box-shadow:0 8px 22px rgba(0,0,0,.15),0 0 0 1px rgba(0,0,0,.04);transform-origin:top right;transform:scale(.85);opacity:0;transition:all .18s}' +
        '$ .pm.on{opacity:1;transform:none}$ .pm span{display:flex;gap:7px;align-items:center;padding:6px 7px;font-weight:600;border-radius:7px}$ .pm .ic{width:13px;height:13px}$ .rd{color:var(--red)}',
      play: async S => {
        await S.tap('.mb');
        S.on('.mb'); S.on('.pm');
        await S.w(1300);
        await S.tap('.pm span:nth-child(2)');
        S.off('.pm'); S.off('.mb');
        await S.w(400); S.hide();
      },
      live: S => {
        S.onTap('.mb', () => { S.tg('.mb'); S.tg('.pm'); });
        S.onTap('.pm span', () => { S.off('.pm'); S.off('.mb'); });
        S.root.addEventListener('click', () => { S.off('.pm'); S.off('.mb'); });
      },
    },
  });

  T(N, {
    id: 'context-menu', ko: '컨텍스트 메뉴', en: 'Context Menu',
    ai: 'Context menu',
    desc: '오른쪽 클릭이나 길게 누른 자리에 뜨는 메뉴',
    aka: ['우클릭 메뉴', '오른쪽 클릭 메뉴', '바로가기 메뉴', '팝업 메뉴'],
    find: '오른쪽 클릭 우클릭 마우스 오른쪽 버튼 메뉴 길게 누르면 나오는 메뉴',
    more: '누른 대상에 맞는 명령만 보여 주는 메뉴예요. 데스크톱에서는 오른쪽 클릭으로, 모바일에서는 길게 눌러서 열어요.',
    ask: '파일 아이콘을 오른쪽 클릭하면 마우스 위치에 context menu를 열어 줘. 항목은 열기, 이름 바꾸기, 삭제야.',
    rel: ['long-press', 'dropdown-menu', 'kebab'],
    parts: [
      ['.f:nth-child(2)', 'Target item', '우클릭한 항목', 0, 0],
      ['.cx', 'Context menu', '우클릭 메뉴', 1, 0, S => { const f = S.qa('.f')[1], p = S.pt(f, .5, .4), o = S.pt('.scr', 0, 0); f.classList.add('on'); S.css('.cx', { left: p.x - o.x + 2 + 'px', top: p.y - o.y + 4 + 'px' }); S.on('.cx'); }],
      ['.cx i', 'Separator', '구분선', 1, .5, S => { const f = S.qa('.f')[1], p = S.pt(f, .5, .4), o = S.pt('.scr', 0, 0); f.classList.add('on'); S.css('.cx', { left: p.x - o.x + 2 + 'px', top: p.y - o.y + 4 + 'px' }); S.on('.cx'); }],
      ['.cx .rd', 'Destructive action', '위험한 동작', 1, .5, S => { const f = S.qa('.f')[1], p = S.pt(f, .5, .4), o = S.pt('.scr', 0, 0); f.classList.add('on'); S.css('.cx', { left: p.x - o.x + 2 + 'px', top: p.y - o.y + 4 + 'px' }); S.on('.cx'); }],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="height:170px"><div class="fs"><div class="f"><span>' + I.folder + '</span>사진</div><div class="f"><span>' + I.file + '</span>기획서</div><div class="f"><span>' + I.image + '</span>로고</div><div class="f"><span>' + I.file + '</span>메모</div></div><div class="rc">우클릭</div><div class="cx"><span>열기</span><span>이름 바꾸기</span><span>복사</span><i></i><span class="rd">삭제</span></div></div>',
      css: '$ .fs{display:flex;gap:10px;flex-wrap:wrap}$ .f{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:10px;width:52px;padding:6px 0;border-radius:8px;transition:background .2s}' +
        '$ .f span{color:var(--b)}$ .f span .ic{width:26px;height:26px;stroke-width:1.6}$ .f.on{background:var(--b2)}' +
        '$ .rc{position:absolute;font-size:9px;font-weight:800;background:var(--ink);color:#fff;border-radius:5px;padding:2px 5px;opacity:0;transition:opacity .2s;z-index:6}$ .rc.on{opacity:1}' +
        '$ .cx{position:absolute;width:112px;background:#fff;border-radius:9px;padding:4px;box-shadow:0 8px 24px rgba(0,0,0,.16),0 0 0 1px rgba(0,0,0,.05);opacity:0;transform:scale(.95);transform-origin:top left;transition:opacity .15s,transform .15s;z-index:4}' +
        '$ .cx.on{opacity:1;transform:none}$ .cx span{display:block;padding:5px 8px;font-size:11px;border-radius:5px}$ .cx span.hv{background:var(--b);color:#fff}$ .cx i{display:block;height:1px;background:var(--ln);margin:3px 4px}$ .rd{color:var(--red)}',
      play: async S => {
        const f = S.qa('.f')[1];
        await S.to(f, { y: .4 });
        const p = S.pt(f, .5, .4), o = S.pt('.scr', 0, 0);
        p.x -= o.x; p.y -= o.y;
        S.css('.rc', { left: p.x + 12 + 'px', top: p.y - 22 + 'px' }); S.on('.rc');
        await S.tap(null);
        f.classList.add('on');
        S.css('.cx', { left: p.x + 2 + 'px', top: p.y + 4 + 'px' }); S.on('.cx');
        await S.w(400); S.off('.rc');
        for (const n of [2, 3]) {
          await S.to('.cx span:nth-of-type(' + n + ')', { x: .3, d: 300 });
          S.off('.cx span', 'hv'); S.on('.cx span:nth-of-type(' + n + ')', 'hv');
          await S.w(350);
        }
        await S.tap('.cx span:nth-of-type(2)');
        S.off('.cx'); f.classList.remove('on');
        await S.w(400); S.hide();
      },
      live: S => {
        const cx = S.q('.cx');
        S.qa('.f').forEach(f => f.addEventListener('contextmenu', e => {
          e.preventDefault();
          const R = S.q('.scr').getBoundingClientRect();
          S.off('.f'); f.classList.add('on');
          cx.style.left = Math.min(e.clientX - R.left, R.width - 118) + 'px'; cx.style.top = Math.min(e.clientY - R.top, R.height - 110) + 'px';
          cx.classList.add('on');
        }));
        S.hoverable('.cx span', 'hv');
        const close = () => { cx.classList.remove('on'); S.off('.f'); };
        S.onTap('.cx span', close);
        S.root.addEventListener('click', close);
        S.txt('.rc', '오른쪽 클릭'); S.on('.rc'); S.css('.rc', { left: '14px', top: 'auto', bottom: '10px' });
      },
    },
  });

  T(N, {
    id: 'command-palette', ko: '커맨드 팔레트', en: 'Command Palette',
    ai: 'Command palette',
    desc: '단축키로 띄워 검색하듯 기능을 실행하는 창',
    aka: ['⌘K 메뉴', '명령 팔레트', '퀵 오픈', '스포트라이트 검색'],
    find: '단축키 검색창 명령 실행 cmd k 컨트롤 k 빠른 실행',
    more: '단축키(⌘K 또는 Ctrl+K)를 누르면 화면 가운데에 검색창이 떠요. 기능 이름을 입력해 바로 실행해요. VS Code, Notion, Slack에서 써요.',
    ask: 'Ctrl+K(Mac은 ⌘K)를 누르면 화면 중앙에 command palette를 열어 줘. 입력한 글자에 맞춰 명령 목록을 걸러 줘.',
    rel: ['search-bar', 'autocomplete', 'modal'],
    parts: [
      ['.cp', 'Command palette', '명령 창', 1, 0],
      ['.ip', 'Search input', '검색칸', 1, .5],
      ['.ls span.sel', 'Highlighted command', '고른 명령', 1, .5],
      ['.dim', 'Backdrop', '어두운 배경', .05, .95],
    ],
    demo: {
      html: '<div class="scr wide" style="height:174px;padding:12px">' + H.lines([60, 90, 75, 85, 70, 80]) + '<div class="kk"><kbd>⌘</kbd><kbd>K</kbd></div><div class="dim"></div><div class="cp"><div class="ip">' + I.search + '<span class="tx caret"></span><span class="ph">명령어 검색</span></div><div class="ls"><span data-k="새 문서 만들기">' + I.file + '새 문서 만들기</span><span data-k="설정 열기">' + I.sliders + '설정 열기</span><span data-k="설정: 테마 바꾸기">' + I.moon + '설정: 테마 바꾸기</span><span data-k="공유 링크 복사">' + I.link + '공유 링크 복사</span></div></div></div>',
      css: '$ .kk{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(.9);display:flex;gap:4px;opacity:0;transition:all .2s;z-index:7}$ .kk.on{opacity:1;transform:translate(-50%,-50%) scale(1)}' +
        '$ kbd{font:800 15px/1 inherit;background:#fff;border-radius:8px;padding:9px 12px;box-shadow:0 3px 0 #c9ced6,0 0 0 1px #d1d6db;transition:transform .1s}$ kbd.p{transform:translateY(2px);box-shadow:0 1px 0 #c9ced6,0 0 0 1px #d1d6db}' +
        '$ .dim{border-radius:16px}' +
        '$ .cp{position:absolute;left:10%;right:10%;top:12px;background:#fff;border-radius:12px;box-shadow:0 14px 34px rgba(0,0,0,.25);z-index:6;opacity:0;transform:translateY(-8px) scale(.97);transition:all .2s;overflow:hidden}$ .cp.on{opacity:1;transform:none}' +
        '$ .ip{display:flex;align-items:center;gap:6px;padding:9px 10px;border-bottom:1px solid var(--ln);font-size:12px}$ .ip .ic{color:var(--mut);width:14px;height:14px}$ .tx:not(:empty)+.ph{display:none}' +
        '$ .ls{padding:4px}$ .ls span{display:flex;align-items:center;gap:7px;padding:6px 7px;border-radius:7px;font-size:11px;font-weight:600}$ .ls .ic{width:13px;height:13px;color:var(--mut)}' +
        '$ .ls span.hide{display:none}$ .ls span.sel{background:var(--b2);color:var(--b)}$ .ls span.sel .ic{color:var(--b)}',
      play: async S => {
        S.on('.kk'); await S.w(500);
        S.on('kbd:first-child', 'p'); await S.w(200); S.on('kbd:last-child', 'p'); await S.w(250);
        S.off('kbd', 'p'); await S.w(150); S.off('.kk');
        S.on('.dim'); S.on('.cp'); S.on('.ls span:first-child', 'sel');
        await S.w(600);
        const tx = S.q('.tx');
        for (const ch of '설정') {
          tx.textContent += ch;
          S.qa('.ls span').forEach(e => e.classList.toggle('hide', !e.dataset.k.includes(tx.textContent)));
          S.off('.ls span', 'sel');
          const first = S.qa('.ls span').find(e => !e.classList.contains('hide'));
          if (first) first.classList.add('sel');
          await S.w(300);
        }
        await S.w(500);
        S.off('.ls span', 'sel'); S.on('.ls span:nth-child(3)', 'sel');
        await S.w(700);
        S.off('.cp'); S.off('.dim');
      },
      live: S => {
        const open = () => { S.on('.dim'); S.on('.cp'); S.off('.kk'); setTimeout(() => inp.focus(), 50); };
        const filter = v => {
          S.qa('.ls span').forEach(e => e.classList.toggle('hide', !e.dataset.k.includes(v)));
          S.off('.ls span', 'sel');
          const f = S.qa('.ls span').find(e => !e.classList.contains('hide')); if (f) f.classList.add('sel');
        };
        const inp = S.input('.ip', '.tx', { keep: true, on: filter });
        inp.addEventListener('keydown', e => {
          const vis = S.qa('.ls span').filter(x => !x.classList.contains('hide'));
          let i = vis.findIndex(x => x.classList.contains('sel'));
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); i = (i + (e.key === 'ArrowDown' ? 1 : -1) + vis.length) % vis.length; S.off('.ls span', 'sel'); vis[i].classList.add('sel'); }
          if (e.key === 'Escape') { S.off('.cp'); S.off('.dim'); S.on('.kk'); }
          if (e.key === 'Enter') { S.off('.cp'); S.off('.dim'); S.on('.kk'); }
        });
        S.onTap('.ls span', () => { S.off('.cp'); S.off('.dim'); S.on('.kk'); });
        S.on('.kk'); S.onTap('.kk', open);
        S.root.tabIndex = -1;
        S.root.addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); } });
        filter('');
      },
    },
  });

  T(N, {
    id: 'back-to-top', ko: '맨 위로 버튼', en: 'Back to Top Button',
    ai: 'Back-to-top button',
    desc: '많이 내려가면 나타나 누르면 맨 위로 올려 주는 버튼',
    aka: ['TOP 버튼', '탑 버튼', '스크롤 탑 버튼', '위로 가기'],
    find: '위로 화살표 버튼 맨위로 스크롤 올리기 오른쪽 아래 동그란 버튼 top',
    more: '스크롤을 많이 내리면 오른쪽 아래에 나타나요. 누르면 페이지 맨 위로 부드럽게 이동해요. 맨 위에 도착하면 다시 사라져요.',
    ask: '페이지를 한 화면 이상 내리면 오른쪽 아래에 back-to-top button을 보여 줘. 누르면 맨 위로 부드럽게 스크롤해 줘.',
    rel: ['fab', 'infinite-scroll', 'scroll-progress'],
    parts: [
      ['.tp', 'Back-to-top button', '맨 위로 버튼', 0, 0],
      ['.ct', 'Scrolling content', '스크롤되는 내용', 1, 0],
    ],
    demo: {
      html: '<div class="phone"><div class="ct"><div class="t1" style="padding:4px 4px 6px">쇼핑</div>' + H.rows([['겨울 코트', '89,000원', 'c6'], ['목도리', '19,000원', 'c1'], ['장갑', '15,000원', 'c3'], ['니트', '39,000원', 'c4'], ['부츠', '79,000원', 'c5'], ['모자', '22,000원', 'c2'], ['양말', '7,000원', 'c1'], ['가방', '59,000원', 'c3'], ['벨트', '25,000원', 'c6']]) + '</div><span class="tp">' + I.arrowUp + '</span></div>',
      css: '$ .ct{padding:14px 8px 8px}$ .row{padding:5px 6px}$ .th{width:22px;height:22px}' +
        '$ .tp{position:absolute;right:10px;bottom:12px;width:30px;height:30px;border-radius:50%;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.18),0 0 0 1px rgba(0,0,0,.04);display:grid;place-items:center;opacity:0;transform:translateY(10px);transition:opacity .25s,transform .25s;z-index:3}' +
        '$ .tp.on{opacity:1;transform:none}$ .tp .ic{width:14px;height:14px}$ .tp.pressed{transform:scale(.9)}',
      play: async S => {
        const ct = S.q('.ct');
        await S.to('.phone', { y: .6 });
        await S.drag(0, -50, 900, t => { ct.style.transform = 'translateY(' + (-200 * t) + 'px)'; if (t > .4) S.on('.tp'); }, 'out');
        await S.w(600);
        await S.tap('.tp');
        await S.anim(700, t => ct.style.transform = 'translateY(' + (-200 + 200 * t) + 'px)');
        S.off('.tp');
        await S.w(300); S.hide();
      },
      live: S => {
        let y = 0;
        const ct = S.q('.ct');
        const set = v => { y = Math.max(-260, Math.min(0, v)); ct.style.transform = 'translateY(' + y + 'px)'; S.q('.tp').classList.toggle('on', y < -60); };
        S.scrollable('.phone', dy => { ct.style.transition = ''; set(y - dy); });
        S.onTap('.tp', () => { ct.style.transition = 'transform .6s cubic-bezier(.3,.7,.2,1)'; set(0); });
        S.pressable('.tp');
      },
    },
  });

  T(N, {
    id: 'infinite-scroll', ko: '무한 스크롤', en: 'Infinite Scroll',
    ai: 'Infinite scroll',
    desc: '끝까지 내리면 다음 내용이 자동으로 이어 붙는 방식',
    aka: ['인피니트 스크롤', '자동 불러오기', '끝없는 스크롤'],
    find: '계속 내려도 끝이 없음 자동으로 더 불러옴 피드 스크롤 로딩',
    more: '목록 끝에 닿으면 다음 내용을 자동으로 불러와 붙여요. SNS 피드에서 흔해요. 버튼을 눌러 더 불러오는 방식은 load more button이라고 해요.',
    ask: '상품 목록을 infinite scroll로 바꿔 줘. 목록 끝에 가까워지면 spinner를 보여 줘. 그다음 상품 20개를 이어서 불러와 줘.',
    rel: ['load-more', 'pagination', 'spinner', 'pull-to-refresh'],
    parts: [
      ['.ls', 'Feed', '목록', 1, 0],
      ['.ld', 'Loading indicator', '불러오는 중 표시', 1, .5, S => { const ct = S.q('.ct'), ph = S.q('.phone'); ct.style.transform = 'translateY(' + -Math.max(0, ct.offsetHeight - ph.clientHeight + 10) + 'px)'; }],
    ],
    demo: {
      html: '<div class="phone"><div class="ct"><div class="ls">' + H.rows([['게시물 1', '', 'c1'], ['게시물 2', '', 'c2'], ['게시물 3', '', 'c3'], ['게시물 4', '', 'c4'], ['게시물 5', '', 'c5']]) + '</div><div class="ld"><div class="spin"></div></div></div></div>',
      css: '$ .ct{padding:14px 8px 8px}$ .row{padding:6px;height:34px}$ .th{width:22px;height:22px}' +
        '$ .ld{display:grid;place-items:center;height:34px}$ .row.nw{animation:isIn .35s}@keyframes isIn{from{opacity:0;transform:translateY(8px)}}',
      play: async S => {
        const ct = S.q('.ct'), ls = S.q('.ls');
        let y = 0, n = 5;
        await S.to('.phone', { y: .7 });
        for (let k = 0; k < 2; k++) {
          const y0 = y, y1 = y + 120;
          await S.drag(0, -40, 800, t => { y = y0 + (y1 - y0) * t; ct.style.transform = 'translateY(' + -y + 'px)'; }, 'out');
          await S.w(800);
          const tmp = document.createElement('div');
          tmp.innerHTML = H.rows([['게시물 ' + (++n), '', 'c6'], ['게시물 ' + (++n), '', 'c' + (k + 1)], ['게시물 ' + (++n), '', 'c4']]);
          Array.from(tmp.children).forEach(r => { r.classList.add('nw'); ls.appendChild(r); });
          await S.w(300);
          await S.toXY(S._px, S._py + 40, 300);
        }
        S.hide();
      },
      live: S => {
        const ct = S.q('.ct'), ls = S.q('.ls'), ph = S.q('.phone');
        let y = 0, n = 5, busy = false;
        S.scrollable('.phone', dy => {
          const max = ct.offsetHeight - ph.clientHeight + 10;
          y = Math.max(0, Math.min(max, y + dy)); ct.style.transform = 'translateY(' + -y + 'px)';
          if (y > max - 20 && !busy && n < 30) {
            busy = true;
            setTimeout(() => {
              const tmp = document.createElement('div');
              tmp.innerHTML = H.rows([1, 2, 3].map(k => ['게시물 ' + (n + k), '', 'c' + ((n + k) % 6 + 1)]));
              Array.from(tmp.children).forEach(r => { r.classList.add('nw'); ls.appendChild(r); });
              n += 3; busy = false;
            }, 700);
          }
        });
      },
    },
  });

  T(N, {
    id: 'load-more', ko: '더 보기 버튼', en: 'Load More Button',
    ai: 'Load more button',
    desc: '누를 때마다 다음 내용을 목록 아래에 이어 붙이는 버튼',
    aka: ['더보기', '목록 더 보기', 'See more'],
    find: '더보기 버튼 누르면 아래 목록이 늘어남 펼치기 더 불러오기',
    more: '누를 때마다 다음 내용을 목록 아래에 붙여요. infinite scroll과 달리 사용자가 원할 때만 불러와요. 남은 개수를 함께 보여 주기도 해요.',
    ask: '리뷰 목록은 처음에 3개만 보여 줘. 아래에 load more button을 넣어 줘. 누를 때마다 리뷰 3개를 더 불러와 줘.',
    rel: ['infinite-scroll', 'pagination', 'read-more'],
    parts: [
      ['.lm', 'Load more button', '더 보기 버튼', 1, 0],
      ['.lm .sm', 'Progress count', '본 개수', 1, 1],
      ['.ls', 'Loaded items', '불러온 목록', 1, 0],
    ],
    demo: {
      html: '<div class="scr" style="height:180px"><div class="ct"><div class="t3" style="margin-bottom:6px">리뷰 12개</div><div class="ls">' + H.rows([['배송 빨라요', '★★★★★', 'c1'], ['색이 예뻐요', '★★★★☆', 'c2']]) + '</div><button class="btn gr full mt8 lm">더 보기 <span class="sm">(2/12)</span></button></div></div>',
      css: '$ .row{padding:5px 7px}$ .th{width:20px;height:20px}$ .ct{transition:transform .4s}$ .row.nw{animation:lmIn .35s}@keyframes lmIn{from{opacity:0;transform:translateY(-6px)}}',
      play: async S => {
        await S.tap('.lm');
        S.q('.lm').innerHTML = '<div class="spin"></div>';
        await S.w(700);
        const tmp = document.createElement('div');
        tmp.innerHTML = H.rows([['사이즈 딱 맞아요', '★★★★★', 'c3'], ['재구매 의사 있어요', '★★★★★', 'c4']]);
        Array.from(tmp.children).forEach(r => { r.classList.add('nw'); S.q('.ls').appendChild(r); });
        S.q('.lm').innerHTML = '더 보기 <span class="sm">(4/12)</span>';
        S.css('.ct', { transform: 'translateY(-56px)' });
        await S.w(900); S.hide();
      },
      live: S => {
        const more = [['사이즈 딱 맞아요', '★★★★★', 'c3'], ['재구매 의사 있어요', '★★★★★', 'c4'], ['포장이 꼼꼼해요', '★★★★☆', 'c5'], ['생각보다 커요', '★★★☆☆', 'c6']];
        let n = 2, busy = false;
        S.onTap('.lm', b => {
          if (busy || n >= 6) return;
          busy = true; b.innerHTML = '<div class="spin"></div>';
          setTimeout(() => {
            const tmp = document.createElement('div');
            tmp.innerHTML = H.rows(more.slice(n - 2, n));
            Array.from(tmp.children).forEach(r => { r.classList.add('nw'); S.q('.ls').appendChild(r); });
            n += 2; busy = false;
            b.innerHTML = n >= 6 ? '모두 봤어요' : '더 보기 <span class="sm">(' + n + '/12)</span>';
            S.css('.ct', { transform: 'translateY(' + (-56 * (n - 2) / 2) + 'px)' });
          }, 700);
        });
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
    id: 'account-menu', ko: '계정 메뉴', en: 'Account Menu / User Menu',
    ai: 'Account menu',
    desc: '오른쪽 위 프로필 사진을 누르면 열리는 내 계정 메뉴',
    aka: ['유저 메뉴', '프로필 메뉴', '내 정보 메뉴', 'User Menu', 'Profile Dropdown'],
    find: '오른쪽 위 프로필 사진 누르면 메뉴 로그아웃 내 정보 설정 동그란 사진',
    more: '화면 오른쪽 위의 avatar를 누르면 열려요. 맨 위에 이름과 이메일을 보여 줘요. 그 아래에 프로필, 설정, 로그아웃을 둬요. 로그아웃은 맨 아래에 따로 떼어 둬요.',
    ask: '헤더 오른쪽 avatar를 누르면 account menu를 열어 줘. 맨 위에 이름과 이메일, 그 아래에 ‘프로필’, ‘설정’을 넣어 줘. 구분선 아래에 ‘로그아웃’을 넣어 줘.',
    rel: ['avatar', 'dropdown-menu', 'gnb'],
    parts: [
      ['.hdr .av', 'Avatar trigger', '여는 버튼', 0, 0],
      ['.am .who', 'User info', '사용자 정보', 1, 0],
      ['.am .mi:nth-child(2)', 'Menu item', '메뉴 항목', 1, .5],
      ['.am .mi.out', 'Sign out', '로그아웃', 1, .5],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="padding:0;height:180px"><div class="hdr"><b>Workspace</b><span class="av a3">홍</span></div><div class="bd2">' + H.lines([80, 60, 90, 70]) + '</div>' +
        '<div class="am"><div class="who"><b>홍길동</b><span>hong@example.com</span></div><div class="mi">' + I.user + '프로필</div><div class="mi">' + I.sliders + '설정</div><div class="mi out">로그아웃</div></div></div>',
      css: '$ .hdr{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-bottom:1px solid var(--ln)}$ .hdr b{font-size:12px}$ .hdr .av{width:26px;height:26px;font-size:10px;transition:box-shadow .2s}$ .hdr .av.on{box-shadow:0 0 0 2px #fff,0 0 0 4px var(--b2)}$ .bd2{padding:12px}' +
        '$ .am{position:absolute;right:10px;top:44px;width:168px;background:#fff;border-radius:10px;box-shadow:0 8px 24px rgba(20,30,60,.18);padding:4px;opacity:0;transform:translateY(-4px) scale(.98);transform-origin:top right;transition:all .18s;pointer-events:none}$ .am.on{opacity:1;transform:none;pointer-events:auto}' +
        '$ .who{display:flex;flex-direction:column;padding:8px 8px 9px;border-bottom:1px solid var(--ln);margin-bottom:4px}$ .who b{font-size:11.5px}$ .who span{font-size:10px;color:var(--mut)}' +
        '$ .mi{display:flex;align-items:center;gap:7px;padding:6px 8px;border-radius:6px;font-size:11px;font-weight:600;transition:background .15s}$ .mi .ic{width:13px;height:13px;color:var(--mut)}$ .mi.hov{background:var(--bg2)}$ .mi.out{border-top:1px solid var(--ln);border-radius:0 0 6px 6px;margin-top:4px;color:var(--red)}',
      play: async S => {
        await S.tap('.hdr .av'); S.on('.hdr .av'); S.on('.am');
        await S.w(400);
        await S.to('.mi:nth-child(2)'); S.on('.mi:nth-child(2)', 'hov'); await S.w(500); S.off('.mi', 'hov');
        await S.to('.mi:nth-child(3)'); S.on('.mi:nth-child(3)', 'hov'); await S.w(800); S.off('.mi', 'hov');
        await S.tap('.bd2'); S.off('.am'); S.off('.hdr .av');
        await S.w(400); S.hide();
      },
      live: S => {
        const av = S.q('.hdr .av'), am = S.q('.am');
        av.style.cursor = 'pointer';
        av.addEventListener('click', e => { e.stopPropagation(); am.classList.toggle('on'); av.classList.toggle('on'); });
        S.root.addEventListener('click', e => { if (!am.contains(e.target)) { am.classList.remove('on'); av.classList.remove('on'); } });
        S.qa('.mi').forEach(m => { m.style.cursor = 'pointer'; m.addEventListener('pointerenter', () => m.classList.add('hov')); m.addEventListener('pointerleave', () => m.classList.remove('hov')); });
      },
    },
  });

  T(N, {
    id: 'waffle-menu', ko: '와플 메뉴', en: 'Waffle Menu / App Launcher',
    ai: 'App launcher (waffle menu)',
    desc: '점 9개 아이콘을 누르면 다른 서비스 목록이 격자로 열림',
    aka: ['앱 런처', '앱 서랍', '서비스 전환 메뉴', 'App Switcher', 'Grid Menu'],
    find: '점 아홉개 네모 격자 아이콘 다른 서비스로 이동 구글 앱 목록',
    more: '점 9개가 3×3으로 놓인 아이콘이에요. 누르면 같은 회사의 다른 서비스가 격자로 열려요. Google과 Microsoft 365가 대표적이에요. 메뉴를 여는 hamburger menu와 모양과 쓰임이 달라요.',
    ask: '헤더 오른쪽에 waffle menu를 넣어 줘. 누르면 메일, 캘린더, 드라이브 등 6개 서비스를 3열 격자로 보여 줘.',
    rel: ['hamburger', 'kebab', 'account-menu'],
    parts: [
      ['.wf', 'Waffle icon', '점 9개 아이콘', 0, 0],
      ['.lp3', 'Launcher panel', '앱 목록 창', 1, 0],
      ['.ap:nth-child(1)', 'App tile', '앱 타일', 0, 0],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="padding:0;height:180px"><div class="hdr"><b>메일</b><span class="wf">' + '<i></i>'.repeat(9) + '</span></div><div class="bd2">' + H.lines([80, 60, 90, 70, 75]) + '</div>' +
        '<div class="lp3">' + [['메일', '#3182f6'], ['캘린더', '#12b886'], ['드라이브', '#f5b83d'], ['문서', '#4e5968'], ['사진', '#f04452'], ['지도', '#8d6cf0']].map(a => '<span class="ap"><i style="background:' + a[1] + '"></i>' + a[0] + '</span>').join('') + '</div></div>',
      css: '$ .hdr{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-bottom:1px solid var(--ln)}$ .hdr b{font-size:12px}$ .bd2{padding:12px}' +
        '$ .wf{display:grid;grid-template-columns:repeat(3,4px);gap:3px;padding:6px;border-radius:50%;transition:background .2s}$ .wf i{width:4px;height:4px;border-radius:1px;background:#4e5968}$ .wf.on{background:var(--bg2)}' +
        '$ .lp3{position:absolute;right:10px;top:42px;display:grid;grid-template-columns:repeat(3,52px);gap:4px;padding:8px;background:#fff;border-radius:12px;box-shadow:0 8px 24px rgba(20,30,60,.18);opacity:0;transform:scale(.96);transform-origin:top right;transition:all .18s;pointer-events:none}$ .lp3.on{opacity:1;transform:none;pointer-events:auto}' +
        '$ .ap{display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 0;border-radius:8px;font-size:9.5px;font-weight:600;transition:background .15s}$ .ap i{width:22px;height:22px;border-radius:7px}$ .ap.hov{background:var(--bg2)}',
      play: async S => {
        await S.tap('.wf'); S.on('.wf'); S.on('.lp3');
        await S.w(400);
        await S.to('.ap:nth-child(2)'); S.on('.ap:nth-child(2)', 'hov'); await S.w(900);
        await S.tap('.ap:nth-child(2)'); S.off('.ap', 'hov'); S.off('.lp3'); S.off('.wf'); S.txt('.hdr b', '캘린더');
        await S.w(900); S.txt('.hdr b', '메일'); S.hide();
      },
      live: S => {
        const wf = S.q('.wf'), lp = S.q('.lp3');
        wf.style.cursor = 'pointer';
        wf.addEventListener('click', e => { e.stopPropagation(); lp.classList.toggle('on'); wf.classList.toggle('on'); });
        S.qa('.ap').forEach(a => {
          a.style.cursor = 'pointer';
          a.addEventListener('pointerenter', () => a.classList.add('hov'));
          a.addEventListener('pointerleave', () => a.classList.remove('hov'));
          a.addEventListener('click', () => { S.txt('.hdr b', a.textContent); lp.classList.remove('on'); wf.classList.remove('on'); a.classList.remove('hov'); });
        });
      },
    },
  });

  T(N, {
    id: 'submenu', ko: '하위 메뉴', en: 'Submenu / Nested Menu',
    ai: 'Nested submenu',
    desc: '메뉴 항목에 마우스를 올리면 옆으로 펼쳐지는 다음 단계 메뉴',
    aka: ['서브메뉴', '중첩 메뉴', '플라이아웃 메뉴', 'Flyout Menu', 'Cascading Menu'],
    find: '메뉴에서 옆으로 또 메뉴 펼쳐짐 화살표 있는 메뉴 항목 마우스 올리면 옆에 열림',
    more: '메뉴 항목 오른쪽에 ›가 있으면 하위 메뉴가 있다는 뜻이에요. 마우스를 올리면 옆으로 다음 단계 메뉴가 열려요. 데스크톱 앱의 메뉴 막대와 context menu에서 흔해요.',
    ask: '파일 메뉴의 ‘공유’ 항목에 nested submenu를 넣어 줘. 마우스를 올리면 오른쪽에 ‘링크 복사’, ‘이메일’, ‘메시지’를 열어 줘.',
    rel: ['dropdown-menu', 'context-menu', 'cascader', 'drill-down'],
    parts: [
      ['.m1', 'Parent menu', '상위 메뉴', 0, 0],
      ['.m1 .mi.par', 'Submenu trigger', '하위 메뉴가 있는 항목', 1, .5],
      ['.m2', 'Submenu', '하위 메뉴', 1, 0],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="height:170px;padding:12px"><div class="mb"><span class="on">파일</span><span>편집</span><span>보기</span></div>' +
        '<div class="m1"><div class="mi">새로 만들기</div><div class="mi">열기…</div><div class="mi par">공유<span>›</span></div><div class="mi">내보내기<span>›</span></div></div>' +
        '<div class="m2"><div class="mi">링크 복사</div><div class="mi">이메일</div><div class="mi">메시지</div></div></div>',
      css: '$ .mb{display:flex;gap:2px;font-size:10.5px;font-weight:600}$ .mb span{padding:3px 8px;border-radius:5px}$ .mb .on{background:var(--bg2)}' +
        '$ .m1,$ .m2{position:absolute;width:118px;background:#fff;border-radius:8px;box-shadow:0 6px 20px rgba(20,30,60,.18);padding:4px}$ .m1{left:12px;top:36px}$ .m2{left:126px;top:84px;opacity:0;transform:translateX(-4px);transition:all .15s;pointer-events:none}$ .m2.on{opacity:1;transform:none;pointer-events:auto}' +
        '$ .mi{display:flex;justify-content:space-between;padding:5px 8px;border-radius:5px;font-size:10.5px;font-weight:500}$ .mi span{color:var(--mut)}$ .mi.hov{background:var(--b);color:#fff}$ .mi.hov span{color:#fff}',
      play: async S => {
        await S.to('.m1 .mi:nth-child(1)'); S.on('.m1 .mi:nth-child(1)', 'hov'); await S.w(300); S.off('.mi', 'hov');
        await S.to('.m1 .mi.par'); S.on('.m1 .mi.par', 'hov'); await S.w(250); S.on('.m2');
        await S.w(500);
        await S.to('.m2 .mi:nth-child(1)', { d: 500 }); S.on('.m2 .mi:nth-child(1)', 'hov'); await S.w(400); S.off('.m2 .mi', 'hov');
        await S.to('.m2 .mi:nth-child(2)'); S.on('.m2 .mi:nth-child(2)', 'hov'); await S.w(800);
        S.off('.mi', 'hov'); S.off('.m2'); await S.w(300); S.hide();
      },
      live: S => {
        const m2 = S.q('.m2'), par = S.q('.m1 .mi.par');
        let t;
        const open = () => { clearTimeout(t); m2.classList.add('on'); par.classList.add('hov'); };
        const close = () => { t = setTimeout(() => { m2.classList.remove('on'); par.classList.remove('hov'); }, 250); };
        S.qa('.mi').forEach(m => {
          m.style.cursor = 'default';
          m.addEventListener('pointerenter', () => { if (m !== par) m.classList.add('hov'); if (m.parentNode.classList.contains('m1') && m !== par) { clearTimeout(t); m2.classList.remove('on'); par.classList.remove('hov'); } });
          m.addEventListener('pointerleave', () => { if (m !== par) m.classList.remove('hov'); });
        });
        par.addEventListener('pointerenter', open); par.addEventListener('pointerleave', close);
        m2.addEventListener('pointerenter', open); m2.addEventListener('pointerleave', close);
      },
    },
  });

  T(N, {
    id: 'cascader', ko: '캐스케이더', en: 'Cascader / Cascading Select',
    ai: 'Cascader (cascading select)',
    desc: '여러 단계를 열마다 차례로 골라 하나의 값을 정하는 선택 상자',
    aka: ['단계별 선택', '연쇄 선택', '다단계 셀렉트', 'Cascading Dropdown', 'Multi-level Select'],
    find: '시 구 동 차례로 고르기 지역 선택 열이 옆으로 늘어나는 선택 카테고리 단계 선택',
    more: '선택 상자를 열면 첫 열에 큰 분류가 나와요. 하나를 고르면 오른쪽에 다음 열이 열려요. 마지막 열에서 고르면 값이 ‘서울 / 강남구 / 역삼동’처럼 정해져요. 주소와 상품 분류에 써요.',
    ask: '주소 입력에 cascader를 써 줘. 시·도, 시·군·구, 동 순서로 열을 열어 줘. 고른 값은 ‘서울 / 강남구 / 역삼동’ 형식으로 보여 줘.',
    rel: ['select', 'submenu', 'drill-down'],
    parts: [
      ['.fld', 'Input', '입력칸', 1, 0],
      ['.cc .col:nth-child(1)', 'Column', '단계 열', .5, 0],
      ['.cc .col:nth-child(1) span:nth-child(1)', 'Selected option', '고른 항목', 1, .5, S => { S.on('.fld'); S.on('.cc'); S.on('.col:nth-child(1) span:nth-child(1)'); S.css('.c2x', { display: 'flex' }); }],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="height:180px"><div class="t2">지역</div><div class="fld mt4"><span class="v ph">시·구·동 선택</span>' + I.chevD + '</div>' +
        '<div class="cc"><div class="col"><span>서울</span><span>부산</span><span>제주</span></div><div class="col c2x"><span>강남구</span><span>마포구</span><span>종로구</span></div><div class="col c3x"><span>역삼동</span><span>삼성동</span><span>대치동</span></div></div></div>',
      css: '$ .fld .v{flex:1;font-size:11.5px}$ .fld .ic{width:13px;height:13px;color:var(--mut)}' +
        '$ .cc{position:absolute;left:14px;top:72px;display:flex;background:#fff;border-radius:10px;box-shadow:0 6px 20px rgba(20,30,60,.18);opacity:0;transition:opacity .15s;pointer-events:none}$ .cc.on{opacity:1;pointer-events:auto}' +
        '$ .col{display:flex;flex-direction:column;padding:4px;width:76px}$ .col+.col{border-left:1px solid var(--ln)}$ .c2x,$ .c3x{display:none}$ .col span{padding:5px 8px;border-radius:5px;font-size:10.5px;font-weight:500;display:flex;justify-content:space-between}' +
        '$ .col:not(.c3x) span::after{content:"›";color:var(--mut)}$ .col span.on{background:var(--b2);color:var(--b);font-weight:700}',
      play: async S => {
        await S.tap('.fld'); S.on('.fld'); S.on('.cc');
        await S.w(300);
        await S.tap('.col:nth-child(1) span:nth-child(1)'); S.on('.col:nth-child(1) span:nth-child(1)'); S.css('.c2x', { display: 'flex' });
        await S.w(300);
        await S.tap('.c2x span:nth-child(1)'); S.on('.c2x span:nth-child(1)'); S.css('.c3x', { display: 'flex' });
        await S.w(300);
        await S.tap('.c3x span:nth-child(1)'); S.on('.c3x span:nth-child(1)');
        await S.w(250);
        S.off('.cc'); S.off('.fld'); S.txt('.fld .v', '서울 / 강남구 / 역삼동'); S.off('.fld .v', 'ph');
        await S.w(1200); S.hide();
      },
      live: S => {
        const cc = S.q('.cc'), fld = S.q('.fld'), v = S.q('.fld .v');
        const path = [];
        fld.style.cursor = 'pointer';
        fld.addEventListener('click', e => { e.stopPropagation(); cc.classList.toggle('on'); fld.classList.toggle('on'); });
        S.qa('.col').forEach((col, ci) => col.querySelectorAll('span').forEach(sp => {
          sp.style.cursor = 'pointer';
          sp.addEventListener('click', e => {
            e.stopPropagation();
            col.querySelectorAll('span').forEach(x => x.classList.remove('on')); sp.classList.add('on');
            path[ci] = sp.textContent; path.length = ci + 1;
            S.qa('.col').forEach((c, j) => { if (j > ci + 1) { c.style.display = 'none'; c.querySelectorAll('span').forEach(x => x.classList.remove('on')); } });
            const next = S.qa('.col')[ci + 1];
            if (next) next.style.display = 'flex';
            else { v.textContent = path.join(' / '); v.classList.remove('ph'); cc.classList.remove('on'); fld.classList.remove('on'); }
          });
        }));
        S.root.addEventListener('click', () => { cc.classList.remove('on'); fld.classList.remove('on'); });
      },
    },
  });

  T(N, {
    id: 'drill-down', ko: '드릴다운 메뉴', en: 'Drill-down Menu',
    ai: 'Drill-down menu',
    desc: '항목을 누르면 메뉴 전체가 다음 단계 목록으로 밀려 바뀌는 메뉴',
    aka: ['단계 이동 메뉴', '슬라이드 메뉴', '계층 메뉴', 'Sliding Menu', 'Push Menu'],
    find: '메뉴 누르면 옆으로 넘어가서 하위 목록 뒤로 버튼 모바일 카테고리 메뉴 단계별',
    more: '모바일처럼 좁은 화면에서 써요. 항목을 누르면 지금 목록이 왼쪽으로 밀려나고 하위 목록이 들어와요. 맨 위의 ‘‹ 뒤로’로 앞 단계에 돌아가요. 옆으로 펼치는 submenu와 달리 한 번에 한 단계만 보여요.',
    ask: '모바일 카테고리 메뉴를 drill-down menu로 만들어 줘. 항목을 누르면 하위 목록을 오른쪽에서 밀어 넣어 줘. 맨 위에 ‘‹ 상위 이름’ 뒤로 버튼을 넣어 줘.',
    rel: ['submenu', 'drawer', 'page-transition'],
    parts: [
      ['.lv2 .bk', 'Back button', '뒤로 버튼', 1, .5, S => S.on('.vp2', 'dn')],
      ['.lv1 .it:nth-child(2)', 'Menu item', '메뉴 항목', 0, .5],
      ['.lv1 .it:nth-child(2) em', 'Chevron', '다음 단계 표시', .5, 0],
    ],
    demo: {
      html: '<div class="phone"><div class="vp2"><div class="lv lv1"><div class="hh">카테고리</div><div class="it">의류<em>›</em></div><div class="it">신발<em>›</em></div><div class="it">가방<em>›</em></div><div class="it">액세서리<em>›</em></div></div>' +
        '<div class="lv lv2"><div class="hh bk">‹ 신발</div><div class="it">운동화</div><div class="it">구두</div><div class="it">샌들</div><div class="it">부츠</div></div></div></div>',
      css: '$ .vp2{position:absolute;inset:14px 0 0;overflow:hidden}$ .lv{position:absolute;inset:0;background:#fff;transition:transform .32s cubic-bezier(.3,.7,.2,1)}$ .lv2{transform:translateX(100%)}' +
        '$ .vp2.dn .lv1{transform:translateX(-30%)}$ .vp2.dn .lv2{transform:none}' +
        '$ .hh{padding:8px 10px;font-weight:800;font-size:12px}$ .bk{color:var(--b)}$ .it{display:flex;justify-content:space-between;padding:7px 10px;font-size:11px;font-weight:600;border-top:1px solid var(--ln)}$ .it em{font-style:normal;color:var(--mut)}',
      play: async S => {
        await S.tap('.lv1 .it:nth-child(3)'); S.on('.vp2', 'dn');
        await S.w(1300);
        await S.tap('.bk'); S.off('.vp2', 'dn');
        await S.w(800); S.hide();
      },
      live: S => {
        S.qa('.lv1 .it').forEach(it => { it.style.cursor = 'pointer'; it.addEventListener('click', () => { S.txt('.bk', '‹ ' + it.firstChild.textContent); S.on('.vp2', 'dn'); }); });
        const bk = S.q('.bk'); bk.style.cursor = 'pointer'; bk.addEventListener('click', () => S.off('.vp2', 'dn'));
      },
    },
  });
})();
