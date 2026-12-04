/* 메뉴 */
(function () {
  const N = 'menus';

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
})();
