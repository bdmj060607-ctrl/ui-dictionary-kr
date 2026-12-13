/* 텍스트 입력 */
(function () {
  const N = 'text-input';
  const lab = t => '<div class="lb">' + t + '</div>';
  const BASE = '$ .lb{font-size:11px;font-weight:700;color:#4e5968;margin-bottom:5px}$ .msg{font-size:10px;margin-top:5px;min-height:13px;transition:color .2s}';


  T(N, {
    id: 'text-field', ko: '텍스트 필드', en: 'Text Field / Input / Textarea',
    ai: 'Text field',
    desc: '글자를 입력받는 칸 (한 줄·여러 줄)',
    aka: ['입력창', '인풋', '입력 필드', '텍스트 박스', '텍스트 인풋', '입력칸', '한 줄 입력칸', 'Text input'],
    find: '글자 입력 칸 네모 칸 입력 박스 이름 적는 곳',
    more: '글자를 입력하는 칸\n## 사용\n- text input(한 줄): 이름, 이메일처럼 짧은 값\n- textarea(여러 줄): 리뷰, 문의처럼 긴 글. 내용이 늘면 높이도 커지게(auto-resizing textarea)\n## 효과\n- 자유 입력: 정해진 보기 없이 원하는 값을 넣음\n## 구현\n- 칸을 누르면(focus) 테두리 색이 바뀜\n- placeholder: 입력 전 칸 안의 흐린 예시 문구. 입력하면 사라지므로 꼭 필요한 설명은 [[floating-label|라벨]]이나 helper text에\n- character counter: ‘12/80’. 최대를 넘으면 빨강\n## 대안\n- [[select|드롭다운과 피커]]: 보기가 정해져 있을 때',
    rel: ['floating-label', 'validation', 'sign-in-form', 'otp'],
    parts: [
      ['.s2 .fl', 'Text input', '한 줄 입력칸', 0, .5],
      ['.s2 .ph', 'Placeholder', '플레이스홀더', 1, .5],
      ['.ta', 'Textarea', '여러 줄 입력칸', 1, .3],
      ['.cc', 'Character counter', '글자 수 카운터', .5, 1],
    ],
    anat: {
      side: { 0: 'l', 1: 'r' },
      html: '<div class="sp s2"><span class="lb">이메일</span><div class="fl"><span class="ph">이메일 주소 입력</span></div></div>' +
        '<div class="sp s3"><span class="lb">자기소개</span><div class="ta">주말마다 산에 가요. 맛있는 음식을 나누는 걸 좋아해요.</div><span class="cc"><b>31</b>/80</span></div>',
      css: '$ .sp{width:180px}$ .ta{height:70px;padding:9px 12px;background:#fff;border:1px solid #d1d6db;border-radius:8px}$ .cc{display:block;width:max-content;margin:6px 0 0 auto;font-size:11.5px;color:var(--mut)}$ .cc b{color:var(--ink)}',
    },
    merged: [
      { id: 'placeholder', ko: '플레이스홀더', part: 'Placeholder', en: 'Placeholder text',
        aka: ['안내 문구', '힌트 텍스트', '입력 예시', '회색 글씨'],
        find: '칸 안에 회색 글씨 입력하면 사라지는 글자 예시 문구 흐린 글자' },
      { id: 'textarea', ko: '텍스트 영역', part: 'Textarea', en: 'Auto-resizing textarea',
        aka: ['텍스트에어리어', '멀티라인 입력', '본문 입력창', '자동 높이 입력창', '여러 줄 입력칸'],
        find: '여러 줄 입력 긴 글 쓰는 칸 리뷰 작성 칸 늘어나는 입력칸' },
      { id: 'char-counter', ko: '글자 수 카운터', part: 'Character counter',
        aka: ['글자 수 제한 표시', '카운터', '문자 수 표시', '0/100'],
        find: '글자수 0/50 숫자 세기 남은 글자 최대 글자 제한' },
    ],
    demo: {
      html: '<div class="scr wide tf"><div class="ca">' + lab('제목') + '<div class="fld f1"><span class="tx t1v"></span><span class="ph">제목 입력</span></div>' +
        '<div class="lb l2">이메일</div><div class="fld f2"><span class="tx t2v"></span><span class="ph">이메일 주소 입력</span></div></div>' +
        '<div class="cb">' + lab('자기소개') + '<div class="ta"><span class="tx tt"></span><span class="ph">자유롭게 적어 주세요</span></div><div class="cc"><b class="n">0</b>/80</div></div></div>',
      css: BASE + '$ .tf{display:flex;gap:12px}$ .ca,$ .cb{flex:1;min-width:0}$ .l2{margin-top:10px}$ .tx:not(:empty)+.ph{display:none}' +
        '$ .ta{min-height:52px;border-radius:10px;background:var(--bg2);padding:8px 9px;line-height:1.5;font-size:11px;transition:box-shadow .2s,background .2s}$ .ta.on{background:#fff;box-shadow:inset 0 0 0 1.5px var(--b)}$ .ta.on.err{box-shadow:inset 0 0 0 1.5px var(--red)}' +
        '$ .cc{text-align:right;font-size:10px;color:var(--mut);margin-top:3px}$ .cc b{color:var(--ink)}$ .cc.err b{color:var(--red)}',
      init: S => {
        S.cnt = n => { S.txt('.n', n); S.q('.cc').classList.toggle('err', n > 80); S.q('.ta').classList.toggle('err', n > 80); };
      },
      play: async S => {
        await S.tap('.f1');
        S.on('.f1'); S.on('.t1v', 'caret');
        await S.w(300);
        await S.type('.t1v', '주말 산책', 160);
        await S.w(500);
        S.off('.f1'); S.off('.t1v', 'caret');
        await S.tap('.ta');
        S.on('.ta'); S.on('.tt', 'caret');
        for (const ch of '주말마다 산에 가요. 좋은 사람들과 맛있는 음식을 나누는 걸 좋아해요.') { S.q('.tt').textContent += ch; S.cnt(S.q('.tt').textContent.length); await S.w(55); }
        await S.w(1200);
        S.off('.ta'); S.off('.tt', 'caret');
        S.hide();
      },
    },
  });


  T(N, {
    id: 'floating-label', ko: '입력칸 라벨', en: 'Label / Floating Label',
    ai: 'Form label',
    desc: '입력칸의 이름. 칸 위에 두거나, 칸 안에서 위로 떠오름',
    aka: ['라벨·플로팅 라벨', '라벨', '레이블', '입력칸 이름', '필드 이름', '떠오르는 라벨', '움직이는 라벨', '플로팅 플레이스홀더'],
    find: '칸 위 이름 글자 입력하면 글자가 위로 올라감 라벨 위로 이동 작아지는 라벨',
    more: '입력칸의 이름\n## 사용\n- label: 칸 바로 위. 입력 중에도 늘 보임. 대부분의 폼\n- floating label: 처음엔 칸 안에 있다가, focus가 가면 작아지며 칸 위쪽으로 올라감. 세로 공간이 좁을 때\n## 효과\n- 입력 중 확인: 무엇을 넣는 칸인지 계속 앎\n- 접근성: 화면 낭독기가 칸 이름을 읽음\n## 구현\n- 라벨을 누르면 칸으로 focus\n- placeholder만으로 이름을 대신하지 않음. 입력하면 사라짐\n## 대안\n- 없음. 모든 입력칸에 이름이 필요함 → [[text-field|텍스트 필드]]',
    rel: ['text-field', 'sign-in-form'],
    parts: [
      ['.s1 .lb', 'Label', '라벨', 0, .5],
      ['.s1 .fl', 'Input field', '입력칸', 1, .5],
      ['.s3 label', 'Floating label', '플로팅 라벨', 1, .5],
    ],
    anat: {
      side: { 2: 'r' },
      cols: [['라벨', 'Form label', ['.s1']], ['플로팅 라벨', 'Floating label', ['.s3']]],
      html: '<div class="sp s1"><span class="lb">이메일</span><div class="fl"><span class="ph">이메일 주소 입력</span></div></div>' +
        '<div class="sp s3"><div class="fb on"><label>휴대폰 번호</label><span>010-1234-5678</span></div></div>',
      css: '$ .sp{width:180px}$ .fb{position:relative;height:48px;border:1px solid #d1d6db;border-radius:8px;background:#fff;padding:22px 12px 0}$ .fb label{position:absolute;left:12px;top:14px;color:var(--mut);transition:top .2s,font-size .2s,color .2s}' +
        '$ .fb.on{border:1.5px solid var(--b)}$ .fb.on label{top:6px;font-size:10.5px;font-weight:700;color:var(--b)}',
      // 칸을 누르면 플로팅 라벨이 위로 떠오르고, 글자를 친다
      init: S => { S.off('.s3 .fb'); S.txt('.s3 .fb span', ''); },
      play: async S => {
        await S.tap('.s1 .fl'); S.on('.s1 .fl'); S.txt('.s1 .fl span', ''); S.q('.s1 .fl span').className = '';
        await S.type('.s1 .fl span', 'user@mail.com', 70); S.off('.s1 .fl'); await S.w(300);
        await S.tap('.s3 .fb'); S.on('.s3 .fb'); await S.w(350);
        await S.type('.s3 .fb span', '010-1234-5678', 70); await S.w(900); S.hide();
      },
    },
    demo: {
      html: '<div class="scr wide lf"><div class="ca">' + lab('이메일') + '<div class="fld f1"><span class="tx te"></span><span class="ph">이메일 주소 입력</span></div></div>' +
        '<div class="cb"><div class="fb"><label>휴대폰 번호</label><span class="tx tp"></span></div></div></div>',
      css: BASE + '$ .lf{display:flex;gap:12px;align-items:flex-end}$ .ca,$ .cb{flex:1;min-width:0}$ .tx:not(:empty)+.ph{display:none}$ .f1{height:44px}' +
        '$ .fb{position:relative;height:44px;border-radius:10px;box-shadow:inset 0 0 0 1.5px #d1d6db;padding:18px 12px 0;transition:box-shadow .2s}' +
        '$ .fb label{position:absolute;left:12px;top:14px;color:var(--mut);font-size:12px;transition:all .2s;transform-origin:left top}' +
        '$ .fb.on{box-shadow:inset 0 0 0 1.8px var(--b)}$ .fb.on label{top:6px;font-size:9.5px;color:var(--b);font-weight:700}',
      play: async S => {
        await S.tap('.f1');
        S.on('.f1'); S.on('.te', 'caret');
        await S.type('.te', 'user@example.com', 60);
        await S.w(500);
        S.off('.f1'); S.off('.te', 'caret');
        await S.tap('.fb');
        S.on('.fb'); S.on('.tp', 'caret');
        await S.w(500);
        await S.type('.tp', '010-1234-5678', 80);
        await S.w(900);
        S.off('.tp', 'caret');
        S.txt('.tp', ''); S.txt('.te', '');
        S.off('.fb');
        await S.w(400); S.hide();
      },
    },
  });


  T(N, {
    id: 'password-toggle', ko: '보기 토글과 지우기 버튼', en: 'Password Visibility Toggle / Clear Button',
    ai: 'Password visibility toggle and clear button',
    desc: '입력칸 오른쪽 끝의 버튼. 눈 아이콘은 비밀번호를 보이게 하고, X는 입력을 모두 지움',
    aka: ['비밀번호 보기 토글', '비밀번호 표시', '눈 아이콘', '마스킹 해제', '지우기 버튼', '클리어 버튼', 'X 버튼', 'Show Password', 'Password visibility toggle', 'Clear button', 'Clear input'],
    find: '눈 모양 아이콘 비밀번호 보이기 점으로 가려진 글자 마스킹 입력칸 오른쪽 X 한 번에 지우기 검색어 지우기',
    more: '입력칸 오른쪽 끝에 붙는 작은 버튼\n## 사용\n- password visibility toggle(눈 아이콘): 비밀번호 칸. 가린 글자를 잠깐 보이게 함. 글자 ‘보기(Show)’로 쓰기도 함\n- clear button(X): 검색창, 이메일 칸. 입력한 글자를 한 번에 지움\n## 효과\n- 오타 확인: 가린 비밀번호를 보고 틀린 글자를 찾음\n- 빠른 다시 쓰기: 지우기 키를 여러 번 누르지 않음\n## 구현\n- 눈 아이콘에 줄이 그어진 모양으로 지금 상태를 알림\n- clear button은 글자가 있을 때만 보임\n## 대안\n- 없음. [[otp|비밀번호와 OTP]], [[search-bar|검색창]]에 붙는 부가 기능',
    rel: ['sign-in-form', 'text-field', 'search-bar', 'otp'],
    parts: [
      ['.s1 .fl', 'Password field', '비밀번호 칸', 0, .5],
      ['.s1 .eb', 'Password visibility toggle', '보기 토글', 1, .5],
      ['.s2 .fl', 'Text field', '입력칸', 0, .5],
      ['.s2 .xb', 'Clear button', '지우기 버튼', 1, .5],
    ],
    anat: {
      cols: [['보기 토글', 'Password visibility toggle', ['.s1']], ['지우기 버튼', 'Clear button', ['.s2']]],
      html: '<div class="sp s1">' + lab('비밀번호') + '<div class="fl"><span class="v" data-pw="hong1234!">••••••••</span><b class="eb">' + I.eyeOff + '</b></div></div>' +
        '<div class="sp s2">' + lab('이메일') + '<div class="fl"><span class="v">user@example.com</span><b class="xb">' + I.x + '</b></div></div>',
      css: BASE + '$ .sp{width:200px}$ .fl{display:flex;align-items:center;gap:6px;height:40px;padding:0 6px 0 12px;border:1px solid #d1d6db;border-radius:8px;background:#fff}$ .v{flex:1;min-width:0;font-size:13px;white-space:nowrap;overflow:hidden}' +
        '$ .fl b{width:28px;height:28px;display:grid;place-items:center;border-radius:6px;color:#8b95a1;cursor:pointer}$ .fl b:hover{background:#f2f4f6}$ .fl .ic{width:16px;height:16px}$ .xb .ic{width:14px;height:14px;padding:2px;border-radius:50%;background:#c4cad1;color:#fff;stroke-width:3}$ .xb.hz{visibility:hidden}',
      // 눈 아이콘은 가림·보임을 바꾸고, X는 입력을 지운다(지우면 X가 숨고 잠시 뒤 다시 채운다)
      live: root => {
        const v = root.querySelector('.s1 .v'), eb = root.querySelector('.eb'), xb = root.querySelector('.xb'), v2 = root.querySelector('.s2 .v');
        let show = false;
        eb.addEventListener('click', () => { show = !show; v.textContent = show ? v.dataset.pw : '••••••••'; eb.innerHTML = show ? I.eye : I.eyeOff; });
        xb.addEventListener('click', () => { v2.textContent = ''; xb.classList.add('hz'); setTimeout(() => { v2.textContent = 'user@example.com'; xb.classList.remove('hz'); }, 1500); });
      },
    },
    demo: {
      html: '<div class="scr">' + lab('이메일') + '<div class="fl f2"><span class="v2">user@example.com</span><b class="xb">' + I.x + '</b></div>' + lab('비밀번호').replace('lb', 'lb mt8') + '<div class="fl"><span class="v">••••••••</span><b class="eb">' + I.eyeOff + '</b></div></div>',
      css: BASE + '$ .fl{display:flex;align-items:center;gap:6px;height:34px;padding:0 6px 0 10px;border:1px solid var(--ln);border-radius:8px}$ .fl > span{flex:1;font-size:11px;white-space:nowrap}$ .fl b{display:grid;width:22px;height:22px;place-items:center;color:var(--mut);border-radius:5px}$ .fl .ic{width:14px;height:14px}' +
        '$ .xb .ic{width:12px;height:12px;padding:2px;border-radius:50%;background:#c4cad1;color:#fff;stroke-width:3}$ .xb.hz{visibility:hidden}$ .fl b.pressed{background:var(--bg2)}',
      play: async S => {
        await S.w(400);
        await S.tap('.eb'); S.txt('.v', 'hong1234!'); S.q('.eb').innerHTML = I.eye;
        await S.w(1100);
        await S.tap('.eb'); S.txt('.v', '••••••••'); S.q('.eb').innerHTML = I.eyeOff;
        await S.w(500);
        await S.tap('.xb'); S.txt('.v2', ''); S.on('.xb', 'hz');
        await S.w(1100);
        S.txt('.v2', 'user@example.com'); S.off('.xb', 'hz');
        await S.w(300); S.hide();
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
})();
