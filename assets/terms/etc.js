/* 기타 */
(function () {
  const N = 'etc';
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
    id: 'button', ko: '버튼 종류', en: 'Button Variants',
    ai: 'Button variants',
    desc: '중요도에 따라 모양을 나눈 버튼: 주요·보조·아웃라인·텍스트',
    aka: ['프라이머리 버튼', '세컨더리 버튼', '메인 버튼', '서브 버튼', 'CTA 버튼', 'Primary button', 'Secondary button', '버튼 위계'],
    find: '파란 버튼 회색 버튼 확인 취소 버튼 두개 중요한 버튼',
    more: '행동을 실행하는 버튼의 종류. 중요도에 따라 모양을 나눔\n## 사용\n- primary button: 가장 중요한 행동. 진한 색. 한 화면에 하나\n- secondary button: 덜 중요한 행동. 연한 색\n- outline button: 테두리만. ghost button은 사진 위의 투명한 테두리 버튼\n- text button: 글자만. ‘전체 보기’처럼 가장 가벼운 행동\n## 효과\n- 우선순위: 무엇을 먼저 누를지 모양으로 알림\n- CTA(call to action): 사용자를 핵심 행동으로 이끔\n## 구현\n- 누를 수 없는 상태(disabled), 처리 중(loading)은 버튼 구분의 견본 참고\n## 대안\n- [[link|텍스트 링크]]: 행동이 아니라 다른 페이지로 이동할 때\n- [[icon-button|아이콘 버튼]]: 잘 알려진 동작',
    rel: ['icon-button', 'link'],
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
    more: '글자 없이 아이콘 하나로 된 버튼\n## 사용\n- 공유, 검색, 닫기처럼 아이콘만 봐도 아는 동작\n## 효과\n- 공간 절약: [[app-bar|상단 앱 바]]처럼 좁은 곳에 여러 동작을 둠\n## 구현\n- 누르는 영역은 약 44px로 넉넉히 → [[tap|탭]]\n- 뜻이 애매하면 [[tooltip|툴팁]], 화면 낭독기용 이름(aria-label)\n## 대안\n- [[button|버튼 종류]]: 아이콘만으로 뜻이 분명하지 않을 때',
    rel: ['tooltip', 'app-bar'],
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
    id: 'split-button', ko: '스플릿 버튼', en: 'Split Button',
    ai: 'Split button',
    desc: '기본 동작 버튼과 다른 옵션을 여는 ▾ 버튼이 붙어 있는 형태',
    aka: ['분할 버튼', '드롭다운 버튼', '옵션 버튼'],
    find: '버튼 오른쪽에 작은 화살표 버튼 두개로 나뉜 버튼 저장 옵션',
    more: '두 부분으로 된 버튼. 왼쪽은 기본 동작을 바로 실행, 오른쪽 ▾는 다른 동작 목록을 엶\n## 사용\n- 대부분 같은 동작을 쓰지만 가끔 다른 방식이 필요할 때(예: ‘Merge pull request ▾’)\n## 효과\n- 빠른 기본 실행: 자주 쓰는 동작은 한 번에\n- 공간 절약: 비슷한 동작을 한 버튼에 묶음\n## 구현\n- 두 부분 사이에 세로선\n- 목록 → [[dropdown-menu|드롭다운 메뉴]]\n## 대안\n- [[button|버튼 종류]] 여러 개: 동작이 2개뿐일 때',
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
    id: 'copy-button', ko: '복사 버튼', en: 'Copy Button',
    ai: 'Copy button',
    desc: '누르면 내용을 복사하고 잠깐 ‘복사됨’으로 바뀌는 버튼',
    aka: ['클립보드 복사', '복사하기', 'Copy to Clipboard'],
    find: '복사 아이콘 눌렀더니 체크로 바뀜 계좌번호 복사 코드 복사 링크 복사',
    more: '누르면 옆의 값을 클립보드에 복사하는 버튼\n## 사용\n- 계좌번호, 쿠폰 코드, 링크, 코드 상자\n## 효과\n- 실수 방지: 직접 드래그해 고르다 틀리지 않음\n## 구현\n- 복사하면 아이콘이 잠깐(약 2초) 체크로 바뀜\n- 화면 밖 값이면 [[toast|토스트]]로 알림\n## 대안\n- [[icon-button|아이콘 버튼]]: 공유 같은 다른 동작',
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
    more: '문장 안에서 다른 페이지로 이동하는 글자\n## 사용\n- 본문 속 참고 페이지, 약관, 더 읽을 곳\n## 효과\n- 흐름 유지: 문장을 끊지 않고 이동할 곳을 알림\n## 구현\n- 파란색이나 밑줄로 구분. 마우스를 올리면 밑줄이 생기거나 진해짐\n- 링크 글자만 읽어도 어디로 가는지 알게 씀(‘여기’ 대신 ‘환불 규정’)\n## 대안\n- [[button|버튼 종류]]: 이동이 아니라 행동을 실행할 때',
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
    id: 'splash', ko: '스플래시 화면', en: 'Splash Screen',
    ai: 'Splash screen',
    desc: '앱을 켤 때 로고와 함께 잠깐 보이는 첫 화면',
    aka: ['스플래시', '로딩 화면', '인트로 화면', '런치 스크린', 'Launch Screen'],
    find: '앱 켤 때 로고 화면 처음 뜨는 화면 시작 화면 로딩 로고',
    more: '앱을 켤 때 1~2초 동안 로고를 보여 주는 첫 화면. iOS 이름 launch screen\n## 사용\n- 앱을 처음 켤 때, 준비하는 동안\n## 효과\n- 브랜드 인지: 로고를 먼저 보여 줌\n- 빈 화면 방지: 준비하는 동안 검은 화면 대신\n## 구현\n- 준비가 끝나면 바로 홈으로. 일부러 오래 두지 않음\n## 대안\n- [[skeleton|스켈레톤]]: 홈 화면을 바로 보여 주고 내용만 기다릴 때',
    rel: ['push'],
    demo: {
      html: '<div class="phone"><div class="sp5"><div class="lg2"><i></i></div><b>마이노트</b></div><div class="hm"><div class="t3">홈</div>' + H.rows([['오늘 메모', '', 'c4'], ['할 일', '', 'c2']]) + '</div></div>',
      css: '$ .sp5{position:absolute;inset:0;background:var(--b);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:#fff;z-index:2;transition:opacity .45s}$ .sp5 b{font-size:12px;opacity:0;transition:opacity .4s .3s}' +
        '$ .lg2{width:44px;height:44px;border-radius:13px;background:#fff;display:grid;place-items:center;transform:scale(.6);opacity:0;transition:all .5s cubic-bezier(.3,.9,.3,1.4)}$ .lg2 i{width:20px;height:20px;border-radius:6px;background:var(--b)}' +
        '$ .sp5.on .lg2{transform:none;opacity:1}$ .sp5.on b{opacity:1}$ .sp5.out{opacity:0}$ .hm{padding:18px 8px}$ .row{padding:5px 6px;margin-top:6px}$ .th{width:22px;height:22px}',
      play: async S => { S.on('.sp5'); await S.w(1500); S.on('.sp5', 'out'); await S.w(1300); },
      rest: 300,
    },
  });


  T(N, {
    id: 'kbd', ko: '단축키 표시', en: 'Keyboard Shortcut Hint (Kbd)',
    ai: 'Keyboard shortcut hint',
    desc: '메뉴 옆에 키보드 단축키를 키캡 모양으로 보여 줌',
    aka: ['키캡', 'Kbd', '단축키 힌트', '키보드 단축키 라벨'],
    find: '메뉴 옆 ctrl c 단축키 표시 키보드 키 모양 커맨드 키',
    more: '메뉴나 버튼 옆에 ⌘C, Ctrl+K 같은 단축키를 작은 키 모양으로 보여 주는 표시\n## 사용\n- [[dropdown-menu|드롭다운 메뉴]], [[command-palette|커맨드 팔레트]], [[tooltip|툴팁]]\n## 효과\n- 학습: 자주 쓰는 기능의 단축키를 자연스럽게 익힘\n- 숙련자 속도: 마우스 없이 더 빨리\n## 구현\n- HTML <kbd> 태그\n- 운영체제에 맞춰 ⌘(Mac)와 Ctrl(Windows)을 바꿈\n## 대안\n- 없음. 메뉴 항목에 붙는 부가 표시',
    rel: ['command-palette', 'dropdown-menu', 'tooltip'],
    demo: {
      html: '<div class="scr" style="padding:6px;width:200px"><div class="mi2"><span>실행 취소</span><span class="ks"><kbd>⌘</kbd><kbd>Z</kbd></span></div><div class="mi2"><span>복사</span><span class="ks"><kbd>⌘</kbd><kbd>C</kbd></span></div><div class="mi2"><span>붙여넣기</span><span class="ks"><kbd>⌘</kbd><kbd>V</kbd></span></div><div class="mi2"><span>모두 선택</span><span class="ks"><kbd>⌘</kbd><kbd>A</kbd></span></div></div>',
      css: '$ .mi2{display:flex;justify-content:space-between;align-items:center;padding:6px 8px;border-radius:7px;font-weight:600;transition:background .15s}$ .mi2.on{background:var(--b2)}$ .ks{display:flex;gap:2px}' +
        '$ kbd{font:600 9.5px/1 inherit;min-width:17px;text-align:center;padding:3px 4px;border-radius:4px;background:var(--bg2);color:#4e5968;box-shadow:inset 0 -1.5px 0 #d1d6db;transition:all .1s}$ kbd.p{background:var(--b);color:#fff;box-shadow:none;transform:translateY(1px)}',
      play: async S => {
        for (const n of [2, 3]) {
          const r = '.mi2:nth-child(' + n + ')';
          S.on(r); await S.w(300);
          S.on(r + ' kbd:first-child', 'p'); await S.w(220); S.on(r + ' kbd:last-child', 'p'); await S.w(300);
          S.off(r + ' kbd', 'p'); await S.w(400); S.off(r);
        }
        await S.w(400);
      },
    },
  });


  T(N, {
    id: 'kanban', ko: '칸반 보드', en: 'Kanban Board',
    ai: 'Kanban board',
    desc: '할 일 카드를 단계별 열 사이로 끌어 옮기는 보드',
    aka: ['칸반', '보드 뷰', '태스크 보드', '스크럼 보드'],
    find: '할일 진행중 완료 열 카드 옮기기 트렐로 보드 업무 관리',
    more: '‘할 일 / 진행 중 / 완료’처럼 단계별 열을 두고 업무 카드를 옮기는 보드\n## 사용\n- 업무 관리(예: Trello, Jira)\n## 효과\n- 흐름 파악: 어느 단계에 일이 몰렸는지 한눈에 봄\n- 직관적 진행: 카드를 옮기는 것이 곧 상태 변경\n## 구현\n- 카드를 끌어 다음 열로 → [[drag-drop|드래그]]\n- 열 머리글에 카드 개수\n## 대안\n- [[table|테이블]]: 속성을 비교할 때',
    rel: ['drag-drop', 'card'],
    parts: [
      ['.co:nth-child(1)', 'Column', '단계 열', .5, 1],
      ['.co:nth-child(1) b', 'Column header', '열 이름', 0, .5],
      ['.mv', 'Card', '업무 카드', 0, .5],
    ],
    anat: {
      html: '<div class="sp kb3"><div class="co"><b>할 일</b><div class="kc mv">로고 수정</div><div class="kc">문구 검토</div></div><div class="co"><b>진행 중</b><div class="kc">홈 화면</div></div><div class="co"><b>완료</b><div class="kc">회원가입</div></div></div>',
      css: '$ .kb3{position:relative;display:flex;gap:6px}$ .co{width:84px;min-height:130px;padding:6px;border-radius:8px;background:#e5e8eb;display:flex;flex-direction:column;gap:6px}$ .co b{font-size:12px;padding:2px 2px 0}' +
        '$ .kc{padding:8px;border-radius:6px;background:#fff;border:1px solid #d1d6db;font-size:11.5px}$ .kc{cursor:grab;touch-action:none;user-select:none}$ .kc.drag{position:absolute;z-index:3;border-color:var(--b);transform:rotate(-2deg)}$ .kc.slot{border:1px dashed #9aa4b0;background:none;padding:0}',
      // 직접 해 보기: 카드를 다른 열로 끌어 옮긴다
      live: (root, api) => {
        const kb = root.querySelector('.kb3');
        kb.addEventListener('pointerdown', e => {
          const it = e.target.closest('.kc');
          if (!it || it.classList.contains('slot') || e.button > 0) return;
          e.preventDefault();
          const slot = document.createElement('div'); slot.className = 'kc slot'; slot.style.height = it.offsetHeight + 'px';
          const l0 = it.offsetLeft, t0 = it.offsetTop, x0 = e.clientX, y0 = e.clientY;
          it.style.width = it.offsetWidth + 'px'; it.after(slot); it.classList.add('drag'); it.style.left = l0 + 'px'; it.style.top = t0 + 'px';
          it.setPointerCapture(e.pointerId);
          const move = ev => {
            it.style.left = l0 + ev.clientX - x0 + 'px'; it.style.top = t0 + ev.clientY - y0 + 'px';
            const co = [...kb.children].find(c => { const r = c.getBoundingClientRect(); return ev.clientX >= r.left - 3 && ev.clientX <= r.right + 3; });
            if (!co) return;
            const after = [...co.querySelectorAll('.kc')].filter(c => c !== it && c !== slot && c.getBoundingClientRect().top + c.offsetHeight / 2 < ev.clientY).pop();
            if (after) after.after(slot); else co.querySelector('b').after(slot);
          };
          const up = () => {
            it.removeEventListener('pointermove', move); it.removeEventListener('pointerup', up); it.removeEventListener('pointercancel', up);
            slot.replaceWith(it); it.classList.remove('drag'); it.style.cssText = ''; api.relayout();
          };
          it.addEventListener('pointermove', move); it.addEventListener('pointerup', up); it.addEventListener('pointercancel', up);
        });
      },
    },
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="padding:8px"><div class="kb3"><div class="co"><b>할 일</b><div class="kc mv">로고 수정</div><div class="kc">문구 검토</div></div><div class="co"><b>진행 중</b><div class="kc">홈 화면</div></div><div class="co"><b>완료</b><div class="kc dn">회원가입</div></div></div></div>',
      css: '$ .kb3{display:flex;gap:6px}$ .co{flex:1;background:var(--bg2);border-radius:9px;padding:6px;min-height:120px;display:flex;flex-direction:column;gap:5px}$ .co b{font-size:10px;color:var(--mut);padding:0 2px}' +
        '$ .kc{background:#fff;border-radius:7px;padding:7px;font-size:10.5px;font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.06);transition:box-shadow .2s}$ .kc.up{box-shadow:0 10px 18px rgba(0,0,0,.18);position:relative;z-index:3}$ .dn{color:var(--mut);text-decoration:line-through}' +
        '$ .ph2{height:30px;border-radius:7px;border:1.5px dashed #b0b8c1}',
      play: async S => {
        const c = S.q('.mv'), co2 = S.qa('.co')[1];
        await S.to(c);
        const ph = document.createElement('div'); ph.className = 'ph2';
        const a = S.pt(c), b0 = S.pt(co2.querySelector('.kc'), .5, 1);
        const dx = b0.x - a.x, dy = b0.y - a.y + 22;
        c.classList.add('up');
        await S.drag(dx, dy, 900, t => { c.style.transform = 'translate(' + dx * t + 'px,' + dy * t + 'px) rotate(' + 3 * Math.sin(t * Math.PI) + 'deg)'; if (t > .6 && !ph.parentNode) co2.appendChild(ph); });
        ph.remove(); c.style.transform = ''; c.classList.remove('up');
        co2.appendChild(c);
        await S.w(1200); S.hide();
      },
    },
  });


  T(N, {
    id: 'chat-bubble', ko: '말풍선', en: 'Chat Bubble / Message Bubble',
    ai: 'Chat bubbles',
    desc: '채팅에서 내 메시지와 상대 메시지를 담는 둥근 상자',
    aka: ['채팅 버블', '메시지 버블', '대화 말풍선', '채팅 UI'],
    find: '채팅 말풍선 카톡 대화 오른쪽 내 메시지 왼쪽 상대 메시지 읽음 표시',
    more: '채팅에서 메시지 하나를 담는 둥근 상자\n## 사용\n- 메신저, 고객 상담, AI 채팅\n## 효과\n- 발신자 구분: 내 메시지는 오른쪽 강조색, 상대는 왼쪽 회색\n- 대화 흐름: 시간 순서로 위에서 아래로 쌓여 대화를 따라감\n## 구현\n- 옆에 보낸 시간과 읽음 표시\n- typing indicator: 상대가 쓰는 동안 점 세 개가 차례로 튐\n- 상대 쪽에는 아바타\n## 대안\n- 댓글 목록: 대화가 아닌 의견 모음',
    rel: ['spinner'],
    parts: [
      ['.yo .bb', 'Received message', '받은 메시지', 0, .5],
      ['.me .bb', 'Sent message', '보낸 메시지', 1, .5],
      ['.me .tm2', 'Timestamp', '보낸 시간', 0, .5],
      ['.ty', 'Typing indicator', '입력 중 표시', 1, .5],
    ],
    anat: {
      side: { 2: 'l', 3: 'r' },
      html: '<div class="sp"><div class="yo"><span class="bb">내일 몇 시에 만나요?</span></div><div class="me"><span class="tm2">오후 3:12</span><span class="bb">7시 어때요?</span></div><div class="yo"><span class="bb ty"><i></i><i></i><i></i></span></div></div>',
      css: '$ .sp{width:240px;display:flex;flex-direction:column;gap:8px}$ .yo,$ .me{display:flex;align-items:flex-end;gap:6px}$ .me{justify-content:flex-end}$ .bb{padding:8px 12px;border-radius:14px;font-size:12.5px}' +
        '$ .yo .bb{background:#e5e8eb;border-bottom-left-radius:4px}$ .me .bb{background:var(--b);color:#fff;border-bottom-right-radius:4px}$ .tm2{font-size:10.5px;color:var(--mut)}' +
        '$ .ty{display:flex;gap:4px;padding:12px}$ .ty i{width:6px;height:6px;border-radius:50%;background:#8b95a1}$ .ty i+i{opacity:.6}$ .ty i+i+i{opacity:.35}',
    },
    merged: [
      { id: 'typing-indicator', ko: '입력 중 표시', part: 'Typing indicator',
        aka: ['타이핑 인디케이터', '작성 중 표시', '... 말풍선'],
        find: '채팅 점 세개 상대가 입력중 말풍선 점 메시지 쓰는 중' },
    ],
    demo: {
      html: '<div class="scr" style="height:176px;display:flex;flex-direction:column;justify-content:flex-end;gap:5px"></div>',
      css: '$ .m{display:flex;align-items:flex-end;gap:4px;animation:cbIn .3s cubic-bezier(.3,.9,.3,1.2)}$ .m.me{flex-direction:row-reverse}$ .bb{max-width:70%;padding:7px 11px;border-radius:14px;font-size:11.5px}' +
        '$ .yo .bb{background:var(--bg2);border-bottom-left-radius:4px}$ .me .bb{background:var(--b);color:#fff;border-bottom-right-radius:4px}$ .tm2{font-size:8.5px;color:var(--mut);text-align:right}$ .tm2 b{color:#f5a623;display:block}' +
        '$ .bb.ty{display:flex;gap:4px;padding:10px 12px}$ .ty i{width:6px;height:6px;border-radius:50%;background:#8b95a1;animation:dt2 1.1s infinite}$ .ty i:nth-child(2){animation-delay:.15s}$ .ty i:nth-child(3){animation-delay:.3s}@keyframes dt2{0%,60%,100%{transform:none;opacity:.45}30%{transform:translateY(-4px);opacity:1}}' +
        '@keyframes cbIn{from{opacity:0;transform:translateY(8px) scale(.95)}}',
      play: async S => {
        const box = S.q('.scr');
        const add = (who, t, rd) => { const m = document.createElement('div'); m.className = 'm ' + who; m.innerHTML = '<div class="bb">' + t + '</div><div class="tm2">' + (rd ? '<b>1</b>' : '') + '오후 2:1' + box.children.length + '</div>'; box.appendChild(m); return m; };
        add('yo', '안녕하세요! 무엇을 도와드릴까요?'); await S.w(900);
        const m = add('me', '배송지를 바꾸고 싶어요', true); await S.w(900);
        m.querySelector('.tm2 b').remove(); await S.w(300);
        const ty = add('yo', '<i></i><i></i><i></i>');
        const bb = ty.querySelector('.bb'), tm = ty.querySelector('.tm2');
        bb.classList.add('ty'); tm.style.visibility = 'hidden';
        await S.w(1800);
        bb.classList.remove('ty'); bb.textContent = '네, 주문 번호를 알려 주세요 😊'; tm.style.visibility = '';
        await S.w(1300);
      },
    },
  });


  T(N, {
    id: 'comparison-slider', ko: '비교 슬라이더', en: 'Comparison Slider / Before-After Slider',
    ai: 'Before-and-after comparison slider',
    desc: '두 이미지를 겹쳐 놓고 가운데 선을 끌어 전과 후를 비교',
    aka: ['비포 애프터 슬라이더', '전후 비교', '이미지 비교 슬라이더', 'Before/After Slider', 'Image Compare'],
    find: '전후 비교 사진 겹쳐서 선 끌기 비포 애프터 보정 전 후 가운데 선 좌우로',
    more: '같은 크기의 이미지 두 장을 겹치고, 가운데 세로선을 끌어 전과 후를 비교하는 컨트롤\n## 사용\n- 사진 보정, 리디자인, 지도·위성 사진 비교\n## 효과\n- 정확한 비교: 같은 자리를 겹쳐 차이를 바로 봄\n## 구현\n- 선의 왼쪽은 ‘전’, 오른쪽은 ‘후’\n- 손잡이(handle)를 끌어 보이는 비율을 바꿈\n## 대안\n- [[split-view|스플릿]]: 두 칸을 나란히 둘 때(겹치지 않음)',
    rel: ['split-view', 'slider', 'lightbox'],
    parts: [
      ['.bf', 'Before image', '전 이미지', 0, .6],
      ['.af', 'After image', '후 이미지', 1, .6],
      ['.ln', 'Divider line', '경계선', .5, 1],
      ['.kn', 'Handle', '손잡이', .5, 0],
      ['.l1', 'Label', '라벨', .5, 0],
    ],
    anat: {
      side: { 3: 't', 4: 't' },
      html: '<div class="sp cmp"><div class="ly bf"><div class="bs">' + [40, 52, 47, 63, 70, 86].map(h => '<i style="height:' + h * .6 + '%"></i>').join('') + '</div></div>' +
        '<div class="ly af"><div class="bs">' + [40, 52, 47, 63, 70, 86].map(h => '<i style="height:' + h + '%"></i>').join('') + '</div></div>' +
        '<i class="ln"></i><span class="kn">' + I.chevL + I.chevR + '</span><em class="lb l1">Before</em><em class="lb l2">After</em></div>',
      css: '$ .cmp{width:260px;height:150px;border-radius:10px;overflow:hidden;border:1px solid #d1d6db;background:#fff}$ .ly{position:absolute;top:0;bottom:0;overflow:hidden}$ .bf{left:0;width:50%;background:#f2f4f6}$ .af{left:50%;right:0}' +
        '$ .bs{position:absolute;left:14px;bottom:14px;width:232px;height:90px;display:flex;align-items:flex-end;gap:12px}$ .af .bs{left:-116px}$ .bs i{flex:1;border-radius:3px 3px 0 0;background:#b0b8c1}$ .af .bs i{background:var(--b)}' +
        '$ .ln{position:absolute;left:calc(50% - 1px);top:0;bottom:0;width:2px;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.12)}$ .kn{position:absolute;left:calc(50% - 16px);top:calc(50% - 16px);width:32px;height:32px;border-radius:50%;background:#fff;border:1px solid #d1d6db;display:flex;align-items:center;justify-content:center}$ .kn .ic{width:11px;height:11px}' +
        '$ .lb{position:absolute;top:8px;font-style:normal;font-size:10.5px;font-weight:700;padding:2px 6px;border-radius:4px;background:rgba(25,31,40,.7);color:#fff}$ .l1{left:8px}$ .l2{right:8px}$ .cmp{cursor:ew-resize;user-select:none}',
      // 직접 해 보기: 그림 위를 옆으로 끌어 경계선을 옮긴다
      live: (root, api) => {
        const cmp = root.querySelector('.cmp'), q = s => cmp.querySelector(s);
        const set = e => {
          const r = cmp.getBoundingClientRect(), W = cmp.clientWidth, p = api.clamp((e.clientX - r.left - 1) / W, .04, .96);
          q('.bf').style.width = p * 100 + '%'; q('.af').style.left = p * 100 + '%'; q('.af .bs').style.left = 14 - W * p + 'px';
          q('.ln').style.left = 'calc(' + p * 100 + '% - 1px)'; q('.kn').style.left = 'calc(' + p * 100 + '% - 16px)';
        };
        api.drag(cmp, (dx, dy, e) => set(e));
      },
    },
    demo: {
      mouse: true,
      html: '<div class="scr wide cmp" style="--x:50%">' +
        '<div class="ly af"><div class="hd2"><b>매출</b><span>+12%</span></div><div class="bs">' + [40, 52, 47, 63, 70, 86].map(h => '<i style="height:' + h + '%"></i>').join('') + '</div></div>' +
        '<div class="ly bf"><div class="hd2"><b>매출</b><span>+12%</span></div><div class="bs">' + [40, 52, 47, 63, 70, 86].map(h => '<i style="height:' + h + '%"></i>').join('') + '</div></div>' +
        '<i class="ln"></i><span class="kn" role="slider" tabindex="0" aria-label="비교 위치" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">' + I.chevL + I.chevR + '</span>' +
        '<em class="lb l1">Before</em><em class="lb l2">After</em></div>',
      css: '$ .cmp{height:170px;padding:0;touch-action:none}$ .ly{position:absolute;inset:0;padding:14px}' +
        '$ .af{background:#fff}$ .af .hd2 span{color:var(--grn)}$ .af .bs i{background:var(--b)}' +
        '$ .bf{background:#f6f7f8;clip-path:inset(0 calc(100% - var(--x)) 0 0);filter:grayscale(1)}$ .bf .hd2 b,$ .bf .hd2 span{font-family:ui-monospace,Menlo,monospace;font-weight:500;color:#8b95a1}$ .bf .bs i{background:none;border:1.5px dashed #b0b8c1}' +
        '$ .hd2{display:flex;justify-content:space-between;align-items:baseline;margin-top:16px}$ .hd2 b{font-size:13px}$ .hd2 span{font-size:11px;font-weight:700}' +
        '$ .bs{display:flex;align-items:flex-end;gap:7px;height:96px;margin-top:10px}$ .bs i{flex:1;border-radius:3px 3px 0 0}' +
        '$ .ln{position:absolute;top:0;bottom:0;left:var(--x);width:2px;margin-left:-1px;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.12)}' +
        '$ .kn{position:absolute;top:50%;left:var(--x);width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;color:#4e5968;cursor:ew-resize;outline:none}' +
        '$ .kn .ic{width:11px;height:11px;margin:0 -2px}$ .kn:focus-visible{box-shadow:0 0 0 3px var(--b)}' +
        '$ .lb{position:absolute;top:8px;font:600 9px/1 ui-monospace,Menlo,monospace;letter-spacing:.06em;text-transform:uppercase;font-style:normal;padding:4px 6px;border-radius:4px;background:rgba(25,31,40,.72);color:#fff}$ .l1{left:8px}$ .l2{right:8px}',
      play: async S => {
        const c = S.q('.cmp'), W = c.offsetWidth;
        let x = .5;
        const set = v => { x = v; c.style.setProperty('--x', v * 100 + '%'); };
        await S.to('.kn');
        for (const to of [.82, .18, .5]) {
          const x0 = x;
          await S.drag((to - x0) * W, 0, 900, t => set(x0 + (to - x0) * t));
          await S.w(350);
        }
        S.hide();
      },
    },
  });


  T(N, {
    id: 'scroll-fade', ko: '스크롤 끝 흐림', en: 'Scroll-Edge Fade / Scroll Shadow',
    ai: 'Scroll-edge fade (scroll shadow)',
    desc: '목록 끝을 흐리게 하거나 그림자를 넣어 더 스크롤할 내용이 있다고 알림',
    aka: ['스크롤 그림자', '페이드 아웃 가장자리', '스크롤 힌트', 'Scroll Shadow', 'Fade Mask'],
    find: '목록 끝이 흐려짐 아래 더 있다는 표시 가장자리 그라데이션 스크롤 그림자 잘린 느낌',
    more: '스크롤되는 영역의 끝을 흐리게 해 내용이 더 있음을 알리는 처리(scroll shadow)\n## 사용\n- 가로 스크롤 목록, 높이가 정해진 스크롤 상자\n## 효과\n- 더 있음 암시: 잘린 내용이 있다는 것을 앎\n## 구현\n- 맨 끝까지 내리면 흐림이 사라지고, 내려오면 위쪽에도 생김\n- CSS mask-image\n## 대안\n- 다음 항목을 일부 보여 주기 → [[carousel|캐러셀]]',
    rel: ['carousel', 'list', 'scroll-progress'],
    parts: [
      ['.sc', 'Scroll container', '스크롤 영역', 1, .4],
      ['.fd', 'Bottom fade', '아래쪽 흐림', .5, 1],
    ],
    anat: {
      html: '<div class="sp sc"><div class="sci">' + ['다크 모드', '빠른 검색', '공유 폴더', '오프라인 저장', '새 편집기', '버전 기록', '단축키'].map(x => '<div class="li2"><i></i>' + x + '</div>').join('') + '</div><i class="fd"></i></div>',
      css: '$ .sc{width:200px;height:150px;overflow:hidden;border:1px solid #d1d6db;border-radius:10px;background:#fff}$ .sci{padding:6px 10px}$ .li2{display:flex;align-items:center;gap:8px;height:32px;font-size:12px}$ .li2 i{width:20px;height:20px;border-radius:6px;background:#e5e8eb}' +
        '$ .fd{position:absolute;left:0;right:0;bottom:0;height:50px;background:linear-gradient(rgba(255,255,255,0),#fff)}',
      // 목록을 끝까지 내리면 아래쪽 흐림이 사라진다
      play: async S => {
        const max = () => S.q('.sci').offsetHeight - S.q('.sc').clientHeight;
        await S.w(700);
        await S.anim(1600, t => { S.css('.sci', { transform: 'translateY(' + -max() * t + 'px)' }); S.css('.fd', { opacity: Math.min(1, (1 - t) * 5) }); });
        await S.w(1000);
        await S.anim(900, t => { S.css('.sci', { transform: 'translateY(' + -max() * (1 - t) + 'px)' }); S.css('.fd', { opacity: Math.min(1, t * 5) }); });
      },
    },
    demo: {
      html: '<div class="scr"><div class="t1">새 기능</div><div class="sf mt8 bot"><div class="sfi">' + ['다크 모드', '빠른 검색', '공유 폴더', '오프라인 저장', '새 편집기', '단축키 설정', '팀 초대', '알림 묶기'].map((x, i) => '<div class="li2"><i class="th c' + (i % 6 + 1) + '"></i>' + x + '</div>').join('') + '</div></div></div>',
      css: '$ .sf{height:120px;overflow:hidden;position:relative;touch-action:none}$ .sfi{transition:transform .1s linear}$ .li2{display:flex;align-items:center;gap:8px;padding:6px 2px;font-size:11.5px;font-weight:600;border-bottom:1px solid var(--ln)}$ .li2 .th{width:18px;height:18px;border-radius:5px}' +
        '$ .sf.bot{-webkit-mask-image:linear-gradient(#000 70%,transparent);mask-image:linear-gradient(#000 70%,transparent)}$ .sf.top{-webkit-mask-image:linear-gradient(transparent,#000 30%);mask-image:linear-gradient(transparent,#000 30%)}' +
        '$ .sf.top.bot{-webkit-mask-image:linear-gradient(transparent,#000 30%,#000 70%,transparent);mask-image:linear-gradient(transparent,#000 30%,#000 70%,transparent)}',
      play: async S => {
        const sf = S.q('.sf'), inn = S.q('.sfi'), max = inn.offsetHeight - sf.offsetHeight;
        const set = y => { inn.style.transform = 'translateY(' + -y + 'px)'; sf.classList.toggle('top', y > 2); sf.classList.toggle('bot', y < max - 2); };
        await S.to('.sf', { y: .7 });
        await S.drag(0, -50, 1000, t => set(max * t), 'out');
        await S.w(800);
        await S.drag(0, 50, 1000, t => set(max * (1 - t)), 'out');
        S.hide();
      },
    },
  });


  T(N, {
    id: 'stacking-cards', ko: '쌓이는 카드 스크롤', en: 'Stacking Cards on Scroll',
    ai: 'Stacking cards scroll effect',
    desc: '스크롤하면 다음 카드가 올라와 앞 카드 위에 겹겹이 쌓임',
    aka: ['스택 카드', '스티키 카드 스택', '카드 쌓기', 'Sticky Stacking Cards', 'Card Stack Scroll'],
    find: '스크롤하면 카드가 위에 쌓임 카드 겹침 앞 카드 작아지고 뒤로 밀림 고정되며 쌓이는',
    more: '스크롤하면 카드가 화면 위쪽에 차례로 붙고, 다음 카드가 앞 카드를 덮는 효과\n## 사용\n- 기능 소개, 작업 사례를 순서대로 보여 주는 랜딩 페이지\n## 효과\n- 순서 강조: 한 번에 한 장씩 집중\n- 연결감: 앞 카드가 남아 흐름이 이어짐\n## 구현\n- 카드마다 position: sticky\n- 덮인 카드는 살짝 작아지거나 어두워짐\n## 대안\n- [[fade|페이드]] up: 카드를 차례로 나타내기만 할 때',
    rel: ['fade', 'sticky-header', 'parallax'],
    parts: [
      ['.sk:nth-child(1)', 'Stacked card', '쌓인 카드', 1, .3],
      ['.sk:nth-child(2)', 'Incoming card', '올라오는 카드', 1, .5],
    ],
    anat: {
      html: '<div class="sp vp">' + [['01', '일정 공유', '#cfe0ff'], ['02', '할 일 정리', '#c3f0dc']].map(c => '<div class="sk" style="background:' + c[2] + '"><em>' + c[0] + '</em><b>' + c[1] + '</b></div>').join('') + '</div>',
      css: '$ .vp{width:180px;height:220px;background:#f8f9fb}$ .sk{position:absolute;left:12px;right:12px;height:130px;border-radius:12px;padding:12px;display:flex;flex-direction:column;border:1px solid rgba(0,0,0,.08)}$ .sk em{font-style:normal;font-weight:800;color:rgba(0,0,0,.35)}' +
        '$ .sk:nth-child(1){top:10px;transform:scale(.92);transform-origin:top}$ .sk:nth-child(2){top:96px}',
      init: S => { S.css('.sk:nth-child(1)', { transform: 'scale(1)' }); S.css('.sk:nth-child(2)', { transform: 'translateY(130px)' }); },
      // 다음 카드가 올라와 앞 카드 위에 쌓이고, 앞 카드는 조금 작아진다
      play: async S => {
        await S.w(400);
        await S.anim(1600, t => { S.css('.sk:nth-child(2)', { transform: 'translateY(' + (130 - 200 * t) + 'px)' }); S.css('.sk:nth-child(1)', { transform: 'scale(' + (1 - .08 * Math.min(1, t * 1.4)) + ')' }); });
        await S.w(1200);
      },
    },
    demo: {
      html: '<div class="phone"><div class="vp3">' + [['01', '일정 공유', 'c3'], ['02', '할 일 정리', 'c2'], ['03', '자동 알림', 'c4']].map((c, i) => '<div class="sk ' + c[2] + '" data-i="' + i + '"><em>' + c[0] + '</em><b>' + c[1] + '</b></div>').join('') + '</div></div>',
      css: '$ .vp3{position:absolute;inset:14px 0 0;overflow:hidden;touch-action:none}$ .sk{position:absolute;left:10px;right:10px;height:110px;border-radius:14px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 -4px 12px rgba(0,0,0,.08);transform-origin:top center}' +
        '$ .sk em{font-style:normal;font-size:10px;font-weight:800;opacity:.6}$ .sk b{font-size:14px}',
      init: S => {
        const ks = S.qa('.sk');
        S._stack = y => {
          ks.forEach((k, i) => {
            const natural = 14 + i * 130 - y, top = 10 + i * 6;
            const pos = Math.max(top, natural);
            const covered = Math.max(0, Math.min(1, (top + 130 - (14 + (i + 1) * 130 - y)) / 130));
            const next = ks[i + 1] ? covered : 0;
            k.style.transform = 'translateY(' + pos + 'px) scale(' + (1 - .06 * next) + ')';
            k.style.filter = 'brightness(' + (1 - .12 * next) + ')';
            k.style.zIndex = i;
          });
        };
        S._stack(0);
      },
      play: async S => {
        await S.to('.phone', { y: .8 });
        await S.drag(0, -60, 1800, t => S._stack(270 * t), 'io');
        await S.w(700);
        await S.to('.phone', { y: .3 });
        await S.drag(0, 60, 1200, t => S._stack(270 * (1 - t)), 'io');
        S.hide();
      },
    },
  });


  T(N, {
    id: 'ripple', ko: '리플 효과', en: 'Ripple Effect',
    ai: 'Ripple effect',
    desc: '누른 지점에서 물결이 퍼지는 터치 반응',
    aka: ['물결 효과', '잉크 효과', '터치 피드백', 'Ink Ripple'],
    find: '누르면 물결 퍼짐 동그랗게 번지는 효과 클릭 효과 안드로이드',
    more: '누른 위치에서 원이 퍼지는 터치 반응\n## 사용\n- [[material|머터리얼]] 디자인의 버튼, 목록 항목\n## 효과\n- 즉시 피드백: 눌렸다는 것과 누른 위치를 알림\n## 구현\n- 누른 좌표에서 원이 커지며 옅어짐\n## 대안\n- 색 변화(pressed state): 더 조용한 피드백',
    rel: ['button'],
    parts: [
      ['.it:nth-child(1)', 'List item', '목록 항목', 1, .5],
      ['.it:nth-child(1) .ic', 'Leading icon', '앞 아이콘', 0, .5],
      ['.it:nth-child(1) .rp', 'Ripple', '물결', .35, .45],
    ],
    anat: {
      html: '<div class="sp sf">' + [[I.bell, '알림 설정'], [I.lock, '개인정보 보호'], [I.globe, '언어']].map((r, k) => '<div class="it">' + r[0] + '<span>' + r[1] + '</span>' + (k ? '' : '<i class="rp"></i>') + '</div>').join('') + '</div>',
      css: '$ .sp{width:220px;overflow:hidden}$ .it{position:relative;display:flex;align-items:center;gap:10px;height:44px;padding:0 14px;overflow:hidden}$ .it+.it{border-top:1px solid var(--ln)}$ .it .ic{width:17px;height:17px;color:#4e5968}' +
        '$ .rp{position:absolute;left:120px;top:-38px;width:120px;height:120px;border-radius:50%;background:rgba(49,130,246,.14);pointer-events:none}' +
        '$ .rp.go{left:0;top:0;width:24px;height:24px;margin:-12px 0 0 -12px;background:rgba(49,130,246,.22);animation:axRp .7s ease-out forwards}@keyframes axRp{to{transform:scale(13);opacity:0}}',
      // 누른 지점에서 물결이 퍼진다
      init: S => S.qa('.rp').forEach(e => e.remove()),
      play: async S => {
        const its = S.qa('.it');
        for (const [i, x] of [[0, .55], [1, .3], [2, .75]]) {
          await S.to(its[i], { x });
          const p = S.pt(its[i], x, .5), q = S.pt(its[i], 0, 0);
          const r = document.createElement('i'); r.className = 'rp go';
          r.style.left = (p.x - q.x) + 'px'; r.style.top = (p.y - q.y) + 'px';
          its[i].appendChild(r);
          await S.tap(null);
          await S.w(500);
        }
        S.hide();
      },
    },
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
    },
  });


  T(N, {
    id: 'cursor-spotlight', ko: '커서 스포트라이트', en: 'Cursor Spotlight / Glow Hover',
    ai: 'Cursor spotlight hover effect',
    desc: '마우스가 있는 자리만 은은하게 밝아지며 카드 테두리가 빛남',
    aka: ['마우스 글로우', '스포트라이트 카드', '커서 따라 빛', 'Glow Card', 'Mouse Follow Glow'],
    find: '마우스 따라 빛나는 카드 커서 위치 밝아짐 테두리 빛 어두운 카드 글로우',
    more: '카드 위에서 마우스를 움직이면 그 자리에 둥근 빛이 따라다니는 효과\n## 사용\n- 어두운 배경의 랜딩 페이지 카드\n## 효과\n- 반응감: 마우스에 반응해 화면이 살아 있는 느낌\n## 구현\n- CSS 변수에 마우스 좌표, radial-gradient\n- 가까운 테두리도 함께 밝힘\n- 터치 화면에는 효과가 없음\n## 대안\n- [[blur|글래스모피즘]]: 움직임 없이 깊이감',
    rel: ['card', 'blur'],
    parts: [
      ['.gw:nth-child(1)', 'Card', '카드', 0, .5],
      ['.glow', 'Spotlight', '빛', .5, .5],
    ],
    anat: {
      html: '<div class="sp gs">' + [['빠른 검색', '입력하는 즉시 찾아요'], ['자동 백업', '매일 밤 저장해요'], ['팀 공유', '링크 하나로 함께 봐요']].map((c, k) => '<div class="gw' + (k === 1 ? ' lit"><i class="glow"></i>' : '">') + '<b>' + c[0] + '</b><span>' + c[1] + '</span></div>').join('') + '</div>',
      css: '$ .gs{width:230px;padding:10px;border-radius:12px;background:#0f1216;display:flex;flex-direction:column;gap:8px}$ .gw{position:relative;overflow:hidden;padding:10px 12px;border-radius:8px;border:1px solid #2a3039;color:#fff;display:flex;flex-direction:column;gap:2px}$ .gw span{font-size:11.5px;color:#8b95a1}' +
        '$ .gw b,$ .gw span{position:relative}$ .glow{position:absolute;left:96px;top:-34px;width:110px;height:110px;border-radius:50%;background:radial-gradient(rgba(120,170,255,.45),rgba(120,170,255,0) 70%)}$ .gw.lit{border-color:#4b6fae}$ .gw .glow{pointer-events:none}',
      // 마우스가 있는 카드의 그 자리가 밝아진다
      live: (root, api) => {
        const gs = root.querySelector('.gs'), glow = root.querySelector('.glow');
        let raf = 0;
        gs.addEventListener('pointermove', e => {
          const card = e.target.closest('.gw');
          if (!card) return;
          if (glow.parentElement !== card) {
            root.querySelectorAll('.gw.lit').forEach(c => c.classList.remove('lit'));
            card.classList.add('lit'); card.prepend(glow);
          }
          const r = card.getBoundingClientRect();
          glow.style.left = (e.clientX - r.left - 55) + 'px'; glow.style.top = (e.clientY - r.top - 55) + 'px';
          if (!raf) raf = requestAnimationFrame(() => { raf = 0; api.relayout(); });
        });
      },
    },
    demo: {
      mouse: true,
      html: '<div class="scr wide gs" style="background:#0f1216">' + [['빠른 검색', '입력하는 즉시 찾아요'], ['자동 백업', '매일 밤 저장해요'], ['팀 공유', '링크 하나로 함께 봐요']].map(c => '<div class="gw"><b>' + c[0] + '</b><span>' + c[1] + '</span></div>').join('') + '</div>',
      css: '$ .gs{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;padding:10px;--mx:-200px;--my:-200px}' +
        '$ .gw{position:relative;height:110px;border-radius:12px;padding:10px;display:flex;flex-direction:column;justify-content:flex-end;gap:3px;color:#e9edf2;background:#1a1f26;overflow:hidden}' +
        '$ .gw::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;background:radial-gradient(120px circle at var(--x,-200px) var(--y,-200px),rgba(255,255,255,.55),rgba(255,255,255,.07) 70%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}' +
        '$ .gw::after{content:"";position:absolute;inset:0;background:radial-gradient(90px circle at var(--x,-200px) var(--y,-200px),rgba(255,255,255,.12),transparent 70%)}' +
        '$ .gw b{font-size:11px;position:relative;z-index:1}$ .gw span{font-size:9px;color:#8b95a1;position:relative;z-index:1}',
      init: S => {
        S._glow = (x, y) => S.qa('.gw').forEach(g => {
          const r = g.getBoundingClientRect(), R = S.root.getBoundingClientRect();
          g.style.setProperty('--x', (x - (r.left - R.left)) + 'px'); g.style.setProperty('--y', (y - (r.top - R.top)) + 'px');
        });
      },
      play: async S => {
        const a = S.pt('.gw:nth-child(1)', .3, .3), b = S.pt('.gw:nth-child(3)', .7, .7);
        await S.toXY(a.x, a.y, 500);
        await S.anim(2200, t => { const x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * (.5 - .5 * Math.cos(t * Math.PI * 2)); S._setPtr(x, y); S._glow(x, y); }, 'lin');
        await S.anim(900, t => { const x = b.x + (a.x - b.x) * t * .5, y = b.y; S._setPtr(x, y); S._glow(x, y); });
        S.hide(); S._glow(-500, -500); await S.w(300);
      },
    },
  });


  T(N, {
    id: 'marquee', ko: '마키 (흐르는 띠)', en: 'Marquee / Logo Ticker',
    ai: 'Infinite marquee (logo ticker)',
    desc: '로고나 문구가 옆으로 끊김 없이 계속 흘러가는 띠',
    aka: ['마키', '흐르는 텍스트', '로고 슬라이더', 'Logo Carousel', 'Infinite Scroll Ticker'],
    find: '옆으로 계속 흘러가는 로고 줄 끝없이 흐르는 문구 띠 고객사 로고 흐름',
    more: '같은 내용을 두 번 이어 붙여 옆으로 끊김 없이 계속 흘리는 띠\n## 사용\n- 고객사 로고 줄, 할인 문구 띠\n- vertical news ticker: 한 줄 공간에서 공지·순위가 몇 초마다 위로 바뀜. 한국 이름 ‘롤링’\n## 효과\n- 공간 절약: 많은 항목을 한 줄에\n- 생동감: 움직임으로 시선을 끔\n## 구현\n- 끝과 처음이 이어지게 같은 내용을 두 번 둠\n- 마우스를 올리면 멈춤\n- 양 끝을 흐리게 → [[scroll-fade|스크롤 끝 흐림]]\n## 대안\n- [[carousel|캐러셀]]: 사용자가 직접 넘길 때',
    rel: ['carousel', 'scroll-fade', 'banner'],
    parts: [
      ['.mq2', 'Track', '흐르는 띠', .5, 1],
      ['.mq2 .lg:nth-child(2)', 'Item', '항목', .5, 0],
      ['.mqw .fe', 'Edge fade', '가장자리 흐림', 0, .5],
      ['.rl2', 'Vertical news ticker', '롤링 공지', 1, .5],
    ],
    anat: {
      cols: [['롤링 텍스트', 'News ticker', ['.sp:nth-child(1)']], ['마키', 'Marquee', ['.mqw']]],
      side: { 0: 'b', 1: 't' },
      html: '<div class="sp"><div class="rl2"><b>공지</b><div class="vw"><span class="o">겨울 시즌 무료 배송 이벤트</span><span class="n">12/10 새벽 서버 점검 안내</span></div></div></div>' +
        '<div class="sp mqw"><div class="mq2">' + ['▲ Vertex', '● Orbit', '■ Quadra', '✦ Nova', '◆ Prism'].map(x => '<span class="lg">' + x + '</span>').join('') + '</div><i class="fe l"></i><i class="fe r"></i></div>',
      css: '$ .rl2{display:flex;align-items:center;gap:10px;width:240px;height:38px;padding:0 12px;border:1px solid #d1d6db;border-radius:8px;background:#fff;font-size:12px}$ .rl2 b{color:var(--b)}$ .vw{position:relative;flex:1;height:100%;overflow:hidden}' +
        '$ .vw span{position:absolute;left:0;white-space:nowrap}$ .o{top:-2px;opacity:.35}$ .n{top:15px}' +
        '$ .mqw{width:240px;overflow:hidden;padding:6px 0}$ .mq2{display:flex;gap:18px;width:max-content;transform:translateX(-20px)}$ .lg{font-weight:800;color:#4e5968;white-space:nowrap}' +
        '$ .fe{position:absolute;top:0;bottom:0;width:40px}$ .fe.l{left:0;background:linear-gradient(90deg,#f4f6f9,rgba(244,246,249,0))}$ .fe.r{right:0;background:linear-gradient(270deg,#f4f6f9,rgba(244,246,249,0))}',
      init: S => { S.css('.o', { top: '10px', opacity: 1 }); S.css('.n', { top: '38px', opacity: 0 }); },
      // 띠가 옆으로 흐르고, 공지가 위로 넘어간다
      play: async S => {
        const N = ['겨울 시즌 무료 배송 이벤트', '12/10 새벽 서버 점검 안내', '새 결제 수단을 추가했어요'];
        await Promise.all([
          S.anim(4200, t => S.css('.mq2', { transform: 'translateX(' + (-20 - 160 * t) + 'px)' }), 'lin'),
          (async () => { for (let k = 0; k < 2; k++) {
            await S.w(1200); S.txt('.o', N[k]); S.txt('.n', N[k + 1]);
            await S.anim(500, t => { S.css('.o', { top: 10 - 28 * t + 'px', opacity: 1 - t }); S.css('.n', { top: 38 - 28 * t + 'px', opacity: t }); });
            S.css('.o', { top: '10px', opacity: 1 }); S.css('.n', { top: '38px', opacity: 0 }); S.txt('.o', N[k + 1]);
          } })(),
        ]);
        await S.w(600);
      },
    },
    merged: [
      { id: 'rolling-text', ko: '롤링 텍스트', part: 'Vertical news ticker', en: 'Rolling Text / News Ticker',
        aka: ['롤링', '롤링 공지', '실시간 검색어 롤링', '티커', '전광판'],
        find: '공지가 위로 넘어감 한줄 공지 바뀜 실시간 순위 위로 굴러감 흐르는 글자 전광판' },
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide"><div class="rl2"><b>공지</b><div class="vp"><div class="rt2"><span>12/10 새벽 서버 점검 안내</span><span>겨울 시즌 무료 배송 이벤트</span><span>개인정보 처리방침 변경 안내</span><span>12/10 새벽 서버 점검 안내</span></div></div></div><div class="t2 mt12" style="text-align:center">함께하는 회사</div><div class="mqw mt8"><div class="mq2">' + ('<span class="lg">▲ Vertex</span><span class="lg">● Orbit</span><span class="lg">■ Quadra</span><span class="lg">✦ Nova</span><span class="lg">◆ Prism</span>').repeat(2) + '</div></div></div>',
      css: '$ .mqw{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent);mask-image:linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent)}' +
        '$ .mq2{display:flex;width:max-content;animation:mq2 12s linear infinite}$ .mqw.ps .mq2{animation-play-state:paused}@keyframes mq2{to{transform:translateX(-50%)}}' +
        '$ .lg{padding:8px 14px;font-size:13px;font-weight:800;color:#8b95a1;white-space:nowrap;transition:color .2s}$ .mqw.ps .lg{color:#4e5968}' +
        '$ .rl2{display:flex;align-items:center;gap:8px;background:var(--bg2);border-radius:9px;padding:0 10px;height:30px;font-size:11px}$ .rl2 b{color:var(--b);font-size:10.5px;flex:none}' +
        '$ .vp{height:18px;overflow:hidden;flex:1}$ .rt2 span{display:block;height:18px;line-height:18px;white-space:nowrap}',
      init: S => {
        S.ti = 0;
        S.tick = async () => { const i = ++S.ti; await S.anim(400, t => S.css('.rt2', { transform: 'translateY(' + (-18 * (i - 1 + t)) + 'px)' })); if (i === 3) { S.ti = 0; S.css('.rt2', { transform: 'none' }); } };
      },
      play: async S => {
        await S.w(900); await S.tick();
        await S.w(600); await S.to('.mqw'); S.on('.mqw', 'ps'); await S.w(1300); S.off('.mqw', 'ps');
        await S.toXY(30, 10, 500); S.hide(); await S.tick();
        await S.w(1000); await S.tick(); await S.w(300);
      },
    },
  });
})();
