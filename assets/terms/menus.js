/* 메뉴 */
(function () {
  const N = 'menus';

  T(N, {
    id: 'kebab', ko: '케밥 메뉴', en: 'Kebab Menu (⋮)',
    ai: 'Kebab menu',
    desc: '점 세 개 아이콘(⋮ ⋯), 누르면 추가 옵션이 나옴',
    aka: ['더보기 버튼', '세로 점 세 개', '오버플로 메뉴', '⋮ 버튼', '옵션 메뉴'],
    find: '점 세 개 세로 점3개 더보기 아이콘 ⋮ 옵션 버튼',
    more: '세로 점 세 개(⋮) 버튼이에요. 누르면 수정, 삭제 같은 추가 옵션이 나와요. 점이 가로로 있으면(⋯) meatball menu라고 해요. 역할은 같아요. meatball menu는 카드 오른쪽 위와 iOS 앱에서 자주 보여요. 두 버튼이 여는 메뉴를 overflow menu라고 해요.',
    ask: '댓글마다 오른쪽 끝에 kebab menu(⋮)를 넣어 줘. 누르면 수정과 삭제가 있는 작은 메뉴를 열어 줘.',
    rel: ['dropdown-menu', 'drawer', 'bottom-sheet', 'popover'],
    parts: [
      ['.s1 .kb', 'Kebab button (⋮)', '케밥 버튼', .5, 0],
      ['.mb', 'Meatball button (⋯)', '미트볼 버튼', .5, 0],
      ['.s1 .mn', 'Overflow menu', '숨은 메뉴', 0, .5],
    ],
    anat: {
      html: '<div class="sp s1"><span class="kb ib">' + I.moreV + '</span><div class="mn sf"><span>' + I.edit + '수정</span><span class="rd">' + I.trash + '삭제</span></div></div>' +
        '<div class="sp"><span class="mb ib">' + I.moreH + '</span></div>',
      css: '$ .s1{display:flex;flex-direction:column;align-items:flex-end}$ .ib{width:36px;height:36px;display:grid;place-items:center;border-radius:8px;background:var(--bg2)}$ .ib .ic{width:20px;height:20px}' +
        '$ .s1 .mn{margin-top:4px;width:130px}$ .mn .rd,$ .mn .rd .ic{color:var(--red)}',
    },
    merged: [
      { id: 'meatball', ko: '미트볼 메뉴', part: 'Meatball button (⋯)', en: 'Meatball menu',
        aka: ['가로 점 세 개', '더보기', '⋯ 버튼', '오버플로 메뉴'],
        find: '점 세 개 가로 점3개 ... 더보기 아이콘 게시물 옵션' },
    ],
    demo: {
      html: '<div class="scr" style="height:170px"><div class="cm"><div class="av a5">하</div><div class="grow"><div class="t3">하늘사진관</div><div class="sm mut">2시간 전</div></div><span class="mb">' + I.moreH + '</span></div>' +
        '<div class="hr"></div>' +
        '<div class="cm"><div class="av a3">민</div><div class="grow"><div class="t3">민지</div><div class="sm mut">사진 너무 예뻐요!</div></div><span class="kb">' + I.moreV + '</span></div>' +
        '<div class="cm mt8"><div class="av a2">준</div><div class="grow"><div class="t3">준호</div><div class="sm mut">저도 가 보고 싶네요</div></div><span class="kb">' + I.moreV + '</span></div>' +
        '<div class="pm p1"><span>' + I.edit + '수정</span><span class="rd">' + I.trash + '삭제</span></div>' +
        '<div class="pm p2"><span>' + I.share + '공유</span><span>' + I.bookmark + '저장</span><span class="rd">' + I.alert + '신고</span></div></div>',
      css: '$ .cm{display:flex;gap:8px;align-items:center}$ .hr{height:1px;background:var(--ln);margin:9px 0}' +
        '$ .kb,$ .mb{width:26px;height:26px;display:grid;place-items:center;border-radius:50%;color:#4e5968;transition:background .2s,transform .12s}$ .kb.on,$ .mb.on{background:var(--bg2)}' +
        '$ .pm{position:absolute;right:16px;width:104px;background:#fff;border-radius:11px;padding:4px;box-shadow:0 8px 22px rgba(0,0,0,.15),0 0 0 1px rgba(0,0,0,.04);transform-origin:top right;transform:scale(.85);opacity:0;transition:all .18s;z-index:2;pointer-events:none}' +
        '$ .p1{top:96px}$ .p2{top:44px}' +
        '$ .pm.on{opacity:1;transform:none;pointer-events:auto}$ .pm span{display:flex;gap:7px;align-items:center;padding:6px 7px;font-weight:600;border-radius:7px}$ .pm .ic{width:13px;height:13px}$ .rd{color:var(--red)}',
      play: async S => {
        await S.tap('.kb');
        S.on('.kb'); S.on('.p1');
        await S.w(1300);
        await S.tap('.p1 span:nth-child(1)');
        S.off('.p1'); S.off('.kb');
        await S.w(500);
        await S.tap('.mb');
        S.on('.mb'); S.on('.p2');
        await S.w(1300);
        await S.tap('.p2 span:nth-child(2)');
        S.off('.p2'); S.off('.mb');
        await S.w(400); S.hide();
      },
      live: S => {
        const close = () => { S.off('.pm'); S.off('.kb'); S.off('.mb'); };
        const open = (btn, pm, top) => { const on = !pm.classList.contains('on'); close(); if (top != null) pm.style.top = top + 'px'; pm.classList.toggle('on', on); btn.classList.toggle('on', on); };
        S.onTap('.kb', k => {
          const pm = S.q('.p1'), h = pm.offsetHeight;
          let top = k.offsetTop + 30;
          if (top + h > k.offsetParent.clientHeight - 4) top = k.offsetTop - h - 4;
          open(k, pm, top);
        });
        S.onTap('.mb', m => open(m, S.q('.p2')));
        S.onTap('.pm span', close);
        S.root.addEventListener('click', close);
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
    rel: ['drawer', 'kebab', 'account-menu'],
    parts: [
      ['.wf', 'Waffle icon', '점 9개 아이콘', .5, 0],
      ['.lp3', 'Launcher panel', '앱 목록 창', 0, .75],
      ['.ap:nth-child(1)', 'App tile', '앱 타일', .5, 0],
    ],
    anat: {
      side: { 2: 't' },
      html: '<div class="sp"><span class="wf">' + '<i></i>'.repeat(9) + '</span><div class="lp3 sf">' + [['메일', '#3182f6'], ['캘린더', '#12b886'], ['드라이브', '#f5b83d'], ['문서', '#4e5968'], ['사진', '#f04452'], ['지도', '#8d6cf0']].map(a => '<span class="ap"><i style="background:' + a[1] + '"></i>' + a[0] + '</span>').join('') + '</div></div>',
      css: '$ .sp{display:flex;flex-direction:column;align-items:flex-end}$ .wf{width:36px;height:36px;padding:9px;display:grid;grid-template-columns:repeat(3,1fr);gap:3px;border-radius:8px;background:var(--bg2)}$ .wf i{border-radius:50%;background:#4e5968}' +
        '$ .lp3{margin-top:4px;width:210px;padding:10px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px 4px}$ .ap{display:flex;flex-direction:column;align-items:center;gap:5px;font-size:11.5px}$ .ap i{width:30px;height:30px;border-radius:8px}',
    },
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
      css: '$ .sp{display:flex;flex-direction:column;align-items:flex-end}$ .av{width:34px;height:34px}$ .mn{margin-top:4px;width:190px}$ .who{display:flex;flex-direction:column;padding:6px 8px 8px;margin-bottom:4px;border-bottom:1px solid var(--ln)}$ .out{color:var(--red)}',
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
    id: 'dropdown-menu', ko: '드롭다운 메뉴', en: 'Dropdown Menu',
    ai: 'Dropdown menu',
    desc: '버튼을 누르면 아래로 펼쳐지는 명령 목록',
    aka: ['드롭다운', '풀다운 메뉴', '메뉴 버튼'],
    find: '누르면 아래로 펼쳐지는 메뉴 화살표 버튼 목록 펼침',
    more: '버튼을 누르면 아래로 명령 목록이 펼쳐져요. 값을 고르는 select와 모양이 비슷해요. 그러나 dropdown menu는 할 일을 고르는 데 써요. 항목 오른쪽에 ›가 있으면 하위 메뉴가 있다는 뜻이에요. 마우스를 올리면 옆으로 다음 단계 메뉴(nested submenu)가 열려요.',
    ask: '‘새로 만들기’ 버튼 바로 아래에 dropdown menu를 열어 줘. 항목은 문서, 폴더, 공유야. ‘공유’에 마우스를 올리면 오른쪽에 nested submenu로 ‘링크 복사’, ‘이메일’을 열어 줘.',
    rel: ['select', 'kebab', 'context-menu', 'split-button', 'cascader'],
    parts: [
      ['.bt', 'Trigger button', '여는 버튼', .5, 0],
      ['.dd', 'Menu', '메뉴', .5, 1],
      ['.dd .i1', 'Menu item', '메뉴 항목', 0, .5],
      ['.dd .i2 .ic', 'Item icon', '항목 아이콘', 0, .5],
      ['.dd .par', 'Submenu trigger', '하위 메뉴가 있는 항목', 0, .5],
      ['.sbm', 'Nested submenu', '하위 메뉴', 1, .5],
    ],
    anat: {
      html: '<div class="sp"><span class="bt">' + I.plus + '새로 만들기' + I.chevD + '</span>' +
        '<div class="dd sf"><span class="i1">' + I.file + '문서</span><span class="i2">' + I.folder + '폴더</span><span class="par">' + I.upload + '공유<em>›</em></span></div>' +
        '<div class="sbm sf"><span>링크 복사</span><span>이메일</span><span>메시지</span></div></div>',
      css: '$ .sp{width:272px;height:212px}' +
        '$ .bt{position:absolute;left:0;top:0;display:flex;align-items:center;gap:6px;height:34px;padding:0 12px;border:1px solid #d1d6db;border-radius:8px;background:#fff;font-weight:700}$ .bt .ic{width:14px;height:14px}' +
        '$ .dd{position:absolute;left:0;top:42px;width:150px;padding:5px}$ .sbm{position:absolute;left:156px;top:111px;width:116px;padding:5px}' +
        '$ .dd span,$ .sbm span{display:flex;gap:8px;align-items:center;height:30px;padding:0 8px;border-radius:6px;font-weight:600}$ .dd .ic{width:15px;height:15px;color:var(--mut)}$ .dd em{margin-left:auto;font-style:normal;color:var(--mut)}$ .dd .par{background:var(--bg2)}',
    },
    merged: [
      { id: 'submenu', ko: '하위 메뉴', part: 'Nested submenu', en: 'Submenu',
        aka: ['서브메뉴', '중첩 메뉴', '플라이아웃 메뉴', 'Flyout Menu', 'Cascading Menu'],
        find: '메뉴에서 옆으로 또 메뉴 펼쳐짐 화살표 있는 메뉴 항목 마우스 올리면 옆에 열림' },
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="height:170px"><button class="btn bt">' + I.plus + '새로 만들기' + I.chevD + '</button><div class="dd"><span>' + I.file + '문서</span><span>' + I.folder + '폴더</span><span class="par">' + I.upload + '공유<em>›</em></span></div>' +
        '<div class="sbm"><span>링크 복사</span><span>이메일</span><span>메시지</span></div></div>',
      css: '$ .bt .ic{width:14px;height:14px}$ .bt .ic:last-child{transition:transform .25s}$ .bt.on .ic:last-child{transform:rotate(180deg)}' +
        '$ .dd,$ .sbm{position:absolute;background:#fff;border-radius:12px;padding:5px;box-shadow:0 8px 24px rgba(0,0,0,.14),0 0 0 1px rgba(0,0,0,.04);opacity:0;transition:all .2s;pointer-events:none}' +
        '$ .dd{left:14px;top:52px;width:140px;transform-origin:top left;transform:scale(.92) translateY(-6px)}$ .sbm{left:150px;top:118px;width:104px;transform:translateX(-4px)}' +
        '$ .dd.on,$ .sbm.on{opacity:1;transform:none;pointer-events:auto}' +
        '$ .dd span,$ .sbm span{display:flex;gap:8px;align-items:center;padding:7px 8px;border-radius:8px;font-weight:600;transition:background .15s}$ .dd span .ic{width:14px;height:14px;color:var(--mut)}$ .dd em{margin-left:auto;font-style:normal;color:var(--mut)}$ .dd span.hv,$ .sbm span.hv{background:var(--bg2)}',
      play: async S => {
        await S.tap('.bt');
        S.on('.bt'); S.on('.dd');
        for (const n of [1, 2]) {
          await S.to('.dd span:nth-child(' + n + ')', { x: .4 });
          S.off('.dd span', 'hv'); S.on('.dd span:nth-child(' + n + ')', 'hv');
          await S.w(350);
        }
        await S.to('.par', { x: .5 }); S.off('.dd span', 'hv'); S.on('.par', 'hv'); await S.w(250); S.on('.sbm');
        await S.w(400);
        await S.to('.sbm span:nth-child(1)', { x: .4 }); S.on('.sbm span:nth-child(1)', 'hv'); await S.w(400);
        await S.tap('.sbm span:nth-child(1)');
        S.off('.sbm'); S.off('.dd'); S.off('.bt'); S.off('span', 'hv');
        await S.w(500); S.hide();
      },
      live: S => {
        const close = () => { S.off('.dd'); S.off('.bt'); S.off('.sbm'); S.off('span', 'hv'); };
        S.onTap('.bt', () => { const on = !S.q('.dd').classList.contains('on'); close(); if (on) { S.on('.bt'); S.on('.dd'); } });
        let t;
        const par = S.q('.par'), sbm = S.q('.sbm');
        const open = () => { clearTimeout(t); par.classList.add('hv'); sbm.classList.add('on'); };
        const shut = () => { t = setTimeout(() => { par.classList.remove('hv'); sbm.classList.remove('on'); }, 250); };
        par.addEventListener('pointerenter', open); par.addEventListener('pointerleave', shut);
        sbm.addEventListener('pointerenter', open); sbm.addEventListener('pointerleave', shut);
        S.hoverable('.dd span:not(.par), .sbm span', 'hv');
        S.onTap('.dd span:not(.par), .sbm span', close);
        S.root.addEventListener('click', close);
      },
    },
  });

  T(N, {
    id: 'context-menu', ko: '컨텍스트 메뉴', en: 'Context Menu',
    ai: 'Context menu',
    desc: '오른쪽 클릭이나 길게 누른 자리에 뜨는 메뉴',
    aka: ['우클릭 메뉴', '오른쪽 클릭 메뉴', '바로가기 메뉴', '팝업 메뉴'],
    find: '오른쪽 클릭 우클릭 마우스 오른쪽 버튼 메뉴 길게 누르면 나오는 메뉴',
    more: '누른 대상에 맞는 명령만 보여 주는 메뉴예요. 데스크톱에서는 오른쪽 클릭으로, 모바일에서는 길게 눌러서 열어요. 손가락을 떼지 않고 0.5초쯤 누르고 있는 동작을 long press라고 해요. 모바일에서 오른쪽 클릭 대신 써요. 누르는 동안 대상을 살짝 키워 곧 열린다는 것을 보여 줘요.',
    ask: '파일 아이콘을 오른쪽 클릭하면 마우스 위치에 context menu를 열어 줘. 항목은 열기, 이름 바꾸기, 삭제야.',
    rel: ['dropdown-menu', 'kebab', 'swipe-action'],
    parts: [
      ['.f:nth-child(2)', 'Target item', '우클릭한 항목', .5, 0],
      ['.cx', 'Context menu', '우클릭 메뉴', 1, .3],
      ['.cx i', 'Separator', '구분선', 0, .5],
      ['.lp', 'Long press', '길게 누르기', 1, .5],
      ['.cx .rd', 'Destructive action', '위험한 동작', 1, .5],
    ],
    anat: {
      side: { 2: 'l' },
      html: '<div class="sp s1"><div class="fs"><div class="f"><span>' + I.folder + '</span>사진</div><div class="f on"><span>' + I.file + '</span>기획서</div><div class="f"><span>' + I.image + '</span>로고</div><div class="f"><span>' + I.file + '</span>메모</div></div>' +
        '<div class="cx sf mn"><span>열기</span><span>이름 바꾸기</span><span>복사</span><i></i><span class="rd">삭제</span></div></div>' +
        '<div class="sp lp"><div class="f on"><span>' + I.file + '</span>기획서</div><i class="tap"><b></b><b></b></i></div>',
      css: '$ .s1{width:250px}$ .fs{display:flex;gap:10px}$ .f{width:54px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 0;border-radius:8px;font-size:11.5px}$ .f span .ic{width:26px;height:26px;color:#4e5968}$ .f.on{background:var(--b2)}' +
        '$ .cx{margin:4px 0 0 88px;width:150px}$ .cx i{display:block;height:1px;margin:4px 2px;background:var(--ln)}$ .cx .rd{color:var(--red)}' +
        '$ .lp .f{width:70px}$ .tap{position:absolute;left:38px;top:22px;width:30px;height:30px}$ .tap b{position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(25,31,40,.55)}$ .tap b+b{inset:7px;background:rgba(25,31,40,.35);border:0}',
    },
    merged: [
      { id: 'long-press', ko: '길게 누르기', part: 'Long press',
        aka: ['롱프레스', '꾹 누르기', '롱 탭', '터치 앤 홀드', 'Press and Hold'],
        find: '꾹 누르기 오래 누르면 메뉴 나옴 길게 터치 반응 확대 미리보기' },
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
        const openAt = (f, e) => {
          const R = S.q('.scr').getBoundingClientRect();
          S.off('.f'); f.classList.add('on');
          cx.style.left = Math.min(e.clientX - R.left, R.width - 118) + 'px'; cx.style.top = Math.min(e.clientY - R.top, R.height - 110) + 'px';
          cx.classList.add('on');
        };
        S.qa('.f').forEach(f => {
          f.addEventListener('contextmenu', e => { e.preventDefault(); openAt(f, e); });
          let lp;
          f.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; lp = setTimeout(() => openAt(f, e), 550); });
          ['pointerup', 'pointerleave', 'pointercancel', 'pointermove'].forEach(ev => f.addEventListener(ev, () => clearTimeout(lp)));
        });
        S.hoverable('.cx span', 'hv');
        const close = () => { cx.classList.remove('on'); S.off('.f'); };
        S.onTap('.cx span', close);
        S.root.addEventListener('click', close);
        S.txt('.rc', '오른쪽 클릭 · 길게 누르기'); S.on('.rc'); S.css('.rc', { left: '14px', top: 'auto', bottom: '10px' });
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
        '$ .col span{display:flex;align-items:center;height:30px;padding:0 8px;border-radius:6px}$ .col em{margin-left:auto;font-style:normal;color:var(--mut)}$ .col .sel{background:var(--b2);color:var(--b);font-weight:700}',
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
      live: S => {
        S.qa('.lv1 .it').forEach(it => { it.style.cursor = 'pointer'; it.addEventListener('click', () => { S.txt('.bk', '‹ ' + it.firstChild.textContent); S.on('.vp2', 'dn'); }); });
        const bk = S.q('.bk'); bk.style.cursor = 'pointer'; bk.addEventListener('click', () => S.off('.vp2', 'dn'));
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
        '$ .ip{display:flex;align-items:center;gap:8px;height:40px;padding:0 12px;border-bottom:1px solid var(--ln)}$ .ip .ic{width:16px;height:16px;color:var(--mut)}$ .ls .sel{background:var(--b2)}',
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
      live: S => {
        S.onTap('.as span', s => {
          S.off('.as span'); s.classList.add('on'); S.place('.hl', s, { v: true });
          S.txt('.tt', s.textContent);
        });
      },
    },
  });
})();
