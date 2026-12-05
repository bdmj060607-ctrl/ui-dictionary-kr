/* 메뉴 */
(function () {
  const N = 'menus';

  T(N, {
    id: 'menu-icon', ko: '메뉴 아이콘', en: 'Menu Icons (Kebab / Meatball / Waffle / Hamburger)',
    ai: 'Menu icons (kebab, meatball, waffle, hamburger)',
    desc: '점 세 개, 점 9개, 가로줄 세 개처럼 누르면 메뉴가 열리는 아이콘 버튼',
    aka: ['메뉴 버튼', '더보기 버튼', '오버플로 메뉴', '아이콘 메뉴'],
    find: '점 세 개 세로 가로 점 아홉개 격자 아이콘 줄 세 개 메뉴 아이콘 더보기 아이콘',
    more: '모두 아이콘 하나로 된 메뉴 버튼이에요. 누르면 메뉴가 열려요. 모양에 따라 이름과 쓰임이 달라요.\n\nKebab menu는 세로 점 세 개(⋮) 버튼이에요. 누르면 수정, 삭제 같은 추가 옵션이 나와요. 점이 가로로 있으면(⋯) meatball menu라고 해요. 역할은 같아요. 두 버튼이 여는 메뉴를 overflow menu라고 해요.\n\nWaffle menu는 점 9개가 3×3으로 놓인 아이콘이에요. 누르면 같은 회사의 다른 서비스가 격자로 열려요. 이 창을 app launcher라고 해요. Google과 Microsoft 365가 대표적이에요.\n\nHamburger menu는 가로줄 세 개(≡) 아이콘이에요. 누르면 navigation drawer가 열려요. 메뉴가 열리면 아이콘이 X로 바뀌기도 해요.',
    ask: '파일 줄마다 오른쪽 끝에 kebab menu(⋮)를 넣어 줘. 누르면 수정, 삭제가 있는 overflow menu를 열어 줘. 헤더 오른쪽에는 waffle menu를 넣어서 6개 서비스를 3열 격자로 보여 줘. 헤더 왼쪽 hamburger menu를 누르면 아이콘이 X로 바뀌게 해 줘.',
    rel: ['dropdown-menu', 'drawer', 'account-menu', 'icon-button'],
    parts: [
      ['.sk .kb', 'Kebab button (⋮)', '케밥 버튼', .5, 0],
      ['.sk .mn', 'Overflow menu', '더보기 메뉴', 0, .5],
      ['.sk2 .mb', 'Meatball button (⋯)', '미트볼 버튼', .5, 0],
      ['.wf', 'Waffle icon', '점 9개 아이콘', .5, 0],
      ['.lp3', 'App launcher', '앱 목록 창', 0, .75],
      ['.hb', 'Hamburger button', '햄버거 버튼', .5, 0],
    ],
    anat: {
      html: '<div class="sp sk"><span class="kb ib">' + I.moreV + '</span><div class="mn sf"><span>' + I.edit + '수정</span><span class="rd">' + I.trash + '삭제</span></div></div>' +
        '<div class="sp sk2"><span class="mb ib">' + I.moreH + '</span><div class="mn sf hz"><span>' + I.edit + '수정</span><span class="rd">' + I.trash + '삭제</span></div></div>' +
        '<div class="sp sw"><span class="wf ib">' + '<i></i>'.repeat(9) + '</span><div class="lp3 sf">' + [['메일', '#3182f6'], ['캘린더', '#12b886'], ['드라이브', '#f5b83d'], ['문서', '#4e5968'], ['사진', '#f04452'], ['지도', '#8d6cf0']].map(a => '<span class="ap"><i style="background:' + a[1] + '"></i>' + a[0] + '</span>').join('') + '</div></div>' +
        '<div class="sp sh"><span class="hb ib"><i></i><i></i><i></i></span></div>',
      css: '$ .sk,$ .sk2,$ .sw{display:flex;flex-direction:column;align-items:flex-end}$ .ib{width:36px;height:36px;display:grid;place-items:center;border-radius:8px;background:var(--bg2)}$ .ib .ic{width:20px;height:20px}' +
        '$ .mn{margin-top:4px;width:120px}$ .rd,$ .mn .rd .ic{color:var(--red)}' +
        '$ .wf{padding:9px;grid-template-columns:repeat(3,1fr);gap:3px}$ .wf i{width:4px;height:4px;border-radius:50%;background:#4e5968}' +
        '$ .lp3{margin-top:4px;width:200px;padding:10px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px 4px}$ .ap{display:flex;flex-direction:column;align-items:center;gap:5px;font-size:11.5px}$ .ap i{width:30px;height:30px;border-radius:8px}' +
        '$ .hb{position:relative}$ .hb i{position:absolute;left:9px;width:18px;height:2px;border-radius:1px;background:#4e5968;transition:transform .2s,opacity .2s}$ .hb i:nth-child(1){top:11px}$ .hb i:nth-child(2){top:17px}$ .hb i:nth-child(3){top:23px}' +
        '$ .hb.on i:nth-child(1){transform:translateY(6px) rotate(45deg)}$ .hb.on i:nth-child(2){opacity:0}$ .hb.on i:nth-child(3){transform:translateY(-6px) rotate(-45deg)}' +
        '$ .ib{cursor:pointer}$ .hz{visibility:hidden}',
      // 아이콘을 누르면 그 메뉴가 열리고 닫힌다. 햄버거 아이콘은 X로 바뀐다
      live: root => {
        root.addEventListener('click', e => {
          const b = e.target.closest('.ib');
          if (!b) return;
          if (b.classList.contains('hb')) { b.classList.toggle('on'); return; }
          const m = b.nextElementSibling;
          if (m) m.classList.toggle('hz');
        });
      },
    },
    merged: [
      { id: 'kebab', ko: '케밥 메뉴', part: 'Kebab button (⋮)', en: 'Kebab menu',
        aka: ['더보기 버튼', '세로 점 세 개', '오버플로 메뉴', '⋮ 버튼', '옵션 메뉴'],
        find: '점 세 개 세로 점3개 더보기 아이콘 ⋮ 옵션 버튼' },
      { id: 'meatball', ko: '미트볼 메뉴', part: 'Meatball button (⋯)', en: 'Meatball menu',
        aka: ['가로 점 세 개', '더보기', '⋯ 버튼', '오버플로 메뉴'],
        find: '점 세 개 가로 점3개 ... 더보기 아이콘 게시물 옵션' },
      { id: 'waffle-menu', ko: '와플 메뉴', part: 'Waffle icon', en: 'App launcher (waffle menu)',
        aka: ['앱 런처', '앱 서랍', '서비스 전환 메뉴', 'App Switcher', 'Grid Menu'],
        find: '점 아홉개 네모 격자 아이콘 다른 서비스로 이동 구글 앱 목록' },
      { id: 'hamburger', ko: '햄버거 메뉴', part: 'Hamburger button', en: 'Hamburger menu',
        aka: ['햄버거 버튼', '삼선 메뉴', '≡ 아이콘', '메뉴 버튼'],
        find: '줄 세 개 가로줄 3개 버튼 삼선 메뉴 아이콘' },
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="padding:0;height:180px"><div class="hdr"><span class="hb"><i></i><i></i><i></i></span><b>메일</b><span class="wf">' + '<i></i>'.repeat(9) + '</span></div>' +
        '<div class="bd2">' + ['회의 일정 안내', '청구서가 도착했어요', '주간 보고'].map(f => '<div class="fr"><span class="grow">' + f + '</span><span class="kb">' + I.moreV + '</span></div>').join('') + '</div>' +
        '<div class="lp3">' + [['메일', '#3182f6'], ['캘린더', '#12b886'], ['드라이브', '#f5b83d'], ['문서', '#4e5968'], ['사진', '#f04452'], ['지도', '#8d6cf0']].map(a => '<span class="ap"><i style="background:' + a[1] + '"></i>' + a[0] + '</span>').join('') + '</div>' +
        '<div class="pm"><span>' + I.edit + '수정</span><span class="rd">' + I.trash + '삭제</span></div></div>',
      css: '$ .hdr{display:flex;align-items:center;gap:10px;padding:8px 12px;border-bottom:1px solid var(--ln)}$ .hdr b{font-size:12px;flex:1}$ .bd2{padding:4px 12px}' +
        '$ .hb{position:relative;width:24px;height:24px;border-radius:50%;transition:background .2s}$ .hb i{position:absolute;left:5px;width:14px;height:1.6px;background:#4e5968;transition:transform .2s,opacity .2s}$ .hb i:nth-child(1){top:7px}$ .hb i:nth-child(2){top:11.5px}$ .hb i:nth-child(3){top:16px}' +
        '$ .hb.on i:nth-child(1){transform:translateY(4.5px) rotate(45deg)}$ .hb.on i:nth-child(2){opacity:0}$ .hb.on i:nth-child(3){transform:translateY(-4.5px) rotate(-45deg)}' +
        '$ .wf{display:grid;grid-template-columns:repeat(3,4px);gap:3px;padding:6px;border-radius:50%;transition:background .2s}$ .wf i{width:4px;height:4px;border-radius:1px;background:#4e5968}$ .wf.on,$ .hb.on{background:var(--bg2)}' +
        '$ .fr{display:flex;align-items:center;gap:8px;padding:8px 2px;border-bottom:1px solid var(--ln);font-size:11px;font-weight:600}' +
        '$ .kb{width:22px;height:22px;display:grid;place-items:center;border-radius:50%;color:#4e5968;transition:background .2s}$ .kb .ic{width:14px;height:14px}$ .kb.on{background:var(--bg2)}' +
        '$ .lp3,$ .pm{position:absolute;background:#fff;border-radius:10px;box-shadow:0 8px 24px rgba(20,30,60,.18);opacity:0;transition:opacity .18s,transform .18s;pointer-events:none;z-index:4}' +
        '$ .lp3{right:10px;top:40px;display:grid;grid-template-columns:repeat(3,52px);gap:4px;padding:8px;transform:scale(.96);transform-origin:top right}$ .lp3.on,$ .pm.on{opacity:1;transform:none}' +
        '$ .ap{display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 0;border-radius:8px;font-size:9.5px;font-weight:600}$ .ap i{width:22px;height:22px;border-radius:7px}' +
        '$ .pm{right:16px;top:104px;width:92px;padding:4px;font-size:11px;transform:scale(.9);transform-origin:top right}$ .pm span{display:flex;gap:7px;align-items:center;padding:6px 7px;border-radius:7px;font-weight:600}$ .pm .ic{width:13px;height:13px;color:var(--mut)}$ .rd,$ .pm .rd .ic{color:var(--red)}',
      play: async S => {
        const k = S.qa('.kb')[1];
        await S.tap(k); k.classList.add('on'); S.on('.pm'); await S.w(900);
        await S.tap('.bd2', { x: .3, y: .9 }); k.classList.remove('on'); S.off('.pm'); await S.w(300);
        await S.tap('.wf'); S.on('.wf'); S.on('.lp3'); await S.w(1100);
        await S.tap('.wf'); S.off('.wf'); S.off('.lp3'); await S.w(300);
        await S.tap('.hb'); S.on('.hb'); await S.w(900); await S.tap('.hb'); S.off('.hb');
        await S.w(300); S.hide();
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
      ['.av', 'Avatar trigger', '여는 버튼', .5, 0],
      ['.who', 'User info', '사용자 정보', 0, .5],
      ['.mn .mi:nth-child(2)', 'Menu item', '메뉴 항목', 0, .5],
      ['.mn .out', 'Sign out', '로그아웃', 0, .5],
    ],
    anat: {
      html: '<div class="sp"><span class="av a3">홍</span><div class="mn sf"><div class="who"><b>홍길동</b><span class="cap">hong@example.com</span></div><span class="mi">' + I.user + '프로필</span><span class="mi">' + I.sliders + '설정</span><span class="mi out">로그아웃</span></div></div>',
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
    },
  });

  T(N, {
    id: 'dropdown-menu', ko: '드롭다운 메뉴', en: 'Dropdown Menu',
    ai: 'Dropdown menu',
    desc: '버튼을 누르면 아래로 펼쳐지는 명령 목록',
    aka: ['드롭다운', '풀다운 메뉴', '메뉴 버튼', '명령 메뉴'],
    find: '누르면 아래로 펼쳐지는 메뉴 화살표 버튼 목록 펼침',
    more: 'Dropdown menu는 할 일(명령)의 목록이에요. 버튼을 누르면 아래로 펼쳐져요. 값을 고르는 select와 모양이 비슷해요. 그러나 메뉴는 할 일을 고르는 데 써요.\n\n항목 오른쪽에 ›가 있으면 하위 메뉴가 있다는 뜻이에요. 마우스를 올리면 옆으로 다음 단계 메뉴(nested submenu)가 열려요.',
    ask: '‘새로 만들기’ 버튼 바로 아래에 dropdown menu를 열어 줘. 항목은 문서, 폴더, 공유야. ‘공유’에 마우스를 올리면 nested submenu로 ‘링크 복사’, ‘이메일’을 열어 줘.',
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
    more: 'Context menu는 누른 대상에 맞는 명령만 보여 줘요. 데스크톱에서는 오른쪽 클릭으로, 모바일에서는 길게 눌러서(long press) 열어요. 마우스나 손가락이 있던 자리에 떠요.\n\n삭제처럼 되돌리기 어려운 명령은 빨간 글자로 맨 아래에 두고, 선으로 나눠요.',
    ask: '파일을 오른쪽 클릭하면 마우스 위치에 context menu를 열어 줘. 항목은 열기, 이름 바꾸기, 삭제야. 삭제는 빨간 글자로 맨 아래에 두고 선으로 나눠 줘. 모바일에서는 길게 누르면 같은 메뉴를 열어 줘.',
    rel: ['dropdown-menu', 'menu-icon', 'bottom-sheet'],
    parts: [
      ['.fs .f.on', 'Target item', '우클릭한 항목', .5, 0],
      ['.cx', 'Context menu', '컨텍스트 메뉴', 1, .3],
      ['.cx .rd', 'Destructive action', '위험한 동작', 1, .5],
      ['.lp', 'Long press', '길게 누르기', 1, .5],
    ],
    anat: {
      html: '<div class="sp sc"><div class="fs"><div class="f"><span>' + I.folder + '</span>사진</div><div class="f on"><span>' + I.file + '</span>기획서</div><div class="f"><span>' + I.image + '</span>로고</div></div>' +
        '<div class="cx sf mn"><span>열기</span><span>이름 바꾸기</span><i></i><span class="rd">삭제</span></div></div>' +
        '<div class="sp lp"><div class="f on"><span>' + I.file + '</span>기획서</div><i class="tap"><b></b><b></b></i></div>',
      css: '$ .sc{width:200px;height:190px}$ .fs{display:flex;gap:10px}$ .f{width:54px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 0;border-radius:8px;font-size:11.5px;cursor:context-menu}$ .f span .ic{width:26px;height:26px;color:#4e5968}$ .f.on{background:var(--b2)}' +
        '$ .cx{position:absolute;left:50px;top:74px;width:150px}$ .cx i{display:block;height:1px;margin:4px 2px;background:var(--ln)}$ .rd{color:var(--red)}$ .cx span{cursor:pointer}$ .cx span:hover{background:var(--bg2)}' +
        '$ .lp .f{width:70px}$ .tap{position:absolute;left:38px;top:22px;width:30px;height:30px}$ .tap b{position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(25,31,40,.55)}$ .tap b+b{inset:7px;background:rgba(25,31,40,.35);border:0}$ .hz{visibility:hidden}',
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
    merged: [
      { id: 'long-press', ko: '길게 누르기', part: 'Long press',
        aka: ['롱프레스', '꾹 누르기', '롱 탭', '터치 앤 홀드', 'Press and Hold'],
        find: '꾹 누르기 오래 누르면 메뉴 나옴 길게 터치 반응 확대 미리보기' },
    ],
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

  /* 캐스케이더 데이터와 열 그리기: 고른 경로(path)에 따라 열을 다시 만든다 */
  const CC = { 서울: { 강남구: ['역삼동', '삼성동', '대치동'], 서초구: ['반포동', '방배동', '서초동'], 송파구: ['잠실동', '문정동', '가락동'] }, 부산: { 해운대구: ['우동', '중동', '좌동'], 수영구: ['광안동', '남천동', '민락동'], 부산진구: ['부전동', '전포동', '양정동'] }, 대구: { 중구: ['동인동', '삼덕동', '대봉동'], 수성구: ['범어동', '만촌동', '수성동'], 달서구: ['감삼동', '두류동', '본리동'] } };
  const ccDraw = (cc, path) => {
    const lists = [Object.keys(CC)];
    if (path[0]) lists.push(Object.keys(CC[path[0]]));
    if (path[1]) lists.push(CC[path[0]][path[1]]);
    cc.innerHTML = lists.map((c, k) => '<div class="col">' + c.map(v => '<span' + (v === path[k] ? ' class="sel"' : '') + '>' + v + (k < 2 ? '<em>›</em>' : '') + '</span>').join('') + '</div>').join('') + '<div class="col"></div>'.repeat(3 - lists.length);
  };

  T(N, {
    id: 'cascader', ko: '캐스케이더', en: 'Cascader / Cascading Select',
    ai: 'Cascader (cascading select)',
    desc: '여러 단계를 열마다 차례로 골라 하나의 값을 정하는 선택 상자',
    aka: ['단계별 선택', '연쇄 선택', '다단계 셀렉트', 'Cascading Dropdown', 'Multi-level Select'],
    find: '시 구 동 차례로 고르기 지역 선택 열이 옆으로 늘어나는 선택 카테고리 단계 선택',
    more: '선택 상자를 열면 첫 열에 큰 분류가 나와요. 하나를 고르면 오른쪽에 다음 열이 열려요. 마지막 열에서 고르면 값이 ‘서울 / 강남구 / 역삼동’처럼 정해져요. 주소와 상품 분류에 써요.',
    ask: '주소 입력에 cascader를 써 줘. 시·도, 시·군·구, 동 순서로 열을 열어 줘. 고른 값은 ‘서울 / 강남구 / 역삼동’ 형식으로 보여 줘.',
    rel: ['select', 'dropdown-menu', 'drill-down'],
    parts: [
      ['.fl', 'Input', '입력칸', 1, .5],
      ['.cc .col:nth-child(1)', 'Column', '단계 열', .5, 1],
      ['.cc .col:nth-child(1) span:nth-child(1)', 'Selected option', '고른 항목', 0, .5],
    ],
    anat: {
      html: '<div class="sp"><div class="fl on"><span>서울 / 강남구 / 역삼동</span>' + I.chevD + '</div><div class="cc sf">' +
        [['서울', '부산', '대구'], ['강남구', '서초구', '송파구'], ['역삼동', '삼성동', '대치동']].map((c, k) => '<div class="col">' + c.map((v, n) => '<span' + (n ? '' : ' class="sel"') + '>' + v + (k < 2 ? '<em>›</em>' : '') + '</span>').join('') + '</div>').join('') + '</div></div>',
      css: '$ .sp{width:252px}$ .cc{margin-top:4px;display:flex;overflow:hidden}$ .col{flex:1;padding:4px}$ .col+.col{border-left:1px solid var(--ln)}' +
        '$ .col span{display:flex;align-items:center;height:30px;padding:0 8px;border-radius:6px}$ .col em{margin-left:auto;font-style:normal;color:var(--mut)}$ .col .sel{background:var(--b2);color:var(--b);font-weight:700}$ .cc{transition:opacity .18s,visibility .18s}$ .cc.hz{visibility:hidden;opacity:0}$ .fl,$ .col span{cursor:pointer}$ .col span:not(.sel):hover{background:var(--bg2)}',
      // 칸을 누르면 열리고, 열마다 차례로 고르면 다음 열이 나온다. 마지막 열에서 고르면 값이 정해지고 닫힌다
      init: S => { S.on('.cc', 'hz'); ccDraw(S.q('.cc'), []); },
      play: async S => {
        await S.tap('.fl'); S.off('.cc', 'hz'); await S.w(400);
        const path = [];
        for (const [k, v] of [[0, '부산'], [1, '해운대구'], [2, '우동']]) {
          const it = [...S.qa('.col')[k].querySelectorAll('span')].find(e => e.textContent.replace('›', '') === v);
          await S.tap(it); path[k] = v; ccDraw(S.q('.cc'), path); await S.w(350);
        }
        S.txt('.fl span', path.join(' / ')); S.on('.cc', 'hz'); await S.w(900); S.hide();
      },
      live: root => {
        const cc = root.querySelector('.cc'), fl = root.querySelector('.fl');
        let path = ['서울', '강남구', '역삼동'];
        root.addEventListener('click', e => {
          if (e.target.closest('.fl')) { cc.classList.toggle('hz'); return; }
          const it = e.target.closest('.col span'); if (!it) return;
          const k = [...cc.children].indexOf(it.parentElement), v = it.textContent.replace('›', '');
          path = path.slice(0, k); path[k] = v; ccDraw(cc, path);
          if (k === 2) { fl.querySelector('span').textContent = path.join(' / '); setTimeout(() => cc.classList.add('hz'), 250); }
        });
      },
    },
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
    rel: ['dropdown-menu', 'drawer', 'page-transition'],
    parts: [
      ['.lv2 .bk', 'Back button', '뒤로 버튼', 0, .5],
      ['.lv1 .it:nth-child(3)', 'Menu item', '메뉴 항목', 0, .5],
      ['.lv1 .it:nth-child(3) em', 'Chevron', '다음 단계 표시', 1, .5],
    ],
    anat: {
      html: '<div class="sp lv lv1 sf"><div class="hh">카테고리</div><div class="it">의류<em>›</em></div><div class="it hv">신발<em>›</em></div><div class="it">가방<em>›</em></div></div>' +
        '<div class="sp lv lv2 sf"><div class="hh bk">‹ 신발</div><div class="it">운동화</div><div class="it">구두</div><div class="it">샌들</div></div>',
      css: '$ .lv{width:160px;overflow:hidden}$ .hh{padding:10px 12px;font-weight:700;border-bottom:1px solid var(--ln)}$ .it{display:flex;align-items:center;height:36px;padding:0 12px}$ .it+.it{border-top:1px solid var(--ln)}' +
        '$ .it em{margin-left:auto;font-style:normal;color:var(--mut);font-size:15px}$ .it.hv{background:var(--bg2)}',
      // 항목을 누르면 메뉴 전체가 옆으로 밀려 다음 단계 목록으로 바뀐다. ‘‹’를 누르면 돌아온다
      play: async S => {
        const l1 = S.q('.lv1'), l2 = S.q('.lv2'), a = l1.innerHTML, b = l2.innerHTML;
        const slide = async (html, dir) => {
          await S.anim(260, t => l1.querySelectorAll(':scope > *').forEach(e => { e.style.transform = 'translateX(' + (-dir * t * 100) + '%)'; }), 'in');
          l1.innerHTML = html;
          await S.anim(300, t => l1.querySelectorAll(':scope > *').forEach(e => { e.style.transform = 'translateX(' + (dir * (1 - t) * 100) + '%)'; }), 'out');
        };
        await S.tap('.lv1 .it:nth-child(3)'); await slide(b, 1); await S.w(900);
        await S.tap('.lv1 .bk'); await slide(a, -1); await S.w(700); S.hide();
      },
    },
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
})();
