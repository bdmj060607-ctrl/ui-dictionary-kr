/* 폼 */
(function () {
  const N = 'form';
  const lab = t => '<div class="lb">' + t + '</div>';
  const BASE = '$ .lb{font-size:11px;font-weight:700;color:#4e5968;margin-bottom:5px}$ .msg{font-size:10px;margin-top:5px;min-height:13px;transition:color .2s}';

  T(N, {
    id: 'select', ko: '드롭다운과 피커', en: 'Dropdown / Picker',
    ai: 'Dropdown and picker',
    desc: '펼친 목록이나 돌아가는 휠에서 값을 고르는 입력',
    aka: ['셀렉트 박스', '드롭다운', '셀렉트', '선택 상자', '콤보 박스', '피커', '휠 피커', 'Select dropdown', 'Picker', 'Wheel picker'],
    find: '목록에서 하나 고르기 화살표 칸 펼쳐서 선택 옵션 선택 돌려서 고르기 휠 아이폰 선택 바퀴',
    more: '정해진 목록에서 값을 골라 넣는 입력\n## 사용\n- dropdown: 웹. 칸을 누르면 목록이 펼쳐짐. 오른쪽 ▾\n- multi-select dropdown: 여러 개를 고를 때. 항목마다 [[checkbox|체크박스]]\n- picker(wheel picker): 휴대폰. 위아래로 돌리는 휠. iOS에서 select를 누르면 화면 아래에 나옴\n## 효과\n- 입력 오류 방지: 정해진 값만 골라 오타가 없음\n- 공간 절약: 보기가 많아도 닫혀 있으면 한 줄\n## 구현\n- 고른 값은 칸에 chip으로 쌓이거나 ‘2개 선택됨’으로 표시\n- 보기가 5개 이하면 펼쳐 두는 [[checkbox|라디오]]가 더 빠름\n## 대안\n- [[dropdown-menu|드롭다운 메뉴]]: 값을 고르지 않고 명령을 실행할 때\n- [[tag-input|태그 입력]]: 목록에 없는 새 값을 입력할 때',
    ask: '배송 메모 입력을 select dropdown으로 바꿔 줘. 보기는 ‘문 앞에 놓아 주세요’, ‘경비실에 맡겨 주세요’, ‘직접 입력’이야.',
    rel: ['dropdown-menu', 'checkbox', 'tag-input', 'date-picker'],
    parts: [
      ['.s1 .fl', 'Select trigger', '여는 칸', 1, .5],
      ['.s1 .fl .ic', 'Chevron', '펼침 화살표', .5, 0],
      ['.s1 .mn', 'Option list', '선택 목록', 1, .5],
      ['.s1 .mn span:nth-child(1)', 'Option', '선택지', 0, .5],
      ['.s2 .fl', 'Multi-select dropdown', '다중 선택 드롭다운', 1, .5],
      ['.s2 .fl .chip:nth-child(2)', 'Selected chip', '고른 값', .5, 0],
      ['.s3 .wh', 'Wheel picker', '휠 피커', 1, .3],
      ['.s3 .bdx', 'Selection indicator', '선택 줄', 0, .5],
    ],
    anat: {
      side: { 1: 't', 5: 't', 7: 'l' },
      cols: [['드롭다운', 'Dropdown', ['.s1', '.s2']], ['피커', 'Picker', ['.s3']]],
      html: '<div class="sp s1"><span class="lb">배송 메모</span><div class="fl on"><span class="ph">선택해 주세요</span>' + I.chevD + '</div>' +
        '<div class="mn sf"><span class="hv">문 앞에 놓아 주세요</span><span>경비실에 맡겨 주세요</span><span>배송 전 연락 주세요</span></div></div>' +
        '<div class="sp s2"><span class="lb">관심 분야</span><div class="fl on"><span class="chip">디자인<i>×</i></span><span class="chip">개발<i>×</i></span>' + I.chevD + '</div>' +
        '<div class="mn sf"><span><i class="ck on">' + I.check + '</i>디자인</span><span><i class="ck on">' + I.check + '</i>개발</span><span><i class="ck"></i>마케팅</span></div></div>' +
        '<div class="sp s3"><span class="lb">지역</span><div class="wh sf"><i class="bdx"></i><div class="rl">' + ['인천', '서울', '부산', '제주', '대구'].map((v, i) => '<span' + (i === 2 ? ' class="on"' : '') + '>' + v + '</span>').join('') + '</div></div></div>',
      css: '$ .s1,$ .s2{width:210px}$ .s3{width:150px}$ .wh{position:relative;height:150px;overflow:hidden;cursor:pointer}$ .bdx{position:absolute;left:8px;right:8px;top:60px;height:30px;border-radius:6px;background:var(--bg2)}$ .rl{position:relative;padding-top:60px;transition:transform .3s}$ .rl span{display:block;height:30px;line-height:30px;text-align:center;font-size:13px;color:#b0b8c1}$ .rl span.on{color:var(--ink);font-weight:700}$ .mn{margin-top:4px}$ .s2 .fl{padding-left:6px;gap:4px}$ .s2 .chip{height:24px;padding:0 8px}$ .chip i{font-style:normal}' +
        '$ .fl{cursor:pointer}$ .mn span{cursor:pointer}$ .mn span:hover{background:var(--bg2)}$ .hz{visibility:hidden}$ .ck{width:16px;height:16px;border-radius:4px;border:1.5px solid #c4cad1;display:grid;place-items:center}$ .ck.on{background:var(--b);border-color:var(--b)}$ .mn .ck .ic{width:11px;height:11px;color:#fff}',
      // 칸을 누르면 목록이 열리고 닫힌다. 위는 하나를 고르면 닫히고, 아래는 여러 개를 고르면 칩이 늘고 준다
      live: root => {
        const [s1, s2] = root.querySelectorAll('.sp');
        const rl = root.querySelector('.rl'), its = [...rl.children], pick = i => { its.forEach((s, k) => s.classList.toggle('on', k === i)); rl.style.transform = 'translateY(' + (2 - i) * 30 + 'px)'; rl.style.marginTop = '-60px'; };
        rl.style.marginTop = '-60px'; rl.style.transform = 'translateY(0)';
        root.querySelector('.wh').addEventListener('click', e => { const s = e.target.closest('.rl span'); if (s) pick(its.indexOf(s)); });
        const chips = () => {
          const fl = s2.querySelector('.fl');
          fl.querySelectorAll('.chip').forEach(c => c.remove());
          [...s2.querySelectorAll('.mn span')].filter(o => o.querySelector('.ck.on')).forEach(o => {
            const c = document.createElement('span'); c.className = 'chip'; c.innerHTML = o.textContent + '<i>×</i>';
            fl.insertBefore(c, fl.querySelector('.ic'));
          });
        };
        root.addEventListener('click', e => {
          const sp = e.target.closest('.sp'); if (!sp) return;
          const mn = sp.querySelector('.mn'), x = e.target.closest('.chip i'), o = e.target.closest('.mn span');
          if (x) {
            const t = x.parentElement.textContent.slice(0, -1);
            [...s2.querySelectorAll('.mn span')].forEach(s => { if (s.textContent === t) s.querySelector('.ck').classList.remove('on'); });
            chips();
          } else if (o && sp === s1) { s1.querySelector('.fl > span').textContent = o.textContent; s1.querySelector('.fl > span').className = ''; mn.querySelectorAll('span').forEach(s => s.classList.toggle('hv', s === o)); mn.classList.add('hz'); }
          else if (o) { o.querySelector('.ck').classList.toggle('on'); chips(); }
          else if (e.target.closest('.fl')) mn.classList.toggle('hz');
        });
      },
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
    },
  });

  T(N, {
    id: 'text-field', ko: '텍스트 필드', en: 'Text Field / Input / Textarea',
    ai: 'Text field',
    desc: '글자를 입력받는 칸 (한 줄·여러 줄)',
    aka: ['입력창', '인풋', '입력 필드', '텍스트 박스', '텍스트 인풋', '입력칸', '한 줄 입력칸', 'Text input'],
    find: '글자 입력 칸 네모 칸 입력 박스 이름 적는 곳',
    more: '글자를 입력하는 칸\n## 사용\n- text input(한 줄): 이름, 이메일처럼 짧은 값\n- textarea(여러 줄): 리뷰, 문의처럼 긴 글. 내용이 늘면 높이도 커지게(auto-resizing textarea)\n## 효과\n- 자유 입력: 정해진 보기 없이 원하는 값을 넣음\n## 구현\n- 칸을 누르면(focus) 테두리 색이 바뀜\n- placeholder: 입력 전 칸 안의 흐린 예시 문구. 입력하면 사라지므로 꼭 필요한 설명은 [[floating-label|라벨]]이나 helper text에\n- character counter: ‘12/80’. 최대를 넘으면 빨강\n## 대안\n- [[select|드롭다운과 피커]]: 보기가 정해져 있을 때',
    ask: '회원가입 화면의 이름 칸은 text input으로 해 줘. placeholder text는 ‘예: 홍길동’으로 해 줘. 자기소개 칸은 auto-resizing textarea로 하고 오른쪽 아래에 character counter(‘현재/80’)를 넣어 줘.',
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
    },
  });

  T(N, {
    id: 'floating-label', ko: '입력칸 라벨', en: 'Label / Floating Label',
    ai: 'Form label',
    desc: '입력칸의 이름. 칸 위에 두거나, 칸 안에서 위로 떠오름',
    aka: ['라벨·플로팅 라벨', '라벨', '레이블', '입력칸 이름', '필드 이름', '떠오르는 라벨', '움직이는 라벨', '플로팅 플레이스홀더'],
    find: '칸 위 이름 글자 입력하면 글자가 위로 올라감 라벨 위로 이동 작아지는 라벨',
    more: '입력칸의 이름\n## 사용\n- label: 칸 바로 위. 입력 중에도 늘 보임. 대부분의 폼\n- floating label: 처음엔 칸 안에 있다가, focus가 가면 작아지며 칸 위쪽으로 올라감. 세로 공간이 좁을 때\n## 효과\n- 입력 중 확인: 무엇을 넣는 칸인지 계속 앎\n- 접근성: 화면 낭독기가 칸 이름을 읽음\n## 구현\n- 라벨을 누르면 칸으로 focus\n- placeholder만으로 이름을 대신하지 않음. 입력하면 사라짐\n## 대안\n- 없음. 모든 입력칸에 이름이 필요함 → [[text-field|텍스트 필드]]',
    ask: '회원가입 폼의 입력칸마다 위에 label을 둬. 로그인 화면의 입력칸은 floating label 스타일로 바꿔 줘. focus가 가면 라벨이 작아지며 칸 위쪽으로 올라가게 해 줘.',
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
        await S.type('.s1 .fl span', 'hong@mail.com', 70); S.off('.s1 .fl'); await S.w(300);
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
    },
  });

  T(N, {
    id: 'password-toggle', ko: '보기 토글과 지우기 버튼', en: 'Password Visibility Toggle / Clear Button',
    ai: 'Password visibility toggle and clear button',
    desc: '입력칸 오른쪽 끝의 버튼. 눈 아이콘은 비밀번호를 보이게 하고, X는 입력을 모두 지움',
    aka: ['비밀번호 보기 토글', '비밀번호 표시', '눈 아이콘', '마스킹 해제', '지우기 버튼', '클리어 버튼', 'X 버튼', 'Show Password', 'Password visibility toggle', 'Clear button', 'Clear input'],
    find: '눈 모양 아이콘 비밀번호 보이기 점으로 가려진 글자 마스킹 입력칸 오른쪽 X 한 번에 지우기 검색어 지우기',
    more: '입력칸 오른쪽 끝에 붙는 작은 버튼\n## 사용\n- password visibility toggle(눈 아이콘): 비밀번호 칸. 가린 글자를 잠깐 보이게 함. 글자 ‘보기(Show)’로 쓰기도 함\n- clear button(X): 검색창, 이메일 칸. 입력한 글자를 한 번에 지움\n## 효과\n- 오타 확인: 가린 비밀번호를 보고 틀린 글자를 찾음\n- 빠른 다시 쓰기: 지우기 키를 여러 번 누르지 않음\n## 구현\n- 눈 아이콘에 줄이 그어진 모양으로 지금 상태를 알림\n- clear button은 글자가 있을 때만 보임\n## 대안\n- 없음. [[otp|비밀번호와 OTP]], [[search-bar|검색창]]에 붙는 부가 기능',
    ask: '비밀번호 칸 오른쪽에 password visibility toggle(눈 아이콘)을 넣어 줘. 누르면 비밀번호를 보이거나 가려 줘. 이메일 칸에는 글자가 있을 때만 clear button(X)을 보여 주고, 누르면 입력을 지워 줘.',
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
        '<div class="sp s2">' + lab('이메일') + '<div class="fl"><span class="v">hong@example.com</span><b class="xb">' + I.x + '</b></div></div>',
      css: BASE + '$ .sp{width:200px}$ .fl{display:flex;align-items:center;gap:6px;height:40px;padding:0 6px 0 12px;border:1px solid #d1d6db;border-radius:8px;background:#fff}$ .v{flex:1;min-width:0;font-size:13px;white-space:nowrap;overflow:hidden}' +
        '$ .fl b{width:28px;height:28px;display:grid;place-items:center;border-radius:6px;color:#8b95a1;cursor:pointer}$ .fl b:hover{background:#f2f4f6}$ .fl .ic{width:16px;height:16px}$ .xb .ic{width:14px;height:14px;padding:2px;border-radius:50%;background:#c4cad1;color:#fff;stroke-width:3}$ .xb.hz{visibility:hidden}',
      // 눈 아이콘은 가림·보임을 바꾸고, X는 입력을 지운다(지우면 X가 숨고 잠시 뒤 다시 채운다)
      live: root => {
        const v = root.querySelector('.s1 .v'), eb = root.querySelector('.eb'), xb = root.querySelector('.xb'), v2 = root.querySelector('.s2 .v');
        let show = false;
        eb.addEventListener('click', () => { show = !show; v.textContent = show ? v.dataset.pw : '••••••••'; eb.innerHTML = show ? I.eye : I.eyeOff; });
        xb.addEventListener('click', () => { v2.textContent = ''; xb.classList.add('hz'); setTimeout(() => { v2.textContent = 'hong@example.com'; xb.classList.remove('hz'); }, 1500); });
      },
    },
    demo: {
      html: '<div class="scr">' + lab('이메일') + '<div class="fl f2"><span class="v2">hong@example.com</span><b class="xb">' + I.x + '</b></div>' + lab('비밀번호').replace('lb', 'lb mt8') + '<div class="fl"><span class="v">••••••••</span><b class="eb">' + I.eyeOff + '</b></div></div>',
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
        S.txt('.v2', 'hong@example.com'); S.off('.xb', 'hz');
        await S.w(300); S.hide();
      },
    },
  });

  T(N, {
    id: 'otp', ko: '비밀번호와 OTP', en: 'Password Field / OTP Input',
    ai: 'Password field and OTP input',
    desc: '글자를 점으로 가리는 비밀번호 칸과, 한 자리씩 칸이 나뉜 인증 코드 입력',
    aka: ['인증번호 입력', '비밀번호 칸', '비밀번호 입력', '패스워드 필드', 'Password field', 'Password input', 'OTP 입력', 'PIN 입력', '코드 입력', '인증 코드 칸', '분할 입력칸'],
    find: '숫자 칸 6개 인증번호 문자 인증 코드 한칸씩 비밀번호 4자리',
    more: '남이 보면 안 되는 값을 받는 입력칸\n## 사용\n- password field: 비밀번호. 글자를 점(•)으로 가림\n- OTP input: 문자·앱으로 받은 인증번호. 한 칸에 한 자리\n## 효과\n- 엿보기 방지: 옆 사람이 볼 수 없음\n- 빠른 입력: OTP는 한 칸을 채우면 다음 칸으로 자동 이동, 다 채우면 자동 확인\n## 구현\n- 비밀번호는 눈 아이콘으로 잠깐 보이게 함 → [[password-toggle|보기 토글과 지우기 버튼]]\n- OTP는 휴대폰이 문자에서 번호를 자동으로 채우게 함(autocomplete="one-time-code")\n## 대안\n- [[sign-in-form|로그인 폼]]: 아이디와 함께 쓰는 전체 폼',
    ask: '로그인 화면의 비밀번호 칸은 password field로 만들어 글자를 점으로 가려 줘. 문자 인증 화면에 6칸 OTP input을 만들어 줘. 한 자리를 입력하면 다음 칸으로 이동해 줘. 6칸을 다 채우면 자동으로 확인해 줘.',
    rel: ['text-field', 'validation', 'password-toggle'],
    parts: [
      ['.pw2', 'Password field', '비밀번호 칸', 1, .5],
      ['.s1 i:nth-child(1)', 'Digit box', '숫자 칸', .5, 0],
      ['.s1 i.cur', 'Active box', '지금 입력할 칸', .5, 1],
      ['.ok2', 'Success message', '완료 문구', 1, .5],
    ],
    anat: {
      cols: [['비밀번호', 'Password field', ['.s0']], ['OTP', 'OTP input', ['.s1', '.s2']]],
      html: '<div class="sp s0"><b class="lb2">비밀번호</b><div class="pw2">••••••••</div></div><div class="sp s1"><div class="ot"><i>4</i><i>8</i><i>2</i><i class="cur"></i><i></i><i></i></div></div>' +
        '<div class="sp s2"><div class="ot"><i>4</i><i>8</i><i>2</i><i>9</i><i>1</i><i>7</i></div><div class="ok2">' + I.check + '인증되었어요</div></div>',
      css: '$ .lb2{display:block;font-size:12px;margin-bottom:6px}$ .pw2{width:180px;height:40px;padding:0 12px;border:1px solid #d1d6db;border-radius:8px;background:#fff;display:flex;align-items:center;font-size:15px;letter-spacing:2px}$ .ot{display:flex;gap:6px}$ .ot i{width:30px;height:40px;border:1px solid #d1d6db;border-radius:8px;background:#fff;display:grid;place-items:center;font-style:normal;font-weight:700;font-size:17px}' +
        '$ .ot i.cur{border:1.5px solid var(--b)}$ .ot i.cur::after{content:"";width:1.5px;height:17px;background:var(--b)}' +
        '$ .ok2{transition:opacity .2s}$ .ot i{transition:border-color .15s}$ .ok2{display:flex;align-items:center;justify-content:center;gap:4px;margin-top:10px;color:var(--grn);font-weight:700}$ .ok2 .ic{width:15px;height:15px}',
      // 숫자를 하나 치면 다음 칸으로 넘어간다. 다 채우면 완료 문구가 뜬다
      init: S => { S.qa('.ot i').forEach(i => { i.textContent = ''; i.classList.remove('cur'); }); S.css('.ok2', { opacity: 0 }); },
      play: async S => {
        for (const sp of S.qa('.s1, .s2')) {
          const bs = sp.querySelectorAll('i');
          for (let k = 0; k < 6; k++) {
            bs.forEach((b, j) => b.classList.toggle('cur', j === k));
            await S.w(260); bs[k].textContent = '482917'[k];
          }
          bs.forEach(b => b.classList.remove('cur'));
          if (sp.querySelector('.ok2')) S.css('.ok2', { opacity: 1 });
        }
        await S.w(1200);
      },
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
    },
  });

  T(N, {
    id: 'divider', ko: '구분선', en: 'Hairline Divider / Separator',
    ai: 'Hairline divider',
    desc: '콘텐츠 영역 사이를 나누는 선이나 굵은 띠',
    aka: ['디바이더', 'Divider', 'Hairline', '구분선', '세퍼레이터', '구분 띠', '섹션 구분', 'HR'],
    find: '가로줄 구분 선 회색 줄 영역 나누는 선 굵은 회색 띠',
    more: '내용 사이를 나누는 선\n## 사용\n- 1px 얇은 선(hairline): 같은 그룹 안의 항목 사이(예: [[list|리스트]]의 줄 사이)\n- 8~12px 회색 띠: 큰 섹션 사이\n## 효과\n- 묶음 구분: 무엇이 같은 묶음인지 앎\n## 구현\n- 여백만으로 나뉘면 선을 쓰지 않음. 선이 많으면 화면이 복잡해짐\n## 대안\n- 여백: 묶음 사이를 넓게 띄움\n- [[card|카드]]: 묶음을 상자로 감쌈',
    ask: '홈 화면의 ‘나의 자산’과 ‘이번 주 추천’ 섹션 사이에 8px 두께의 연회색 divider를 넣어 줘.',
    rel: ['list', 'card'],
    demo: {
      html: '<div class="scr" style="padding:0"><div class="sc"><div class="t1">홈</div><div class="t2">오늘의 내 활동을 살펴보세요</div><div class="as3"><span class="sm">나의 자산</span><b>2,480,000원</b></div></div><div class="dv"></div><div class="sc"><div class="t3">이번 주 추천</div><div class="t2">지금 확인할 만한 소식을 모았어요</div></div></div>',
      css: '$ .sc{padding:12px 14px}$ .as3{margin-top:8px;padding:9px 10px;border-radius:10px;background:var(--b2)}$ .as3 span{display:block;color:#4e5968}$ .as3 b{font-size:15px}' +
        '$ .dv{height:0;background:var(--bg2);transition:height .5s cubic-bezier(.3,.8,.3,1);box-shadow:inset 0 0 0 0 #f5b83d}$ .dv.on{height:9px}$ .dv.hl{box-shadow:inset 0 0 0 1.5px #f5b83d}',
      play: async S => {
        await S.w(600); S.on('.dv'); await S.w(500); S.on('.dv', 'hl'); await S.w(1100); S.off('.dv', 'hl');
        await S.w(500); S.off('.dv'); await S.w(500);
      },
      rest: 400,
    },
  });

  T(N, {
    id: 'checkbox', ko: '라디오와 체크박스', en: 'Checkbox / Radio Button / Toggle Switch',
    ai: 'Selection controls',
    desc: '여러 개 고르기, 하나만 고르기, 켜고 끄기를 하는 선택 칸',
    aka: ['선택 컨트롤', '체크박스·라디오·토글', '체크박스', '체크 박스', '선택 상자', '전체 동의(체크박스)', '선택 컨트롤'],
    find: '네모 체크 여러개 선택 약관 동의 전체 동의 v 표시',
    more: '보기를 고르거나 켜고 끄는 컨트롤\n## 사용\n- checkbox: 여러 개를 각각 켜고 끔. ‘전체 동의’처럼 하위를 한 번에 켜는 상위 체크박스. 일부만 켜지면 ‘–’(indeterminate)\n- radio button: 여러 보기 중 하나만. 보기마다 설명이 길면 줄 전체를 카드로(radio cards)\n- toggle switch: 켜짐·꺼짐. 누르는 즉시 적용되는 설정\n## 효과\n- 한눈에 비교: 모든 보기가 펼쳐져 있어 고르기 전에 비교함\n## 구현\n- 라벨까지 눌리게 해 누를 영역을 넓힘\n- ‘저장’을 눌러야 적용되는 항목에는 toggle switch 대신 checkbox\n## 대안\n- [[select|드롭다운과 피커]]: 보기가 많을 때\n- [[filter-chip|필터 칩]]: 목록을 거르는 보기',
    ask: '약관 동의 화면에 ‘전체 동의’ checkbox를 넣어 줘. 하위 항목이 모두 켜지면 ‘전체 동의’도 자동으로 켜 줘. 배송 방법은 radio buttons로 바꿔 줘. 푸시 알림 항목은 toggle switch로 바꿔 줘.',
    rel: ['tag', 'tabs', 'select', 'dark-mode'],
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
      cols: [['체크박스', 'Checkbox', ['.g1']], ['라디오 버튼', 'Radio button', ['.g2']], ['선택 카드', 'Choice cards', ['.g3']], ['토글 스위치', 'Toggle switch', ['.g4']]],
      html: '<div class="sp g1"><div class="cb all mid"><i></i><b>전체 동의</b></div><div class="sep"></div><div class="cb on i1"><i></i><span>이용약관 (필수)</span></div><div class="cb"><i></i><span>마케팅 (선택)</span></div></div>' +
        '<div class="sp g2"><div class="rb on"><i></i>일반 배송</div><div class="rb"><i></i>빠른 배송</div></div>' +
        '<div class="sp g3"><div class="rc on"><i></i><b>월간</b><span>9,900원</span></div><div class="rc"><i></i><b>연간</b><span>99,000원</span></div></div>' +
        '<div class="sp g4"><span>푸시 알림</span><i class="tg"><b></b></i></div>',
      css: '$ .cb{display:flex;align-items:center;gap:8px;height:28px}$ .cb i,$ .rb i,$ .rc i{width:18px;height:18px;border-radius:5px;border:1.5px solid #c4cad1;display:grid;place-items:center;flex:none}' +
        '$ .cb.on i,$ .cb.mid i{background:var(--b);border-color:var(--b)}$ .cb.on i::after{content:"";width:9px;height:5px;border-left:2px solid #fff;border-bottom:2px solid #fff;transform:translateY(-1px) rotate(-45deg)}$ .cb.mid i::after{content:"";width:8px;height:2px;background:#fff}' +
        '$ .sep{height:1px;background:var(--ln);margin:4px 0}' +
        '$ .rb{display:flex;align-items:center;gap:8px;height:28px}$ .rb i,$ .rc i{border-radius:50%}$ .rb.on i,$ .rc.on i{border:5px solid var(--b)}' +
        '$ .g3{display:flex;gap:8px}$ .rc{width:92px;padding:10px;border:1px solid #d1d6db;border-radius:10px;background:#fff;display:flex;flex-direction:column;gap:2px}$ .rc.on{border:1.5px solid var(--b);background:#f5f9ff}$ .rc i{margin-bottom:4px}$ .rc span{font-size:11.5px;color:var(--mut)}' +
        '$ .g4{display:flex;align-items:center;gap:16px;font-weight:600}$ .tg{position:relative;width:44px;height:26px;border-radius:13px;background:var(--b)}$ .tg b{position:absolute;right:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:right .2s}' +
        '$ .tg{transition:background .2s;cursor:pointer}$ .tg.off{background:#c4cad1}$ .tg.off b{right:21px}$ .cb,$ .rb,$ .rc{cursor:pointer}',
      // 눌러서 켜고 끈다. ‘전체 동의’는 아래 항목을 함께 바꾸고, 일부만 켜지면 가운데 줄 모양이 된다
      live: root => {
        const g1 = root.querySelector('.g1'), all = g1.querySelector('.all'), items = [...g1.querySelectorAll('.cb:not(.all)')];
        const sync = () => { const n = items.filter(i => i.classList.contains('on')).length; all.classList.toggle('on', n === items.length); all.classList.toggle('mid', n > 0 && n < items.length); };
        root.addEventListener('click', e => {
          const cb = e.target.closest('.cb'), rb = e.target.closest('.rb, .rc'), tg = e.target.closest('.tg, .g4');
          if (cb === all) { const on = !all.classList.contains('on'); items.forEach(i => i.classList.toggle('on', on)); sync(); }
          else if (cb) { cb.classList.toggle('on'); sync(); }
          else if (rb) rb.parentElement.querySelectorAll('.' + rb.classList[0]).forEach(r => r.classList.toggle('on', r === rb));
          else if (tg) root.querySelector('.tg').classList.toggle('off');
        });
      },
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
    },
  });

  T(N, {
    id: 'slider', ko: '스테퍼와 슬라이더', en: 'Stepper / Slider',
    ai: 'Stepper and slider',
    desc: '− + 버튼이나 손잡이를 끄는 막대로 숫자 값을 바꾸는 입력',
    aka: ['슬라이더', '스테퍼', '수량 스테퍼', '수량 선택', '카운터', '플러스 마이너스 버튼', 'Quantity stepper', 'Number input', '레인지 슬라이더', '조절 바', '볼륨 바', '스크러버', 'Range Input'],
    find: '막대 끌어서 조절 볼륨 밝기 조절 동그라미 끌기 값 조절 마이너스 플러스 수량 조절 개수 숫자 올리기 내리기 장바구니 수량',
    more: '숫자 값을 바꾸는 컨트롤\n## 사용\n- stepper: − + 버튼으로 하나씩. 장바구니 수량처럼 정확한 작은 값\n- slider: 막대 위 손잡이(thumb)를 끌어서. 음량처럼 대략적인 값\n- range slider: 손잡이 두 개로 최솟값·최댓값. 가격·기간 필터\n## 효과\n- 범위 인지: slider는 최솟값과 최댓값 사이 위치를 보여 줌\n- 실수 방지: stepper는 정해진 단위로만 바뀜\n## 구현\n- 최솟값이면 − 버튼 비활성\n- range slider는 두 손잡이 사이만 강조색\n- 영상 재생 위치를 옮기는 막대는 scrubber\n## 대안\n- [[text-field|텍스트 필드]]: 큰 값을 정확히 입력할 때\n- [[progress-bar|진행 바]]: 조절하지 않고 보여 주기만 할 때',
    ask: '장바구니 상품마다 quantity stepper(− 숫자 +)를 넣고, 수량이 1이면 − 버튼을 비활성으로 해 줘. 밝기 설정에 0~100 slider를 넣어 줘. 손잡이를 끄는 동안 현재 값을 손잡이 위에 말풍선으로 보여 줘.',
    rel: ['progress-bar', 'filter-chip', 'step-indicator'],
    parts: [
      ['.qs', 'Stepper', '스테퍼', .5, 0],
      ['.mi', 'Decrement button', '빼기 버튼', 0, .5],
      ['.pl', 'Increment button', '더하기 버튼', 1, .5],
      ['.s1 .trk', 'Track', '트랙', 1, .5],
      ['.s1 .fill', 'Filled track', '채워진 부분', .5, 1],
      ['.s1 .k', 'Thumb', '손잡이', .5, 1],
      ['.vv', 'Value label', '값', 1, .5],
      ['.s2 .trk', 'Range slider', '범위 슬라이더', 1, .5],
    ],
    anat: {
      cols: [['스테퍼', 'Stepper', ['.s0']], ['슬라이더', 'Slider', ['.s1', '.s2']]],
      html: '<div class="sp s0"><div class="qs"><span class="mi">' + I.minus + '</span><b class="n">2</b><span class="pl">' + I.plus + '</span></div></div>' +
        '<div class="sp s1"><div class="hd"><span>밝기</span><b class="vv">30</b></div><div class="trk"><i class="fill" style="left:0;width:30%"></i><i class="k" style="left:30%"></i></div></div>' +
        '<div class="sp s2"><div class="hd"><span>가격</span><b>2만 원 ~ 14만 원</b></div><div class="trk"><i class="fill" style="left:10%;width:60%"></i><i class="k" style="left:10%"></i><i class="k" style="left:70%"></i></div></div>',
      css: '$ .s1,$ .s2{width:220px;padding-bottom:10px}$ .qs{display:flex;align-items:center;border:1px solid #d1d6db;border-radius:8px;background:#fff}$ .qs span{width:38px;height:38px;display:grid;place-items:center;cursor:pointer}$ .qs span.off{color:#c4cad1;cursor:default}' +
        '$ .n{width:44px;text-align:center;font-size:15px;line-height:38px;border-left:1px solid var(--ln);border-right:1px solid var(--ln)}$ .hd{display:flex;justify-content:space-between;font-weight:600;margin-bottom:14px}' +
        '$ .trk{position:relative;height:6px;border-radius:3px;background:#dfe3e8}$ .fill{position:absolute;top:0;bottom:0;border-radius:3px;background:var(--b)}' +
        '$ .k{position:absolute;top:50%;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;background:#fff;border:1.5px solid var(--b)}' +
        '$ .trk{cursor:pointer}$ .trk::before{content:"";position:absolute;inset:-12px -10px}',
      // 트랙을 누르거나 손잡이를 끌면 값이 바뀐다. 범위 슬라이더는 가까운 손잡이가 움직인다
      live: (root, api) => {
        const n = root.querySelector('.n'), mi = root.querySelector('.mi');
        root.querySelector('.qs').addEventListener('click', e => {
          const d = e.target.closest('.mi') ? -1 : e.target.closest('.pl') ? 1 : 0;
          if (!d) return;
          const v = Math.max(1, Math.min(99, +n.textContent + d));
          n.textContent = v; mi.classList.toggle('off', v === 1);
        });
        const won = v => Math.round(v * 20) + '만 원';
        root.querySelectorAll('.trk').forEach((trk, n) => {
          const ks = trk.querySelectorAll('.k'), fill = trk.querySelector('.fill');
          const val = k => parseFloat(k.style.left) / 100;
          let k = null;
          api.drag(trk, (dx, dy, e, first) => {
            const r = trk.getBoundingClientRect(), v = api.clamp((e.clientX - r.left) / r.width);
            if (first) k = [...ks].reduce((a, b) => Math.abs(val(b) - v) < Math.abs(val(a) - v) ? b : a);
            k.style.left = v * 100 + '%';
            const vs = [...ks].map(val), lo = ks.length > 1 ? Math.min(...vs) : 0, hi = Math.max(...vs);
            fill.style.left = lo * 100 + '%'; fill.style.width = (hi - lo) * 100 + '%';
            const b = trk.parentElement.querySelector('.hd b');
            b.textContent = n ? won(lo) + ' ~ ' + won(hi) : Math.round(hi * 100);
            api.relayout();
          });
        });
      },
    },
    merged: [
      { id: 'quantity-stepper', ko: '수량 스테퍼', part: 'Stepper', en: 'Quantity stepper',
        aka: ['수량 선택', '카운터', '플러스 마이너스 버튼', '숫자 스테퍼', 'Number Input'], find: '마이너스 플러스 수량 조절 개수 숫자 올리기 내리기 장바구니 수량' },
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
    },
  });
})();
