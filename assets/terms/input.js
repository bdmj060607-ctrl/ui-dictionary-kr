/* 입력·폼 */
(function () {
  const N = 'input';
  const lab = t => '<div class="lb">' + t + '</div>';
  const BASE = '$ .lb{font-size:11px;font-weight:700;color:#4e5968;margin-bottom:5px}$ .msg{font-size:10px;margin-top:5px;min-height:13px;transition:color .2s}';

  T(N, {
    id: 'text-field', ko: '텍스트 필드', en: 'Text Field / Input / Textarea',
    ai: 'Text field',
    desc: '글자를 입력받는 칸 (한 줄·여러 줄)',
    aka: ['입력창', '인풋', '입력 필드', '텍스트 박스', '텍스트 인풋', '입력칸', '한 줄 입력칸', 'Text input'],
    find: '글자 입력 칸 네모 칸 입력 박스 이름 적는 곳',
    more: '글자를 입력하는 칸이에요. 칸을 누르면(focus) 테두리 색이 바뀌어요.\n\n한 줄 입력칸은 text input이에요. 이름, 이메일처럼 짧은 값을 받아요. 여러 줄 입력칸은 textarea예요. 리뷰, 문의처럼 긴 글을 받아요. 내용이 늘면 칸 높이도 따라 커지게 만들 수 있어요(auto-resizing textarea).\n\nplaceholder는 입력 전에 칸 안에 흐리게 보이는 예시 문구예요. 입력을 시작하면 사라져요. 그래서 꼭 필요한 설명은 placeholder가 아니라 라벨이나 helper text에 둬요.\n\ncharacter counter는 ‘12/80’처럼 지금 글자 수와 최대 글자 수를 보여 줘요. 최대를 넘으면 빨간색으로 바뀌어요.',
    ask: '회원가입 화면의 이름 칸은 text input으로 해 줘. placeholder text는 ‘예: 홍길동’으로 해 줘. 자기소개 칸은 auto-resizing textarea로 하고 오른쪽 아래에 character counter(‘현재/80’)를 넣어 줘.',
    rel: ['floating-label', 'validation', 'sign-in-form', 'otp'],
    parts: [
      ['.s1 .fl', 'Text input', '한 줄 입력칸', 1, .5],
      ['.s2 .ph', 'Placeholder', '플레이스홀더', 1, .5],
      ['.ta', 'Textarea', '여러 줄 입력칸', 1, .3],
      ['.cc', 'Character counter', '글자 수 카운터', .5, 1],
    ],
    anat: {
      side: { 1: 'r' },
      html: '<div class="sp s1"><span class="lb">이름</span><div class="fl"><span>홍길동</span></div></div>' +
        '<div class="sp s2"><span class="lb">이메일</span><div class="fl"><span class="ph">이메일 주소 입력</span></div></div>' +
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
      html: '<div class="scr wide tf"><div class="ca">' + lab('이름') + '<div class="fld f1"><span class="tx t1v"></span><span class="ph">예: 홍길동</span></div>' +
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
        await S.type('.t1v', '홍길동', 160);
        await S.w(500);
        S.off('.f1'); S.off('.t1v', 'caret');
        await S.tap('.ta');
        S.on('.ta'); S.on('.tt', 'caret');
        for (const ch of '주말마다 산에 가요. 좋은 사람들과 맛있는 음식을 나누는 걸 좋아해요.') { S.q('.tt').textContent += ch; S.cnt(S.q('.tt').textContent.length); await S.w(55); }
        await S.w(1200);
        S.off('.ta'); S.off('.tt', 'caret');
        S.hide();
      },
      live: S => {
        S.input('.f1', '.t1v');
        S.input('.f2', '.t2v', { type: 'email' });
        S.input('.ta', '.tt', { area: true, on: v => S.cnt(v.length) }).rows = 3;
        S.cnt(0);
      },
    },
  });

  T(N, {
    id: 'floating-label', ko: '라벨·플로팅 라벨', en: 'Label / Floating Label',
    ai: 'Form label',
    desc: '입력칸의 이름. 칸 위에 두거나, 칸 안에서 위로 떠오름',
    aka: ['라벨', '레이블', '입력칸 이름', '필드 이름', '떠오르는 라벨', '움직이는 라벨', '플로팅 플레이스홀더'],
    find: '칸 위 이름 글자 입력하면 글자가 위로 올라감 라벨 위로 이동 작아지는 라벨',
    more: 'label은 입력칸의 이름이에요. 보통 칸 바로 위에 둬요. 입력 중에도 늘 보여요.\n\nfloating label은 처음에 칸 안에 있어요. 칸에 focus가 가면 라벨이 작아지며 칸 위쪽으로 올라가요. 자리를 덜 차지하고, 입력 중에도 칸 이름이 보여요.',
    ask: '회원가입 폼의 입력칸마다 위에 label을 둬. 로그인 화면의 입력칸은 floating label 스타일로 바꿔 줘. focus가 가면 라벨이 작아지며 칸 위쪽으로 올라가게 해 줘.',
    rel: ['text-field', 'sign-in-form'],
    parts: [
      ['.s1 .lb', 'Label', '라벨', 0, .5],
      ['.s1 .fl', 'Input field', '입력칸', 1, .5],
      ['.s3 label', 'Floating label', '플로팅 라벨', 1, .5],
    ],
    anat: {
      side: { 2: 'r' },
      html: '<div class="sp s1"><span class="lb">이메일</span><div class="fl"><span class="ph">이메일 주소 입력</span></div></div>' +
        '<div class="sp s2"><div class="fb"><label>휴대폰 번호</label></div></div>' +
        '<div class="sp s3"><div class="fb on"><label>휴대폰 번호</label><span>010-1234-5678</span></div></div>',
      css: '$ .sp{width:180px}$ .fb{position:relative;height:48px;border:1px solid #d1d6db;border-radius:8px;background:#fff;padding:22px 12px 0}$ .fb label{position:absolute;left:12px;top:14px;color:var(--mut)}' +
        '$ .fb.on{border:1.5px solid var(--b)}$ .fb.on label{top:6px;font-size:10.5px;font-weight:700;color:var(--b)}',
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
        await S.type('.te', 'hong@example.com', 60);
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
      live: S => {
        S.input('.f1', '.te', { type: 'email' });
        const fb = S.q('.fb');
        S.input(fb, '.tp', { keep: true, blur: v => { if (!v) fb.classList.remove('on'); } });
      },
    },
  });

  T(N, {
    id: 'search-bar', ko: '검색창', en: 'Search Bar',
    ai: 'Search bar',
    desc: '돋보기 아이콘이 있는 검색어 입력칸과 추천 검색어',
    aka: ['서치 바', '검색 필드', '검색 박스', '서치 인풋'],
    find: '돋보기 검색 칸 찾기 입력 지우기 x 버튼',
    more: '왼쪽에 돋보기 아이콘이 있는 입력칸이에요. 글자를 입력하면 오른쪽에 지우기(X) 버튼이 생겨요. 입력하는 동안 아래에 추천어 목록이 뜨면 autocomplete라고 해요. 입력한 글자와 같은 부분은 굵게 보여 줘요. 방향키로 추천어를 고를 수 있어요. 칸이 비어 있을 때는 최근 검색어를 보여 주기도 해요. 검색 결과 안에서 검색어와 같은 부분을 색으로 칠하는 것은 search term highlighting이에요. 왜 이 결과가 나왔는지 바로 알 수 있어요.',
    ask: '상단에 둥근 search bar를 넣어 줘. 글자를 입력하면 오른쪽에 지우기(X) 버튼을 보여 줘. 두 글자 이상 입력하면 autocomplete 목록을 최대 5개 보여 줘. 입력한 부분은 굵게 표시해 줘. 검색 결과에서는 검색어를 연노랑 배경으로 칠해 줘(search term highlighting).',
    rel: ['command-palette', 'filter-chip'],
    parts: [
      ['.sb > .ic', 'Search icon', '돋보기 아이콘', 0, .5],
      ['.sb', 'Search input', '검색 입력칸', .5, 0],
      ['.cl', 'Clear button', '지우기 버튼', 1, .5],
      ['.rc', 'Recent searches', '최근 검색어', 1, .5],
      ['.sg', 'Autocomplete suggestions', '자동완성', 1, .5],
      ['.sg span:nth-child(2) b', 'Matched text', '일치한 글자', 0, .5],
      ['.rs p:nth-child(1) .k', 'Search term highlighting', '검색어 하이라이트', .5, 0],
    ],
    anat: {
      html: '<div class="sp s1"><div class="fl sb">' + I.search + '<span>아이</span><span class="cl">' + I.x + '</span></div>' +
        '<div class="sg sf mn"><span><b>아이</b>폰 케이스</span><span><b>아이</b>패드 거치대</span><span><b>아이</b>스크림 메이커</span></div></div>' +
        '<div class="sp rc"><span class="cap">최근 검색</span><div class="hstack mt4"><span class="chip">겨울 코트</span><span class="chip">러닝화</span></div></div>' +
        '<div class="sp rs sf"><p><span class="k">아이패드 거치대</span> 알루미늄</p><p>접이식 <span class="k">아이패드 거치대</span></p></div>',
      css: '$ .sp{width:230px}$ .sb{border-radius:19px}$ .sb > .ic{margin:0}$ .cl{margin-left:auto;width:18px;height:18px;border-radius:50%;background:#c4cad1;display:grid;place-items:center}$ .cl .ic{width:11px;height:11px;color:#fff;margin:0}' +
        '$ .sg{margin-top:4px}$ .sg b{font-weight:800}$ .mn.sg span{display:block;line-height:30px}$ .rc{width:auto}$ .rs p{margin:0;padding:9px 12px}$ .rs p+p{border-top:1px solid var(--ln)}$ .k{background:#fff1a8;font-weight:700}',
    },
    merged: [
      { id: 'autocomplete', ko: '자동완성', part: 'Autocomplete suggestions', en: 'Autocomplete',
        aka: ['오토컴플리트', '추천 검색어', '검색어 제안', '타입어헤드', 'Typeahead', '콤보박스'],
        find: '입력하면 아래 추천 목록 검색어 추천 연관 검색어 미리 보여줌' },
      { id: 'highlight', ko: '검색어 하이라이트', part: 'Search term highlighting', en: 'Search Highlight',
        aka: ['하이라이트', '키워드 강조', '매칭 강조', '형광펜 표시'],
        find: '검색한 글자 노란색 강조 형광펜 표시 일치하는 부분 굵게' },
    ],
    demo: {
      html: '<div class="scr" style="height:172px"><div class="fld sb">' + I.search + '<span class="tx"></span><span class="ph">무엇을 찾으세요?</span><span class="cl">' + I.x + '</span></div>' +
        '<div class="mt12 rc"><span class="t2">최근 검색</span><div class="hstack mt4"><span class="chip">겨울 코트</span><span class="chip">러닝화</span></div></div>' +
        '<div class="rs mt8"></div><div class="sg"><span><b>아이</b>폰 케이스</span><span><b>아이</b>패드 거치대</span><span><b>아이</b>스크림 메이커</span></div></div>',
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
        await S.type('.tx', '아이', 250);
        S.on('.sg');
        await S.w(700);
        for (const n of [1, 2]) { S.off('.sg span', 'sel'); S.on('.sg span:nth-child(' + n + ')', 'sel'); await S.w(450); }
        await S.tap('.sg span:nth-child(2)');
        S.txt('.tx', '아이패드 거치대'); S.off('.sg');
        S.on('.scr', 'res'); await S.w(300); S.on('.rs');
        await S.w(1500);
        await S.tap('.cl');
        S.txt('.tx', ''); S.off('.cl'); S.off('.rs'); S.off('.scr', 'res');
        await S.w(600);
        S.off('.sb'); S.off('.tx', 'caret'); S.hide();
      },
      live: S => {
        const L = ['아이폰 케이스', '아이패드 거치대', '아이스크림 메이커', '아이섀도 팔레트', '아이스박스', '아기 물티슈', '겨울 코트', '러닝화', '운동화'];
        const sg = S.q('.sg');
        const show = v => {
          const r = v ? L.filter(x => x.includes(v)).slice(0, 4) : [];
          sg.innerHTML = r.map(x => '<span>' + x.replace(v, '<b>' + v + '</b>') + '</span>').join('');
          sg.classList.toggle('on', r.length > 0);
          S.q('.cl').classList.toggle('on', !!v);
          sg.querySelectorAll('span').forEach(sp => {
            sp.style.cursor = 'pointer';
            sp.addEventListener('pointerenter', () => sp.classList.add('sel'));
            sp.addEventListener('pointerleave', () => sp.classList.remove('sel'));
            sp.addEventListener('pointerdown', e => { e.preventDefault(); pick(sp.textContent); });
          });
        };
        const pick = v => { inp.value = v; sg.classList.remove('on'); S.on('.cl'); S.res(v); S.on('.scr', 'res'); setTimeout(() => S.on('.rs'), 50); };
        const inp = S.input('.sb', '.tx', { on: show, blur: () => sg.classList.remove('on') });
        S.onTap('.cl', () => { inp.value = ''; S.off('.cl'); sg.classList.remove('on'); S.off('.rs'); S.off('.scr', 'res'); inp.focus(); });
        S.onTap('.rc .chip', c => pick(c.textContent));
        inp.addEventListener('keydown', e => { if (e.key === 'Enter' && inp.value.trim()) pick(inp.value.trim()); });
      },
    },
  });

  T(N, {
    id: 'otp', ko: '인증번호 입력', en: 'OTP Input / PIN Input',
    ai: 'OTP input',
    desc: '숫자 한 자리씩 칸이 나뉜 인증 코드 입력',
    aka: ['OTP 입력', 'PIN 입력', '코드 입력', '인증 코드 칸', '분할 입력칸'],
    find: '숫자 칸 6개 인증번호 문자 인증 코드 한칸씩 비밀번호 4자리',
    more: '인증번호를 한 칸에 한 자리씩 받아요. 한 칸을 채우면 다음 칸으로 자동 이동해요. 다 채우면 자동으로 확인하는 경우가 많아요.',
    ask: '문자 인증 화면에 6칸 OTP input을 만들어 줘. 한 자리를 입력하면 다음 칸으로 이동해 줘. 6칸을 다 채우면 자동으로 확인해 줘.',
    rel: ['text-field', 'validation'],
    parts: [
      ['.s1 i:nth-child(1)', 'Digit box', '숫자 칸', .5, 0],
      ['.s1 i.cur', 'Active box', '지금 입력할 칸', .5, 1],
      ['.ok2', 'Success message', '완료 문구', 1, .5],
    ],
    anat: {
      html: '<div class="sp s1"><div class="ot"><i>4</i><i>8</i><i>2</i><i class="cur"></i><i></i><i></i></div></div>' +
        '<div class="sp"><div class="ot"><i>4</i><i>8</i><i>2</i><i>9</i><i>1</i><i>7</i></div><div class="ok2">' + I.check + '인증되었어요</div></div>',
      css: '$ .ot{display:flex;gap:6px}$ .ot i{width:30px;height:40px;border:1px solid #d1d6db;border-radius:8px;background:#fff;display:grid;place-items:center;font-style:normal;font-weight:700;font-size:17px}' +
        '$ .ot i.cur{border:1.5px solid var(--b)}$ .ot i.cur::after{content:"";width:1.5px;height:17px;background:var(--b)}' +
        '$ .ok2{display:flex;align-items:center;justify-content:center;gap:4px;margin-top:10px;color:var(--grn);font-weight:700}$ .ok2 .ic{width:15px;height:15px}',
    },
    demo: {
      html: '<div class="scr" style="text-align:center"><div class="t3">인증번호를 입력해 주세요</div><div class="t2">010-****-5678로 보냈어요</div><div class="ot"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="ok2">' + I.check + '인증되었어요</div></div>',
      css: '$ .ot{display:flex;justify-content:center;gap:6px;margin:12px 0 8px}$ .ot i{width:30px;height:38px;border-radius:8px;background:var(--bg2);display:grid;place-items:center;font-style:normal;font-weight:800;font-size:16px;transition:all .15s}' +
        '$ .ot i.cur{background:#fff;box-shadow:inset 0 0 0 1.8px var(--b)}$ .ot i.ok{background:#e6f8f1;color:var(--grn)}' +
        '$ .ok2{display:inline-flex;align-items:center;gap:4px;color:var(--grn);font-weight:700;font-size:11px;opacity:0;transition:opacity .2s}$ .ok2 .ic{width:13px;height:13px;stroke-width:3}$ .ok2.on{opacity:1}',
      play: async S => {
        const bx = S.qa('.ot i');
        bx[0].classList.add('cur');
        await S.w(400);
        const code = '482915';
        for (let i = 0; i < 6; i++) {
          bx[i].textContent = code[i]; bx[i].classList.remove('cur');
          if (bx[i + 1]) bx[i + 1].classList.add('cur');
          await S.w(260);
        }
        await S.w(200);
        bx.forEach(b => b.classList.add('ok')); S.on('.ok2');
        await S.w(900);
      },
      live: S => {
        const bx = S.qa('.ot i'), ot = S.q('.ot');
        let code = '';
        const draw = () => { bx.forEach((b, i) => { b.textContent = code[i] || ''; b.classList.toggle('cur', i === code.length); b.classList.toggle('ok', code.length === 6); }); S.q('.ok2').classList.toggle('on', code.length === 6); };
        ot.tabIndex = 0; ot.style.outline = 'none'; ot.style.cursor = 'text';
        ot.addEventListener('click', () => ot.focus());
        ot.addEventListener('keydown', e => {
          if (/^\d$/.test(e.key) && code.length < 6) code += e.key;
          else if (e.key === 'Backspace') code = code.slice(0, -1);
          else return;
          e.preventDefault(); draw();
        });
        draw(); ot.focus({ preventScroll: true });
      },
    },
  });

  T(N, {
    id: 'validation', ko: '유효성 검사·입력 마스크', en: 'Inline Validation / Error Message / Input Mask',
    ai: 'Inline validation',
    desc: '입력값의 형식을 맞추고, 틀리면 칸 아래에 빨간 안내를 보여 줌',
    aka: ['유효성 검사 메시지', '에러 메시지', '인라인 에러', '밸리데이션', '경고 문구', '오류 표시', '형식 검사'],
    find: '빨간 글씨 빨간 테두리 잘못 입력 형식 오류 입력 에러 표시',
    more: '입력값이 규칙에 맞지 않으면 칸 테두리가 빨갛게 바뀌어요. 칸 아래에 무엇이 틀렸는지 보여 줘요(inline validation error). 맞으면 초록 체크로 바꾸기도 해요.\n\nhelper text는 칸 아래의 작은 도움말이에요. 입력 규칙을 미리 알려 줘요. 오류가 나면 그 자리에 오류 문구가 대신 떠요.\n\ninput mask는 입력하는 동안 형식을 자동으로 맞춰요. 예: 전화번호 010-1234-5678, 금액 1,000,000. 사용자는 숫자만 치면 돼요. 그래서 형식 오류가 덜 나요. 비밀번호를 ●로 가리는 것과는 다른 뜻이에요.',
    ask: '이메일 칸 아래에 helper text로 ‘로그인할 때 쓰는 주소예요’를 보여 줘. 칸에서 focus가 빠질 때 형식을 검사해 줘. 틀리면 테두리를 빨갛게 하고 그 자리에 inline validation error ‘올바른 이메일 형식이 아니에요’를 보여 줘. 휴대폰 번호 칸에는 input mask를 넣어 010-1234-5678 형식으로 맞춰 줘.',
    rel: ['text-field', 'otp', 'shake'],
    parts: [
      ['.s1 .fl', 'Input field', '입력칸', 1, .5],
      ['.s1 .hp', 'Helper text', '헬퍼 텍스트', 0, .5],
      ['.s2 .msg', 'Validation message', '오류 문구', 0, .5],
      ['.mk', 'Input mask', '입력 마스크', .5, 1],
    ],
    anat: {
      html: '<div class="sp s1"><span class="lb">이메일</span><div class="fl"><span class="ph">이메일 입력</span></div><span class="hp">로그인할 때 쓰는 주소예요</span></div>' +
        '<div class="sp s2"><span class="lb">이메일</span><div class="fl er"><span>hong@example</span></div><span class="msg">올바른 이메일 형식이 아니에요</span></div>' +
        '<div class="sp s3"><span class="lb">휴대폰 번호</span><div class="fl"><span>010<b class="mk">-</b>1234-5678</span></div></div>',
      css: '$ .sp{width:180px}$ .er{border:1.5px solid var(--red)}$ .msg{display:block;margin-top:6px;font-size:11.5px;color:var(--red)}$ .mk{font-weight:400}',
    },
    merged: [
      { id: 'helper-text', ko: '헬퍼 텍스트', part: 'Helper text',
        aka: ['도움말 문구', '보조 텍스트', '가이드 문구', '안내 문구', '힌트 텍스트'],
        find: '칸 아래 작은 회색 글씨 입력 규칙 설명 비밀번호 조건' },
      { id: 'input-mask', ko: '입력 마스크', part: 'Input mask',
        aka: ['자동 하이픈', '자동 포맷', '포맷팅 입력', '마스킹 입력', '형식 입력'],
        find: '전화번호 하이픈 자동 숫자 쉼표 자동 카드번호 띄어쓰기 형식 자동' },
    ],
    demo: {
      html: '<div class="scr wide vm"><div class="ca">' + lab('이메일') + '<div class="fld v1"><span class="tx te"></span><span class="ph">이메일 입력</span></div><div class="msg"></div><div class="hp">로그인할 때 쓰는 주소예요</div></div>' +
        '<div class="cb">' + lab('휴대폰 번호') + '<div class="fld m1"><span class="tx tm"></span><span class="ph">010-0000-0000</span></div>' +
        '<div class="lb l2">송금액</div><div class="fld m2"><span class="tx ta2"></span><span class="ph">0</span><span class="mut wn">원</span></div></div></div>',
      css: BASE + '$ .vm{display:flex;gap:12px}$ .ca,$ .cb{flex:1;min-width:0}$ .l2{margin-top:8px}$ .fld{height:30px;font-size:11px}$ .tx:not(:empty)+.ph{display:none}' +
        '$ .msg:empty{display:none}$ .msg:not(:empty)+.hp{display:none}$ .msg.e{color:var(--red)}$ .msg.g{color:var(--grn)}$ .hp{margin-top:5px;font-size:10px;color:var(--mut)}' +
        '$ .tm,$ .ta2{font-weight:600;font-variant-numeric:tabular-nums}$ .wn{margin-left:auto}$ .m2 .lv-in{text-align:right;margin-right:4px}',
      init: S => {
        S.fmt = s => s.length < 4 ? s : s.length < 8 ? s.slice(0, 3) + '-' + s.slice(3) : s.slice(0, 3) + '-' + s.slice(3, 7) + '-' + s.slice(7);
      },
      play: async S => {
        await S.tap('.v1');
        S.on('.v1'); S.on('.te', 'caret');
        await S.type('.te', 'hong@mail', 110);
        await S.w(200);
        S.off('.v1'); S.on('.v1', 'err'); S.txt('.msg', '올바른 이메일 형식이 아니에요'); S.on('.msg', 'e');
        await S.w(1300);
        await S.type('.te', '.com', 120);
        S.off('.v1', 'err'); S.on('.v1'); S.off('.msg', 'e'); S.on('.msg', 'g'); S.txt('.msg', '✓ 사용할 수 있는 이메일이에요');
        await S.w(900);
        S.off('.v1'); S.off('.te', 'caret');
        await S.tap('.m1');
        S.on('.m1'); S.on('.tm', 'caret');
        let v = '';
        for (const c of '01012345678') { v += c; S.txt('.tm', S.fmt(v)); await S.w(120); }
        await S.w(400);
        S.off('.m1'); S.off('.tm', 'caret');
        await S.tap('.m2');
        S.on('.m2'); S.on('.ta2', 'caret');
        v = '';
        for (const c of '1500000') { v += c; S.txt('.ta2', Number(v).toLocaleString()); await S.w(130); }
        await S.w(1000);
        S.off('.m2'); S.off('.ta2', 'caret');
        S.hide();
      },
      live: S => {
        const check = v => {
          const ok = /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v);
          S.q('.v1').classList.toggle('err', !!v && !ok);
          S.q('.msg').className = 'msg ' + (!v ? '' : ok ? 'g' : 'e');
          S.txt('.msg', !v ? '' : ok ? '✓ 사용할 수 있는 이메일이에요' : '올바른 이메일 형식이 아니에요');
        };
        S.input('.v1', '.te', { type: 'email', on: check });
        S.input('.m1', '.tm', { on: (v, inp) => { inp.value = S.fmt(v.replace(/\D/g, '').slice(0, 11)); } }).inputMode = 'numeric';
        S.input('.m2', '.ta2', { on: (v, inp) => { const d = v.replace(/\D/g, '').slice(0, 10); inp.value = d ? Number(d).toLocaleString() : ''; } }).inputMode = 'numeric';
      },
    },
  });

  T(N, {
    id: 'tag-input', ko: '태그 입력', en: 'Tag Input / Chip Input',
    ai: 'Tag input',
    desc: '입력한 단어가 엔터를 치면 칩으로 바뀌는 입력칸',
    aka: ['칩 입력', '해시태그 입력', '토큰 필드', '멀티 셀렉트 입력'],
    find: '엔터 치면 태그로 변함 해시태그 여러 키워드 입력 x 눌러 삭제',
    more: '단어를 입력하고 Enter를 누르면 칩으로 바뀌어요. 한 칸에 여러 값을 받아요. 칩의 X를 누르면 지워져요.',
    ask: '게시글 태그 입력칸을 tag input으로 바꿔 줘. 단어를 입력하고 Enter를 누르면 칩으로 바꿔 줘. 칩의 X를 누르면 지워 줘.',
    rel: ['chip', 'text-field', 'search-bar'],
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
      live: S => {
        const ti = S.q('.ti');
        const bind = c => c.querySelector('i').addEventListener('click', e => { e.stopPropagation(); c.remove(); });
        S.qa('.c').forEach(bind);
        S.input('.ti', '.tx', { ph: '입력 후 Enter', enter: (v, inp) => {
          v = v.trim(); if (!v) return;
          const c = document.createElement('span');
          c.className = 'chip c'; c.innerHTML = v + '<i>' + I.x + '</i>';
          ti.insertBefore(c, inp); bind(c); inp.value = '';
          S.on('kbd', 'p'); setTimeout(() => S.off('kbd', 'p'), 150);
        } });
        S.q('.lv-in').style.minWidth = '60px';
      },
    },
  });

  T(N, {
    id: 'sign-in-form', ko: '로그인 폼', en: 'Sign-in Form',
    ai: 'Sign-in form',
    desc: '이메일과 비밀번호, 소셜 로그인 버튼으로 이루어진 로그인 화면',
    aka: ['로그인 화면', '로그인 창', '로그인 페이지', 'Login Form', 'Sign In Page'],
    find: '이메일 비밀번호 로그인 버튼 구글로 계속하기 또는 회원가입 링크 로그인 화면',
    more: '보통 위에서 아래로 놓여요. 소셜 로그인 버튼, ‘또는’ 구분선, 이메일과 비밀번호 칸, 로그인 버튼, 비밀번호 찾기와 회원가입 링크예요.\n\n비밀번호 칸은 친 글자를 ●로 가려요. 오른쪽 눈 아이콘이 password visibility toggle이에요. 누르면 글자가 보이고, 다시 누르면 가려져요. 휴대폰에서 오타를 확인할 때 써요.',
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
    merged: [
      { id: 'password-toggle', ko: '비밀번호 보기 토글', part: 'Password visibility toggle',
        aka: ['비밀번호 표시', '눈 아이콘', '마스킹 해제', 'Show Password'],
        find: '눈 모양 아이콘 비밀번호 보이기 점으로 가려진 글자 마스킹' },
    ],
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
      live: S => {
        const mk = (sel, ph, type) => {
          const f = S.q(sel), v = f.querySelector('span');
          const inp = document.createElement('input');
          inp.type = type; inp.placeholder = ph;
          inp.style.cssText = 'border:0;background:none;outline:none;font:inherit;flex:1;min-width:0;color:var(--ink)';
          v.replaceWith(inp);
          inp.addEventListener('focus', () => f.classList.add('on'));
          inp.addEventListener('blur', () => f.classList.remove('on'));
          return inp;
        };
        mk('.f1', '이메일', 'email');
        const pw = mk('.f2', '비밀번호', 'password');
        S.onTap('.ey', e => { const show = pw.type === 'password'; pw.type = show ? 'text' : 'password'; e.innerHTML = show ? I.eyeOff : I.eye; });
      },
    },
  });

  T(N, {
    id: 'select', ko: '셀렉트 박스', en: 'Select / Dropdown',
    ai: 'Select dropdown',
    desc: '눌러서 펼친 목록 중 값을 고르는 입력칸 (하나·여러 개)',
    aka: ['드롭다운', '셀렉트', '선택 상자', '콤보 박스', '피커'],
    find: '목록에서 하나 고르기 화살표 칸 펼쳐서 선택 옵션 선택',
    more: '칸을 누르면 목록이 펼쳐지고, 값 하나를 골라 넣어요. 보통 오른쪽에 ▾ 화살표가 있어요. 명령을 실행하는 dropdown menu와는 용도가 달라요. 여러 개를 고를 수 있으면 multi-select dropdown이라고 해요. 목록 항목마다 checkbox가 있어요. 고른 값은 입력칸에 chip으로 쌓이거나 ‘2개 선택됨’처럼 개수로 보여요. 자유롭게 새 값을 입력하는 tag input과 달리 정해진 목록에서만 골라요.',
    ask: '배송 메모 입력을 select dropdown으로 바꿔 줘. 보기는 ‘문 앞에 놓아 주세요’, ‘경비실에 맡겨 주세요’, ‘직접 입력’이야.',
    rel: ['dropdown-menu', 'checkbox', 'tag-input', 'date-picker'],
    parts: [
      ['.s1 .fl', 'Select trigger', '여는 칸', 1, .5],
      ['.s1 .fl .ic', 'Chevron', '펼침 화살표', .5, 0],
      ['.s1 .mn', 'Option list', '선택 목록', 1, .5],
      ['.s1 .mn span:nth-child(1)', 'Option', '선택지', 0, .5],
      ['.s2 .fl', 'Multi-select dropdown', '다중 선택 드롭다운', 1, .5],
      ['.s2 .fl .chip:nth-child(2)', 'Selected chip', '고른 값', .5, 0],
    ],
    anat: {
      side: { 1: 't', 5: 't' },
      html: '<div class="sp s1"><span class="lb">배송 메모</span><div class="fl on"><span class="ph">선택해 주세요</span>' + I.chevD + '</div>' +
        '<div class="mn sf"><span class="hv">문 앞에 놓아 주세요</span><span>경비실에 맡겨 주세요</span><span>배송 전 연락 주세요</span></div></div>' +
        '<div class="sp s2"><span class="lb">관심 분야</span><div class="fl on"><span class="chip">디자인<i>×</i></span><span class="chip">개발<i>×</i></span>' + I.chevD + '</div>' +
        '<div class="mn sf"><span><i class="ck on">' + I.check + '</i>디자인</span><span><i class="ck on">' + I.check + '</i>개발</span><span><i class="ck"></i>마케팅</span></div></div>',
      css: '$ .sp{width:210px}$ .mn{margin-top:4px}$ .s2 .fl{padding-left:6px;gap:4px}$ .s2 .chip{height:24px;padding:0 8px}$ .chip i{font-style:normal}' +
        '$ .ck{width:16px;height:16px;border-radius:4px;border:1.5px solid #c4cad1;display:grid;place-items:center}$ .ck.on{background:var(--b);border-color:var(--b)}$ .mn .ck .ic{width:11px;height:11px;color:#fff}',
    },
    merged: [
      { id: 'multi-select', ko: '다중 선택 드롭다운', part: 'Multi-select dropdown',
        aka: ['멀티 셀렉트', '다중 선택', '체크박스 드롭다운', 'Multiselect', 'Multi-select Combobox'],
        find: '여러개 고르는 드롭다운 체크해서 여러개 선택 선택한 것 칩으로 표시 2개 선택됨' },
    ],
    demo: {
      html: '<div class="scr" style="height:180px">' + lab('배송 메모') + '<div class="fld se"><span class="vl ph">선택해 주세요</span>' + I.chevD + '</div>' +
        '<div class="lb l2">관심 분야</div><div class="fld mf"><span class="vs"><span class="ph">여러 개 고를 수 있어요</span></span>' + I.chevD + '</div>' +
        '<div class="op"><span>문 앞에 놓아 주세요</span><span>경비실에 맡겨 주세요</span><span>배송 전 연락 주세요</span></div>' +
        '<div class="ms">' + ['디자인', '개발', '마케팅'].map(o => '<div class="mo"><i class="ck">' + I.check + '</i>' + o + '</div>').join('') + '</div></div>',
      css: BASE + '$ .l2{margin-top:10px}$ .fld{cursor:pointer;justify-content:space-between}$ .fld>.ic{width:14px;height:14px;color:var(--mut);flex:none;transition:transform .2s}$ .fld.on>.ic{transform:rotate(180deg)}' +
        '$ .op,$ .ms{position:absolute;left:16px;right:16px;z-index:2;border-radius:10px;padding:4px;box-shadow:0 6px 18px rgba(0,0,0,.12),0 0 0 1px rgba(0,0,0,.04);opacity:0;transform:translateY(-4px);transition:all .2s;background:#fff;pointer-events:none}$ .op.on,$ .ms.on{opacity:1;transform:none;pointer-events:auto}' +
        '$ .op span{display:block;padding:6px 8px;border-radius:7px}$ .op span.sel{background:var(--b2);color:var(--b);font-weight:700}$ .vl.v{color:var(--ink)}' +
        '$ .mf{height:auto;min-height:34px;padding:4px 10px}$ .vs{flex:1;display:flex;gap:4px;flex-wrap:wrap;align-items:center;min-width:0}' +
        '$ .chip{height:22px;padding:0 6px 0 8px;font-size:10px;background:#fff;box-shadow:inset 0 0 0 1px var(--ln);color:var(--ink)}$ .chip i{font-style:normal;color:var(--mut);margin-left:2px}' +
        '$ .mo{display:flex;align-items:center;gap:8px;padding:5px 8px;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer}$ .ck{width:14px;height:14px;border-radius:4px;box-shadow:inset 0 0 0 1.5px #c4cad1;display:grid;place-items:center;color:#fff;transition:all .15s}$ .ck .ic{width:10px;height:10px;opacity:0}$ .mo.on .ck{background:var(--b);box-shadow:none}$ .mo.on .ck .ic{opacity:1}',
      init: S => {
        const se = S.q('.se'), mf = S.q('.mf'), ms = S.q('.ms');
        S.q('.op').style.top = (se.offsetTop + se.offsetHeight + 4) + 'px';
        ms.style.top = (mf.offsetTop - ms.offsetHeight - 4) + 'px';
        S.sync = () => {
          const v = S.qa('.mo.on').map(o => o.textContent);
          S.q('.vs').innerHTML = v.length ? v.map(x => '<span class="chip">' + x + '<i data-x="' + x + '">×</i></span>').join('') : '<span class="ph">여러 개 고를 수 있어요</span>';
        };
      },
      play: async S => {
        await S.tap('.se');
        S.on('.se'); S.on('.op');
        await S.w(600);
        await S.tap('.op span:nth-child(2)');
        S.on('.op span:nth-child(2)', 'sel');
        await S.w(250);
        S.txt('.vl', '경비실에 맡겨 주세요'); S.on('.vl', 'v'); S.off('.vl', 'ph');
        S.off('.op'); S.off('.se');
        await S.w(500);
        await S.tap('.mf'); S.on('.mf'); S.on('.ms');
        for (const n of [1, 3]) { await S.tap('.mo:nth-child(' + n + ')'); S.tg('.mo:nth-child(' + n + ')'); S.sync(); await S.w(300); }
        await S.w(500);
        await S.tap('.lb'); S.off('.ms'); S.off('.mf');
        await S.w(800); S.hide();
      },
      live: S => {
        const close = () => { S.off('.op'); S.off('.ms'); S.off('.fld'); };
        S.onTap('.se', () => { const on = !S.q('.op').classList.contains('on'); close(); if (on) { S.on('.se'); S.on('.op'); } });
        S.onTap('.op span', sp => {
          S.off('.op span', 'sel'); sp.classList.add('sel');
          S.txt('.vl', sp.textContent); S.on('.vl', 'v'); S.off('.vl', 'ph');
          close();
        });
        S.onTap('.mf', (f, i, e) => {
          const x = e.target.dataset && e.target.dataset.x;
          if (x) { S.qa('.mo').forEach(o => { if (o.textContent === x) o.classList.remove('on'); }); S.sync(); return; }
          const on = !S.q('.ms').classList.contains('on'); close(); if (on) { S.on('.mf'); S.on('.ms'); }
        });
        S.onTap('.mo', o => { o.classList.toggle('on'); S.sync(); });
        S.root.addEventListener('click', close);
      },
    },
  });

  T(N, {
    id: 'checkbox', ko: '체크박스·라디오·토글', en: 'Checkbox / Radio Button / Toggle Switch',
    ai: 'Selection controls',
    desc: '여러 개 고르기, 하나만 고르기, 켜고 끄기를 하는 선택 칸',
    aka: ['체크박스', '체크 박스', '선택 상자', '전체 동의(체크박스)', '선택 컨트롤'],
    find: '네모 체크 여러개 선택 약관 동의 전체 동의 v 표시',
    more: 'Checkbox는 여러 항목을 각각 켜고 꺼요. 여러 개를 동시에 고를 수 있어요. ‘전체 동의’처럼 하위 항목을 한 번에 켜는 상위 checkbox도 흔해요. 일부만 켜지면 ‘–’ 모양(indeterminate)으로 보여 줘요.\n\nRadio button은 여러 보기 중 하나만 골라요. 하나를 누르면 나머지는 꺼져요. 보기가 적을 때 써요. 보기가 많으면 select dropdown을 써요. 보기마다 설명이 길면 줄 전체를 테두리 있는 카드로 만들어요. 이것을 radio cards(choice cards)라고 해요.\n\nToggle switch는 켜짐과 꺼짐을 바꾸는 스위치예요. 누르는 즉시 설정이 적용될 때 써요. ‘저장’을 눌러야 적용되는 항목에는 checkbox가 더 맞아요.',
    ask: '약관 동의 화면에 ‘전체 동의’ checkbox를 넣어 줘. 하위 항목이 모두 켜지면 ‘전체 동의’도 자동으로 켜 줘. 배송 방법은 radio buttons로 바꿔 줘. 푸시 알림 항목은 toggle switch로 바꿔 줘.',
    rel: ['chip', 'segmented', 'select', 'dark-mode'],
    parts: [
      ['.all i', 'Select-all checkbox', '전체 선택 체크박스', 0, .5],
      ['.i1 i', 'Checkbox', '체크박스', 0, .5],
      ['.i1 span', 'Label', '라벨', 1, .5],
      ['.rb.on i', 'Radio button', '라디오 버튼', 0, .5],
      ['.rc.on', 'Radio card', '선택 카드', .5, 0],
      ['.tg', 'Toggle switch', '토글 스위치', 1, .5],
      ['.tg b', 'Thumb', '손잡이', .5, 1],
    ],
    anat: {
      html: '<div class="sp g1"><div class="cb all mid"><i></i><b>전체 동의</b></div><div class="sep"></div><div class="cb on i1"><i></i><span>이용약관 (필수)</span></div><div class="cb"><i></i><span>마케팅 (선택)</span></div></div>' +
        '<div class="sp g2"><div class="rb on"><i></i>일반 배송</div><div class="rb"><i></i>빠른 배송</div></div>' +
        '<div class="sp g3"><div class="rc on"><i></i><b>월간</b><span>9,900원</span></div><div class="rc"><i></i><b>연간</b><span>99,000원</span></div></div>' +
        '<div class="sp g4"><span>푸시 알림</span><i class="tg"><b></b></i></div>',
      css: '$ .cb{display:flex;align-items:center;gap:8px;height:28px}$ .cb i,$ .rb i,$ .rc i{width:18px;height:18px;border-radius:5px;border:1.5px solid #c4cad1;display:grid;place-items:center;flex:none}' +
        '$ .cb.on i,$ .cb.mid i{background:var(--b);border-color:var(--b)}$ .cb.on i::after{content:"";width:9px;height:5px;border-left:2px solid #fff;border-bottom:2px solid #fff;transform:translateY(-1px) rotate(-45deg)}$ .cb.mid i::after{content:"";width:8px;height:2px;background:#fff}' +
        '$ .sep{height:1px;background:var(--ln);margin:4px 0}' +
        '$ .rb{display:flex;align-items:center;gap:8px;height:28px}$ .rb i,$ .rc i{border-radius:50%}$ .rb.on i,$ .rc.on i{border:5px solid var(--b)}' +
        '$ .g3{display:flex;gap:8px}$ .rc{width:92px;padding:10px;border:1px solid #d1d6db;border-radius:10px;background:#fff;display:flex;flex-direction:column;gap:2px}$ .rc.on{border:1.5px solid var(--b);background:#f5f9ff}$ .rc i{margin-bottom:4px}$ .rc span{font-size:11.5px;color:var(--mut)}' +
        '$ .g4{display:flex;align-items:center;gap:16px;font-weight:600}$ .tg{position:relative;width:44px;height:26px;border-radius:13px;background:var(--b)}$ .tg b{position:absolute;right:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff}',
    },
    merged: [
      { id: 'radio', ko: '라디오 버튼', part: 'Radio button', en: 'Radio Button',
        aka: ['라디오', '단일 선택', '옵션 버튼'],
        find: '동그라미 선택 하나만 고르기 원 안에 점 보기 중 하나' },
      { id: 'choice-cards', ko: '선택 카드', part: 'Radio card', en: 'Choice cards',
        aka: ['카드형 라디오', '옵션 카드', '선택 타일', 'Selectable Cards', 'Option Cards'],
        find: '카드 눌러서 하나 고르기 요금제 선택 상자 테두리 파랗게 큰 선택지 라디오 대신 카드' },
      { id: 'toggle', ko: '토글 스위치', part: 'Toggle switch', en: 'Toggle Switch',
        aka: ['스위치', '토글', 'On/Off 스위치', '토글 버튼'],
        find: '켜고 끄는 스위치 동그라미가 옆으로 이동 알림 켜기 on off' },
    ],
    demo: {
      html: '<div class="scr wide"><div class="gd"><div class="ca"><div class="cb all"><i></i><b>전체 동의</b></div><div class="sep"></div><div class="cb it"><i></i>이용약관 (필수)</div><div class="cb it"><i></i>개인정보 (필수)</div><div class="cb it"><i></i>마케팅 (선택)</div></div>' +
        '<div class="cr"><div class="rd on"><i></i><span class="grow">일반 배송</span></div><div class="rd"><i></i><span class="grow">빠른 배송</span></div><div class="rd"><i></i><span class="grow">새벽 배송</span></div></div></div>' +
        '<div class="sw"><span class="grow">푸시 알림</span><i class="tg on"><b></b></i></div></div>',
      css: '$ .gd{display:flex;gap:12px}$ .ca,$ .cr{flex:1;min-width:0}' +
        '$ .cb{display:flex;align-items:center;gap:7px;padding:5px 0;font-size:11px}$ .cb b{font-size:12.5px}' +
        '$ .cb i{width:17px;height:17px;border-radius:5px;box-shadow:inset 0 0 0 1.8px #c4cad1;display:grid;place-items:center;transition:all .15s;flex:none}' +
        '$ .cb.on i{background:var(--b);box-shadow:none}$ .cb.on i::after{content:"";width:9px;height:5px;border-left:2px solid #fff;border-bottom:2px solid #fff;transform:translateY(-1px) rotate(-45deg)}' +
        '$ .cb.mid i{background:var(--b);box-shadow:none}$ .cb.mid i::after{content:"";width:8px;height:2px;background:#fff;border-radius:1px}' +
        '$ .sep{height:1px;background:var(--ln);margin:4px 0}' +
        '$ .rd{display:flex;align-items:center;gap:7px;padding:6px 8px;border-radius:9px;box-shadow:inset 0 0 0 1px var(--ln);font-size:11px;transition:box-shadow .2s,background .2s}$ .rd+.rd{margin-top:5px}' +
        '$ .rd i{width:16px;height:16px;border-radius:50%;box-shadow:inset 0 0 0 1.8px #c4cad1;transition:box-shadow .2s;flex:none}' +
        '$ .rd.on{box-shadow:inset 0 0 0 1.5px var(--b);background:#f5f9ff}$ .rd.on i{box-shadow:inset 0 0 0 5px var(--b)}' +
        '$ .sw{display:flex;align-items:center;margin-top:10px;padding-top:9px;border-top:1px solid var(--ln);font-weight:600;font-size:12px}' +
        '$ .tg{width:38px;height:22px;border-radius:11px;background:#d1d6db;position:relative;transition:background .25s;flex:none}' +
        '$ .tg b{position:absolute;left:2px;top:2px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.2);transition:transform .25s cubic-bezier(.3,.8,.3,1.2)}' +
        '$ .tg.on{background:var(--b)}$ .tg.on b{transform:translateX(16px)}',
      init: S => {
        S.sync = () => {
          const its = S.qa('.it'), n = its.filter(e => e.classList.contains('on')).length;
          S.off('.all'); S.off('.all', 'mid');
          if (n === its.length) S.on('.all'); else if (n) S.on('.all', 'mid');
        };
      },
      play: async S => {
        const its = S.qa('.it');
        for (const e of its.slice(0, 2)) { await S.tap(e.querySelector('i')); e.classList.add('on'); S.sync(); await S.w(300); }
        await S.w(300);
        await S.tap(its[2].querySelector('i')); its[2].classList.add('on'); S.sync();
        await S.w(500);
        for (const n of [2, 3]) { await S.tap('.rd:nth-child(' + n + ') i'); S.off('.rd'); S.on('.rd:nth-child(' + n + ')'); await S.w(450); }
        await S.tap('.sw .tg', { nopress: true }); S.tg('.sw .tg'); await S.w(600);
        await S.tap('.sw .tg', { nopress: true }); S.tg('.sw .tg'); await S.w(300);
        await S.tap('.rd:nth-child(1) i'); S.off('.rd'); S.on('.rd:nth-child(1)'); await S.w(300);
        await S.tap('.all i'); its.forEach(e => e.classList.remove('on')); S.sync();
        await S.w(500); S.hide();
      },
      live: S => {
        const its = S.qa('.it');
        S.onTap('.it', e => { e.classList.toggle('on'); S.sync(); });
        S.onTap('.all', () => { const all = its.every(e => e.classList.contains('on')); its.forEach(e => e.classList.toggle('on', !all)); S.sync(); });
        S.onTap('.rd', r => { S.off('.rd'); r.classList.add('on'); });
        const r = S.q('.sw'), tg = r.querySelector('.tg');
        r.setAttribute('role', 'switch'); r.tabIndex = 0;
        const sync = () => r.setAttribute('aria-checked', String(tg.classList.contains('on')));
        sync(); r.style.cursor = 'pointer';
        r.addEventListener('click', () => { tg.classList.toggle('on'); sync(); });
        r.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); r.click(); } });
      },
    },
  });

  T(N, {
    id: 'slider', ko: '슬라이더', en: 'Slider',
    ai: 'Slider',
    desc: '손잡이를 끌어 범위 안의 값을 고르는 막대',
    aka: ['레인지 슬라이더', '조절 바', '볼륨 바', '스크러버', 'Range Input'],
    find: '막대 끌어서 조절 볼륨 밝기 조절 동그라미 끌기 값 조절',
    more: '막대 위의 동그란 손잡이(thumb)를 끌어 값을 바꿔요. 대략적인 조절에 좋아요. 손잡이가 두 개면 range slider예요. range slider는 최솟값과 최댓값을 함께 골라요. 두 손잡이 사이만 강조색으로 칠해요. 가격과 기간 필터에 써요. 영상 재생 위치를 옮기는 막대는 scrubber라고 해요.',
    ask: '밝기 설정에 0~100 slider를 넣어 줘. 손잡이를 끄는 동안 현재 값을 손잡이 위에 말풍선으로 보여 줘.',
    rel: ['quantity-stepper', 'progress-bar', 'filter-chip'],
    parts: [
      ['.s1 .trk', 'Track', '트랙', 1, .5],
      ['.s1 .fill', 'Filled track', '채워진 부분', .5, 1],
      ['.s1 .k', 'Thumb', '손잡이', .5, 1],
      ['.vv', 'Value label', '값', 1, .5],
      ['.s2 .trk', 'Range slider', '범위 슬라이더', 1, .5],
    ],
    anat: {
      html: '<div class="sp s1"><div class="hd"><span>밝기</span><b class="vv">30</b></div><div class="trk"><i class="fill" style="left:0;width:30%"></i><i class="k" style="left:30%"></i></div></div>' +
        '<div class="sp s2"><div class="hd"><span>가격</span><b>2만 원 ~ 14만 원</b></div><div class="trk"><i class="fill" style="left:10%;width:60%"></i><i class="k" style="left:10%"></i><i class="k" style="left:70%"></i></div></div>',
      css: '$ .sp{width:220px;padding-bottom:10px}$ .hd{display:flex;justify-content:space-between;font-weight:600;margin-bottom:14px}' +
        '$ .trk{position:relative;height:6px;border-radius:3px;background:#dfe3e8}$ .fill{position:absolute;top:0;bottom:0;border-radius:3px;background:var(--b)}' +
        '$ .k{position:absolute;top:50%;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;background:#fff;border:1.5px solid var(--b)}',
    },
    merged: [
      { id: 'range-slider', ko: '범위 슬라이더', part: 'Range slider',
        aka: ['듀얼 슬라이더', '양방향 슬라이더', '가격 범위 슬라이더', '투 썸 슬라이더'],
        find: '손잡이 두개 가격 범위 최소 최대 필터 금액 범위' },
    ],
    demo: {
      html: '<div class="scr"><div class="between"><span class="t3">밝기</span><b class="vv">30</b></div><div class="trk tk1"><i class="fill fl1"></i><i class="th2 k"><em class="tip">30</em></i></div>' +
        '<div class="between mt8"><span class="t3">가격</span><b class="vv2">2만 원 ~ 14만 원</b></div><div class="trk tk2"><i class="fill fl2"></i><i class="th2 a"></i><i class="th2 b"></i></div></div>',
      css: '$ .trk{position:relative;height:6px;border-radius:3px;background:var(--ln);margin:18px 9px 14px}' +
        '$ .fill{position:absolute;left:0;top:0;bottom:0;border-radius:3px;background:var(--b)}$ .fl2{border-radius:0}' +
        '$ .th2{position:absolute;top:50%;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.25),0 0 0 1px rgba(0,0,0,.05)}' +
        '$ .tip{position:absolute;bottom:26px;left:50%;transform:translateX(-50%) scale(.6);opacity:0;background:var(--ink);color:#fff;font-style:normal;font-weight:700;font-size:10px;padding:2px 6px;border-radius:6px;transition:all .15s}$ .th2.on .tip{opacity:1;transform:translateX(-50%)}' +
        '$ .vv{font-size:15px}$ .vv2{color:var(--b);font-size:12px}',
      init: S => {
        S.set = v => { S.css('.fl1', { width: v + '%' }); S.css('.k', { left: v + '%' }); const r = Math.round(v); S.txt('.vv', r); S.txt('.tip', r); };
        S.r = [10, 70];
        S.setR = () => { const [a, b] = S.r; S.css('.a', { left: a + '%' }); S.css('.b', { left: b + '%' }); S.css('.fl2', { left: a + '%', width: (b - a) + '%' }); S.txt('.vv2', Math.round(a / 5) + '만 원 ~ ' + Math.round(b / 5) + '만 원'); };
        S.set(30); S.setR();
      },
      play: async S => {
        S.set(30);
        await S.to('.k');
        S.on('.k');
        const W = S.q('.tk1').offsetWidth;
        let v = 30;
        const mv = async (to, d) => { const v0 = v; await S.drag((to - v0) / 100 * W, 0, d, t => { v = v0 + (to - v0) * t; S.set(v); }); S.down(); };
        S.down();
        await mv(85, 900); await S.w(300);
        await mv(55, 700);
        S.down(false); S.off('.k');
        await S.w(400);
        const mr = async (i, to, d) => { const v0 = S.r[i]; await S.drag((to - v0) / 100 * W, 0, d, t => { S.r[i] = v0 + (to - v0) * t; S.setR(); }); };
        await S.to('.a'); await mr(0, 35, 800); await S.w(200);
        await S.to('.b'); await mr(1, 55, 800); await S.w(500);
        S.hide();
      },
      live: S => {
        S.q('.scr').style.touchAction = 'none';
        const R = () => S.root.getBoundingClientRect();
        const at = (trk, x) => { const r = trk.getBoundingClientRect(); return Math.max(0, Math.min(100, (x - (r.left - R().left)) / r.width * 100)); };
        let mode = null, k = 0;
        S.grab('.scr', (x, y, ph) => {
          if (ph === 'down') {
            const t1 = S.q('.tk1').getBoundingClientRect(), t2 = S.q('.tk2').getBoundingClientRect(), yy = y + R().top;
            mode = Math.abs(yy - (t1.top + 3)) < Math.abs(yy - (t2.top + 3)) ? 1 : 2;
          }
          if (mode === 1) {
            S.set(at(S.q('.tk1'), x));
            S.q('.k').classList.toggle('on', ph !== 'up');
          } else {
            const v = at(S.q('.tk2'), x);
            if (ph === 'down') k = Math.abs(v - S.r[0]) <= Math.abs(v - S.r[1]) ? 0 : 1;
            S.r[k] = k === 0 ? Math.min(v, S.r[1] - 5) : Math.max(v, S.r[0] + 5);
            S.setR();
          }
        });
      },
    },
  });

  T(N, {
    id: 'quantity-stepper', ko: '수량 스테퍼', en: 'Stepper (Quantity)',
    ai: 'Quantity stepper',
    desc: '− 와 + 버튼으로 숫자를 하나씩 올리고 내리는 입력',
    aka: ['수량 선택', '카운터', '플러스 마이너스 버튼', '숫자 스테퍼', 'Number Input'],
    find: '마이너스 플러스 수량 조절 개수 숫자 올리기 내리기 장바구니 수량',
    more: '− 버튼과 + 버튼으로 숫자를 하나씩 바꿔요. 장바구니 수량, 인원 수에 써요. 최솟값이면 − 버튼을 비활성으로 만들어요.',
    ask: '장바구니 상품마다 quantity stepper(− 숫자 +)를 넣어 줘. 수량이 1이면 − 버튼을 비활성으로 해 줘.',
    rel: ['slider', 'step-indicator', 'press-state'],
    parts: [
      ['.mi', 'Decrement button', '빼기 버튼', 0, .5],
      ['.n', 'Value', '수량', .5, 0],
      ['.pl', 'Increment button', '더하기 버튼', 1, .5],
    ],
    anat: {
      html: '<div class="sp"><div class="qs"><span class="mi">' + I.minus + '</span><b class="n">2</b><span class="pl">' + I.plus + '</span></div></div>',
      css: '$ .qs{display:flex;align-items:center;border:1px solid #d1d6db;border-radius:8px;background:#fff}$ .qs span{width:38px;height:38px;display:grid;place-items:center}' +
        '$ .n{width:44px;text-align:center;font-size:15px;line-height:38px;border-left:1px solid var(--ln);border-right:1px solid var(--ln)}',
    },
    demo: {
      html: '<div class="scr"><div class="hstack"><div class="th c4" style="width:40px;height:40px"></div><div class="grow"><div class="t3">유기농 귤 3kg</div><div class="t2 pr">15,900원</div></div></div><div class="between mt12"><span class="t2">수량</span><div class="qs"><span class="mi off">' + I.minus + '</span><b class="n">1</b><span class="pl">' + I.plus + '</span></div></div></div>',
      css: '$ .qs{display:flex;align-items:center;border-radius:10px;box-shadow:inset 0 0 0 1.5px var(--ln)}$ .qs span{width:30px;height:30px;display:grid;place-items:center;transition:opacity .2s,transform .12s}$ .qs .ic{width:14px;height:14px}' +
        '$ .qs .off{opacity:.3}$ .n{width:26px;text-align:center;font-size:13px}$ .n.bump{animation:qb .25s}@keyframes qb{50%{transform:translateY(-3px)}}$ .pr{font-weight:700;color:var(--ink)}',
      play: async S => {
        let n = 1;
        const upd = () => { S.txt('.n', n); S.txt('.pr', (15900 * n).toLocaleString() + '원'); S.q('.mi').classList.toggle('off', n === 1); S.off('.n', 'bump'); void S.q('.n').offsetWidth; S.on('.n', 'bump'); };
        for (let i = 0; i < 3; i++) { await S.tap('.pl'); n++; upd(); await S.w(150); }
        await S.w(500);
        for (let i = 0; i < 2; i++) { await S.tap('.mi'); n--; upd(); await S.w(200); }
        await S.w(500); S.hide();
      },
      live: S => {
        let n = 1;
        const upd = () => { S.txt('.n', n); S.txt('.pr', (15900 * n).toLocaleString() + '원'); S.q('.mi').classList.toggle('off', n === 1); S.off('.n', 'bump'); void S.q('.n').offsetWidth; S.on('.n', 'bump'); };
        S.pressable('.pl, .mi');
        S.onTap('.pl', () => { if (n < 9) { n++; upd(); } });
        S.onTap('.mi', () => { if (n > 1) { n--; upd(); } });
      },
    },
  });

  T(N, {
    id: 'date-picker', ko: '날짜·시간 선택', en: 'Date Picker / Time Picker',
    ai: 'Date and time picker',
    desc: '달력이나 시간 칸, 휠, 시계 다이얼로 날짜와 시간을 고르는 입력',
    aka: ['데이트 피커', '타임 피커', '날짜 선택기', '시간 선택기', '캘린더 피커', '달력 선택', 'Date Picker', 'Time Picker'],
    find: '달력 날짜 고르기 캘린더 팝업 예약 날짜 선택 시간 고르기',
    more: '날짜 칸을 누르면 달력이 열려요. 날짜를 누르면 칸에 들어가요. 시작일과 종료일을 함께 고르면 date range picker라고 해요.\n\n시간 칸은 시, 분, 오전/오후 칸으로 나뉘어 있어요(segmented time input). 칸을 누르고 숫자를 치거나 위·아래 화살표 키로 바꿔요. 키보드 입력이 빠른 데스크톱에 맞아요.\n\n모바일에서는 시계 아이콘을 누르면 시간 선택기가 열려요. 여러 열을 위아래로 굴려 가운데 줄의 값을 고르는 것은 wheel picker예요. iOS 알람 시간 설정이 대표적이에요. 원판 둘레의 숫자를 누르거나 바늘을 끌어 고르는 것은 clock dial이에요. Android의 Material 시간 선택기가 대표적이에요. 시를 고르면 분 고르기로 넘어가요.',
    ask: '예약 날짜 칸을 누르면 date picker를 열어 줘. 오늘 이전 날짜는 흐리게 하고 고를 수 없게 해 줘. 시간은 segmented time input으로 만들고 분은 5분 단위로 해 줘. 모바일에서는 iOS 스타일 wheel picker로 시간을 고르게 해 줘.',
    rel: ['select', 'popover', 'bottom-sheet', 'text-field'],
    parts: [
      ['.dp', 'Date input', '날짜 입력칸', 0, .5],
      ['.cal .mh', 'Month navigation', '월 이동', 0, .5],
      ['.cal', 'Calendar', '달력', 0, .75],
      ['.td', 'Today', '오늘', 1, .5],
      ['.tf', 'Segmented time input', '시간 입력 필드', 1, .5],
      ['.tf .hh', 'Hour segment', '시 칸', .5, 0],
      ['.wp', 'Wheel picker', '휠 피커', 1, .5],
      ['.dial', 'Clock dial', '시계 다이얼', 0, .5],
      ['.hand', 'Clock hand', '바늘', .7, .5],
    ],
    anat: {
      side: { 8: 'b' },
      html: '<div class="sp"><div class="fl dp on">' + I.cal + '<span>2026. 12. 24</span></div>' +
        '<div class="cal sf"><div class="mh">' + I.chevL + '<b>2026년 12월</b>' + I.chevR + '</div><div class="g">' +
        ['일', '월', '화', '수', '목', '금', '토'].map(d => '<i class="wd">' + d + '</i>').join('') + '<i></i><i></i>' +
        Array.from({ length: 31 }, (_, k) => '<i' + (k === 4 ? ' class="td"' : k === 23 ? ' class="sel"' : '') + '>' + (k + 1) + '</i>').join('') + '</div></div></div>' +
        '<div class="sp"><div class="tf"><span>오후</span><span class="hh">03</span><em>:</em><span>30</span></div></div>' +
        '<div class="sp wp"><i class="band"></i>' + [['오전', '오후', '&nbsp;'], ['02', '03', '04'], ['25', '30', '35']].map(c => '<div>' + c.map(v => '<span>' + v + '</span>').join('') + '</div>').join('') + '</div>' +
        '<div class="sp dial">' + ['12', '3', '6', '9'].map((n, k) => '<span class="n' + k + '">' + n + '</span>').join('') + '<i class="hand"></i><i class="ctr"></i></div>',
      css: '$ .dp .ic{margin:0;color:var(--b)}$ .cal{margin-top:4px;width:224px;padding:8px}$ .mh{display:flex;align-items:center;justify-content:space-between;padding:2px 4px 6px}$ .mh .ic{width:15px;height:15px;color:var(--mut)}' +
        '$ .g{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:11.5px}$ .g i{font-style:normal;line-height:26px;border-radius:50%}$ .g .wd{color:var(--mut);font-size:10.5px}$ .g .td{box-shadow:inset 0 0 0 1px var(--ink);font-weight:700}$ .g .sel{background:var(--b);color:#fff;font-weight:700}' +
        '$ .tf{display:flex;align-items:center;gap:2px;height:38px;padding:0 8px;border:1.5px solid var(--b);border-radius:8px;background:#fff;font-size:14px}$ .tf span{padding:2px 4px;border-radius:4px}$ .tf .hh{background:var(--b2);color:var(--b);font-weight:700}$ .tf em{font-style:normal}' +
        '$ .wp{display:flex;width:170px;height:114px;padding:0 6px;border:1px solid #d1d6db;border-radius:10px;background:#fff;overflow:hidden}$ .wp div{flex:1;display:flex;flex-direction:column;justify-content:center;text-align:center}$ .wp span{line-height:34px;color:#b0b8c1}$ .wp span:nth-child(2){color:var(--ink);font-weight:700}' +
        '$ .band{position:absolute;left:6px;right:6px;top:40px;height:34px;border-radius:7px;background:var(--bg2)}$ .wp div{position:relative}' +
        '$ .dial{width:124px;height:124px;border-radius:50%;background:#fff;border:1px solid #d1d6db}$ .dial span{position:absolute;font-weight:600;font-size:12px;transform:translate(-50%,-50%)}' +
        '$ .n0{left:50%;top:14px}$ .n1{left:calc(100% - 14px);top:50%}$ .n2{left:50%;top:calc(100% - 14px)}$ .n3{left:14px;top:50%}' +
        '$ .hand{position:absolute;left:50%;top:calc(50% - 1px);width:40px;height:2px;background:var(--b)}$ .ctr{position:absolute;left:calc(50% - 4px);top:calc(50% - 4px);width:8px;height:8px;border-radius:50%;background:var(--b)}',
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
      css: BASE + '$ .fr2{display:flex;gap:10px}$ .c-d{flex:1;min-width:0}$ .c-t{flex:1.15;min-width:0}$ .dp .ic{width:14px;height:14px;color:var(--mut)}$ .vl{white-space:nowrap;overflow:hidden}$ .vl.v{color:var(--ink);font-weight:600}' +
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
        await S.w(400);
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
      live: S => {
        const W = ['일', '월', '화', '수', '목', '금', '토'];
        const close = () => { S.off('.pop'); S.off('.dp'); S.off('.tf'); S.off('.sg'); };
        S.qa('.pop').forEach(p => p.addEventListener('click', e => e.stopPropagation()));
        S.onTap('.dp', () => { const on = !S.q('.cal').classList.contains('on'); close(); if (on) { S.on('.dp'); S.on('.cal'); } });
        S.onTap('.g [data-d]', d => {
          if (d.classList.contains('ps')) return;
          S.off('.g span', 'sel'); d.classList.add('sel');
          const n = +d.dataset.d;
          S.txt('.vl', '12. ' + String(n).padStart(2, '0') + ' (' + W[(n + 1) % 7] + ')'); S.off('.vl', 'ph'); S.on('.vl', 'v');
          setTimeout(close, 200);
        });
        S.onTap('.tf .ck', () => { const on = !S.q('.tp').classList.contains('on'); close(); if (on) { S.dm = 'h'; S.draw(); S.on('.tp'); } });
        /* 시간 칸: 누르고 화살표 키나 숫자로 바꾸기 */
        const segs = S.qa('.sg'), tf = S.q('.tf');
        let cur = -1, typed = '';
        const pick = i => { cur = i; typed = ''; segs.forEach((s, j) => s.classList.toggle('on', j === i)); tf.classList.toggle('on', i >= 0); if (i >= 0) segs[i].focus(); };
        const step = d => {
          const t = S.t;
          if (cur === 2) t.ap = 1 - t.ap; else if (cur === 0) t.h = (t.h + d + 11) % 12 + 1; else t.m = (t.m + d + 12) % 12;
          S.draw();
        };
        segs.forEach((s, i) => {
          s.tabIndex = 0; s.style.cursor = 'pointer'; s.style.outline = 'none';
          s.addEventListener('click', e => { e.stopPropagation(); S.off('.pop'); S.off('.dp'); pick(i); });
          s.addEventListener('keydown', e => {
            if (e.key === 'ArrowUp') { step(1); e.preventDefault(); }
            else if (e.key === 'ArrowDown') { step(-1); e.preventDefault(); }
            else if (e.key === 'ArrowRight' || e.key === 'Tab') { if (i < 2) { pick(i + 1); e.preventDefault(); } }
            else if (e.key === 'ArrowLeft') { if (i > 0) pick(i - 1); e.preventDefault(); }
            else if (/^\d$/.test(e.key) && i < 2) {
              typed = (typed + e.key).slice(-2); const v = +typed;
              if (i === 0 && v >= 1 && v <= 12) S.t.h = v; if (i === 1 && v <= 55) S.t.m = Math.round(v / 5);
              S.draw();
            }
          });
        });
        /* 휠: 열마다 끌거나 휠로 굴리기 */
        const max = [1, 11, 11];
        S.qa('.wc').forEach((cl, i) => {
          let p0 = 0, y0 = 0;
          const pos = () => [S.t.ap, S.t.h - 1, S.t.m][i];
          const set = p => { if (i === 0) S.t.ap = p; else if (i === 1) S.t.h = p + 1; else S.t.m = p; S.draw(); };
          S.grab(cl, (x, y, ph) => {
            if (ph === 'down') { p0 = pos(); y0 = y; return; }
            const p = Math.max(0, Math.min(max[i], p0 - (y - y0) / 22));
            S.wheelAt(i, p);
            if (ph === 'up') set(Math.round(p));
          });
          S.wheel(cl, e => set(Math.max(0, Math.min(max[i], pos() + Math.sign(e.deltaY)))));
        });
        /* 시계 다이얼: 시를 고르면 분으로 넘어감 */
        const d = S.q('.dial');
        const at = (x, y) => {
          const R = d.getBoundingClientRect(), RR = S.root.getBoundingClientRect();
          const cx = R.left - RR.left + R.width / 2, cy = R.top - RR.top + R.height / 2;
          let v = Math.round(Math.atan2(x - cx, cy - y) / (Math.PI * 2) * 12); if (v <= 0) v += 12;
          return v;
        };
        S.grab(d, (x, y, ph) => {
          const v = at(x, y);
          if (S.dm === 'h') S.t.h = v; else S.t.m = v % 12;
          if (ph === 'up') S.dm = S.dm === 'h' ? 'm' : 'h';
          S.draw();
        });
        S.root.addEventListener('click', () => { close(); pick(-1); });
      },
    },
  });

  T(N, {
    id: 'color-picker', ko: '컬러 피커', en: 'Color Picker / Swatch',
    ai: 'Color swatch picker',
    desc: '색상 견본을 눌러 색을 고르는 입력',
    aka: ['색상 선택기', '스와치', '색상 칩', '컬러 칩'],
    find: '색 고르기 동그라미 색깔 선택 상품 색상 옵션',
    more: '정해 둔 색 견본(swatch) 중 하나를 골라요. 고른 색은 바깥 링으로 표시해요. 색을 자유롭게 고르는 판도 color picker라고 해요.',
    ask: '상품 색상 선택을 동그란 color swatch picker로 바꿔 줘. 선택된 색은 바깥 링으로 표시해 줘.',
    rel: ['checkbox', 'chip'],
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
        '$ .sw2{display:flex;gap:10px}$ .sw2 i{width:26px;height:26px;border-radius:50%;background:var(--c);box-shadow:inset 0 0 0 1px rgba(0,0,0,.1)}$ .sw2 i.on{box-shadow:0 0 0 2px #fff,0 0 0 3.5px var(--ink)}',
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
      live: S => {
        S.onTap('.sw2 i', s => {
          S.off('.sw2 i'); s.classList.add('on');
          S.q('.cup').style.setProperty('--c', s.style.getPropertyValue('--c'));
          S.txt('.nm2', s.dataset.n);
        });
      },
    },
  });

  T(N, {
    id: 'rating', ko: '별점', en: 'Rating / Star Rating',
    ai: 'Star rating',
    desc: '별 개수로 점수를 매기는 입력',
    aka: ['별점 입력', '스타 레이팅', '평점'],
    find: '별 다섯개 점수 매기기 리뷰 별 평가',
    more: '보통 별 5개로 점수를 매겨요. 마우스를 올리면 그 위치까지 별이 미리 채워져요. 누르면 점수가 정해져요.',
    ask: '리뷰 작성에 star rating 입력을 넣어 줘. 마우스를 올린 위치까지 별을 미리 채워 줘. 점수에 맞는 문구(‘별로예요’~‘최고예요’)도 보여 줘.',
    rel: ['slider', 'toggle-button'],
    parts: [
      ['.st .ic:nth-child(1)', 'Star', '별', 0, .5],
      ['.st', 'Rating control', '별점 막대', 1, .5],
      ['.lb2', 'Rating label', '점수 설명', .5, 1],
    ],
    anat: {
      html: '<div class="sp"><div class="st">' + I.star.repeat(5) + '</div><div class="lb2">좋아요</div></div>',
      css: '$ .st{display:flex;gap:4px}$ .st .ic{width:30px;height:30px;color:#d1d6db}$ .st .ic:nth-child(-n+4){color:#ffc61a;fill:#ffc61a}$ .lb2{text-align:center;margin-top:6px;font-weight:600}',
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
      live: S => {
        const stars = S.qa('.st .ic');
        const words = ['별로예요', '그저 그래요', '괜찮아요', '좋아요', '최고예요'];
        let val = 0;
        const fill = n => { stars.forEach((s, i) => s.classList.toggle('on', i < n)); S.txt('.lb2', n ? words[n - 1] : '별점을 선택해 주세요'); };
        stars.forEach((s, i) => {
          s.style.cursor = 'pointer';
          s.addEventListener('pointerenter', () => fill(i + 1));
          s.addEventListener('click', () => { val = i + 1; fill(val); stars.slice(0, val).forEach(x => x.classList.add('pop')); setTimeout(() => stars.forEach(x => x.classList.remove('pop')), 180); });
        });
        S.q('.st').addEventListener('pointerleave', () => fill(val));
      },
    },
  });

  T(N, {
    id: 'filter-chip', ko: '필터 칩', en: 'Filter Chips',
    ai: 'Filter chips',
    desc: '알약 모양 버튼을 켜고 꺼서 목록을 걸러내는 UI',
    aka: ['필터 버튼', '퀵 필터', '태그 필터', '칩 필터'],
    find: '알약 버튼 여러개 눌러서 필터 무료배송 할인 조건 버튼 거르기',
    more: '목록 위에 가로로 놓인 칩이에요. 칩을 눌러 조건을 켜고 꺼요. 여러 개를 동시에 켤 수 있어요. 켜진 칩은 색이 채워져요.',
    ask: '상품 목록 위에 filter chips를 가로 스크롤로 넣어 줘. 칩은 ‘무료배송’, ‘할인 중’, ‘오늘 출발’이야. 켜진 칩은 검은 배경으로 해 줘.',
    rel: ['chip', 'segmented', 'slider', 'checkbox'],
    parts: [
      ['.chip[data-f=a]', 'Filter chip', '필터 칩', .5, 0],
      ['.chip[data-f=f]', 'Filter settings', '필터 설정', 0, .5],
      ['.cn', 'Result count', '결과 수', 0, .5],
    ],
    anat: {
      html: '<div class="sp"><div class="hstack"><span class="chip" data-f="f">' + I.sliders + '</span><span class="chip on" data-f="a">' + I.check + '무료배송</span><span class="chip">할인 중</span><span class="chip">오늘 출발</span></div><div class="cap cn mt8">상품 128개</div></div>',
      css: '$ .chip .ic{width:13px;height:13px}$ .chip{height:30px;padding:0 12px;font-size:12px}',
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
      live: S => {
        const N = { a: 40, b: 25, c: 30 };
        S.onTap('.chip', c => {
          c.classList.toggle('on');
          const on = S.qa('.chip.on').map(x => x.dataset.f).filter(f => N[f]);
          S.txt('.cn', '상품 ' + on.reduce((n, f) => Math.round(n * N[f] / 100), 128) + '개');
        });
      },
    },
  });

  T(N, {
    id: 'file-upload', ko: '파일 업로드 영역', en: 'File Upload / Dropzone',
    ai: 'File dropzone',
    desc: '파일을 끌어다 놓거나 눌러서 올리는 점선 영역',
    aka: ['드롭존', '드래그 앤 드롭 업로드', '첨부 영역', '업로더'],
    find: '파일 끌어다 놓기 점선 박스 첨부 파일 올리기 사진 업로드',
    more: '점선 상자에 파일을 끌어다 놓아 올려요. 파일을 끌어오면 상자가 강조돼요. 상자를 누르면 파일 선택 창도 열려요.',
    ask: '첨부 파일 영역을 file dropzone으로 만들어 줘. 파일을 끌어오면 테두리를 파란색으로 바꿔 줘. 파일을 놓으면 progress bar와 함께 업로드해 줘.',
    rel: ['drag-drop', 'progress-bar'],
    parts: [
      ['.dz', 'Dropzone', '파일 놓는 영역', 1, .5],
      ['.fi', 'File item', '올린 파일', 0, .5],
      ['.pb', 'Progress bar', '진행 막대', .5, 1],
    ],
    anat: {
      html: '<div class="sp dz">' + I.upload + '<span>파일을 끌어다 놓으세요</span><span class="cap">또는 눌러서 고르기</span></div>' +
        '<div class="sp fi sf"><span class="fic">' + I.file + '</span><div class="grow"><div class="between"><b>기획안.pdf</b><span class="cap">60%</span></div><div class="pb"><i></i></div></div></div>',
      css: '$ .dz{width:210px;height:110px;border:1.5px dashed #b0b8c1;border-radius:10px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}$ .dz .ic{width:22px;height:22px;color:var(--mut)}' +
        '$ .fi{width:210px;display:flex;gap:10px;align-items:center;padding:10px 12px}$ .fic{width:32px;height:32px;border-radius:8px;background:var(--bg2);display:grid;place-items:center}$ .fic .ic{color:var(--mut)}' +
        '$ .pb{height:5px;border-radius:3px;background:var(--ln);margin-top:6px;overflow:hidden}$ .pb i{display:block;width:60%;height:100%;background:var(--b)}',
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
      live: S => {
        const dz = S.q('.dz');
        const up = () => {
          S.on('.fi'); S.css('.pb i', { width: '0%', transition: 'none' });
          S.q('.fic').innerHTML = I.file; S.css('.fic', { color: '' });
          requestAnimationFrame(() => { S.css('.pb i', { transition: 'width 1.1s linear', width: '100%' }); });
          setTimeout(() => { S.q('.fic').innerHTML = I.check; S.css('.fic', { color: 'var(--grn)' }); }, 1150);
        };
        dz.style.cursor = 'pointer';
        dz.addEventListener('click', up);
        dz.addEventListener('dragover', e => { e.preventDefault(); dz.classList.add('on'); });
        dz.addEventListener('dragleave', () => dz.classList.remove('on'));
        dz.addEventListener('drop', e => { e.preventDefault(); dz.classList.remove('on'); const f = e.dataTransfer.files[0]; if (f) S.q('.fi .t3').textContent = f.name; up(); });
      },
    },
  });
})();
