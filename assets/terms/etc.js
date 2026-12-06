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
    id: 'search-bar', ko: '검색창', en: 'Search Bar',
    ai: 'Search bar',
    desc: '돋보기 아이콘이 있는 검색어 입력칸',
    aka: ['서치 바', '검색 필드', '검색 박스', '서치 인풋'],
    find: '돋보기 검색 칸 찾기 입력 지우기 x 버튼',
    more: '찾을 단어를 입력하는 칸. 왼쪽에 돋보기 아이콘\n## 사용\n- 내용이 많아 둘러보기만으로 찾기 어려운 서비스\n## 효과\n- 빠른 도달: 메뉴를 여러 번 누르지 않고 바로 찾음\n- 결과 이해: 결과 안의 검색어를 색으로 칠해(search term highlighting) 왜 이 결과가 나왔는지 앎\n## 구현\n- 글자가 있으면 오른쪽에 지우기(X) → [[password-toggle|보기 토글과 지우기 버튼]]\n- 칸이 비어 있으면 최근 검색어\n- 입력하는 동안 추천어 목록 → [[autocomplete|자동완성]]\n## 대안\n- [[command-palette|커맨드 팔레트]]: 내용이 아니라 기능을 찾을 때\n- [[filter-chip|필터 칩]]: 정해진 조건으로 거를 때',
    ask: '상단에 둥근 search bar를 넣어 줘. 글자를 입력하면 오른쪽에 지우기(X) 버튼을 보여 줘. 검색 결과에서는 검색어를 연노랑 배경으로 칠해 줘(search term highlighting).',
    rel: ['autocomplete', 'command-palette', 'filter-chip'],
    parts: [
      ['.sb > .ic', 'Search icon', '돋보기 아이콘', 0, .5],
      ['.sb', 'Search input', '검색 입력칸', .5, 0],
      ['.cl', 'Clear button', '지우기 버튼', 1, .5],
      ['.rc', 'Recent searches', '최근 검색어', 1, .5],
      ['.rs p:nth-child(1) .k', 'Search term highlighting', '검색어 하이라이트', .5, 0],
    ],
    anat: {
      html: '<div class="sp s1"><div class="fl sb">' + I.search + '<span>아이패드</span><span class="cl">' + I.x + '</span></div></div>' +
        '<div class="sp rc"><span class="cap">최근 검색</span><div class="hstack mt4"><span class="chip">겨울 코트</span><span class="chip">러닝화</span></div></div>' +
        '<div class="sp rs sf"><p><span class="k">아이패드 거치대</span> 알루미늄</p><p>접이식 <span class="k">아이패드 거치대</span></p></div>',
      css: '$ .sp{width:230px}$ .sb{border-radius:19px}$ .sb > .ic{margin:0}$ .cl{margin-left:auto;width:18px;height:18px;border-radius:50%;background:#c4cad1;display:grid;place-items:center}$ .cl .ic{width:11px;height:11px;color:#fff;margin:0}' +
        '$ .sg{margin-top:4px}$ .sg b{font-weight:800}$ .mn.sg span{display:block;line-height:30px}$ .rc{width:auto}$ .rs p{margin:0;padding:9px 12px}$ .rs p+p{border-top:1px solid var(--ln)}$ .k{background:#fff1a8;font-weight:700}',
    },
    merged: [
      { id: 'highlight', ko: '검색어 하이라이트', part: 'Search term highlighting', en: 'Search Highlight',
        aka: ['하이라이트', '키워드 강조', '매칭 강조', '형광펜 표시'],
        find: '검색한 글자 노란색 강조 형광펜 표시 일치하는 부분 굵게' },
    ],
    demo: {
      html: '<div class="scr" style="height:172px"><div class="fld sb">' + I.search + '<span class="tx"></span><span class="ph">무엇을 찾으세요?</span><span class="cl">' + I.x + '</span></div>' +
        '<div class="mt12 rc"><span class="t2">최근 검색</span><div class="hstack mt4"><span class="chip">겨울 코트</span><span class="chip">러닝화</span></div></div>' +
        '<div class="rs mt8"></div></div>',
      css: '$ .sb{border-radius:17px}$ .sb .ic{color:var(--mut);width:15px;height:15px}$ .tx:not(:empty)+.ph{display:none}' +
        '$ .cl{margin-left:auto;width:18px;height:18px;border-radius:50%;background:#c4cad1;color:#fff;display:grid;place-items:center;opacity:0;transform:scale(.5);transition:all .2s}$ .cl .ic{width:11px;height:11px;color:#fff;stroke-width:3}$ .cl.on{opacity:1;transform:none}' +
        '$ .sg{position:absolute;left:16px;right:16px;top:54px;background:#fff;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.1),0 0 0 1px rgba(0,0,0,.04);padding:4px;opacity:0;transform:translateY(-4px);transition:all .2s;pointer-events:none;z-index:2}$ .sg.on{opacity:1;transform:none;pointer-events:auto}' +
        '$ .sg span{display:block;padding:6px 8px;border-radius:7px;color:#4e5968}$ .sg b{color:var(--ink)}$ .sg span.sel{background:var(--bg2)}' +
        '$ .rs{display:none}$ .scr.res .rc{display:none}$ .scr.res .rs{display:block}$ .rs p{margin:0;padding:6px 2px;border-bottom:1px solid var(--ln);font-size:11.5px}$ .k{border-radius:3px;transition:background .4s,box-shadow .4s}$ .rs.on .k{background:#ffe066;box-shadow:0 0 0 2px #ffe066;font-weight:700}',
      init: S => {
        S.res = q => { S.q('.rs').innerHTML = [q + ' 알루미늄', '접이식 ' + q, q + ' 침대용'].map(t => '<p>' + t.replace(q, '<span class="k">' + q + '</span>') + '</p>').join(''); };
        S.res('아이패드 거치대');
      },
      play: async S => {
        await S.tap('.sb');
        S.on('.sb'); S.on('.tx', 'caret');
        await S.w(300);
        S.on('.cl');
        await S.type('.tx', '아이패드 거치대', 120);
        await S.w(400);
        S.on('.scr', 'res'); await S.w(300); S.on('.rs');
        await S.w(1500);
        await S.tap('.cl');
        S.txt('.tx', ''); S.off('.cl'); S.off('.rs'); S.off('.scr', 'res');
        await S.w(600);
        S.off('.sb'); S.off('.tx', 'caret'); S.hide();
      },
    },
  });

  T(N, {
    id: 'autocomplete', ko: '자동완성', en: 'Autocomplete',
    ai: 'Autocomplete',
    desc: '입력하는 동안 칸 아래에 추천 검색어 목록이 뜸',
    aka: ['오토컴플리트', '추천 검색어', '검색어 제안', '타입어헤드', 'Typeahead', '콤보박스', 'Combobox'],
    find: '입력하면 아래 추천 목록 검색어 추천 연관 검색어 미리 보여줌',
    more: '사용자가 입력하는 동안, 입력한 글자로 시작하거나 그 글자를 포함한 값을 칸 아래에 추천하는 목록\n## 사용\n- [[search-bar|검색창]], 주소·도시 입력처럼 가능한 값이 많지만 정해져 있는 칸\n- 두 글자쯤 입력한 뒤부터\n## 효과\n- 입력 줄이기: 끝까지 치지 않고 골라서 넣음\n- 오타 방지: 맞는 철자의 값을 고름\n- 탐색 도움: 사람들이 많이 찾는 말을 알려 줌\n## 구현\n- 입력한 글자와 같은 부분은 굵게\n- 위·아래 방향키로 고르고 Enter로 확정, Esc로 닫음\n- 목록은 5~8개까지\n## 대안\n- [[select|드롭다운과 피커]]: 보기가 적어 다 보여 줘도 될 때',
    ask: '검색창에 autocomplete를 넣어 줘. 두 글자 이상 입력하면 추천 검색어를 최대 5개 보여 주고, 입력한 부분은 굵게 표시해 줘. 방향키로 고를 수 있게 해 줘.',
    rel: ['search-bar', 'select', 'command-palette'],
    parts: [
      ['.sb', 'Input', '입력칸', .5, 0],
      ['.sg', 'Suggestion list', '추천 목록', 1, .5],
      ['.sg span:nth-child(2)', 'Highlighted suggestion', '고른 추천어', 1, .5],
      ['.sg span:nth-child(1) b', 'Matched text', '일치한 글자', 0, .5],
    ],
    anat: {
      html: '<div class="sp"><div class="fl sb">' + I.search + '<span>아이</span></div>' +
        '<div class="sg sf mn"><span><b>아이</b>폰 케이스</span><span class="sel"><b>아이</b>패드 거치대</span><span><b>아이</b>스크림 메이커</span></div></div>',
      css: '$ .sp{width:230px}$ .sb{border-radius:19px}$ .sb > .ic{margin:0}$ .sg{margin-top:4px}$ .sg b{font-weight:800}$ .mn.sg span{display:block;line-height:30px;padding:0 8px;border-radius:6px}$ .sg .sel{background:var(--bg2)}',
    },
    demo: {
      html: '<div class="scr" style="height:172px"><div class="fld sb">' + I.search + '<span class="tx"></span><span class="ph">무엇을 찾으세요?</span></div>' +
        '<div class="sg"><span><b>아이</b>폰 케이스</span><span><b>아이</b>패드 거치대</span><span><b>아이</b>스크림 메이커</span></div></div>',
      css: '$ .sb{border-radius:17px}$ .sb .ic{color:var(--mut);width:15px;height:15px}$ .tx:not(:empty)+.ph{display:none}' +
        '$ .sg{position:absolute;left:16px;right:16px;top:54px;background:#fff;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.1),0 0 0 1px rgba(0,0,0,.04);padding:4px;opacity:0;transform:translateY(-4px);transition:all .2s;pointer-events:none;z-index:2}$ .sg.on{opacity:1;transform:none;pointer-events:auto}' +
        '$ .sg span{display:block;padding:6px 8px;border-radius:7px;color:#4e5968}$ .sg b{color:var(--ink)}$ .sg span.sel{background:var(--bg2)}',
      play: async S => {
        await S.tap('.sb');
        S.on('.sb'); S.on('.tx', 'caret');
        await S.type('.tx', '아이', 250);
        S.on('.sg');
        await S.w(700);
        for (const n of [1, 2]) { S.off('.sg span', 'sel'); S.on('.sg span:nth-child(' + n + ')', 'sel'); await S.w(500); }
        await S.tap('.sg span:nth-child(2)');
        S.txt('.tx', '아이패드 거치대'); S.off('.sg'); S.off('.sg span', 'sel');
        await S.w(1000);
        S.txt('.tx', ''); S.off('.sb'); S.off('.tx', 'caret'); S.hide();
      },
    },
  });

  T(N, {
    id: 'tag-input', ko: '태그 입력', en: 'Tag Input / Chip Input',
    ai: 'Tag input',
    desc: '입력한 단어가 엔터를 치면 칩으로 바뀌는 입력칸',
    aka: ['칩 입력', '해시태그 입력', '토큰 필드', '멀티 셀렉트 입력'],
    find: '엔터 치면 태그로 변함 해시태그 여러 키워드 입력 x 눌러 삭제',
    more: '단어를 입력하고 Enter를 누르면 칩으로 바뀌어, 한 칸에 여러 값을 받는 입력칸\n## 사용\n- 개수가 정해지지 않은 짧은 값(예: 해시태그, 받는 사람 이메일, 관심사)\n## 효과\n- 값 구분: 각 값이 칩으로 나뉘어 하나씩 확인·삭제\n## 구현\n- 칩의 X 또는 빈 칸에서 지우기 키로 마지막 칩 삭제\n- 쉼표 입력도 Enter처럼 처리하기도 함\n## 대안\n- [[select|드롭다운과 피커]](multi-select): 정해진 목록에서만 고를 때\n- [[tag|태그]]: 칩을 보여 주기만 할 때',
    ask: '게시글 태그 입력칸을 tag input으로 바꿔 줘. 단어를 입력하고 Enter를 누르면 칩으로 바꿔 줘. 칩의 X를 누르면 지워 줘.',
    rel: ['tag', 'text-field', 'search-bar'],
    parts: [
      ['.ti', 'Tag input', '태그 입력칸', 1, .5],
      ['.ti .chip:nth-child(1)', 'Tag chip', '태그', .5, 1],
      ['.ti .chip:nth-child(2) i', 'Remove button', '지우기 버튼', .5, 0],
    ],
    anat: {
      side: { 2: 't' },
      html: '<div class="sp"><span class="lb">태그</span><div class="ti"><span class="chip">여행<i>' + I.x + '</i></span><span class="chip">제주<i>' + I.x + '</i></span><span class="caret">맛집</span></div></div>',
      css: '$ .sp{width:240px}$ .ti{display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-height:42px;padding:7px;border:1.5px solid var(--b);border-radius:8px;background:#fff}' +
        '$ .chip i{display:grid;place-items:center}$ .chip .ic{width:11px;height:11px}',
      // 글자를 치고 엔터를 누르면 태그 칩이 된다. ×를 누르면 그 태그가 지워진다
      init: S => S.txt('.caret', ''),
      play: async S => {
        await S.tap('.ti', { x: .85, nopress: true });
        await S.type('.caret', '맛집', 160); await S.w(400);
        const c = document.createElement('span'); c.className = 'chip'; c.innerHTML = '맛집<i>' + I.x + '</i>';
        S.q('.ti').insertBefore(c, S.q('.caret')); S.txt('.caret', ''); await S.w(800);
        await S.tap('.ti .chip:nth-child(2) i'); S.q('.ti .chip:nth-child(2)').remove(); await S.w(900); S.hide();
      },
    },
    demo: {
      html: '<div class="scr">' + lab('태그') + '<div class="ti"><span class="chip c">여행<i>' + I.x + '</i></span><span class="tx caret"></span></div><div class="kb2"><kbd>Enter ↵</kbd></div></div>',
      css: BASE + '$ .ti{min-height:38px;border-radius:10px;box-shadow:inset 0 0 0 1.5px var(--b);padding:6px;display:flex;flex-wrap:wrap;gap:4px;align-items:center}' +
        '$ .c{background:var(--b2);color:var(--b);padding:0 6px 0 9px;animation:tiIn .25s}$ .c i{display:grid;place-items:center}$ .c .ic{width:11px;height:11px;stroke-width:3}@keyframes tiIn{from{transform:scale(.6);opacity:0}}' +
        '$ .c.rm{transform:scale(.5);opacity:0;transition:all .2s}' +
        '$ .kb2{margin-top:10px;text-align:right}$ kbd{font:700 10px/1 inherit;background:#fff;border-radius:6px;padding:5px 8px;box-shadow:0 2px 0 #c9ced6,0 0 0 1px #d1d6db;opacity:0;transition:all .1s;display:inline-block}$ kbd.on{opacity:1}$ kbd.p{transform:translateY(2px);box-shadow:0 0 0 #c9ced6,0 0 0 1px #d1d6db}',
      play: async S => {
        const ti = S.q('.ti');
        for (const w of ['카페', '제주도']) {
          await S.type('.tx', w, 170);
          S.on('kbd'); await S.w(250); S.on('kbd', 'p'); await S.w(150); S.off('kbd', 'p');
          const c = document.createElement('span');
          c.className = 'chip c'; c.innerHTML = w + '<i>' + I.x + '</i>';
          ti.insertBefore(c, S.q('.tx')); S.txt('.tx', '');
          await S.w(300); S.off('kbd'); await S.w(300);
        }
        await S.tap('.c:nth-child(2) i');
        S.on('.c:nth-child(2)', 'rm');
        await S.w(250); S.q('.c:nth-child(2)').remove();
        await S.w(600); S.hide();
      },
    },
  });

  T(N, {
    id: 'sign-in-form', ko: '로그인 폼', en: 'Sign-in Form',
    ai: 'Sign-in form',
    desc: '이메일과 비밀번호, 소셜 로그인 버튼으로 이루어진 로그인 화면',
    aka: ['로그인 화면', '로그인 창', '로그인 페이지', 'Login Form', 'Sign In Page'],
    find: '이메일 비밀번호 로그인 버튼 구글로 계속하기 또는 회원가입 링크 로그인 화면',
    more: '아이디와 비밀번호로 사용자를 확인하는 폼\n## 사용\n- 로그인 화면. 위에서 아래로: 소셜 로그인 버튼, ‘또는’ [[divider|구분선]], 이메일·비밀번호 칸, 로그인 버튼, 비밀번호 찾기·회원가입 링크\n## 효과\n- 빠른 로그인: 소셜 로그인으로 입력을 줄임\n- 실수 줄이기: 비밀번호 [[password-toggle|보기 토글]]로 오타 확인\n## 구현\n- 비밀번호는 ●로 가림 → [[otp|비밀번호와 OTP]]\n- 브라우저 자동 완성이 되게 칸 종류를 지정(autocomplete="email", "current-password")\n- 틀리면 어느 칸이 틀렸는지보다 ‘이메일 또는 비밀번호가 맞지 않음’으로 알림(보안)\n## 대안\n- 비밀번호 없는 로그인(이메일 링크, 패스키)',
    ask: '로그인 화면을 sign-in form으로 만들어 줘. 맨 위에 ‘Google로 계속하기’ 버튼을 넣어 줘. 그 아래에 ‘또는’ 구분선, 이메일과 비밀번호 칸, 로그인 버튼을 차례로 넣어 줘. 비밀번호 칸 오른쪽에는 password visibility toggle(눈 아이콘)을 넣어 줘. 맨 아래에 회원가입 링크를 넣어 줘.',
    rel: ['text-field', 'validation', 'otp'],
    parts: [
      ['.so', 'Social sign-in button', '소셜 로그인', 1, .5],
      ['.or', 'Divider', '구분선', 1, .5],
      ['.f1', 'Email field', '이메일 칸', 0, .5],
      ['.f2', 'Password field', '비밀번호 칸', 0, .5],
      ['.ey', 'Password visibility toggle', '비밀번호 보기 토글', 1, .5],
      ['.go', 'Submit button', '로그인 버튼', 1, .5],
      ['.ft2 a', 'Sign-up link', '회원가입 링크', 1, .5],
    ],
    anat: {
      side: { 6: 'r' },
      html: '<div class="sp"><b class="tt">로그인</b><div class="so"><i class="g">G</i>Google로 계속하기</div><div class="or"><span>또는</span></div>' +
        '<div class="fl f1"><span class="ph">이메일</span></div><div class="fl f2"><span class="ph">비밀번호</span><span class="ey">' + I.eye + '</span></div>' +
        '<span class="btn full go">로그인</span><div class="ft2">계정이 없나요? <a>회원가입</a></div></div>',
      css: '$ .sp{width:220px;display:flex;flex-direction:column;gap:8px}$ .tt{text-align:center;font-size:15px}$ .so{display:flex;align-items:center;justify-content:center;gap:8px;height:38px;border:1px solid #d1d6db;border-radius:8px;background:#fff;font-weight:600}' +
        '$ .g{font-style:normal;font-weight:800;color:#4285f4}$ .or{display:flex;align-items:center;gap:8px;font-size:11px;color:var(--mut)}$ .or::before,$ .or::after{content:"";flex:1;height:1px;background:#d1d6db}' +
        '$ .ey{margin-left:auto}$ .go{height:38px;border-radius:8px}$ .ft2{text-align:center;font-size:12px;color:var(--mut)}$ .ft2 a{color:var(--b);font-weight:700}',
    },
    demo: {
      html: '<div class="scr" style="width:220px;padding:12px"><div class="t1" style="text-align:center">로그인</div>' +
        '<div class="so mt8"><i class="g">G</i>Google로 계속하기</div><div class="or"><span>또는</span></div>' +
        '<div class="fld f1"><span class="v1 ph">이메일</span></div><div class="fld f2 mt4"><span class="v2 ph">비밀번호</span><span class="ey">' + I.eye + '</span></div>' +
        '<div class="btn full go mt8">로그인</div><div class="ft2">계정이 없나요? <a>회원가입</a></div></div>',
      css: '$ .so{display:flex;align-items:center;justify-content:center;gap:6px;height:30px;border-radius:9px;box-shadow:inset 0 0 0 1.5px var(--ln);font-size:11px;font-weight:700}$ .g{font-style:normal;font-weight:800;color:#4285f4}' +
        '$ .or{display:flex;align-items:center;gap:8px;margin:8px 0;font-size:9.5px;color:var(--mut)}$ .or::before,$ .or::after{content:"";flex:1;height:1px;background:var(--ln)}' +
        '$ .fld{height:30px;font-size:11px}$ .ey{margin-left:auto;display:grid;place-items:center;color:var(--mut)}$ .ey .ic{width:13px;height:13px}$ .go{height:30px}$ .ft2{text-align:center;font-size:9.5px;color:var(--mut);margin-top:7px}$ .ft2 a{color:var(--b);font-weight:700}',
      play: async S => {
        await S.tap('.f1'); S.on('.f1'); S.off('.v1', 'ph'); S.txt('.v1', '');
        await S.type('.v1', 'hong@example.com', 45);
        await S.tap('.f2'); S.off('.f1'); S.on('.f2'); S.off('.v2', 'ph'); S.txt('.v2', '');
        await S.type('.v2', '••••••••', 70);
        await S.w(300);
        await S.tap('.ey');
        S.txt('.v2', 'sky2026!'); S.q('.ey').innerHTML = I.eyeOff;
        await S.w(1100);
        await S.tap('.ey');
        S.txt('.v2', '••••••••'); S.q('.ey').innerHTML = I.eye;
        await S.w(300);
        await S.tap('.go'); S.off('.f2');
        S.q('.go').innerHTML = '<i class="spin"></i>';
        await S.w(1000);
        S.q('.go').textContent = '로그인'; S.txt('.v1', '이메일'); S.on('.v1', 'ph'); S.txt('.v2', '비밀번호'); S.on('.v2', 'ph');
        S.hide();
      },
    },
  });

  T(N, {
    id: 'date-picker', ko: '날짜 선택', en: 'Date Picker / Calendar',
    ai: 'Date picker',
    desc: '날짜 칸을 누르면 달력이 열려 날짜를 고르는 입력',
    aka: ['데이트 피커', '날짜 선택기', '캘린더 피커', '달력 선택', 'Date range picker', '기간 선택'],
    find: '달력 날짜 고르기 캘린더 팝업 예약 날짜 선택 기간 시작일 종료일',
    more: '날짜 칸을 누르면 달력이 열리고, 달력에서 날짜를 눌러 고르는 입력\n## 사용\n- 요일과 주가 중요한 가까운 날짜(예: 예약, 배송일, 일정)\n- 시작일·종료일을 함께 고르면 date range picker(예: 숙소 체크인·체크아웃)\n## 효과\n- 형식 오류 방지: 날짜 형식을 몰라도 됨\n- 맥락 제공: 요일, 주말, 오늘과의 거리를 함께 봄\n## 구현\n- 오늘 날짜 표시, 고를 수 없는 날짜는 흐리게\n- 화살표로 달 이동\n- 생년월일처럼 먼 날짜는 달력보다 직접 입력이 빠름\n## 대안\n- [[time-picker|시간 선택]]: 시간을 고를 때\n- [[select|드롭다운과 피커]]: 연·월만 고를 때',
    ask: '예약 날짜 칸을 누르면 date picker를 열어 줘. 오늘 이전 날짜는 흐리게 하고 고를 수 없게 해 줘.',
    rel: ['time-picker', 'select', 'text-field', 'bottom-sheet'],
    parts: [
      ['.dp', 'Date input', '날짜 입력칸', 0, .5],
      ['.cal .mh', 'Month navigation', '월 이동', 0, .5],
      ['.cal', 'Calendar', '달력', 0, .75],
      ['.td', 'Today', '오늘', 1, .5],
    ],
    anat: {
      html: '<div class="sp"><div class="fl dp on">' + I.cal + '<span>2026. 12. 24</span></div>' +
        '<div class="cal sf"><div class="mh">' + I.chevL + '<b>2026년 12월</b>' + I.chevR + '</div><div class="g">' +
        ['일', '월', '화', '수', '목', '금', '토'].map(d => '<i class="wd">' + d + '</i>').join('') + '<i></i><i></i>' +
        Array.from({ length: 31 }, (_, k) => '<i' + (k === 4 ? ' class="td"' : k === 23 ? ' class="sel"' : '') + '>' + (k + 1) + '</i>').join('') + '</div></div></div>',
      css: '$ .dp .ic{margin:0;color:var(--b)}$ .cal{margin-top:4px;width:224px;padding:8px}$ .mh{display:flex;align-items:center;justify-content:space-between;padding:2px 4px 6px}$ .mh .ic{width:15px;height:15px;color:var(--mut)}' +
        '$ .g{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:11.5px}$ .g i{font-style:normal;line-height:26px;border-radius:50%}$ .g .wd{color:var(--mut);font-size:10.5px}$ .g .td{box-shadow:inset 0 0 0 1px var(--ink);font-weight:700}$ .g .sel{background:var(--b);color:#fff;font-weight:700}' +
        '$ .tf{display:flex;align-items:center;gap:2px;height:38px;padding:0 8px;border:1.5px solid var(--b);border-radius:8px;background:#fff;font-size:14px}$ .tf span{padding:2px 4px;border-radius:4px}$ .tf .hh{background:var(--b2);color:var(--b);font-weight:700}$ .tf em{font-style:normal}' +
        '$ .wp{display:flex;width:170px;height:114px;padding:0 6px;border:1px solid #d1d6db;border-radius:10px;background:#fff;overflow:hidden}$ .wp div{flex:1;display:flex;flex-direction:column;justify-content:center;text-align:center}$ .wp span{line-height:34px;color:#b0b8c1}$ .wp span:nth-child(2){color:var(--ink);font-weight:700}' +
        '$ .band{position:absolute;left:6px;right:6px;top:40px;height:34px;border-radius:7px;background:var(--bg2)}$ .wp div{position:relative}' +
        '$ .dial{width:124px;height:124px;border-radius:50%;background:#fff;border:1px solid #d1d6db}$ .dial span{position:absolute;font-weight:600;font-size:12px;transform:translate(-50%,-50%)}' +
        '$ .n0{left:50%;top:14px}$ .n1{left:calc(100% - 14px);top:50%}$ .n2{left:50%;top:calc(100% - 14px)}$ .n3{left:14px;top:50%}' +
        '$ .hand{position:absolute;left:50%;top:calc(50% - 1px);width:40px;height:2px;background:var(--b)}$ .g i:not(.wd):not(:empty),$ .mh .ic,$ .tf span{cursor:pointer}$ .wp div,$ .dial{cursor:grab;touch-action:none}$ .ctr{position:absolute;left:calc(50% - 4px);top:calc(50% - 4px);width:8px;height:8px;border-radius:50%;background:var(--b)}',
      // 날짜를 누르면 고른 날이 바뀐다. 화살표로 달을 넘긴다
      live: (root, api) => {
        const cal = root.querySelector('.cal'), g = cal.querySelector('.g'), dp = root.querySelector('.dp span'), mh = cal.querySelector('.mh b');
        let y = 2026, m = 11, sel = 24;
        const draw = () => {
          const first = new Date(y, m, 1).getDay(), n = new Date(y, m + 1, 0).getDate();
          g.innerHTML = ['일', '월', '화', '수', '목', '금', '토'].map(d => '<i class="wd">' + d + '</i>').join('') + '<i></i>'.repeat(first) +
            Array.from({ length: n }, (_, k) => '<i' + (y === 2026 && m === 11 && k === 4 ? ' class="td"' : '') + (k + 1 === sel ? ' class="sel"' : '') + '>' + (k + 1) + '</i>').join('');
          mh.textContent = y + '년 ' + (m + 1) + '월';
        };
        cal.addEventListener('click', e => {
          const nav = e.target.closest('.mh .ic');
          if (nav) { m += nav === cal.querySelector('.mh .ic') ? -1 : 1; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } sel = 0; draw(); return; }
          const d = e.target.closest('.g i');
          if (!d || d.classList.contains('wd') || !d.textContent) return;
          sel = +d.textContent; draw(); dp.textContent = y + '. ' + (m + 1) + '. ' + sel;
        });
      },
    },
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="height:236px"><div class="fr2"><div class="c-d">' + lab('체크인 날짜') + '<div class="fld dp">' + I.cal + '<span class="vl ph">날짜 선택</span></div></div>' +
        '<div class="c-t">' + lab('시간') + '<div class="tf"><span class="sg"></span><span class="cl2">:</span><span class="sg"></span><span class="sg ap"></span><svg class="ic ck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></div></div></div>' +
        '<div class="pop cal"><div class="between t3"><span>' + I.chevL + '</span>2026년 12월<span>' + I.chevR + '</span></div><div class="g"></div></div>' +
        '<div class="pop tp"><div class="wp"><i class="band"></i><div class="wc"><div class="cv"></div></div><div class="wc"><div class="cv"></div></div><div class="wc"><div class="cv"></div></div></div><div class="dial"><i class="hand"></i><i class="ctr"></i></div></div></div>',
      css: BASE + '$ .c-t,$ .tp{display:none!important}$ .fr2{display:flex;gap:10px}$ .c-d{flex:1;min-width:0}$ .c-t{flex:1.15;min-width:0}$ .dp .ic{width:14px;height:14px;color:var(--mut)}$ .vl{white-space:nowrap;overflow:hidden}$ .vl.v{color:var(--ink);font-weight:600}' +
        '$ .tf{display:flex;align-items:center;gap:1px;height:38px;padding:0 8px;border-radius:10px;box-shadow:inset 0 0 0 1.5px var(--ln);font-size:14px;font-weight:700;font-variant-numeric:tabular-nums}' +
        '$ .tf .ck{margin-left:auto;width:15px;height:15px;color:var(--mut);flex:none}$ .sg{padding:2px 2px;border-radius:4px;white-space:nowrap;transition:background .15s}$ .sg.ap{font-size:11px;margin-left:4px}$ .sg.on{background:var(--b);color:#fff}$ .cl2{color:var(--mut)}$ .tf.on{box-shadow:inset 0 0 0 1.5px var(--b)}' +
        '$ .pop{position:absolute;left:14px;right:14px;top:78px;background:#fff;border-radius:12px;padding:8px;box-shadow:0 10px 26px rgba(0,0,0,.16),0 0 0 1px rgba(0,0,0,.04);opacity:0;transform:translateY(-6px);transition:all .2s;pointer-events:none}$ .pop.on{opacity:1;transform:none;pointer-events:auto}' +
        '$ .cal{right:120px}$ .cal .t3{font-size:11px}$ .cal .t3 .ic{width:12px;height:12px}' +
        '$ .g{display:grid;grid-template-columns:repeat(7,1fr);gap:1px;margin-top:4px;text-align:center;font-size:9px}$ .g span{height:16px;line-height:16px;border-radius:5px;transition:all .15s}$ .g .ps{color:#c4cad1}$ .g .sel{background:var(--b);color:#fff;font-weight:700}$ .g .td{color:var(--b);font-weight:800}' +
        '$ .tp{display:flex;gap:10px;align-items:center}' +
        '$ .wp{position:relative;flex:1;display:flex;height:110px;overflow:hidden;-webkit-mask:linear-gradient(transparent,#000 30%,#000 70%,transparent);mask:linear-gradient(transparent,#000 30%,#000 70%,transparent)}' +
        '$ .band{position:absolute;left:0;right:0;top:44px;height:22px;background:var(--bg2);border-radius:7px}' +
        '$ .wc{flex:1;position:relative;touch-action:none;cursor:ns-resize}$ .cv{position:absolute;left:0;right:0;top:44px}$ .cv span{display:block;height:22px;line-height:22px;text-align:center;font-size:13px;font-weight:600}' +
        '$ .dial{position:relative;width:110px;height:110px;flex:none;border-radius:50%;background:var(--bg2);touch-action:none}$ .n{position:absolute;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;display:grid;place-items:center;font-size:9.5px;font-weight:600;z-index:2;transition:background .15s,color .15s}$ .n.on{background:var(--b);color:#fff}' +
        '$ .hand{position:absolute;left:50%;top:50%;width:2px;height:40px;margin-left:-1px;background:var(--b);transform-origin:50% 0;z-index:1;transition:transform .2s}$ .ctr{position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:var(--b)}',
      init: S => {
        let h = '';
        for (let i = 0; i < 2; i++) h += '<span></span>';
        for (let d = 1; d <= 28; d++) h += '<span class="' + (d < 4 ? 'ps' : d === 4 ? 'td' : '') + '" data-d="' + d + '">' + d + '</span>';
        S.q('.g').innerHTML = h;
        const cols = [['오전', '오후'], Array.from({ length: 12 }, (_, i) => String(i + 1)), Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, '0'))];
        S.qa('.cv').forEach((c, i) => c.innerHTML = cols[i].map(v => '<span>' + v + '</span>').join(''));
        let n = '';
        for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2; n += '<span class="n" data-v="' + i + '" style="left:' + (55 + 40 * Math.sin(a)) + 'px;top:' + (55 - 40 * Math.cos(a)) + 'px"></span>'; }
        S.q('.dial').insertAdjacentHTML('beforeend', n);
        S.t = { ap: 0, h: 9, m: 6 }; S.dm = 'h';
        S.wheelAt = (i, p) => { S.qa('.cv')[i].style.transform = 'translateY(' + (-22 * p) + 'px)'; };
        S.handAt = v => { S.q('.hand').style.transform = 'rotate(' + (180 + v / 12 * 360) + 'deg)'; };
        S.draw = () => {
          const sg = S.qa('.sg'), t = S.t;
          sg[0].textContent = String(t.h).padStart(2, '0'); sg[1].textContent = String(t.m * 5).padStart(2, '0'); sg[2].textContent = t.ap ? '오후' : '오전';
          [t.ap, t.h - 1, t.m].forEach((p, i) => S.wheelAt(i, p));
          const v = S.dm === 'h' ? t.h : (t.m || 12);
          S.qa('.n').forEach(e => { e.textContent = S.dm === 'h' ? e.dataset.v : String((+e.dataset.v % 12) * 5).padStart(2, '0'); e.classList.toggle('on', +e.dataset.v === v); });
          S.handAt(v);
        };
        S.draw();
      },
      play: async S => {
        await S.tap('.dp');
        S.on('.dp'); S.on('.cal');
        await S.w(500);
        await S.tap('[data-d="18"]');
        S.on('[data-d="18"]', 'sel');
        await S.w(300);
        S.txt('.vl', '12. 18 (금)'); S.off('.vl', 'ph'); S.on('.vl', 'v');
        S.off('.cal'); S.off('.dp');
        await S.w(1300);
        S.off('.g span', 'sel'); S.txt('.vl', '날짜 선택'); S.on('.vl', 'ph'); S.off('.vl', 'v'); S.hide();
      },
    },
  });

  T(N, {
    id: 'time-picker', ko: '시간 선택', en: 'Time Picker',
    ai: 'Time picker',
    desc: '시간 칸, 휠, 시계 다이얼로 시와 분을 고르는 입력',
    aka: ['타임 피커', '시간 선택기', '시간 고르기'],
    find: '시간 고르기 시 분 오전 오후 알람 시간 설정 예약 시간',
    more: '시와 분, 오전·오후를 고르는 입력\n## 사용\n- segmented time input: 시·분·오전/오후 칸. 숫자나 위·아래 화살표 키로. 키보드가 빠른 데스크톱\n- wheel picker: 여러 열을 위아래로 굴려 가운데 줄의 값을 고름. iOS 알람\n- clock dial: 원판의 숫자를 누르거나 바늘을 끎. 시를 고르면 분으로 넘어감. Android Material\n## 효과\n- 형식 오류 방지: ‘3시 30분’, ‘15:30’ 같은 형식을 몰라도 됨\n- 범위 제한: 고를 수 있는 시간만 보여 줌(예: 5분 단위, 영업시간)\n## 구현\n- 분은 필요한 단위(1·5·15분)로만\n- 시간대가 중요하면 옆에 시간대 표시\n## 대안\n- [[date-picker|날짜 선택]]: 날짜를 고를 때\n- [[select|드롭다운과 피커]]: ‘오전 10시, 오후 2시’처럼 보기가 몇 개뿐일 때',
    ask: '예약 시간을 segmented time input으로 만들고 분은 5분 단위로 해 줘. 모바일에서는 iOS 스타일 wheel picker로 시간을 고르게 해 줘.',
    rel: ['date-picker', 'select', 'bottom-sheet'],
    parts: [
      ['.tf', 'Segmented time input', '시간 입력 필드', 1, .5],
      ['.tf .hh', 'Hour segment', '시 칸', .5, 0],
      ['.wp', 'Wheel picker', '휠 피커', 1, .5],
      ['.dial', 'Clock dial', '시계 다이얼', 0, .5],
      ['.hand', 'Clock hand', '바늘', .7, .5],
    ],
    anat: {
      cols: [['시간 입력', 'Time field', ['.sp:nth-child(1)']], ['휠 피커', 'Wheel picker', ['.wp']], ['시계 다이얼', 'Clock dial time picker', ['.dial']]],
      side: { 4: 'b' },
      html: '<div class="sp"><div class="tf"><span>오후</span><span class="hh">03</span><em>:</em><span>30</span></div></div>' +
        '<div class="sp wp"><i class="band"></i>' + [['오전', '오후', '&nbsp;'], ['02', '03', '04'], ['25', '30', '35']].map(c => '<div>' + c.map(v => '<span>' + v + '</span>').join('') + '</div>').join('') + '</div>' +
        '<div class="sp dial">' + ['12', '3', '6', '9'].map((n, k) => '<span class="n' + k + '">' + n + '</span>').join('') + '<i class="hand"></i><i class="ctr"></i></div>',
      css: '$ .dp .ic{margin:0;color:var(--b)}$ .cal{margin-top:4px;width:224px;padding:8px}$ .mh{display:flex;align-items:center;justify-content:space-between;padding:2px 4px 6px}$ .mh .ic{width:15px;height:15px;color:var(--mut)}' +
        '$ .g{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:11.5px}$ .g i{font-style:normal;line-height:26px;border-radius:50%}$ .g .wd{color:var(--mut);font-size:10.5px}$ .g .td{box-shadow:inset 0 0 0 1px var(--ink);font-weight:700}$ .g .sel{background:var(--b);color:#fff;font-weight:700}' +
        '$ .tf{display:flex;align-items:center;gap:2px;height:38px;padding:0 8px;border:1.5px solid var(--b);border-radius:8px;background:#fff;font-size:14px}$ .tf span{padding:2px 4px;border-radius:4px}$ .tf .hh{background:var(--b2);color:var(--b);font-weight:700}$ .tf em{font-style:normal}' +
        '$ .wp{display:flex;width:170px;height:114px;padding:0 6px;border:1px solid #d1d6db;border-radius:10px;background:#fff;overflow:hidden}$ .wp div{flex:1;display:flex;flex-direction:column;justify-content:center;text-align:center}$ .wp span{line-height:34px;color:#b0b8c1}$ .wp span:nth-child(2){color:var(--ink);font-weight:700}' +
        '$ .band{position:absolute;left:6px;right:6px;top:40px;height:34px;border-radius:7px;background:var(--bg2)}$ .wp div{position:relative}' +
        '$ .dial{width:124px;height:124px;border-radius:50%;background:#fff;border:1px solid #d1d6db}$ .dial span{position:absolute;font-weight:600;font-size:12px;transform:translate(-50%,-50%)}' +
        '$ .n0{left:50%;top:14px}$ .n1{left:calc(100% - 14px);top:50%}$ .n2{left:50%;top:calc(100% - 14px)}$ .n3{left:14px;top:50%}' +
        '$ .hand{position:absolute;left:50%;top:calc(50% - 1px);width:40px;height:2px;background:var(--b)}$ .g i:not(.wd):not(:empty),$ .mh .ic,$ .tf span{cursor:pointer}$ .wp div,$ .dial{cursor:grab;touch-action:none}$ .ctr{position:absolute;left:calc(50% - 4px);top:calc(50% - 4px);width:8px;height:8px;border-radius:50%;background:var(--b)}',
      // 칸을 누르면 그 칸을 고른다. 휠은 위아래로, 시계 바늘은 돌려서 끈다
      live: (root, api) => {
        const tf = root.querySelector('.tf');
        tf.addEventListener('click', e => { const s = e.target.closest('span'); if (s) tf.querySelectorAll('span').forEach(x => x.classList.toggle('hh', x === s)); });
        const cols = [['', '오전', '오후', ''], ['', ...Array.from({ length: 12 }, (_, k) => String(k + 1).padStart(2, '0')), ''], ['', ...Array.from({ length: 12 }, (_, k) => String(k * 5).padStart(2, '0')), '']];
        const at = [2, 3, 7];
        root.querySelectorAll('.wp div').forEach((c, n) => {
          const put = i => { at[n] = Math.min(cols[n].length - 2, Math.max(1, i)); c.innerHTML = [-1, 0, 1].map(d => '<span>' + (cols[n][at[n] + d] || '&nbsp;') + '</span>').join(''); };
          let i0 = 0;
          api.drag(c, (dx, dy, e, first) => { if (first) i0 = at[n]; put(i0 - Math.round(dy / 34)); });
        });
        const dial = root.querySelector('.dial'), hand = dial.querySelector('.hand');
        hand.style.transformOrigin = '0 50%';
        api.drag(dial, (dx, dy, e) => {
          const r = dial.getBoundingClientRect(), a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2);
          const h = Math.round(a / (Math.PI / 6));
          hand.style.transform = 'rotate(' + h * 30 + 'deg)';
          tf.querySelector('span:nth-child(2)').textContent = String(((h + 3 + 12) % 12) || 12).padStart(2, '0');
        });
      },
    },
    merged: [
      { id: 'time-field', ko: '시간 입력 필드', part: 'Segmented time input', en: 'Time Field / Segmented Time Input',
        aka: ['시간 입력', '타임 필드', 'Time Input', 'Time Field'],
        find: '시 분 칸 나뉜 시간 입력 숫자 위아래 화살표 오전 오후 입력칸' },
      { id: 'wheel-picker', ko: '휠 피커', part: 'Wheel picker', en: 'Wheel Picker',
        aka: ['드럼 피커', '스크롤 피커', '룰렛 피커', 'iOS 피커'],
        find: '돌려서 고르는 위아래 굴리기 시간 선택 아이폰 알람 시간 룰렛' },
      { id: 'clock-dial', ko: '시계 다이얼', part: 'Clock dial', en: 'Clock Dial Time Picker',
        aka: ['아날로그 시간 선택', '다이얼 피커', '시계형 피커', 'Analog Time Picker', 'Dial Picker'],
        find: '시계 모양 원 숫자 바늘 돌려서 시간 고르기 안드로이드 시간 선택 동그란 시계' },
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="height:236px"><div class="fr2"><div class="c-d">' + lab('체크인 날짜') + '<div class="fld dp">' + I.cal + '<span class="vl ph">날짜 선택</span></div></div>' +
        '<div class="c-t">' + lab('시간') + '<div class="tf"><span class="sg"></span><span class="cl2">:</span><span class="sg"></span><span class="sg ap"></span><svg class="ic ck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></div></div></div>' +
        '<div class="pop cal"><div class="between t3"><span>' + I.chevL + '</span>2026년 12월<span>' + I.chevR + '</span></div><div class="g"></div></div>' +
        '<div class="pop tp"><div class="wp"><i class="band"></i><div class="wc"><div class="cv"></div></div><div class="wc"><div class="cv"></div></div><div class="wc"><div class="cv"></div></div></div><div class="dial"><i class="hand"></i><i class="ctr"></i></div></div></div>',
      css: BASE + '$ .c-d,$ .cal{display:none!important}$ .fr2{display:flex;gap:10px}$ .c-d{flex:1;min-width:0}$ .c-t{flex:1.15;min-width:0}$ .dp .ic{width:14px;height:14px;color:var(--mut)}$ .vl{white-space:nowrap;overflow:hidden}$ .vl.v{color:var(--ink);font-weight:600}' +
        '$ .tf{display:flex;align-items:center;gap:1px;height:38px;padding:0 8px;border-radius:10px;box-shadow:inset 0 0 0 1.5px var(--ln);font-size:14px;font-weight:700;font-variant-numeric:tabular-nums}' +
        '$ .tf .ck{margin-left:auto;width:15px;height:15px;color:var(--mut);flex:none}$ .sg{padding:2px 2px;border-radius:4px;white-space:nowrap;transition:background .15s}$ .sg.ap{font-size:11px;margin-left:4px}$ .sg.on{background:var(--b);color:#fff}$ .cl2{color:var(--mut)}$ .tf.on{box-shadow:inset 0 0 0 1.5px var(--b)}' +
        '$ .pop{position:absolute;left:14px;right:14px;top:78px;background:#fff;border-radius:12px;padding:8px;box-shadow:0 10px 26px rgba(0,0,0,.16),0 0 0 1px rgba(0,0,0,.04);opacity:0;transform:translateY(-6px);transition:all .2s;pointer-events:none}$ .pop.on{opacity:1;transform:none;pointer-events:auto}' +
        '$ .cal{right:120px}$ .cal .t3{font-size:11px}$ .cal .t3 .ic{width:12px;height:12px}' +
        '$ .g{display:grid;grid-template-columns:repeat(7,1fr);gap:1px;margin-top:4px;text-align:center;font-size:9px}$ .g span{height:16px;line-height:16px;border-radius:5px;transition:all .15s}$ .g .ps{color:#c4cad1}$ .g .sel{background:var(--b);color:#fff;font-weight:700}$ .g .td{color:var(--b);font-weight:800}' +
        '$ .tp{display:flex;gap:10px;align-items:center}' +
        '$ .wp{position:relative;flex:1;display:flex;height:110px;overflow:hidden;-webkit-mask:linear-gradient(transparent,#000 30%,#000 70%,transparent);mask:linear-gradient(transparent,#000 30%,#000 70%,transparent)}' +
        '$ .band{position:absolute;left:0;right:0;top:44px;height:22px;background:var(--bg2);border-radius:7px}' +
        '$ .wc{flex:1;position:relative;touch-action:none;cursor:ns-resize}$ .cv{position:absolute;left:0;right:0;top:44px}$ .cv span{display:block;height:22px;line-height:22px;text-align:center;font-size:13px;font-weight:600}' +
        '$ .dial{position:relative;width:110px;height:110px;flex:none;border-radius:50%;background:var(--bg2);touch-action:none}$ .n{position:absolute;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;display:grid;place-items:center;font-size:9.5px;font-weight:600;z-index:2;transition:background .15s,color .15s}$ .n.on{background:var(--b);color:#fff}' +
        '$ .hand{position:absolute;left:50%;top:50%;width:2px;height:40px;margin-left:-1px;background:var(--b);transform-origin:50% 0;z-index:1;transition:transform .2s}$ .ctr{position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:var(--b)}',
      init: S => {
        let h = '';
        for (let i = 0; i < 2; i++) h += '<span></span>';
        for (let d = 1; d <= 28; d++) h += '<span class="' + (d < 4 ? 'ps' : d === 4 ? 'td' : '') + '" data-d="' + d + '">' + d + '</span>';
        S.q('.g').innerHTML = h;
        const cols = [['오전', '오후'], Array.from({ length: 12 }, (_, i) => String(i + 1)), Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, '0'))];
        S.qa('.cv').forEach((c, i) => c.innerHTML = cols[i].map(v => '<span>' + v + '</span>').join(''));
        let n = '';
        for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2; n += '<span class="n" data-v="' + i + '" style="left:' + (55 + 40 * Math.sin(a)) + 'px;top:' + (55 - 40 * Math.cos(a)) + 'px"></span>'; }
        S.q('.dial').insertAdjacentHTML('beforeend', n);
        S.t = { ap: 0, h: 9, m: 6 }; S.dm = 'h';
        S.wheelAt = (i, p) => { S.qa('.cv')[i].style.transform = 'translateY(' + (-22 * p) + 'px)'; };
        S.handAt = v => { S.q('.hand').style.transform = 'rotate(' + (180 + v / 12 * 360) + 'deg)'; };
        S.draw = () => {
          const sg = S.qa('.sg'), t = S.t;
          sg[0].textContent = String(t.h).padStart(2, '0'); sg[1].textContent = String(t.m * 5).padStart(2, '0'); sg[2].textContent = t.ap ? '오후' : '오전';
          [t.ap, t.h - 1, t.m].forEach((p, i) => S.wheelAt(i, p));
          const v = S.dm === 'h' ? t.h : (t.m || 12);
          S.qa('.n').forEach(e => { e.textContent = S.dm === 'h' ? e.dataset.v : String((+e.dataset.v % 12) * 5).padStart(2, '0'); e.classList.toggle('on', +e.dataset.v === v); });
          S.handAt(v);
        };
        S.draw();
      },
      play: async S => {
        await S.w(500);
        await S.tap('.sg:nth-child(1)'); S.on('.tf'); S.on('.sg:nth-child(1)');
        for (const v of [10, 11]) { await S.w(350); S.t.h = v; S.draw(); }
        await S.w(250); await S.tap('.sg:nth-child(3)'); S.off('.sg'); S.on('.sg:nth-child(3)');
        for (const v of [7, 8]) { await S.w(320); S.t.m = v; S.draw(); }
        await S.w(400); S.off('.sg'); S.off('.tf');
        await S.tap('.tf .ck'); S.on('.tp');
        await S.w(500);
        const cl = S.qa('.wc')[1];
        await S.to(cl);
        await S.drag(0, 32, 800, t => { const p = 10 - 4 * t; S.wheelAt(1, p); S.handAt(p + 1); }, 'out');
        S.t.h = 7; S.draw();
        await S.w(400);
        await S.tap('.n[data-v="3"]'); S.t.h = 3; S.draw();
        await S.w(900);
        S.off('.tp');
        await S.w(500);
        S.t = { ap: 0, h: 9, m: 6 }; S.draw(); S.off('.g span', 'sel'); S.txt('.vl', '날짜 선택'); S.on('.vl', 'ph'); S.off('.vl', 'v'); S.hide();
      },
    },
  });

  T(N, {
    id: 'color-picker', ko: '컬러 피커', en: 'Color Picker / Swatch',
    ai: 'Color swatch picker',
    desc: '색상 견본을 눌러 색을 고르는 입력',
    aka: ['색상 선택기', '스와치', '색상 칩', '컬러 칩'],
    find: '색 고르기 동그라미 색깔 선택 상품 색상 옵션',
    more: '색을 고르는 입력\n## 사용\n- swatch picker: 정해 둔 색 견본 중 하나(예: 상품 색상, 라벨 색)\n- 자유 색 판: 디자인 도구처럼 원하는 색을 아무거나\n## 효과\n- 빠른 선택: 견본은 누르기 한 번\n- 결과 확인: 고른 색을 미리 보기로 보여 줌\n## 구현\n- 고른 견본은 바깥 링으로 표시\n- 색 이름을 함께 보여 줌. 색만으로 구분하기 어려운 사람이 있음\n## 대안\n- [[checkbox|라디오]]: 색이 아닌 보기',
    ask: '상품 색상 선택을 동그란 color swatch picker로 바꿔 줘. 선택된 색은 바깥 링으로 표시해 줘.',
    rel: ['checkbox', 'tag'],
    parts: [
      ['.sw2 i:nth-child(2)', 'Color swatch', '색 견본', .5, 1],
      ['.sw2 i.on', 'Selected swatch', '고른 색', 0, .5],
      ['.pv', 'Preview', '미리보기', 1, .5],
      ['.nm2', 'Color name', '색 이름', .5, 0],
    ],
    anat: {
      html: '<div class="sp"><div class="hd">색상: <b class="nm2">크림</b></div><div class="pv"></div><div class="sw2">' +
        ['#efe3c8', '#2f3a56', '#c8553d', '#7c9c76', '#1d1d1f'].map((c, k) => '<i style="--c:' + c + '"' + (k ? '' : ' class="on"') + '></i>').join('') + '</div></div>',
      css: '$ .sp{width:200px}$ .pv{height:90px;border-radius:10px;background:#efe3c8;border:1px solid #d1d6db}$ .hd{margin-bottom:8px}$ .pv{margin-bottom:10px}$ .nm2{font-weight:700}' +
        '$ .sw2{display:flex;gap:10px}$ .sw2 i{width:26px;height:26px;border-radius:50%;background:var(--c);box-shadow:inset 0 0 0 1px rgba(0,0,0,.1)}$ .sw2 i{cursor:pointer}$ .pv{transition:background .2s}$ .sw2 i.on{box-shadow:0 0 0 2px #fff,0 0 0 3.5px var(--ink)}',
      // 견본을 누르면 미리보기와 색 이름이 바뀐다
      live: root => {
        const nm = ['크림', '네이비', '테라코타', '세이지', '블랙'];
        root.querySelector('.sw2').addEventListener('click', e => {
          const s = e.target.closest('i'); if (!s) return;
          const all = [...root.querySelectorAll('.sw2 i')];
          all.forEach(i => i.classList.toggle('on', i === s));
          root.querySelector('.pv').style.background = s.style.getPropertyValue('--c');
          root.querySelector('.nm2').textContent = nm[all.indexOf(s)];
        });
      },
    },
    demo: {
      html: '<div class="scr"><div class="pv"><div class="cup"></div></div><div class="between mt8"><span class="t3">색상: <span class="nm2">크림</span></span></div><div class="sw2"><i style="--c:#efe3c8" data-n="크림" class="on"></i><i style="--c:#2f3a56" data-n="네이비"></i><i style="--c:#c8553d" data-n="테라코타"></i><i style="--c:#7c9c76" data-n="세이지"></i><i style="--c:#1d1d1f" data-n="블랙"></i></div></div>',
      css: '$ .pv{height:70px;border-radius:12px;background:var(--bg2);display:grid;place-items:center}$ .cup{width:44px;height:46px;border-radius:6px 6px 14px 14px;background:var(--c,#efe3c8);transition:background .3s;box-shadow:inset -6px 0 0 rgba(0,0,0,.08)}' +
        '$ .sw2{display:flex;gap:10px;margin-top:8px}$ .sw2 i{width:24px;height:24px;border-radius:50%;background:var(--c);box-shadow:0 0 0 2px #fff,0 0 0 3px transparent;transition:box-shadow .2s,transform .12s}$ .sw2 i.on{box-shadow:0 0 0 2px #fff,0 0 0 4px var(--ink)}',
      play: async S => {
        for (const n of [3, 2, 4]) {
          const s = '.sw2 i:nth-child(' + n + ')';
          await S.tap(s);
          S.off('.sw2 i'); S.on(s);
          S.q('.cup').style.setProperty('--c', S.q(s).style.getPropertyValue('--c'));
          S.txt('.nm2', S.q(s).dataset.n);
          await S.w(550);
        }
        S.hide();
      },
    },
  });

  T(N, {
    id: 'rating', ko: '별점', en: 'Rating / Star Rating',
    ai: 'Star rating',
    desc: '별 개수로 점수를 매기는 입력',
    aka: ['별점 입력', '스타 레이팅', '평점'],
    find: '별 다섯개 점수 매기기 리뷰 별 평가',
    more: '별 몇 개로 점수를 매기는 입력과 표시\n## 사용\n- 리뷰 작성, 상품 평점 표시\n## 효과\n- 빠른 평가: 글을 쓰지 않고 한 번에 의견을 남김\n- 비교: 평균 별점으로 상품을 빠르게 비교\n## 구현\n- 보통 별 5개. 마우스를 올리면 그 위치까지 미리 채움, 누르면 확정\n- 표시용은 반 개(0.5) 단위로 채우기도 함\n## 대안\n- [[slider|스테퍼와 슬라이더]]: 더 세밀한 점수\n- [[toggle-button|좋아요 버튼]]: 좋음·아님만',
    ask: '리뷰 작성에 star rating 입력을 넣어 줘. 마우스를 올린 위치까지 별을 미리 채워 줘. 점수에 맞는 문구(‘별로예요’~‘최고예요’)도 보여 줘.',
    rel: ['slider', 'toggle-button'],
    parts: [
      ['.st .ic:nth-child(1)', 'Star', '별', 0, .5],
      ['.st', 'Rating control', '별점 막대', 1, .5],
      ['.lb2', 'Rating label', '점수 설명', .5, 1],
    ],
    anat: {
      html: '<div class="sp"><div class="st">' + I.star.repeat(5) + '</div><div class="lb2">좋아요</div></div>',
      css: '$ .st{display:flex;gap:4px}$ .st .ic{width:30px;height:30px;color:#d1d6db}$ .st .ic:nth-child(-n+4){color:#ffc61a;fill:#ffc61a}$ .st .ic{cursor:pointer}$ .st .ic.f{color:#ffc61a;fill:#ffc61a}$ .st.lv .ic:nth-child(-n+4){color:#d1d6db;fill:none}$ .st.lv .ic.f{color:#ffc61a;fill:#ffc61a}$ .lb2{text-align:center;margin-top:6px;font-weight:600}',
      // 마우스를 올리면 그 별까지 미리 채워지고, 누르면 점수가 정해진다
      live: root => {
        const st = root.querySelector('.st'), ss = [...st.querySelectorAll('.ic')], lb = root.querySelector('.lb2');
        const words = ['별로예요', '그저 그래요', '괜찮아요', '좋아요', '최고예요'];
        let v = 4;
        const fill = n => { st.classList.add('lv'); ss.forEach((s, k) => s.classList.toggle('f', k < n)); lb.textContent = words[n - 1]; };
        st.addEventListener('pointermove', e => { const k = ss.indexOf(e.target.closest('.ic')); if (k >= 0) fill(k + 1); });
        st.addEventListener('pointerleave', () => fill(v));
        st.addEventListener('click', e => { const k = ss.indexOf(e.target.closest('.ic')); if (k >= 0) { v = k + 1; fill(v); } });
      },
    },
    demo: {
      mouse: true,
      html: '<div class="scr" style="text-align:center"><div class="t3">상품은 어떠셨나요?</div><div class="st">' + I.star.repeat(5) + '</div><div class="t2 lb2">별점을 선택해 주세요</div></div>',
      css: '$ .st{display:flex;justify-content:center;gap:4px;margin:10px 0 6px}$ .st .ic{width:28px;height:28px;color:#d1d6db;fill:#e5e8eb;stroke-width:1.2;transition:all .15s}' +
        '$ .st .ic.on{color:#f5a623;fill:#ffc23d}$ .st .ic.pop{transform:scale(1.25)}$ .lb2{font-weight:700}',
      play: async S => {
        const stars = S.qa('.st .ic');
        const words = ['별로예요', '그저 그래요', '괜찮아요', '좋아요', '최고예요'];
        const fill = n => stars.forEach((s, i) => s.classList.toggle('on', i < n));
        for (const n of [1, 2, 3, 4, 5, 4]) {
          await S.to(stars[n - 1], { d: 220 });
          fill(n); S.txt('.lb2', words[n - 1]);
          await S.w(120);
        }
        await S.tap(stars[3], { nopress: true });
        stars.slice(0, 4).forEach(s => s.classList.add('pop'));
        await S.w(180); stars.forEach(s => s.classList.remove('pop'));
        await S.toXY(S._px + 20, S._py + 40, 400);
        await S.w(700); S.hide();
      },
    },
  });

  T(N, {
    id: 'filter-chip', ko: '필터 칩', en: 'Filter Chips',
    ai: 'Filter chips',
    desc: '알약 모양 버튼을 켜고 꺼서 목록을 걸러내는 UI',
    aka: ['필터 버튼', '퀵 필터', '태그 필터', '칩 필터'],
    find: '알약 버튼 여러개 눌러서 필터 무료배송 할인 조건 버튼 거르기',
    more: '목록 위에 가로로 놓여, 눌러서 조건을 켜고 끄는 칩\n## 사용\n- 상품·검색 결과처럼 많은 목록을 거를 때\n## 효과\n- 빠른 거르기: 설정 화면을 열지 않고 바로 결과를 바꿈\n- 현재 조건 확인: 켜진 칩이 지금 걸린 조건을 보여 줌\n## 구현\n- 여러 개를 동시에 켬. 켜진 칩은 색이 채워짐\n- 끝에 상세 필터 버튼과 결과 개수\n## 대안\n- [[tabs|상단 탭]](segmented control): 하나만 고를 때\n- [[checkbox|체크박스]] 목록: 조건이 많을 때',
    ask: '상품 목록 위에 filter chips를 가로 스크롤로 넣어 줘. 칩은 ‘무료배송’, ‘할인 중’, ‘오늘 출발’이야. 켜진 칩은 검은 배경으로 해 줘.',
    rel: ['tag', 'tabs', 'slider', 'checkbox'],
    parts: [
      ['.chip[data-f=a]', 'Filter chip', '필터 칩', .5, 0],
      ['.chip[data-f=f]', 'Filter settings', '필터 설정', 0, .5],
      ['.cn', 'Result count', '결과 수', 0, .5],
    ],
    anat: {
      html: '<div class="sp"><div class="hstack"><span class="chip" data-f="f">' + I.sliders + '</span><span class="chip on" data-f="a">' + I.check + '무료배송</span><span class="chip">할인 중</span><span class="chip">오늘 출발</span></div><div class="cap cn mt8">상품 128개</div></div>',
      css: '$ .chip .ic{width:13px;height:13px}$ .chip{height:30px;padding:0 12px;font-size:12px;cursor:pointer}',
      // 칩을 누르면 켜지고 꺼지며, 결과 수가 바뀐다
      live: root => {
        const cn = root.querySelector('.cn'), base = { '무료배송': 0.55, '할인 중': 0.4, '오늘 출발': 0.3 };
        root.addEventListener('click', e => {
          const c = e.target.closest('.chip'); if (!c || c.dataset.f === 'f') return;
          const on = c.classList.toggle('on');
          const ic = c.querySelector('.ic');
          if (on && !ic) c.insertAdjacentHTML('afterbegin', I.check); else if (!on && ic) ic.remove();
          let n = 233;
          root.querySelectorAll('.chip.on').forEach(x => { n = Math.round(n * (base[x.textContent] || 1)); });
          cn.textContent = '상품 ' + n + '개';
        });
      },
    },
    demo: {
      html: '<div class="scr"><div class="hstack fc"><span class="chip" data-f="f">' + I.sliders + '</span><span class="chip" data-f="a">무료배송</span><span class="chip" data-f="b">할인 중</span><span class="chip" data-f="c">오늘 출발</span></div><div class="t2 mt8 cn">상품 128개</div><div class="ls">' + H.rows([['기모 후드티', '무료배송 · 20%', 'c5'], ['코듀로이 팬츠', '오늘 출발', 'c4']]) + '</div></div>',
      css: '$ .fc .chip .ic{width:13px;height:13px}$ .ls{margin-top:6px}$ .row{padding:5px 7px}$ .th{width:22px;height:22px}$ .chip{transition:all .2s}$ .chip.on::before{content:"✓";font-size:10px}$ .chip[data-f=f].on::before{content:none}',
      play: async S => {
        await S.tap('[data-f=a]'); S.on('[data-f=a]'); S.txt('.cn', '상품 64개'); await S.w(600);
        await S.tap('[data-f=b]'); S.on('[data-f=b]'); S.txt('.cn', '상품 21개'); await S.w(800);
        await S.tap('[data-f=a]'); S.off('[data-f=a]'); S.txt('.cn', '상품 47개'); await S.w(600);
        S.hide();
      },
    },
  });

  T(N, {
    id: 'file-upload', ko: '파일 업로드 영역', en: 'File Upload / Dropzone',
    ai: 'File dropzone',
    desc: '파일을 끌어다 놓거나 눌러서 올리는 점선 영역',
    aka: ['드롭존', '드래그 앤 드롭 업로드', '첨부 영역', '업로더'],
    find: '파일 끌어다 놓기 점선 박스 첨부 파일 올리기 사진 업로드',
    more: '파일을 끌어다 놓거나 눌러서 올리는 점선 상자\n## 사용\n- 첨부 파일, 사진, 문서를 올리는 곳\n## 효과\n- 빠른 올리기: 파일 창을 열지 않고 바로 끌어 놓음\n## 구현\n- 파일을 끌어오면 상자 강조 → [[drag-drop|드래그]]\n- 상자를 누르면 파일 선택 창\n- 올리는 동안 파일마다 [[progress-bar|진행 바]]\n- 허용 형식과 최대 크기를 미리 적음\n## 대안\n- 일반 ‘파일 선택’ 버튼: 모바일',
    ask: '첨부 파일 영역을 file dropzone으로 만들어 줘. 파일을 끌어오면 테두리를 파란색으로 바꿔 줘. 파일을 놓으면 progress bar와 함께 업로드해 줘.',
    rel: ['drag-drop', 'progress-bar'],
    parts: [
      ['.dz', 'Dropzone', '파일 놓는 영역', 1, .5],
      ['.fi', 'File item', '올린 파일', 0, .5],
      ['.pb', 'Progress bar', '진행 막대', .5, 1],
    ],
    anat: {
      html: '<div class="sp up"><div class="dz">' + I.upload + '<span>파일을 끌어다 놓으세요</span><span class="cap">또는 눌러서 고르기</span></div>' +
        '<div class="fi sf"><span class="fic">' + I.file + '</span><div class="grow"><div class="between"><b>기획안.pdf</b><span class="cap">60%</span></div><div class="pb"><i></i></div></div></div></div>',
      css: '$ .up{display:flex;flex-direction:column;gap:8px}$ .dz{width:210px;height:110px;border:1.5px dashed #b0b8c1;border-radius:10px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}$ .dz .ic{width:22px;height:22px;color:var(--mut)}' +
        '$ .fi{width:210px;display:flex;gap:10px;align-items:center;padding:10px 12px}$ .fic{width:32px;height:32px;border-radius:8px;background:var(--bg2);display:grid;place-items:center}$ .fic .ic{color:var(--mut)}' +
        '$ .dz{transition:border-color .2s,background .2s}$ .dz.ov{border-color:var(--b);background:var(--b2)}$ .fi{transition:opacity .2s}$ .pb{height:5px;border-radius:3px;background:var(--ln);margin-top:6px;overflow:hidden}$ .pb i{display:block;width:60%;height:100%;background:var(--b)}',
      // 파일을 끌어다 놓으면 영역이 파랗게 바뀌고, 올린 파일의 진행 막대가 찬다
      init: S => { S.css('.fi', { opacity: 0 }); S.css('.pb i', { width: '0%' }); S.txt('.fi .cap', '0%'); },
      play: async S => {
        await S.to('.dz', { x: .1, y: .1 }); S.down();
        await S.drag(80, 40, 700, t => { if (t > .3) S.on('.dz', 'ov'); });
        await S.w(200); S.off('.dz', 'ov'); S.css('.fi', { opacity: 1 }); S.hide();
        await S.anim(1600, t => { S.css('.pb i', { width: t * 100 + '%' }); S.txt('.fi .cap', Math.round(t * 100) + '%'); }, 'lin');
        await S.w(1000);
      },
    },
    demo: {
      mouse: true,
      html: '<div class="scr"><div class="dz">' + I.upload + '<span>파일을 끌어다 놓으세요</span></div><div class="fi"><span class="fic">' + I.file + '</span><div class="grow"><div class="t3">기획안.pdf</div><div class="pb"><i></i></div></div></div><div class="fl">' + I.file + '<span>기획안.pdf</span></div></div>',
      css: '$ .dz{height:84px;border-radius:12px;border:2px dashed #c4cad1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:var(--mut);font-weight:600;transition:all .2s}$ .dz .ic{width:20px;height:20px}' +
        '$ .dz.on{border-color:var(--b);background:var(--b2);color:var(--b)}' +
        '$ .fi{display:flex;gap:8px;align-items:center;margin-top:8px;padding:6px 8px;border-radius:10px;background:var(--bg2);opacity:0;transition:opacity .2s}$ .fi.on{opacity:1}$ .fic{color:var(--b)}' +
        '$ .pb{height:4px;border-radius:2px;background:var(--ln);margin-top:4px;overflow:hidden}$ .pb i{display:block;height:100%;width:0;background:var(--b)}' +
        '$ .fl{position:absolute;display:flex;align-items:center;gap:4px;background:#fff;border-radius:8px;padding:5px 8px;font-size:10px;font-weight:700;box-shadow:0 6px 16px rgba(0,0,0,.18);opacity:0;z-index:4;pointer-events:none}$ .fl .ic{width:12px;height:12px;color:var(--b)}',
      play: async S => {
        const R = S.root.getBoundingClientRect();
        const fl = S.q('.fl');
        const sx = R.width - 30, sy = 20;
        S._setPtr(sx, sy); S.show();
        fl.style.opacity = 1;
        const dz = S.pt('.dz');
        const place = () => { fl.style.transform = 'translate(' + (S._px + 6) + 'px,' + (S._py + 8) + 'px)'; };
        place();
        S.down();
        await S.anim(1000, t => { S._setPtr(sx + (dz.x - sx) * t, sy + (dz.y - sy) * t); place(); if (t > .6) S.on('.dz'); });
        await S.w(300);
        S.down(false); fl.style.opacity = 0; S.off('.dz');
        S.on('.fi');
        await S.anim(1100, t => S.css('.pb i', { width: t * 100 + '%' }), 'lin');
        S.q('.fic').innerHTML = I.check; S.css('.fic', { color: 'var(--grn)' });
        await S.w(700); S.hide();
      },
    },
  });

  T(N, {
    id: 'button', ko: '버튼 종류', en: 'Button Variants',
    ai: 'Button variants',
    desc: '중요도에 따라 모양을 나눈 버튼: 주요·보조·아웃라인·텍스트',
    aka: ['프라이머리 버튼', '세컨더리 버튼', '메인 버튼', '서브 버튼', 'CTA 버튼', 'Primary button', 'Secondary button', '버튼 위계'],
    find: '파란 버튼 회색 버튼 확인 취소 버튼 두개 중요한 버튼',
    more: '행동을 실행하는 버튼의 종류. 중요도에 따라 모양을 나눔\n## 사용\n- primary button: 가장 중요한 행동. 진한 색. 한 화면에 하나\n- secondary button: 덜 중요한 행동. 연한 색\n- outline button: 테두리만. ghost button은 사진 위의 투명한 테두리 버튼\n- text button: 글자만. ‘전체 보기’처럼 가장 가벼운 행동\n## 효과\n- 우선순위: 무엇을 먼저 누를지 모양으로 알림\n- CTA(call to action): 사용자를 핵심 행동으로 이끔\n## 구현\n- 누를 수 없는 상태(disabled), 처리 중(loading)은 버튼 구분의 견본 참고\n## 대안\n- [[link|텍스트 링크]]: 행동이 아니라 다른 페이지로 이동할 때\n- [[icon-button|아이콘 버튼]]: 잘 알려진 동작',
    ask: '팝업 하단에 버튼 두 개를 나란히 둬. ‘취소’는 회색 secondary button, ‘삭제’는 빨간 primary button으로 해 줘. ‘자세히 보기’는 회색 outline button으로 바꿔 줘.',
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
    more: '누를 때마다 켜짐과 꺼짐이 바뀌는 아이콘 버튼\n## 사용\n- 좋아요, 저장, 즐겨찾기\n## 효과\n- 즉시 확인: 켜지면 아이콘이 채워져 상태를 바로 앎\n- 즐거움: 켜질 때 살짝 커졌다 돌아오는 작은 애니메이션(micro-interaction)\n## 구현\n- 아이콘 옆 개수는 누르는 즉시 바꿈(서버 응답을 기다리지 않음)\n- 사진 [[double-tap|더블 탭]]으로 켜기도 함\n## 대안\n- [[checkbox|토글 스위치]]: 설정을 켜고 끌 때',
    ask: '상품 카드에 하트 like button을 넣어 줘. 누르면 빨갛게 채우고 살짝 튀는 애니메이션을 보여 줘. 옆의 숫자는 1 올려 줘.',
    rel: ['icon-button', 'double-tap', 'checkbox'],
    parts: [
      ['.on .h', 'Icon toggle', '켜고 끄는 아이콘', .5, 0],
      ['.on .n', 'Count', '개수', 1, .5],
    ],
    anat: {
      html: '<div class="sp"><span class="lk on"><span class="h">' + I.heart + '</span><b class="n">128</b></span></div>',
      css: '$ .lk{display:flex;align-items:center;gap:5px;font-size:14px}$ .h .ic{width:26px;height:26px;color:var(--ink)}$ .on .h .ic{color:var(--red);fill:var(--red)}' +
        '$ .ph5{width:150px;height:150px;border-radius:10px;background:#f3d9cb}$ .bh{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)}$ .bh .ic{width:56px;height:56px;color:#fff;fill:#fff}' +
        '$ .h .ic{transition:transform .2s}$ .lk.pop .h .ic{transform:scale(1.25)}$ .bh{transition:opacity .25s,transform .35s cubic-bezier(.3,1.6,.5,1)}$ .bh.hz{opacity:0;transform:translate(-50%,-50%) scale(.4)}$ .tap{transition:opacity .15s}$ .tap.hz{opacity:0}' +
        '$ .tap{position:absolute;left:96px;top:100px;width:30px;height:30px}$ .tap b{position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(25,31,40,.55)}$ .tap b+b{inset:7px;background:rgba(25,31,40,.35);border:0}',
      // 하트를 누르면 빨갛게 켜지고 개수가 하나 는다
      play: async S => {
        const lk = S.qa('.lk')[0];
        await S.tap(lk.querySelector('.h')); lk.classList.remove('on'); lk.querySelector('.n').textContent = '127'; await S.w(700);
        await S.tap(lk.querySelector('.h')); lk.classList.add('on', 'pop'); lk.querySelector('.n').textContent = '128';
        await S.w(200); lk.classList.remove('pop'); S.hide(); await S.w(900);
      },
    },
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
        await S.w(500); S.hide();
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
    id: 'copy-button', ko: '복사 버튼', en: 'Copy Button',
    ai: 'Copy button',
    desc: '누르면 내용을 복사하고 잠깐 ‘복사됨’으로 바뀌는 버튼',
    aka: ['클립보드 복사', '복사하기', 'Copy to Clipboard'],
    find: '복사 아이콘 눌렀더니 체크로 바뀜 계좌번호 복사 코드 복사 링크 복사',
    more: '누르면 옆의 값을 클립보드에 복사하는 버튼\n## 사용\n- 계좌번호, 쿠폰 코드, 링크, 코드 상자\n## 효과\n- 실수 방지: 직접 드래그해 고르다 틀리지 않음\n## 구현\n- 복사하면 아이콘이 잠깐(약 2초) 체크로 바뀜\n- 화면 밖 값이면 [[toast|토스트]]로 알림\n## 대안\n- [[icon-button|아이콘 버튼]]: 공유 같은 다른 동작',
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
    more: '문장 안에서 다른 페이지로 이동하는 글자\n## 사용\n- 본문 속 참고 페이지, 약관, 더 읽을 곳\n## 효과\n- 흐름 유지: 문장을 끊지 않고 이동할 곳을 알림\n## 구현\n- 파란색이나 밑줄로 구분. 마우스를 올리면 밑줄이 생기거나 진해짐\n- 링크 글자만 읽어도 어디로 가는지 알게 씀(‘여기’ 대신 ‘환불 규정’)\n## 대안\n- [[button|버튼 종류]]: 이동이 아니라 행동을 실행할 때',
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
    more: '손잡이를 끝까지 밀어야 실행되는 컨트롤\n## 사용\n- 실수하면 곤란한 행동(예: 송금, 전원 끄기, 주문 확정)\n## 효과\n- 실수 방지: 스치듯 누르는 것으로는 실행되지 않음\n- 흐름 유지: 확인 창 없이도 신중함을 요구\n## 구현\n- 중간에 놓으면 처음 자리로 돌아감\n## 대안\n- [[modal|모달]](confirmation dialog): 데스크톱, 설명이 필요할 때',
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

  T(N, {
    id: 'account-menu', ko: '계정 메뉴', en: 'Account Menu / User Menu',
    ai: 'Account menu',
    desc: '오른쪽 위 프로필 사진을 누르면 열리는 내 계정 메뉴',
    aka: ['유저 메뉴', '프로필 메뉴', '내 정보 메뉴', 'User Menu', 'Profile Dropdown'],
    find: '오른쪽 위 프로필 사진 누르면 메뉴 로그아웃 내 정보 설정 동그란 사진',
    more: '화면 오른쪽 위의 [[avatar|아바타]]를 누르면 열리는 계정 관련 메뉴\n## 사용\n- 로그인한 사용자가 있는 모든 서비스\n## 효과\n- 일관된 위치: 계정 기능은 늘 오른쪽 위에 있다는 관례를 따름\n## 구현\n- 맨 위 이름과 이메일, 아래 프로필·설정, 맨 아래에 떨어진 로그아웃\n## 대안\n- [[dropdown-menu|드롭다운 메뉴]]: 계정 외의 명령',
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
    more: '버튼을 누르면 아래로 펼쳐지는 명령 목록\n## 사용\n- 한 버튼에 여러 명령을 담을 때(예: 더보기 ⋯, 정렬, 내보내기)\n## 효과\n- 화면 정리: 자주 쓰지 않는 명령을 숨겨 둠\n## 구현\n- 항목 오른쪽 ›는 하위 메뉴. 마우스를 올리면 옆으로 nested submenu가 열림\n- 위험한 명령은 빨간 글자, 맨 아래\n## 대안\n- [[select|드롭다운과 피커]]: 명령이 아니라 값을 고를 때\n- [[context-menu|컨텍스트 메뉴]]: 누른 대상에 맞는 명령',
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
    more: '누른 대상에 맞는 명령만 그 자리에 보여 주는 메뉴\n## 사용\n- 데스크톱 오른쪽 클릭, 모바일 [[long-press|길게 누르기]]\n- 파일, 메시지, 목록 항목처럼 대상마다 할 일이 다를 때\n## 효과\n- 맥락 맞춤: 지금 대상에 쓸 수 있는 명령만 보여 줌\n- 빠른 실행: 마우스나 손가락이 있던 자리에 뜸\n## 구현\n- 되돌리기 어려운 명령은 빨간 글자로 맨 아래, 선으로 나눔\n- 숨은 기능이라 같은 명령을 다른 곳에도 둠\n## 대안\n- [[dropdown-menu|드롭다운 메뉴]]: 눈에 보이는 버튼으로 열 때',
    ask: '파일을 오른쪽 클릭하면 마우스 위치에 context menu를 열어 줘. 항목은 열기, 이름 바꾸기, 삭제야. 삭제는 빨간 글자로 맨 아래에 두고 선으로 나눠 줘. 모바일에서는 길게 누르면 같은 메뉴를 열어 줘.',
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
    id: 'cascader', ko: '캐스케이더', en: 'Cascader / Cascading Select',
    ai: 'Cascader (cascading select)',
    desc: '여러 단계를 열마다 차례로 골라 하나의 값을 정하는 선택 상자',
    aka: ['단계별 선택', '연쇄 선택', '다단계 셀렉트', 'Cascading Dropdown', 'Multi-level Select'],
    find: '시 구 동 차례로 고르기 지역 선택 열이 옆으로 늘어나는 선택 카테고리 단계 선택',
    more: '열을 하나씩 열어 가며 계층이 있는 값을 고르는 입력\n## 사용\n- 주소(시 / 구 / 동), 상품 분류처럼 단계가 정해진 값\n## 효과\n- 한눈에 경로: 앞 단계 선택을 보면서 다음 단계를 고름\n## 구현\n- 하나를 고르면 오른쪽에 다음 열, 마지막 열에서 고르면 ‘서울 / 강남구 / 역삼동’\n## 대안\n- [[drill-down|드릴다운 메뉴]]: 좁은 화면\n- [[select|드롭다운과 피커]] 여러 개: 단계가 2개뿐일 때',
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
    more: '항목을 누르면 지금 목록이 밀려나고 하위 목록이 들어오는 메뉴\n## 사용\n- 모바일처럼 좁은 화면의 여러 단계 메뉴(예: 설정, 분류)\n## 효과\n- 공간 절약: 한 번에 한 단계만 보여 줌\n## 구현\n- 맨 위 ‘‹ 뒤로’로 앞 단계\n- 들어갈 때 [[push|푸시]] 전환\n## 대안\n- [[dropdown-menu|드롭다운 메뉴]]의 submenu: 넓은 화면\n- [[cascader|캐스케이더]]: 값을 고를 때',
    ask: '모바일 카테고리 메뉴를 drill-down menu로 만들어 줘. 항목을 누르면 하위 목록을 오른쪽에서 밀어 넣어 줘. 맨 위에 ‘‹ 상위 이름’ 뒤로 버튼을 넣어 줘.',
    rel: ['dropdown-menu', 'drawer', 'push'],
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
      // 왼쪽(1단계)의 항목을 누르면 오른쪽에 다음 단계 목록이 밀려 들어온다. 왼쪽은 1단계 그대로 둔다
      play: async S => {
        const kids = () => S.qa('.lv2 > *');
        const slide = (dir, out) => S.anim(out ? 240 : 300, t => kids().forEach(e => { e.style.transform = 'translateX(' + (out ? dir * t : dir * (1 - t)) * 100 + '%)'; }), out ? 'in' : 'out');
        S.off('.lv1 .it:nth-child(3)', 'hv'); await S.w(500);
        await S.tap('.lv1 .it:nth-child(3)'); S.on('.lv1 .it:nth-child(3)', 'hv');
        await slide(-1, true); await slide(1, false); await S.w(1200);
        S.hide(); await S.w(400);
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
    more: '단축키(⌘K, Ctrl+K)로 여는, 기능 이름을 입력해 바로 실행하는 검색창\n## 사용\n- 기능이 많은 도구(예: VS Code, Notion, Slack)\n## 효과\n- 빠른 실행: 메뉴 위치를 몰라도 이름으로 찾음\n- 숙련자 속도: 손을 키보드에서 떼지 않음\n## 구현\n- 화면 가운데 [[modal|모달]]처럼 뜸\n- 명령 옆에 단축키 표시 → [[kbd|단축키 표시]]\n## 대안\n- [[search-bar|검색창]]: 기능이 아니라 내용을 찾을 때',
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
    id: 'gnb', ko: 'GNB (글로벌 내비게이션)', en: 'Global Navigation Bar',
    ai: 'Top navigation bar',
    desc: '사이트 어디서나 맨 위에 보이는 주 메뉴',
    aka: ['헤더 메뉴', '상단 메뉴', '메인 메뉴', '내비게이션 바', 'Navbar'],
    find: '맨 위 메뉴 상단 메뉴 줄 홈페이지 위쪽 메뉴 헤더',
    more: '모든 페이지 맨 위에 있는 사이트의 주 메뉴. 한국 업계 이름 GNB\n## 사용\n- 웹사이트 전체 이동\n- mega menu: 마우스를 올리면 넓은 패널에 하위 메뉴가 여러 열로. 하위 메뉴가 많은 쇼핑몰\n- floating navbar: 화면 끝에서 띄워 둥글게. 랜딩 페이지\n## 효과\n- 일관된 이동: 어느 페이지에서나 같은 자리\n## 구현\n- 왼쪽 로고, 가운데 메뉴, 오른쪽 검색·계정 아이콘\n- 지금 섹션 강조\n## 대안\n- [[lnb|LNB (로컬 내비게이션)]]: 한 섹션 안의 메뉴\n- [[drawer|내비게이션 드로어]]: 좁은 화면',
    ask: 'top navigation bar의 메뉴에 마우스를 올리면 그 메뉴 아래로 밑줄이 이동하게 해 줘. ‘쇼핑’에 마우스를 올리면 mega menu를 열어 패션, 뷰티, 리빙 세 열로 보여 줘.',
    rel: ['lnb', 'sticky-header', 'account-menu'],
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
    more: '한 섹션 안의 세부 페이지를 오가는 세로 메뉴. 한국 업계 이름 LNB\n## 사용\n- 고객센터, 마이페이지, 문서처럼 한 섹션에 하위 페이지가 많은 곳\n## 효과\n- 섹션 안 이동: 같은 수준의 페이지를 한 번에\n- 현재 위치 확인: 지금 페이지가 강조됨\n## 구현\n- 보통 왼쪽 세로 목록\n## 대안\n- [[gnb|GNB (글로벌 내비게이션)]]: 사이트 전체 메뉴\n- [[breadcrumb|브레드크럼]]: 경로만 보여 줄 때',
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
    id: 'app-bar', ko: '상단 앱 바', en: 'Top App Bar / Navigation Bar',
    ai: 'Top app bar',
    desc: '화면 맨 위에서 뒤로 가기, 제목, 주요 버튼을 담는 줄',
    aka: ['내비게이션 바', '툴바', '헤더', '타이틀 바', '앱 헤더'],
    find: '화면 위 제목 줄 뒤로가기 화살표 위쪽 바 상단 제목',
    more: '화면 맨 위의 줄. 왼쪽 뒤로 가기, 가운데 제목, 오른쪽 액션 아이콘\n## 사용\n- 모바일 앱의 거의 모든 화면\n- iOS 이름 navigation bar, Android 이름 top app bar(toolbar)\n## 효과\n- 현재 위치 확인: 제목으로 지금 화면을 앎\n- 빠른 뒤로: 늘 같은 자리의 뒤로 가기\n## 구현\n- 스크롤할 때 붙거나 숨거나 작아짐 → [[sticky-header|고정 헤더]], [[hide-header|숨는 헤더]]\n## 대안\n- [[gnb|GNB (글로벌 내비게이션)]]: 웹사이트',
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
    id: 'scrollspy', ko: '목차 하이라이트', en: 'Table of Contents / Scrollspy',
    ai: 'Scrollspy table of contents',
    desc: '스크롤 위치에 맞춰 옆 목차의 현재 항목이 강조됨',
    aka: ['스크롤스파이', '목차', 'TOC', '앵커 메뉴', '플로팅 목차'],
    find: '옆에 목차 읽는 위치 표시 스크롤 따라 목차 강조 문서 목차',
    more: '긴 글 옆에 고정된 목차에서, 지금 읽는 섹션을 자동으로 강조하는 표시\n## 사용\n- 긴 문서, 도움말, 기술 블로그\n## 효과\n- 현재 위치 확인: 지금 어느 소제목을 읽는지 앎\n- 빠른 이동: 목차를 눌러 그 섹션으로\n## 구현\n- 섹션이 화면 위쪽에 닿을 때 강조를 바꿈(IntersectionObserver)\n## 대안\n- [[scroll-progress|스크롤 진행 바]]: 남은 분량만 보여 줄 때',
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
    id: 'floating-toolbar', ko: '플로팅 툴바', en: 'Floating Toolbar',
    ai: 'Floating toolbar',
    desc: '편집 화면 위에 떠 있는 도구 버튼 묶음',
    aka: ['도구 막대', '툴 팔레트', '하단 툴바', 'Tool Palette', 'Dock'],
    find: '그림판 도구 모음 떠있는 아이콘 묶음 펜 선택 도구 아래쪽 떠 있는 바',
    more: '편집 화면 위에 도구 버튼을 한 줄로 띄워 둔 바\n## 사용\n- floating toolbar: 디자인 툴, 화이트보드\n- text selection toolbar(bubble menu): 글자를 고르면 그 위에 뜨는 서식 버튼(굵게, 기울임, 링크)\n## 효과\n- 작업 공간 확보: 고정된 큰 바 대신 작게 띄움\n- 맥락 맞춤: 선택한 글자 바로 위에 필요한 도구만\n## 구현\n- 고른 도구는 진하게, 묶음 사이는 세로선\n- bubble menu는 선택을 풀면 사라짐\n## 대안\n- [[gnb|GNB (글로벌 내비게이션)]]의 floating navbar: 도구가 아니라 페이지 이동',
    ask: '캔버스 아래 가운데에 floating toolbar를 넣어 줘. 도구는 선택, 펜, 도형, 글자야. 고른 도구는 검은 배경으로 표시해 줘.',
    rel: ['gnb', 'icon-button', 'tabs'],
    parts: [
      ['.tb2', 'Toolbar', '툴바', .5, 1],
      ['.tl:nth-child(2)', 'Tool button', '도구 버튼', .5, 0],
      ['.tl.on', 'Active tool', '고른 도구', 0, .5],
      ['.sp2', 'Separator', '구분선', .5, 0],
      ['.bm', 'Text selection toolbar', '선택 툴바', 1, .5],
      ['.sel2', 'Text selection', '선택한 글자', .5, 1],
    ],
    anat: {
      html: '<div class="sp"><div class="tb2 sf"><span class="tl on">' + I.arrowUp + '</span><span class="tl">' + I.edit + '</span><span class="tl">' + I.grid + '</span><span class="tl">T</span><i class="sp2"></i><span class="tl">' + I.trash + '</span></div></div>' +
        '<div class="sp s2"><div class="bm"><span><b>B</b></span><span><i>I</i></span><span>' + I.link + '</span></div><div class="tx3"><span class="sel2">가입 절차</span> 줄이기</div></div>',
      css: '$ .tb2{display:flex;align-items:center;gap:2px;padding:4px;border-radius:12px}$ .tl{width:34px;height:34px;display:grid;place-items:center;border-radius:8px;font-weight:700;font-size:15px}$ .tl .ic{width:18px;height:18px}$ .tl.on{background:var(--b2);color:var(--b)}' +
        '$ .sp2{width:1px;height:22px;background:#d1d6db;margin:0 3px}' +
        '$ .s2{display:flex;flex-direction:column;align-items:flex-start}$ .bm{display:flex;gap:2px;padding:3px;border-radius:8px;background:#1d2129;color:#fff;margin-bottom:6px}$ .bm span{width:28px;height:26px;display:grid;place-items:center}$ .bm .ic{width:14px;height:14px}' +
        '$ .tx3{font-size:16px;font-weight:600}$ .sel2{background:#cfe0ff}',
    },
    merged: [
      { id: 'bubble-menu', ko: '선택 툴바', part: 'Text selection toolbar', en: 'Bubble menu',
        aka: ['버블 메뉴', '플로팅 서식 툴바', '인라인 툴바', 'Selection Toolbar', 'Floating Format Bar'],
        find: '글자 선택하면 위에 뜨는 굵게 기울임 링크 버튼 드래그하면 나타나는 툴바 노션' },
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide cv" style="height:170px;padding:0"><svg class="ink" viewBox="0 0 300 170"><path class="pth" d="M60 90 C 90 40, 130 40, 150 80 S 210 120, 240 60" fill="none" stroke="#191f28" stroke-width="3" stroke-linecap="round"/></svg><div class="sh"></div><div class="tx3"><span class="sel2">가입 절차</span> 줄이기</div>' +
        '<div class="bm"><span><b>B</b></span><span><i>I</i></span><span>' + I.link + '</span></div>' +
        '<div class="tb2"><span class="tl on">' + I.arrowUp + '</span><span class="tl">' + I.edit + '</span><span class="tl">' + I.grid + '</span><span class="tl">T</span><i class="sp2"></i><span class="tl">' + I.trash + '</span></div></div>',
      css: '$ .cv{background:#fafbfc;background-image:radial-gradient(#dfe3e8 1px,transparent 1px);background-size:14px 14px}$ .ink{position:absolute;inset:0;width:100%;height:100%}' +
        '$ .pth{stroke-dasharray:320;stroke-dashoffset:320}$ .sh{position:absolute;left:30px;top:24px;width:54px;height:38px;border-radius:8px;background:#e8f1fe;border:1.5px solid var(--b)}' +
        '$ .tb2{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);display:flex;align-items:center;gap:2px;padding:4px;border-radius:12px;background:#fff;box-shadow:0 2px 12px rgba(20,30,60,.16)}' +
        '$ .tl{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;color:#4e5968;font-weight:700;font-size:13px;transition:all .2s}$ .tl:first-child .ic{transform:rotate(-30deg)}$ .tl .ic{width:14px;height:14px}$ .tl.on{background:var(--ink);color:#fff}' +
        '$ .sp2{width:1px;height:18px;background:var(--ln);margin:0 3px}' +
        '$ .tx3{position:absolute;right:22px;top:40px;font-size:11.5px;font-weight:600;color:#333d4b}$ .sel2.on{background:#cfe1fd}$ .sel2.bd{font-weight:900}' +
        '$ .bm{position:absolute;right:40px;top:12px;display:flex;gap:1px;padding:3px;border-radius:8px;background:var(--ink);opacity:0;transform:translateY(4px);transition:opacity .15s,transform .15s;pointer-events:none}$ .bm.on{opacity:1;transform:none;pointer-events:auto}' +
        '$ .bm span{width:22px;height:20px;display:grid;place-items:center;border-radius:5px;color:#fff;font-size:11px}$ .bm span .ic{width:12px;height:12px}$ .bm span.hov{background:rgba(255,255,255,.18)}',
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
        await S.w(400);
        await S.to('.sel2', { x: 0, y: .5 }); S.down();
        const a = S.pt('.sel2', 0, .5), b = S.pt('.sel2', 1, .5);
        await S.anim(600, t => S._setPtr(a.x + (b.x - a.x) * t, a.y));
        S.down(false); S.on('.sel2'); S.on('.bm');
        await S.w(400);
        await S.to('.bm span:nth-child(1)'); S.on('.bm span:nth-child(1)', 'hov'); await S.tap(null); S.on('.sel2', 'bd');
        await S.w(700);
        S.off('.bm span', 'hov'); S.off('.bm'); S.off('.sel2');
        await S.w(700); S.off('.sel2', 'bd'); S.hide();
      },
    },
  });

  T(N, {
    id: 'sticky-cta', ko: '하단 고정 버튼', en: 'Sticky CTA / Bottom Button Bar',
    ai: 'Sticky bottom CTA',
    desc: '스크롤해도 화면 아래에 붙어 있는 핵심 행동 버튼',
    aka: ['하단 CTA', '플로팅 버튼 바', '고정 버튼', '바텀 버튼', '스티키 버튼'],
    find: '화면 아래 고정된 구매 버튼 스크롤해도 아래 붙은 버튼 결제 버튼 하단',
    more: '가장 중요한 버튼을 화면 아래에 고정해 언제든 누를 수 있게 하는 배치\n## 사용\n- 상품 상세의 ‘구매하기’, 폼의 ‘다음’처럼 화면의 목적이 하나일 때\n## 효과\n- 행동 유도: 스크롤해도 늘 보여 바로 누름\n- 엄지 접근성: 손가락이 닿기 쉬운 아래쪽\n## 구현\n- 버튼 위에 흰 그라데이션으로 내용을 자연스럽게 가림\n- [[home-indicator|홈 인디케이터]] 영역 위에 둠\n## 대안\n- [[fab|플로팅 버튼]]: 아이콘 하나로 충분할 때',
    ask: '상품 상세 화면에 sticky bottom CTA를 넣어 줘. 버튼은 ‘장바구니’와 ‘바로 구매’야. 버튼 영역 위쪽에 흰 그라데이션을 깔아 줘.',
    rel: ['sticky-header', 'button', 'fab'],
    parts: [
      ['.cta .btn', 'Sticky CTA button', '고정 버튼', 1, .5],
      ['.fd', 'Fade overlay', '위쪽 흐림 배경', 0, .5],
      ['.ct', 'Scrolling content', '스크롤되는 내용', 0, .3],
    ],
    anat: {
      html: '<div class="sp vp"><div class="ct">' + [90,70,85,60,80,90,65,75,85,70].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div><i class="fd"></i><div class="cta"><span class="ib">' + I.heart + '</span><span class="btn grow">구매하기</span></div></div>',
      css: '$ .vp{width:170px;height:200px}$ .ct{padding-top:12px}$ .fd{position:absolute;left:0;right:0;bottom:52px;height:34px;background:linear-gradient(rgba(255,255,255,0),#fff)}' +
        '$ .cta{z-index:2;position:absolute;left:0;right:0;bottom:0;display:flex;gap:6px;padding:8px;background:#fff;border-top:1px solid var(--ln)}$ .ib{width:36px;height:36px;display:grid;place-items:center;border-radius:8px;border:1px solid #d1d6db}$ .ib .ic{width:17px;height:17px}$ .btn{height:36px;border-radius:8px}',
      // 내용을 스크롤해도 아래 버튼 줄은 그 자리에 붙어 있다
      play: async S => {
        await S.to('.ct', { y: .5 }); S.down();
        await S.anim(1400, t => S.css('.ct', { transform: 'translateY(' + (-90 * t) + 'px)' }));
        S.down(false); await S.w(500); S.down();
        await S.anim(900, t => S.css('.ct', { transform: 'translateY(' + (-90 + 90 * t) + 'px)' }));
        S.down(false); S.hide(); await S.w(600);
      },
    },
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
    },
  });

  T(N, {
    id: 'cookie-banner', ko: '쿠키 동의 배너', en: 'Cookie Consent Banner',
    ai: 'Cookie consent banner',
    desc: '웹사이트 하단에 뜨는 쿠키 사용 동의 요청 띠',
    aka: ['쿠키 배너', '쿠키 팝업', '쿠키 동의', '개인정보 동의 배너', 'Cookie Notice'],
    find: '쿠키 허용 모두 허용 거부 웹사이트 아래 쿠키 안내 동의 배너',
    more: '웹사이트가 쿠키를 쓰기 전에 동의를 받는 배너\n## 사용\n- 유럽 등 법이 동의를 요구하는 지역의 서비스\n## 효과\n- 법 준수: 개인정보 규정(GDPR 등)을 지킴\n## 구현\n- 보통 화면 아래. ‘모두 허용’, ‘거부’, ‘설정’ 버튼\n- 거부를 허용과 같은 크기로 둬야 함(지역에 따라 법적 요구)\n## 대안\n- [[banner|배너]]: 다른 안내\n- [[modal|모달]]: 동의 전에 화면을 막아야 할 때',
    ask: '사이트에 처음 들어오면 하단에 cookie consent banner를 보여 줘. 버튼은 ‘모두 허용’, ‘필수만 허용’, ‘설정’이야. 하나를 고르면 다시 보여 주지 마.',
    rel: ['banner', 'modal'],
    demo: {
      html: '<div class="scr wide" style="padding:12px;height:172px"><div class="t1">마켓</div>' + H.lines([90, 70, 85, 60, 80]) + '<div class="ck2"><div class="grow"><b>쿠키를 사용해요</b><div class="sm mut">더 나은 경험을 위해 쿠키를 저장해요</div></div><div class="cb2"><button class="btn sm2 gr">필수만</button><button class="btn sm2 aa">모두 허용</button></div></div></div>',
      css: '$ .ck2{position:absolute;left:8px;right:8px;bottom:8px;background:#fff;border-radius:12px;padding:9px;display:flex;align-items:center;gap:8px;box-shadow:0 8px 24px rgba(0,0,0,.16),0 0 0 1px rgba(0,0,0,.04);transform:translateY(130%);transition:transform .4s cubic-bezier(.3,.8,.3,1)}$ .ck2.on{transform:none}' +
        '$ .ck2 b{font-size:11px}$ .cb2{display:flex;flex-direction:column;gap:4px}',
      play: async S => {
        await S.w(600); S.on('.ck2'); await S.w(1300);
        await S.tap('.aa'); S.off('.ck2'); await S.w(600); S.hide();
      },
    },
  });

  T(N, {
    id: 'drawer', ko: '내비게이션 드로어', en: 'Navigation Drawer',
    ai: 'Navigation drawer',
    desc: '옆에서 서랍처럼 밀려 나오는 메뉴 패널',
    aka: ['사이드 메뉴', '사이드 드로어', '슬라이드 메뉴', '오프캔버스 메뉴', '전체 메뉴'],
    find: '왼쪽에서 나오는 메뉴 옆에서 튀어나오는 메뉴 서랍 슬라이드 메뉴',
    more: '평소에는 숨어 있다가 햄버거 버튼(≡)을 누르면 옆에서 나오는 메뉴 패널\n## 사용\n- 메뉴가 많지만 화면이 좁은 곳(모바일 웹, 반응형 사이트)\n## 효과\n- 화면 확보: 메뉴를 숨겨 내용 영역을 넓게 씀\n- 단점: 숨어 있어 메뉴를 덜 쓰게 됨\n## 구현\n- hamburger menu: 가로줄 세 개. 열리면 X로 바뀌기도 함\n- 뒤 화면은 backdrop으로 어둡게\n- 오른쪽에서 나오는 정보 패널은 [[side-sheet|사이드 시트]]\n## 대안\n- [[tab-bar|탭바]]: 주요 화면이 5개 이하일 때',
    ask: 'hamburger menu를 누르면 왼쪽에서 navigation drawer가 나오게 해 줘. 너비는 화면의 80%로 해 줘. 바깥 backdrop을 누르면 닫히게 해 줘.',
    rel: ['bottom-sheet', 'gnb'],
    parts: [
      ['.mb', 'Hamburger button', '햄버거 버튼', .5, 0],
      ['.dr', 'Drawer', '옆 서랍', 0, .5],
      ['.s2 .dm2', 'Backdrop', '어두운 배경', 1, .5],
    ],
    anat: {
      html: '<div class="sp"><span class="mb">' + I.menu + '</span></div>' +
        '<div class="sp s2 vp"><div class="pg">' + [90,70,85,60,75].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div><i class="dm2"></i><div class="dr"><div class="pf"><span class="av">홍</span><b>홍길동</b></div><span>' + I.home + '홈</span><span>' + I.bookmark + '저장함</span><span>' + I.bell + '알림</span><span>' + I.sliders + '설정</span></div></div>',
      css: '$ .mb{width:40px;height:40px;display:grid;place-items:center;border-radius:8px;background:var(--bg2)}$ .mb .ic{width:22px;height:22px}' +
        '$ .vp{width:180px;height:210px}$ .pg{padding-top:12px}$ .dr{position:absolute;left:0;top:0;bottom:0;width:122px;background:#fff;padding:12px 8px;display:flex;flex-direction:column;gap:2px}' +
        '$ .pf{display:flex;align-items:center;gap:6px;padding-bottom:10px;margin-bottom:4px;border-bottom:1px solid var(--ln)}$ .pf .av{width:26px;height:26px;font-size:10px}' +
        '$ .dr > span{display:flex;align-items:center;gap:8px;padding:6px 4px;font-size:12px}$ .dr .ic{width:15px;height:15px;color:var(--mut)}$ .dr{transition:transform .3s cubic-bezier(.2,.8,.3,1)}$ .dr.hz{transform:translateX(-102%)}$ .dm2{transition:opacity .3s}$ .dm2.hz{opacity:0}',
      // 햄버거 버튼을 누르면 옆에서 서랍이 밀려 나오고 뒤가 어두워진다. 어두운 곳을 누르면 닫힌다
      init: S => { S.on('.dr', 'hz'); S.on('.dm2', 'hz'); },
      play: async S => {
        await S.tap('.mb'); S.off('.dr', 'hz'); S.off('.dm2', 'hz'); await S.w(1200);
        await S.tap('.s2 .dm2', { x: .85, y: .5 }); S.on('.dr', 'hz'); S.on('.dm2', 'hz'); S.hide(); await S.w(500);
      },
    },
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
    },
  });

  T(N, {
    id: 'lightbox', ko: '라이트박스', en: 'Lightbox',
    ai: 'Lightbox',
    desc: '작은 사진을 누르면 어두운 배경 위에 크게 띄워 보여 줌',
    aka: ['이미지 뷰어', '사진 확대 보기', '갤러리 뷰어', '이미지 팝업'],
    find: '사진 누르면 크게 보기 이미지 확대 검은 배경 사진 넘기기',
    more: '작은 사진을 누르면 어두운 배경 위에 크게 보여 주는 보기 화면\n## 사용\n- 상품 사진, 갤러리, 게시글 첨부 사진\n## 효과\n- 집중: 주변을 어둡게 해 사진만 보게 함\n- 맥락 유지: 닫으면 원래 페이지 그 자리\n## 구현\n- 좌우로 넘겨 다른 사진, ‘2 / 8’ 개수 표시\n- [[pinch-zoom|핀치]]로 확대\n- 작은 사진에서 커지는 [[shared-element|공유 요소 전환]]\n## 대안\n- [[carousel|캐러셀]]: 페이지 안에서 바로 넘겨 볼 때',
    ask: '리뷰 사진 썸네일을 누르면 lightbox로 크게 열어 줘. 좌우로 넘기면 다른 사진을 보여 줘. X를 누르면 닫아 줘.',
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
    id: 'permission', ko: '권한 요청', en: 'Permission Request / Priming',
    ai: 'Permission priming screen',
    desc: '알림·위치·카메라 사용 허락을 받기 전후에 띄우는 안내',
    aka: ['권한 팝업', '접근 권한 안내', '프리퍼미션', '권한 프라이밍', '알림 허용 요청'],
    find: '알림 허용 위치 권한 카메라 접근 허용 안 함 허용 팝업 접근 권한 안내',
    more: '운영체제의 권한 요청 창을 띄우기 전에, 왜 필요한지 앱이 먼저 설명하는 화면(permission priming)\n## 사용\n- 알림, 위치, 카메라처럼 운영체제 권한이 필요한 기능을 처음 쓸 때\n## 효과\n- 허용률 향상: 이유를 알면 더 많이 허용함\n- 기회 보존: 운영체제 창은 한 번 거절되면 다시 띄우기 어려움. 앱 화면에서 거절하면 나중에 다시 물을 수 있음\n## 구현\n- 기능을 쓰려는 바로 그 순간에 물음. 앱을 켜자마자 묻지 않음\n## 대안\n- [[onboarding|온보딩]]: 앱 소개 중에 함께 물을 때',
    ask: '알림 권한을 바로 요청하지 마. 먼저 permission priming screen을 bottom sheet로 보여 줘. 문구는 ‘배송 소식을 알려 드릴까요?’야. ‘알림 받기’를 누르면 그때 시스템 권한 창을 열어 줘.',
    rel: ['bottom-sheet', 'modal', 'onboarding'],
    demo: {
      html: '<div class="phone"><div class="pg">' + H.lines([60, 90, 80, 70]) + '</div><div class="dim"></div><div class="pp"><div class="bi">' + I.bell + '</div><b>배송 소식을 알려 드릴까요?</b><span>출발·도착 때만 알림을 보내요</span><button class="btn full sm2 al2">알림 받기</button><span class="lt">나중에</span></div><div class="os"><b>‘마켓’에서 알림을 보내고자 합니다</b><div class="ob"><span>허용 안 함</span><span class="ok4">허용</span></div></div></div>',
      css: '$ .pg{padding:18px 10px}$ .pp{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:16px 16px 0 0;padding:12px 10px 8px;text-align:center;z-index:6;transform:translateY(105%);transition:transform .35s cubic-bezier(.3,.8,.3,1)}$ .pp.on{transform:none}' +
        '$ .bi{width:34px;height:34px;margin:0 auto 6px;border-radius:50%;background:var(--b2);color:var(--b);display:grid;place-items:center}$ .pp b{display:block;font-size:11px}$ .pp>span{display:block;font-size:9px;color:var(--mut);margin:2px 0 8px}$ .pp .lt{margin:6px 0 0}' +
        '$ .os{position:absolute;left:14px;right:14px;top:50px;background:rgba(245,245,247,.97);border-radius:12px;text-align:center;z-index:8;overflow:hidden;opacity:0;transform:scale(1.1);transition:all .2s}$ .os.on{opacity:1;transform:none}$ .os b{display:block;font-size:9.5px;padding:12px 10px}' +
        '$ .ob{display:flex;border-top:1px solid #d1d6db}$ .ob span{flex:1;padding:7px 0;font-size:10px;color:#0a84ff}$ .ob span+span{border-left:1px solid #d1d6db;font-weight:700}',
      play: async S => {
        await S.w(500); S.on('.dim'); S.on('.pp');
        await S.w(1200);
        await S.tap('.al2'); S.off('.pp'); await S.w(300); S.on('.os');
        await S.w(1000);
        await S.tap('.ok4', { nopress: true }); S.off('.os'); S.off('.dim');
        await S.w(500); S.hide();
      },
    },
  });

  T(N, {
    id: 'push-notification', ko: '푸시 알림', en: 'Push Notification / Heads-up',
    ai: 'Push notification',
    desc: '앱을 안 보고 있어도 화면 위에서 내려오는 알림',
    aka: ['헤드업 알림', '알림 배너(OS)', '노티', '노티피케이션', '인앱 알림'],
    find: '위에서 내려오는 알림 휴대폰 알림 카톡 오듯 상단 알림 배너',
    more: '앱을 보고 있지 않아도 서버가 보내 휴대폰 화면 위에 내려오는 알림\n## 사용\n- 메시지, 배송 상태, 예약 알림처럼 사용자가 지금 알아야 할 일\n## 효과\n- 재방문: 앱 밖에 있는 사용자를 다시 부름\n- 단점: 너무 자주 보내면 알림을 끔\n## 구현\n- 운영체제 허락이 필요 → [[permission|권한 요청]]\n- 앱 안에서 비슷하게 띄우면 in-app notification\n## 대안\n- [[toast|토스트]], [[banner|배너]]: 앱 안의 알림\n- [[badge|뱃지]]: 조용히 개수만',
    ask: '배송이 시작되면 ‘상품이 출발했어요’ push notification을 보내 줘. 알림을 누르면 배송 조회 화면을 열어 줘.',
    rel: ['toast', 'banner', 'badge'],
    demo: {
      html: '<div class="phone"><div class="stat" style="color:#fff;position:relative;z-index:1"><span>9:41</span><span>●●●</span></div><div class="ls2"><div class="tm">9:41</div><div class="dt">12월 4일 목요일</div></div><div class="pn"><div class="ap">' + I.truck + '</div><div class="grow"><div class="between"><b>배송 알림</b><span class="mut">지금</span></div><div>상품이 출발했어요! 내일 도착 예정</div></div></div></div>',
      css: '$ .phone{background:linear-gradient(160deg,#5b6cc9,#a46fb8)}$ .ls2{color:#fff;text-align:center;margin-top:20px}$ .tm{font-size:34px;font-weight:300;letter-spacing:-.02em}$ .dt{font-size:9px;opacity:.85}' +
        '$ .pn{position:absolute;left:6px;right:6px;top:8px;background:rgba(255,255,255,.92);backdrop-filter:blur(10px);border-radius:12px;padding:7px;display:flex;gap:6px;font-size:8.5px;transform:translateY(-120%);transition:transform .45s cubic-bezier(.3,.9,.3,1.1);box-shadow:0 6px 18px rgba(0,0,0,.2);z-index:3}' +
        '$ .pn.on{transform:none}$ .pn b{font-size:9px}$ .ap{width:22px;height:22px;border-radius:6px;background:var(--b);color:#fff;display:grid;place-items:center;flex:none}$ .ap .ic{width:13px;height:13px}',
      play: async S => {
        await S.w(500);
        S.on('.pn');
        await S.w(2000);
        S.off('.pn');
        await S.w(500);
      },
    },
  });

  T(N, {
    id: 'success-check', ko: '완료 표시', en: 'Success Checkmark / Confetti',
    ai: 'Success feedback',
    desc: '끝났을 때 체크 표시가 그려지거나 색종이가 터짐',
    aka: ['완료 애니메이션·컨페티', '완료 애니메이션', '성공 화면', '완료 화면', '체크 애니메이션', '컨펌 화면'],
    find: '체크 표시 그려짐 완료 화면 성공 초록 체크 결제 완료 동그라미 체크 색종이 터짐 축하 폭죽',
    more: '작업이 성공적으로 끝났음을 움직임으로 알리는 표시\n## 사용\n- success checkmark: 주문, 송금, 제출 완료 화면\n- confetti: 목표 달성, 첫 구매처럼 특별한 순간\n## 효과\n- 안심: 작업이 확실히 끝났음을 앎\n- 성취감: confetti로 축하 분위기\n## 구현\n- 체크 표시가 선으로 그려짐\n- 아래에 다음 행동 버튼\n- confetti는 자주 쓰면 의미가 약해짐\n## 대안\n- [[toast|토스트]]: 작은 작업의 결과',
    ask: '송금이 끝나면 success checkmark animation을 보여 줘. 초록 원 안에 체크 표시를 그려 줘. 첫 주문을 완료하면 화면 위에서 confetti animation을 터뜨려 줘. ‘첫 주문 축하해요!’ 문구도 보여 줘.',
    rel: ['toast', 'count-up'],
    parts: [
      ['.s1 .ck', 'Success checkmark', '체크 표시', 1, .5],
      ['.s1 .btn', 'Next action', '다음 행동 버튼', 1, .5],
      ['.s2 .pc:nth-child(3)', 'Confetti', '컨페티', .5, 0],
    ],
    anat: {
      cols: [['체크 애니메이션', 'Success checkmark', ['.s1']], ['컨페티', 'Confetti', ['.s2']]],
      side: { 0: 'r', 2: 't' },
      html: '<div class="sp s1"><svg class="ck" viewBox="0 0 52 52"><circle cx="26" cy="26" r="23"/><path d="M15 27l7 7 15-16"/></svg><b>송금을 완료했어요</b><span class="cap">홍길동님에게 50,000원</span><span class="btn">확인</span></div>' +
        '<div class="sp s2">' + [[12, 8, 20, '#3182f6'], [40, 30, -30, '#f04452'], [78, 4, 45, '#ffc23d'], [120, 22, 10, '#12b886'], [160, 6, -50, '#ae3ec9'], [190, 34, 30, '#ff922b'], [20, 120, 60, '#ffc23d'], [70, 132, -20, '#12b886'], [150, 128, 15, '#3182f6'], [196, 112, -35, '#f04452']].map(p => '<i class="pc" style="left:' + p[0] + 'px;top:' + p[1] + 'px;transform:rotate(' + p[2] + 'deg);background:' + p[3] + '"></i>').join('') + '<b>첫 주문 축하해요!</b><span class="cap">1,000 포인트를 드렸어요</span></div>',
      css: '$ .sp{display:flex;flex-direction:column;align-items:center;gap:4px;width:210px}$ .ck{width:52px;height:52px;margin-bottom:6px}$ .ck circle{fill:#e6f8f1;stroke:var(--grn);stroke-width:3}$ .ck path{fill:none;stroke:var(--grn);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}' +
        '$ .s1 .btn{width:100%;height:36px;margin-top:10px;border-radius:8px}$ .s2{height:150px;justify-content:center}$ .pc{position:absolute;width:8px;height:11px;border-radius:2px}',
      init: S => {
        S.css('.ck path', { strokeDasharray: 34, strokeDashoffset: 34 }); S.css('.ck circle', { transformOrigin: '26px 26px', transform: 'scale(.6)', opacity: 0 });
        S.qa('.pc').forEach(e => { e.dataset.t = e.style.transform; e.style.opacity = 0; });
      },
      play: async S => {
        await S.anim(300, t => S.css('.ck circle', { transform: 'scale(' + (.6 + .4 * t) + ')', opacity: t }), 'out');
        await S.anim(400, t => S.css('.ck path', { strokeDashoffset: 34 * (1 - t) }), 'out');
        await S.w(800);
        await S.anim(1100, (t, l) => S.qa('.pc').forEach((e, i) => {
          e.style.transform = 'translateY(' + (-70 * (1 - t)) + 'px) ' + e.dataset.t.replace(/-?\d+/, n => +n + 240 * (1 - t) * (i % 2 ? 1 : -1));
          e.style.opacity = Math.min(1, l * 4);
        }), 'out');
        await S.w(1400);
      },
    },
    merged: [
      { id: 'confetti', ko: '컨페티', part: 'Confetti', en: 'Confetti animation',
        aka: ['폭죽 효과', '축하 애니메이션', '색종이 효과', '파티클'],
        find: '색종이 터짐 축하 폭죽 빵빠레 완료 축하 효과' },
    ],
    demo: {
      html: '<div class="scr" style="text-align:center;overflow:visible;height:120px"><div class="v1"><svg class="ck" viewBox="0 0 52 52"><circle cx="26" cy="26" r="23"/><path d="M15 27l7 7 15-16"/></svg><div class="t1 mt8 tt">송금을 완료했어요</div><div class="t2">홍길동님에게 50,000원</div></div>' +
        '<div class="v2"><div class="t1">첫 주문 축하해요!</div><div class="t2">1,000 포인트를 드렸어요</div></div></div><div class="cf"></div>',
      css: '$ .v1,$ .v2{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);transition:opacity .3s}$ .v2{opacity:0}$ .v2.on{opacity:1}$ .v1.off{opacity:0}' +
        '$ .ck{width:52px;height:52px}$ .ck circle{fill:#e6f8f1;stroke:var(--grn);stroke-width:3;stroke-dasharray:145;stroke-dashoffset:145}$ .ck.on circle{animation:ckc .5s ease-out forwards}' +
        '$ .ck path{fill:none;stroke:var(--grn);stroke-width:4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:40;stroke-dashoffset:40}$ .ck.on path{animation:ckp .35s .45s ease-out forwards}' +
        '@keyframes ckc{to{stroke-dashoffset:0}}@keyframes ckp{to{stroke-dashoffset:0}}$ .tt{opacity:0}$ .ck.on+.tt{animation:msIn2 .4s .6s both}@keyframes msIn2{from{opacity:0;transform:translateY(6px)}to{opacity:1}}' +
        '$ .cf{position:absolute;inset:0;pointer-events:none}$ .cf i{position:absolute;left:50%;top:45%;width:7px;height:10px;border-radius:2px}',
      play: async S => {
        S.on('.ck');
        await S.w(2200);
        S.on('.v1', 'off'); S.on('.v2');
        await S.w(300);
        const cf = S.q('.cf');
        const cols = ['#3182f6', '#f04452', '#ffc23d', '#12b886', '#ae3ec9', '#ff922b'];
        const ps = [];
        let sd = 7; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
        for (let i = 0; i < 46; i++) {
          const e = document.createElement('i');
          e.style.background = cols[i % cols.length];
          cf.appendChild(e);
          const a = rnd() * Math.PI * 2, v = 60 + rnd() * 110;
          ps.push({ e, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90, r: rnd() * 720 });
        }
        await S.anim(1800, (t, raw) => {
          const s = raw * 1.8;
          ps.forEach(p => { p.e.style.transform = 'translate(' + p.vx * s + 'px,' + (p.vy * s + 140 * s * s) + 'px) rotate(' + p.r * s + 'deg)'; p.e.style.opacity = 1 - raw * raw; });
        }, 'lin');
        await S.w(300);
      },
    },
  });

  T(N, {
    id: 'empty-state', ko: '빈 상태', en: 'Empty State',
    ai: 'Empty state',
    desc: '보여 줄 내용이 없을 때 그 이유와 다음 행동을 알려 주는 화면',
    aka: ['엠티 스테이트', '빈 화면', '제로 스테이트', '결과 없음', 'No Data'],
    find: '아무것도 없을 때 화면 내역 없음 비어 있음 검색 결과 없음 일러스트',
    more: '보여 줄 내용이 없을 때, 빈 화면 대신 보여 주는 안내 화면\n## 사용\n- 아직 데이터가 없을 때(첫 사용), 검색 결과가 없을 때, 모두 처리했을 때\n## 효과\n- 오해 방지: 오류가 아니라 비어 있을 뿐임을 알림\n- 다음 행동: 무엇을 하면 채워지는지 버튼으로 안내\n## 구현\n- 아이콘이나 그림, 안내 문구, 행동 버튼\n## 대안\n- [[error-state|에러 화면]]: 불러오기에 실패했을 때\n- [[skeleton|스켈레톤]]: 아직 불러오는 중일 때',
    ask: '장바구니가 비었을 때 empty state를 보여 줘. 가운데에 아이콘, ‘장바구니가 비어 있어요’ 문구, ‘상품 둘러보기’ 버튼을 넣어 줘.',
    rel: ['error-state', 'skeleton', 'banner'],
    demo: {
      html: '<div class="scr" style="text-align:center"><div class="ic2">' + I.cart + '</div><div class="t3 mt8">장바구니가 비어 있어요</div><div class="t2">마음에 드는 상품을 담아 보세요</div><button class="btn sec mt12 go">상품 둘러보기</button></div>',
      css: '$ .ic2{width:52px;height:52px;margin:0 auto;border-radius:50%;background:var(--bg2);display:grid;place-items:center;color:#b0b8c1;animation:eb 2.4s ease-in-out infinite}$ .ic2 .ic{width:24px;height:24px}@keyframes eb{50%{transform:translateY(-4px)}}',
      play: async S => { await S.w(1500); await S.tap('.go'); await S.w(400); S.hide(); },
    },
  });

  T(N, {
    id: 'error-state', ko: '에러 화면', en: 'Error State',
    ai: 'Error state with retry',
    desc: '불러오기에 실패했을 때 원인과 ‘다시 시도’를 보여 주는 화면',
    aka: ['오류 화면', '에러 페이지', '404 페이지', '네트워크 오류 화면', 'Retry'],
    find: '오류 났을 때 화면 다시 시도 버튼 인터넷 연결 끊김 404 페이지 없음',
    more: '불러오기에 실패했을 때 무엇이 잘못됐는지 알리고 다시 시도하게 하는 화면\n## 사용\n- 네트워크 오류, 서버 오류, 없는 주소(404 page)\n## 효과\n- 불안 해소: 쉬운 말로 무슨 일인지 알림\n- 복구: ‘다시 시도’ 버튼으로 바로 해결\n## 구현\n- 그림, 쉬운 오류 문구(오류 코드는 작게), 다시 시도 버튼\n## 대안\n- [[empty-state|빈 상태]]: 오류가 아니라 내용이 없을 때\n- [[banner|배너]]: 화면 일부만 실패했을 때',
    ask: '목록 불러오기에 실패하면 error state를 보여 줘. 문구는 ‘연결이 불안정해요’, 버튼은 ‘다시 시도’야. 버튼을 누르면 목록을 다시 불러와 줘.',
    rel: ['empty-state', 'spinner', 'banner'],
    parts: [
      ['.ic2', 'Illustration', '그림', .5, 0],
      ['.er .t3', 'Message', '안내 문구', 1, .5],
      ['.rt', 'Retry button', '다시 시도 버튼', 1, .5],
    ],
    anat: {
      html: '<div class="sp er"><div class="ic2">' + I.wifi + '</div><div class="t3">연결이 불안정해요</div><div class="cap">네트워크 상태를 확인해 주세요</div><span class="btn out rt">' + I.refresh + '다시 시도</span></div>',
      css: '$ .er{display:flex;flex-direction:column;align-items:center;gap:4px;width:220px}$ .ic2{width:56px;height:56px;border-radius:50%;background:#e5e8eb;display:grid;place-items:center;margin-bottom:6px}$ .ic2 .ic{width:26px;height:26px;color:var(--mut)}' +
        '$ .t3{font-size:14px;font-weight:700}$ .rt{margin-top:10px;height:34px;border-radius:8px;box-shadow:none;border:1px solid #d1d6db}$ .rt .ic{width:14px;height:14px}',
    },
    demo: {
      html: '<div class="scr" style="text-align:center;height:160px"><div class="er"><div class="ic2">' + I.wifi + '</div><div class="t3 mt8">연결이 불안정해요</div><div class="t2">네트워크 상태를 확인해 주세요</div><button class="btn out mt8 rt">' + I.refresh + '다시 시도</button></div><div class="ok3">' + H.rows([['새 소식 3개', '', 'c2'], ['오늘의 추천', '', 'c3']]) + '</div></div>',
      css: '$ .ic2{width:44px;height:44px;margin:0 auto;border-radius:50%;background:#fff0f1;display:grid;place-items:center;color:var(--red)}$ .ic2 .ic{width:22px;height:22px}$ .rt .ic{width:13px;height:13px}' +
        '$ .er,$ .ok3{transition:opacity .3s}$ .ok3{position:absolute;inset:14px;opacity:0;text-align:left}$ .ok3.on{opacity:1}$ .er.off{opacity:0}',
      play: async S => {
        await S.w(900);
        await S.tap('.rt');
        S.q('.rt').innerHTML = '<div class="spin"></div>';
        S.hide();
        await S.w(900);
        S.on('.er', 'off'); S.on('.ok3');
        await S.w(1200);
      },
    },
  });

  T(N, {
    id: 'dark-mode', ko: '다크 모드', en: 'Dark Mode',
    ai: 'Dark mode',
    desc: '배경을 어둡게, 글자를 밝게 바꾼 화면 테마',
    aka: ['다크 테마', '어두운 모드', '야간 모드', '테마 전환', '라이트/다크'],
    find: '검은 배경 어두운 화면 밤 모드 테마 바꾸기 달 아이콘',
    more: '어두운 배경에 밝은 글자를 쓰는 테마\n## 사용\n- 어두운 곳에서 오래 보는 앱, 사용자가 선택할 때\n## 효과\n- 눈부심 감소: 밤에 화면이 덜 밝음\n- 배터리 절약: OLED 화면에서\n## 구현\n- 시스템 설정을 따르거나 앱 안의 [[checkbox|토글 스위치]]\n- 배경은 순수한 검정보다 짙은 회색, 글자는 순수한 흰색보다 옅게\n## 대안\n- 없음. 밝은 테마와 짝을 이룸',
    ask: '설정에 테마 선택(라이트/다크/시스템 설정)을 넣어 줘. dark mode에서는 배경을 #121212, 카드를 #1E1E1E로 해 줘.',
    rel: ['checkbox', 'tabs'],
    demo: {
      html: '<div class="phone thm"><div class="hd4"><b>설정</b><span class="mo">' + I.moon + '</span></div><div class="cd3"><div class="th c3"></div><div><b>홍길동</b><div class="sub2">프로필 편집</div></div></div><div class="cd3 r2"><span>알림</span><i class="tg5"></i></div><div class="cd3 r2"><span>다크 모드</span><i class="tg5 dk"></i></div></div>',
      css: '$ .thm{--pb:#f2f4f6;--pc:#fff;--pt:#191f28;--pm:#8b95a1;background:var(--pb);color:var(--pt);transition:background .4s,color .4s}$ .thm.dark{--pb:#121417;--pc:#1f2329;--pt:#eef1f5;--pm:#8d97a5}' +
        '$ .hd4{display:flex;justify-content:space-between;align-items:center;padding:16px 10px 6px;font-size:12px}$ .mo{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--pc);transition:background .4s}$ .mo .ic{width:13px;height:13px}' +
        '$ .cd3{margin:6px 8px 0;padding:8px;border-radius:10px;background:var(--pc);display:flex;align-items:center;gap:8px;font-size:10.5px;transition:background .4s}$ .cd3 .th{width:26px;height:26px;border-radius:50%}$ .sub2{font-size:9px;color:var(--pm)}$ .r2{justify-content:space-between}' +
        '$ .tg5{width:28px;height:16px;border-radius:8px;background:#c4cad1;position:relative;transition:background .3s}$ .tg5::after{content:"";position:absolute;left:2px;top:2px;width:12px;height:12px;border-radius:50%;background:#fff;transition:transform .3s}$ .tg5:not(.dk){background:var(--b)}$ .tg5:not(.dk)::after{transform:translateX(12px)}$ .thm.dark .tg5.dk{background:var(--b)}$ .thm.dark .tg5.dk::after{transform:translateX(12px)}',
      play: async S => {
        await S.tap('.tg5.dk', { nopress: true }); S.on('.thm', 'dark'); S.q('.mo').innerHTML = I.sun;
        await S.w(1500);
        await S.tap('.tg5.dk', { nopress: true }); S.off('.thm', 'dark'); S.q('.mo').innerHTML = I.moon;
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
    ask: '앱을 실행하면 splash screen을 1초 보여 줘. 흰 배경 가운데에 로고가 살짝 커지며 나타나게 해 줘. 그다음 홈으로 fade 전환해 줘.',
    rel: ['onboarding', 'push'],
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
    id: 'tag', ko: '태그', en: 'Tag / Label / Chip',
    ai: 'Tag',
    desc: '상태를 알리는 글자 상자와 누를 수 있는 작은 선택값',
    aka: ['태그·칩', '태그', '라벨', '상태 라벨', '상태 뱃지', '플래그', '스티커'],
    find: '배송중 표시 작은 색깔 박스 상태 표시 품절 NEW BEST 라벨 알약 모양 작은 버튼 추천 검색어',
    more: '상태나 분류를 알려 주는 작은 글자 상자\n## 사용\n- tag: 누를 수 없음. ‘배송 중’, ‘품절’, ‘NEW’\n- chip: 누를 수 있음. filter chip, choice chip, input chip, suggestion chip\n## 효과\n- 빠른 분류: 글을 읽지 않고 상태를 앎\n- 종류 구분: 색으로 나눔\n## 구현\n- 짧은 글자. 색만이 아니라 글자로도 구분\n## 대안\n- [[filter-chip|필터 칩]]: 목록을 거르는 chip\n- [[tag-input|태그 입력]]: 입력값을 chip으로 바꾸는 칸\n- [[badge|뱃지]]: 아이콘에 붙는 개수',
    ask: '주문 목록의 주문 상태를 색깔 status tag로 보여 줘. 결제 완료는 파랑, 배송 중은 주황, 배송 완료는 초록으로 해 줘. 검색창 아래에는 추천 검색어를 chip으로 보여 줘. chip을 누르면 그 검색어로 바로 검색해 줘.',
    rel: ['badge', 'filter-chip', 'tag-input'],
    parts: [
      ['.s1 .tg2:nth-child(1)', 'Status tag', '태그', 1, .5],
      ['.s2 .chip:nth-child(1)', 'Chip', '칩', .5, 0],
      ['.s2 .fl', 'Input filled by chip', '칩을 누르면 채워지는 칸', 1, .5],
    ],
    anat: {
      cols: [['태그', 'Tag', ['.s1']], ['칩', 'Chip', ['.s2']]],
      html: '<div class="sp s1"><i class="tg2 k0">결제 완료</i><i class="tg2 k1">배송 중</i><i class="tg2 k2">배송 완료</i></div>' +
        '<div class="sp s2"><div class="cs"><span class="chip">크리스마스 선물</span><span class="chip">패딩</span><span class="chip">가습기</span></div><div class="fl">' + I.search + '<span>패딩</span></div></div>',
      css: '$ .s1{display:flex;flex-direction:column;align-items:flex-start;gap:8px}$ .tg2{font-style:normal;font-size:12px;font-weight:700;padding:4px 9px;border-radius:6px}$ .k0{background:#e8f1fe;color:#1b64da}$ .k1{background:#fff1e0;color:#d9480f}$ .k2{background:#e3f8ee;color:#0c8a5f}' +
        '$ .cs{display:flex;gap:6px;margin-bottom:10px}$ .chip{height:30px;padding:0 12px;font-size:12px}$ .fl{width:200px}$ .fl .ic{margin:0}',
    },
    merged: [
      { id: 'chip', ko: '칩', part: 'Chip', en: 'Chip',
        aka: ['필 버튼', '알약 버튼', '칩 버튼', 'Pill', '태그 버튼', '추천 칩', 'Suggestion Chip'],
        find: '알약 모양 동그란 네모 작은 버튼 선택된 키워드 둥근 라벨 추천 검색어 버튼' },
    ],
    demo: {
      html: '<div class="scr"><div class="or"><span class="grow">주문 #2041 · 머플러</span><i class="tg2 k0">결제 완료</i></div><div class="or"><span class="grow">주문 #2040 · 장갑</span><i class="tg2 k1">배송 중</i></div>' +
        '<div class="t2 mt8">추천 검색어</div><div class="hstack mt4 wr"><span class="chip">크리스마스 선물</span><span class="chip">패딩</span><span class="chip">가습기</span></div><div class="fld mt8"><span class="tx"></span></div></div>',
      css: '$ .or{display:flex;align-items:center;padding:6px 0;border-bottom:1px solid var(--ln);font-size:11.5px}' +
        '$ .tg2{font-style:normal;font-size:10px;font-weight:700;padding:3px 7px;border-radius:6px;transition:all .3s}$ .k0{background:#e8f1fe;color:#1b64da}$ .k1{background:#fff1e0;color:#d9480f}$ .k2{background:#e3f8ee;color:#0c8a5f}' +
        '$ .wr{flex-wrap:wrap}$ .chip{height:24px;font-size:10.5px}$ .fld{height:30px}',
      play: async S => {
        const tg = S.qa('.tg2');
        await S.w(800);
        tg[0].className = 'tg2 k1'; tg[0].textContent = '배송 중';
        await S.w(700);
        tg[1].className = 'tg2 k2'; tg[1].textContent = '배송 완료';
        await S.w(700);
        for (const n of [2, 3]) {
          const s = '.chip:nth-child(' + n + ')';
          await S.tap(s); S.on(s);
          S.txt('.tx', S.q(s).textContent); S.on('.fld');
          await S.w(800); S.off(s); S.off('.fld');
        }
        S.txt('.tx', '');
        tg[0].className = 'tg2 k0'; tg[0].textContent = '결제 완료';
        tg[1].className = 'tg2 k1'; tg[1].textContent = '배송 중';
        S.hide();
      },
    },
  });

  T(N, {
    id: 'price', ko: '할인 가격 표시', en: 'Price with Discount',
    ai: 'Strikethrough discount price',
    desc: '원래 가격에 취소선을 긋고 할인율과 판매가를 강조',
    aka: ['취소선 가격', '정가 할인가', '할인율 표시', '세일 가격'],
    find: '취소선 가격 줄 그어진 가격 빨간 할인율 퍼센트 원가 할인가',
    more: '정가에 취소선을 긋고, 할인율과 판매가를 강조하는 가격 표시\n## 사용\n- 한국 쇼핑몰의 할인 상품\n## 효과\n- 할인 인지: 원래 가격과 비교해 싸다는 것을 바로 앎\n## 구현\n- 정가: 회색 취소선\n- 할인율: 빨간 굵은 글씨, 판매가 앞\n- 판매가: 검정 굵은 글씨\n## 대안\n- [[tag|태그]]: ‘특가’처럼 글자로만 알릴 때',
    ask: '상품 카드 가격을 strikethrough discount price로 보여 줘. 정가 49,000원은 회색 취소선으로 위에 둬. 그 아래에 빨간 ‘20%’와 굵은 ‘39,200원’을 넣어 줘.',
    rel: ['tag', 'card'],
    demo: {
      html: '<div class="scr" style="display:flex;gap:12px;align-items:center"><div class="th c4" style="width:72px;height:72px"></div><div><div class="sm">캐시미어 머플러</div><div class="og">49,000원</div><div class="hstack"><b class="rt4">20%</b><b class="sp3">39,200원</b></div><span class="tg3">오늘 출발</span></div></div>',
      css: '$ .og{font-size:11px;color:#b0b8c1;text-decoration:line-through;margin-top:2px;opacity:0;transition:opacity .3s}$ .rt4{color:var(--red);font-size:16px;opacity:0;transform:scale(.6);transition:all .3s cubic-bezier(.3,.9,.3,1.5)}$ .sp3{font-size:16px}' +
        '$ .tg3{display:inline-block;margin-top:5px;font-size:9px;font-weight:700;color:#0c8a5f;background:#e3f8ee;padding:2px 6px;border-radius:5px}$ .on{opacity:1 !important;transform:none !important}',
      init: S => S.txt('.sp3', '49,000원'),
      play: async S => {
        await S.w(800);
        S.on('.og'); await S.w(300); S.on('.rt4'); await S.w(200);
        await S.anim(600, t => S.txt('.sp3', Math.round((49000 - 9800 * t) / 100) * 100 > 0 ? (Math.round((49000 - 9800 * t) / 100) * 100).toLocaleString() + '원' : ''), 'out');
        await S.w(1500);
      },
    },
  });

  T(N, {
    id: 'kbd', ko: '단축키 표시', en: 'Keyboard Shortcut Hint (Kbd)',
    ai: 'Keyboard shortcut hint',
    desc: '메뉴 옆에 키보드 단축키를 키캡 모양으로 보여 줌',
    aka: ['키캡', 'Kbd', '단축키 힌트', '키보드 단축키 라벨'],
    find: '메뉴 옆 ctrl c 단축키 표시 키보드 키 모양 커맨드 키',
    more: '메뉴나 버튼 옆에 ⌘C, Ctrl+K 같은 단축키를 작은 키 모양으로 보여 주는 표시\n## 사용\n- [[dropdown-menu|드롭다운 메뉴]], [[command-palette|커맨드 팔레트]], [[tooltip|툴팁]]\n## 효과\n- 학습: 자주 쓰는 기능의 단축키를 자연스럽게 익힘\n- 숙련자 속도: 마우스 없이 더 빨리\n## 구현\n- HTML <kbd> 태그\n- 운영체제에 맞춰 ⌘(Mac)와 Ctrl(Windows)을 바꿈\n## 대안\n- 없음. 메뉴 항목에 붙는 부가 표시',
    ask: '편집 메뉴의 각 항목 오른쪽 끝에 keyboard shortcut hint를 넣어 줘. 회색 키 모양으로 그려 줘. Mac은 ⌘, Windows는 Ctrl로 보여 줘.',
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
    id: 'accordion', ko: '접고 펼치기', en: 'Accordion / Read More',
    ai: 'Expand and collapse',
    desc: '접어 둔 내용을 눌러서 펼치고 다시 접는 UI',
    aka: ['아코디언·더보기', '아코디언', '접이식 메뉴', '펼침 메뉴', '익스팬더', 'Collapse', '토글 목록', 'FAQ 목록'],
    find: '누르면 펼쳐짐 접었다 폈다 자주 묻는 질문 FAQ 화살표 눌러서 내용 보기 글 더보기 긴 글 접힘',
    more: '긴 내용을 접어 두고, 사용자가 누를 때만 펼쳐 보게 하는 방식\n## 사용\n- accordion: 제목을 누르면 아래 내용이 펼쳐짐. FAQ, 설정 묶음처럼 항목이 많을 때\n- read more toggle: 긴 글을 몇 줄만 보여 주고 ‘더보기’. 리뷰, 소개 글\n## 효과\n- 화면 정리: 제목만 훑고 필요한 것만 엶\n- 찾기 쉬움: 질문 목록이 한 화면에 들어옴\n## 구현\n- 오른쪽 ▾ 아이콘이 열리면 뒤집힘\n- 하나만 펼치는 방식과 여러 개를 함께 펼치는 방식\n- 더보기를 누르면 ‘접기’로 바뀜\n## 대안\n- [[truncate|말줄임]]: 펼칠 필요 없이 잘라서 보여 줄 때\n- [[pagination|페이지네이션]](load more): 항목을 더 불러올 때\n- [[tree|트리 뷰]]: 여러 단계 계층',
    ask: 'FAQ를 accordion으로 만들어 줘. 질문을 누르면 답을 부드럽게 펼치고 화살표를 위로 돌려 줘. 리뷰 본문에는 read more toggle을 넣어 줘. 처음에는 2줄만 보여 주고 ‘더보기’를 누르면 전체를 펼쳐 줘.',
    rel: ['truncate', 'tree', 'pagination'],
    parts: [
      ['.ac:nth-child(1) .q', 'Accordion header', '질문 줄', 0, .5],
      ['.ac:nth-child(1) .q .ic', 'Chevron', '펼침 화살표', 1, .5],
      ['.ac:nth-child(1) .a', 'Panel', '펼쳐지는 내용', 0, .5],
      ['.rv', 'Truncated text', '잘린 글', 0, .5],
      ['.mr2', 'Read more toggle', '더보기 버튼', 1, .5],
    ],
    anat: {
      cols: [['아코디언', 'Accordion', ['.s1']], ['더보기', 'Read more toggle', ['.s3']]],
      html: '<div class="sp s1"><div class="ac op"><div class="q">배송은 얼마나 걸리나요?' + I.chevD + '</div><div class="a">보통 2~3일 안에 도착해요.</div></div><div class="ac"><div class="q">주문을 취소할 수 있나요?' + I.chevD + '</div><div class="a">결제 후 1시간 안에는 바로 취소돼요.</div></div></div>' +
        '<div class="sp s3"><p class="rv">두께감이 적당해서 한겨울에도 충분히 따뜻해요. 소매 기장도 딱 맞고 색감이 사진보다 더 예뻐요. 세탁 후에도 보풀이 거의 안 생겨요.</p><span class="mr2">더보기</span></div>',
      css: '$ .s1{width:250px}$ .ac{border-bottom:1px solid #d1d6db}$ .ac:first-child{border-top:1px solid #d1d6db}$ .q{display:flex;align-items:center;justify-content:space-between;height:44px;font-weight:700}$ .q .ic{width:16px;height:16px;color:var(--mut)}' +
        '$ .op .q .ic{transform:rotate(180deg)}$ .a{padding:0 0 12px;color:#4e5968;font-size:12.5px}$ .ac:not(.op) .a{display:none}$ .q .ic{transition:transform .2s}$ .q,$ .mr2{cursor:pointer}$ .rv.ex{-webkit-line-clamp:unset}' +
        '$ .nm3{display:block;width:220px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}$ .s3{width:220px}$ .rv{margin:0;color:#4e5968;font-size:12.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}$ .mr2{display:inline-block;margin-top:4px;font-weight:700;color:var(--mut);font-size:12px}',
      live: root => {
        root.addEventListener('click', e => {
          const q = e.target.closest('.q');
          if (q) { const ac = q.parentNode, was = ac.classList.contains('op'); root.querySelectorAll('.ac').forEach(a => a.classList.remove('op')); ac.classList.toggle('op', !was); }
          const m = e.target.closest('.mr2');
          if (m) { const ex = root.querySelector('.rv').classList.toggle('ex'); m.textContent = ex ? '접기' : '더보기'; }
        });
      },
    },
    merged: [
      { id: 'read-more', ko: '더보기 (글 펼치기)', part: 'Read more toggle', en: 'Read more toggle',
        aka: ['더보기', '펼치기', '접기', '전체 보기', 'See More', 'Show More', 'Expandable Text'],
        find: '글 더보기 눌러서 펼치기 긴 글 접힘 ...더보기 접기' },
    ],
    demo: {
      html: '<div class="scr"><p class="rv">두께감이 적당해서 한겨울에도 충분히 따뜻해요. 소매 기장도 딱 맞고 색감이 사진보다 더 예뻐요. 세탁 후에도 보풀이 거의 안 생겨서 만족합니다.</p><span class="mr2">더보기</span>' +
        '<div class="fq"><div class="ac"><div class="q">배송은 얼마나 걸리나요?' + I.chevD + '</div><div class="a"><p>보통 2~3일 안에 도착해요.</p></div></div><div class="ac"><div class="q">주문을 취소할 수 있나요?' + I.chevD + '</div><div class="a"><p>배송 시작 전까지 취소할 수 있어요.</p></div></div></div></div>',
      css: '$ .nm3{display:block;font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}$ .rv{margin:6px 0 2px;font-size:11px;line-height:1.5;color:#333;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}$ .rv.on{-webkit-line-clamp:6}' +
        '$ .mr2{font-size:10.5px;font-weight:700;color:var(--mut);border-radius:5px;padding:2px 3px;transition:background .15s}' +
        '$ .fq{margin-top:6px;border-top:1px solid var(--ln)}$ .ac{border-bottom:1px solid var(--ln)}$ .ac:last-child{border:0}$ .q{display:flex;justify-content:space-between;align-items:center;padding:8px 0;font-weight:700;font-size:11.5px;transition:transform .12s}$ .q .ic{width:14px;height:14px;color:var(--mut);transition:transform .3s}' +
        '$ .a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s}$ .a p{overflow:hidden;margin:0;font-size:11px;color:#4e5968}$ .ac.on .a{grid-template-rows:1fr}$ .ac.on .a p{padding-bottom:8px}$ .ac.on .q .ic{transform:rotate(180deg)}',
      play: async S => {
        await S.w(600);
        await S.tap('.mr2'); S.on('.rv'); S.txt('.mr2', '접기'); await S.w(1400);
        await S.tap('.mr2'); S.off('.rv'); S.txt('.mr2', '더보기'); await S.w(500);
        await S.tap('.ac:nth-child(1) .q'); S.on('.ac:nth-child(1)'); await S.w(1000);
        await S.tap('.ac:nth-child(2) .q'); S.off('.ac'); S.on('.ac:nth-child(2)'); await S.w(1100);
        await S.tap('.ac:nth-child(2) .q'); S.off('.ac'); await S.w(500);
        S.hide();
      },
    },
  });

  T(N, {
    id: 'truncate', ko: '말줄임', en: 'Text Truncation / Ellipsis',
    ai: 'Text truncation with ellipsis',
    desc: '칸보다 긴 글자를 자르고 끝에 ‘…’을 붙임',
    aka: ['말줄임표', '엘립시스', '텍스트 자르기', '줄임표 처리', '...처리', 'Line Clamp', 'Truncation'],
    find: '글자 잘림 점점점 ... 처리 한줄로 자르기 제목 길면 잘림 두줄 말줄임',
    more: '정해진 칸보다 긴 글자를 잘라 내고, 잘린 자리에 ‘…’(ellipsis)을 붙이는 처리\n## 사용\n- 칸 크기가 정해진 곳의 긴 글자(예: 상품명, 파일 이름, 알림 미리보기)\n- 한 줄로 자름: 제목, 표의 칸\n- 여러 줄까지 보여 주고 자름(line clamp): 카드 요약, 리뷰 미리보기\n## 효과\n- 배치 유지: 글자 길이와 상관없이 카드와 줄 높이가 같음\n- 잘림 표시: ‘…’로 글이 더 있다는 것을 알림\n## 구현\n- 한 줄: white-space: nowrap; overflow: hidden; text-overflow: ellipsis\n- 여러 줄: -webkit-line-clamp\n- 잘린 전체 글은 [[tooltip|툴팁]]이나 상세 화면에서 보여 줌\n- 파일 이름은 확장자가 보이게 가운데를 자르기도 함(middle truncation)\n## 대안\n- [[accordion|접고 펼치기]](read more): 그 자리에서 전체를 펼쳐 볼 때',
    ask: '상품 카드의 상품명이 길면 한 줄로 자르고 끝에 ellipsis(…)를 붙여 줘. 상품 설명은 2줄까지 보여 주고 line clamp로 잘라 줘.',
    rel: ['accordion', 'card', 'tooltip'],
    parts: [
      ['.nm3', 'Single-line truncation', '한 줄 말줄임', 1, .5],
      ['.ds3', 'Multi-line clamp', '여러 줄 말줄임', 1, .5],
    ],
    anat: {
      html: '<div class="sp"><b class="nm3">[단독 특가] 프리미엄 구스다운 롱패딩 오버핏 후드 탈부착 겨울 아우터</b><p class="ds3">두께감이 적당해서 한겨울에도 충분히 따뜻해요. 소매 기장도 딱 맞고 색감이 사진보다 더 예뻐요. 세탁 후에도 보풀이 거의 안 생겨요.</p></div>',
      css: '$ .sp{width:220px}$ .nm3{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}$ .ds3{margin:8px 0 0;color:#4e5968;font-size:12.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
    },
    demo: {
      html: '<div class="scr"><div class="pc"><div class="th c4"></div><div class="tx3"><b class="nm3">[단독 특가] 프리미엄 구스다운 롱패딩 오버핏 후드 탈부착 겨울 아우터 5컬러</b><p class="ds3">두께감이 적당해서 한겨울에도 충분히 따뜻해요. 소매 기장도 딱 맞고 색감이 사진보다 더 예뻐요.</p></div></div></div>',
      css: '$ .pc{display:flex;gap:10px;align-items:flex-start;transition:width .8s;width:100%}$ .pc .th{width:54px;height:54px;flex:none}$ .tx3{min-width:0;flex:1}' +
        '$ .nm3{display:block;font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}$ .ds3{margin:4px 0 0;font-size:10.5px;color:#4e5968;line-height:1.5;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}',
      play: async S => {
        await S.w(1000);
        await S.anim(900, t => { S.q('.pc').style.width = (100 - 35 * t) + '%'; });
        await S.w(1200);
        await S.anim(900, t => { S.q('.pc').style.width = (65 + 35 * t) + '%'; });
        await S.w(800);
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
    ask: '업무 목록을 3열 kanban board로 보여 줘. 열은 ‘할 일 / 진행 중 / 완료’야. 카드를 끌어서 다른 열로 옮기게 해 줘.',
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
    id: 'avatar', ko: '아바타', en: 'Avatar',
    ai: 'Avatar',
    desc: '사람을 나타내는 동그란 프로필 이미지',
    aka: ['프로필 사진', '프로필 이미지', '유저 아이콘', '프사'],
    find: '동그란 프로필 사진 사람 얼굴 동그라미 이니셜 동그라미',
    more: '사람을 나타내는 동그란 프로필 이미지\n## 사용\n- 댓글, 채팅, 계정 메뉴, 참가자 목록\n## 효과\n- 빠른 식별: 이름보다 얼굴·색으로 사람을 빨리 찾음\n- presence indicator: 오른쪽 아래 점으로 접속 상태(초록 온라인, 노랑 자리 비움, 빨강 방해 금지, 회색 오프라인)\n## 구현\n- 사진이 없으면 이름 첫 글자나 기본 사람 아이콘\n- avatar stack: 여러 사람을 살짝 겹쳐 나열, 넘치면 ‘+5’\n## 대안\n- [[badge|뱃지]]: 사람이 아니라 개수',
    ask: '댓글 작성자 이름 왼쪽에 32px 원형 avatar를 넣어 줘. 프로필 사진이 없으면 이름 첫 글자와 무작위 배경색으로 보여 줘. avatar 오른쪽 아래에 presence indicator를 붙여 줘. 모임 카드에는 참가자 avatar stack을 넣어 줘. 4명까지 겹쳐 보여 주고 나머지는 ‘+N’ 원으로 표시해 줘.',
    rel: ['badge', 'chat-bubble'],
    parts: [
      ['.s1 .av', 'Image avatar', '사진 아바타', .5, 0],
      ['.s2 .av', 'Initials avatar', '이니셜 아바타', .5, 0],
      ['.s4 .av', 'Fallback avatar', '기본 아바타', .5, 0],
      ['.s2 .sd2', 'Presence indicator', '상태 표시 점', .5, 1],
      ['.ag', 'Avatar stack', '아바타 그룹', 0, .5],
      ['.ag .mr', 'Overflow count', '나머지 인원', 1, .5],
    ],
    anat: {
      html: '<div class="sp r3"><span class="s1"><span class="av im3"><i></i></span></span><span class="s2"><span class="av a2">하</span><i class="sd2"></i></span><span class="s4"><span class="av df">' + I.user + '</span></span></div>' +
        '<div class="sp ag"><span class="av">민</span><span class="av a2">하</span><span class="av a3">준</span><span class="av a4">홍</span><span class="av mr">+5</span></div>',
      css: '$ .r3{display:flex;gap:24px}$ .r3 > span{position:relative;display:block}$ .av{width:44px;height:44px;font-size:15px;box-shadow:0 0 0 2px #fff}$ .im3{background:#cfdcff;overflow:hidden;display:block;position:relative}$ .im3 i{position:absolute;left:12px;top:9px;width:20px;height:20px;border-radius:50%;background:#7d93c9}$ .im3::after{content:"";position:absolute;left:5px;top:31px;width:34px;height:30px;border-radius:50%;background:#7d93c9}' +
        '$ .sd2{position:absolute;right:0;bottom:0;width:12px;height:12px;border-radius:50%;background:var(--grn);border:2px solid #fff}$ .df{background:#e5e8eb;color:#9aa4b0}$ .df .ic{width:24px;height:24px}' +
        '$ .ag{display:flex}$ .ag .av{width:34px;height:34px;font-size:12px}$ .ag .av+.av{margin-left:-8px}$ .mr{background:#e5e8eb;color:#4e5968}',
    },
    merged: [
      { id: 'status-dot', ko: '상태 표시 점', part: 'Presence indicator', en: 'Status indicator',
        aka: ['온라인 표시', '접속 상태', '프레즌스', '초록 불', '라이브 표시', 'Presence dot'],
        find: '초록 점 온라인 상태 접속중 표시 자리비움 노란 점 라이브 빨간 점' },
      { id: 'avatar-group', ko: '아바타 그룹', part: 'Avatar stack', en: 'Avatar group',
        aka: ['아바타 스택', '겹친 프로필', '참여자 목록', '+3 표시'],
        find: '프로필 사진 겹쳐서 여러명 +3 참여자 겹친 동그라미 함께하는 사람' },
    ],
    demo: {
      html: '<div class="scr"><div class="avs"><span class="aw"><div class="av im3 s1"></div><i class="sd2 on"></i></span><span class="aw p2"><div class="av a2 s2">하</div><i class="sd2 aw2"></i></span><span class="aw"><div class="av a3 s3">준</div><i class="sd2"></i></span><span class="aw"><div class="av df s4">' + I.user + '</div></span></div><div class="lbl3"><span>사진</span><span>이니셜</span><span>이니셜</span><span>기본</span></div><div class="ag"><div class="av">민</div><div class="av a2">하</div><div class="av a3">준</div><div class="av a4">홍</div><div class="av mr">+5</div><span class="t2">9명 참여</span></div></div>',
      css: '$ .avs{display:flex;justify-content:space-around;align-items:center;height:70px}$ .aw{position:relative}$ .av{transition:transform .3s cubic-bezier(.3,.9,.3,1.4)}$ .s1{width:52px;height:52px}$ .s2{width:42px;height:42px;font-size:15px}$ .s3{width:34px;height:34px}$ .s4{width:28px;height:28px}' +
        '$ .im3{background:radial-gradient(circle at 50% 38%,#ffd9c2 0 22%,transparent 23%),radial-gradient(circle at 50% 100%,#5c7cfa 0 45%,transparent 46%),#dbe4ff}$ .df{background:#e5e8eb;color:#8b95a1}$ .df .ic{width:16px;height:16px}' +
        '$ .sd2{position:absolute;right:0;bottom:0;width:11px;height:11px;border-radius:50%;background:#b0b8c1;box-shadow:0 0 0 2px #fff;transition:background .3s}$ .s1+.sd2{right:2px;bottom:2px;width:13px;height:13px}$ .sd2.on{background:#20c997}$ .sd2.aw2{background:#fab005}' +
        '$ .lbl3{display:flex;justify-content:space-around;font-size:10px;color:var(--mut);font-weight:600}$ .av.pop{transform:scale(1.15)}' +
        '$ .ag{display:flex;align-items:center;margin-top:14px;padding-top:12px;border-top:1px solid var(--ln)}$ .ag .av{width:30px;height:30px;font-size:11px;box-shadow:0 0 0 2.5px #fff;transition:margin .4s cubic-bezier(.3,.8,.3,1)}$ .ag .av+.av{margin-left:-9px}$ .ag .mr{background:#e5e8eb;color:#4e5968;font-size:10px}$ .ag .t2{margin-left:10px}$ .ag.sp .av+.av{margin-left:4px}',
      play: async S => {
        for (const n of [1, 2, 3, 4]) { S.on('.s' + n, 'pop'); await S.w(350); S.off('.s' + n, 'pop'); await S.w(150); }
        await S.w(500);
        S.off('.p2 .sd2', 'aw2'); S.on('.p2 .sd2');
        await S.w(1200);
        S.off('.p2 .sd2'); S.on('.p2 .sd2', 'aw2');
        await S.w(500);
        S.on('.ag', 'sp'); await S.w(1200); S.off('.ag', 'sp'); await S.w(600);
      },
      rest: 300,
    },
  });

  T(N, {
    id: 'chat-bubble', ko: '말풍선', en: 'Chat Bubble / Message Bubble',
    ai: 'Chat bubbles',
    desc: '채팅에서 내 메시지와 상대 메시지를 담는 둥근 상자',
    aka: ['채팅 버블', '메시지 버블', '대화 말풍선', '채팅 UI'],
    find: '채팅 말풍선 카톡 대화 오른쪽 내 메시지 왼쪽 상대 메시지 읽음 표시',
    more: '채팅에서 메시지 하나를 담는 둥근 상자\n## 사용\n- 메신저, 고객 상담, AI 채팅\n## 효과\n- 발신자 구분: 내 메시지는 오른쪽 강조색, 상대는 왼쪽 회색\n- 대화 흐름: 시간 순서로 위에서 아래로 쌓여 대화를 따라감\n## 구현\n- 옆에 보낸 시간과 읽음 표시\n- typing indicator: 상대가 쓰는 동안 점 세 개가 차례로 튐\n- 상대 쪽에는 [[avatar|아바타]]\n## 대안\n- 댓글 목록: 대화가 아닌 의견 모음',
    ask: '1:1 문의 화면을 chat bubbles 형태로 바꿔 줘. 내 메시지는 오른쪽 파란 말풍선, 상담원 메시지는 왼쪽 회색 말풍선이야. 옆에 보낸 시간을 작게 넣어 줘. 상담원이 답을 쓰는 동안 typing indicator를 보여 줘.',
    rel: ['avatar', 'spinner'],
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
    id: 'tree', ko: '트리 뷰', en: 'Tree View',
    ai: 'Tree view',
    desc: '폴더처럼 상위·하위 항목을 들여쓰기로 펼쳐 보는 구조',
    aka: ['트리', '계층 목록', '폴더 트리', '트리 메뉴', 'Nested List'],
    find: '폴더 안에 폴더 들여쓰기 펼치기 화살표 계층 구조 파일 탐색기',
    more: '폴더처럼 상위와 하위 항목을 들여쓰기로 보여 주는 목록\n## 사용\n- 파일 탐색기, 문서 목차, 조직도\n## 효과\n- 구조 파악: 무엇이 무엇 안에 있는지 앎\n- 필요한 만큼만: 원하는 단계만 펼침\n## 구현\n- ▸를 누르면 하위 항목이 펼쳐지고 ▾로 바뀜\n## 대안\n- [[accordion|접고 펼치기]]: 한 단계뿐일 때\n- [[breadcrumb|브레드크럼]]: 지금 경로만',
    ask: '사이드바의 문서 목록을 tree view로 만들어 줘. 폴더 옆 ▸를 누르면 하위 문서를 들여쓰기로 펼쳐 줘.',
    rel: ['accordion', 'breadcrumb', 'lnb'],
    parts: [
      ['.f1 em', 'Expand toggle', '펼침 화살표', 0, .5],
      ['.f1', 'Parent node', '상위 항목', 1, .5],
      ['.l2', 'Child node', '하위 항목', 1, .5],
    ],
    anat: {
      html: '<div class="sp"><div class="nd f1"><em class="op">' + I.chevR + '</em>' + I.folder + '디자인</div><div class="nd l2"><em></em>' + I.file + '로고.png</div><div class="nd l2"><em>' + I.chevR + '</em>' + I.folder + '화면 시안</div><div class="nd"><em>' + I.chevR + '</em>' + I.folder + '개발</div></div>',
      css: '$ .sp{width:200px}$ .nd{display:flex;align-items:center;gap:6px;height:32px;padding-right:8px}$ .nd .ic{width:16px;height:16px;color:#4e5968}$ .nd em{width:16px;display:grid;place-items:center}$ .nd em .ic{width:13px;height:13px;color:var(--mut)}$ .op .ic{transform:rotate(90deg)}' +
        '$ .l2{padding-left:22px}$ .f1{background:var(--b2);border-radius:6px}',
    },
    demo: {
      mouse: true,
      html: '<div class="scr"><div class="nd f1"><em>' + I.chevR + '</em>' + I.folder + '디자인</div><div class="ch c1x"><div class="nd l2"><em></em>' + I.file + '로고.png</div><div class="nd l2 f2"><em>' + I.chevR + '</em>' + I.folder + '화면 시안</div><div class="ch c2x"><div class="nd l3"><em></em>' + I.file + '홈.fig</div><div class="nd l3"><em></em>' + I.file + '상세.fig</div></div></div><div class="nd"><em>' + I.chevR + '</em>' + I.folder + '개발</div></div>',
      css: '$ .nd{display:flex;align-items:center;gap:4px;padding:4px 4px;border-radius:6px;font-size:11.5px;font-weight:600}$ .nd .ic{width:14px;height:14px}$ .nd>.ic{color:var(--b)}$ em{width:14px;display:grid;place-items:center;transition:transform .2s}$ em .ic{width:11px;height:11px;color:var(--mut)}' +
        '$ .nd.open>em{transform:rotate(90deg)}$ .l2{padding-left:20px}$ .l3{padding-left:38px}$ .ch{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s}$ .ch>*{overflow:hidden}$ .ch{overflow:hidden}$ .ch.on{grid-template-rows:1fr}' +
        '$ .ch{display:block;max-height:0;transition:max-height .35s}$ .ch.on{max-height:120px}$ .nd.hv{background:var(--bg2)}',
      play: async S => {
        await S.tap('.f1 em'); S.on('.f1', 'open'); S.on('.c1x'); await S.w(700);
        await S.tap('.f2 em'); S.on('.f2', 'open'); S.on('.c2x'); await S.w(1100);
        await S.tap('.f1 em'); S.off('.f1', 'open'); S.off('.c1x'); S.off('.f2', 'open'); S.off('.c2x');
        await S.w(500); S.hide();
      },
    },
  });

  T(N, {
    id: 'timeline', ko: '타임라인', en: 'Timeline',
    ai: 'Vertical timeline',
    desc: '일어난 일을 시간 순서대로 점과 선으로 이어 보여 줌',
    aka: ['진행 내역', '히스토리', '배송 조회 단계', '활동 기록', 'Activity Feed'],
    find: '세로 선 점 시간 순서 배송 조회 진행 상황 기록 순서대로',
    more: '세로선 위에 점을 찍어 일을 시간 순서대로 보여 주는 목록\n## 사용\n- 배송 조회, 활동 기록, 변경 이력\n## 효과\n- 순서 파악: 무엇이 언제 일어났는지 앎\n- 현재 상태: 현재 단계는 강조색 점\n## 구현\n- 각 점 옆에 시간과 설명\n## 대안\n- [[step-indicator|스텝 인디케이터]]: 앞으로 할 단계를 보여 줄 때',
    ask: '배송 조회 화면에 vertical timeline을 넣어 줘. 단계는 ‘결제 완료 → 상품 준비 → 배송 출발 → 배송 완료’야. 현재 단계는 파란 점으로 강조해 줘.',
    rel: ['step-indicator', 'list'],
    demo: {
      html: '<div class="scr"><div class="tl"><div class="ev2"><i></i><div><b>결제 완료</b><span>12.01 14:20</span></div></div><div class="ev2"><i></i><div><b>상품 준비 중</b><span>12.02 09:10</span></div></div><div class="ev2"><i></i><div><b>배송 출발</b><span>12.03 08:30</span></div></div><div class="ev2"><i></i><div><b>배송 완료</b><span>도착 예정</span></div></div></div></div>',
      css: '$ .tl{position:relative;padding-left:4px}$ .tl::before{content:"";position:absolute;left:9px;top:8px;bottom:12px;width:2px;background:var(--ln)}' +
        '$ .ev2{position:relative;display:flex;gap:10px;padding:4px 0}$ .ev2 i{width:12px;height:12px;border-radius:50%;background:#d1d6db;margin-top:2px;flex:none;position:relative;transition:all .3s;box-shadow:0 0 0 3px #fff}' +
        '$ .ev2 b{display:block;font-size:11.5px;color:var(--mut);transition:color .3s}$ .ev2 span{font-size:9.5px;color:var(--mut)}$ .ev2.ok i{background:var(--ink)}$ .ev2.ok b{color:var(--ink)}' +
        '$ .ev2.cur i{background:var(--b);box-shadow:0 0 0 3px #fff,0 0 0 6px var(--b2)}$ .ev2.cur b{color:var(--b)}',
      play: async S => {
        const ev = S.qa('.ev2');
        for (let i = 0; i < 3; i++) {
          ev.forEach(e => e.classList.remove('cur'));
          ev[i].classList.add('ok', 'cur');
          await S.w(800);
        }
        await S.w(800);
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
    ask: '보정 전후 사진에 before-and-after comparison slider를 넣어 줘. 가운데 handle을 끌면 경계선을 옮겨 줘. 위쪽 모서리에 ‘Before’와 ‘After’ 라벨을 넣어 줘. 키보드 화살표로도 움직이게 해 줘.',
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
    id: 'footer', ko: '푸터', en: 'Footer',
    ai: 'Footer',
    desc: '페이지 맨 아래 회사 정보·약관·고객센터를 모아 둔 영역',
    aka: ['하단 정보', '바닥글', '풋터', '사이트 하단', 'FNB'],
    find: '맨 아래 회사 정보 사업자 정보 약관 개인정보 처리방침 고객센터 번호',
    more: '페이지 맨 아래의 정보 영역\n## 사용\n- 모든 웹사이트. 한국 사이트에는 사업자 정보, 이용약관, 개인정보 처리방침, 고객센터 연락처가 거의 꼭 들어감\n## 효과\n- 신뢰: 회사 정보와 연락처를 공개\n- 보조 이동: 주 메뉴에 없는 페이지로 가는 길\n## 구현\n- 여러 열의 링크 묶음, 맨 아래 저작권 줄\n- [[infinite-scroll|무한 스크롤]]과 함께 쓰면 닿기 어려움\n## 대안\n- 없음',
    ask: '모든 페이지 하단에 footer를 넣어 줘. 이용약관과 개인정보 처리방침 링크, 고객센터 번호, 사업자 정보를 넣어 줘. 글씨는 작은 회색으로 해 줘.',
    rel: ['gnb', 'hero'],
    demo: {
      html: '<div class="scr wide" style="padding:0;height:170px"><div class="ct">' + '<div style="padding:12px"><b>오늘의 추천</b>' + H.lines([90, 75, 85, 60, 92, 70]) + '</div>' + '<div class="ft2"><div class="lk2"><b>이용약관</b><b>개인정보 처리방침</b><span>고객센터</span></div><div class="inf">(주)모노마켓 · 대표 김모노 · 사업자등록번호 123-45-67890<br>고객센터 1588-0000 (평일 9시~18시)</div><div class="cp3">© 2026 MONO MARKET</div></div></div></div>',
      css: '$ .ct{transition:none}$ .ft2{background:#f7f8fa;border-top:1px solid var(--ln);padding:12px;font-size:9px;color:var(--mut)}$ .lk2{display:flex;gap:10px;font-size:10px;color:#4e5968;margin-bottom:6px}$ .lk2 b{color:var(--ink)}$ .inf{line-height:1.6}$ .cp3{margin-top:6px;font-weight:700}',
      play: async S => {
        const ct = S.q('.ct');
        const H2 = ct.offsetHeight - S.q('.scr').offsetHeight;
        await S.to('.scr', { y: .6 });
        await S.drag(0, -50, 1100, t => ct.style.transform = 'translateY(' + (-H2 * t) + 'px)', 'out');
        await S.w(1500);
        await S.anim(500, t => ct.style.transform = 'translateY(' + (-H2 * (1 - t)) + 'px)');
        S.hide();
      },
    },
  });

  T(N, {
    id: 'responsive', ko: '반응형 레이아웃', en: 'Responsive Layout',
    ai: 'Responsive layout',
    desc: '화면 너비에 따라 배치가 자동으로 바뀌는 구성',
    aka: ['반응형 웹', '반응형 디자인', '브레이크포인트', '모바일 대응', '적응형 레이아웃'],
    find: '화면 줄이면 배치가 바뀜 모바일 PC 다르게 3열에서 1열로 창 크기 따라',
    more: '화면 너비에 따라 배치가 자동으로 바뀌는 방식\n## 사용\n- 휴대폰, 태블릿, 데스크톱에서 모두 쓰는 웹사이트\n## 효과\n- 하나로 모두: 사이트 하나로 모든 화면 크기에 맞춤\n## 구현\n- breakpoint: 배치가 바뀌는 너비 기준(예: 768px)\n- 넓으면 여러 열, 좁으면 한 열 → [[grid-view|그리드]]\n- 좁으면 메뉴를 [[drawer|내비게이션 드로어]]로\n## 대안\n- 적응형(adaptive): 화면 크기별로 따로 만든 화면',
    ask: '상품 목록을 responsive layout으로 만들어 줘. breakpoint는 1024px 이상 4열, 768px 이상 3열, 그보다 작으면 2열이야.',
    rel: ['grid-view', 'drawer', 'split-view'],
    demo: {
      html: '<div class="rs2"><div class="win"><div class="hd5"><i></i><span class="mn2"><b></b><b></b><b></b></span><span class="hb2">' + I.menu + '</span></div><div class="gr"><i class="c1"></i><i class="c3"></i><i class="c2"></i><i class="c4"></i><i class="c5"></i><i class="c6"></i></div></div><div class="bp">1280px</div></div>',
      css: '$ .rs2{position:relative;width:min(92%,320px);height:180px;display:flex;flex-direction:column;align-items:center}$ .win{width:100%;height:150px;background:#fff;border-radius:10px;box-shadow:0 4px 14px rgba(30,40,70,.1);overflow:hidden;border-top:12px solid #e5e8eb}' +
        '$ .hd5{display:flex;align-items:center;gap:6px;padding:6px 8px}$ .hd5>i{width:12px;height:12px;border-radius:4px;background:var(--b);margin-right:auto}$ .mn2{display:flex;gap:5px}$ .mn2 b{width:20px;height:5px;border-radius:3px;background:var(--ln)}$ .hb2{display:none}$ .hb2 .ic{width:13px;height:13px}' +
        '$ .gr{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;padding:0 8px}$ .gr i{height:44px;border-radius:6px}$ .win.m .gr{grid-template-columns:repeat(3,1fr)}$ .win.s .gr{grid-template-columns:repeat(2,1fr)}$ .win.s .mn2{display:none}$ .win.s .hb2{display:block}' +
        '$ .bp{margin-top:6px;font-size:10px;font-weight:800;color:var(--b);font-family:ui-monospace,monospace}',
      play: async S => {
        const w = S.q('.win');
        const full = S.q('.rs2').offsetWidth;
        const set = f => { w.style.width = f * 100 + '%'; const px = Math.round(1280 * f); S.txt('.bp', px + 'px'); w.classList.toggle('m', px < 1024 && px >= 700); w.classList.toggle('s', px < 700); };
        await S.to('.win', { x: 1, y: .5 });
        await S.drag(-full * .55, 0, 1800, t => set(1 - .55 * t), 'lin');
        await S.w(700);
        await S.drag(full * .55, 0, 1200, t => set(.45 + .55 * t));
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
    ask: '설정 목록에 scroll-edge fade를 넣어 줘. 아래에 더 내용이 있으면 아래 24px를 흐리게 해 줘. 맨 아래에 닿으면 흐림을 없애 줘. 위로 스크롤할 내용이 있으면 위쪽도 흐리게 해 줘.',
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
    id: 'onboarding', ko: '온보딩', en: 'Onboarding / Walkthrough',
    ai: 'Onboarding carousel',
    desc: '처음 쓰는 사람에게 핵심 기능을 몇 장의 화면으로 소개',
    aka: ['워크스루', '튜토리얼', '인트로 슬라이드', '앱 소개 화면', '가입 안내'],
    find: '처음 설치하면 나오는 소개 화면 넘기는 설명 화면 시작하기 버튼 건너뛰기',
    more: '앱을 처음 열었을 때 2~4장의 화면으로 핵심 가치를 소개하는 화면\n## 사용\n- 처음 설치한 사용자, 큰 업데이트 직후\n## 효과\n- 가치 전달: 무엇을 할 수 있는 앱인지 먼저 앎\n- 단점: 대부분 건너뜀. 짧게\n## 구현\n- 아래 [[page-indicator|페이지 인디케이터]], 오른쪽 위 ‘건너뛰기’, 마지막 장 ‘시작하기’\n## 대안\n- [[coachmark|코치마크]]: 실제 화면 위에서 기능 위치를 알릴 때\n- [[empty-state|빈 상태]]: 첫 화면에서 할 일을 안내',
    ask: '첫 실행 때 3장짜리 onboarding carousel을 보여 줘. 옆으로 넘기게 해 줘. 아래에 page indicator dots, 오른쪽 위에 ‘건너뛰기’, 마지막 장에 ‘시작하기’ 버튼을 넣어 줘.',
    rel: ['carousel', 'coachmark', 'splash'],
    demo: {
      html: '<div class="phone"><span class="sk2">건너뛰기</span><div class="vw"><div class="tr"><div class="sl3"><div class="il c3">' + I.cal + '</div><b>일정을 한눈에</b><span>할 일과 약속을 한 곳에서</span></div><div class="sl3"><div class="il c2">' + I.bell + '</div><b>잊지 않게 알림</b><span>중요한 순간에 알려 드려요</span></div><div class="sl3"><div class="il c4">' + I.user + '</div><b>함께 공유해요</b><span>가족, 친구와 일정 공유</span></div></div></div><div class="dts"><i class="on"></i><i></i><i></i></div><button class="btn full go2">다음</button></div>',
      css: '$ .sk2{position:absolute;right:10px;top:8px;font-size:8.5px;color:var(--mut);font-weight:700;z-index:2}$ .vw{overflow:hidden;margin-top:24px}$ .tr{display:flex;transition:transform .45s cubic-bezier(.3,.8,.3,1)}' +
        '$ .sl3{flex:none;width:100%;display:flex;flex-direction:column;align-items:center;text-align:center;gap:3px;padding:0 10px}$ .il{width:60px;height:60px;border-radius:18px;display:grid;place-items:center;margin-bottom:8px}$ .il .ic{width:26px;height:26px;color:#fff}$ .sl3 b{font-size:12px}$ .sl3 span{font-size:9px;color:var(--mut)}' +
        '$ .dts{display:flex;justify-content:center;gap:4px;margin-top:12px}$ .dts i{width:5px;height:5px;border-radius:3px;background:#d1d6db;transition:all .3s}$ .dts i.on{width:13px;background:var(--b)}$ .go2{position:absolute;left:8px;right:8px;bottom:8px;width:auto;height:28px}',
      play: async S => {
        for (let i = 1; i <= 2; i++) {
          await S.w(900);
          await S.tap('.go2');
          S.css('.tr', { transform: 'translateX(' + (-100 * i) + '%)' });
          S.qa('.dts i').forEach((d, k) => d.classList.toggle('on', k === i));
          if (i === 2) S.txt('.go2', '시작하기');
        }
        await S.w(1200); S.hide();
      },
    },
  });

  T(N, {
    id: 'pricing-table', ko: '요금제 비교표', en: 'Pricing Table',
    ai: 'Pricing table',
    desc: '요금제 카드 여러 장을 나란히 놓고 추천 플랜을 강조',
    aka: ['가격표', '플랜 비교', '요금제 카드', '프라이싱', '구독 플랜'],
    find: '요금제 비교 베이직 프로 가격 카드 추천 플랜 강조 월간 연간',
    more: '요금제를 카드로 나란히 놓고 기능 차이를 비교하는 표\n## 사용\n- 구독형 서비스의 요금 페이지\n## 효과\n- 비교: 무엇을 더 받는지 한눈에 봄\n- 선택 유도: 추천 요금제를 강조해 결정을 도움\n## 구현\n- 추천 요금제는 테두리와 ‘인기’ [[badge|뱃지]]\n- 위에 월간/연간 전환 → [[tabs|상단 탭]](segmented control)\n## 대안\n- [[table|테이블]]: 기능이 많아 줄마다 비교할 때',
    ask: '요금제 페이지에 pricing table을 만들어 줘. 무료, 프로, 팀 세 카드를 나란히 놓아 줘. 프로는 ‘가장 인기’ badge와 파란 테두리로 강조해 줘. 위에 월간/연간 segmented control을 넣어 줘.',
    rel: ['tabs', 'card', 'badge'],
    demo: {
      html: '<div class="scr wide" style="padding:10px"><div class="sg2"><span class="on">월간</span><span>연간 <em>-20%</em></span></div><div class="pl"><div class="pc3"><b>무료</b><div class="pr2" data-m="0원" data-y="0원">0원</div><span>기본 기능</span></div><div class="pc3 hi"><i class="pop2">가장 인기</i><b>프로</b><div class="pr2" data-m="9,900원" data-y="7,900원">9,900원</div><span>모든 기능</span></div><div class="pc3"><b>팀</b><div class="pr2" data-m="29,000원" data-y="23,000원">29,000원</div><span>5명까지</span></div></div></div>',
      css: '$ .sg2{display:flex;width:150px;margin:0 auto 10px;background:var(--bg2);border-radius:9px;padding:2px}$ .sg2 span{flex:1;text-align:center;padding:4px 0;font-size:10px;font-weight:700;color:var(--mut);border-radius:7px;transition:all .2s}$ .sg2 span.on{background:#fff;color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.1)}$ .sg2 em{font-style:normal;color:var(--red)}' +
        '$ .pl{display:flex;gap:6px;align-items:stretch}$ .pc3{flex:1;position:relative;border-radius:10px;box-shadow:inset 0 0 0 1px var(--ln);padding:12px 6px 8px;text-align:center;display:flex;flex-direction:column;gap:2px}$ .pc3 b{font-size:11px}$ .pc3 span{font-size:9px;color:var(--mut)}' +
        '$ .pr2{font-size:12px;font-weight:800;transition:opacity .15s}$ .hi{box-shadow:inset 0 0 0 2px var(--b);transform:translateY(-3px)}$ .pop2{position:absolute;top:-8px;left:50%;transform:translateX(-50%);background:var(--b);color:#fff;font-style:normal;font-size:8px;font-weight:800;padding:2px 6px;border-radius:6px;white-space:nowrap}',
      play: async S => {
        for (const k of ['y', 'm']) {
          await S.w(900);
          const s = '.sg2 span:nth-child(' + (k === 'y' ? 2 : 1) + ')';
          await S.tap(s); S.off('.sg2 span'); S.on(s);
          S.css('.pr2', { opacity: 0 }); await S.w(150);
          S.qa('.pr2').forEach(p => p.textContent = p.dataset[k]); S.css('.pr2', { opacity: 1 });
        }
        await S.w(600); S.hide();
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
    ask: '기능 소개 섹션을 stacking cards scroll effect로 만들어 줘. 카드가 화면 위에서 24px 지점에 붙게 해 줘. 다음 카드가 덮으면 앞 카드를 95%로 줄여 줘.',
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
    id: 'shake', ko: '흔들림 피드백', en: 'Shake Animation (Error)',
    ai: 'Shake animation',
    desc: '틀렸을 때 입력칸이 좌우로 부르르 떨리는 반응',
    aka: ['셰이크', '흔들기', '도리도리 애니메이션', '오류 진동'],
    find: '비밀번호 틀리면 흔들림 좌우로 떨림 부르르 고개 젓기 에러',
    more: '틀렸을 때 요소가 좌우로 떨리는 반응\n## 사용\n- 비밀번호·인증번호가 틀렸을 때\n## 효과\n- 즉시 인지: 고개를 젓는 동작처럼 ‘아니’라는 뜻이 바로 전달됨\n## 구현\n- 빨간 테두리, 오류 문구와 함께 → [[validation|인라인 오류]]\n- 휴대폰에서는 짧은 진동\n- 0.3~0.5초, 3~4번\n## 대안\n- [[validation|인라인 오류]]만: 움직임이 과할 때',
    ask: '잠금 화면에서 비밀번호 4자리가 틀리면 점들에 shake animation을 넣어 줘. 점을 빨갛게 바꾼 다음 지워 줘.',
    rel: ['validation', 'otp'],
    demo: {
      html: '<div class="scr" style="text-align:center"><div class="t3 tt">비밀번호를 입력하세요</div><div class="pd"><i></i><i></i><i></i><i></i></div></div>',
      css: '$ .pd{display:flex;justify-content:center;gap:12px;margin-top:14px}$ .pd i{width:14px;height:14px;border-radius:50%;box-shadow:inset 0 0 0 2px #c4cad1;transition:all .1s}$ .pd i.on{background:var(--ink);box-shadow:none}' +
        '$ .pd.err i{background:var(--red)}$ .pd.sh{animation:sh .45s}@keyframes sh{15%,55%{transform:translateX(-9px)}35%,75%{transform:translateX(9px)}90%{transform:translateX(-3px)}}$ .tt.err{color:var(--red)}',
      play: async S => {
        for (const d of S.qa('.pd i')) { d.classList.add('on'); await S.w(220); }
        S.on('.pd', 'err'); S.on('.pd', 'sh'); S.on('.tt', 'err'); S.txt('.tt', '비밀번호가 틀렸어요');
        await S.w(700);
        S.off('.pd', 'sh'); S.off('.pd', 'err'); S.off('.pd i');
        await S.w(900);
        S.off('.tt', 'err'); S.txt('.tt', '비밀번호를 입력하세요');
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
    ask: '목록 항목과 버튼에 ripple effect를 넣어 줘. 누른 위치에서 연한 회색 원이 퍼지게 해 줘.',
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
    ask: '어두운 기능 카드 3개에 cursor spotlight hover effect를 넣어 줘. 마우스 위치에 지름 200px의 옅은 흰 빛을 따라다니게 해 줘. 가까운 카드 테두리도 밝게 해 줘.',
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
    ask: '‘함께하는 회사’ 섹션의 로고들을 infinite marquee로 만들어 줘. 왼쪽으로 30초에 한 바퀴 흐르게 해 줘. 마우스를 올리면 멈추고, 양 끝은 흐리게 해 줘. 헤더 아래 한 줄 공지 영역은 vertical news ticker로 만들어 공지 3개를 3초마다 위로 바꿔 줘.',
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
