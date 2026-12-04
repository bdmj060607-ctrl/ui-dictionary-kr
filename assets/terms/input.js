/* 입력·폼 */
(function () {
  const N = 'input';
  const lab = t => '<div class="lb">' + t + '</div>';
  const BASE = '$ .lb{font-size:11px;font-weight:700;color:#4e5968;margin-bottom:5px}$ .msg{font-size:10px;margin-top:5px;min-height:13px;transition:color .2s}';

  T(N, {
    id: 'text-field', ko: '텍스트 필드', en: 'Text Field / Input',
    ai: 'Text input',
    desc: '한 줄 글자를 입력받는 칸',
    aka: ['입력창', '인풋', '입력 필드', '텍스트 박스', '텍스트 인풋'],
    find: '글자 입력 칸 네모 칸 입력 박스 이름 적는 곳',
    more: '한 줄 글자를 입력하는 칸이에요. 라벨, 입력 영역, placeholder, helper text로 구성돼요. 칸을 누르면(focus) 테두리 색이 바뀌어요.',
    ask: '회원가입 화면의 이름 text input 위에 라벨을 둬. 칸에 focus가 가면 테두리를 파란색으로 바꿔 줘.',
    rel: ['placeholder', 'floating-label', 'textarea', 'validation'],
    parts: [
      ['.lb', 'Label', '라벨', 1, .5],
      ['.f1', 'Input field', '입력칸', 1, .5],
      ['.f1 .ph, .f1 .lv-in', 'Placeholder', '안내 글자', .5, 1],
    ],
    demo: {
      html: '<div class="scr">' + lab('이메일') + '<div class="fld f1"><span class="tx"></span><span class="ph">이메일 주소 입력</span></div>' + lab('<span style="display:block;margin-top:10px">비밀번호</span>') + '<div class="fld"><span class="ph">8자 이상</span></div></div>',
      css: BASE + '$ .tx:not(:empty)+.ph{display:none}',
      play: async S => {
        await S.tap('.f1');
        S.on('.f1'); S.on('.tx', 'caret');
        await S.w(300);
        await S.type('.tx', 'hello@example.com', 75);
        await S.w(700);
        S.off('.f1'); S.off('.tx', 'caret');
        S.hide();
      },
      live: S => {
        S.input('.f1', '.tx', { type: 'email' });
        S.input(S.qa('.fld')[1], null, { type: 'password' });
      },
    },
  });

  T(N, {
    id: 'placeholder', ko: '플레이스홀더', en: 'Placeholder',
    ai: 'Placeholder text',
    desc: '입력 전 칸 안에 흐리게 보이는 예시 문구',
    aka: ['안내 문구', '힌트 텍스트', '입력 예시', '회색 글씨'],
    find: '칸 안에 회색 글씨 입력하면 사라지는 글자 예시 문구 흐린 글자',
    more: '입력 전에 칸 안에 흐리게 보이는 예시 문구예요. 입력을 시작하면 사라져요. 그래서 꼭 필요한 설명은 라벨이나 helper text에 둬요.',
    ask: '이름 입력칸의 placeholder text를 ‘예: 홍길동’으로 바꿔 줘. 글자색은 더 연한 회색으로 해 줘.',
    rel: ['text-field', 'helper-text', 'floating-label'],
    parts: [
      ['.ph, .fld .lv-in', 'Placeholder', '안내 글자', .5, 1],
      ['.fld', 'Input field', '입력칸', 0, 0],
    ],
    demo: {
      html: '<div class="scr">' + lab('이름') + '<div class="fld"><span class="tx"></span><span class="ph">예: 홍길동</span></div><div class="an"><span>↑</span> 플레이스홀더</div></div>',
      css: BASE + '$ .tx:not(:empty)+.ph{display:none}$ .ph{transition:opacity .2s}' +
        '$ .an{margin-top:8px;font-size:11px;font-weight:700;color:var(--b);transition:opacity .25s}$ .an span{display:inline-block;margin-left:22px}$ .an.off{opacity:0}',
      play: async S => {
        await S.w(900);
        await S.tap('.fld');
        S.on('.fld'); S.on('.tx', 'caret');
        await S.w(500);
        S.on('.an', 'off');
        await S.type('.tx', '김서연', 160);
        await S.w(700);
        for (let i = 0; i < 3; i++) { S.txt('.tx', S.q('.tx').textContent.slice(0, -1)); await S.w(120); }
        S.off('.an', 'off');
        await S.w(600);
        S.off('.fld'); S.off('.tx', 'caret'); S.hide();
      },
      live: S => {
        S.input('.fld', '.tx', { on: v => S.q('.an').classList.toggle('off', !!v) });
      },
    },
  });

  T(N, {
    id: 'floating-label', ko: '플로팅 라벨', en: 'Floating Label',
    ai: 'Floating label',
    desc: '칸 안에 있던 라벨이 입력할 때 위로 떠오름',
    aka: ['떠오르는 라벨', '움직이는 라벨', '플로팅 플레이스홀더'],
    find: '입력하면 글자가 위로 올라감 라벨 위로 이동 작아지는 라벨',
    more: '처음에는 라벨이 칸 안에 있어요. 칸에 focus가 가면 라벨이 작아지며 칸 위쪽으로 올라가요. 입력 중에도 칸 이름이 보여요.',
    ask: '로그인 입력칸을 floating label 스타일로 바꿔 줘. focus가 가면 라벨이 작아지며 테두리 위로 올라가게 해 줘.',
    rel: ['placeholder', 'text-field'],
    parts: [
      ['.fb label', 'Floating label', '떠오르는 라벨', 1, 0],
      ['.fb', 'Input field', '입력칸', 1, 1],
    ],
    demo: {
      html: '<div class="scr"><div class="fb"><label>휴대폰 번호</label><span class="tx"></span></div><div class="fb mt8"><label>비밀번호</label></div></div>',
      css: '$ .fb{position:relative;height:44px;border-radius:10px;box-shadow:inset 0 0 0 1.5px #d1d6db;padding:18px 12px 0;transition:box-shadow .2s}' +
        '$ .fb label{position:absolute;left:12px;top:14px;color:var(--mut);font-size:12px;transition:all .2s;transform-origin:left top}' +
        '$ .fb.on{box-shadow:inset 0 0 0 1.8px var(--b)}$ .fb.on label{top:6px;font-size:9.5px;color:var(--b);font-weight:700}',
      play: async S => {
        await S.tap('.fb');
        S.on('.fb'); S.on('.tx', 'caret');
        await S.w(500);
        await S.type('.tx', '010-1234-5678', 80);
        await S.w(900);
        S.off('.tx', 'caret');
        S.txt('.tx', '');
        S.off('.fb');
        await S.w(400); S.hide();
      },
      live: S => {
        S.qa('.fb').forEach(fb => {
          const inp = S.input(fb, '.tx', { keep: true, blur: v => { if (!v) fb.classList.remove('on'); } });
        });
      },
    },
  });

  T(N, {
    id: 'textarea', ko: '텍스트 영역', en: 'Textarea',
    ai: 'Auto-resizing textarea',
    desc: '여러 줄 글을 쓰는 큰 입력칸',
    aka: ['텍스트에어리어', '멀티라인 입력', '본문 입력창', '자동 높이 입력창'],
    find: '여러 줄 입력 긴 글 쓰는 칸 리뷰 작성 칸 늘어나는 입력칸',
    more: '여러 줄 글을 쓰는 큰 입력칸이에요. 리뷰, 문의, 메모에 써요. 내용이 늘면 칸 높이도 따라 커지게 만들 수 있어요.',
    ask: '리뷰 작성 칸을 auto-resizing textarea로 바꿔 줘. 내용이 길어지면 높이를 최대 5줄까지 늘려 줘.',
    rel: ['text-field', 'char-counter'],
    parts: [
      ['.ta', 'Textarea', '여러 줄 입력칸', 1, .5],
      ['.lb', 'Label', '라벨', 1, .5],
    ],
    demo: {
      html: '<div class="scr">' + lab('리뷰 작성') + '<div class="ta"><span class="tx"></span><span class="ph">상품은 어떠셨나요?</span></div></div>',
      css: BASE + '$ .ta{min-height:40px;border-radius:10px;background:var(--bg2);padding:9px 10px;line-height:1.5;transition:box-shadow .2s,background .2s}$ .ta.on{background:#fff;box-shadow:inset 0 0 0 1.5px var(--b)}$ .tx:not(:empty)+.ph{display:none}',
      play: async S => {
        await S.tap('.ta');
        S.on('.ta'); S.on('.tx', 'caret');
        await S.type('.tx', '사이즈가 딱 맞고 색감도 사진이랑 똑같아요. 배송도 빨라서 좋았고 다음에 또 구매할게요!', 55);
        await S.w(900);
        S.off('.ta'); S.off('.tx', 'caret'); S.hide();
      },
      live: S => {
        const ta = S.input('.ta', '.tx', { area: true });
        ta.rows = 3;
      },
    },
  });

  T(N, {
    id: 'search-bar', ko: '검색창', en: 'Search Bar',
    ai: 'Search bar',
    desc: '돋보기 아이콘이 있는 검색어 입력칸',
    aka: ['서치 바', '검색 필드', '검색 박스', '서치 인풋'],
    find: '돋보기 검색 칸 찾기 입력 지우기 x 버튼',
    more: '왼쪽에 돋보기 아이콘이 있는 입력칸이에요. 글자를 입력하면 오른쪽에 지우기(X) 버튼이 생겨요. 입력 중에 추천어가 뜨면 autocomplete라고 해요.',
    ask: '상단에 둥근 search bar를 넣어 줘. 글자를 입력하면 오른쪽에 지우기(X) 버튼을 보여 줘.',
    rel: ['autocomplete', 'command-palette', 'filter-chip'],
    parts: [
      ['.sb > .ic', 'Search icon', '돋보기 아이콘', 0, 0],
      ['.sb', 'Search input', '검색 입력칸', .5, 0],
      ['.cl', 'Clear button', '지우기 버튼', 1, 0],
      ['.rc', 'Recent searches', '최근 검색어', 1, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="fld sb">' + I.search + '<span class="tx"></span><span class="ph">무엇을 찾으세요?</span><span class="cl">' + I.x + '</span></div><div class="mt12 rc"><span class="t2">최근 검색</span><div class="hstack mt4"><span class="chip">겨울 코트</span><span class="chip">러닝화</span></div></div></div>',
      css: '$ .sb{border-radius:17px}$ .sb .ic{color:var(--mut);width:15px;height:15px}$ .tx:not(:empty)+.ph{display:none}' +
        '$ .cl{margin-left:auto;width:18px;height:18px;border-radius:50%;background:#c4cad1;color:#fff;display:grid;place-items:center;opacity:0;transform:scale(.5);transition:all .2s}$ .cl .ic{width:11px;height:11px;color:#fff;stroke-width:3}$ .cl.on{opacity:1;transform:none}',
      play: async S => {
        await S.tap('.sb');
        S.on('.sb'); S.on('.tx', 'caret');
        await S.w(300);
        S.on('.cl');
        await S.type('.tx', '운동화', 180);
        await S.w(900);
        await S.tap('.cl');
        S.txt('.tx', ''); S.off('.cl');
        await S.w(600);
        S.off('.sb'); S.off('.tx', 'caret'); S.hide();
      },
      live: S => {
        const inp = S.input('.sb', '.tx', { on: v => S.q('.cl').classList.toggle('on', !!v) });
        S.onTap('.cl', () => { inp.value = ''; S.off('.cl'); inp.focus(); });
        S.onTap('.rc .chip', c => { inp.value = c.textContent; S.on('.cl'); });
      },
    },
  });

  T(N, {
    id: 'autocomplete', ko: '자동완성', en: 'Autocomplete',
    ai: 'Autocomplete',
    desc: '입력하는 동안 아래에 추천 검색어가 뜨는 기능',
    aka: ['오토컴플리트', '추천 검색어', '검색어 제안', '타입어헤드', 'Typeahead', '콤보박스'],
    find: '입력하면 아래 추천 목록 검색어 추천 연관 검색어 미리 보여줌',
    more: '입력하는 동안 아래에 추천어 목록이 떠요. 입력한 글자와 같은 부분은 굵게 보여 줘요. 방향키로 추천어를 고를 수 있어요.',
    ask: '검색창에 두 글자 이상 입력하면 autocomplete 목록을 보여 줘. 추천어는 최대 5개야. 입력한 부분은 굵게 표시해 줘.',
    rel: ['search-bar', 'select', 'command-palette'],
    parts: [
      ['.fld', 'Input', '입력칸', 1, 0],
      ['.sg', 'Suggestion list', '추천 목록', 1, .1],
      ['.sg span:nth-child(1)', 'Suggestion', '추천 항목', 0, 0],
      ['.sg span:nth-child(1) b', 'Matched text', '일치한 글자', .5, 1],
    ],
    demo: {
      html: '<div class="scr" style="height:172px"><div class="fld">' + I.search + '<span class="tx"></span><span class="ph">검색어 입력</span></div><div class="sg"><span><b>아이</b>폰 케이스</span><span><b>아이</b>패드 거치대</span><span><b>아이</b>스크림 메이커</span></div></div>',
      css: '$ .fld .ic{color:var(--mut);width:15px;height:15px}$ .tx:not(:empty)+.ph{display:none}' +
        '$ .sg{margin-top:4px;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,.1),0 0 0 1px rgba(0,0,0,.04);padding:4px;opacity:0;transform:translateY(-4px);transition:all .2s}$ .sg.on{opacity:1;transform:none}' +
        '$ .sg span{display:block;padding:6px 8px;border-radius:7px;color:#4e5968}$ .sg b{color:var(--ink)}$ .sg span.sel{background:var(--bg2)}',
      play: async S => {
        await S.tap('.fld');
        S.on('.fld'); S.on('.tx', 'caret');
        await S.type('.tx', '아이', 250);
        S.on('.sg');
        await S.w(700);
        for (const n of [1, 2]) { S.off('.sg span', 'sel'); S.on('.sg span:nth-child(' + n + ')', 'sel'); await S.w(450); }
        await S.tap('.sg span:nth-child(2)');
        S.txt('.tx', '아이패드 거치대'); S.off('.sg');
        await S.w(800);
        S.off('.fld'); S.off('.tx', 'caret'); S.hide();
      },
      live: S => {
        const L = ['아이폰 케이스', '아이패드 거치대', '아이스크림 메이커', '아이섀도 팔레트', '아이스박스', '아기 물티슈'];
        const sg = S.q('.sg');
        const show = v => {
          const r = v ? L.filter(x => x.includes(v)).slice(0, 4) : [];
          sg.innerHTML = r.map(x => '<span>' + x.replace(v, '<b>' + v + '</b>') + '</span>').join('');
          sg.classList.toggle('on', r.length > 0);
          sg.querySelectorAll('span').forEach(sp => {
            sp.style.cursor = 'pointer';
            sp.addEventListener('pointerenter', () => sp.classList.add('sel'));
            sp.addEventListener('pointerleave', () => sp.classList.remove('sel'));
            sp.addEventListener('pointerdown', e => { e.preventDefault(); inp.value = sp.textContent; sg.classList.remove('on'); });
          });
        };
        const inp = S.input('.fld', '.tx', { on: show, blur: () => sg.classList.remove('on') });
        inp.value = '아이'; show('아이');
      },
    },
  });

  T(N, {
    id: 'select', ko: '셀렉트 박스', en: 'Select / Dropdown',
    ai: 'Select dropdown',
    desc: '눌러서 펼친 목록 중 값 하나를 고르는 입력칸',
    aka: ['드롭다운', '셀렉트', '선택 상자', '콤보 박스', '피커'],
    find: '목록에서 하나 고르기 화살표 칸 펼쳐서 선택 옵션 선택',
    more: '칸을 누르면 목록이 펼쳐지고, 값 하나를 골라 넣어요. 보통 오른쪽에 ▾ 화살표가 있어요. 명령을 실행하는 dropdown menu와는 용도가 달라요.',
    ask: '배송 메모 입력을 select dropdown으로 바꿔 줘. 보기는 ‘문 앞에 놓아 주세요’, ‘경비실에 맡겨 주세요’, ‘직접 입력’이야.',
    rel: ['dropdown-menu', 'radio', 'wheel-picker', 'bottom-sheet'],
    parts: [
      ['.se', 'Select trigger', '여는 칸', 1, 0],
      ['.se .ic', 'Chevron', '펼침 화살표', .5, 1],
      ['.op', 'Option list', '선택 목록', 1, 0],
      ['.op span:nth-child(1)', 'Option', '선택지', 0, 0],
    ],
    demo: {
      html: '<div class="scr" style="height:176px">' + lab('배송 메모') + '<div class="fld se"><span class="vl ph">선택해 주세요</span>' + I.chevD + '</div><div class="op"><span>문 앞에 놓아 주세요</span><span>경비실에 맡겨 주세요</span><span>배송 전 연락 주세요</span></div></div>',
      css: BASE + '$ .se{justify-content:space-between;cursor:pointer}$ .se .ic{width:14px;height:14px;color:var(--mut);transition:transform .2s}$ .se.on .ic{transform:rotate(180deg)}' +
        '$ .op{margin-top:4px;border-radius:10px;padding:4px;box-shadow:0 6px 18px rgba(0,0,0,.12),0 0 0 1px rgba(0,0,0,.04);opacity:0;transform:translateY(-4px);transition:all .2s;background:#fff}$ .op.on{opacity:1;transform:none}' +
        '$ .op span{display:block;padding:6px 8px;border-radius:7px}$ .op span.sel{background:var(--b2);color:var(--b);font-weight:700}$ .vl.v{color:var(--ink)}',
      play: async S => {
        await S.tap('.se');
        S.on('.se'); S.on('.op');
        await S.w(600);
        await S.tap('.op span:nth-child(2)');
        S.on('.op span:nth-child(2)', 'sel');
        await S.w(250);
        S.txt('.vl', '경비실에 맡겨 주세요'); S.on('.vl', 'v'); S.off('.vl', 'ph');
        S.off('.op'); S.off('.se');
        await S.w(800); S.hide();
      },
      live: S => {
        S.onTap('.se', () => { S.tg('.se'); S.tg('.op'); });
        S.onTap('.op span', sp => {
          S.off('.op span', 'sel'); sp.classList.add('sel');
          S.txt('.vl', sp.textContent); S.on('.vl', 'v'); S.off('.vl', 'ph');
          S.off('.op'); S.off('.se');
        });
        S.root.addEventListener('click', () => { S.off('.op'); S.off('.se'); });
      },
    },
  });

  T(N, {
    id: 'checkbox', ko: '체크박스', en: 'Checkbox',
    ai: 'Checkbox',
    desc: '여러 개를 각각 켜고 끌 수 있는 네모 선택 칸',
    aka: ['체크 박스', '선택 상자', '전체 동의(체크박스)'],
    find: '네모 체크 여러개 선택 약관 동의 전체 동의 v 표시',
    more: '여러 항목을 각각 켜고 꺼요. 여러 개를 동시에 고를 수 있어요. ‘전체 동의’처럼 하위 항목을 한 번에 켜는 상위 checkbox도 흔해요. 일부만 켜지면 ‘–’ 모양(indeterminate)으로 보여 줘요.',
    ask: '약관 동의 화면에 ‘전체 동의’ checkbox를 넣어 줘. 하위 항목이 모두 켜지면 ‘전체 동의’도 자동으로 켜 줘.',
    rel: ['radio', 'toggle', 'chip'],
    parts: [
      ['.all i', 'Select-all checkbox', '전체 선택 체크박스', 1, 0],
      ['.it:nth-child(3) i', 'Checkbox', '체크박스', 0, 0],
      ['.it:nth-child(3)', 'Label', '라벨', 1, .5],
    ],
    demo: {
      html: '<div class="scr"><div class="cb all"><i></i><b>전체 동의</b></div><div class="sep"></div><div class="cb it"><i></i>이용약관 동의 (필수)</div><div class="cb it"><i></i>개인정보 수집 동의 (필수)</div><div class="cb it"><i></i>마케팅 수신 동의 (선택)</div></div>',
      css: '$ .cb{display:flex;align-items:center;gap:8px;padding:5px 0;font-size:11.5px}$ .cb b{font-size:13px}' +
        '$ .cb i{width:18px;height:18px;border-radius:5px;box-shadow:inset 0 0 0 1.8px #c4cad1;display:grid;place-items:center;transition:all .15s;flex:none}' +
        '$ .cb.on i{background:var(--b);box-shadow:none}$ .cb.on i::after{content:"";width:9px;height:5px;border-left:2px solid #fff;border-bottom:2px solid #fff;transform:translateY(-1px) rotate(-45deg)}' +
        '$ .cb.mid i{background:var(--b);box-shadow:none}$ .cb.mid i::after{content:"";width:8px;height:2px;background:#fff;border-radius:1px}' +
        '$ .sep{height:1px;background:var(--ln);margin:4px 0}',
      play: async S => {
        const its = S.qa('.it');
        const sync = () => {
          const n = its.filter(e => e.classList.contains('on')).length;
          S.off('.all'); S.off('.all', 'mid');
          if (n === its.length) S.on('.all'); else if (n) S.on('.all', 'mid');
        };
        for (const e of its.slice(0, 2)) { await S.tap(e.querySelector('i')); e.classList.add('on'); sync(); await S.w(300); }
        await S.w(400);
        await S.tap(its[2].querySelector('i')); its[2].classList.add('on'); sync();
        await S.w(800);
        await S.tap('.all i'); its.forEach(e => e.classList.remove('on')); sync();
        await S.w(500); S.hide();
      },
      live: S => {
        const its = S.qa('.it');
        const sync = () => {
          const n = its.filter(e => e.classList.contains('on')).length;
          S.off('.all'); S.off('.all', 'mid');
          if (n === its.length) S.on('.all'); else if (n) S.on('.all', 'mid');
        };
        S.onTap('.it', e => { e.classList.toggle('on'); sync(); });
        S.onTap('.all', () => { const all = its.every(e => e.classList.contains('on')); its.forEach(e => e.classList.toggle('on', !all)); sync(); });
      },
    },
  });

  T(N, {
    id: 'radio', ko: '라디오 버튼', en: 'Radio Button',
    ai: 'Radio buttons',
    desc: '여러 보기 중 딱 하나만 고르는 동그란 선택 칸',
    aka: ['라디오', '단일 선택', '옵션 버튼'],
    find: '동그라미 선택 하나만 고르기 원 안에 점 보기 중 하나',
    more: '여러 보기 중 하나만 골라요. 하나를 누르면 나머지는 꺼져요. 보기가 적을 때 써요. 보기가 많으면 select dropdown을 써요.',
    ask: '배송 방법을 radio buttons로 바꿔 줘. 보기는 일반, 빠른, 새벽 배송이야. 기본값은 일반 배송으로 해 줘.',
    rel: ['checkbox', 'segmented', 'select'],
    parts: [
      ['.rd.on i', 'Selected radio', '고른 라디오', 0, 0],
      ['.rd:nth-child(3) i', 'Radio button', '라디오 버튼', 0, 0],
      ['.rd:nth-child(3) .grow', 'Label', '라벨', .5, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="t3" style="margin-bottom:6px">배송 방법</div><div class="rd on"><i></i><span class="grow">일반 배송</span><span class="sm mut">무료</span></div><div class="rd"><i></i><span class="grow">빠른 배송</span><span class="sm mut">+2,500원</span></div><div class="rd"><i></i><span class="grow">새벽 배송</span><span class="sm mut">+3,000원</span></div></div>',
      css: '$ .rd{display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:9px;box-shadow:inset 0 0 0 1px var(--ln);margin-top:5px;transition:box-shadow .2s,background .2s}' +
        '$ .rd i{width:17px;height:17px;border-radius:50%;box-shadow:inset 0 0 0 1.8px #c4cad1;transition:box-shadow .2s;flex:none}' +
        '$ .rd.on{box-shadow:inset 0 0 0 1.5px var(--b);background:#f5f9ff}$ .rd.on i{box-shadow:inset 0 0 0 5px var(--b)}',
      play: async S => {
        for (const n of [3, 4, 2]) {
          const s = '.rd:nth-child(' + n + ')';
          await S.tap(s + ' i');
          S.off('.rd'); S.on(s);
          await S.w(600);
        }
        S.hide();
      },
      live: S => {
        S.onTap('.rd', r => { S.off('.rd'); r.classList.add('on'); });
      },
    },
  });

  T(N, {
    id: 'toggle', ko: '토글 스위치', en: 'Toggle Switch',
    ai: 'Toggle switch',
    desc: '켜짐·꺼짐을 즉시 바꾸는 미닫이 스위치',
    aka: ['스위치', '토글', 'On/Off 스위치', '토글 버튼'],
    find: '켜고 끄는 스위치 동그라미가 옆으로 이동 알림 켜기 on off',
    more: '켜짐과 꺼짐을 바꾸는 스위치예요. 누르는 즉시 설정이 적용될 때 써요. ‘저장’을 눌러야 적용되는 항목에는 checkbox가 더 맞아요.',
    ask: '설정 화면의 알림 항목을 toggle switch로 바꿔 줘. 켜지면 파란색, 꺼지면 회색으로 해 줘.',
    rel: ['checkbox', 'segmented', 'dark-mode'],
    parts: [
      ['.sw:nth-child(1) span', 'Label', '라벨', -.03, -.25],
      ['.sw:nth-child(1) .tg', 'Track', '트랙', -.15, .5],
      ['.sw:nth-child(1) .tg b', 'Thumb', '손잡이', .5, 1],
    ],
    demo: {
      html: '<div class="scr"><div class="sw"><span class="grow">푸시 알림</span><i class="tg on"><b></b></i></div><div class="sw"><span class="grow">마케팅 알림</span><i class="tg"><b></b></i></div><div class="sw"><span class="grow">야간 방해 금지</span><i class="tg"><b></b></i></div></div>',
      css: '$ .sw{display:flex;align-items:center;padding:8px 2px;font-weight:600}$ .sw+.sw{border-top:1px solid var(--ln)}' +
        '$ .tg{width:38px;height:22px;border-radius:11px;background:#d1d6db;position:relative;transition:background .25s;flex:none}' +
        '$ .tg b{position:absolute;left:2px;top:2px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.2);transition:transform .25s cubic-bezier(.3,.8,.3,1.2)}' +
        '$ .tg.on{background:var(--b)}$ .tg.on b{transform:translateX(16px)}',
      play: async S => {
        for (const n of [2, 3, 1, 3]) {
          const s = '.sw:nth-child(' + n + ') .tg';
          await S.tap(s, { nopress: true });
          S.tg(s);
          await S.w(450);
        }
        S.hide();
      },
      live: S => {
        S.qa('.sw').forEach(r => {
          const tg = r.querySelector('.tg');
          r.setAttribute('role', 'switch'); r.tabIndex = 0;
          const sync = () => r.setAttribute('aria-checked', String(tg.classList.contains('on')));
          sync();
          r.style.cursor = 'pointer';
          r.addEventListener('click', () => { tg.classList.toggle('on'); sync(); });
          r.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); r.click(); } });
        });
      },
    },
  });

  T(N, {
    id: 'slider', ko: '슬라이더', en: 'Slider',
    ai: 'Slider',
    desc: '손잡이를 끌어 범위 안의 값을 고르는 막대',
    aka: ['레인지 슬라이더', '조절 바', '볼륨 바', '스크러버', 'Range Input'],
    find: '막대 끌어서 조절 볼륨 밝기 조절 동그라미 끌기 값 조절',
    more: '막대 위의 동그란 손잡이(thumb)를 끌어 값을 바꿔요. 대략적인 조절에 좋아요. 영상 재생 위치를 옮기는 막대는 scrubber라고 해요.',
    ask: '밝기 설정에 0~100 slider를 넣어 줘. 손잡이를 끄는 동안 현재 값을 손잡이 위에 말풍선으로 보여 줘.',
    rel: ['range-slider', 'quantity-stepper', 'progress-bar'],
    parts: [
      ['.trk', 'Track', '트랙', 0, 0],
      ['.fill', 'Filled track', '채워진 부분', .5, 1],
      ['.th2', 'Thumb', '손잡이', 1, 0],
      ['.vv', 'Value label', '값', 1, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="between"><span class="t3">밝기</span><b class="vv">30</b></div><div class="trk"><i class="fill"></i><i class="th2"><em class="tip">30</em></i></div><div class="between sm mut"><span>' + I.moon + '</span><span>' + I.sun + '</span></div></div>',
      css: '$ .trk{position:relative;height:6px;border-radius:3px;background:var(--ln);margin:22px 9px 10px}' +
        '$ .fill{position:absolute;left:0;top:0;bottom:0;border-radius:3px;background:var(--b)}' +
        '$ .th2{position:absolute;top:50%;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.25),0 0 0 1px rgba(0,0,0,.05)}' +
        '$ .tip{position:absolute;bottom:26px;left:50%;transform:translateX(-50%) scale(.6);opacity:0;background:var(--ink);color:#fff;font-style:normal;font-weight:700;font-size:10px;padding:2px 6px;border-radius:6px;transition:all .15s}$ .th2.on .tip{opacity:1;transform:translateX(-50%)}' +
        '$ .vv{font-size:15px}$ .sm .ic{width:12px;height:12px}',
      init: S => S.set = v => { S.css('.fill', { width: v + '%' }); S.css('.th2', { left: v + '%' }); const r = Math.round(v); S.txt('.vv', r); S.txt('.tip', r); },
      play: async S => {
        S.set(30);
        await S.to('.th2');
        S.on('.th2');
        const W = S.q('.trk').offsetWidth;
        let v = 30;
        const mv = async (to, d) => { const v0 = v; await S.drag((to - v0) / 100 * W, 0, d, t => { v = v0 + (to - v0) * t; S.set(v); }); S.down(); };
        S.down();
        await mv(85, 900); await S.w(300);
        await mv(55, 700);
        S.down(false); S.off('.th2');
        await S.w(500); S.hide();
      },
      live: S => {
        const trk = S.q('.trk');
        S.set(30);
        S.q('.scr').style.touchAction = 'none';
        S.grab('.scr', (x, y, ph) => {
          const r = trk.getBoundingClientRect(), R = S.root.getBoundingClientRect();
          S.set(Math.max(0, Math.min(100, (x - (r.left - R.left)) / r.width * 100)));
          S.q('.th2').classList.toggle('on', ph !== 'up');
        });
      },
    },
  });

  T(N, {
    id: 'range-slider', ko: '범위 슬라이더', en: 'Range Slider',
    ai: 'Range slider',
    desc: '손잡이 두 개로 최솟값과 최댓값을 함께 고르는 막대',
    aka: ['듀얼 슬라이더', '양방향 슬라이더', '가격 범위 슬라이더', '투 썸 슬라이더'],
    find: '손잡이 두개 가격 범위 최소 최대 필터 금액 범위',
    more: '손잡이 두 개로 최솟값과 최댓값을 함께 골라요. 두 손잡이 사이 구간만 강조색으로 칠해요. 가격과 기간 필터에 써요.',
    ask: '상품 필터에 가격 range slider를 넣어 줘. 범위는 0원부터 20만 원까지야.',
    rel: ['slider', 'filter-chip'],
    parts: [
      ['.a', 'Start thumb', '시작 손잡이', 0, 0],
      ['.b', 'End thumb', '끝 손잡이', 1, 0],
      ['.fill', 'Selected range', '고른 범위', .5, 1],
      ['.vv', 'Value label', '값', 1, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="t3">가격</div><div class="t2 vv">2만 원 ~ 14만 원</div><div class="trk"><i class="fill"></i><i class="th2 a"></i><i class="th2 b"></i></div><div class="between sm mut"><span>0원</span><span>20만 원</span></div></div>',
      css: '$ .trk{position:relative;height:6px;border-radius:3px;background:var(--ln);margin:20px 9px 10px}' +
        '$ .fill{position:absolute;top:0;bottom:0;background:var(--b)}' +
        '$ .th2{position:absolute;top:50%;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.25),0 0 0 1px rgba(0,0,0,.05)}$ .vv{color:var(--b);font-weight:700;font-size:12px}',
      init: S => {
        S.r = [10, 70];
        S.set = () => { const [a, b] = S.r; S.css('.a', { left: a + '%' }); S.css('.b', { left: b + '%' }); S.css('.fill', { left: a + '%', width: (b - a) + '%' }); S.txt('.vv', Math.round(a / 5) + '만 원 ~ ' + Math.round(b / 5) + '만 원'); };
        S.set();
      },
      play: async S => {
        const W = S.q('.trk').offsetWidth;
        const mv = async (i, to, d) => { const v0 = S.r[i]; await S.drag((to - v0) / 100 * W, 0, d, t => { S.r[i] = v0 + (to - v0) * t; S.set(); }); };
        await S.to('.a'); await mv(0, 35, 800); await S.w(200);
        await S.to('.b'); await mv(1, 55, 800); await S.w(500);
        S.hide();
      },
      live: S => {
        const trk = S.q('.trk');
        let k = 0;
        S.q('.scr').style.touchAction = 'none';
        S.grab('.scr', (x, y, ph) => {
          const r = trk.getBoundingClientRect(), R = S.root.getBoundingClientRect();
          const v = Math.max(0, Math.min(100, (x - (r.left - R.left)) / r.width * 100));
          if (ph === 'down') k = Math.abs(v - S.r[0]) <= Math.abs(v - S.r[1]) ? 0 : 1;
          S.r[k] = k === 0 ? Math.min(v, S.r[1] - 5) : Math.max(v, S.r[0] + 5);
          S.set();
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
    rel: ['slider', 'step-indicator', 'disabled'],
    parts: [
      ['.mi', 'Decrement button', '빼기 버튼', 0, 0],
      ['.n', 'Value', '수량', .5, 0],
      ['.pl', 'Increment button', '더하기 버튼', 1, 0],
    ],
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
    id: 'date-picker', ko: '데이트 피커', en: 'Date Picker',
    ai: 'Date picker',
    desc: '달력을 펼쳐 날짜를 고르는 입력',
    aka: ['날짜 선택기', '캘린더 피커', '달력 선택', 'Date Picker'],
    find: '달력 날짜 고르기 캘린더 팝업 예약 날짜 선택',
    more: '날짜 칸을 누르면 달력이 열려요. 날짜를 누르면 칸에 들어가요. 시작일과 종료일을 함께 고르면 date range picker라고 해요.',
    ask: '예약 날짜 칸을 누르면 date picker를 열어 줘. 오늘 이전 날짜는 흐리게 하고 고를 수 없게 해 줘.',
    rel: ['wheel-picker', 'select', 'popover'],
    parts: [
      ['.dp', 'Date input', '날짜 입력칸', 1, 0],
      ['.cal', 'Calendar', '달력', 1, 0],
      ['.cal .t3', 'Month navigation', '월 이동', .5, 0],
      ['.td', 'Today', '오늘', 1, 0],
    ],
    demo: {
      html: '<div class="scr" style="height:186px">' + lab('체크인 날짜') + '<div class="fld dp">' + I.cal + '<span class="vl ph">날짜 선택</span></div><div class="cal"><div class="between t3"><span>' + I.chevL + '</span>2026년 12월<span>' + I.chevR + '</span></div><div class="g"></div></div></div>',
      css: BASE + '$ .dp .ic{width:14px;height:14px;color:var(--mut)}$ .vl.v{color:var(--ink);font-weight:600}' +
        '$ .cal{position:absolute;left:14px;right:14px;top:70px;background:#fff;border-radius:12px;padding:8px;box-shadow:0 10px 26px rgba(0,0,0,.16),0 0 0 1px rgba(0,0,0,.04);opacity:0;transform:translateY(-6px);transition:all .2s}$ .cal.on{opacity:1;transform:none}' +
        '$ .cal .t3{font-size:11px}$ .cal .t3 .ic{width:12px;height:12px}' +
        '$ .g{display:grid;grid-template-columns:repeat(7,1fr);gap:1px;margin-top:4px;text-align:center;font-size:9px}$ .g span{height:15px;line-height:15px;border-radius:5px;transition:all .15s}$ .g .ps{color:#c4cad1}$ .g .sel{background:var(--b);color:#fff;font-weight:700}$ .g .td{color:var(--b);font-weight:800}',
      init: S => {
        let h = '';
        for (let i = 0; i < 2; i++) h += '<span></span>';
        for (let d = 1; d <= 28; d++) h += '<span class="' + (d < 4 ? 'ps' : d === 4 ? 'td' : '') + '" data-d="' + d + '">' + d + '</span>';
        S.q('.g').innerHTML = h;
      },
      play: async S => {
        await S.tap('.dp');
        S.on('.dp'); S.on('.cal');
        await S.w(500);
        await S.tap('[data-d="18"]');
        S.on('[data-d="18"]', 'sel');
        await S.w(350);
        S.txt('.vl', '2026. 12. 18 (금)'); S.off('.vl', 'ph'); S.on('.vl', 'v');
        S.off('.cal'); S.off('.dp');
        await S.w(900); S.hide();
      },
      live: S => {
        const W = ['일', '월', '화', '수', '목', '금', '토'];
        S.onTap('.dp', () => { S.tg('.dp'); S.tg('.cal'); });
        S.onTap('.g [data-d]', d => {
          if (d.classList.contains('ps')) return;
          S.off('.g span', 'sel'); d.classList.add('sel');
          const n = +d.dataset.d;
          S.txt('.vl', '2026. 12. ' + String(n).padStart(2, '0') + ' (' + W[(n + 1) % 7] + ')'); S.off('.vl', 'ph'); S.on('.vl', 'v');
          setTimeout(() => { S.off('.cal'); S.off('.dp'); }, 200);
        });
        S.root.addEventListener('click', () => { S.off('.cal'); S.off('.dp'); });
      },
    },
  });

  T(N, {
    id: 'wheel-picker', ko: '휠 피커', en: 'Wheel Picker',
    ai: 'Wheel picker',
    desc: '돌림판처럼 위아래로 굴려 값을 고르는 선택기',
    aka: ['드럼 피커', '스크롤 피커', '룰렛 피커', 'iOS 피커', '타임 피커'],
    find: '돌려서 고르는 위아래 굴리기 시간 선택 아이폰 알람 시간 룰렛',
    more: '여러 열을 위아래로 굴려 가운데 줄의 값을 골라요. iOS 알람 시간 설정이 대표적이에요. 시간과 생년월일 입력에 많이 써요.',
    ask: '알람 시간 선택을 iOS 스타일 wheel picker로 바꿔 줘. 열은 오전/오후, 시, 분 세 개야.',
    rel: ['date-picker', 'select', 'bottom-sheet'],
    parts: [
      ['.band', 'Selection band', '고른 줄 표시', 1, .5],
      ['.cl:nth-of-type(2)', 'Wheel column', '돌아가는 열', .5, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="t3" style="text-align:center;margin-bottom:6px">알람 시간</div><div class="wp"><i class="band"></i><div class="cl"><div class="cv"></div></div><div class="cl"><div class="cv"></div></div><div class="cl"><div class="cv"></div></div></div></div>',
      css: '$ .wp{position:relative;display:flex;height:110px;overflow:hidden;-webkit-mask:linear-gradient(transparent,#000 30%,#000 70%,transparent);mask:linear-gradient(transparent,#000 30%,#000 70%,transparent)}' +
        '$ .band{position:absolute;left:0;right:0;top:44px;height:22px;background:var(--bg2);border-radius:7px}' +
        '$ .cl{flex:1;position:relative}$ .cv{position:absolute;left:0;right:0;top:44px}$ .cv span{display:block;height:22px;line-height:22px;text-align:center;font-size:14px;font-weight:600}',
      init: S => {
        const cols = [['오전', '오후'], Array.from({ length: 12 }, (_, i) => String(i + 1)), Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, '0'))];
        S.qa('.cv').forEach((c, i) => c.innerHTML = cols[i].map(v => '<span>' + v + '</span>').join(''));
        S.pos = [0, 6, 0];
        S.qa('.cv').forEach((c, i) => c.style.transform = 'translateY(' + (-22 * S.pos[i]) + 'px)');
      },
      play: async S => {
        const cv = S.qa('.cv');
        const roll = async (i, to, d) => {
          const p0 = S.pos[i];
          await S.to(S.qa('.cl')[i]);
          await S.drag(0, (p0 - to) * 8, d, t => { const p = p0 + (to - p0) * t; cv[i].style.transform = 'translateY(' + (-22 * p) + 'px)'; }, 'out');
          S.pos[i] = to;
        };
        await roll(1, 2, 900);
        await roll(2, 6, 900);
        await roll(0, 1, 500);
        await S.w(500); S.hide();
      },
      live: S => {
        const cv = S.qa('.cv'), max = [1, 11, 11];
        S.qa('.cl').forEach((cl, i) => {
          let p0 = 0, y0 = 0;
          cl.style.touchAction = 'none'; cl.style.cursor = 'ns-resize';
          const put = p => { cv[i].style.transform = 'translateY(' + (-22 * p) + 'px)'; };
          S.grab(cl, (x, y, ph) => {
            if (ph === 'down') { p0 = S.pos[i]; y0 = y; cv[i].style.transition = 'none'; return; }
            const p = Math.max(0, Math.min(max[i], p0 - (y - y0) / 22));
            put(p);
            if (ph === 'up') { S.pos[i] = Math.round(p); cv[i].style.transition = 'transform .2s'; put(S.pos[i]); }
          });
          S.wheel(cl, e => { S.pos[i] = Math.max(0, Math.min(max[i], S.pos[i] + Math.sign(e.deltaY))); cv[i].style.transition = 'transform .15s'; put(S.pos[i]); });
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
      ['.dz', 'Dropzone', '파일 놓는 영역', 1, 0],
      ['.fi', 'File item', '올린 파일', 1, 0],
      ['.pb', 'Progress bar', '진행 막대', .5, 1],
    ],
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

  T(N, {
    id: 'tag-input', ko: '태그 입력', en: 'Tag Input / Chip Input',
    ai: 'Tag input',
    desc: '입력한 단어가 엔터를 치면 칩으로 바뀌는 입력칸',
    aka: ['칩 입력', '해시태그 입력', '토큰 필드', '멀티 셀렉트 입력'],
    find: '엔터 치면 태그로 변함 해시태그 여러 키워드 입력 x 눌러 삭제',
    more: '단어를 입력하고 Enter를 누르면 칩으로 바뀌어요. 한 칸에 여러 값을 받아요. 칩의 X를 누르면 지워져요.',
    ask: '게시글 태그 입력칸을 tag input으로 바꿔 줘. 단어를 입력하고 Enter를 누르면 칩으로 바꿔 줘. 칩의 X를 누르면 지워 줘.',
    rel: ['chip', 'text-field', 'autocomplete'],
    parts: [
      ['.ti', 'Tag input', '태그 입력칸', 1, 0],
      ['.c', 'Tag chip', '태그', 0, 0],
      ['.c i', 'Remove button', '지우기 버튼', 1, 0],
    ],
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
    id: 'rating', ko: '별점', en: 'Rating / Star Rating',
    ai: 'Star rating',
    desc: '별 개수로 점수를 매기는 입력',
    aka: ['별점 입력', '스타 레이팅', '평점'],
    find: '별 다섯개 점수 매기기 리뷰 별 평가',
    more: '보통 별 5개로 점수를 매겨요. 마우스를 올리면 그 위치까지 별이 미리 채워져요. 누르면 점수가 정해져요.',
    ask: '리뷰 작성에 star rating 입력을 넣어 줘. 마우스를 올린 위치까지 별을 미리 채워 줘. 점수에 맞는 문구(‘별로예요’~‘최고예요’)도 보여 줘.',
    rel: ['slider', 'toggle-button'],
    parts: [
      ['.st .ic:nth-child(1)', 'Star', '별', 0, 0],
      ['.st', 'Rating control', '별점 막대', 1, 0],
      ['.lb2', 'Rating label', '점수 설명', 1, .5],
    ],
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
    id: 'color-picker', ko: '컬러 피커', en: 'Color Picker / Swatch',
    ai: 'Color swatch picker',
    desc: '색상 견본을 눌러 색을 고르는 입력',
    aka: ['색상 선택기', '스와치', '색상 칩', '컬러 칩'],
    find: '색 고르기 동그라미 색깔 선택 상품 색상 옵션',
    more: '정해 둔 색 견본(swatch) 중 하나를 골라요. 고른 색은 바깥 링으로 표시해요. 색을 자유롭게 고르는 판도 color picker라고 해요.',
    ask: '상품 색상 선택을 동그란 color swatch picker로 바꿔 줘. 선택된 색은 바깥 링으로 표시해 줘.',
    rel: ['radio', 'chip'],
    parts: [
      ['.sw2 i:nth-child(2)', 'Color swatch', '색 견본', .5, 0],
      ['.sw2 i.on', 'Selected swatch', '고른 색', 0, 0],
      ['.pv', 'Preview', '미리보기', 1, 0],
      ['.nm2', 'Color name', '색 이름', 1, 0],
    ],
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
    id: 'password-toggle', ko: '비밀번호 보기 토글', en: 'Password Visibility Toggle',
    ai: 'Password visibility toggle',
    desc: '눈 아이콘을 눌러 가려진 비밀번호를 보였다 숨김',
    aka: ['비밀번호 표시', '눈 아이콘', '마스킹 해제', 'Show Password'],
    find: '눈 모양 아이콘 비밀번호 보이기 점으로 가려진 글자 마스킹',
    more: '비밀번호는 기본으로 ●●●로 가려져요. 오른쪽 눈 아이콘을 누르면 글자가 보여요. 다시 누르면 다시 가려져요.',
    ask: '비밀번호 입력칸 오른쪽에 password visibility toggle(눈 아이콘)을 넣어 줘.',
    rel: ['text-field', 'helper-text'],
    parts: [
      ['.fld', 'Password field', '비밀번호 칸', 0, 0],
      ['.ey', 'Visibility toggle', '보기 버튼', 1, 0],
    ],
    demo: {
      html: '<div class="scr">' + lab('비밀번호') + '<div class="fld on"><span class="tx"></span><span class="ey">' + I.eye + '</span></div></div>',
      css: BASE + '$ .tx{flex:1;letter-spacing:.08em;font-weight:600}$ .ey{color:var(--mut);display:grid;place-items:center;width:26px;height:26px;border-radius:7px;transition:transform .12s}',
      init: S => { S.txt('.tx', '●●●●●●●●'); },
      play: async S => {
        await S.w(500);
        await S.tap('.ey');
        S.txt('.tx', 'sky2026!'); S.q('.ey').innerHTML = I.eyeOff;
        await S.w(1300);
        await S.tap('.ey');
        S.txt('.tx', '●●●●●●●●'); S.q('.ey').innerHTML = I.eye;
        await S.w(500); S.hide();
      },
      live: S => {
        const inp = S.input('.fld', '.tx', { type: 'password', keep: true });
        inp.value = 'sky2026!';
        S.onTap('.ey', e => { const show = inp.type === 'password'; inp.type = show ? 'text' : 'password'; e.innerHTML = show ? I.eyeOff : I.eye; });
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
    rel: ['input-mask', 'text-field', 'validation'],
    parts: [
      ['.ot i:nth-child(1)', 'Digit box', '숫자 칸', 0, 0],
      ['.ot i.cur', 'Active box', '지금 입력할 칸', 1, 0],
      ['.ok2', 'Success message', '완료 문구', 1, .5],
    ],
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
    id: 'validation', ko: '유효성 검사 메시지', en: 'Inline Validation / Error Message',
    ai: 'Inline validation error',
    desc: '입력값이 규칙에 맞지 않을 때 칸 아래에 뜨는 빨간 안내',
    aka: ['에러 메시지', '인라인 에러', '밸리데이션', '경고 문구', '오류 표시'],
    find: '빨간 글씨 빨간 테두리 잘못 입력 형식 오류 입력 에러 표시',
    more: '입력값이 규칙에 맞지 않으면 칸 테두리가 빨갛게 바뀌어요. 칸 아래에 무엇이 틀렸는지 보여 줘요. 맞으면 초록 체크로 바꾸기도 해요.',
    ask: '이메일 칸에 inline validation error를 넣어 줘. 칸에서 focus가 빠질 때 형식을 검사해 줘. 틀리면 테두리를 빨갛게 하고 아래에 ‘올바른 이메일 형식이 아니에요’를 보여 줘.',
    rel: ['helper-text', 'text-field', 'shake'],
    parts: [
      ['.fld', 'Input field', '입력칸', 1, 0],
      ['.msg', 'Validation message', '검사 결과 문구', 1, .5],
    ],
    demo: {
      html: '<div class="scr">' + lab('이메일') + '<div class="fld"><span class="tx"></span></div><div class="msg"></div></div>',
      css: BASE + '$ .msg.e{color:var(--red)}$ .msg.g{color:var(--grn)}',
      play: async S => {
        await S.tap('.fld');
        S.on('.fld'); S.on('.tx', 'caret');
        await S.type('.tx', 'mina@mail', 110);
        await S.w(200);
        S.off('.fld'); S.on('.fld', 'err'); S.txt('.msg', '올바른 이메일 형식이 아니에요'); S.on('.msg', 'e');
        await S.w(1300);
        await S.type('.tx', '.com', 120);
        S.off('.fld', 'err'); S.on('.fld'); S.off('.msg', 'e'); S.on('.msg', 'g'); S.txt('.msg', '✓ 사용할 수 있는 이메일이에요');
        await S.w(1000);
        S.off('.tx', 'caret'); S.hide();
      },
      live: S => {
        const check = v => {
          const ok = /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v);
          S.q('.fld').classList.toggle('err', !!v && !ok);
          S.q('.msg').className = 'msg ' + (!v ? '' : ok ? 'g' : 'e');
          S.txt('.msg', !v ? '' : ok ? '✓ 사용할 수 있는 이메일이에요' : '올바른 이메일 형식이 아니에요');
        };
        S.input('.fld', '.tx', { type: 'email', ph: '이메일 입력', on: check });
      },
    },
  });

  T(N, {
    id: 'helper-text', ko: '헬퍼 텍스트', en: 'Helper Text',
    ai: 'Helper text',
    desc: '입력칸 아래에 작게 붙는 도움말 문구',
    aka: ['도움말 문구', '보조 텍스트', '가이드 문구', '안내 문구', '힌트 텍스트'],
    find: '칸 아래 작은 회색 글씨 입력 규칙 설명 비밀번호 조건',
    more: '입력칸 아래의 작은 도움말이에요. 형식과 규칙을 미리 알려 줘요. 입력 중에도 사라지지 않아요.',
    ask: '비밀번호 칸 아래에 helper text로 조건을 보여 줘. 조건은 ‘영문, 숫자, 8자 이상’이야. 조건을 만족한 항목은 초록 체크로 바꿔 줘.',
    rel: ['validation', 'placeholder', 'char-counter'],
    parts: [
      ['.fld', 'Input field', '입력칸', 1, 0],
      ['.hp', 'Helper text', '도움말', 1, .5],
      ['.hp [data-k=l]', 'Rule check', '조건 표시', 1, 0],
    ],
    demo: {
      html: '<div class="scr">' + lab('새 비밀번호') + '<div class="fld on"><span class="tx caret"></span></div><div class="hp"><span data-k="a">' + I.check + '영문</span><span data-k="n">' + I.check + '숫자</span><span data-k="l">' + I.check + '8자 이상</span></div></div>',
      css: BASE + '$ .tx{letter-spacing:.1em}$ .hp{display:flex;gap:10px;margin-top:6px;font-size:10.5px;color:var(--mut);font-weight:600}$ .hp span{display:flex;align-items:center;gap:2px;transition:color .2s}$ .hp .ic{width:11px;height:11px;stroke-width:3}$ .hp span.on{color:var(--grn)}',
      play: async S => {
        const pw = 'sunny2026';
        let v = '';
        for (const ch of pw) {
          v += ch; S.txt('.tx', '●'.repeat(v.length));
          S.q('[data-k=a]').classList.toggle('on', /[a-z]/.test(v));
          S.q('[data-k=n]').classList.toggle('on', /\d/.test(v));
          S.q('[data-k=l]').classList.toggle('on', v.length >= 8);
          await S.w(200);
        }
        await S.w(900);
      },
      live: S => {
        S.input('.fld', '.tx', { type: 'password', keep: true, ph: '비밀번호 입력', on: v => {
          S.q('[data-k=a]').classList.toggle('on', /[a-z]/i.test(v));
          S.q('[data-k=n]').classList.toggle('on', /\d/.test(v));
          S.q('[data-k=l]').classList.toggle('on', v.length >= 8);
        } });
      },
    },
  });

  T(N, {
    id: 'char-counter', ko: '글자 수 카운터', en: 'Character Counter',
    ai: 'Character counter',
    desc: '입력한 글자 수와 최대 글자 수를 함께 보여 줌',
    aka: ['글자 수 제한 표시', '카운터', '문자 수 표시', '0/100'],
    find: '글자수 0/50 숫자 세기 남은 글자 최대 글자 제한',
    more: '‘12/50’처럼 현재 글자 수와 최대 글자 수를 보여 줘요. 보통 칸 오른쪽 아래에 있어요. 최대를 넘으면 빨간색으로 바뀌어요.',
    ask: '자기소개 입력칸 오른쪽 아래에 character counter(‘현재/50’)를 넣어 줘. 50자를 넘으면 숫자를 빨간색으로 해 줘.',
    rel: ['textarea', 'helper-text'],
    parts: [
      ['.ta', 'Textarea', '입력칸', 1, 0],
      ['.cc', 'Character counter', '글자 수', 1, 1],
    ],
    demo: {
      html: '<div class="scr">' + lab('한 줄 소개') + '<div class="ta"><span class="tx caret"></span></div><div class="cc"><b class="n">0</b>/40</div></div>',
      css: BASE + '$ .ta{min-height:40px;border-radius:10px;padding:9px 10px;box-shadow:inset 0 0 0 1.5px var(--b);line-height:1.5}$ .ta.err{box-shadow:inset 0 0 0 1.5px var(--red)}' +
        '$ .cc{text-align:right;font-size:10.5px;color:var(--mut);margin-top:4px}$ .cc b{color:var(--ink)}$ .cc.err b{color:var(--red)}',
      play: async S => {
        const s = '좋은 사람들과 맛있는 음식을 나누는 걸 좋아해요. 주말엔 등산!';
        for (const ch of s) {
          S.q('.tx').textContent += ch;
          const n = S.q('.tx').textContent.length;
          S.txt('.n', n);
          S.q('.cc').classList.toggle('err', n > 40); S.q('.ta').classList.toggle('err', n > 40);
          await S.w(70);
        }
        await S.w(1200);
      },
      live: S => {
        S.input('.ta', '.tx', { area: true, ph: '한 줄 소개', on: v => {
          S.txt('.n', v.length);
          S.q('.cc').classList.toggle('err', v.length > 40); S.q('.ta').classList.toggle('err', v.length > 40);
        } });
        S.txt('.n', 0); S.off('.cc', 'err'); S.off('.ta', 'err');
      },
    },
  });

  T(N, {
    id: 'input-mask', ko: '입력 마스크', en: 'Input Mask',
    ai: 'Input mask',
    desc: '숫자만 쳐도 하이픈·쉼표 같은 형식이 자동으로 붙음',
    aka: ['자동 하이픈', '자동 포맷', '포맷팅 입력', '마스킹 입력'],
    find: '전화번호 하이픈 자동 숫자 쉼표 자동 카드번호 띄어쓰기 형식 자동',
    more: '입력하는 동안 형식을 자동으로 맞춰요. 예: 전화번호 010-1234-5678, 금액 1,000,000. 비밀번호를 ●로 가리는 것과는 다른 뜻이에요.',
    ask: '휴대폰 번호 칸에 input mask를 넣어 줘. 숫자만 입력해도 010-1234-5678 형식으로 하이픈을 넣어 줘.',
    rel: ['text-field', 'otp'],
    parts: [
      ['.fld', 'Masked input', '형식이 정해진 입력칸', 1, 0],
      ['.m2', 'Number input with separator', '천 단위 쉼표 입력칸', 1, 0],
    ],
    demo: {
      html: '<div class="scr">' + lab('휴대폰 번호') + '<div class="fld on"><span class="tx caret"></span></div>' + lab('<span style="display:block;margin-top:10px">송금액</span>') + '<div class="fld m2"><span class="tx2"></span><span class="mut" style="margin-left:auto">원</span></div></div>',
      css: BASE + '$ .tx,$ .tx2{font-weight:600;font-variant-numeric:tabular-nums}',
      play: async S => {
        const d = '01012345678';
        let v = '';
        const fmt = s => s.length < 4 ? s : s.length < 8 ? s.slice(0, 3) + '-' + s.slice(3) : s.slice(0, 3) + '-' + s.slice(3, 7) + '-' + s.slice(7);
        for (const c of d) { v += c; S.txt('.tx', fmt(v)); await S.w(140); }
        await S.w(300);
        S.off('.fld'); S.off('.tx', 'caret'); S.on('.m2'); S.on('.tx2', 'caret');
        v = '';
        for (const c of '1500000') { v += c; S.txt('.tx2', Number(v).toLocaleString()); await S.w(150); }
        await S.w(1000);
      },
      live: S => {
        const fmt = s => s.length < 4 ? s : s.length < 8 ? s.slice(0, 3) + '-' + s.slice(3) : s.slice(0, 3) + '-' + s.slice(3, 7) + '-' + s.slice(7);
        S.off('.fld');
        S.input(S.qa('.fld')[0], '.tx', { ph: '010-0000-0000', on: (v, inp) => { inp.value = fmt(v.replace(/\D/g, '').slice(0, 11)); } }).inputMode = 'numeric';
        S.input('.m2', '.tx2', { ph: '0', on: (v, inp) => { const d = v.replace(/\D/g, '').slice(0, 10); inp.value = d ? Number(d).toLocaleString() : ''; } }).inputMode = 'numeric';
        S.q('.m2 .lv-in').style.textAlign = 'right';
      },
    },
  });

  T(N, {
    id: 'focus-ring', ko: '포커스 링', en: 'Focus Ring',
    ai: 'Focus ring',
    desc: '키보드로 이동할 때 지금 선택된 요소를 감싸는 테두리',
    aka: ['포커스 표시', '포커스 아웃라인', '포커스 상태', 'Focus Indicator'],
    find: '탭 키 누르면 테두리 이동 키보드 이동 강조 테두리 접근성 파란 테두리',
    more: 'Tab 키로 이동할 때 선택된 요소를 감싸는 테두리예요. 접근성에 꼭 필요해요. 지우지 말고 색과 두께만 바꿔요.',
    ask: '버튼과 입력칸에 focus ring을 넣어 줘. 키보드로 이동할 때만 보이게 해 줘(:focus-visible). 파란색 2px 테두리를 2px 띄워서 그려 줘.',
    rel: ['text-field', 'button', 'disabled'],
    parts: [
      ['.fr', 'Focus ring', '포커스 테두리', 1, 0, S => S.qa('.f1')[0].classList.add('fr')],
      ['.kk kbd', 'Tab key', 'Tab 키', 0, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="fld f1">이름</div><div class="hstack mt8"><span class="ck"></span><span class="sm">로그인 유지</span></div><div class="hstack mt8"><button class="btn f3">로그인</button><button class="btn out f4">취소</button></div><div class="kk"><kbd>Tab ⇥</kbd></div></div>',
      css: '$ .fld{color:var(--mut)}$ .ck{width:16px;height:16px;border-radius:4px;box-shadow:inset 0 0 0 1.8px #c4cad1}' +
        '$ .fr{outline:2.5px solid var(--b);outline-offset:2px;transition:outline-offset .15s}' +
        '$ .kk{position:absolute;right:12px;bottom:12px}$ kbd{font:700 10px/1 inherit;background:#fff;border-radius:6px;padding:5px 8px;box-shadow:0 2px 0 #c9ced6,0 0 0 1px #d1d6db;display:inline-block;transition:transform .08s}$ kbd.p{transform:translateY(2px);box-shadow:0 0 0 #c9ced6,0 0 0 1px #d1d6db}',
      play: async S => {
        const els = ['.f1', '.ck', '.f3', '.f4'];
        for (const e of els) {
          S.on('kbd', 'p'); await S.w(120); S.off('kbd', 'p');
          S.off('.fr', 'fr'); S.qa('.f1,.ck,.f3,.f4').forEach(x => x.classList.remove('fr'));
          S.on(e, 'fr');
          await S.w(700);
        }
        S.qa('.f1,.ck,.f3,.f4').forEach(x => x.classList.remove('fr'));
      },
      live: S => {
        const els = S.qa('.f1, .ck, .f3, .f4');
        els.forEach(e => {
          e.tabIndex = 0; e.style.outline = 'none';
          e.addEventListener('focus', () => { els.forEach(x => x.classList.remove('fr')); e.classList.add('fr'); });
          e.addEventListener('blur', () => e.classList.remove('fr'));
        });
        S.root.addEventListener('keydown', e => { if (e.key === 'Tab') { S.on('kbd', 'p'); setTimeout(() => S.off('kbd', 'p'), 120); } });
        els[0].focus({ preventScroll: true });
      },
    },
  });

  T(N, {
    id: 'disabled', ko: '비활성 상태', en: 'Disabled State',
    ai: 'Disabled state',
    desc: '조건이 안 맞아 지금은 누를 수 없게 흐려진 상태',
    aka: ['디세이블드', '비활성화', '딤드 버튼', '회색 버튼', '잠긴 버튼'],
    find: '회색 버튼 못 누르는 버튼 흐린 버튼 입력하면 활성화 버튼 파래짐',
    more: '지금은 누를 수 없어서 흐리게 보이는 상태예요. 필수 입력을 다 채우기 전까지 ‘다음’ 버튼을 회색으로 두는 경우가 흔해요. 왜 누를 수 없는지 안내를 함께 두면 좋아요.',
    ask: '‘다음’ 버튼을 이름과 전화번호를 모두 입력하기 전까지 disabled state(회색)로 둬. 다 입력하면 파란색으로 활성화해 줘.',
    rel: ['button', 'validation', 'sticky-cta'],
    parts: [
      ['.nx', 'Disabled button', '누를 수 없는 버튼', 1, 0],
      ['.a1', 'Required field', '꼭 채울 칸', 1, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="fld a1"><span class="tx t1x"></span><span class="ph">이름</span></div><div class="fld a2 mt8"><span class="tx t2x"></span><span class="ph">전화번호</span></div><button class="btn full mt12 nx dis">다음</button></div>',
      css: '$ .tx:not(:empty)+.ph{display:none}$ .nx{transition:background .3s,color .3s}$ .nx.dis{background:#e5e8eb;color:#b0b8c1}',
      play: async S => {
        await S.tap('.nx', { nopress: true });
        await S.w(300);
        await S.tap('.a1'); S.on('.a1');
        await S.type('.t1x', '이도윤', 140);
        S.off('.a1');
        await S.tap('.a2'); S.on('.a2');
        await S.type('.t2x', '010-5555-1234', 70);
        S.off('.a2');
        await S.w(200);
        S.off('.nx', 'dis');
        await S.w(500);
        await S.tap('.nx');
        await S.w(500); S.hide();
      },
      live: S => {
        const sync = () => S.q('.nx').classList.toggle('dis', !(a.value.trim() && b.value.trim()));
        const a = S.input('.a1', '.t1x', { on: sync }), b = S.input('.a2', '.t2x', { on: sync });
        S.pressable('.nx');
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
    rel: ['chip', 'segmented', 'range-slider', 'checkbox'],
    parts: [
      ['.chip[data-f=a]', 'Filter chip', '필터 칩', 1, 0],
      ['.chip[data-f=f]', 'Filter settings', '필터 설정', 0, 0],
      ['.cn', 'Result count', '결과 수', 1, .5],
    ],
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
    id: 'choice-cards', ko: '선택 카드', en: 'Choice Cards / Radio Cards',
    ai: 'Radio cards (choice cards)',
    desc: '라디오 버튼 대신 큰 카드 중 하나를 눌러 고르는 선택지',
    aka: ['카드형 라디오', '옵션 카드', '선택 타일', 'Selectable Cards', 'Option Cards'],
    find: '카드 눌러서 하나 고르기 요금제 선택 상자 테두리 파랗게 큰 선택지 라디오 대신 카드',
    more: '선택지마다 설명이 길 때 써요. 카드 전체가 눌러지는 영역이에요. 고른 카드는 테두리와 체크 표시로 구분해요. 동작은 radio button과 같아요. 한 번에 하나만 고를 수 있어요.',
    ask: '배송 방법 선택을 radio cards로 바꿔 줘. 카드마다 이름, 도착일, 가격을 넣어 줘. 고른 카드는 파란 테두리와 오른쪽 위 체크 표시로 보여 줘.',
    rel: ['radio', 'card', 'pricing-table', 'segmented'],
    parts: [
      ['.cc2:nth-child(2)', 'Card option', '카드 선택지', 1, 0],
      ['.cc2.on .rd', 'Selection indicator', '선택 표시', 1, 0],
      ['.cc2:nth-child(2) b', 'Title', '제목', 0, 0],
      ['.cc2:nth-child(2) span', 'Description', '설명', 0, 1],
    ],
    demo: {
      html: '<div class="scr"><div class="t1">배송 방법</div><div class="cl mt8">' +
        [['일반 배송', '3일 후 도착 · 무료'], ['빠른 배송', '내일 도착 · 3,000원'], ['새벽 배송', '내일 7시 전 · 5,000원']].map((c, i) => '<div class="cc2' + (i === 0 ? ' on' : '') + '"><div><b>' + c[0] + '</b><span>' + c[1] + '</span></div><i class="rd"></i></div>').join('') + '</div></div>',
      css: '$ .cl{display:flex;flex-direction:column;gap:6px}$ .cc2{display:flex;justify-content:space-between;align-items:center;padding:9px 11px;border-radius:10px;box-shadow:inset 0 0 0 1.5px var(--ln);transition:box-shadow .2s,background .2s}' +
        '$ .cc2 div{display:flex;flex-direction:column;gap:1px}$ .cc2 b{font-size:12px}$ .cc2 span{font-size:10px;color:var(--mut)}$ .cc2.on{box-shadow:inset 0 0 0 2px var(--b);background:#f5f9ff}' +
        '$ .rd{width:16px;height:16px;border-radius:50%;box-shadow:inset 0 0 0 1.5px #c4cad1;transition:all .2s;flex:none}$ .cc2.on .rd{box-shadow:inset 0 0 0 5px var(--b)}',
      play: async S => {
        for (const n of [2, 3, 1]) {
          const s = '.cc2:nth-child(' + n + ')';
          await S.tap(s); S.off('.cc2'); S.on(s);
          await S.w(700);
        }
        S.hide();
      },
      live: S => {
        S.qa('.cc2').forEach(c => { c.style.cursor = 'pointer'; c.addEventListener('click', () => { S.off('.cc2'); c.classList.add('on'); }); });
      },
    },
  });

  T(N, {
    id: 'multi-select', ko: '다중 선택 드롭다운', en: 'Multi-select',
    ai: 'Multi-select dropdown',
    desc: '목록을 열어 여러 항목에 체크하면 입력칸에 칩으로 쌓이는 선택 상자',
    aka: ['멀티 셀렉트', '다중 선택', '체크박스 드롭다운', 'Multiselect', 'Multi-select Combobox'],
    find: '여러개 고르는 드롭다운 체크해서 여러개 선택 선택한 것 칩으로 표시 2개 선택됨',
    more: 'select와 비슷하지만 여러 개를 고를 수 있어요. 목록 항목마다 checkbox가 있어요. 고른 값은 입력칸에 chip으로 쌓이거나 ‘2개 선택됨’처럼 개수로 보여요. 자유롭게 새 값을 입력하는 tag input과 달리 정해진 목록에서만 골라요.',
    ask: '담당 부서 선택을 multi-select dropdown으로 바꿔 줘. 목록 항목마다 checkbox를 넣어 줘. 고른 부서는 입력칸 안에 x가 있는 chip으로 보여 줘.',
    rel: ['select', 'tag-input', 'checkbox', 'filter-chip'],
    parts: [
      ['.fld', 'Field', '입력칸', 1, 0],
      ['.fld .chip', 'Selected chip', '고른 값', .5, 0, S => { const vs = S.q('.vs'), h = vs.innerHTML; vs.innerHTML = '<span class="chip">디자인<i>×</i></span><span class="chip">개발<i>×</i></span>'; return () => { vs.innerHTML = h; }; }],
      ['.ms .op:nth-child(2) .cb', 'Checkbox', '체크박스', 0, 0],
      ['.ms', 'Option list', '선택 목록', 1, 0],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="height:186px"><div class="t2">담당 부서</div><div class="fld mt4"><span class="vs"><span class="ph">부서 선택</span></span>' + I.chevD + '</div>' +
        '<div class="ms">' + ['디자인', '개발', '마케팅', '영업'].map(o => '<div class="op"><i class="cb">' + I.check + '</i>' + o + '</div>').join('') + '</div></div>',
      css: '$ .fld{height:auto;min-height:34px;padding:4px 8px;flex-wrap:nowrap}$ .vs{flex:1;display:flex;gap:4px;flex-wrap:wrap;align-items:center;min-width:0}$ .vs .ph{font-size:11.5px}$ .fld>.ic{width:13px;height:13px;color:var(--mut)}' +
        '$ .chip{height:22px;padding:0 6px 0 8px;font-size:10px;background:#fff;box-shadow:inset 0 0 0 1px var(--ln);color:var(--ink)}$ .chip i{font-style:normal;color:var(--mut);margin-left:2px}' +
        '$ .ms{position:absolute;left:14px;right:14px;top:78px;background:#fff;border-radius:10px;box-shadow:0 6px 20px rgba(20,30,60,.18);padding:4px;opacity:0;transition:opacity .15s;pointer-events:none}$ .ms.on{opacity:1;pointer-events:auto}' +
        '$ .op{display:flex;align-items:center;gap:8px;padding:5px 8px;border-radius:6px;font-size:11px;font-weight:600}$ .cb{width:14px;height:14px;border-radius:4px;box-shadow:inset 0 0 0 1.5px #c4cad1;display:grid;place-items:center;color:#fff;transition:all .15s}$ .cb .ic{width:10px;height:10px;opacity:0}$ .op.on .cb{background:var(--b);box-shadow:none}$ .op.on .cb .ic{opacity:1}',
      play: async S => {
        const sync = () => {
          const v = S.qa('.op.on').map(o => o.textContent);
          S.q('.vs').innerHTML = v.length ? v.map(x => '<span class="chip">' + x + '<i>×</i></span>').join('') : '<span class="ph">부서 선택</span>';
        };
        await S.tap('.fld'); S.on('.fld'); S.on('.ms');
        for (const n of [1, 2, 4]) { await S.tap('.op:nth-child(' + n + ')'); S.tg('.op:nth-child(' + n + ')'); sync(); await S.w(250); }
        await S.w(400);
        await S.tap('.op:nth-child(2)'); S.tg('.op:nth-child(2)'); sync();
        await S.w(500);
        await S.tap('.t2'); S.off('.ms'); S.off('.fld');
        await S.w(900); S.hide();
      },
      live: S => {
        const ms = S.q('.ms'), fld = S.q('.fld');
        const sync = () => {
          const v = S.qa('.op.on').map(o => o.textContent);
          S.q('.vs').innerHTML = v.length ? v.map(x => '<span class="chip">' + x + '<i data-x="' + x + '">×</i></span>').join('') : '<span class="ph">부서 선택</span>';
        };
        fld.style.cursor = 'pointer';
        fld.addEventListener('click', e => {
          e.stopPropagation();
          const x = e.target.dataset && e.target.dataset.x;
          if (x) { S.qa('.op').forEach(o => { if (o.textContent === x) o.classList.remove('on'); }); sync(); return; }
          ms.classList.toggle('on'); fld.classList.toggle('on');
        });
        S.qa('.op').forEach(o => { o.style.cursor = 'pointer'; o.addEventListener('click', e => { e.stopPropagation(); o.classList.toggle('on'); sync(); }); });
        S.root.addEventListener('click', () => { ms.classList.remove('on'); fld.classList.remove('on'); });
      },
    },
  });

  T(N, {
    id: 'time-field', ko: '시간 입력 필드', en: 'Time Field / Segmented Time Input',
    ai: 'Segmented time input',
    desc: '시·분·오전오후 칸을 하나씩 골라 숫자를 입력하거나 화살표로 바꾸는 입력칸',
    aka: ['시간 입력', '타임 필드', '시간 선택', 'Time Input', 'Time Field'],
    find: '시 분 칸 나뉜 시간 입력 숫자 위아래 화살표 오전 오후 입력칸',
    more: '한 칸 안에 시, 분, 오전/오후 칸이 나뉘어 있어요. 칸을 누르고 숫자를 치거나 위·아래 화살표 키로 바꿔요. 키보드 입력이 빠른 데스크톱에 맞아요. 모바일에서는 wheel picker를 많이 써요.',
    ask: '예약 시간 입력을 segmented time input으로 만들어 줘. 시, 분, 오전/오후 칸을 나눠 줘. 칸을 고르면 위·아래 화살표 키로 값을 바꾸게 해 줘. 분은 5분 단위야.',
    rel: ['wheel-picker', 'clock-dial', 'date-picker', 'input-mask'],
    parts: [
      ['.tf .sg:nth-child(1)', 'Hour segment', '시 칸', .5, -.9],
      ['.tf .sg:nth-child(3)', 'Minute segment', '분 칸', .5, -.9],
      ['.tf .sg:nth-child(4)', 'AM/PM segment', '오전·오후 칸', .5, -.9],
      ['.tf .ic', 'Clock icon', '시계 아이콘', .5, -.9],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr"><div class="t2">예약 시간</div><div class="tf mt4"><span class="sg">09</span><span class="cl2">:</span><span class="sg">30</span><span class="sg ap">오전</span>' + '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>' + '</div><div class="t2 mt8">↑ ↓ 키로 바꿀 수 있어요</div></div>',
      css: '$ .tf{display:flex;align-items:center;gap:1px;height:38px;padding:0 10px;border-radius:10px;box-shadow:inset 0 0 0 1.5px var(--ln);font-size:15px;font-weight:700;font-variant-numeric:tabular-nums;width:170px}' +
        '$ .tf .ic{margin-left:auto;width:15px;height:15px;color:var(--mut)}$ .sg{padding:2px 3px;border-radius:4px;transition:background .15s}$ .sg.ap{font-size:12px;margin-left:6px}$ .sg.on{background:var(--b);color:#fff}$ .cl2{color:var(--mut)}$ .tf.on{box-shadow:inset 0 0 0 1.5px var(--b)}',
      play: async S => {
        const set = (n, v) => S.txt('.sg:nth-child(' + n + ')', v);
        await S.tap('.sg:nth-child(1)'); S.on('.tf'); S.on('.sg:nth-child(1)');
        for (const v of ['10', '11']) { await S.w(380); set(1, v); }
        await S.w(300); await S.tap('.sg:nth-child(3)'); S.off('.sg'); S.on('.sg:nth-child(3)');
        for (const v of ['35', '40', '45']) { await S.w(320); set(3, v); }
        await S.w(300); await S.tap('.sg:nth-child(4)'); S.off('.sg'); S.on('.sg:nth-child(4)');
        await S.w(400); set(4, '오후');
        await S.w(900); S.off('.sg'); S.off('.tf');
        await S.w(400); set(1, '09'); set(3, '30'); set(4, '오전'); S.hide();
      },
      live: S => {
        const segs = S.qa('.sg'), tf = S.q('.tf');
        let cur = -1, typed = '';
        const lim = [[1, 12], null, [0, 55]];
        const pick = i => { cur = i; typed = ''; segs.forEach((s, j) => s.classList.toggle('on', j === i)); tf.classList.toggle('on', i >= 0); if (i >= 0) segs[i].focus(); };
        const step = d => {
          const s = segs[cur];
          if (cur === 2) { s.textContent = s.textContent === '오전' ? '오후' : '오전'; return; }
          const [lo, hi] = cur === 0 ? [1, 12] : [0, 55], inc = cur === 0 ? 1 : 5;
          let v = +s.textContent + d * inc; if (v > hi) v = lo; if (v < lo) v = hi;
          s.textContent = String(v).padStart(2, '0');
        };
        segs.forEach((s, i) => {
          s.tabIndex = 0; s.style.cursor = 'pointer'; s.style.outline = 'none';
          s.addEventListener('click', e => { e.stopPropagation(); pick(i); });
          s.addEventListener('keydown', e => {
            if (e.key === 'ArrowUp') { step(1); e.preventDefault(); }
            else if (e.key === 'ArrowDown') { step(-1); e.preventDefault(); }
            else if (e.key === 'ArrowRight' || e.key === 'Tab') { if (i < 2) { pick(i + 1); e.preventDefault(); } }
            else if (e.key === 'ArrowLeft') { if (i > 0) pick(i - 1); e.preventDefault(); }
            else if (/^\d$/.test(e.key) && i < 2) { typed = (typed + e.key).slice(-2); s.textContent = typed.padStart(2, '0'); }
          });
        });
        S.root.addEventListener('click', () => pick(-1));
      },
    },
  });

  T(N, {
    id: 'clock-dial', ko: '시계 다이얼', en: 'Clock Dial Time Picker',
    ai: 'Clock dial time picker',
    desc: '시계 모양 원판에서 바늘을 숫자로 끌어 시간을 고르는 선택기',
    aka: ['아날로그 시간 선택', '다이얼 피커', '시계형 피커', 'Analog Time Picker', 'Dial Picker'],
    find: '시계 모양 원 숫자 바늘 돌려서 시간 고르기 안드로이드 시간 선택 동그란 시계',
    more: '원판 둘레에 1~12가 있어요. 숫자를 누르거나 바늘을 끌어 시를 고르면 분 고르기로 넘어가요. Android의 Material 시간 선택기가 대표적이에요.',
    ask: '알람 시간 설정에 clock dial time picker를 써 줘. 시를 고르면 바로 분 다이얼로 바꿔 줘. 위에는 고른 시간을 크게 보여 줘.',
    rel: ['time-field', 'wheel-picker', 'date-picker'],
    parts: [
      ['.cd2 .hdx', 'Time display', '고른 시간', 1, 0],
      ['.dial', 'Dial face', '원판', .85, .1],
      ['.hand', 'Clock hand', '바늘', 1, 0],
      ['.dial .n.on', 'Selected value', '고른 숫자', 1, 0],
    ],
    demo: {
      html: '<div class="scr cd2" style="width:200px"><div class="hdx"><span class="hh2 on">7</span>:<span class="mm2">00</span></div><div class="dial"><i class="hand"></i><i class="ctr"></i></div></div>',
      css: '$ .hdx{text-align:center;font-size:22px;font-weight:800;font-variant-numeric:tabular-nums}$ .hdx span{padding:0 4px;border-radius:6px;color:var(--mut)}$ .hdx span.on{color:var(--b);background:var(--b2)}' +
        '$ .dial{position:relative;width:132px;height:132px;margin:8px auto 0;border-radius:50%;background:var(--bg2);touch-action:none}$ .n{position:absolute;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;display:grid;place-items:center;font-size:10.5px;font-weight:600;z-index:2;transition:background .15s,color .15s}$ .n.on{background:var(--b);color:#fff}' +
        '$ .hand{position:absolute;left:50%;top:50%;width:2px;height:50px;margin-left:-1px;background:var(--b);transform-origin:50% 0;z-index:1}$ .ctr{position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:var(--b)}',
      init: S => {
        const d = S.q('.dial');
        let h = '';
        for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2; h += '<span class="n" data-v="' + i + '" style="left:' + (66 + 50 * Math.sin(a)) + 'px;top:' + (66 - 50 * Math.cos(a)) + 'px">' + i + '</span>'; }
        d.insertAdjacentHTML('beforeend', h);
        S._dialSet = (v, mode) => {
          S.qa('.n').forEach(n => n.classList.toggle('on', +n.dataset.v === v));
          S.q('.hand').style.transform = 'rotate(' + (180 + v / 12 * 360) + 'deg)';
          if (mode === 'm') S.txt('.mm2', String(v === 12 ? 0 : v * 5).padStart(2, '0')); else S.txt('.hh2', v);
        };
        S._dialMode = m => {
          S.qa('.n').forEach(n => { n.textContent = m === 'm' ? String((+n.dataset.v % 12) * 5).padStart(2, '0') : n.dataset.v; });
          S.off('.hdx span'); S.on(m === 'm' ? '.mm2' : '.hh2');
        };
        S._dialSet(7, 'h');
      },
      play: async S => {
        await S.to('.n[data-v="7"]'); S.down();
        const a0 = 7, a1 = 10;
        await S.anim(700, t => {
          const v = a0 + (a1 - a0) * t, a = v / 12 * Math.PI * 2, R = S.pt('.dial');
          S._setPtr(R.x + 50 * Math.sin(a), R.y - 50 * Math.cos(a));
          S.q('.hand').style.transform = 'rotate(' + (180 + v / 12 * 360) + 'deg)';
        });
        S._dialSet(10, 'h'); S.down(false);
        await S.w(500); S._dialMode('m'); S._dialSet(12, 'm'); S.q('.n.on') && S.off('.n');
        await S.w(400);
        await S.tap('.n[data-v="6"]'); S._dialSet(6, 'm');
        await S.w(1100);
        S._dialMode('h'); S._dialSet(7, 'h'); S.txt('.mm2', '00'); S.hide();
      },
      live: S => {
        const d = S.q('.dial');
        let mode = 'h';
        const at = (x, y) => {
          const R = d.getBoundingClientRect(), RR = S.root.getBoundingClientRect();
          const cx = R.left - RR.left + R.width / 2, cy = R.top - RR.top + R.height / 2;
          let v = Math.round(Math.atan2(x - cx, cy - y) / (Math.PI * 2) * 12); if (v <= 0) v += 12;
          return v;
        };
        S.grab(d, (x, y, ph) => { S._dialSet(at(x, y), mode); if (ph === 'up' && mode === 'h') { mode = 'm'; S._dialMode('m'); S._dialSet(12, 'm'); S.off('.n'); } });
        S.q('.hh2').style.cursor = S.q('.mm2').style.cursor = 'pointer';
        S.q('.hh2').addEventListener('click', () => { mode = 'h'; S._dialMode('h'); S._dialSet(+S.q('.hh2').textContent, 'h'); });
        S.q('.mm2').addEventListener('click', () => { mode = 'm'; S._dialMode('m'); });
      },
    },
  });

  T(N, {
    id: 'sign-in-form', ko: '로그인 폼', en: 'Sign-in Form',
    ai: 'Sign-in form',
    desc: '이메일과 비밀번호, 소셜 로그인 버튼으로 이루어진 로그인 화면',
    aka: ['로그인 화면', '로그인 창', '로그인 페이지', 'Login Form', 'Sign In Page'],
    find: '이메일 비밀번호 로그인 버튼 구글로 계속하기 또는 회원가입 링크 로그인 화면',
    more: '보통 위에서 아래로 놓여요. 소셜 로그인 버튼, ‘또는’ 구분선, 이메일과 비밀번호 칸, 로그인 버튼, 비밀번호 찾기와 회원가입 링크예요. 비밀번호 칸에는 보기 버튼을 둬요.',
    ask: '로그인 화면을 sign-in form으로 만들어 줘. 맨 위에 ‘Google로 계속하기’ 버튼을 넣어 줘. 그 아래에 ‘또는’ 구분선, 이메일과 비밀번호 칸, 로그인 버튼을 차례로 넣어 줘. 맨 아래에 회원가입 링크를 넣어 줘.',
    rel: ['text-field', 'password-toggle', 'validation', 'otp'],
    parts: [
      ['.so', 'Social sign-in button', '소셜 로그인', 1, .5],
      ['.or', 'Divider', '구분선', .5, .5],
      ['.f1', 'Email field', '이메일 칸', 1, 0],
      ['.f2', 'Password field', '비밀번호 칸', 1, 0],
      ['.go', 'Submit button', '로그인 버튼', 1, .5],
      ['.ft2 a', 'Sign-up link', '회원가입 링크', 1, .5],
    ],
    demo: {
      html: '<div class="scr" style="width:220px;padding:12px"><div class="t1" style="text-align:center">로그인</div>' +
        '<div class="so mt8"><i class="g">G</i>Google로 계속하기</div><div class="or"><span>또는</span></div>' +
        '<div class="fld f1"><span class="v1 ph">이메일</span></div><div class="fld f2 mt4"><span class="v2 ph">비밀번호</span>' + I.eye + '</div>' +
        '<div class="btn full go mt8">로그인</div><div class="ft2">계정이 없나요? <a>회원가입</a></div></div>',
      css: '$ .so{display:flex;align-items:center;justify-content:center;gap:6px;height:30px;border-radius:9px;box-shadow:inset 0 0 0 1.5px var(--ln);font-size:11px;font-weight:700}$ .g{font-style:normal;font-weight:800;color:#4285f4}' +
        '$ .or{display:flex;align-items:center;gap:8px;margin:8px 0;font-size:9.5px;color:var(--mut)}$ .or::before,$ .or::after{content:"";flex:1;height:1px;background:var(--ln)}' +
        '$ .fld{height:30px;font-size:11px}$ .fld .ic{width:13px;height:13px;margin-left:auto;color:var(--mut)}$ .go{height:30px}$ .ft2{text-align:center;font-size:9.5px;color:var(--mut);margin-top:7px}$ .ft2 a{color:var(--b);font-weight:700}',
      play: async S => {
        await S.tap('.f1'); S.on('.f1'); S.off('.v1', 'ph'); S.txt('.v1', '');
        await S.type('.v1', 'hong@example.com', 45);
        await S.tap('.f2'); S.off('.f1'); S.on('.f2'); S.off('.v2', 'ph'); S.txt('.v2', '');
        await S.type('.v2', '••••••••', 70);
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
        const eye = S.q('.f2 .ic'); eye.style.cursor = 'pointer';
        eye.addEventListener('click', () => { pw.type = pw.type === 'password' ? 'text' : 'password'; });
      },
    },
  });
})();
