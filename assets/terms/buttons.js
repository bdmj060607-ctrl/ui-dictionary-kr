/* 버튼 */
(function () {
  const N = 'buttons';

  T(N, {
    id: 'button', ko: '버튼 종류', en: 'Button Variants',
    ai: 'Button variants',
    desc: '중요도에 따라 모양을 나눈 버튼: 주요·보조·아웃라인·텍스트',
    aka: ['프라이머리 버튼', '세컨더리 버튼', '메인 버튼', '서브 버튼', 'CTA 버튼', 'Primary button', 'Secondary button', '버튼 위계'],
    find: '파란 버튼 회색 버튼 확인 취소 버튼 두개 중요한 버튼',
    more: '중요도에 따라 버튼 모양을 나눠요. 가장 중요한 행동에는 진한 색의 primary button을 써요. 덜 중요한 행동에는 연한 secondary button을 써요. outline button은 배경 없이 테두리만 있어요. 사진 위에 놓는 투명한 테두리 버튼은 ghost button이라고 해요. text button은 글자만 있어요. ‘전체 보기’, ‘건너뛰기’처럼 가장 가벼운 행동에 써요. 사용자를 행동으로 이끄는 버튼은 CTA(call to action)라고도 해요. 누를 수 없는 상태(disabled, loading)는 따로 설명해요.',
    ask: '팝업 하단에 버튼 두 개를 나란히 둬. ‘취소’는 회색 secondary button, ‘삭제’는 빨간 primary button으로 해 줘. ‘자세히 보기’는 회색 outline button으로 바꿔 줘.',
    rel: ['icon-button', 'link', 'press-state', 'disabled-loading'],
    parts: [
      ['.b1', 'Primary button', '주요 버튼', .5, 0],
      ['.b2', 'Secondary button', '보조 버튼', .5, 0],
      ['.ob', 'Outline button', '아웃라인 버튼', .5, 0],
      ['.tb', 'Text button', '텍스트 버튼', .5, 0],
    ],
    anat: {
      cols: [['주요 버튼', 'Primary button', ['.sp:nth-child(1)']], ['보조 버튼', 'Secondary button', ['.sp:nth-child(2)']], ['아웃라인 버튼', 'Outline button', ['.sp:nth-child(3)']], ['텍스트 버튼', 'Text button', ['.sp:nth-child(4)']]],
      html: '<div class="sp"><span class="btn b1">시작하기</span></div><div class="sp"><span class="btn gr b2">나중에</span></div>' +
        '<div class="sp"><span class="btn out ob">요금제 비교하기</span></div><div class="sp"><span class="btn txt tb">건너뛰기</span></div>',
      css: '$ .btn{height:38px;padding:0 18px;font-size:13px;border-radius:8px}$ .btn.gr{background:#e5e8eb}$ .btn.out{box-shadow:none;border:1px solid #d1d6db}',
    },
    merged: [
      { id: 'outline-button', ko: '아웃라인 버튼', part: 'Outline button', en: 'Ghost button',
        aka: ['고스트 버튼', '라인 버튼', '외곽선 버튼', '테두리 버튼', 'Stroke Button'],
        find: '테두리만 있는 버튼 속이 빈 버튼 선 버튼 투명 버튼' },
      { id: 'text-button', ko: '텍스트 버튼', part: 'Text button',
        aka: ['링크 버튼', '플랫 버튼', '글자 버튼', 'Tertiary Button'],
        find: '글자만 있는 버튼 파란 글씨 버튼 전체보기 건너뛰기' },
    ],
    demo: {
      html: '<div class="scr"><div class="t1">구독을 시작할까요?</div><div class="t2">첫 달은 무료예요</div><div class="hstack mt12"><button class="btn gr grow b2">나중에</button><button class="btn grow b1">시작하기</button></div>' +
        '<button class="btn out full mt8 ob">요금제 비교하기</button><div class="ctr mt8"><span class="tb">건너뛰기</span></div></div>',
      css: '$ .btn{height:36px}$ .ob.on{background:var(--ink);color:#fff;box-shadow:inset 0 0 0 1.5px var(--ink)}$ .ctr{text-align:center}' +
        '$ .tb{display:inline-block;color:var(--b);font-weight:700;font-size:11px;padding:4px 8px;border-radius:6px;transition:background .15s,transform .12s}$ .tb.pressed{background:var(--b2)}',
      play: async S => {
        await S.w(400);
        await S.tap('.b1', { hold: 220 });
        await S.w(300);
        await S.tap('.b2', { hold: 220 }); await S.w(300);
        await S.tap('.ob', { hold: 220 }); await S.w(300);
        await S.tap('.tb', { hold: 220 });
        await S.w(400); S.hide();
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
      ['.i1', 'Icon button', '아이콘 버튼', .5, 0],
      ['.bk', 'Back button', '뒤로 버튼', .5, 0],
      ['.tt', 'Touch target', '누르는 영역 (44px 안팎)', .5, 1],
    ],
    anat: {
      html: '<div class="sp g"><span class="ib bk">' + I.chevL + '</span><span class="ib i1">' + I.search + '</span><span class="ib">' + I.share + '</span><span class="ib tt">' + I.moreV + '</span></div>',
      css: '$ .g{display:flex;gap:4px;width:280px}$ .bk{margin-right:auto}$ .ib{width:44px;height:44px;display:grid;place-items:center;border-radius:8px;color:var(--ink)}$ .ib .ic{width:22px;height:22px}$ .tt{outline:1.5px dashed #9aa4b0;outline-offset:-1px}',
    },
    demo: {
      html: '<div class="scr"><div class="between"><span class="ib">' + I.chevL + '</span><span class="hstack"><span class="ib">' + I.search + '</span><span class="ib">' + I.share + '</span><span class="ib">' + I.moreV + '</span></span></div><div class="th c2 mt8" style="width:100%;height:80px"></div></div>',
      css: '$ .ib{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;color:#333;transition:background .15s,transform .12s}$ .ib .ic{width:18px;height:18px}$ .ib.pressed{background:var(--bg2)}',
      play: async S => {
        for (const n of [1, 2, 3]) { await S.tap('.hstack .ib:nth-child(' + n + ')', { hold: 230 }); await S.w(250); }
        await S.tap('.between > .ib', { hold: 230 });
        await S.w(300); S.hide();
      },
    },
  });

  T(N, {
    id: 'toggle-button', ko: '좋아요 버튼', en: 'Like Button / Toggle Button',
    ai: 'Like button',
    desc: '누를 때마다 켜짐·꺼짐이 바뀌는 아이콘 버튼',
    aka: ['토글 버튼', '하트 버튼', '찜 버튼', '북마크 버튼', '마이크로 인터랙션'],
    find: '하트 누르면 빨개짐 좋아요 찜하기 북마크 채워짐 하트 팡',
    more: '누를 때마다 켜짐과 꺼짐이 바뀌는 아이콘 버튼이에요. 켜지면 아이콘이 채워져요. 켜질 때 살짝 커졌다 돌아오는 작은 애니메이션을 micro-interaction이라고 해요. 사진을 빠르게 두 번 누르는 double tap으로도 좋아요를 켤 수 있어요. 이때 사진 가운데에 큰 하트가 나타났다 사라져요. 사진과 지도에서는 double tap을 확대에도 써요.',
    ask: '상품 카드에 하트 like button을 넣어 줘. 누르면 빨갛게 채우고 살짝 튀는 애니메이션을 보여 줘. 옆의 숫자는 1 올려 줘. 사진을 double tap해도 좋아요를 켜고, 가운데에 큰 하트를 보여 줘.',
    rel: ['icon-button', 'checkbox', 'pinch-zoom'],
    parts: [
      ['.on .h', 'Icon toggle', '켜고 끄는 아이콘', .5, 0],
      ['.on .n', 'Count', '개수', 1, .5],
      ['.tap', 'Double tap', '더블 탭', 0, .5],
      ['.bh', 'Heart burst', '가운데 큰 하트', 1, .3],
    ],
    anat: {
      html: '<div class="sp"><span class="lk on"><span class="h">' + I.heart + '</span><b class="n">128</b></span></div>' +
        '<div class="sp ph5"><span class="bh">' + I.heart + '</span><i class="tap"><b></b><b></b></i></div>',
      css: '$ .lk{display:flex;align-items:center;gap:5px;font-size:14px}$ .h .ic{width:26px;height:26px;color:var(--ink)}$ .on .h .ic{color:var(--red);fill:var(--red)}' +
        '$ .ph5{width:150px;height:150px;border-radius:10px;background:#f3d9cb}$ .bh{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)}$ .bh .ic{width:56px;height:56px;color:#fff;fill:#fff}' +
        '$ .h .ic{transition:transform .2s}$ .lk.pop .h .ic{transform:scale(1.25)}$ .bh{transition:opacity .25s,transform .35s cubic-bezier(.3,1.6,.5,1)}$ .bh.hz{opacity:0;transform:translate(-50%,-50%) scale(.4)}$ .tap{transition:opacity .15s}$ .tap.hz{opacity:0}' +
        '$ .tap{position:absolute;left:96px;top:100px;width:30px;height:30px}$ .tap b{position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(25,31,40,.55)}$ .tap b+b{inset:7px;background:rgba(25,31,40,.35);border:0}',
      // 하트를 누르면 빨갛게 켜지고 개수가 하나 는다. 사진을 두 번 누르면 가운데에 큰 하트가 떴다 사라진다
      init: S => { S.on('.bh', 'hz'); S.on('.tap', 'hz'); },
      play: async S => {
        const lk = S.qa('.lk')[0];
        await S.tap(lk.querySelector('.h')); lk.classList.remove('on'); lk.querySelector('.n').textContent = '127'; await S.w(700);
        await S.tap(lk.querySelector('.h')); lk.classList.add('on', 'pop'); lk.querySelector('.n').textContent = '128';
        await S.w(200); lk.classList.remove('pop'); await S.w(600);
        await S.to('.ph5', { x: .6, y: .7 }); S.hide(); S.off('.tap', 'hz'); await S.w(120); S.on('.tap', 'hz'); await S.w(100); S.off('.tap', 'hz'); await S.w(120); S.on('.tap', 'hz');
        S.off('.bh', 'hz'); await S.w(800); S.on('.bh', 'hz'); await S.w(500);
      },
    },
    merged: [
      { id: 'double-tap', ko: '더블 탭', part: 'Double tap', en: 'Double Tap',
        aka: ['두 번 탭', '더블 클릭', '톡톡', '더블탭 좋아요'],
        find: '두번 톡톡 누르면 하트 사진 두번 누르기 좋아요 확대' },
    ],
    demo: {
      html: '<div class="scr" style="width:200px"><div class="ph5 th c1"><span class="bh">' + I.heart + '</span></div><div class="between mt8"><div><div class="t3">니트 베스트</div><div class="sm mut">32,000원</div></div><span class="lk"><span class="h">' + I.heart + '</span><b class="n">128</b></span></div></div>',
      css: '$ .ph5{width:100%;height:90px;display:grid;place-items:center}$ .bh{opacity:0;transform:scale(0)}$ .bh .ic{width:46px;height:46px;fill:#fff;color:#fff;stroke:none}$ .bh.on{animation:bh .9s forwards}' +
        '@keyframes bh{0%{opacity:0;transform:scale(0)}20%{opacity:1;transform:scale(1.2)}35%{transform:scale(.95)}50%{transform:scale(1)}80%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.1) translateY(-20px)}}' +
        '$ .lk{display:flex;flex-direction:column;align-items:center;font-size:9px;color:var(--mut)}$ .h{position:relative;display:grid;place-items:center;width:30px;height:30px}' +
        '$ .h .ic{width:22px;height:22px;color:#8b95a1;transition:color .2s,fill .2s}$ .lk.on .h .ic{color:var(--red);fill:var(--red);animation:pop .4s}' +
        '$ .lk.on .h::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid var(--red);animation:burst .45s forwards}' +
        '@keyframes pop{30%{transform:scale(.7)}60%{transform:scale(1.25)}}@keyframes burst{from{transform:scale(.3);opacity:1}to{transform:scale(1.5);opacity:0}}',
      play: async S => {
        await S.tap('.h', { nopress: true }); S.on('.lk'); S.txt('.n', '129');
        await S.w(1200);
        await S.tap('.h', { nopress: true }); S.off('.lk'); S.txt('.n', '128');
        await S.w(500);
        await S.to('.ph5');
        await S.tap(null); await S.w(10); await S.tap(null);
        S.on('.bh'); S.on('.lk'); S.txt('.n', '129');
        await S.w(1300); S.off('.bh'); S.off('.lk'); S.txt('.n', '128'); S.hide();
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
      ['.m', 'Primary action', '기본 동작', 0, .5],
      ['.ar', 'Dropdown trigger', '펼치기 버튼', .5, 0],
      ['.dd', 'Menu', '메뉴', 1, .5],
    ],
    anat: {
      html: '<div class="sp"><div class="spb"><span class="m">' + I.check + '저장</span><span class="ar">' + I.chevD + '</span></div><div class="dd sf mn"><span>다른 이름으로 저장</span><span>PDF로 내보내기</span><span>사본 만들기</span></div></div>',
      css: '$ .spb{display:inline-flex;height:38px;border-radius:8px;background:var(--b);color:#fff;font-weight:700}$ .spb span{display:flex;align-items:center;gap:6px;padding:0 14px}$ .spb .ic{width:15px;height:15px}$ .ar{border-left:1px solid rgba(255,255,255,.35);padding:0 10px!important}' +
        '$ .dd{margin-top:4px;width:170px;transition:opacity .18s,visibility .18s}$ .dd.hz{visibility:hidden;opacity:0}$ .spb span,$ .dd span{cursor:pointer}$ .dd span:hover{background:var(--bg2)}$ .spb .m.ok{opacity:.85}',
      // ▾를 누르면 다른 옵션 메뉴가 열리고, 고르면 닫힌다
      init: S => S.on('.dd', 'hz'),
      play: async S => {
        await S.tap('.m'); await S.w(500);
        await S.tap('.ar'); S.off('.dd', 'hz'); await S.w(500);
        await S.to('.dd span:nth-child(2)', { x: .4 }); S.on('.dd span:nth-child(2)', 'hv'); await S.w(500);
        await S.tap('.dd span:nth-child(2)'); S.on('.dd', 'hz'); S.off('.dd span', 'hv'); await S.w(300); S.hide();
      },
      live: root => {
        const dd = root.querySelector('.dd'), m = root.querySelector('.m');
        root.addEventListener('click', e => {
          if (e.target.closest('.ar')) dd.classList.toggle('hz');
          else if (e.target.closest('.dd span')) dd.classList.add('hz');
          else if (e.target.closest('.m')) { m.lastChild.textContent = '저장됨'; setTimeout(() => { m.lastChild.textContent = '저장'; }, 1200); }
        });
      },
    },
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
    },
  });

  T(N, {
    id: 'fab', ko: '플로팅 버튼', en: 'Floating Action Button / Chat Launcher / Back to Top',
    ai: 'Floating action button (FAB)',
    desc: '화면 구석에 떠 있는 동그란 버튼: 핵심 행동, 상담 채팅, 맨 위로',
    aka: ['FAB', '플로팅 액션 버튼', '떠 있는 버튼', '스피드 다이얼', '글쓰기 버튼'],
    find: '오른쪽 아래 동그란 플러스 버튼 떠있는 버튼 글쓰기 버튼 눌러서 펼쳐짐',
    more: '화면 오른쪽 아래에 떠 있는 동그란 버튼이에요. 쓰임에 따라 세 가지가 흔해요.\n\nFloating action button(FAB)은 그 화면의 가장 중요한 행동(글쓰기 등)에 써요. 누르면 작은 버튼 여러 개가 펼쳐지는 형태는 speed dial이라고 해요.\n\nChat launcher는 웹사이트의 상담 버튼이에요. 누르면 작은 상담 창이 위로 열려요. 새 답장이 오면 badge를 달아요.\n\nBack-to-top button은 스크롤을 많이 내리면 나타나요. 누르면 페이지 맨 위로 부드럽게 이동해요. 맨 위에 도착하면 다시 사라져요.',
    ask: '게시판 목록 오른쪽 아래에 글쓰기 floating action button을 넣어 줘. 누르면 + 아이콘을 X로 돌리고 위로 ‘사진’, ‘글’ 작은 버튼을 펼쳐 줘(speed dial). 사이트에는 chat launcher를 넣고, 한 화면 이상 내리면 그 위에 back-to-top button을 보여 줘.',
    rel: ['sticky-cta', 'icon-button', 'chat-bubble', 'badge', 'scroll-progress'],
    parts: [
      ['.fb', 'Floating action button', '떠 있는 버튼', 1, .5],
      ['.s1 i', 'Speed dial action', '펼쳐진 작은 버튼', 1, .5],
      ['.s1 em', 'Action label', '라벨', 0, .5],
      ['.tp', 'Back-to-top button', '맨 위로 버튼', 1, .5],
      ['.cw', 'Chat window', '채팅 창', 0, .4],
      ['.lc', 'Chat launcher', '채팅 상담 버튼', 1, .5],
      ['.lc .bdg', 'Unread badge', '새 메시지 표시', .5, 0],
    ],
    anat: {
      cols: [['플로팅 버튼', 'Floating action button', ['.sd']], ['맨 위로 버튼', 'Back to top button', ['.sp:nth-child(2)']], ['채팅 상담 버튼', 'Chat launcher', ['.ch']]],
      side: { 6: 'r' },
      html: '<div class="sp sd"><span class="s s2"><em>글쓰기</em><i>' + I.edit + '</i></span><span class="s s1"><em>사진</em><i>' + I.image + '</i></span><span class="fb">' + I.x + '</span></div>' +
        '<div class="sp"><span class="tp">' + I.arrowUp + '</span></div>' +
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
      { id: 'back-to-top', ko: '맨 위로 버튼', part: 'Back-to-top button', en: 'Back to Top Button',
        aka: ['TOP 버튼', '탑 버튼', '스크롤 탑 버튼', '위로 가기'],
        find: '위로 화살표 버튼 맨위로 스크롤 올리기 오른쪽 아래 동그란 버튼 top' },
    ],
    demo: {
      html: '<div class="scr wide fw"><div class="phone"><div class="ct">' + H.rows([['오늘 점심 메뉴', '', 'c1'], ['산책 코스 추천', '', 'c2'], ['주말 계획', '', 'c3'], ['책 리뷰', '', 'c4']]) + '</div><div class="dim"></div><div class="sd"><span class="s s2"><em>글쓰기</em><i>' + I.edit + '</i></span><span class="s s1"><em>사진</em><i>' + I.image + '</i></span></div><span class="fb">' + I.plus + '</span></div>' +
        '<div class="site"><div class="ct2"><b>고객센터</b>' + H.lines([70, 90, 60, 85, 75, 50, 80, 65, 90, 70, 55, 85, 60, 75, 90, 50]) + '</div>' +
        '<span class="tp">' + I.arrowUp + '</span>' +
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
      init: S => {
        S.y = 0;
        S.sy = v => { S.y = Math.max(-200, Math.min(0, v)); S.q('.ct2').style.transform = 'translateY(' + S.y + 'px)'; S.q('.tp').classList.toggle('on', S.y < -60 && !S.q('.cw').classList.contains('on')); };
      },
      play: async S => {
        await S.tap('.fb');
        S.on('.fb'); S.on('.sd'); S.on('.dim');
        await S.w(1200);
        await S.tap('.fb');
        S.off('.fb'); S.off('.sd'); S.off('.dim');
        await S.w(300);
        await S.to('.site', { y: .5 });
        await S.drag(0, -50, 900, t => S.sy(-180 * t), 'out');
        await S.w(500);
        await S.tap('.tp');
        await S.anim(600, t => S.sy(-180 + 180 * t));
        await S.w(300);
        await S.tap('.lc'); S.on('.lc'); S.on('.cw');
        await S.w(1300);
        await S.tap('.lc'); S.off('.lc'); S.off('.cw'); S.on('.lc', 'rd');
        await S.w(600); S.off('.lc', 'rd'); S.hide();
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
      ['.cp', 'Copy button', '복사 버튼', 1, .5],
      ['.cd b', 'Value to copy', '복사할 값', .5, 1],
      ['.cd', 'Code box', '코드 상자', 0, .5],
    ],
    anat: {
      html: '<div class="sp"><span class="cap">쿠폰 코드</span><div class="cd"><b>WINTER-2026</b><span class="cp">' + I.copy + '복사</span></div></div>',
      css: '$ .cd{display:flex;align-items:center;gap:14px;margin-top:6px;padding:8px 8px 8px 14px;border:1px solid #d1d6db;border-radius:8px;background:#fff}$ .cd b{font-family:ui-monospace,Menlo,monospace;font-size:14px;letter-spacing:.04em}' +
        '$ .cp{display:flex;align-items:center;gap:4px;height:30px;padding:0 10px;border:1px solid #d1d6db;border-radius:6px;font-weight:600;font-size:12px}$ .cp .ic{width:14px;height:14px}$ .cp.ok{color:var(--grn);border-color:var(--grn)}$ .cd b{transition:background .2s}$ .cd b.sel{background:var(--b2)}',
      // 누르면 값이 복사되고, 버튼이 잠깐 ‘복사됨’으로 바뀌었다가 돌아온다
      play: async S => {
        await S.tap('.cp'); S.on('.cd b', 'sel'); S.on('.cp', 'ok'); S.q('.cp').innerHTML = I.check + '복사됨';
        await S.w(1500); S.off('.cd b', 'sel'); S.off('.cp', 'ok'); S.q('.cp').innerHTML = I.copy + '복사'; await S.w(400); S.hide();
      },
    },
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
    rel: ['button', 'breadcrumb'],
    parts: [
      ['.a1', 'Text link', '글자 링크', .5, 0],
      ['.tx', 'Body text', '본문', 0, .5],
    ],
    anat: {
      html: '<div class="sp"><p class="tx">가입하면 <a class="a1">이용약관</a>과 <a>개인정보 처리방침</a>에 동의하는 것으로 봐요. 자세한 내용은 <a>고객센터</a>에서 확인하세요.</p></div>',
      css: '$ .sp{width:250px}$ .tx{margin:0;line-height:1.6;color:#4e5968}$ .tx a{color:var(--b);text-decoration:underline;text-underline-offset:2px}',
    },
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
    rel: ['swipe-action', 'slider', 'modal'],
    parts: [
      ['.kn', 'Handle', '손잡이', .5, 0],
      ['.sl', 'Track', '트랙', 1, .5],
      ['.lb3', 'Label', '안내 문구', .5, 1],
    ],
    anat: {
      html: '<div class="sp"><div class="sl"><i class="fl2"></i><span class="lb3">밀어서 보내기 ›››</span><span class="kn">' + I.arrowR + '</span></div></div>',
      css: '$ .sl{position:relative;width:250px;height:48px;border-radius:24px;background:var(--bg2);border:1px solid #d1d6db;display:grid;place-items:center}$ .fl2{position:absolute;left:0;top:0;bottom:0;width:90px;border-radius:24px;background:var(--b2)}' +
        '$ .lb3{position:relative;color:var(--mut);font-weight:600;padding-left:40px}$ .kn{position:absolute;left:46px;top:3px;width:40px;height:40px;border-radius:50%;background:var(--b);color:#fff;display:grid;place-items:center}$ .kn .ic{width:18px;height:18px}$ .kn{cursor:grab}$ .sl.back .kn,$ .sl.back .fl2{transition:left .25s,width .25s}$ .sl.done .lb3{color:var(--b)}',
      // 손잡이를 끝까지 밀어야 실행된다. 중간에 놓으면 처음 자리로 돌아간다
      live: (root, api) => {
        const sl = root.querySelector('.sl'), kn = sl.querySelector('.kn'), fl = sl.querySelector('.fl2'), lb = sl.querySelector('.lb3');
        const max = 250 - 2 - 46;
        let x0 = 0;
        const put = x => { kn.style.left = 3 + x + 'px'; fl.style.width = x + 46 + 'px'; };
        api.drag(kn, (dx, dy, e, first) => {
          if (first) { sl.classList.remove('back', 'done'); x0 = kn.offsetLeft - 3; lb.textContent = '밀어서 보내기 ›››'; }
          put(api.clamp(x0 + dx, 0, max));
        }, () => {
          sl.classList.add('back');
          if (kn.offsetLeft - 3 >= max - 4) { put(max); sl.classList.add('done'); lb.textContent = '보냈어요'; setTimeout(() => { put(0); sl.classList.remove('done'); lb.textContent = '밀어서 보내기 ›››'; }, 1400); }
          else put(0);
        });
      },
    },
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
    },
  });
})();
