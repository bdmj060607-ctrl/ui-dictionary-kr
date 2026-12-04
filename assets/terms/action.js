/* 버튼·액션 */
(function () {
  const N = 'action';

  T(N, {
    id: 'button', ko: '버튼 (주요·보조)', en: 'Primary / Secondary Button',
    ai: 'Primary and secondary buttons',
    desc: '중요도에 따라 색 진하기를 나눈 버튼 한 쌍',
    aka: ['프라이머리 버튼', '세컨더리 버튼', '메인 버튼', '서브 버튼', 'CTA 버튼'],
    find: '파란 버튼 회색 버튼 확인 취소 버튼 두개 중요한 버튼',
    more: '가장 중요한 행동에는 진한 색의 primary button을 써요. 덜 중요한 행동에는 연한 secondary button을 써요. 사용자를 행동으로 이끄는 버튼은 CTA(call to action)라고도 해요.',
    ask: '팝업 하단에 버튼 두 개를 나란히 둬. ‘취소’는 회색 secondary button, ‘삭제’는 빨간 primary button으로 해 줘.',
    rel: ['outline-button', 'text-button', 'sticky-cta', 'disabled'],
    parts: [
      ['.b1', 'Primary button', '주요 버튼', 1, 0],
      ['.b2', 'Secondary button', '보조 버튼', 0, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="t1">구독을 시작할까요?</div><div class="t2">첫 달은 무료예요</div><div class="hstack mt12"><button class="btn gr grow b2">나중에</button><button class="btn grow b1">시작하기</button></div><div class="lbl"><span class="l2">보조 버튼</span><span class="l1">주요 버튼</span></div></div>',
      css: '$ .btn{height:38px}$ .lbl{display:flex;margin-top:6px;font-size:10px;font-weight:700;color:var(--b)}$ .lbl span{flex:1;text-align:center;opacity:0;transition:opacity .25s}$ .lbl span.on{opacity:1}',
      play: async S => {
        S.on('.l2'); await S.w(700); S.on('.l1'); await S.w(700);
        await S.tap('.b1', { hold: 220 });
        await S.w(300);
        await S.tap('.b2', { hold: 220 });
        S.off('.lbl span');
        await S.w(400); S.hide();
      },
      live: S => {
        S.on('.lbl span');
        S.pressable('.btn');
      },
    },
  });

  T(N, {
    id: 'outline-button', ko: '아웃라인 버튼', en: 'Outline / Ghost Button',
    ai: 'Outline button',
    desc: '배경 없이 테두리만 있는 버튼',
    aka: ['고스트 버튼', '라인 버튼', '외곽선 버튼', '테두리 버튼', 'Stroke Button'],
    find: '테두리만 있는 버튼 속이 빈 버튼 선 버튼 투명 버튼',
    more: '배경 없이 테두리만 있는 버튼이에요. primary button보다 덜 눈에 띄어요. 사진 위에 놓는 투명 버튼은 ghost button이라고 해요.',
    ask: '‘자세히 보기’ 버튼을 회색 outline button으로 바꿔 줘. 마우스를 올리면 배경을 채워 줘.',
    rel: ['button', 'text-button', 'hover'],
    parts: [
      ['.ob', 'Outline button', '테두리 버튼', 0, 0],
      ['.gh', 'Ghost button', '고스트 버튼', 1, 0],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr"><div class="hero"><b>겨울 신상 컬렉션</b><span class="gh">둘러보기</span></div><div class="hstack mt12"><button class="btn out ob">자세히 보기</button><button class="btn">구매하기</button></div></div>',
      css: '$ .hero{height:76px;border-radius:12px;background:linear-gradient(135deg,#3a4a7a,#7a5c9e);color:#fff;padding:12px;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start}' +
        '$ .gh{border:1.5px solid rgba(255,255,255,.9);border-radius:8px;padding:4px 10px;font-weight:700;font-size:11px;transition:all .2s}$ .gh.on{background:#fff;color:#3a4a7a}' +
        '$ .ob.on{background:var(--ink);color:#fff;box-shadow:inset 0 0 0 1.5px var(--ink)}',
      play: async S => {
        await S.to('.gh'); S.on('.gh'); await S.w(700);
        await S.to('.ob'); S.off('.gh'); S.on('.ob'); await S.w(700);
        await S.tap('.ob');
        await S.toXY(S._px + 40, S._py + 40, 400); S.off('.ob');
        await S.w(300); S.hide();
      },
      live: S => {
        S.hoverable('.ob'); S.hoverable('.gh');
        S.pressable('.btn, .gh');
      },
    },
  });

  T(N, {
    id: 'text-button', ko: '텍스트 버튼', en: 'Text Button',
    ai: 'Text button',
    desc: '배경과 테두리 없이 글자만 있는 가벼운 버튼',
    aka: ['링크 버튼', '플랫 버튼', '글자 버튼', 'Tertiary Button'],
    find: '글자만 있는 버튼 파란 글씨 버튼 전체보기 건너뛰기',
    more: '배경과 테두리 없이 글자만 있는 버튼이에요. ‘전체 보기’, ‘건너뛰기’처럼 덜 중요한 행동에 써요. 다른 페이지로 이동하는 밑줄 글자는 text link라고 해요.',
    ask: '섹션 제목 오른쪽에 ‘전체 보기 ›’ text button을 넣어 줘.',
    rel: ['button', 'outline-button', 'link'],
    parts: [
      ['.tb', 'Text button', '텍스트 버튼', 1, 0],
      ['.tb2:last-child', 'Text button (subtle)', '흐린 텍스트 버튼', 1, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="between"><span class="t1">인기 상품</span><span class="tb">전체 보기 ›</span></div><div class="hstack mt8"><div class="th c1" style="flex:1;height:60px"></div><div class="th c3" style="flex:1;height:60px"></div><div class="th c4" style="flex:1;height:60px"></div></div><div class="between mt12 sm"><span class="tb2">비밀번호 찾기</span><span class="tb2">건너뛰기</span></div></div>',
      css: '$ .tb,$ .tb2{color:var(--b);font-weight:700;font-size:11px;padding:4px 6px;border-radius:6px;transition:background .15s,transform .12s}$ .tb2{color:var(--mut)}$ .pressed{background:var(--b2)}',
      play: async S => {
        await S.tap('.tb', { hold: 220 }); await S.w(500);
        await S.tap('.tb2:last-child', { hold: 220 }); await S.w(300);
        S.hide();
      },
      live: S => {
        S.pressable('.tb, .tb2');
      },
    },
  });

  T(N, {
    id: 'icon-button', ko: '아이콘 버튼', en: 'Icon Button',
    ai: 'Icon button',
    desc: '글자 없이 아이콘 하나로 된 버튼',
    aka: ['아이콘 버튼', '심볼 버튼'],
    find: '아이콘만 있는 버튼 공유 버튼 검색 아이콘 버튼 닫기 x',
    more: '글자 없이 아이콘 하나로 된 버튼이에요. 공유, 검색, 닫기처럼 잘 알려진 동작에 써요. 뜻이 애매하면 tooltip을 함께 둬요. 누르는 영역은 약 44px로 넉넉하게 잡아요.',
    ask: '상단 바 오른쪽에 공유와 북마크 icon button을 넣어 줘. 누르면 회색 원 배경을 잠깐 보여 줘.',
    rel: ['toggle-button', 'tooltip', 'app-bar'],
    parts: [
      ['.hstack .ib:nth-child(2)', 'Icon button', '아이콘 버튼', .5, 0],
      ['.between > .ib', 'Back button', '뒤로 버튼', 0, 0],
      ['.hstack .ib:nth-child(3)', 'Touch target', '누르는 영역 (44px 안팎)', 1, 1],
    ],
    demo: {
      html: '<div class="scr"><div class="between"><span class="ib">' + I.chevL + '</span><span class="hstack"><span class="ib">' + I.search + '</span><span class="ib">' + I.share + '</span><span class="ib">' + I.moreV + '</span></span></div><div class="th c2 mt8" style="width:100%;height:80px"></div></div>',
      css: '$ .ib{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;color:#333;transition:background .15s,transform .12s}$ .ib .ic{width:18px;height:18px}$ .ib.pressed{background:var(--bg2)}',
      play: async S => {
        for (const n of [1, 2, 3]) { await S.tap('.hstack .ib:nth-child(' + n + ')', { hold: 230 }); await S.w(250); }
        await S.tap('.between > .ib', { hold: 230 });
        await S.w(300); S.hide();
      },
      live: S => {
        S.pressable('.ib');
      },
    },
  });

  T(N, {
    id: 'toggle-button', ko: '좋아요 버튼', en: 'Like Button / Toggle Button',
    ai: 'Like button',
    desc: '누를 때마다 켜짐·꺼짐이 바뀌는 아이콘 버튼',
    aka: ['토글 버튼', '하트 버튼', '찜 버튼', '북마크 버튼', '마이크로 인터랙션'],
    find: '하트 누르면 빨개짐 좋아요 찜하기 북마크 채워짐 하트 팡',
    more: '누를 때마다 켜짐과 꺼짐이 바뀌는 아이콘 버튼이에요. 켜지면 아이콘이 채워져요. 켜질 때 살짝 커졌다 돌아오는 작은 애니메이션을 micro-interaction이라고 해요.',
    ask: '상품 카드에 하트 like button을 넣어 줘. 누르면 빨갛게 채우고 살짝 튀는 애니메이션을 보여 줘. 옆의 숫자는 1 올려 줘.',
    rel: ['icon-button', 'double-tap', 'toggle'],
    parts: [
      ['.h', 'Icon toggle', '켜고 끄는 아이콘', 0, 0],
      ['.n', 'Count', '개수', 1, 1],
    ],
    demo: {
      html: '<div class="scr" style="width:200px"><div class="th c1" style="width:100%;height:90px"></div><div class="between mt8"><div><div class="t3">니트 베스트</div><div class="sm mut">32,000원</div></div><span class="lk"><span class="h">' + I.heart + '</span><b class="n">128</b></span></div></div>',
      css: '$ .lk{display:flex;flex-direction:column;align-items:center;font-size:9px;color:var(--mut)}$ .h{position:relative;display:grid;place-items:center;width:30px;height:30px}' +
        '$ .h .ic{width:22px;height:22px;color:#8b95a1;transition:color .2s,fill .2s}$ .lk.on .h .ic{color:var(--red);fill:var(--red);animation:pop .4s}' +
        '$ .lk.on .h::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid var(--red);animation:burst .45s forwards}' +
        '@keyframes pop{30%{transform:scale(.7)}60%{transform:scale(1.25)}}@keyframes burst{from{transform:scale(.3);opacity:1}to{transform:scale(1.5);opacity:0}}',
      play: async S => {
        await S.tap('.h', { nopress: true }); S.on('.lk'); S.txt('.n', '129');
        await S.w(1200);
        await S.tap('.h', { nopress: true }); S.off('.lk'); S.txt('.n', '128');
        await S.w(500); S.hide();
      },
      live: S => {
        S.onTap('.h', () => {
          const on = !S.q('.lk').classList.contains('on');
          S.q('.lk').classList.toggle('on', on);
          S.txt('.n', on ? '129' : '128');
        });
      },
    },
  });

  T(N, {
    id: 'split-button', ko: '스플릿 버튼', en: 'Split Button',
    ai: 'Split button',
    desc: '기본 동작 버튼과 다른 옵션을 여는 ▾ 버튼이 붙어 있는 형태',
    aka: ['분할 버튼', '드롭다운 버튼', '옵션 버튼'],
    find: '버튼 오른쪽에 작은 화살표 버튼 두개로 나뉜 버튼 저장 옵션',
    more: '두 부분으로 된 버튼이에요. 왼쪽은 기본 동작을 바로 실행해요. 오른쪽 ▾를 누르면 다른 동작 목록이 나와요. GitHub의 ‘Merge pull request ▾’ 버튼이 예예요.',
    ask: '‘저장’ 버튼을 split button으로 바꿔 줘. 오른쪽 ▾를 누르면 ‘다른 이름으로 저장’과 ‘PDF로 내보내기’ 메뉴를 보여 줘.',
    rel: ['dropdown-menu', 'button'],
    parts: [
      ['.m', 'Primary action', '기본 동작', 0, 0],
      ['.ar', 'Dropdown trigger', '펼치기 버튼', 1, 0],
      ['.dd', 'Menu', '메뉴', 1, 0],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr" style="height:160px"><div class="spb"><span class="m">' + I.check + '저장</span><span class="ar">' + I.chevD + '</span></div><div class="dd"><span>다른 이름으로 저장</span><span>PDF로 내보내기</span><span>사본 만들기</span></div></div>',
      css: '$ .spb{display:inline-flex;border-radius:10px;overflow:hidden;background:var(--b);color:#fff;font-weight:700}$ .spb span{display:flex;align-items:center;gap:5px;height:34px;padding:0 12px;transition:background .15s}' +
        '$ .spb .ar{padding:0 8px;border-left:1px solid rgba(255,255,255,.35)}$ .spb .ic{width:14px;height:14px}$ .spb span.pressed{background:#1b64da}' +
        '$ .dd{position:absolute;left:14px;top:52px;width:150px;background:#fff;border-radius:10px;padding:4px;box-shadow:0 8px 22px rgba(0,0,0,.14),0 0 0 1px rgba(0,0,0,.04);opacity:0;transform:translateY(-6px);transition:all .2s}$ .dd.on{opacity:1;transform:none}' +
        '$ .dd span{display:block;padding:6px 8px;border-radius:7px;font-weight:600}$ .dd span.hv{background:var(--bg2)}',
      play: async S => {
        await S.tap('.m', { hold: 200 });
        await S.w(500);
        await S.tap('.ar'); S.on('.dd');
        await S.to('.dd span:nth-child(2)', { x: .3 }); S.on('.dd span:nth-child(2)', 'hv');
        await S.w(500);
        await S.tap('.dd span:nth-child(2)'); S.off('.dd');
        await S.w(400); S.hide();
      },
      live: S => {
        S.pressable('.spb span');
        S.onTap('.ar', () => S.tg('.dd'));
        S.hoverable('.dd span', 'hv');
        S.onTap('.dd span', () => S.off('.dd'));
        S.root.addEventListener('click', () => S.off('.dd'));
      },
    },
  });

  T(N, {
    id: 'loading-button', ko: '로딩 버튼', en: 'Loading Button',
    ai: 'Loading button',
    desc: '누른 뒤 처리 중임을 버튼 안 스피너로 보여 줌',
    aka: ['버튼 로딩 상태', '진행 중 버튼', '스피너 버튼'],
    find: '버튼 누르면 빙글빙글 처리중 버튼 안에 로딩 결제 중 두번 클릭 방지',
    more: '누른 뒤 처리 중이면 버튼 글자 대신 spinner를 보여 줘요. 처리 중에는 다시 누를 수 없어요. 끝나면 체크 표시로 바꿔요.',
    ask: '‘결제하기’를 loading button으로 만들어 줘. 누르면 버튼 안에 spinner를 보여 주고 다시 누를 수 없게 해 줘. 완료되면 체크 표시로 바꿔 줘.',
    rel: ['spinner', 'button', 'success-check'],
    parts: [
      ['.pay', 'Button', '버튼', 1, 0],
      ['.pay .spin', 'Spinner', '처리 중 표시', 1, 0, S => { const b = S.q('.pay'), h = b.innerHTML; b.innerHTML = '<div class="spin"></div>처리 중'; return () => { b.innerHTML = h; }; }],
    ],
    demo: {
      html: '<div class="scr"><div class="between"><span class="t2">총 결제 금액</span><b>48,000원</b></div><button class="btn full mt12 pay">48,000원 결제하기</button></div>',
      css: '$ .pay{height:40px;transition:background .3s,width .3s}$ .pay.ok{background:var(--grn)}$ .pay .ic{width:16px;height:16px;stroke-width:3}',
      play: async S => {
        await S.tap('.pay');
        S.q('.pay').innerHTML = '<div class="spin"></div>처리 중';
        S.hide();
        await S.w(1500);
        S.on('.pay', 'ok'); S.q('.pay').innerHTML = I.check + '결제 완료';
        await S.w(1000);
      },
      live: S => {
        let busy = false;
        S.onTap('.pay', b => {
          if (busy) return;
          busy = true;
          b.innerHTML = '<div class="spin"></div>처리 중';
          setTimeout(() => { b.classList.add('ok'); b.innerHTML = I.check + '결제 완료'; }, 1500);
          setTimeout(() => { b.classList.remove('ok'); b.textContent = '48,000원 결제하기'; busy = false; }, 3500);
        });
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
    id: 'fab', ko: '플로팅 액션 버튼', en: 'Floating Action Button (FAB)',
    ai: 'Floating action button (FAB)',
    desc: '화면 위에 둥둥 떠 있는 동그란 핵심 버튼',
    aka: ['FAB', '플로팅 버튼', '떠 있는 버튼', '스피드 다이얼', '글쓰기 버튼'],
    find: '오른쪽 아래 동그란 플러스 버튼 떠있는 버튼 글쓰기 버튼 눌러서 펼쳐짐',
    more: '화면 오른쪽 아래에 떠 있는 동그란 버튼이에요. 그 화면의 가장 중요한 행동(글쓰기 등)에 써요. 누르면 작은 버튼 여러 개가 펼쳐지는 형태는 speed dial이라고 해요.',
    ask: '게시판 목록 오른쪽 아래에 글쓰기 floating action button을 넣어 줘. 누르면 + 아이콘을 X로 돌려 줘. 위로 ‘사진’, ‘글’ 작은 버튼을 펼쳐 줘(speed dial).',
    rel: ['back-to-top', 'sticky-cta', 'icon-button'],
    parts: [
      ['.fb', 'Floating action button', '떠 있는 버튼', 0, 0],
      ['.sd .s1 i', 'Speed dial action', '펼쳐진 작은 버튼', 1, 0],
      ['.sd .s1 em', 'Action label', '라벨', 0, 0],
    ],
    demo: {
      html: '<div class="phone"><div class="ct">' + H.rows([['오늘 점심 메뉴', '', 'c1'], ['산책 코스 추천', '', 'c2'], ['주말 계획', '', 'c3'], ['책 리뷰', '', 'c4']]) + '</div><div class="dim"></div><div class="sd"><span class="s s2"><em>글쓰기</em><i>' + I.edit + '</i></span><span class="s s1"><em>사진</em><i>' + I.image + '</i></span></div><span class="fb">' + I.plus + '</span></div>',
      css: '$ .ct{padding:14px 8px}$ .row{padding:5px 6px}$ .th{width:22px;height:22px}' +
        '$ .fb{position:absolute;right:10px;bottom:10px;width:38px;height:38px;border-radius:50%;background:var(--b);color:#fff;display:grid;place-items:center;box-shadow:0 4px 12px rgba(49,130,246,.45);z-index:7;transition:transform .25s}' +
        '$ .fb .ic{width:18px;height:18px;transition:transform .25s}$ .fb.on .ic{transform:rotate(135deg)}' +
        '$ .sd{position:absolute;right:14px;bottom:56px;display:flex;flex-direction:column;gap:8px;align-items:flex-end;z-index:7}' +
        '$ .s{display:flex;align-items:center;gap:6px;opacity:0;transform:translateY(10px) scale(.8);transition:all .22s}$ .sd.on .s{opacity:1;transform:none}$ .sd.on .s2{transition-delay:.06s}' +
        '$ .s em{font-style:normal;font-size:9px;font-weight:700;color:var(--ink);background:#fff;padding:3px 7px;border-radius:6px}$ .s i{width:30px;height:30px;border-radius:50%;background:#fff;display:grid;place-items:center;color:var(--b)}$ .s .ic{width:14px;height:14px}',
      play: async S => {
        await S.tap('.fb');
        S.on('.fb'); S.on('.sd'); S.on('.dim');
        await S.w(1300);
        await S.tap('.fb');
        S.off('.fb'); S.off('.sd'); S.off('.dim');
        await S.w(400); S.hide();
      },
      live: S => {
        S.onTap('.fb', () => { S.tg('.fb'); S.tg('.sd'); S.tg('.dim'); });
        S.onTap('.s', () => { S.off('.fb'); S.off('.sd'); S.off('.dim'); });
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
      ['.it:nth-child(1)', 'List item', '목록 항목', 1, 0],
      ['.it:nth-child(1) .ic', 'Leading icon', '앞 아이콘', 0, 0],
    ],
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
      live: S => {
        S.qa('.it').forEach(it => {
          it.style.cursor = 'pointer';
          it.addEventListener('pointerdown', e => {
            const r = it.getBoundingClientRect(), d = document.createElement('i');
            d.className = 'rp'; d.style.left = (e.clientX - r.left) + 'px'; d.style.top = (e.clientY - r.top) + 'px';
            it.appendChild(d); setTimeout(() => d.remove(), 700);
          });
        });
      },
    },
  });

  T(N, {
    id: 'copy-button', ko: '복사 버튼', en: 'Copy Button',
    ai: 'Copy button',
    desc: '누르면 내용을 복사하고 잠깐 ‘복사됨’으로 바뀌는 버튼',
    aka: ['클립보드 복사', '복사하기', 'Copy to Clipboard'],
    find: '복사 아이콘 눌렀더니 체크로 바뀜 계좌번호 복사 코드 복사 링크 복사',
    more: '누르면 옆의 값을 클립보드에 복사해요. 계좌번호, 쿠폰 코드, 링크 옆에 둬요. 복사하면 아이콘이 잠깐 체크로 바뀌어요.',
    ask: '쿠폰 코드 옆에 copy button을 넣어 줘. 누르면 아이콘을 2초 동안 체크 표시와 ‘복사됨’으로 바꿔 줘.',
    rel: ['toast', 'icon-button'],
    parts: [
      ['.cp', 'Copy button', '복사 버튼', 1, 0],
      ['.cd b', 'Value to copy', '복사할 값', 0, 0],
      ['.cd', 'Code box', '코드 상자', 0, 1],
    ],
    demo: {
      html: '<div class="scr"><div class="t2">쿠폰 코드</div><div class="cd"><b>WINTER-2026</b><span class="cp">' + I.copy + '<em>복사</em></span></div></div>',
      css: '$ .cd{display:flex;align-items:center;justify-content:space-between;margin-top:6px;padding:10px 10px 10px 12px;border-radius:10px;background:var(--bg2);border:1.5px dashed #c4cad1}$ .cd b{font-size:14px;letter-spacing:.04em}' +
        '$ .cp{display:flex;align-items:center;gap:4px;padding:5px 8px;border-radius:8px;background:#fff;font-weight:700;font-size:11px;color:#4e5968;transition:all .2s}$ .cp .ic{width:13px;height:13px}$ .cp em{font-style:normal}$ .cp.on{color:var(--grn)}',
      play: async S => {
        await S.tap('.cp');
        S.on('.cp'); S.q('.cp').innerHTML = I.check + '<em>복사됨</em>';
        await S.w(1500);
        S.off('.cp'); S.q('.cp').innerHTML = I.copy + '<em>복사</em>';
        await S.w(300); S.hide();
      },
      live: S => {
        let t;
        S.onTap('.cp', b => {
          b.classList.add('on'); b.innerHTML = I.check + '<em>복사됨</em>';
          clearTimeout(t); t = setTimeout(() => { b.classList.remove('on'); b.innerHTML = I.copy + '<em>복사</em>'; }, 2000);
        });
      },
    },
  });

  T(N, {
    id: 'slide-to-confirm', ko: '밀어서 실행', en: 'Swipe to Confirm / Slide to Unlock',
    ai: 'Slide to confirm',
    desc: '손잡이를 끝까지 밀어야 실행되는 확인 장치',
    aka: ['밀어서 잠금 해제', '슬라이드 투 액션', '스와이프 버튼', 'Slide Button'],
    find: '밀어서 잠금해제 끝까지 밀기 옆으로 밀어서 확인 송금 밀기',
    more: '손잡이를 끝까지 밀어야 실행돼요. 송금처럼 실수하면 곤란한 행동에 써요. 중간에 놓으면 손잡이가 처음 자리로 돌아가요.',
    ask: '송금 확인 버튼을 slide to confirm으로 바꿔 줘. 끝까지 밀었을 때만 송금해 줘. 중간에 놓으면 손잡이를 처음 자리로 돌려 줘.',
    rel: ['swipe-action', 'slider', 'alert-dialog'],
    parts: [
      ['.kn', 'Handle', '손잡이', 1, 0],
      ['.sl', 'Track', '트랙', 1, 1],
      ['.lb3', 'Label', '안내 문구', .5, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="t2">김하늘님에게</div><div class="big">50,000원</div><div class="sl mt12"><i class="fl"></i><span class="lb3">밀어서 보내기 ›››</span><span class="kn">' + I.arrowR + '</span></div></div>',
      css: '$ .sl{position:relative;height:44px;border-radius:22px;background:var(--b2);overflow:hidden}$ .fl{position:absolute;left:0;top:0;bottom:0;border-radius:22px;background:var(--b);width:44px}' +
        '$ .lb3{position:absolute;inset:0;display:grid;place-items:center;font-weight:700;color:var(--b);font-size:12px}' +
        '$ .kn{position:absolute;left:3px;top:3px;width:38px;height:38px;border-radius:50%;background:#fff;display:grid;place-items:center;color:var(--b);box-shadow:0 2px 6px rgba(0,0,0,.15)}$ .kn .ic{width:16px;height:16px}',
      play: async S => {
        const kn = S.q('.kn'), fl = S.q('.fl');
        const W = S.q('.sl').offsetWidth - 44;
        const set = x => { kn.style.transform = 'translateX(' + x + 'px)'; fl.style.width = (44 + x) + 'px'; S.css('.lb3', { opacity: 1 - x / W }); };
        await S.to('.kn');
        await S.drag(W * .5, 0, 600, t => set(W * .5 * t));
        await S.anim(300, t => set(W * .5 * (1 - t)), 'out');
        await S.w(400);
        await S.to('.kn');
        await S.drag(W, 0, 800, t => set(W * t));
        kn.innerHTML = I.check; S.txt('.lb3', ''); S.css('.lb3', { opacity: 1 });
        S.q('.lb3').innerHTML = '<span style="color:#fff">보냈어요</span>';
        await S.w(1000); S.hide();
      },
      live: S => {
        const kn = S.q('.kn'), fl = S.q('.fl'), sl = S.q('.sl'), W = sl.offsetWidth - 44;
        let x0 = 0, done = false;
        const set = x => { kn.style.transform = 'translateX(' + x + 'px)'; fl.style.width = (44 + x) + 'px'; S.css('.lb3', { opacity: 1 - x / W }); };
        kn.style.touchAction = 'none'; kn.style.cursor = 'grab';
        S.grab(kn, (x, y, ph) => {
          if (done) return;
          if (ph === 'down') { x0 = x; return; }
          const v = Math.max(0, Math.min(W, x - x0));
          set(v);
          if (ph === 'up') {
            if (v >= W - 2) {
              done = true; kn.innerHTML = I.check; S.css('.lb3', { opacity: 1 });
              S.q('.lb3').innerHTML = '<span style="color:#fff">보냈어요</span>';
              setTimeout(() => { done = false; kn.innerHTML = I.arrowR; S.q('.lb3').textContent = '밀어서 보내기 ›››'; set(0); }, 2000);
            } else {
              kn.style.transition = fl.style.transition = 'all .25s'; set(0);
              setTimeout(() => { kn.style.transition = fl.style.transition = ''; }, 260);
            }
          }
        });
      },
    },
  });

  T(N, {
    id: 'link', ko: '텍스트 링크', en: 'Text Link / Hyperlink',
    ai: 'Text link',
    desc: '누르면 다른 페이지로 이동하는 밑줄 글자',
    aka: ['하이퍼링크', '링크', '앵커', '인라인 링크'],
    find: '밑줄 글자 파란 글씨 누르면 이동 하이퍼링크 약관 보기',
    more: '문장 안에서 다른 페이지로 이동하는 글자예요. 보통 파란색이나 밑줄로 구분해요. 마우스를 올리면 밑줄이 생기거나 진해져요.',
    ask: '약관 안내 문장의 ‘이용약관’과 ‘개인정보 처리방침’을 text link로 만들어 줘. 마우스를 올리면 밑줄을 보여 줘.',
    rel: ['text-button', 'breadcrumb'],
    parts: [
      ['.a1', 'Text link', '글자 링크', 1, 0],
      ['.tx', 'Body text', '본문', 0, 0],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr"><p class="tx">가입하면 <a class="a1">이용약관</a>과 <a class="a2">개인정보 처리방침</a>에 동의하는 것으로 간주돼요. 자세한 내용은 <a class="a3">고객센터</a>에서 확인하세요.</p></div>',
      css: '$ .tx{margin:0;line-height:1.7;color:#4e5968}$ a{color:var(--b);font-weight:600;text-decoration:underline;text-decoration-color:transparent;text-underline-offset:2px;transition:text-decoration-color .15s,color .2s}$ a.on{text-decoration-color:currentColor}$ a.vis{color:#7b4fd6}',
      play: async S => {
        for (const c of ['.a1', '.a2']) { await S.to(c, { y: .7 }); S.on(c); await S.w(500); S.off(c); }
        await S.to('.a3', { y: .7 }); S.on('.a3'); await S.w(300);
        await S.tap('.a3', { nopress: true }); S.on('.a3', 'vis');
        await S.w(600); S.hide();
      },
      live: S => {
        S.hoverable('a');
        S.onTap('a', a => a.classList.add('vis'));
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
    id: 'chat-launcher', ko: '채팅 상담 버튼', en: 'Chat Launcher / Chat Widget',
    ai: 'Chat launcher (support chat widget)',
    desc: '오른쪽 아래 말풍선 버튼을 누르면 상담 채팅 창이 열림',
    aka: ['채팅 위젯', '상담 버튼', '1:1 문의 버튼', 'Live Chat Widget', 'Messenger Launcher'],
    find: '오른쪽 아래 말풍선 동그란 버튼 상담 채팅 창 열림 고객센터 채널톡',
    more: '웹사이트 오른쪽 아래에 떠 있는 동그란 말풍선 버튼이에요. 누르면 작은 상담 창이 위로 열려요. 새 답장이 오면 badge를 달아요. 그 화면의 주요 행동을 담는 floating action button과 쓰임이 달라요.',
    ask: '사이트 오른쪽 아래에 chat launcher를 넣어 줘. 누르면 아이콘을 X로 바꾸고 위로 상담 창을 열어 줘. 창 맨 위에는 ‘보통 5분 안에 답해요’를 보여 줘.',
    rel: ['fab', 'chat-bubble', 'badge', 'back-to-top'],
    parts: [
      ['.lc', 'Launcher button', '여는 버튼', 0, 0],
      ['.lc .bdg', 'Unread badge', '새 메시지 표시', 1, 0],
      ['.cw', 'Chat window', '채팅 창', 0, 0],
      ['.cw .in2', 'Message input', '입력칸', 0, .5],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="height:190px;padding:12px">' + H.lines([70, 90, 60, 85, 75, 50, 80]) +
        '<div class="cw"><div class="ch"><b>고객센터</b><span>보통 5분 안에 답해요</span></div><div class="bb">안녕하세요! 무엇을 도와드릴까요?</div><div class="in2">메시지 입력…</div></div>' +
        '<div class="lc"><span class="i1">' + I.msg + '</span><span class="i2">' + I.x + '</span><span class="bdg">1</span></div></div>',
      css: '$ .lc{position:absolute;right:10px;bottom:10px;width:36px;height:36px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;box-shadow:0 4px 12px rgba(0,0,0,.2)}$ .lc>span{grid-area:1/1;transition:transform .25s,opacity .2s}$ .lc .ic{width:16px;height:16px}' +
        '$ .i2{opacity:0;transform:rotate(-90deg)}$ .lc.on .i1{opacity:0;transform:rotate(90deg)}$ .lc.on .i2{opacity:1;transform:none}$ .lc .bdg{position:absolute;top:-3px;right:-3px;transition:opacity .2s}$ .lc.on .bdg,$ .lc.rd .bdg{opacity:0}' +
        '$ .cw{position:absolute;right:10px;bottom:54px;width:170px;border-radius:12px;background:#fff;box-shadow:0 8px 28px rgba(20,30,60,.2);overflow:hidden;opacity:0;transform:translateY(8px) scale(.97);transform-origin:bottom right;transition:all .2s;pointer-events:none}$ .cw.on{opacity:1;transform:none;pointer-events:auto}' +
        '$ .ch{background:var(--ink);color:#fff;padding:8px 10px;display:flex;flex-direction:column}$ .ch b{font-size:11px}$ .ch span{font-size:9px;opacity:.7}$ .bb{margin:8px;padding:6px 8px;border-radius:9px 9px 9px 3px;background:var(--bg2);font-size:10px}$ .in2{margin:0 8px 8px;padding:6px 8px;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ln);font-size:10px;color:#b0b8c1}',
      play: async S => {
        await S.w(400);
        await S.tap('.lc'); S.on('.lc'); S.on('.cw');
        await S.w(1400);
        await S.tap('.lc'); S.off('.lc'); S.off('.cw'); S.on('.lc', 'rd');
        await S.w(700); S.off('.lc', 'rd'); S.hide();
      },
      live: S => {
        const lc = S.q('.lc'); lc.style.cursor = 'pointer';
        lc.addEventListener('click', () => { lc.classList.toggle('on'); S.q('.cw').classList.toggle('on'); lc.classList.add('rd'); });
      },
    },
  });

  T(N, {
    id: 'resize-handle', ko: '크기 조절 손잡이', en: 'Resize Handle / Size Grip',
    ai: 'Resize handle',
    desc: '상자 모서리의 빗금을 끌어 크기를 바꾸는 손잡이',
    aka: ['리사이즈 핸들', '사이즈 그립', '크기 조절 모서리', 'Size Grip', 'Resizer'],
    find: '오른쪽 아래 모서리 빗금 끌어서 크기 늘리기 입력창 크기 조절 대각선 줄',
    more: '상자의 오른쪽 아래 모서리에 있는 작은 빗금이에요. 끌면 상자의 너비나 높이가 바뀌어요. 여러 줄 입력칸(textarea)과 패널에 흔해요. 두 칸 사이의 경계선을 끄는 것은 split view의 divider라고 해요.',
    ask: '의견 입력칸 오른쪽 아래에 resize handle을 넣어 줘. 세로로만 늘릴 수 있게 하고, 최소 높이는 80px로 해 줘.',
    rel: ['textarea', 'split-view', 'drag-drop'],
    parts: [
      ['.rz', 'Resizable box', '크기가 바뀌는 상자', 1, 0],
      ['.gr2', 'Grip', '손잡이', 1, 1],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="height:180px"><div class="t2">의견</div><div class="rz mt4"><span>내보내기 버튼을 찾기 어려워요. 위쪽으로 옮기면 좋겠어요.</span><i class="gr2"></i></div><div class="btn sm2 mt8">보내기</div></div>',
      css: '$ .rz{position:relative;height:64px;padding:8px 10px;border-radius:9px;box-shadow:inset 0 0 0 1.5px var(--ln);font-size:11px;line-height:1.5;overflow:hidden;transition:box-shadow .2s}$ .rz.on{box-shadow:inset 0 0 0 1.5px var(--b)}' +
        '$ .gr2{position:absolute;right:3px;bottom:3px;width:12px;height:12px;cursor:ns-resize;touch-action:none;background:linear-gradient(135deg,transparent 45%,#8b95a1 45%,#8b95a1 52%,transparent 52%,transparent 66%,#8b95a1 66%,#8b95a1 73%,transparent 73%)}',
      play: async S => {
        const rz = S.q('.rz');
        await S.to('.gr2'); S.on('.rz');
        await S.drag(0, 36, 800, t => rz.style.height = (64 + 36 * t) + 'px');
        await S.w(500);
        await S.drag(0, -36, 700, t => rz.style.height = (100 - 36 * t) + 'px');
        S.off('.rz'); await S.w(300); S.hide();
      },
      live: S => {
        const rz = S.q('.rz');
        let y0, h0;
        S.grab('.gr2', (x, y, ph) => {
          if (ph === 'down') { y0 = y; h0 = rz.offsetHeight; rz.classList.add('on'); return; }
          rz.style.height = Math.max(40, Math.min(120, h0 + y - y0)) + 'px';
          if (ph === 'up') rz.classList.remove('on');
        });
      },
    },
  });
})();
