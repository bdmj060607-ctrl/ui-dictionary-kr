/* UI 패턴 */
(function () {
  const N = 'pattern';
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
    id: 'sign-in-form', ko: '로그인 폼', en: 'Sign-in Form',
    ai: 'Sign-in form',
    desc: '이메일과 비밀번호, 소셜 로그인 버튼으로 이루어진 로그인 화면',
    aka: ['로그인 화면', '로그인 창', '로그인 페이지', 'Login Form', 'Sign In Page'],
    find: '이메일 비밀번호 로그인 버튼 구글로 계속하기 또는 회원가입 링크 로그인 화면',
    more: '아이디와 비밀번호로 사용자를 확인하는 폼\n## 사용\n- 로그인 화면. 위에서 아래로: 소셜 로그인 버튼, ‘또는’ [[divider|구분선]], 이메일·비밀번호 칸, 로그인 버튼, 비밀번호 찾기·회원가입 링크\n## 효과\n- 빠른 로그인: 소셜 로그인으로 입력을 줄임\n- 실수 줄이기: 비밀번호 [[password-toggle|보기 토글]]로 오타 확인\n## 구현\n- 비밀번호는 ●로 가림 → [[otp|비밀번호와 OTP]]\n- 브라우저 자동 완성이 되게 칸 종류를 지정(autocomplete="email", "current-password")\n- 틀리면 어느 칸이 틀렸는지보다 ‘이메일 또는 비밀번호가 맞지 않음’으로 알림(보안)\n## 대안\n- 비밀번호 없는 로그인(이메일 링크, 패스키)',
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
        await S.type('.v1', 'user@example.com', 45);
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
})();
