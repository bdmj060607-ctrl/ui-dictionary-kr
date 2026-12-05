/* 내비게이션 */
(function () {
  const N = 'nav';

  T(N, {
    id: 'gnb', ko: 'GNB (글로벌 내비게이션)', en: 'Global Navigation Bar',
    ai: 'Top navigation bar',
    desc: '사이트 어디서나 맨 위에 보이는 주 메뉴',
    aka: ['헤더 메뉴', '상단 메뉴', '메인 메뉴', '내비게이션 바', 'Navbar'],
    find: '맨 위 메뉴 상단 메뉴 줄 홈페이지 위쪽 메뉴 헤더',
    more: '모든 페이지 맨 위에 있는 주 메뉴예요. 한국 웹 업계에서는 GNB라고 불러요. AI에게는 top navigation bar라고 말하세요. 메뉴에 마우스를 올리면 넓은 패널이 내려오고 하위 메뉴가 여러 열로 보이기도 해요. 이것을 mega menu라고 해요. 하위 메뉴가 많은 쇼핑몰에서 많이 써요. 바를 화면 끝에 붙이지 않고 조금 띄워 둥글게 만들면 floating navbar라고 해요. 랜딩 페이지에서 자주 써요.',
    ask: 'top navigation bar의 메뉴에 마우스를 올리면 그 메뉴 아래로 밑줄이 이동하게 해 줘. ‘쇼핑’에 마우스를 올리면 mega menu를 열어 패션, 뷰티, 리빙 세 열로 보여 줘.',
    rel: ['lnb', 'sticky-header', 'account-menu', 'waffle-menu'],
    parts: [
      ['.s1 .lg', 'Logo', '로고', 0, .5],
      ['.s1 .mn span:nth-child(2)', 'Nav link', '메뉴', .5, 0],
      ['.s1 .ind', 'Active indicator', '현재 위치 표시', 0, .5],
      ['.s1 .ut', 'Utility icons', '검색·계정 아이콘', .5, 0],
      ['.mm', 'Mega menu', '메가 메뉴', 1, .5],
      ['.s2 .hd', 'Floating navbar', '플로팅 내비게이션 바', 1, .5],
    ],
    anat: {
      side: { 2: 'l' },
      html: '<div class="sp s1"><div class="hd sf"><i class="lg"></i><div class="mn"><span class="on">홈</span><span>쇼핑</span><span>고객센터</span><i class="ind"></i></div><span class="ut">' + I.search + I.user + '</span></div>' +
        '<div class="mm sf"><div><b>패션</b><span>아우터</span><span>상의</span></div><div><b>뷰티</b><span>스킨케어</span><span>향수</span></div><div><b>리빙</b><span>가구</span><span>조명</span></div></div></div>' +
        '<div class="sp s2 vp"><div class="hd sf"><i class="lg"></i><div class="mn"><span class="on">홈</span><span>쇼핑</span></div><span class="ut">' + I.user + '</span></div>' + [90,70,85,60,80].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div>',
      css: '$ .s1{width:250px}$ .hd{display:flex;align-items:center;gap:10px;height:44px;padding:0 10px}$ .lg{flex:none;width:22px;height:22px;border-radius:6px;background:var(--ink)}' +
        '$ .mn{position:relative;display:flex;gap:10px;font-size:12px;font-weight:600;color:#4e5968;align-self:stretch;align-items:center}$ .mn .on{color:var(--ink)}$ .ind{position:absolute;left:0;bottom:-1px;width:14px;height:2px;background:var(--ink)}' +
        '$ .ut{margin-left:auto;display:flex;gap:6px}$ .ut .ic{width:16px;height:16px}' +
        '$ .mm{margin-top:4px;display:flex;padding:12px;gap:8px}$ .mm div{flex:1;display:flex;flex-direction:column;gap:5px;font-size:12px;color:#4e5968}$ .mm b{color:var(--ink)}' +
        '$ .s2{width:200px;height:150px;background:#fff}$ .s2 .hd{margin:10px 10px 16px;height:38px;border-radius:12px}',
    },
    merged: [
      { id: 'megamenu', ko: '메가 메뉴', part: 'Mega menu',
        aka: ['전체 메뉴', '풀다운 메가 메뉴', '카테고리 메뉴'],
        find: '마우스 올리면 큰 메뉴판 여러 열 하위 카테고리 쇼핑몰 카테고리' },
      { id: 'floating-navbar', ko: '플로팅 내비게이션 바', part: 'Floating navbar',
        aka: ['플로팅 헤더', '알약형 내비게이션', 'Pill Navbar', 'Floating Header'],
        find: '위에 떠 있는 둥근 메뉴 바 알약 모양 상단 메뉴 가장자리에서 떨어진 헤더' },
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="padding:0;height:176px"><div class="hd"><div class="lg"></div><div class="mn"><span>홈</span><span>쇼핑</span><span>이벤트</span><span>고객센터</span><i class="ind"></i></div>' + I.search + I.user + '</div>' +
        '<div class="mm"><div><b>패션</b><span>아우터</span><span>상의</span><span>하의</span></div><div><b>뷰티</b><span>스킨케어</span><span>메이크업</span><span>향수</span></div><div><b>리빙</b><span>가구</span><span>조명</span><span>주방</span></div></div>' +
        '<div class="bd"><div class="t1">이번 주 추천</div>' + H.lines([90, 70, 80]) + '</div></div>',
      css: '$ .hd{display:flex;align-items:center;gap:12px;padding:12px 14px;border-bottom:1px solid var(--ln);color:#4e5968;background:#fff;transition:all .3s}' +
        '$ .hd.fl{margin:8px;border-bottom-color:transparent;border-radius:20px;padding:8px 12px;box-shadow:0 2px 10px rgba(20,30,60,.14)}' +
        '$ .lg{width:18px;height:18px;border-radius:6px;background:var(--b);flex:none}' +
        '$ .mn{display:flex;gap:11px;position:relative;flex:1}' +
        '$ .mn span{font-weight:700;color:var(--mut);transition:color .2s;font-size:11.5px;white-space:nowrap}' +
        '$ .mn span.on{color:var(--ink)}' +
        '$ .ind{position:absolute;bottom:-13px;height:2.5px;border-radius:2px;background:var(--ink);transition:left .3s,width .3s}' +
        '$ .mm{position:absolute;left:0;right:0;top:43px;background:#fff;display:flex;gap:6px;padding:12px 14px;box-shadow:0 10px 18px rgba(0,0,0,.1);clip-path:inset(0 0 100% 0);transition:clip-path .3s;z-index:3}' +
        '$ .mm.on{clip-path:inset(0 0 -20px 0)}' +
        '$ .mm div{flex:1;display:flex;flex-direction:column;gap:5px;font-size:11px;color:#4e5968}$ .mm b{color:var(--ink);font-size:12px}' +
        '$ .bd{padding:14px}',
      init: S => { S.on('.mn span:nth-child(1)'); S.place('.ind', '.mn span:nth-child(1)', { instant: true }); },
      play: async S => {
        const go = async n => { const s = '.mn span:nth-child(' + n + ')'; await S.to(s, { y: .7 }); S.off('.mn span'); S.on(s); S.place('.ind', s); };
        await go(2); S.on('.mm'); await S.w(500);
        await S.to('.mm div:nth-child(2) span:nth-of-type(2)', { d: 600 }); await S.w(700);
        await go(3); S.off('.mm'); await S.w(600);
        await go(4); await S.w(600);
        await S.tap('.mn span:nth-child(4)');
        S.hide();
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
      ['.as', 'Sidebar', '옆 메뉴', 0, .6],
      ['.hl', 'Active item', '고른 항목', .5, 0],
      ['.mc', 'Content area', '내용 영역', 1, .5],
    ],
    anat: {
      html: '<div class="sp bx sf"><div class="as"><span class="hl">주문 내역</span><span>쿠폰</span><span>포인트</span><span>회원 정보</span></div><div class="mc"><b>주문 내역</b>' + H.lines([90, 75, 85, 60]) + '</div></div>',
      css: '$ .bx{display:flex;width:260px;height:160px;overflow:hidden}$ .as{width:96px;padding:6px;border-right:1px solid var(--ln);display:flex;flex-direction:column}' +
        '$ .as span{height:30px;display:flex;align-items:center;padding:0 8px;border-radius:6px}$ .as .hl{background:var(--b2);color:var(--b);font-weight:700}$ .mc{flex:1;padding:12px;display:flex;flex-direction:column;gap:8px}',
    },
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
      ['.tb', 'Tab bar', '탭 바', 1, .5],
      ['.tb span:nth-child(2)', 'Tab item', '탭', .5, 0],
      ['.tb span.on .ic', 'Active icon', '고른 탭 아이콘', .5, 0],
    ],
    anat: {
      html: '<div class="sp"><div class="tb sf"><span class="on">' + I.home + '홈</span><span>' + I.search + '검색</span><span>' + I.heart + '찜</span><span>' + I.user + '마이</span></div></div>',
      css: '$ .tb{display:flex;width:250px;padding:8px 0 6px}$ .tb span{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11px;color:var(--mut)}$ .tb .ic{width:22px;height:22px}$ .tb .on{color:var(--ink);font-weight:700}',
    },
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
    },
  });

  T(N, {
    id: 'app-bar', ko: '상단 앱 바', en: 'Top App Bar / Navigation Bar',
    ai: 'Top app bar',
    desc: '화면 맨 위에서 뒤로 가기, 제목, 주요 버튼을 담는 줄',
    aka: ['내비게이션 바', '툴바', '헤더', '타이틀 바', '앱 헤더'],
    find: '화면 위 제목 줄 뒤로가기 화살표 위쪽 바 상단 제목',
    more: '화면 맨 위의 줄이에요. 왼쪽에 뒤로 가기, 가운데에 제목, 오른쪽에 액션 아이콘이 있어요. iOS에서는 navigation bar라고 해요. Android에서는 top app bar 또는 toolbar라고 해요. 스크롤할 때 바가 붙거나 숨거나 작아지는 방식은 sticky header에서 설명해요.',
    ask: '상품 상세 화면에 top app bar를 넣어 줘. 왼쪽은 뒤로 가기, 가운데는 상품명, 오른쪽은 공유 아이콘이야.',
    rel: ['sticky-header', 'icon-button', 'tab-bar'],
    parts: [
      ['.ab', 'Top app bar', '상단 앱 바', .5, 1],
      ['.bk', 'Back button', '뒤로 가기', 0, .5],
      ['.ab b', 'Title', '제목', .5, 0],
      ['.ab span:last-child', 'Action icon', '액션 아이콘', 1, .5],
    ],
    anat: {
      side: { 2: 't' },
      html: '<div class="sp"><div class="ab sf"><span class="bk">' + I.chevL + '</span><b>데님 재킷</b><span>' + I.share + '</span></div></div>',
      css: '$ .sp{width:240px}$ .ab{display:flex;align-items:center;justify-content:space-between;height:44px;padding:0 10px}$ .ab span{width:24px;display:grid;place-items:center}$ .ab .ic{width:20px;height:20px}',
    },
    demo: {
      html: '<div class="phone"><div class="stat"><span>9:41</span><span>●●●</span></div>' +
        '<div class="v1"><div class="ab"><span></span><b>장바구니</b><span>' + I.search + '</span></div><div class="ct">' + H.rows([['데님 재킷', '59,000원', 'c3'], ['니트 머플러', '29,000원', 'c1'], ['가죽 장갑', '39,000원', 'c6'], ['울 양말', '9,000원', 'c2'], ['캔버스 백', '25,000원', 'c4']]) + '</div></div>' +
        '<div class="v2"><div class="ab"><span class="bk">' + I.chevL + '</span><b>데님 재킷</b><span>' + I.share + '</span></div><div class="pg"><div class="im c3"></div><div class="t3 mt8">데님 재킷</div><div class="sm mut">59,000원</div></div></div></div>',
      css: '$ .v1,$ .v2{position:absolute;top:14px;left:0;right:0;bottom:0;background:#fff;overflow:hidden;transition:transform .35s cubic-bezier(.3,.8,.3,1)}' +
        '$ .v2{transform:translateX(100%);box-shadow:-6px 0 14px rgba(0,0,0,.08)}$ .on.v2{transform:none}$ .on.v1{transform:translateX(-30%)}' +
        '$ .ab{display:flex;align-items:center;justify-content:space-between;height:30px;padding:0 6px;border-bottom:1px solid var(--ln);font-size:11px;background:#fff}' +
        '$ .ab span{width:24px;height:24px;display:grid;place-items:center;border-radius:6px}$ .ab .ic{width:14px;height:14px}' +
        '$ .ct{padding:4px 8px 8px}$ .pg{padding:8px}$ .row{padding:5px 6px}$ .th{width:22px;height:22px}$ .im{height:70px;border-radius:10px}',
      play: async S => {
        await S.w(400);
        await S.tap('.v1 .row');
        S.on('.v1'); S.on('.v2');
        await S.w(1300);
        await S.tap('.bk');
        S.off('.v1'); S.off('.v2');
        await S.w(700);
        S.hide();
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
      ['.bc span:nth-child(1)', 'Ancestor link', '상위 단계 링크', .5, 0],
      ['.bc span.cur', 'Current page', '현재 페이지', 1, .5],
      ['.bc i:nth-child(2)', 'Separator', '구분 기호', .5, 1],
    ],
    anat: {
      html: '<div class="sp"><div class="bc"><span>홈</span><i>›</i><span>패션</span><i>›</i><span>여성</span><i>›</i><span class="cur">원피스</span></div></div>',
      css: '$ .bc{display:flex;align-items:center;gap:8px}$ .bc span{color:#4e5968;text-decoration:underline;text-underline-offset:3px;text-decoration-color:#c4cad1}$ .bc i{font-style:normal;color:#b0b8c1}$ .bc .cur{color:var(--ink);font-weight:700;text-decoration:none}',
    },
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
      ['.st:nth-child(1) i', 'Step marker', '단계 번호', .5, 0],
      ['.st:nth-child(1) span', 'Step label', '단계 이름', .5, 1],
      ['.ln', 'Connector', '연결선', .5, 0],
      ['.st.on i', 'Current step', '지금 단계', .5, 0],
    ],
    anat: {
      html: '<div class="sp"><div class="row3"><div class="st dn"><i>' + I.check + '</i><span>정보 입력</span></div><div class="ln"></div><div class="st on"><i>2</i><span>결제</span></div><div class="ln"></div><div class="st"><i>3</i><span>완료</span></div></div></div>',
      css: '$ .row3{display:flex;align-items:flex-start}$ .st{display:flex;flex-direction:column;align-items:center;gap:6px;width:64px}$ .st i{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:700;border:1.5px solid #c4cad1;color:var(--mut);background:#fff}' +
        '$ .st .ic{width:15px;height:15px}$ .st.dn i{background:var(--b);border-color:var(--b);color:#fff}$ .st.on i{border-color:var(--b);color:var(--b)}$ .st span{font-size:12px;color:var(--mut);white-space:nowrap}$ .st.on span{color:var(--ink);font-weight:700}' +
        '$ .ln{width:40px;height:2px;margin-top:13px;background:#c4cad1}$ .ln:nth-child(2){background:var(--b)}',
    },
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
})();
