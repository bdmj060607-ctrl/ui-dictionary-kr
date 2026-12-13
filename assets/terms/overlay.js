/* 오버레이 */
(function () {
  const N = 'overlay';
  const lab = t => '<div class="lb">' + t + '</div>';
  const BASE = '$ .lb{font-size:11px;font-weight:700;color:#4e5968;margin-bottom:5px}$ .msg{font-size:10px;margin-top:5px;min-height:13px;transition:color .2s}';
  /* 캐스케이더 데이터와 열 그리기: 고른 경로(path)에 따라 열을 다시 만든다 */
  const CC = { 서울: { 강남구: ['역삼동', '삼성동', '대치동'], 서초구: ['반포동', '방배동', '서초동'], 송파구: ['잠실동', '문정동', '가락동'] }, 부산: { 해운대구: ['우동', '중동', '좌동'], 수영구: ['광안동', '남천동', '민락동'], 부산진구: ['부전동', '전포동', '양정동'] }, 대구: { 중구: ['동인동', '삼덕동', '대봉동'], 수성구: ['범어동', '만촌동', '수성동'], 달서구: ['감삼동', '두류동', '본리동'] } };
  const ccDraw = (cc, path) => {
    const lists = [Object.keys(CC)];
    if (path[0]) lists.push(Object.keys(CC[path[0]]));
    if (path[1]) lists.push(CC[path[0]][path[1]]);
    cc.innerHTML = lists.map((c, k) => '<div class="col">' + c.map(v => '<span' + (v === path[k] ? ' class="sel"' : '') + '>' + v + (k < 2 ? '<em>›</em>' : '') + '</span>').join('') + '</div>').join('') + '<div class="col"></div>'.repeat(3 - lists.length);
  };

  T(N, {
    id: 'account-menu', ko: '계정 메뉴', en: 'Account Menu / User Menu',
    ai: 'Account menu',
    desc: '오른쪽 위 프로필 사진을 누르면 열리는 내 계정 메뉴',
    aka: ['유저 메뉴', '프로필 메뉴', '내 정보 메뉴', 'User Menu', 'Profile Dropdown'],
    find: '오른쪽 위 프로필 사진 누르면 메뉴 로그아웃 내 정보 설정 동그란 사진',
    more: '화면 오른쪽 위의 아바타를 누르면 열리는 계정 관련 메뉴\n## 사용\n- 로그인한 사용자가 있는 모든 서비스\n## 효과\n- 일관된 위치: 계정 기능은 늘 오른쪽 위에 있다는 관례를 따름\n## 구현\n- 맨 위 이름과 이메일, 아래 프로필·설정, 맨 아래에 떨어진 로그아웃\n## 대안\n- [[dropdown-menu|드롭다운 메뉴]]: 계정 외의 명령',
    rel: ['dropdown-menu', 'gnb'],
    parts: [
      ['.av', 'Avatar trigger', '여는 버튼', .5, 0],
      ['.who', 'Account info', '계정 정보', 0, .5],
      ['.mn .mi:nth-child(2)', 'Menu item', '메뉴 항목', 0, .5],
      ['.mn .out', 'Sign out', '로그아웃', 0, .5],
    ],
    anat: {
      html: '<div class="sp"><span class="av a3">' + I.user + '</span><div class="mn sf"><div class="who"><b>내 계정</b><span class="cap">무료 플랜</span></div><span class="mi">' + I.user + '프로필</span><span class="mi">' + I.sliders + '설정</span><span class="mi out">로그아웃</span></div></div>',
      css: '$ .sp{display:flex;flex-direction:column;align-items:flex-end}$ .av{width:34px;height:34px}$ .mn{margin-top:4px;width:190px}$ .who{display:flex;flex-direction:column;padding:6px 8px 8px;margin-bottom:4px;border-bottom:1px solid var(--ln)}$ .out{color:var(--red)}$ .mn{transition:opacity .18s,visibility .18s}$ .mn.hz{visibility:hidden;opacity:0}$ .av,$ .mi{cursor:pointer}$ .mi:hover,$ .mi.hv{background:var(--bg2)}',
      // 프로필 사진을 누르면 계정 메뉴가 열리고, 항목을 고르면 닫힌다
      init: S => S.on('.mn', 'hz'),
      play: async S => {
        await S.tap('.av'); S.off('.mn', 'hz'); await S.w(400);
        for (const k of [2, 3]) { await S.to('.mi:nth-child(' + k + ')', { x: .3, d: 350 }); S.off('.mi', 'hv'); S.on('.mi:nth-child(' + k + ')', 'hv'); await S.w(450); }
        await S.tap('.mi:nth-child(3)'); S.off('.mi', 'hv'); S.on('.mn', 'hz'); await S.w(300); S.hide();
      },
      live: root => {
        const mn = root.querySelector('.mn');
        root.addEventListener('click', e => { if (e.target.closest('.av')) mn.classList.toggle('hz'); else if (e.target.closest('.mi')) mn.classList.add('hz'); });
      },
    },
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="padding:0;height:180px"><div class="hdr"><b>Workspace</b><span class="av a3">' + I.user + '</span></div><div class="bd2">' + H.lines([80, 60, 90, 70]) + '</div>' +
        '<div class="am"><div class="who"><b>내 계정</b><span>무료 플랜</span></div><div class="mi">' + I.user + '프로필</div><div class="mi">' + I.sliders + '설정</div><div class="mi out">로그아웃</div></div></div>',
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
    },
  });

  T(N, {
    id: 'dropdown-menu', ko: '드롭다운 메뉴', en: 'Dropdown Menu',
    ai: 'Dropdown menu',
    desc: '버튼을 누르면 아래로 펼쳐지는 명령 목록',
    aka: ['드롭다운', '풀다운 메뉴', '메뉴 버튼', '명령 메뉴'],
    find: '누르면 아래로 펼쳐지는 메뉴 화살표 버튼 목록 펼침',
    more: '버튼을 누르면 아래로 펼쳐지는 명령 목록\n## 사용\n- 한 버튼에 여러 명령을 담을 때(예: 더보기 ⋯, 정렬, 내보내기)\n## 효과\n- 화면 정리: 자주 쓰지 않는 명령을 숨겨 둠\n## 구현\n- 항목 오른쪽 ›는 하위 메뉴. 마우스를 올리면 옆으로 nested submenu가 열림\n- 위험한 명령은 빨간 글자, 맨 아래\n## 대안\n- [[select|드롭다운과 피커]]: 명령이 아니라 값을 고를 때\n- [[context-menu|컨텍스트 메뉴]]: 누른 대상에 맞는 명령',
    rel: ['context-menu', 'select', 'split-button', 'cascader'],
    parts: [
      ['.bt', 'Trigger button', '여는 버튼', .5, 0],
      ['.dd', 'Dropdown menu', '드롭다운 메뉴', 1, .12],
      ['.dd .i1', 'Menu item', '메뉴 항목', 0, .5],
      ['.sbm', 'Nested submenu', '하위 메뉴', 1, .5],
    ],
    anat: {
      side: { 1: 'r', 2: 'l' },
      html: '<div class="sp sd"><span class="bt">' + I.plus + '새로 만들기' + I.chevD + '</span>' +
        '<div class="dd sf"><span class="i1">' + I.file + '문서</span><span class="i2">' + I.folder + '폴더</span><span class="par">' + I.upload + '공유<em>›</em></span></div>' +
        '<div class="sbm sf"><span>링크 복사</span><span>이메일</span><span>메시지</span></div></div>',
      css: '$ .sd{width:272px;height:212px}' +
        '$ .bt{position:absolute;left:0;top:0;display:flex;align-items:center;gap:6px;height:34px;padding:0 12px;border:1px solid #d1d6db;border-radius:8px;background:#fff;font-weight:700;cursor:pointer}$ .bt .ic{width:14px;height:14px}' +
        '$ .dd{position:absolute;left:0;top:42px;width:150px;padding:5px}$ .sbm{position:absolute;left:156px;top:111px;width:116px;padding:5px}' +
        '$ .dd span,$ .sbm span{display:flex;gap:8px;align-items:center;height:30px;padding:0 8px;border-radius:6px;font-weight:600;cursor:pointer}$ .dd .ic{width:15px;height:15px;color:var(--mut)}$ .dd em{margin-left:auto;font-style:normal;color:var(--mut)}$ .dd .par{background:var(--bg2)}' +
        '$ .dd span:hover,$ .sbm span:hover{background:var(--bg2)}$ .hz{visibility:hidden}',
      // 버튼을 누르면 열리고 닫힌다. ‘공유’에 마우스를 올리면 하위 메뉴가 열린다. 항목을 누르면 닫힌다
      live: root => {
        const dd = root.querySelector('.dd'), sb = root.querySelector('.sbm'), par = root.querySelector('.par');
        const close = () => { dd.classList.add('hz'); sb.classList.add('hz'); };
        root.addEventListener('click', e => {
          if (e.target.closest('.bt')) { if (dd.classList.contains('hz')) dd.classList.remove('hz'); else close(); }
          else if (e.target.closest('.dd span:not(.par), .sbm span')) close();
        });
        dd.addEventListener('pointerover', e => {
          const it = e.target.closest('span');
          if (!it) return;
          sb.classList.toggle('hz', it !== par);
          par.style.background = it === par ? '' : 'none';
        });
      },
    },
    merged: [
      { id: 'submenu', ko: '하위 메뉴', part: 'Nested submenu', en: 'Submenu',
        aka: ['서브메뉴', '중첩 메뉴', '플라이아웃 메뉴', 'Flyout Menu', 'Cascading Menu'],
        find: '메뉴에서 옆으로 또 메뉴 펼쳐짐 화살표 있는 메뉴 항목 마우스 올리면 옆에 열림' },
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="height:184px;padding:12px"><div class="between"><b>내 파일</b><button class="btn bt">' + I.plus + '새로 만들기' + I.chevD + '</button></div>' +
        '<div class="fl2">' + [[I.folder, '사진'], [I.file, '기획서'], [I.file, '회의록']].map(f => '<div class="fr"><span class="fi">' + f[0] + '</span><span class="grow">' + f[1] + '</span></div>').join('') + '</div>' +
        '<div class="dd"><span>' + I.file + '문서</span><span>' + I.folder + '폴더</span><span class="par">' + I.upload + '공유<em>›</em></span></div>' +
        '<div class="sbm"><span>링크 복사</span><span>이메일</span></div></div>',
      css: '$ .bt{height:28px;padding:0 10px;font-size:11px;gap:4px}$ .bt .ic{width:13px;height:13px}$ .bt .ic:last-child{transition:transform .25s}$ .bt.on .ic:last-child{transform:rotate(180deg)}' +
        '$ .fl2{margin-top:8px}$ .fr{display:flex;align-items:center;gap:8px;padding:6px 4px;border-top:1px solid var(--ln);font-size:11px;font-weight:600}$ .fi{color:var(--b);display:grid}$ .fi .ic{width:16px;height:16px}' +
        '$ .dd,$ .sbm{position:absolute;background:#fff;border-radius:10px;padding:4px;box-shadow:0 8px 24px rgba(0,0,0,.14),0 0 0 1px rgba(0,0,0,.04);opacity:0;transition:opacity .18s,transform .18s;pointer-events:none;z-index:4;font-size:11px}' +
        '$ .dd{right:56px;top:44px;width:112px;transform-origin:top right;transform:scale(.92) translateY(-6px)}$ .sbm{right:12px;top:100px;width:84px;transform:translateX(4px);z-index:5}' +
        '$ .dd.on,$ .sbm.on{opacity:1;transform:none;pointer-events:auto}' +
        '$ .dd span,$ .sbm span{display:flex;gap:7px;align-items:center;padding:6px 7px;border-radius:7px;font-weight:600;transition:background .15s}$ .dd span .ic{width:13px;height:13px;color:var(--mut)}$ .dd em{margin-left:auto;font-style:normal;color:var(--mut)}' +
        '$ .dd span.hv,$ .sbm span.hv{background:var(--bg2)}',
      play: async S => {
        await S.tap('.bt');
        S.on('.bt'); S.on('.dd');
        await S.to('.dd span:nth-child(1)', { x: .4 }); S.on('.dd span:nth-child(1)', 'hv'); await S.w(300);
        await S.to('.par', { x: .5 }); S.off('.dd span', 'hv'); S.on('.par', 'hv'); await S.w(250); S.on('.sbm');
        await S.to('.sbm span:nth-child(1)', { x: .4 }); S.on('.sbm span:nth-child(1)', 'hv'); await S.w(700);
        await S.tap('.sbm span:nth-child(1)');
        S.off('.sbm'); S.off('.dd'); S.off('.bt'); S.off('span', 'hv');
        await S.w(500); S.hide();
      },
    },
  });

  T(N, {
    id: 'context-menu', ko: '컨텍스트 메뉴', en: 'Context Menu',
    ai: 'Context menu',
    desc: '오른쪽 클릭이나 길게 누른 자리에 뜨는 메뉴',
    aka: ['우클릭 메뉴', '오른쪽 클릭 메뉴', '바로가기 메뉴', '팝업 메뉴'],
    find: '오른쪽 클릭 우클릭 마우스 오른쪽 버튼 메뉴 길게 누르면 나오는 메뉴',
    more: '누른 대상에 맞는 명령만 그 자리에 보여 주는 메뉴\n## 사용\n- 데스크톱 오른쪽 클릭, 모바일 [[long-press|길게 누르기]]\n- 파일, 메시지, 목록 항목처럼 대상마다 할 일이 다를 때\n## 효과\n- 맥락 맞춤: 지금 대상에 쓸 수 있는 명령만 보여 줌\n- 빠른 실행: 마우스나 손가락이 있던 자리에 뜸\n## 구현\n- 되돌리기 어려운 명령은 빨간 글자로 맨 아래, 선으로 나눔\n- 숨은 기능이라 같은 명령을 다른 곳에도 둠\n## 대안\n- [[dropdown-menu|드롭다운 메뉴]]: 눈에 보이는 버튼으로 열 때',
    rel: ['dropdown-menu', 'long-press', 'bottom-sheet'],
    parts: [
      ['.fs .f.on', 'Target item', '우클릭한 항목', .5, 0],
      ['.cx', 'Context menu', '컨텍스트 메뉴', 1, .3],
      ['.cx .rd', 'Destructive action', '위험한 동작', 1, .5],
    ],
    anat: {
      html: '<div class="sp sc"><div class="fs"><div class="f"><span>' + I.folder + '</span>사진</div><div class="f on"><span>' + I.file + '</span>기획서</div><div class="f"><span>' + I.image + '</span>로고</div></div>' +
        '<div class="cx sf mn"><span>열기</span><span>이름 바꾸기</span><i></i><span class="rd">삭제</span></div></div>',
      css: '$ .sc{width:200px;height:190px}$ .fs{display:flex;gap:10px}$ .f{width:54px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 0;border-radius:8px;font-size:11.5px;cursor:context-menu}$ .f span .ic{width:26px;height:26px;color:#4e5968}$ .f.on{background:var(--b2)}' +
        '$ .cx{position:absolute;left:50px;top:74px;width:150px}$ .cx i{display:block;height:1px;margin:4px 2px;background:var(--ln)}$ .rd{color:var(--red)}$ .cx span{cursor:pointer}$ .cx span:hover{background:var(--bg2)}' +
        '$ .tap{position:absolute;left:92px;top:34px;width:26px;height:30px;pointer-events:none}$ .tap b{position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(25,31,40,.55)}$ .tap b+b{inset:7px;background:rgba(25,31,40,.35);border:0}$ .hz{visibility:hidden}',
      // 파일을 오른쪽 클릭하거나 길게 누르면 그 자리에 메뉴가 뜬다. 다른 곳을 누르면 닫힌다
      live: root => {
        const sc = root.querySelector('.sc'), cx = root.querySelector('.cx');
        const open = (f, x, y) => {
          sc.querySelectorAll('.f').forEach(e => e.classList.toggle('on', e === f));
          const r = sc.getBoundingClientRect();
          cx.style.left = Math.min(Math.max(0, x - r.left), sc.clientWidth - cx.offsetWidth) + 'px';
          cx.style.top = (y - r.top + 4) + 'px';
          cx.classList.remove('hz');
        };
        sc.addEventListener('contextmenu', e => { const f = e.target.closest('.f'); if (f) { e.preventDefault(); open(f, e.clientX, e.clientY); } });
        let hold = 0;
        sc.addEventListener('pointerdown', e => {
          const f = e.target.closest('.f');
          if (!f) { if (!e.target.closest('.cx') || e.target.closest('.cx span')) setTimeout(() => cx.classList.add('hz'), 120); return; }
          if (e.pointerType !== 'mouse') hold = setTimeout(() => open(f, e.clientX, e.clientY), 500);
        });
        ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => sc.addEventListener(ev, () => clearTimeout(hold)));
      },
    },
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="height:184px;padding:12px"><b>내 파일</b>' +
        '<div class="fl2">' + [[I.folder, '사진'], [I.file, '기획서'], [I.file, '회의록']].map(f => '<div class="fr"><span class="fi">' + f[0] + '</span><span class="grow">' + f[1] + '</span></div>').join('') + '</div>' +
        '<div class="rc">우클릭</div><div class="cx"><span>열기</span><span>이름 바꾸기</span><i></i><span class="rd">삭제</span></div></div>',
      css: '$ .fl2{margin-top:8px}$ .fr{display:flex;align-items:center;gap:8px;padding:6px 4px;border-top:1px solid var(--ln);font-size:11px;font-weight:600;border-radius:6px;transition:background .2s}$ .fr.on{background:var(--b2)}$ .fi{color:var(--b);display:grid}$ .fi .ic{width:16px;height:16px}' +
        '$ .cx{position:absolute;width:104px;background:#fff;border-radius:10px;padding:4px;box-shadow:0 8px 24px rgba(0,0,0,.14),0 0 0 1px rgba(0,0,0,.04);opacity:0;transform:scale(.95);transform-origin:top left;transition:opacity .18s,transform .18s;pointer-events:none;z-index:4;font-size:11px}$ .cx.on{opacity:1;transform:none}' +
        '$ .cx span{display:block;padding:5px 8px;border-radius:5px;font-weight:600}$ .cx span.hv{background:var(--b);color:#fff}$ .cx i{display:block;height:1px;background:var(--ln);margin:3px 4px}$ .rd{color:var(--red)}' +
        '$ .rc{position:absolute;font-size:9px;font-weight:800;background:var(--ink);color:#fff;border-radius:5px;padding:2px 5px;opacity:0;transition:opacity .2s;z-index:6}$ .rc.on{opacity:1}',
      play: async S => {
        const f = S.qa('.fr')[1];
        await S.to(f, { x: .35 });
        const p = S.pt(f, .35, .5), o = S.pt('.scr', 0, 0);
        p.x -= o.x; p.y -= o.y;
        S.css('.rc', { left: p.x + 12 + 'px', top: p.y - 22 + 'px' }); S.on('.rc');
        await S.tap(null);
        f.classList.add('on');
        const cx = S.q('.cx'), sh = S.q('.scr').clientHeight;
        S.css('.cx', { left: p.x + 2 + 'px', top: Math.min(p.y + 4, sh - cx.offsetHeight - 6) + 'px' }); S.on('.cx');
        await S.w(300); S.off('.rc');
        await S.to('.cx span:nth-of-type(2)', { x: .3, d: 300 }); S.on('.cx span:nth-of-type(2)', 'hv'); await S.w(700);
        await S.tap('.cx span:nth-of-type(2)');
        S.off('.cx'); S.off('.cx span', 'hv'); f.classList.remove('on');
        await S.w(500); S.hide();
      },
    },
  });

  T(N, {
    id: 'command-palette', ko: '커맨드 팔레트', en: 'Command Palette',
    ai: 'Command palette',
    desc: '단축키로 띄워 검색하듯 기능을 실행하는 창',
    aka: ['⌘K 메뉴', '명령 팔레트', '퀵 오픈', '스포트라이트 검색'],
    find: '단축키 검색창 명령 실행 cmd k 컨트롤 k 빠른 실행',
    more: '단축키(⌘K, Ctrl+K)로 여는, 기능 이름을 입력해 바로 실행하는 검색창\n## 사용\n- 기능이 많은 도구(예: VS Code, Notion, Slack)\n## 효과\n- 빠른 실행: 메뉴 위치를 몰라도 이름으로 찾음\n- 숙련자 속도: 손을 키보드에서 떼지 않음\n## 구현\n- 화면 가운데 [[modal|모달]]처럼 뜸\n- 명령 옆에 단축키 표시 → [[kbd|단축키 표시]]\n## 대안\n- [[search-bar|검색창]]: 기능이 아니라 내용을 찾을 때',
    rel: ['search-bar', 'modal'],
    parts: [
      ['.cp', 'Command palette', '명령 창', 1, .5],
      ['.ip', 'Search input', '검색칸', .5, 0],
      ['.ls .sel', 'Highlighted command', '고른 명령', 0, .5],
      ['.bd', 'Backdrop', '어두운 배경', .5, 1],
    ],
    anat: {
      html: '<div class="sp bd"><div class="cp"><div class="ip">' + I.search + '<span>설정</span></div><div class="ls mn"><span class="sel">' + I.sliders + '설정 열기</span><span>' + I.moon + '설정: 테마 바꾸기</span><span>' + I.link + '공유 링크 복사</span></div></div></div>',
      css: '$ .bd{padding:22px 20px;border-radius:10px;background:rgba(25,31,40,.55)}$ .cp{width:220px;background:#fff;border-radius:10px;overflow:hidden}' +
        '$ .ip{display:flex;align-items:center;gap:8px;height:40px;padding:0 12px;border-bottom:1px solid var(--ln)}$ .ip .ic{width:16px;height:16px;color:var(--mut)}$ .ls .sel{background:var(--b2)}$ .bd{transition:background .2s}$ .bd.off{background:transparent}$ .cp{transition:opacity .18s,transform .18s}$ .bd.off .cp{opacity:0;transform:scale(.96)}$ .ls span{transition:background .12s}$ .kc{position:absolute;right:8px;bottom:6px;font:700 11px/1 ui-monospace,monospace;padding:4px 6px;border:1px solid #d1d6db;border-radius:5px;background:#fff;opacity:0;transition:opacity .2s}$ .kc.on{opacity:1}',
      // 단축키(⌘K)를 누르면 창이 뜬다. 글자를 치고, 화살표로 명령을 고르고, Enter로 실행하면 닫힌다
      init: S => { S.on('.bd', 'off'); S.txt('.ip span', ''); S.q('.bd').insertAdjacentHTML('beforeend', '<span class="kc">⌘ K</span>'); },
      play: async S => {
        await S.w(300); S.on('.kc'); await S.w(500); S.off('.kc'); S.off('.bd', 'off'); await S.w(400);
        await S.type('.ip span', '설정', 220); await S.w(300);
        const ls = S.qa('.ls span');
        for (const k of [1, 0]) { await S.w(450); ls.forEach((e, j) => e.classList.toggle('sel', j === k)); }
        await S.w(600); S.on('.bd', 'off'); await S.w(500);
      },
    },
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
    },
  });

  T(N, {
    id: 'lightbox', ko: '라이트박스', en: 'Lightbox',
    ai: 'Lightbox',
    desc: '작은 사진을 누르면 어두운 배경 위에 크게 띄워 보여 줌',
    aka: ['이미지 뷰어', '사진 확대 보기', '갤러리 뷰어', '이미지 팝업'],
    find: '사진 누르면 크게 보기 이미지 확대 검은 배경 사진 넘기기',
    more: '작은 사진을 누르면 어두운 배경 위에 크게 보여 주는 보기 화면\n## 사용\n- 상품 사진, 갤러리, 게시글 첨부 사진\n## 효과\n- 집중: 주변을 어둡게 해 사진만 보게 함\n- 맥락 유지: 닫으면 원래 페이지 그 자리\n## 구현\n- 좌우로 넘겨 다른 사진, ‘2 / 8’ 개수 표시\n- [[pinch-zoom|핀치]]로 확대\n- 작은 사진에서 커지는 [[shared-element|공유 요소 전환]]\n## 대안\n- [[carousel|캐러셀]]: 페이지 안에서 바로 넘겨 볼 때',
    rel: ['modal', 'pinch-zoom', 'push', 'carousel'],
    parts: [
      ['.lbx', 'Lightbox', '크게 보기 화면', 0, .5],
      ['.im2', 'Enlarged image', '큰 이미지', 1, .5],
      ['.lbx .xx', 'Close button', '닫기 버튼', .5, 0],
      ['.cn2', 'Counter', '순서 표시', .5, 1],
    ],
    anat: {
      html: '<div class="sp lbx"><span class="xx">' + I.x + '</span><span class="ar l">' + I.chevL + '</span><div class="im2"></div><span class="ar r">' + I.chevR + '</span><div class="cn2">1 / 3</div></div>',
      css: '$ .lbx{width:240px;height:210px;border-radius:10px;background:#15181d;color:#fff;display:flex;align-items:center;justify-content:center;gap:10px}' +
        '$ .xx{position:absolute;right:8px;top:8px;width:24px;height:24px;display:grid;place-items:center}$ .xx .ic{width:16px;height:16px}$ .ar .ic{width:18px;height:18px;opacity:.8}' +
        '$ .im2{width:140px;height:120px;border-radius:4px;background:#ffcdb8}$ .cn2{position:absolute;left:0;right:0;bottom:10px;text-align:center;font-size:12px}' +
        '$ .lbx{transition:opacity .2s}$ .lbx.hz{opacity:0}$ .im2{transition:background .2s,transform .2s}$ .ar,$ .xx,$ .th3 i{cursor:pointer}' +
        '$ .tv{width:240px;height:210px;border:1px solid #d1d6db;border-radius:10px;background:#fff;overflow:hidden;padding:12px}$ .th3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}$ .th3 i{height:66px;border-radius:4px}$ .tv .lbx{position:absolute;inset:0;width:auto;height:auto;border-radius:0}$ .tv .lbx.hz{pointer-events:none}',
      // 왼쪽: 화살표로 다음 사진으로 넘기고, X를 누르면 닫힌다
      play: async S => {
        const cs = ['#ffcdb8', '#bcd6ff', '#c3f0dc'];
        for (const k of [1, 2]) { await S.tap('.ar.r'); S.css('.im2', { background: cs[k] }); S.txt('.cn2', (k + 1) + ' / 3'); await S.w(600); }
        await S.tap('.xx'); S.on('.lbx', 'hz'); S.hide(); await S.w(700); S.off('.lbx', 'hz'); await S.w(900);
      },
      // 오른쪽: 작은 사진을 누르면 크게 열린다
      tryHtml: '<div class="sp tv"><div class="th3">' + ['#ffcdb8', '#bcd6ff', '#c3f0dc', '#f8e3a8', '#e0d4ff', '#ffd0be'].map(c => '<i style="background:' + c + '"></i>').join('') + '</div>' +
        '<div class="lbx hz"><span class="xx">' + I.x + '</span><span class="ar l">' + I.chevL + '</span><div class="im2"></div><span class="ar r">' + I.chevR + '</span><div class="cn2">1 / 6</div></div></div>',
      live: root => {
        const lb = root.querySelector('.lbx'), im = lb.querySelector('.im2'), ts = [...root.querySelectorAll('.th3 i')];
        let k = 0;
        const show = n => { k = (n + ts.length) % ts.length; im.style.background = ts[k].style.background; lb.querySelector('.cn2').textContent = (k + 1) + ' / ' + ts.length; };
        root.addEventListener('click', e => {
          const t = e.target.closest('.th3 i');
          if (t) { show(ts.indexOf(t)); lb.classList.remove('hz'); }
          else if (e.target.closest('.xx')) lb.classList.add('hz');
          else if (e.target.closest('.ar')) show(k + (e.target.closest('.r') ? 1 : -1));
        });
      },
    },
    demo: {
      html: '<div class="scr"><div class="t3">리뷰 사진</div><div class="hstack mt8"><div class="th c1 t1x" style="width:56px;height:56px"></div><div class="th c3" style="width:56px;height:56px"></div><div class="th c2" style="width:56px;height:56px"></div></div><div class="lbx"><span class="xx">' + I.x + '</span><div class="im2 c1"></div><div class="cn2">1 / 3</div></div></div>',
      css: '$ .lbx{position:absolute;inset:0;background:rgba(10,12,16,.92);z-index:6;display:grid;place-items:center;opacity:0;transition:opacity .25s;pointer-events:none}$ .lbx.on{opacity:1}' +
        '$ .im2{width:60%;height:62%;border-radius:6px;transform:scale(.4);transition:transform .35s cubic-bezier(.3,.9,.3,1.1),background .3s}$ .lbx.on .im2{transform:none}' +
        '$ .xx{position:absolute;right:10px;top:10px;color:#fff}$ .cn2{position:absolute;bottom:8px;color:#fff;font-size:10px;font-weight:700}',
      play: async S => {
        await S.tap('.t1x');
        S.on('.lbx');
        await S.w(1000);
        const im = S.q('.im2');
        await S.to('.im2', { x: .8 });
        await S.drag(-60, 0, 400, t => im.style.transform = 'translateX(' + (-50 * t) + 'px)');
        im.style.transform = ''; im.className = 'im2 c3'; S.txt('.cn2', '2 / 3');
        await S.w(900);
        await S.tap('.xx');
        S.off('.lbx');
        await S.w(500); S.hide();
      },
    },
  });

  T(N, {
    id: 'modal', ko: '모달', en: 'Modal / Dialog',
    ai: 'Modal dialog',
    desc: '화면 가운데 떠서 닫기 전까지 뒤를 막는 창',
    aka: ['모달 창', '팝업', '다이얼로그', '대화상자', '모달 팝업'],
    find: '가운데 뜨는 창 팝업창 뒤가 어두워지는 창 닫아야 하는 창',
    more: '화면 가운데에 떠서, 닫기 전까지 뒤 화면을 쓸 수 없게 막는 창\n## 사용\n- modal dialog: 지금 하던 일을 멈추고 꼭 처리해야 할 내용\n- confirmation dialog(alert dialog): 되돌리기 어려운 행동 직전 확인(예: 삭제)\n- promotional popup: 들어오자마자 보여 주는 공지·이벤트. 한국 업계 이름 ‘레이어 팝업’\n## 효과\n- 주의 집중: 다른 일을 막아 이 결정에만 집중하게 함\n- 실수 방지: 위험한 행동 앞에서 한 번 더 생각하게 함\n## 구현\n- 뒤 화면은 반투명 검정 막(backdrop)으로 덮음. Material 이름 scrim, 한국 업계 이름 ‘딤’\n- X, 바깥 영역, Esc 키로 닫음\n- 위험한 행동의 버튼은 빨간색\n- 자주 띄우면 흐름이 끊겨 귀찮음을 줌\n## 대안\n- [[bottom-sheet|바텀시트]]: 모바일에서 선택지를 보여 줄 때\n- [[toast|토스트]]: 확인이 필요 없는 결과',
    rel: ['bottom-sheet', 'blur', 'banner'],
    parts: [
      ['.m1 .md', 'Modal dialog', '가운데 창', 1, .62],
      ['.m1 .xx', 'Close button', '닫기 버튼', .5, 0],
      ['.m1 .ok', 'Primary action', '주요 버튼', .5, 1],
      ['.m1', 'Backdrop', '어두운 배경', 0, .15],
      ['.al', 'Confirmation dialog', '얼럿 (확인 창)', 0, .3],
      ['.al .d', 'Destructive button', '위험한 동작 버튼', .5, 1],
      ['.lp', 'Promotional popup', '팝업', 1, .35],
      ['.td2', 'Don\'t show today', '오늘 하루 보지 않기', .5, 1],
    ],
    anat: {
      cols: [['모달', 'Modal dialog', ['.m1']], ['얼럿', 'Alert dialog', ['.al']], ['팝업', 'Promotional popup', ['.lp']]],
      html: '<div class="sp m1"><div class="md"><span class="xx">' + I.x + '</span><div class="cpn">10%</div><b>첫 구매 쿠폰</b><span class="sm">3만 원 이상 구매 시</span><span class="ok">받기</span></div></div>' +
        '<div class="sp al sf"><b>게시물을 삭제할까요?</b><p>삭제하면 되돌릴 수 없어요.</p><div class="bt"><span class="c">취소</span><span class="d">삭제</span></div></div>' +
        '<div class="sp lp"><div class="ev"><b>WINTER SALE</b><span>최대 50% 할인</span></div><div class="ft"><span class="td2">오늘 하루 보지 않기</span><span>닫기</span></div></div>',
      css: '$ .m1{width:190px;height:190px;border-radius:10px;background:rgba(25,31,40,.55);display:grid;place-items:center}' +
        '$ .md{position:relative;width:150px;background:#fff;border-radius:12px;padding:16px 12px 12px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:2px}' +
        '$ .xx{position:absolute;right:6px;top:6px;width:22px;height:22px;display:grid;place-items:center}$ .xx .ic{width:13px;height:13px}' +
        '$ .cpn{font-size:24px;font-weight:900;color:var(--b);line-height:1.1}$ .md .sm{font-size:11px;color:var(--mut)}' +
        '$ .ok{margin-top:8px;align-self:stretch;height:30px;border-radius:8px;background:var(--b);color:#fff;font-weight:700;display:grid;place-items:center}' +
        '$ .al{width:180px;text-align:center;overflow:hidden}$ .al b{display:block;padding:16px 10px 2px}$ .al p{margin:0 0 14px;font-size:11.5px;color:var(--mut)}' +
        '$ .al .bt{display:flex;border-top:1px solid var(--ln)}$ .al .bt span{flex:1;padding:10px 0;font-weight:700}$ .al .c{color:#4e5968;border-right:1px solid var(--ln)}$ .al .d{color:var(--red)}' +
        '$ .lp{width:180px;border-radius:10px;overflow:hidden;border:1px solid #d1d6db}' +
        '$ .ev{height:110px;background:#2b4bd1;color:#fff;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:2px}$ .ev b{font-size:16px;letter-spacing:.04em}$ .ev span{font-size:11px}' +
        '$ .ft{display:flex;font-size:10.5px;background:#1d2129;color:#fff}$ .ft span{flex:1;text-align:center;padding:9px 0}$ .td2{border-right:1px solid rgba(255,255,255,.2);white-space:nowrap}' +
        '$ .m1{transition:background .25s}$ .md,$ .al,$ .lp{transition:opacity .2s,transform .2s}$ .m1.hz{background:transparent}$ .m1.hz .md,$ .al.hz,$ .lp.hz{opacity:0;transform:scale(.94)}' +
        '$ .tv{width:220px;height:200px;border:1px solid #d1d6db;border-radius:10px;background:#fff;overflow:hidden;display:grid;place-items:center}$ .tv .btn{height:34px;padding:0 14px;border-radius:8px;cursor:pointer}' +
        '$ .dmk{position:absolute;inset:0;background:rgba(25,31,40,.55);display:grid;place-items:center;transition:opacity .2s}$ .dmk.hz{opacity:0;pointer-events:none}$ .dmk .al{width:180px}$ .dmk .bt span{cursor:pointer}',
      // 왼쪽: 창이 차례로 떴다가 버튼을 누르면 닫힌다
      play: async S => {
        for (const [sp, b] of [['.m1', '.ok'], ['.al', '.c'], ['.lp', '.td2']]) {
          await S.tap(sp + ' ' + b); S.on(sp, 'hz'); await S.w(600);
          S.off(sp, 'hz'); await S.w(700);
        }
        S.hide(); await S.w(600);
      },
      // 오른쪽: 버튼을 누르면 확인 창이 뜨고, 버튼이나 바깥을 누르면 닫힌다
      tryHtml: '<div class="sp tv"><span class="btn op">게시물 삭제</span><div class="dmk hz"><div class="al sf"><b>게시물을 삭제할까요?</b><p>삭제하면 되돌릴 수 없어요.</p><div class="bt"><span class="c">취소</span><span class="d">삭제</span></div></div></div></div>',
      live: root => {
        const dm = root.querySelector('.dmk'), op = root.querySelector('.op');
        root.addEventListener('click', e => {
          if (e.target.closest('.op')) dm.classList.remove('hz');
          else if (e.target.closest('.bt span') || e.target === dm) { dm.classList.add('hz'); if (e.target.closest('.d')) op.textContent = '삭제했어요'; }
        });
      },
    },
    merged: [
      { id: 'dim', ko: '딤', part: 'Backdrop', en: 'Scrim',
        aka: ['딤 처리', '딤드', '스크림', '오버레이', '백드롭', '어두운 배경', 'Dim', 'Backdrop overlay'],
        find: '뒤가 어두워짐 뒤가 어두워지는 화면 어둡게 검은 반투명 배경 팝업 뒤 어둡게 회색 막' },
      { id: 'alert-dialog', ko: '얼럿', part: 'Confirmation dialog', en: 'Alert dialog',
        aka: ['알럿', '확인창', '컨펌 창', '경고창', '확인 대화상자', '얼럿 팝업', 'Confirm Dialog'],
        find: '정말 삭제하시겠어요 취소 확인 버튼 두개 경고 창 확인 받는 팝업' },
      { id: 'layer-popup', ko: '레이어 팝업', part: 'Promotional popup', en: 'Promotional popup modal',
        aka: ['공지 팝업', '이벤트 팝업', '오늘 하루 보지 않기 팝업', '프로모션 모달'],
        find: '오늘 하루 보지 않기 이벤트 팝업 공지 팝업 들어가자마자 뜨는 창' },
    ],
    demo: {
      html: '<div class="phone"><div class="pg"><div class="th c4" style="width:100%;height:50px"></div><button class="btn full mt8 cp2">쿠폰 받기</button><button class="btn gr full mt4 del">' + I.trash + '게시물 삭제</button>' + H.lines([90, 70]) + '</div><div class="dim"></div>' +
        '<div class="md"><span class="xx">' + I.x + '</span><div class="cpn">10%</div><div class="t3 mt4">첫 구매 쿠폰</div><div class="sm mut">30,000원 이상 구매 시</div><button class="btn sm2 full mt8 ok">받기</button></div>' +
        '<div class="al"><b>게시물을 삭제할까요?</b><p>삭제하면 되돌릴 수 없어요.</p><div class="bt"><span class="c">취소</span><span class="d">삭제</span></div></div>' +
        '<div class="lp"><div class="ev"><b>WINTER SALE</b><span>최대 50% 할인</span></div><div class="ft"><span class="td2">오늘 하루 보지 않기</span><span class="cl2">닫기</span></div></div></div>',
      css: '$ .pg{padding:16px 10px}$ .cp2,$ .del{height:26px}$ .del{color:var(--red)}$ .del .ic{width:12px;height:12px}' +
        '$ .md,$ .al,$ .lp{position:absolute;left:12px;right:12px;background:#fff;z-index:6;opacity:0;pointer-events:none;transition:all .25s cubic-bezier(.3,.9,.3,1.2)}$ .md.on,$ .al.on,$ .lp.on{opacity:1;transform:none;pointer-events:auto}' +
        '$ .md{top:40px;border-radius:14px;padding:12px;text-align:center;transform:scale(.9)}' +
        '$ .xx{position:absolute;right:6px;top:6px;width:20px;height:20px;display:grid;place-items:center}$ .xx .ic{width:12px;height:12px}' +
        '$ .cpn{font-size:22px;font-weight:900;color:var(--b)}' +
        '$ .al{top:56px;left:16px;right:16px;border-radius:14px;text-align:center;overflow:hidden;transform:scale(1.1)}' +
        '$ .al b{display:block;font-size:11px;padding:12px 8px 2px}$ .al p{margin:0 0 10px;font-size:9px;color:var(--mut)}' +
        '$ .bt{display:flex;border-top:1px solid var(--ln)}$ .bt span{flex:1;padding:8px 0;font-weight:700;font-size:11px;transition:background .15s}$ .bt .c{color:#4e5968;border-right:1px solid var(--ln)}$ .bt .d{color:var(--red)}$ .bt span.pressed{background:var(--bg2)}' +
        '$ .lp{top:30px;border-radius:10px;overflow:hidden;transform:translateY(10px)}' +
        '$ .ev{height:90px;background:#2b4bd1;color:#fff;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:2px}$ .ev b{font-size:14px;letter-spacing:.04em}$ .ev span{font-size:10px}' +
        '$ .ft{display:flex;font-size:9px;background:#1d2129;color:#fff}$ .ft span{flex:1;text-align:center;padding:7px 0;transition:background .15s}$ .td2{border-right:1px solid rgba(255,255,255,.2);white-space:nowrap}$ .ft span.pressed{background:#3a404a}',
      play: async S => {
        await S.w(500);
        S.on('.dim'); S.on('.lp');
        await S.w(1200);
        await S.tap('.td2');
        S.off('.lp'); S.off('.dim');
        await S.w(500);
        await S.tap('.cp2');
        S.on('.dim'); S.on('.md');
        await S.w(1300);
        await S.tap('.ok');
        S.off('.md'); S.off('.dim');
        await S.w(500);
        await S.tap('.del');
        S.on('.dim'); S.on('.al');
        await S.w(1200);
        await S.tap('.bt .c');
        S.off('.al'); S.off('.dim');
        await S.w(500); S.hide();
      },
    },
  });

  T(N, {
    id: 'bottom-sheet', ko: '바텀시트', en: 'Bottom Sheet / Action Sheet',
    ai: 'Bottom sheet',
    desc: '화면 아래에서 밀려 올라오는 패널',
    aka: ['시트', '바텀 시트·액션 시트', '바텀 시트', '하단 시트', '바텀 팝업', '하단 팝업', '드로어(하단)', '슬라이드 업 패널'],
    find: '아래에서 올라오는 창 밑에서 올라오는 팝업 하단에서 슬라이드 위로 올라오는 패널 손잡이',
    more: '화면 아래에서 올라와, 지금 화면을 남긴 채 선택지나 추가 내용을 보여 주는 패널\n## 사용\n- bottom sheet: 모바일의 옵션 선택, 필터, 공유\n- action sheet: 행동 목록만 담음. 맨 아래에 따로 떨어진 ‘취소’. iOS에서 자주 씀\n## 효과\n- 맥락 유지: 원래 화면이 뒤에 보여 하던 일을 잊지 않음\n- 엄지 접근성: 모바일에서 손가락이 닿기 쉬운 아래쪽에 선택지를 둠\n## 구현\n- 위쪽 가운데 짧은 막대(grab handle)를 끌어 내리면 닫힘. 여러 높이로 멈추게 하면 [[sheet-expand|시트 확장]]\n- 뒤 화면은 backdrop으로 어둡게 덮음\n## 대안\n- [[side-sheet|사이드 시트]]: 데스크톱에서 옆에서 열 때\n- [[modal|모달]]: 꼭 처리해야 할 결정',
    rel: ['side-sheet', 'sheet-expand', 'modal', 'drawer'],
    parts: [
      ['.s1 .hd2', 'Drag handle', '끌기 손잡이', .5, 0],
      ['.s1 .bs', 'Bottom sheet', '아래 시트', 1, .5],
      ['.s1 .dm2', 'Backdrop', '어두운 배경', 0, .15],
      ['.as2 .gp', 'Action sheet', '액션 시트', 1, .5],
      ['.cn', 'Cancel button', '취소 버튼', 1, .5],
    ],
    anat: {
      cols: [['바텀 시트', 'Bottom sheet', ['.s1']], ['액션 시트', 'Action sheet', ['.s2']]],
      side: { 0: 't' },
      html: '<div class="sp s1 vp"><div class="pg">' + [90,70,85,60].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div><i class="dm2"></i><div class="bs"><i class="hd2"></i><b>사이즈</b><div class="hstack mt4"><span class="chip">S</span><span class="chip on">M</span><span class="chip">L</span></div><span class="btn full mt8">담기</span></div></div>' +
        '<div class="sp s2 vp"><div class="pg">' + [90,70,85,60].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div><i class="dm2"></i><div class="as2"><div class="gp"><span>공유하기</span><span>찜하기</span><span class="rd">신고하기</span></div><div class="gp cn"><span>취소</span></div></div></div>',
      css: '$ .vp{width:170px;height:220px}$ .pg{padding-top:12px}$ .bs{position:absolute;left:0;right:0;bottom:0;padding:18px 12px 12px;background:#fff;border-radius:14px 14px 0 0}' +
        '$ .hd2{position:absolute;left:calc(50% - 16px);top:6px;width:32px;height:4px;border-radius:2px;background:#c4cad1}$ .btn{height:32px;border-radius:8px}' +
        '$ .as2{position:absolute;left:8px;right:8px;bottom:8px;display:flex;flex-direction:column;gap:6px}$ .gp{background:#fff;border-radius:10px;overflow:hidden}' +
        '$ .gp span{display:block;text-align:center;padding:8px 0;font-size:12px;color:var(--b)}$ .gp span+span{border-top:1px solid var(--ln)}$ .gp .rd{color:var(--red)}$ .cn span{font-weight:700}' +
        '$ .fr{display:flex;width:270px;height:170px;overflow:hidden}$ .ls{flex:1;padding:10px 0}$ .th2{display:block;padding:0 10px 8px}$ .tr2{display:flex;justify-content:space-between;padding:8px 10px;font-size:11.5px;border-top:1px solid var(--ln)}$ .tr2.sel{background:var(--b2)}' +
        '$ .ss{width:140px;padding:10px;border-left:1px solid #d1d6db;display:flex;flex-direction:column;gap:6px}$ .ss .ln2{margin:0;height:6px}$ .xx{width:20px;height:20px;display:grid;place-items:center}$ .xx .ic{width:14px;height:14px}' +
        '$ .ss{transition:transform .3s,opacity .3s}$ .ss.hz{transform:translateX(100%);opacity:0}$ .tr2{transition:background .2s}$ .as2{transition:transform .3s}$ .as2.hz{transform:translateY(130%)}$ .dm2{transition:opacity .3s}$ .hz2{opacity:0}' +
        '$ .tb2 .bs{touch-action:none;cursor:grab}$ .tb2 .bs.go{transition:transform .25s}$ .tb2 .op2{position:absolute;left:12px;top:100px;height:30px;padding:0 12px;border-radius:8px;background:var(--b);color:#fff;font-weight:700;display:grid;place-items:center;cursor:pointer}',
      // 왼쪽: 액션 시트가 아래에서 올라오고, 취소로 닫힌다
      init: S => { S.on('.as2', 'hz'); S.on('.s2 .dm2', 'hz2'); },
      play: async S => {
        await S.w(400);
        await S.tap('.s2 .pg'); S.off('.as2', 'hz'); S.off('.s2 .dm2', 'hz2'); await S.w(1000);
        await S.tap('.cn span'); S.on('.as2', 'hz'); S.on('.s2 .dm2', 'hz2'); S.hide(); await S.w(500);
        S.off('.as2', 'hz'); S.off('.s2 .dm2', 'hz2'); await S.w(1100);
      },
      // 오른쪽: 바텀 시트를 손잡이로 끌어 내리면 닫히고, 버튼을 누르면 다시 올라온다
      tryHtml: '<div class="sp tb2 vp"><div class="pg">' + [90, 70, 85, 60].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '<span class="op2">사이즈 고르기</span></div><i class="dm2"></i><div class="bs"><i class="hd2"></i><b>사이즈</b><div class="hstack mt4"><span class="chip">S</span><span class="chip on">M</span><span class="chip">L</span></div><span class="btn full mt8">담기</span></div></div>',
      live: (root, api) => {
        const bs = root.querySelector('.bs'), dm = root.querySelector('.dm2'), h = () => bs.offsetHeight;
        const put = (y, go) => { bs.classList.toggle('go', !!go); bs.style.transform = 'translateY(' + y + 'px)'; dm.style.opacity = Math.max(0, 1 - y / h()); };
        let y0 = 0;
        api.drag(bs, (dx, dy, e, first) => { if (first) y0 = 0; put(Math.max(-10, y0 + dy)); }, dy => put(dy > 50 ? h() + 2 : 0, true));
        root.querySelector('.op2').addEventListener('click', () => put(0, true));
        root.querySelector('.tb2').addEventListener('click', e => { if (e.target.closest('.chip')) e.target.parentElement.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === e.target)); });
      },
    },
    merged: [
      { id: 'action-sheet', ko: '액션 시트', part: 'Action sheet',
        aka: ['옵션 시트', '선택 시트', '공유 시트', 'iOS 액션 시트'],
        find: '아래에서 올라오는 메뉴 목록 취소 버튼 사진 찍기 앨범에서 선택' },
    ],
    demo: {
      html: '<div class="two"><div class="phone"><div class="pg"><div class="th c5" style="width:100%;height:64px"></div><div class="between mt8"><span class="t3">울 코트</span><span class="mo2">' + I.moreH + '</span></div><div class="sm mut">129,000원</div><button class="btn full mt8 op2">옵션 선택</button></div><div class="dim"></div><div class="bs"><i class="hd2"></i><div class="t3">사이즈</div><div class="hstack mt4"><span class="chip">S</span><span class="chip on">M</span><span class="chip">L</span></div><div class="t3 mt8">색상</div><div class="hstack mt4"><span class="chip on">차콜</span><span class="chip">베이지</span></div><button class="btn full mt8" style="height:28px">담기</button></div>' +
        '<div class="as2"><div class="gp"><span>공유하기</span><span>찜하기</span><span class="rd">신고하기</span></div><div class="gp cn"><span>취소</span></div></div></div>' +
        '<div class="dk"><div class="tb2"><b>주문 관리</b></div><div class="ls"><div class="tr2"><span>#1024</span><span class="st2">배송중</span></div><div class="tr2 sel"><span>#1023</span><span class="st2">결제완료</span></div><div class="tr2"><span>#1022</span><span class="st2">배송완료</span></div></div><div class="ss"><div class="between"><b>#1023</b><span class="xx">' + I.x + '</span></div><div class="sm mut mt4">결제완료</div>' + H.lines([90, 70, 80]) + '<button class="btn sm2 full mt8">배송 시작</button></div></div></div>',
      css: '$ .dk{display:none!important}$ .two{display:flex;gap:12px;align-items:center;justify-content:center}$ .pg{padding:16px 10px}$ .op2{height:28px}' +
        '$ .bs{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:16px 16px 0 0;padding:6px 10px 10px;z-index:6;transform:translateY(105%);transition:transform .35s cubic-bezier(.3,.8,.3,1)}$ .bs.on{transform:none}$ .bs.drag{transition:none}' +
        '$ .hd2{display:block;width:30px;height:4px;border-radius:2px;background:#d1d6db;margin:0 auto 8px}$ .chip{height:22px;font-size:10px}' +
        '$ .mo2{width:20px;height:20px;display:grid;place-items:center;color:#4e5968}$ .mo2 .ic{width:14px;height:14px}' +
        '$ .as2{position:absolute;left:6px;right:6px;bottom:6px;z-index:6;transform:translateY(110%);transition:transform .3s cubic-bezier(.3,.8,.3,1)}$ .as2.on{transform:none}' +
        '$ .gp{background:rgba(255,255,255,.96);border-radius:11px;overflow:hidden}$ .gp span{display:block;text-align:center;padding:7px 0;font-size:10.5px;color:var(--b);border-top:1px solid var(--ln);transition:background .15s}$ .gp span:first-child{border:0}' +
        '$ .rd{color:var(--red) !important}$ .cn{margin-top:5px}$ .cn span{font-weight:700}$ .gp span.pressed{background:#e9ebee}' +
        '$ .dk{position:relative;overflow:hidden;width:180px;height:150px;background:#fff;border-radius:10px;box-shadow:0 0 0 1px var(--ln)}$ .tb2{padding:8px 10px;border-bottom:1px solid var(--ln);font-size:11px}$ .ls{padding:4px 6px}$ .tr2{display:flex;justify-content:space-between;padding:6px 6px;border-radius:7px;font-size:10px;transition:background .2s}$ .tr2 span:first-child{font-weight:700}$ .tr2.on{background:var(--b2)}' +
        '$ .st2{color:var(--mut)}$ .ss{position:absolute;top:0;right:0;bottom:0;width:62%;background:#fff;box-shadow:-8px 0 20px rgba(0,0,0,.12);padding:10px;font-size:11px;transform:translateX(105%);transition:transform .35s cubic-bezier(.3,.8,.3,1);z-index:4}$ .ss.on{transform:none}' +
        '$ .xx{width:20px;height:20px;display:grid;place-items:center}$ .xx .ic{width:12px;height:12px}$ .ss .btn{height:24px;font-size:10px}',
      play: async S => {
        await S.tap('.op2');
        S.on('.dim'); S.on('.bs');
        await S.w(1500);
        const bs = S.q('.bs');
        await S.to('.hd2', { dy: 4 });
        S.on('.bs', 'drag');
        await S.drag(0, 50, 500, t => bs.style.transform = 'translateY(' + 50 * t + 'px)');
        S.off('.bs', 'drag'); bs.style.transform = '';
        S.off('.bs'); S.off('.dim');
        await S.w(500);
        await S.tap('.mo2');
        S.on('.dim'); S.on('.as2');
        await S.w(1200);
        await S.tap('.cn span');
        S.off('.as2'); S.off('.dim');
        await S.w(500);
        await S.w(500); S.hide();
      },
    },
  });

  T(N, {
    id: 'side-sheet', ko: '사이드 시트', en: 'Side Sheet / Side Panel',
    ai: 'Side sheet',
    desc: '목록을 둔 채 화면 옆에서 밀려 나와 상세를 보여 주는 패널',
    aka: ['사이드 패널', '오른쪽 패널', '슬라이드 패널', '디테일 패널', '오프캔버스', 'Side Panel', 'Offcanvas'],
    find: '오른쪽에서 나오는 창 옆에서 슬라이드 상세 패널 필터 패널',
    more: '화면 옆(주로 오른쪽)에서 밀려 나와, 원래 화면을 둔 채 상세나 필터를 보여 주는 패널\n## 사용\n- 데스크톱 관리 도구에서 목록의 행을 눌러 상세를 볼 때(예: 주문, 고객, 이슈)\n- 필터·설정처럼 결과를 보면서 바꿀 내용\n## 효과\n- 맥락 유지: 목록이 그대로 보여 다른 행으로 바로 옮겨 감\n- 넓은 화면 활용: 페이지 이동 없이 옆 공간에 내용을 더함\n## 구현\n- 위쪽 X로 닫음, Esc 키로도\n- 고른 행은 목록에서 강조\n- 뒤를 막지 않는 형태(non-modal)와 어둡게 덮는 형태(modal)\n## 대안\n- [[split-view|스플릿]]: 상세 칸이 늘 열려 있을 때\n- [[bottom-sheet|바텀시트]]: 모바일\n- [[drawer|내비게이션 드로어]]: 메뉴를 담아 왼쪽에서 열 때',
    rel: ['bottom-sheet', 'split-view', 'drawer', 'table'],
    parts: [
      ['.ss', 'Side sheet', '사이드 시트', 1, .5],
      ['.ss .xx', 'Close button', '닫기 버튼', .5, 0],
      ['.tr2.sel', 'Selected row', '고른 행', 0, .5],
    ],
    anat: {
      html: '<div class="sp fr sf"><div class="ls"><b class="th2">주문 관리</b><div class="tr2"><span>#1024</span><span>배송중</span></div><div class="tr2 sel"><span>#1023</span><span>결제완료</span></div><div class="tr2"><span>#1022</span><span>배송완료</span></div></div>' +
        '<div class="ss"><div class="between"><b>주문 #1023</b><span class="xx">' + I.x + '</span></div><span class="cap">결제완료</span>' + [90,70,80].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '<span class="btn sm2 full">배송 시작</span></div></div>',
      css: '$ .vp{width:170px;height:220px}$ .pg{padding-top:12px}$ .bs{position:absolute;left:0;right:0;bottom:0;padding:18px 12px 12px;background:#fff;border-radius:14px 14px 0 0}' +
        '$ .hd2{position:absolute;left:calc(50% - 16px);top:6px;width:32px;height:4px;border-radius:2px;background:#c4cad1}$ .btn{height:32px;border-radius:8px}' +
        '$ .as2{position:absolute;left:8px;right:8px;bottom:8px;display:flex;flex-direction:column;gap:6px}$ .gp{background:#fff;border-radius:10px;overflow:hidden}' +
        '$ .gp span{display:block;text-align:center;padding:8px 0;font-size:12px;color:var(--b)}$ .gp span+span{border-top:1px solid var(--ln)}$ .gp .rd{color:var(--red)}$ .cn span{font-weight:700}' +
        '$ .fr{display:flex;width:270px;height:170px;overflow:hidden}$ .ls{flex:1;padding:10px 0}$ .th2{display:block;padding:0 10px 8px}$ .tr2{display:flex;justify-content:space-between;padding:8px 10px;font-size:11.5px;border-top:1px solid var(--ln)}$ .tr2.sel{background:var(--b2)}' +
        '$ .ss{width:140px;padding:10px;border-left:1px solid #d1d6db;display:flex;flex-direction:column;gap:6px}$ .ss .ln2{margin:0;height:6px}$ .xx{width:20px;height:20px;display:grid;place-items:center}$ .xx .ic{width:14px;height:14px}' +
        '$ .ss{transition:transform .3s,opacity .3s}$ .ss.hz{transform:translateX(100%);opacity:0}$ .tr2{transition:background .2s}$ .as2{transition:transform .3s}$ .as2.hz{transform:translateY(130%)}$ .dm2{transition:opacity .3s}$ .hz2{opacity:0}' +
        '$ .tb2 .bs{touch-action:none;cursor:grab}$ .tb2 .bs.go{transition:transform .25s}$ .tb2 .op2{position:absolute;left:12px;top:100px;height:30px;padding:0 12px;border-radius:8px;background:var(--b);color:#fff;font-weight:700;display:grid;place-items:center;cursor:pointer}',
      // 행을 누르면 사이드 시트가 옆에서 밀려 나오고, X로 닫힌다
      init: S => { S.on('.ss', 'hz'); S.off('.tr2', 'sel'); },
      play: async S => {
        await S.tap('.tr2:nth-of-type(3)'); S.on('.tr2:nth-of-type(3)', 'sel'); S.off('.ss', 'hz'); await S.w(1000);
        await S.tap('.ss .xx'); S.on('.ss', 'hz'); S.off('.tr2', 'sel'); await S.w(400);
        S.hide(); await S.w(500);
        S.on('.tr2:nth-of-type(3)', 'sel'); S.off('.ss', 'hz'); await S.w(1100);
      },
    },
    demo: {
      html: '<div class="two"><div class="phone"><div class="pg"><div class="th c5" style="width:100%;height:64px"></div><div class="between mt8"><span class="t3">울 코트</span><span class="mo2">' + I.moreH + '</span></div><div class="sm mut">129,000원</div><button class="btn full mt8 op2">옵션 선택</button></div><div class="dim"></div><div class="bs"><i class="hd2"></i><div class="t3">사이즈</div><div class="hstack mt4"><span class="chip">S</span><span class="chip on">M</span><span class="chip">L</span></div><div class="t3 mt8">색상</div><div class="hstack mt4"><span class="chip on">차콜</span><span class="chip">베이지</span></div><button class="btn full mt8" style="height:28px">담기</button></div>' +
        '<div class="as2"><div class="gp"><span>공유하기</span><span>찜하기</span><span class="rd">신고하기</span></div><div class="gp cn"><span>취소</span></div></div></div>' +
        '<div class="dk"><div class="tb2"><b>주문 관리</b></div><div class="ls"><div class="tr2"><span>#1024</span><span class="st2">배송중</span></div><div class="tr2 sel"><span>#1023</span><span class="st2">결제완료</span></div><div class="tr2"><span>#1022</span><span class="st2">배송완료</span></div></div><div class="ss"><div class="between"><b>#1023</b><span class="xx">' + I.x + '</span></div><div class="sm mut mt4">결제완료</div>' + H.lines([90, 70, 80]) + '<button class="btn sm2 full mt8">배송 시작</button></div></div></div>',
      css: '$ .phone{display:none!important}$ .two{display:flex;gap:12px;align-items:center;justify-content:center}$ .two .dk{width:260px}$ .pg{padding:16px 10px}$ .op2{height:28px}' +
        '$ .bs{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:16px 16px 0 0;padding:6px 10px 10px;z-index:6;transform:translateY(105%);transition:transform .35s cubic-bezier(.3,.8,.3,1)}$ .bs.on{transform:none}$ .bs.drag{transition:none}' +
        '$ .hd2{display:block;width:30px;height:4px;border-radius:2px;background:#d1d6db;margin:0 auto 8px}$ .chip{height:22px;font-size:10px}' +
        '$ .mo2{width:20px;height:20px;display:grid;place-items:center;color:#4e5968}$ .mo2 .ic{width:14px;height:14px}' +
        '$ .as2{position:absolute;left:6px;right:6px;bottom:6px;z-index:6;transform:translateY(110%);transition:transform .3s cubic-bezier(.3,.8,.3,1)}$ .as2.on{transform:none}' +
        '$ .gp{background:rgba(255,255,255,.96);border-radius:11px;overflow:hidden}$ .gp span{display:block;text-align:center;padding:7px 0;font-size:10.5px;color:var(--b);border-top:1px solid var(--ln);transition:background .15s}$ .gp span:first-child{border:0}' +
        '$ .rd{color:var(--red) !important}$ .cn{margin-top:5px}$ .cn span{font-weight:700}$ .gp span.pressed{background:#e9ebee}' +
        '$ .dk{position:relative;overflow:hidden;width:180px;height:150px;background:#fff;border-radius:10px;box-shadow:0 0 0 1px var(--ln)}$ .tb2{padding:8px 10px;border-bottom:1px solid var(--ln);font-size:11px}$ .ls{padding:4px 6px}$ .tr2{display:flex;justify-content:space-between;padding:6px 6px;border-radius:7px;font-size:10px;transition:background .2s}$ .tr2 span:first-child{font-weight:700}$ .tr2.on{background:var(--b2)}' +
        '$ .st2{color:var(--mut)}$ .ss{position:absolute;top:0;right:0;bottom:0;width:62%;background:#fff;box-shadow:-8px 0 20px rgba(0,0,0,.12);padding:10px;font-size:11px;transform:translateX(105%);transition:transform .35s cubic-bezier(.3,.8,.3,1);z-index:4}$ .ss.on{transform:none}' +
        '$ .xx{width:20px;height:20px;display:grid;place-items:center}$ .xx .ic{width:12px;height:12px}$ .ss .btn{height:24px;font-size:10px}',
      play: async S => {
        await S.w(500);
        await S.tap('.sel');
        S.on('.sel'); S.on('.ss');
        await S.w(1400);
        await S.tap('.xx');
        S.off('.ss'); S.off('.sel');
        await S.w(500); S.hide();
      },
    },
  });

  T(N, {
    id: 'tooltip', ko: '툴팁', en: 'Tooltip / Hover Card',
    ai: 'Tooltip',
    desc: '마우스를 올리면 요소 옆에 뜨는 짧은 설명이나 미리보기 카드',
    aka: ['툴팁·호버 카드', '툴팁', '툴팁 말풍선', '도움말 말풍선', '힌트', '마우스오버 설명'],
    find: '마우스 올리면 설명 말풍선 물음표 아이콘 설명 작은 검은 말풍선 이름에 마우스 올리면 프로필 카드',
    more: '마우스를 올리면 요소 옆에 떠서 그 요소를 설명하거나 미리 보여 주는 작은 상자\n## 사용\n- tooltip: 짧은 설명(예: 아이콘 버튼의 이름, ⓘ 아이콘의 뜻). 글자만\n- hover card: 링크에 마우스를 올리고 잠시 기다리면 보이는 페이지 미리보기\n## 효과\n- 화면 정리: 설명을 숨겨 두고 필요할 때만 보여 줌\n- 이동 없이 확인: 페이지를 열지 않고 내용을 미리 봄\n## 구현\n- tooltip은 마우스가 벗어나면 사라짐. 누를 것을 넣지 않음\n- hover card는 0.5초쯤 기다린 뒤 열고, 마우스를 카드로 옮겨도 닫히지 않음\n- 터치 화면에는 hover가 없어 중요한 정보를 넣지 않음\n## 대안\n- [[popover|팝오버]]: 눌러서 열고, 버튼·링크를 넣을 때\n- [[coachmark|코치마크]]: 처음 쓰는 사람에게 먼저 알려 줄 때',
    rel: ['popover', 'coachmark', 'icon-button'],
    parts: [
      ['.if', 'Trigger icon', '안내 아이콘', .5, 1],
      ['.tt2', 'Tooltip', '툴팁', 1, .5],
      ['.sh', 'Icon button with tooltip', '툴팁이 붙은 아이콘 버튼', .5, 0],
      ['.mt2', 'Hover card trigger', '호버 카드를 여는 글자', .5, 0],
      ['.hc', 'Hover card', '호버 카드', 0, .5],
      ['.hc .btn', 'Action', '행동 버튼', 1, .5],
    ],
    anat: {
      cols: [['툴팁', 'Tooltip', ['.ta', '.tb']], ['호버 카드', 'Hover card', ['.hh']]],
      side: { 2: 't' },
      html: '<div class="sp ta"><div class="tt2">결제 금액의 3%가 부과돼요</div><span class="hstack">수수료 <span class="if">' + I.info + '</span></span></div>' +
        '<div class="sp tb"><span class="sh">' + I.share + '</span><div class="tt3">공유하기</div></div>' +
        '<div class="sp hh"><p class="tx2"><span class="mt2">배송 안내</span>를 확인해 주세요.</p><div class="hc sf"><div class="between"><span class="pv"></span><span class="btn sm2">열기</span></div><b>배송 안내</b><span class="cap">평일 오후 2시까지 주문하면 당일 출발</span></div></div>',
      css: '$ .ta{display:flex;flex-direction:column;align-items:flex-start}$ .tt2,$ .tt3{position:relative;padding:6px 10px;border-radius:6px;background:#1d2129;color:#fff;font-size:12px;white-space:nowrap}' +
        '$ .tt2{margin:0 0 8px 0}$ .tt2::after{content:"";position:absolute;left:44px;bottom:-4px;width:8px;height:8px;background:#1d2129;transform:rotate(45deg)}$ .if .ic{width:16px;height:16px;color:var(--mut)}' +
        '$ .tb{display:flex;flex-direction:column;align-items:center}$ .sh{width:38px;height:38px;display:grid;place-items:center;border-radius:8px;background:var(--bg2)}$ .sh .ic{width:18px;height:18px}$ .tt3{margin-top:8px}$ .tt3::after{content:"";position:absolute;left:calc(50% - 4px);top:-4px;width:8px;height:8px;background:#1d2129;transform:rotate(45deg)}' +
        '$ .pp{display:flex;flex-direction:column;align-items:flex-end}$ .me2{width:38px;height:38px;display:grid;place-items:center;border-radius:8px;background:var(--bg2)}$ .me2 .ic{width:18px;height:18px}$ .po b{font-size:12.5px}$ .nc{padding-left:23px!important}$ .it2 .ic{color:var(--b)!important}$ .po{position:relative;margin-top:10px;width:190px;padding:12px}$ .po::before{content:"";position:absolute;right:12px;top:-6px;width:10px;height:10px;background:#fff;border-left:1px solid #d1d6db;border-top:1px solid #d1d6db;transform:rotate(45deg)}' +
        '$ .po .av{width:30px;height:30px}$ .dv{display:block;height:1px;background:var(--ln);margin:8px 0 4px}$ .it2{display:flex;align-items:center;gap:8px;padding:6px 0}$ .it2 .ic{width:15px;height:15px;color:var(--mut)}$ .lo{color:var(--red)}' +
        '$ .pv{width:56px;height:36px;border-radius:6px;background:#dbe4ff}$ .hh{width:220px}$ .tx2{margin:0 0 6px}$ .mt2{color:var(--b);font-weight:600;text-decoration:underline;text-underline-offset:2px}$ .hc{display:flex;flex-direction:column;gap:2px;padding:12px;width:200px}$ .hc .between{margin-bottom:6px}$ .tt2,$ .tt3,$ .po,$ .hc{transition:opacity .18s}$ .hz{opacity:0}',
      // 마우스를 올리면 툴팁과 호버 카드가 뜨고, 누르면 팝오버가 열린다. 떠나면 사라진다
      mouse: true,
      play: async S => {
        for (const [tr, tip, tap] of [['.if', '.tt2'], ['.sh', '.tt3'], ['.mt2', '.hc']]) {
          S.on(tip, 'hz'); await S.w(250);
          if (tap) await S.tap(tr); else { await S.to(tr); await S.w(tip === '.hc' ? 450 : 150); }
          S.off(tip, 'hz'); await S.w(900);
        }
        S.hide(); await S.w(600);
      },
    },
    merged: [
      { id: 'hover-card', ko: '호버 카드', part: 'Hover card', en: 'Hover card',
        aka: ['프로필 미리보기', '링크 미리보기', '미리보기 카드', 'Preview Card', 'Profile Card'],
        find: '이름에 마우스 올리면 프로필 카드 뜸 링크 미리보기 사진 팔로우 버튼 작은 카드' },
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="height:184px"><div class="between"><b>주문서</b><span class="me2">' + I.sliders + '</span></div>' +
        '<div class="between mt12"><span class="hstack">수수료 <span class="if">' + I.info + '</span></span><b>1,500원</b></div><div class="between mt4"><span>총 결제 금액</span><b>51,500원</b></div>' +
        '<div class="cm"><span class="ci">' + I.info + '</span><p class="tx2"><span class="mn">배송 안내</span>를 확인해 주세요.</p></div>' +
        '<div class="tt2">결제 금액의 3%가 부과돼요</div>' +
        '<div class="hc"><div class="between"><span class="pv"></span><span class="btn sm2">열기</span></div><b>배송 안내</b><span>평일 오후 2시까지 주문하면 당일 출발</span></div></div>',
      css: '$ .if{color:var(--mut);display:grid;place-items:center}$ .if .ic{width:14px;height:14px}$ .me2{width:28px;height:28px;display:grid;place-items:center;border-radius:8px;background:var(--bg2);transition:box-shadow .2s}$ .me2 .ic{width:15px;height:15px}$ .ci{display:grid;place-items:center;color:var(--mut)}$ .ci .ic{width:16px;height:16px}$ .pv{width:44px;height:30px;border-radius:6px;background:#dbe4ff}$ .me2.on{box-shadow:0 0 0 3px var(--b2)}' +
        '$ .cm{display:flex;gap:8px;align-items:center;margin-top:14px;padding-top:10px;border-top:1px solid var(--ln)}$ .cm .av{width:22px;height:22px;font-size:9px;flex:none}$ .tx2{font-size:11px;margin:0}$ .mn{color:var(--b);font-weight:700;border-radius:3px;transition:background .15s}$ .mn.on{background:var(--b2)}' +
        '$ .tt2{position:absolute;background:#2b3038;color:#fff;font-size:10px;font-weight:600;padding:5px 8px;border-radius:7px;white-space:nowrap;opacity:0;transform:translateY(4px);transition:all .15s;pointer-events:none;z-index:4}' +
        '$ .tt2::after{content:"";position:absolute;left:50%;bottom:-4px;margin-left:-4px;border:4px solid transparent;border-bottom:0;border-top-color:#2b3038}$ .tt2.on{opacity:1;transform:none}' +
        '$ .po{position:absolute;right:10px;top:50px;width:130px;background:#fff;border-radius:11px;padding:9px;box-shadow:0 10px 26px rgba(0,0,0,.16),0 0 0 1px rgba(0,0,0,.05);z-index:4;opacity:0;transform:translateY(-6px);transition:all .2s;font-size:11px}' +
        '$ .po.on{opacity:1;transform:none}$ .po::before{content:"";position:absolute;right:14px;top:-5px;width:10px;height:10px;background:#fff;transform:rotate(45deg);box-shadow:-1px -1px 0 rgba(0,0,0,.05)}' +
        '$ .ln2{height:1px;background:var(--ln);margin:8px 0 4px}$ .it2{display:flex;gap:6px;align-items:center;padding:5px 2px;font-weight:600}$ .it2 .ic{width:13px;height:13px;color:var(--mut)}$ .lo{color:var(--red)}' +
        '$ .hc{position:absolute;left:44px;width:170px;padding:10px;border-radius:12px;background:#fff;box-shadow:0 8px 24px rgba(20,30,60,.18);display:flex;flex-direction:column;gap:2px;opacity:0;transform:translateY(4px);transition:all .18s;pointer-events:none;z-index:4}$ .hc.on{opacity:1;transform:none;pointer-events:auto}' +
        '$ .hc b{font-size:12px;margin-top:6px}$ .hc>span{font-size:10px;color:var(--mut)}',
      init: S => {
        const o = S.pt('.scr', 0, 0);
        const p = S.pt('.if', .5, 0), t = S.q('.tt2');
        t.style.left = Math.max(6, p.x - o.x - t.offsetWidth / 2) + 'px'; t.style.top = (p.y - o.y - t.offsetHeight - 8) + 'px';
        const m = S.pt('.mn', 0, 0), h = S.q('.hc');
        h.style.top = (m.y - o.y - h.offsetHeight - 6) + 'px';
      },
      play: async S => {
        await S.to('.if'); S.on('.tt2'); await S.w(1300);
        S.off('.tt2');
        await S.to('.mn'); S.on('.mn');
        await S.w(550); S.on('.hc');
        await S.w(500);
        await S.to('.hc .btn', { d: 600 });
        await S.w(900);
        await S.toXY(300, 40, 500); S.off('.hc'); S.off('.mn');
        await S.w(400); S.hide();
      },
    },
  });

  T(N, {
    id: 'popover', ko: '팝오버', en: 'Popover',
    desc: '누른 요소 옆에 뜨는, 버튼과 링크를 담은 작은 패널',
    aka: ['팝오버 메뉴', '말풍선 팝업', '플라이아웃', 'Flyout'],
    find: '누르면 옆에 뜨는 작은 창 꼬리 달린 박스 말풍선 패널',
    more: '요소를 누르면 그 옆에 떠서, 버튼·링크·짧은 설정을 담는 작은 패널\n## 사용\n- 작은 설정이나 선택을 그 자리에서 바로 할 때(예: 정렬 방식, 내 계정 요약)\n- 설명에 링크나 버튼이 들어가야 할 때\n## 효과\n- 맥락 유지: [[modal|모달]]과 달리 뒤 화면을 막지 않아 하던 일이 보임\n- 위치 연결: 꼬리(arrow)로 어느 요소에서 나왔는지 알림\n## 구현\n- 누르면 열리고, 바깥을 누르거나 Esc로 닫힘\n- 화면 끝에 닿으면 반대쪽으로 뒤집어 띄움\n## 대안\n- [[tooltip|툴팁]]: 마우스를 올리면 보이는 짧은 설명\n- [[dropdown-menu|드롭다운 메뉴]]: 명령 목록만 담을 때',
    rel: ['tooltip', 'dropdown-menu', 'modal', 'account-menu'],
    parts: [
      ['.me2', 'Popover trigger', '팝오버를 여는 버튼', .5, 0],
      ['.po', 'Popover', '팝오버', 0, .5],
    ],
    anat: {
      html: '<div class="sp pp"><span class="me2">' + I.sliders + '</span><div class="po sf"><b>정렬</b><i class="dv"></i><span class="it2">' + I.check + '최신순</span><span class="it2 nc">인기순</span><span class="it2 nc">가격 낮은 순</span></div></div>',
      css: '$ .pp{display:flex;flex-direction:column;align-items:flex-end}$ .me2{width:38px;height:38px;display:grid;place-items:center;border-radius:8px;background:var(--bg2)}$ .me2 .ic{width:18px;height:18px}$ .po b{font-size:12.5px}$ .nc{padding-left:23px!important}$ .it2 .ic{color:var(--b)!important}$ .po{position:relative;margin-top:10px;width:190px;padding:12px;transition:opacity .18s}$ .po::before{content:"";position:absolute;right:12px;top:-6px;width:10px;height:10px;background:#fff;border-left:1px solid #d1d6db;border-top:1px solid #d1d6db;transform:rotate(45deg)}' +
        '$ .dv{display:block;height:1px;background:var(--ln);margin:8px 0 4px}$ .it2{display:flex;align-items:center;gap:8px;padding:6px 0}$ .it2 .ic{width:15px;height:15px;color:var(--mut)}$ .hz{opacity:0}',
      play: async S => {
        S.on('.po', 'hz'); await S.w(300);
        await S.tap('.me2'); S.off('.po', 'hz'); await S.w(1600);
        S.hide(); await S.w(500);
      },
    },
    demo: {
      html: '<div class="scr wide" style="height:184px"><div class="between"><b>주문서</b><span class="me2">' + I.sliders + '</span></div>' +
        '<div class="between mt12"><span>상품 금액</span><b>50,000원</b></div><div class="between mt4"><span>총 결제 금액</span><b>51,500원</b></div>' +
        '<div class="po"><b>정렬</b><div class="ln2"></div><span class="it2">' + I.check + '최신순</span><span class="it2 nc">인기순</span><span class="it2 nc">가격 낮은 순</span></div></div>',
      css: '$ .me2{width:28px;height:28px;display:grid;place-items:center;border-radius:8px;background:var(--bg2);transition:box-shadow .2s}$ .me2 .ic{width:15px;height:15px}$ .po b{font-size:11.5px}$ .nc{padding-left:21px!important}$ .it2:first-of-type .ic{color:var(--b)}$ .ci{display:grid;place-items:center;color:var(--mut)}$ .ci .ic{width:16px;height:16px}$ .pv{width:44px;height:30px;border-radius:6px;background:#dbe4ff}$ .me2.on{box-shadow:0 0 0 3px var(--b2)}' +
        '$ .po{position:absolute;right:10px;top:50px;width:130px;background:#fff;border-radius:11px;padding:9px;box-shadow:0 10px 26px rgba(0,0,0,.16),0 0 0 1px rgba(0,0,0,.05);z-index:4;opacity:0;transform:translateY(-6px);transition:all .2s;font-size:11px}' +
        '$ .po.on{opacity:1;transform:none}$ .po::before{content:"";position:absolute;right:14px;top:-5px;width:10px;height:10px;background:#fff;transform:rotate(45deg);box-shadow:-1px -1px 0 rgba(0,0,0,.05)}' +
        '$ .ln2{height:1px;background:var(--ln);margin:8px 0 4px}$ .it2{display:flex;gap:6px;align-items:center;padding:5px 2px;font-weight:600}$ .it2 .ic{width:13px;height:13px;color:var(--mut)}$ .lo{color:var(--red)}',
      play: async S => {
        await S.w(400);
        await S.tap('.me2'); S.on('.me2'); S.on('.po');
        await S.w(1600);
        await S.tap('.scr', { x: .3, y: .7, nopress: true });
        S.off('.po'); S.off('.me2');
        await S.w(500); S.hide();
      },
    },
  });

  T(N, {
    id: 'coachmark', ko: '코치마크', en: 'Coach Mark',
    ai: 'Coach mark',
    desc: '처음 쓰는 사람에게 기능 위치를 강조해 알려 주는 안내',
    aka: ['온보딩 툴팁', '가이드 오버레이', '스포트라이트', '기능 안내', '튜토리얼 툴팁', 'Product Tour'],
    find: '처음 들어가면 나오는 사용법 안내 기능 강조 동그라미 화면 어둡고 한 부분만 밝게',
    more: '처음 쓰는 사람에게 기능의 위치를 알려 주려고, 화면을 어둡게 덮고 알려 줄 요소만 밝게 보여 주는 안내\n## 사용\n- 새 기능을 내놓았을 때, 처음 들어온 사람에게\n- 여러 단계로 이어지면 product tour\n## 효과\n- 주의 집중: 주변을 어둡게 해 한 곳만 보게 함(spotlight)\n- 학습: 실제 화면 위에서 위치를 알려 줘 기억하기 쉬움\n## 구현\n- 밝은 구멍(spotlight), 설명 말풍선, ‘1 / 3’ 단계 수, ‘다음’ 버튼\n- 언제든 건너뛰게 함. 단계가 많으면 끝까지 보지 않음\n## 대안\n- [[tooltip|툴팁]]: 사용자가 원할 때만 볼 설명\n- 온보딩: 앱을 쓰기 전에 몇 장으로 소개',
    rel: ['tooltip', 'modal'],
    parts: [
      ['.spot', 'Spotlight', '강조 구멍', 1, .5],
      ['.cm2', 'Coach mark', '안내 말풍선', 0, .3],
      ['.cmn', 'Step count', '단계 표시', 0, .5],
      ['.nx2', 'Next button', '다음 버튼', 1, .5],
    ],
    anat: {
      html: '<div class="sp fr"><div class="cm2"><b>여기서 기록을 추가해요</b><div class="between mt8"><span class="cap cmn">1/2</span><span class="nx2">다음</span></div></div><span class="spot">' + I.plus + '</span></div>',
      css: '$ .fr{width:230px;height:200px;border-radius:10px;overflow:hidden;background:#fff}' +
        '$ .spot{position:absolute;right:22px;bottom:22px;width:48px;height:48px;border-radius:50%;background:var(--b);color:#fff;display:grid;place-items:center;box-shadow:0 0 0 6px #fff,0 0 0 400px rgba(25,31,40,.55)}$ .spot .ic{width:22px;height:22px}' +
        '$ .cm2{position:absolute;left:16px;top:30px;width:170px;padding:12px;border-radius:10px;background:#fff;z-index:1}$ .cm2::after{content:"";position:absolute;right:26px;bottom:-6px;width:12px;height:12px;background:#fff;transform:rotate(45deg)}' +
        '$ .nx2{padding:4px 10px;border-radius:6px;background:var(--b);color:#fff;font-weight:700;font-size:12px}',
    },
    demo: {
      html: '<div class="phone"><div class="hd3"><b>가계부</b><span class="sr">' + I.search + '</span></div><div class="pg">' + H.rows([['점심 식사', '-9,000원', 'c1'], ['월급', '+3,200,000원', 'c2']]) + '</div><span class="ad">' + I.plus + '</span><i class="spot"></i><div class="cm2"><b class="cmt">여기서 기록을 추가해요</b><div class="between mt4"><span class="sm mut cmn">1/2</span><span class="nx2">다음</span></div></div></div>',
      css: '$ .hd3{display:flex;justify-content:space-between;align-items:center;padding:16px 10px 6px}$ .sr{width:26px;height:26px;display:grid;place-items:center}$ .sr .ic{width:15px;height:15px}' +
        '$ .pg{padding:0 8px}$ .row{padding:5px 6px}$ .th{width:22px;height:22px}' +
        '$ .ad{position:absolute;right:12px;bottom:12px;width:34px;height:34px;border-radius:50%;background:var(--b);color:#fff;display:grid;place-items:center}' +
        '$ .spot{position:absolute;width:46px;height:46px;border-radius:50%;box-shadow:0 0 0 400px rgba(0,0,0,.6);opacity:0;transition:all .4s cubic-bezier(.3,.8,.3,1);z-index:5;pointer-events:none}$ .spot.on{opacity:1}' +
        '$ .cm2{position:absolute;left:10px;right:10px;background:#fff;border-radius:10px;padding:8px;z-index:6;font-size:10px;opacity:0;transition:all .35s}$ .cm2.on{opacity:1}' +
        '$ .nx2{background:var(--b);color:#fff;font-weight:700;border-radius:6px;padding:3px 8px;font-size:9.5px;transition:transform .12s}',
      play: async S => {
        const spotTo = (sel, d) => { const p = S.pt(sel), o = S.pt('.phone', 0, 0), ph = S.q('.phone'); p.x -= o.x + ph.clientLeft; p.y -= o.y + ph.clientTop; S.css('.spot', { left: p.x - (d / 2) + 'px', top: p.y - (d / 2) + 'px', width: d + 'px', height: d + 'px' }); };
        spotTo('.ad', 46);
        S.css('.cm2', { top: '86px' });
        await S.w(400);
        S.on('.spot'); S.on('.cm2');
        await S.w(1400);
        await S.tap('.nx2');
        spotTo('.sr', 36);
        S.css('.cm2', { top: '52px' });
        S.txt('.cmt', '지출 내역을 검색할 수 있어요'); S.txt('.cmn', '2/2'); S.txt('.nx2', '완료');
        await S.w(1400);
        await S.tap('.nx2');
        S.off('.spot'); S.off('.cm2');
        await S.w(500); S.hide();
      },
    },
  });
})();
