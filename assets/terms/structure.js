/* 구성 */
(function () {
  const N = 'structure';

  T(N, {
    id: 'tab-bar', ko: '탭바', en: 'Tab Bar / Bottom Navigation',
    ai: 'Bottom tab bar',
    desc: '앱 맨 아래에 고정된 주요 화면 이동 버튼 줄',
    aka: ['탭 바', '하단 내비게이션', '바텀 내비게이션', '하단 탭', '바텀 탭 바', 'GNB(앱)'],
    find: '앱 아래 메뉴 하단 아이콘 메뉴 홈 검색 마이 아래쪽 버튼 줄',
    more: '화면 맨 아래에 고정되어, 앱의 주요 화면 3~5개를 오가는 메뉴\n## 사용\n- 모바일 앱의 최상위 화면 이동(예: 홈, 검색, 알림, 내 정보)\n- iOS 이름 tab bar, Android 이름 bottom navigation\n## 효과\n- 빠른 이동: 어느 화면에서나 한 번에 주요 화면으로\n- 엄지 접근성: 손가락이 닿기 쉬운 아래쪽\n- 현재 위치 확인: 선택한 탭의 아이콘 색으로 지금 위치를 앎\n## 구현\n- 아이콘 + 짧은 이름. 이름 없이 아이콘만 쓰면 뜻을 알기 어려움\n- 6개 이상이면 ‘더보기’로 묶음\n## 대안\n- [[tabs|상단 탭]]: 화면 안의 내용만 바꿀 때\n- [[drawer|내비게이션 드로어]]: 메뉴가 많을 때',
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
    id: 'tabs', ko: '상단 탭', en: 'Tabs / Segmented Control',
    ai: 'Tabs',
    desc: '나란한 선택지 하나로 내용이나 보기를 바꾸는 UI',
    aka: ['탭', '탭·세그먼트 컨트롤', '탭 메뉴', 'Top tabs', '탭 바(콘텐츠)'],
    find: '메뉴 위에 밑줄 이동 카테고리 전환 상단 탭 글자 아래 줄 알약 모양 선택 일간 주간 월간 붙어있는 버튼 보기 전환',
    more: '나란히 있는 제목을 누르면 같은 화면 안에서 아래 내용이 바뀌는 메뉴\n## 사용\n- tabs: 같은 수준의 서로 다른 내용(예: 상품 정보, 리뷰, 문의)\n- segmented control: 같은 데이터를 다른 방식으로 볼 때(예: 일간·주간·월간)\n## 효과\n- 공간 절약: 여러 내용을 한 자리에 겹쳐 둠\n- 맥락 유지: 페이지를 떠나지 않고 내용을 바꿈\n## 구현\n- 선택한 탭 아래 밑줄 → [[tab-indicator|탭 인디케이터]]\n- segmented control은 붙은 버튼 중 하나를 고르고, 선택 표시가 고른 칸으로 미끄러짐\n## 대안\n- [[tab-bar|탭바]]: 앱의 주요 화면 사이를 오갈 때\n- [[filter-chip|필터 칩]]: 여러 개를 동시에 고를 때',
    ask: '가계부 화면 위에 ‘소비 / 수입’ tabs를 넣어 줘. 선택된 탭 아래의 밑줄이 미끄러지며 이동하게 해 줘. 그 아래에 ‘일간 / 주간 / 월간’ segmented control을 넣어 줘. 선택하면 흰 배경이 그 칸으로 미끄러지게 해 줘.',
    rel: ['tab-bar', 'filter-chip', 'checkbox'],
    parts: [
      ['.tbs span:nth-child(1)', 'Tab', '탭', .5, 0],
      ['.ind', 'Active indicator', '선택 표시줄', 0, .5],
      ['.ls', 'Tab panel', '탭 내용', 1, .5],
      ['.sg', 'Segmented control', '세그먼트 컨트롤', 0, .5],
      ['.sg .on', 'Selected segment', '고른 칸', .5, 1],
    ],
    anat: {
      cols: [['탭', 'Tabs', ['.st']], ['세그먼트 컨트롤', 'Segmented control', ['.sp:not(.st)']]],
      html: '<div class="sp st"><div class="tbs"><span class="on">추천</span><span>내 주변</span><i class="ind"></i></div><div class="ls">' + H.rows([['모노 커피', '인기 장소', 'c4'], ['포레스트 스튜디오', '새로 오픈', 'c2']]) + '</div></div>' +
        '<div class="sp"><div class="sg"><span>일간</span><span class="on">주간</span><span>월간</span></div></div>',
      css: '$ .st{width:240px}$ .tbs{position:relative;display:flex;border-bottom:1px solid #d1d6db}$ .tbs span{flex:1;text-align:center;padding:10px 0;color:var(--mut);font-weight:600}$ .tbs .on{color:var(--ink)}' +
        '$ .ind{position:absolute;left:0;bottom:-1px;width:50%;height:2px;background:var(--ink)}$ .ls{padding-top:10px}$ .ls .th{background:#e5e8eb}' +
        '$ .sg{display:flex;width:240px;padding:3px;border-radius:9px;background:#e5e8eb}$ .sg span{flex:1;text-align:center;padding:7px 0;border-radius:7px;color:#4e5968;font-weight:600}$ .sg .on{background:#fff;color:var(--ink);box-shadow:0 0 0 1px #d1d6db}$ .ind{transition:left .25s}$ .tbs span,$ .sg span{cursor:pointer}$ .sg span{transition:background .15s}',
      // 탭을 누르면 표시줄이 옮겨 가고 내용이 바뀐다. 세그먼트 컨트롤은 누른 칸이 골라진다
      live: root => {
        const tabs = [...root.querySelectorAll('.tbs span')], ind = root.querySelector('.ind'), ls = root.querySelector('.ls');
        const rows = [H.rows([['모노 커피', '인기 장소', 'c4'], ['포레스트 스튜디오', '새로 오픈', 'c2']]), H.rows([['한강 공원', '1.2km', 'c3'], ['동네 서점', '800m', 'c1']])];
        root.addEventListener('click', e => {
          const t = e.target.closest('.tbs span'), g = e.target.closest('.sg span');
          if (t) { const k = tabs.indexOf(t); tabs.forEach(x => x.classList.toggle('on', x === t)); ind.style.left = k * 50 + '%'; ls.innerHTML = rows[k]; }
          if (g) g.parentElement.querySelectorAll('span').forEach(x => x.classList.toggle('on', x === g));
        });
      },
    },
    merged: [
      { id: 'segmented', ko: '세그먼트 컨트롤', part: 'Segmented control', en: 'Segmented control',
        aka: ['세그먼티드 버튼', '토글 버튼 그룹', '스위치 탭', '알약 탭'],
        find: '알약 모양 선택 일간 주간 월간 붙어있는 버튼 보기 전환' },
    ],
    demo: {
      html: '<div class="scr"><div class="tbs"><span class="on">소비</span><span>수입</span><i class="ind"></i></div><div class="ls"><div class="sg"><i class="pill"></i><span>일간</span><span class="on">주간</span><span>월간</span></div><div class="t2 mt8 lbl">이번 주 소비</div><div class="big amt">780,000원</div></div></div>',
      css: '$ .tbs{display:flex;position:relative;border-bottom:1px solid var(--ln)}' +
        '$ .tbs span{flex:1;text-align:center;padding:8px 0;font-weight:700;color:var(--mut);transition:color .2s}$ .tbs span.on{color:var(--b)}' +
        '$ .ind{position:absolute;bottom:-1px;height:2.5px;background:var(--b);border-radius:2px;transition:left .3s,width .3s}' +
        '$ .ls{margin-top:10px;transition:opacity .2s,transform .25s}$ .ls.out{opacity:0;transform:translateX(-8px)}' +
        '$ .sg{position:relative;display:flex;background:var(--bg2);border-radius:10px;padding:3px}' +
        '$ .sg span{position:relative;flex:1;text-align:center;padding:6px 0;font-weight:700;color:var(--mut);font-size:11px;transition:color .2s;z-index:1}$ .sg span.on{color:var(--ink)}' +
        '$ .pill{position:absolute;top:3px;bottom:3px;border-radius:8px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.1);transition:left .3s cubic-bezier(.3,.8,.3,1),width .3s}' +
        '$ .amt{transition:opacity .15s}',
      init: S => { S.place('.ind', '.tbs span:nth-child(1)', { instant: true }); S.place('.pill', '.sg span:nth-of-type(2)', { instant: true }); },
      play: async S => {
        const V = { 소비: ['42,500원', '780,000원', '3,120,000원'], 수입: ['0원', '250,000원', '3,400,000원'] }, P = ['오늘', '이번 주', '이번 달'];
        let tab = '소비', seg = 2;
        const show = () => { S.txt('.lbl', P[seg - 1] + ' ' + tab); S.txt('.amt', V[tab][seg - 1]); };
        for (const n of [3, 1]) {
          const s = '.sg span:nth-of-type(' + n + ')';
          await S.tap(s);
          S.off('.sg span'); S.on(s); S.place('.pill', s); seg = n;
          S.css('.amt', { opacity: 0 }); await S.w(150);
          show(); S.css('.amt', { opacity: 1 });
          await S.w(700);
        }
        for (const [n, t] of [[2, '수입'], [1, '소비']]) {
          const s = '.tbs span:nth-child(' + n + ')';
          await S.tap(s);
          S.off('.tbs span'); S.on(s); S.place('.ind', s); tab = t;
          S.on('.ls', 'out'); await S.w(200);
          show(); S.off('.ls', 'out');
          await S.w(900);
        }
        const s = '.sg span:nth-of-type(2)';
        await S.tap(s); S.off('.sg span'); S.on(s); S.place('.pill', s); seg = 2; show();
        await S.w(500);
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
    more: '‘홈 › 패션 › 원피스’처럼 지금 페이지까지의 경로를 한 줄로 보여 주는 링크 목록\n## 사용\n- 3단계 이상 계층이 있는 사이트(예: 쇼핑몰 분류, 문서, 관리 도구)\n## 효과\n- 현재 위치 확인: 사이트 구조 안에서 지금 위치를 앎\n- 빠른 상위 이동: 앞 단계를 눌러 한 번에 돌아감\n## 구현\n- 앞 단계는 링크, 마지막(지금 페이지)은 일반 글자\n- 단계가 많으면 가운데를 ‘…’로 줄임\n## 대안\n- [[lnb|LNB (로컬 내비게이션)]]: 같은 단계의 다른 페이지까지 보여 줄 때\n- [[tree|트리 뷰]]: 전체 구조를 펼쳐 보여 줄 때',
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
    id: 'sticky-header', ko: '고정 헤더', en: 'Sticky Header / Collapsing Header',
    ai: 'Sticky header',
    desc: '스크롤해도 화면 맨 위에 붙어 있는 헤더',
    aka: ['스티키 헤더', '플로팅 헤더', 'Fixed Header', '스크롤 헤더', 'Scroll-aware header'],
    find: '스크롤해도 위에 고정 따라오는 상단 바 붙어있는 헤더 제목 작아짐',
    more: '스크롤해도 화면 맨 위에 남아 있는 헤더\n## 사용\n- sticky header: 검색·메뉴를 계속 써야 하는 화면\n- collapsing header: 처음엔 큰 제목, 스크롤하면 작아져 바 가운데로 들어감. iOS 이름 large title, Android 이름 collapsing toolbar\n## 효과\n- 빠른 접근: 어디까지 내려가도 메뉴를 바로 씀\n- 현재 위치 확인: 제목이 남아 무엇을 보는지 앎\n## 구현\n- 스크롤이 시작되면 아래에 선이나 배경을 더함\n- CSS position: sticky\n## 대안\n- [[hide-header|숨는 헤더]]: 읽는 동안 화면을 넓게 쓸 때',
    ask: '헤더를 sticky header로 만들어 줘. 스크롤이 시작되면 헤더 아래에 1px 선을 넣어 줘. 목록 화면 제목은 collapsing header로 만들어 줘.',
    rel: ['hide-header', 'app-bar', 'gnb', 'sticky-cta'],
    parts: [
      ['.s1 .hd', 'Sticky header', '붙어 있는 헤더', 1, .5],
      ['.s1 .ct', 'Scrolling content', '스크롤되는 내용', 0, .5],
      ['.s3 .lt', 'Collapsing header', '접히는 헤더 (큰 제목)', 0, .5],
    ],
    anat: {
      cols: [['스티키 헤더', 'Sticky header', ['.s1']], ['접히는 헤더', 'Collapsing header', ['.s3']]],
      html: '<div class="sp s1 vp"><div class="hd"><b>피드</b>' + I.bell + '</div><div class="ct">' + [80,60,90,70,85,55,75].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div></div>' +
        '<div class="sp s3 vp"><div class="hd nb"><span></span>' + I.search + '</div><div class="lt">장바구니</div><div class="ct">' + [80,60,90,70].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div></div>',
      css: '$ .hd{display:flex;align-items:center;justify-content:space-between;height:40px;padding:0 12px;background:#fff;border-bottom:1px solid #d1d6db}$ .hd .ic{width:17px;height:17px}$ .ct{padding-top:12px}' +
        '$ .s1 .ct{opacity:.9}$ .gh{width:150px;border:1px dashed #9aa4b0;border-radius:10px 10px 0 0;color:#9aa4b0;margin-bottom:-1px;position:relative}' +
        '$ .s3 .nb{border-bottom:0}$ .lt{font-size:22px;font-weight:800;letter-spacing:-.02em;padding:0 12px}$ .s3 .ct{padding-top:8px}$ .hd,$ .lt{position:relative;z-index:2}$ .lt{background:#fff}$ .gh{transition:transform .25s}$ .gh.sol{border:0;border-bottom:1px solid #d1d6db;border-radius:0;color:var(--ink)}$ .s2 .vp{width:150px;height:170px}$ .nb span{font-weight:700;opacity:0;transition:opacity .2s}$ .nb.on span{opacity:1}',
      // 스크롤하면 왼쪽 헤더는 붙어 있다. 오른쪽 큰 제목은 접혀서 헤더로 들어간다
      init: S => { S.txt('.nb span', '장바구니'); },
      play: async S => {
        const ct = S.qa('.ct'), lt = S.q('.lt');
        await S.to('.s1', { y: .7 }); S.down();
        await S.anim(900, t => {
          ct.forEach(c => { c.style.transform = 'translateY(' + (-60 * t) + 'px)'; });
          lt.style.fontSize = 22 - 9 * t + 'px'; lt.style.height = 30 - 30 * t + 'px'; lt.style.opacity = 1 - t;
        });
        S.on('.nb'); S.down(false); S.hide(); await S.w(1500);
      },
    },
    merged: [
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
        await S.drag(0, 60, 900, t => ct.style.transform = 'translateY(' + (-150 + 150 * t) + 'px)', 'out');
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
    id: 'hide-header', ko: '숨는 헤더', en: 'Hide-on-scroll Header',
    ai: 'Hide-on-scroll header',
    desc: '아래로 스크롤하면 숨고, 위로 올리면 다시 나오는 헤더',
    aka: ['스크롤 시 숨는 헤더', '자동 숨김 헤더', '스마트 헤더', 'Headroom', 'Auto-hide header', 'Quick return'],
    find: '내리면 헤더 사라짐 올리면 다시 나타남 스크롤 방향 따라 숨는 상단 바',
    more: '아래로 스크롤하면 위로 숨고, 위로 조금만 올려도 다시 나오는 헤더. quick return pattern이라고도 함\n## 사용\n- 긴 글, 피드처럼 읽는 시간이 긴 화면\n- 하단 [[tab-bar|탭바]]에도 같은 방식을 씀\n## 효과\n- 화면 확보: 읽는 동안 내용 영역이 넓어짐\n- 빠른 복귀: 위로 살짝 올리면 바로 메뉴를 씀\n## 구현\n- 스크롤 방향을 보고 숨기거나 보임\n## 대안\n- [[sticky-header|고정 헤더]]: 메뉴를 늘 보여야 할 때',
    ask: '모바일 헤더를 hide-on-scroll header로 만들어 줘. 아래로 스크롤하면 0.25초 동안 위로 숨겨 줘. 위로 10px 이상 올리면 다시 보여 줘.',
    rel: ['sticky-header', 'tab-bar', 'app-bar'],
    parts: [
      ['.gh', 'Hide-on-scroll header', '숨는 헤더', 1, .5],
      ['.vp', 'Scrolling content', '스크롤되는 내용', 0, .6],
      ['.ar', 'Scroll direction', '스크롤 방향', 1, .5],
    ],
    anat: {
      side: { 1: 'l' },
      html: '<div class="sp"><div class="hd gh"><b>피드</b>' + I.bell + '</div><div class="vp"><div class="ct">' + [80, 60, 90, 70, 85, 55, 75, 65].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div><span class="ar">↓</span></div></div>',
      css: '$ .hd{display:flex;align-items:center;justify-content:space-between;height:40px;padding:0 12px;background:#fff}$ .hd .ic{width:17px;height:17px}$ .ct{padding-top:12px}' +
        '$ .gh{width:150px;border:1px dashed #9aa4b0;border-radius:10px 10px 0 0;color:#9aa4b0;margin-bottom:-1px;position:relative;z-index:2;transition:transform .25s,opacity .25s}$ .gh.sol{border:1px solid #d1d6db;border-radius:10px 10px 0 0;color:var(--ink)}' +
        '$ .vp{width:150px;height:170px}$ .ar{position:absolute;right:10px;bottom:10px;font-size:16px;color:#4e5968}$ .gh.up{transform:translateY(30px);opacity:.3}',
      init: S => { S.on('.gh', 'sol'); },
      play: async S => {
        const ct = S.q('.ct');
        await S.w(400);
        S.txt('.ar', '↓'); S.off('.gh', 'sol');
        await S.anim(800, t => { ct.style.transform = 'translateY(' + (-60 * t) + 'px)'; });
        await S.w(700);
        S.txt('.ar', '↑'); S.on('.gh', 'sol');
        await S.anim(500, t => { ct.style.transform = 'translateY(' + (-60 + 20 * t) + 'px)'; });
        await S.w(1200);
      },
    },
    demo: {
      html: '<div class="phone p1"><div class="hd"><b>피드</b>' + I.bell + '</div><div class="ct">' + H.rows([['오늘의 소식', '방금', 'c1'], ['새 댓글 3개', '5분 전', 'c2'], ['주간 리포트', '1시간 전', 'c3'], ['사진 12장 추가', '어제', 'c4'], ['친구 요청', '어제', 'c5'], ['이벤트 안내', '2일 전', 'c6'], ['업데이트', '3일 전', 'c1']]) + '</div></div>',
      css: '$ .hd{position:absolute;top:0;left:0;right:0;height:38px;padding:14px 12px 0;display:flex;justify-content:space-between;align-items:center;background:#fff;z-index:2;border-bottom:1px solid var(--ln);transition:transform .3s}' +
        '$ .hd.hid{transform:translateY(-40px)}$ .hd .ic{width:14px;height:14px}$ .ct{padding:44px 8px 8px}$ .row{padding:5px 6px}$ .th{width:22px;height:22px}',
      play: async S => {
        const ct = S.q('.ct');
        await S.to('.phone', { y: .75 });
        S.on('.hd', 'hid');
        await S.drag(0, -60, 900, t => ct.style.transform = 'translateY(' + (-120 * t) + 'px)', 'out');
        await S.w(900);
        await S.to('.phone', { y: .5 });
        S.off('.hd', 'hid');
        await S.drag(0, 20, 500, t => ct.style.transform = 'translateY(' + (-120 + 30 * t) + 'px)', 'out');
        await S.w(900);
        await S.drag(0, 40, 700, t => ct.style.transform = 'translateY(' + (-90 + 90 * t) + 'px)', 'out');
        S.hide();
      },
    },
  });

  T(N, {
    id: 'fab', ko: '플로팅 버튼', en: 'Floating Action Button / Chat Launcher',
    ai: 'Floating action button (FAB)',
    desc: '화면 구석에 떠 있는 동그란 버튼: 핵심 행동, 상담 채팅',
    aka: ['FAB', '플로팅 액션 버튼', '떠 있는 버튼', '스피드 다이얼', '글쓰기 버튼'],
    find: '오른쪽 아래 동그란 플러스 버튼 떠있는 버튼 글쓰기 버튼 눌러서 펼쳐짐',
    more: '화면 오른쪽 아래에 떠서, 그 화면의 가장 중요한 행동을 늘 같은 자리에 두는 동그란 버튼\n## 사용\n- floating action button(FAB): 앱 화면의 핵심 행동(예: 글쓰기). 누르면 작은 버튼이 펼쳐지는 형태는 speed dial\n- chat launcher: 웹사이트 상담 버튼. 누르면 상담 창이 열림\n## 효과\n- 주요 행동 강조: 스크롤해도 늘 같은 자리에 있어 바로 누름\n- 엄지 접근성: 손가락이 닿기 쉬운 오른쪽 아래\n## 구현\n- 한 화면에 하나만 둠\n- 아래 내용을 가릴 수 있어 목록 끝에 여백을 둠\n- 새 답장이 오면 chat launcher에 [[badge|뱃지]]\n## 대안\n- [[sticky-cta|하단 고정 버튼]]: 행동에 글자 설명이 필요할 때\n- [[back-to-top|맨 위로 버튼]]: 같은 자리에 뜨지만 역할은 페이지 이동',
    ask: '게시판 목록 오른쪽 아래에 글쓰기 floating action button을 넣어 줘. 누르면 + 아이콘을 X로 돌리고 위로 ‘사진’, ‘글’ 작은 버튼을 펼쳐 줘(speed dial). 사이트 오른쪽 아래에는 chat launcher를 넣어 줘.',
    rel: ['sticky-cta', 'back-to-top', 'chat-bubble', 'badge'],
    parts: [
      ['.fb', 'Floating action button', '떠 있는 버튼', 1, .5],
      ['.s1 i', 'Speed dial action', '펼쳐진 작은 버튼', 1, .5],
      ['.s1 em', 'Action label', '라벨', 0, .5],
      ['.cw', 'Chat window', '채팅 창', 0, .4],
      ['.lc', 'Chat launcher', '채팅 상담 버튼', 1, .5],
      ['.lc .bdg', 'Unread badge', '새 메시지 표시', .5, 0],
    ],
    anat: {
      cols: [['플로팅 버튼', 'Floating action button', ['.sd']], ['채팅 상담 버튼', 'Chat launcher', ['.ch']]],
      side: { 5: 'r' },
      html: '<div class="sp sd"><span class="s s2"><em>글쓰기</em><i>' + I.edit + '</i></span><span class="s s1"><em>사진</em><i>' + I.image + '</i></span><span class="fb">' + I.x + '</span></div>' +
        '<div class="sp ch"><div class="cw sf"><div class="hd"><b>상담</b><span class="cap">보통 5분 안에 답해요</span></div><div class="bb">무엇을 도와드릴까요?</div><div class="in2">메시지 입력…</div></div>' +
        '<div class="lc"><span>' + I.msg + '</span><span class="bdg">1</span></div></div>',
      css: '$ .sd{display:flex;flex-direction:column;align-items:flex-end;gap:10px}$ .s{display:flex;align-items:center;gap:8px}$ .s em{font-style:normal;font-weight:600;padding:3px 8px;border-radius:6px;background:#fff;border:1px solid #d1d6db}' +
        '$ .s i{width:38px;height:38px;border-radius:50%;background:#fff;border:1px solid #d1d6db;display:grid;place-items:center;margin-right:5px}$ .s .ic{width:17px;height:17px}' +
        '$ .fb{width:48px;height:48px;border-radius:50%;background:var(--b);color:#fff;display:grid;place-items:center}$ .fb .ic{width:22px;height:22px}' +
        '$ .tp{width:42px;height:42px;border-radius:50%;background:#fff;border:1px solid #d1d6db;display:grid;place-items:center}$ .tp .ic{width:18px;height:18px}' +
        '$ .ch{display:flex;flex-direction:column;align-items:flex-end;gap:10px}$ .cw{width:190px;overflow:hidden}$ .cw .hd{padding:9px 12px;border-bottom:1px solid var(--ln);display:flex;flex-direction:column}' +
        '$ .bb{margin:10px 12px;padding:7px 10px;border-radius:10px;background:var(--bg2);font-size:12px;width:max-content}$ .in2{margin:0 8px 8px;padding:7px 10px;border:1px solid var(--ln);border-radius:8px;color:#b0b8c1;font-size:12px}' +
        '$ .lc{position:relative;width:48px;height:48px;border-radius:50%;background:var(--b);color:#fff;display:grid;place-items:center}$ .lc .ic{width:22px;height:22px}$ .lc .bdg{position:absolute;right:-2px;top:-2px}',
    },
    merged: [
      { id: 'chat-launcher', ko: '채팅 상담 버튼', part: 'Chat launcher', en: 'Chat Launcher / Chat Widget',
        aka: ['채팅 위젯', '상담 버튼', '1:1 문의 버튼', 'Live Chat Widget', 'Messenger Launcher'],
        find: '오른쪽 아래 말풍선 동그란 버튼 상담 채팅 창 열림 고객센터 채널톡' },
    ],
    demo: {
      html: '<div class="scr wide fw"><div class="phone"><div class="ct">' + H.rows([['오늘 점심 메뉴', '', 'c1'], ['산책 코스 추천', '', 'c2'], ['주말 계획', '', 'c3'], ['책 리뷰', '', 'c4']]) + '</div><div class="dim"></div><div class="sd"><span class="s s2"><em>글쓰기</em><i>' + I.edit + '</i></span><span class="s s1"><em>사진</em><i>' + I.image + '</i></span></div><span class="fb">' + I.plus + '</span></div>' +
        '<div class="site"><div class="ct2"><b>고객센터</b>' + H.lines([70, 90, 60, 85, 75, 50, 80, 65, 90, 70, 55, 85, 60, 75, 90, 50]) + '</div>' +
        '<div class="cw"><div class="ch"><b>상담</b><span>보통 5분 안에 답해요</span></div><div class="bb">무엇을 도와드릴까요?</div><div class="in2">메시지 입력…</div></div>' +
        '<div class="lc"><span class="i1">' + I.msg + '</span><span class="i2">' + I.x + '</span><span class="bdg">1</span></div></div></div>',
      css: '$ .fw{display:flex;gap:10px;align-items:center;padding:8px}$ .phone{flex:none;height:170px}$ .ct{padding:14px 8px}$ .row{padding:5px 6px}$ .th{width:22px;height:22px}' +
        '$ .fb{position:absolute;right:10px;bottom:10px;width:38px;height:38px;border-radius:50%;background:var(--b);color:#fff;display:grid;place-items:center;box-shadow:0 4px 12px rgba(49,130,246,.45);z-index:7;transition:transform .25s}' +
        '$ .fb .ic{width:18px;height:18px;transition:transform .25s}$ .fb.on .ic{transform:rotate(135deg)}' +
        '$ .sd{position:absolute;right:14px;bottom:56px;display:flex;flex-direction:column;gap:8px;align-items:flex-end;z-index:7}' +
        '$ .s{display:flex;align-items:center;gap:6px;opacity:0;transform:translateY(10px) scale(.8);transition:all .22s}$ .sd.on .s{opacity:1;transform:none}$ .sd.on .s2{transition-delay:.06s}' +
        '$ .s em{font-style:normal;font-size:9px;font-weight:700;color:var(--ink);background:#fff;padding:3px 7px;border-radius:6px}$ .s i{width:30px;height:30px;border-radius:50%;background:#fff;display:grid;place-items:center;color:var(--b)}$ .s .ic{width:14px;height:14px}' +
        '$ .site{position:relative;flex:1;min-width:0;height:180px;overflow:hidden;border-radius:10px;box-shadow:inset 0 0 0 1px var(--ln)}$ .ct2{padding:10px}$ .ct2 b{font-size:12px;display:block;margin-bottom:4px}' +
        '$ .tp{position:absolute;right:12px;bottom:52px;width:28px;height:28px;border-radius:50%;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.18),0 0 0 1px rgba(0,0,0,.04);display:grid;place-items:center;opacity:0;transform:translateY(10px);transition:opacity .25s,transform .25s;z-index:3;pointer-events:none}' +
        '$ .tp.on{opacity:1;transform:none;pointer-events:auto}$ .tp .ic{width:13px;height:13px}$ .tp.pressed{transform:scale(.9)}' +
        '$ .lc{position:absolute;right:8px;bottom:8px;width:36px;height:36px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;box-shadow:0 4px 12px rgba(0,0,0,.2);z-index:4}$ .lc>span{grid-area:1/1;transition:transform .25s,opacity .2s}$ .lc .ic{width:16px;height:16px}' +
        '$ .i2{opacity:0;transform:rotate(-90deg)}$ .lc.on .i1{opacity:0;transform:rotate(90deg)}$ .lc.on .i2{opacity:1;transform:none}$ .lc .bdg{position:absolute;top:-3px;right:-3px;transition:opacity .2s}$ .lc.on .bdg,$ .lc.rd .bdg{opacity:0}' +
        '$ .cw{position:absolute;left:8px;right:8px;bottom:52px;border-radius:12px;background:#fff;box-shadow:0 8px 28px rgba(20,30,60,.2);overflow:hidden;opacity:0;transform:translateY(8px) scale(.97);transform-origin:bottom right;transition:all .2s;pointer-events:none;z-index:5}$ .cw.on{opacity:1;transform:none;pointer-events:auto}' +
        '$ .ch{background:var(--ink);color:#fff;padding:7px 9px;display:flex;flex-direction:column}$ .ch b{font-size:11px}$ .ch span{font-size:8.5px;opacity:.7}$ .bb{margin:7px;padding:6px 8px;border-radius:9px 9px 9px 3px;background:var(--bg2);font-size:9.5px}$ .in2{margin:0 7px 7px;padding:5px 8px;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ln);font-size:9.5px;color:#b0b8c1}',
      play: async S => {
        await S.tap('.fb');
        S.on('.fb'); S.on('.sd'); S.on('.dim');
        await S.w(1200);
        await S.tap('.fb');
        S.off('.fb'); S.off('.sd'); S.off('.dim');
        await S.w(300);
        await S.tap('.lc'); S.on('.lc'); S.on('.cw');
        await S.w(1300);
        await S.tap('.lc'); S.off('.lc'); S.off('.cw'); S.on('.lc', 'rd');
        await S.w(600); S.off('.lc', 'rd'); S.hide();
      },
    },
  });

  T(N, {
    id: 'back-to-top', ko: '맨 위로 버튼', en: 'Back to Top Button',
    ai: 'Back-to-top button',
    desc: '스크롤을 많이 내리면 나타나, 누르면 페이지 맨 위로 이동하는 버튼',
    aka: ['TOP 버튼', '탑 버튼', '스크롤 탑 버튼', '위로 가기', 'Scroll to top'],
    find: '위로 화살표 버튼 맨위로 스크롤 올리기 오른쪽 아래 동그란 버튼 top',
    more: '스크롤을 많이 내리면 화면 구석에 나타나, 누르면 페이지 맨 위로 부드럽게 이동하는 버튼\n## 사용\n- 여러 화면 높이의 긴 페이지(예: 상품 목록, 긴 글, [[infinite-scroll|무한 스크롤]] 피드)\n## 효과\n- 빠른 복귀: 메뉴·검색이 있는 맨 위로 한 번에 돌아감\n- 화면 정리: 필요할 때만 나타나 내용을 덜 가림\n## 구현\n- 한 화면 높이쯤 내리면 나타나고, 맨 위에 닿으면 사라짐\n- 이동은 부드럽게(smooth scroll). 이동 뒤 키보드 포커스도 맨 위로\n- [[fab|플로팅 버튼]]과 겹치지 않게 그 위에 둠\n## 대안\n- [[hide-header|숨는 헤더]]: 위로 조금만 올려도 메뉴가 다시 나올 때\n- [[scrollspy|목차 하이라이트]]: 원하는 섹션으로 바로 갈 때',
    ask: '한 화면 이상 스크롤하면 오른쪽 아래에 back-to-top button을 보여 줘. 누르면 맨 위로 부드럽게 올라가고, 맨 위에 닿으면 버튼을 숨겨 줘.',
    rel: ['fab', 'hide-header', 'scroll-progress', 'infinite-scroll'],
    parts: [
      ['.tp', 'Back-to-top button', '맨 위로 버튼', 1, .5],
    ],
    anat: {
      html: '<div class="sp"><span class="tp">' + I.arrowUp + '</span></div>',
      css: '$ .tp{width:42px;height:42px;border-radius:50%;background:#fff;border:1px solid #d1d6db;display:grid;place-items:center}$ .tp .ic{width:18px;height:18px}',
    },
    demo: {
      html: '<div class="scr wide"><div class="site"><div class="ct2"><b>고객센터</b>' + H.lines([70, 90, 60, 85, 75, 50, 80, 65, 90, 70, 55, 85, 60, 75, 90, 50]) + '</div>' +
        '<span class="tp">' + I.arrowUp + '</span></div></div>',
      css: '$ .site{position:relative;height:170px;overflow:hidden;border-radius:10px;box-shadow:inset 0 0 0 1px var(--ln)}$ .ct2{padding:10px}$ .ct2 b{font-size:12px;display:block;margin-bottom:4px}' +
        '$ .tp{position:absolute;right:12px;bottom:12px;width:30px;height:30px;border-radius:50%;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.18),0 0 0 1px rgba(0,0,0,.04);display:grid;place-items:center;opacity:0;transform:translateY(10px);transition:opacity .25s,transform .25s;z-index:3;pointer-events:none}' +
        '$ .tp.on{opacity:1;transform:none;pointer-events:auto}$ .tp .ic{width:14px;height:14px}',
      init: S => {
        S.y = 0;
        S.sy = v => { S.y = Math.max(-200, Math.min(0, v)); S.q('.ct2').style.transform = 'translateY(' + S.y + 'px)'; S.q('.tp').classList.toggle('on', S.y < -60); };
      },
      play: async S => {
        S.sy(0);
        await S.to('.site', { y: .5 });
        await S.drag(0, -60, 1000, t => S.sy(-190 * t), 'out');
        await S.w(600);
        await S.tap('.tp');
        await S.anim(600, t => S.sy(-190 + 190 * t));
        await S.w(800); S.hide();
      },
    },
  });

  T(N, {
    id: 'pagination', ko: '페이지네이션', en: 'Pagination / Load More',
    ai: 'Pagination',
    desc: '긴 목록을 번호로 넘기거나, 버튼으로 이어서 불러오는 방식',
    aka: ['목록 나눠 보기', '페이징', '쪽 번호', '페이지 번호', '목록 더 불러오기'],
    find: '페이지 넘기기 쪽 넘기기 1 2 3 4 5 번호 다음 페이지 이전 페이지 숫자 버튼 게시판 아래',
    more: '긴 목록을 다 보여 주지 않고 나눠서 보여 주는 방법\n## 사용\n- pagination: 번호를 눌러 쪽을 넘김. 게시판, 검색 결과\n- load more button: 누를 때마다 다음 내용을 아래에 붙임\n## 효과\n- 위치 기억: 몇 쪽에 무엇이 있었는지 기억하고 돌아옴\n- 끝이 보임: 전체 분량을 알고, [[footer|푸터]]에도 닿음\n## 구현\n- 이전·다음 버튼, 현재 쪽 강조, 쪽이 많으면 ‘…’로 줄임\n- load more에는 남은 개수를 함께 보여 주기도 함\n## 대안\n- [[infinite-scroll|무한 스크롤]]: 계속 훑어보는 피드',
    ask: '게시판 목록 아래에 pagination을 넣어 줘. 번호는 한 번에 5개를 보여 줘. 양옆에 이전/다음 화살표를 둬. 리뷰 목록은 load more button으로 3개씩 더 불러와 줘.',
    rel: ['infinite-scroll', 'table', 'accordion'],
    parts: [
      ['.pn span:nth-child(1)', 'Previous button', '이전 버튼', 0, .5],
      ['.pn span.on', 'Current page', '현재 페이지', .5, 1],
      ['.pn span:last-child', 'Next button', '다음 버튼', 1, .5],
      ['.lm', 'Load more button', '더 보기 버튼', .5, 1],
    ],
    anat: {
      cols: [['페이지네이션', 'Pagination', ['.sp:nth-child(1)']], ['더 보기 버튼', 'Load more button', ['.p2']]],
      html: '<div class="sp"><div class="pn"><span>' + I.chevL + '</span><span class="on">1</span><span>2</span><span>3</span><span>' + I.chevR + '</span></div></div>' +
        '<div class="sp p2 sf">' + '<i class="it"></i>'.repeat(3) + '<div class="lm">더 보기</div></div>',
      css: '$ .pn{display:flex;gap:4px}$ .pn span{min-width:34px;height:34px;display:grid;place-items:center;border-radius:8px;border:1px solid #d1d6db;background:#fff;font-weight:600}$ .pn .ic{width:16px;height:16px}$ .pn .on{background:var(--ink);border-color:var(--ink);color:#fff}' +
        '$ .p2,$ .p3{width:150px;padding:8px}$ .it{display:block;height:30px;border-radius:6px;background:var(--bg2)}$ .it+.it{margin-top:6px}' +
        '$ .lm{margin-top:8px;height:32px;border:1px solid #d1d6db;border-radius:6px;display:grid;place-items:center;font-weight:600;font-size:12px}$ .ld{height:40px;display:grid;place-items:center}$ .spin{animation:none}$ .p3{overflow:hidden}$ .p3 .it,$ .p3 .ld{transition:none}$ .pn span{transition:background .15s,color .15s}$ .lm.ld2{color:var(--mut)}$ .it.new{background:var(--b2)}$ .it{transition:background .4s}',
      // 번호를 누르면 그 페이지로 간다. ‘더 보기’를 누르면 아래에 더 불러온다
      play: async S => {
        const ps = S.qa('.pn span');
        for (const k of [2, 3]) { await S.tap(ps[k]); ps.forEach((p, j) => p.classList.toggle('on', j === k)); await S.w(350); }
        await S.tap('.lm'); S.on('.lm', 'ld2'); S.txt('.lm', '불러오는 중…'); await S.w(700);
        S.txt('.lm', '더 보기'); S.off('.lm', 'ld2'); S.qa('.p2 .it').forEach(i => i.classList.add('new')); await S.w(500); S.qa('.p2 .it').forEach(i => i.classList.remove('new'));
        S.hide(); await S.w(900);
      },
    },
    merged: [
      { id: 'load-more', ko: '더 보기 버튼', part: 'Load more button', en: 'Load More Button',
        aka: ['목록 더 보기', 'See more'],
        find: '더보기 버튼 누르면 아래 목록이 늘어남 펼치기 더 불러오기' },
    ],
    demo: {
      mouse: true,
      html: '<div class="scr"><div class="pcs">' +
        '<div class="pc p1"><div class="t2">번호로 넘기기</div><div class="vp"><div class="ct"></div></div><div class="pn"><span>' + I.chevL + '</span><span class="on">1</span><span>2</span><span>3</span><span>' + I.chevR + '</span></div></div>' +
        '<div class="pc p2"><div class="t2">더 보기 버튼</div><div class="vp"><div class="ct"><div class="ls"></div><div class="lm">더 보기</div></div></div></div>' +
        '</div></div>',
      css: '$ .pcs{display:flex;gap:8px}$ .pc{flex:1;min-width:0}$ .pc .t2{font-size:9.5px;margin-bottom:4px;white-space:nowrap}' +
        '$ .vp{height:118px;overflow:hidden;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ln);position:relative}$ .ct{padding:4px;transition:transform .4s cubic-bezier(.3,.8,.3,1),opacity .2s}' +
        '$ .mr{display:flex;align-items:center;gap:5px;height:24px;padding:0 3px;font-size:9.5px;font-weight:600}$ .mr i{width:14px;height:14px;border-radius:4px;flex:none}$ .mr.nw{animation:pgIn .35s}@keyframes pgIn{from{opacity:0;transform:translateY(6px)}}' +
        '$ .pn{display:flex;justify-content:center;gap:1px;margin-top:6px}$ .pn span{width:17px;height:20px;border-radius:5px;display:grid;place-items:center;font-size:10px;font-weight:700;color:#4e5968;transition:all .2s}$ .pn span .ic{width:11px;height:11px}$ .pn span.on{background:var(--ink);color:#fff}' +
        '$ .lm{margin:4px 2px 2px;height:22px;border-radius:6px;background:var(--bg2);display:grid;place-items:center;font-size:9.5px;font-weight:700;color:#4e5968}$ .lm .spin{width:11px;height:11px;border-width:2px}' +
        '$ .ld{display:grid;place-items:center;height:26px}$ .ld .spin{width:13px;height:13px;border-width:2px}',
      init: S => {
        S.mk = (a, b) => { let h = ''; for (let k = a; k < b; k++) h += '<div class="mr"><i class="c' + (k % 6 + 1) + '"></i>글 ' + (k + 1) + '</div>'; return h; };
        S.add = (sel, a, b) => { const t = document.createElement('div'); t.innerHTML = S.mk(a, b); Array.from(t.children).forEach(r => { r.classList.add('nw'); S.q(sel).appendChild(r); }); };
        S.fit = col => { const vp = S.q(col + ' .vp'), ct = S.q(col + ' .ct'); ct.style.transform = 'translateY(' + -Math.max(0, ct.offsetHeight - vp.clientHeight) + 'px)'; };
        S.page = i => { S.qa('.pn span').forEach((s, j) => s.classList.toggle('on', j === i + 1)); S.q('.p1 .ct').innerHTML = S.mk(i * 4, i * 4 + 4); };
        S.end3 = () => { S.y3 = 1e4; S.scroll3(0); };
        S.y3 = 0; S.n2 = 3; S.n3 = 5;
        S.scroll3 = dy => {
          const vp = S.q('.p3 .vp'), ct = S.q('.p3 .ct'), max = Math.max(0, ct.offsetHeight - vp.clientHeight);
          S.y3 = Math.max(0, Math.min(max, S.y3 + dy)); ct.style.transform = 'translateY(' + -S.y3 + 'px)';
          return S.y3 >= max - 4;
        };
        S.page(0);
        S.q('.p2 .ls').innerHTML = S.mk(0, 3);
      },
      play: async S => {
        await S.tap('.pn span:nth-child(3)');
        S.css('.p1 .ct', { opacity: 0 }); await S.w(200); S.page(1); S.css('.p1 .ct', { opacity: 1 });
        await S.w(500);
        await S.tap('.lm'); S.q('.lm').innerHTML = '<div class="spin"></div>';
        await S.w(600);
        S.add('.p2 .ls', 3, 6); S.q('.lm').textContent = '더 보기'; S.fit('.p2');
        await S.w(900);
        S.hide();
      },
    },
  });

  T(N, {
    id: 'infinite-scroll', ko: '무한 스크롤', en: 'Infinite Scroll',
    ai: 'Infinite scroll',
    desc: '목록 끝에 닿으면 다음 내용을 저절로 불러와 붙이는 방식',
    aka: ['인피니트 스크롤', '자동 불러오기', '끝없는 스크롤', 'Endless scroll'],
    find: '계속 내려도 끝이 없음 자동으로 더 불러옴 피드 스크롤 로딩 아래 스피너',
    more: '목록 끝에 가까워지면 다음 내용을 자동으로 불러와 아래에 붙이는 방식\n## 사용\n- SNS 피드처럼 특정 항목을 찾기보다 계속 훑어보는 화면\n## 효과\n- 끊김 없음: 누를 것이 없어 흐름이 이어짐\n## 구현\n- 불러오는 동안 목록 끝에 [[spinner|스피너]] 또는 [[skeleton|스켈레톤]]\n- 끝에 닿기 전에 미리 불러오면 기다림이 줄어듦\n- 단점: [[footer|푸터]]에 닿기 어렵고, 보던 위치로 돌아오기 어려움\n## 대안\n- [[pagination|페이지네이션]]: 검색 결과처럼 위치가 중요할 때',
    ask: '피드를 infinite scroll로 바꿔 줘. 목록 끝에서 300px 전에 다음 20개를 불러와 줘. 불러오는 동안 목록 아래에 spinner를 보여 줘.',
    rel: ['pagination', 'spinner', 'skeleton', 'pull-to-refresh'],
    parts: [
      ['.it:nth-child(1)', 'Loaded items', '불러온 항목', 0, .5],
      ['.it.new', 'Appended items', '새로 붙은 항목', 1, .5],
      ['.ld', 'Loading indicator', '불러오는 중 표시', 1, .5],
    ],
    anat: {
      html: '<div class="sp p3 sf"><div class="ls">' + '<i class="it"></i>'.repeat(3) + '<i class="it new"></i><i class="it new"></i></div><div class="ld"><i class="spin"></i></div></div>',
      css: '$ .p3{width:170px;padding:8px}$ .it{display:block;height:24px;border-radius:6px;background:var(--bg2);transition:background .4s,opacity .3s}$ .it+.it{margin-top:6px}$ .it.new{background:var(--b2)}$ .it.hz{opacity:0}$ .ld{height:36px;display:grid;place-items:center}',
      init: S => { S.on('.it.new', 'hz'); },
      play: async S => {
        await S.w(700);
        await S.w(900);
        S.off('.it.new', 'hz');
        await S.w(1500);
      },
    },
    demo: {
      html: '<div class="phone"><div class="vp"><div class="ct"><div class="ls"></div><div class="ld"><div class="spin"></div></div></div></div></div>',
      css: '$ .vp{position:absolute;inset:0;overflow:hidden}$ .ct{padding:16px 8px 8px}$ .mr{display:flex;align-items:center;gap:6px;padding:6px;margin-bottom:6px;border-radius:8px;background:var(--bg2);font-size:9.5px;font-weight:600}$ .mr i{width:18px;height:18px;border-radius:5px;flex:none}' +
        '$ .mr.nw{animation:isIn .35s}@keyframes isIn{from{opacity:0;transform:translateY(6px)}}$ .ld{display:grid;place-items:center;height:28px}$ .ld .spin{width:14px;height:14px;border-width:2px}',
      init: S => {
        S.mk = (a, b) => { let h = ''; for (let k = a; k < b; k++) h += '<div class="mr"><i class="c' + (k % 6 + 1) + '"></i>새 글 ' + (k + 1) + '</div>'; return h; };
        S.add = (a, b) => { const t = document.createElement('div'); t.innerHTML = S.mk(a, b); Array.from(t.children).forEach(r => { r.classList.add('nw'); S.q('.ls').appendChild(r); }); };
        S.y = 0;
        S.go = y => { const vp = S.q('.vp'), ct = S.q('.ct'), max = Math.max(0, ct.offsetHeight - vp.clientHeight); S.y = Math.max(0, Math.min(max, y)); ct.style.transform = 'translateY(' + -S.y + 'px)'; return max; };
        S.q('.ls').innerHTML = S.mk(0, 5);
      },
      play: async S => {
        await S.to('.phone', { y: .75 });
        let y0 = S.y, m = S.go(1e4); S.go(y0);
        await S.drag(0, -50, 900, t => S.go(y0 + (m - y0) * t), 'out');
        await S.w(800);
        S.add(5, 9);
        await S.w(500);
        await S.to('.phone', { y: .75 });
        y0 = S.y; m = S.go(1e4); S.go(y0);
        await S.drag(0, -50, 900, t => S.go(y0 + (m - y0) * t), 'out');
        await S.w(800);
        S.add(9, 13);
        await S.w(600); S.hide();
      },
    },
  });
})();
