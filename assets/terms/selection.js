/* 선택 컨트롤 */
(function () {
  const N = 'selection';
  const WHEEL = '<div class="sp s1"><span class="lb">지역</span><div class="wh sf"><i class="bdx"></i><div class="rl">' + ['인천', '서울', '부산', '제주', '대구'].map((v, i) => '<span' + (i === 2 ? ' class="on"' : '') + '>' + v + '</span>').join('') + '</div></div></div>';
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
    id: 'select', ko: '드롭다운', en: 'Dropdown / Select',
    ai: 'Dropdown (select)',
    desc: '칸을 누르면 펼쳐지는 목록에서 값을 고르는 입력',
    aka: ['셀렉트 박스', '드롭다운', '셀렉트', '선택 상자', '콤보 박스', 'Select dropdown'],
    find: '목록에서 하나 고르기 화살표 칸 펼쳐서 선택 옵션 선택',
    more: '정해진 목록에서 값을 골라 넣는 입력\n## 사용\n- dropdown: 웹. 칸을 누르면 목록이 펼쳐짐. 오른쪽 ▾\n- multi-select dropdown: 여러 개를 고를 때. 항목마다 [[checkbox|체크박스]]\n## 효과\n- 입력 오류 방지: 정해진 값만 골라 오타가 없음\n- 공간 절약: 보기가 많아도 닫혀 있으면 한 줄\n## 구현\n- 고른 값은 칸에 chip으로 쌓이거나 ‘2개 선택됨’으로 표시\n- 보기가 5개 이하면 펼쳐 두는 [[checkbox|라디오]]가 더 빠름\n## 대안\n- [[dropdown-menu|드롭다운 메뉴]]: 값을 고르지 않고 명령을 실행할 때\n- [[tag-input|태그 입력]]: 목록에 없는 새 값을 입력할 때',
    rel: ['picker', 'dropdown-menu', 'checkbox', 'tag-input', 'date-picker'],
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
      css: '$ .s1,$ .s2{width:210px}$ .mn{margin-top:4px}$ .s2 .fl{padding-left:6px;gap:4px}$ .s2 .chip{height:24px;padding:0 8px}$ .chip i{font-style:normal}' +
        '$ .fl{cursor:pointer}$ .mn span{cursor:pointer}$ .mn span:hover{background:var(--bg2)}$ .hz{visibility:hidden}$ .ck{width:16px;height:16px;border-radius:4px;border:1.5px solid #c4cad1;display:grid;place-items:center}$ .ck.on{background:var(--b);border-color:var(--b)}$ .mn .ck .ic{width:11px;height:11px;color:#fff}',
      // 칸을 누르면 목록이 열리고 닫힌다. 위는 하나를 고르면 닫히고, 아래는 여러 개를 고르면 칩이 늘고 준다
      live: root => {
        const [s1, s2] = root.querySelectorAll('.sp');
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
    id: 'picker', ko: '피커', en: 'Picker',
    ai: 'Picker (wheel picker, color swatch picker)',
    desc: '돌아가는 휠이나 색 견본에서 값을 고르는 입력',
    aka: ['휠 피커', '컬러 피커', '색상 선택기', '스와치', '색상 칩', '컬러 칩', 'Wheel picker', 'Color picker', 'Swatch'],
    find: '돌려서 고르기 휠 아이폰 선택 바퀴 색 고르기 동그라미 색깔 선택 상품 색상 옵션',
    more: '보기를 목록 대신 휠이나 견본으로 보여 주고 고르게 하는 입력\n## 사용\n- wheel picker: 휴대폰. 위아래로 돌리는 휠. iOS에서 select를 누르면 화면 아래에 나옴\n- color swatch picker: 정해 둔 색 견본 중 하나(예: 상품 색상, 라벨 색)\n## 효과\n- 빠른 선택: 엄지로 돌리거나 견본을 한 번 누름\n- 결과 확인: 고른 색을 미리 보기로 보여 줌\n## 구현\n- 고른 견본은 바깥 링으로 표시\n- 색 이름을 함께 보여 줌. 색만으로 구분하기 어려운 사람이 있음\n## 대안\n- [[select|드롭다운]]: 보기가 글자이고 웹일 때',
    rel: ['select', 'time-picker', 'checkbox'],
    parts: [
      ['.s1 .wh', 'Wheel picker', '휠 피커', 1, .3],
      ['.s1 .bdx', 'Selection indicator', '선택 줄', 0, .5],
      ['.s2 .sw2 i:nth-child(2)', 'Color swatch', '색 견본', .5, 1],
      ['.s2 .sw2 i.on', 'Selected swatch', '고른 색', 0, .5],
      ['.s2 .pv', 'Preview', '미리보기', 1, .5],
      ['.s2 .nm2', 'Color name', '색 이름', .5, 0],
    ],
    anat: {
      side: { 2: 'l' },
      cols: [['휠 피커', 'Wheel picker', ['.s1']], ['컬러 피커', 'Color swatch picker', ['.s2']]],
      html: WHEEL +
        '<div class="sp s2"><div class="hd">색상: <b class="nm2">크림</b></div><div class="pv"></div><div class="sw2">' +
        ['#efe3c8', '#2f3a56', '#c8553d', '#7c9c76', '#1d1d1f'].map((c, k) => '<i style="--c:' + c + '"' + (k ? '' : ' class="on"') + '></i>').join('') + '</div></div>',
      css: '$ .s1{width:150px}$ .wh{position:relative;height:150px;overflow:hidden;cursor:pointer}$ .bdx{position:absolute;left:8px;right:8px;top:60px;height:30px;border-radius:6px;background:var(--bg2)}$ .rl{position:relative;padding-top:60px;transition:transform .3s}$ .rl span{display:block;height:30px;line-height:30px;text-align:center;font-size:13px;color:#b0b8c1}$ .rl span.on{color:var(--ink);font-weight:700}' +
        '$ .s2{width:200px}$ .pv{height:90px;border-radius:10px;background:#efe3c8;border:1px solid #d1d6db;margin-bottom:10px;transition:background .2s}$ .hd{margin-bottom:8px}$ .nm2{font-weight:700}' +
        '$ .sw2{display:flex;gap:10px}$ .sw2 i{width:26px;height:26px;border-radius:50%;background:var(--c);box-shadow:inset 0 0 0 1px rgba(0,0,0,.1);cursor:pointer}$ .sw2 i.on{box-shadow:0 0 0 2px #fff,0 0 0 3.5px var(--ink)}',
      // 휠 칸을 누르면 그 값이 가운데로 온다. 견본을 누르면 미리보기와 색 이름이 바뀐다
      live: root => {
        const rl = root.querySelector('.rl'), its = [...rl.children], pick = i => { its.forEach((s, k) => s.classList.toggle('on', k === i)); rl.style.transform = 'translateY(' + (2 - i) * 30 + 'px)'; };
        rl.style.marginTop = '-60px'; rl.style.transform = 'translateY(0)';
        root.querySelector('.wh').addEventListener('click', e => { const s = e.target.closest('.rl span'); if (s) pick(its.indexOf(s)); });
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
    merged: [
      { id: 'color-picker', ko: '컬러 피커', part: 'Color swatch',
        aka: ['색상 선택기', '스와치', '색상 칩', '컬러 칩', 'Color Picker / Swatch'],
        find: '색 고르기 동그라미 색깔 선택 상품 색상 옵션' },
    ],
    demo: {
      html: '<div class="scr"><div class="wl"><i></i><div class="rw">' + ['8시', '9시', '10시', '11시', '12시'].map(v => '<span>' + v + '</span>').join('') + '</div></div><div class="pv"><div class="cup"></div></div><div class="between mt8"><span class="t3">색상: <span class="nm2">크림</span></span></div><div class="sw2"><i style="--c:#efe3c8" data-n="크림" class="on"></i><i style="--c:#2f3a56" data-n="네이비"></i><i style="--c:#c8553d" data-n="테라코타"></i><i style="--c:#7c9c76" data-n="세이지"></i><i style="--c:#1d1d1f" data-n="블랙"></i></div></div>',
      css: '$ .wl{position:relative;height:60px;overflow:hidden;border-radius:10px;box-shadow:inset 0 0 0 1px var(--ln);margin-bottom:8px}$ .wl i{position:absolute;left:6px;right:6px;top:20px;height:20px;border-radius:5px;background:var(--bg2)}$ .rw{position:relative;transition:transform .35s}$ .rw span{display:block;height:20px;line-height:20px;text-align:center;font-size:11px;color:#b0b8c1}$ .pv{height:54px;border-radius:12px;background:var(--bg2);display:grid;place-items:center}$ .cup{width:44px;height:46px;border-radius:6px 6px 14px 14px;background:var(--c,#efe3c8);transition:background .3s;box-shadow:inset -6px 0 0 rgba(0,0,0,.08)}' +
        '$ .sw2{display:flex;gap:10px;margin-top:8px}$ .sw2 i{width:24px;height:24px;border-radius:50%;background:var(--c);box-shadow:0 0 0 2px #fff,0 0 0 3px transparent;transition:box-shadow .2s,transform .12s}$ .sw2 i.on{box-shadow:0 0 0 2px #fff,0 0 0 4px var(--ink)}',
      play: async S => {
        const rw = S.q('.rw'); rw.style.transition = 'none'; rw.style.transform = 'translateY(0)';
        await S.w(300); await S.to('.wl'); await S.drag(0, -40, 600, t => { rw.style.transform = 'translateY(' + (-40 * t) + 'px)'; }); await S.w(400);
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
    id: 'checkbox', ko: '라디오와 체크박스', en: 'Checkbox / Radio Button / Toggle Switch',
    ai: 'Selection controls',
    desc: '여러 개 고르기, 하나만 고르기, 켜고 끄기를 하는 선택 칸',
    aka: ['선택 컨트롤', '체크박스·라디오·토글', '체크박스', '체크 박스', '선택 상자', '전체 동의(체크박스)', '선택 컨트롤'],
    find: '네모 체크 여러개 선택 약관 동의 전체 동의 v 표시',
    more: '보기를 고르거나 켜고 끄는 컨트롤\n## 사용\n- checkbox: 여러 개를 각각 켜고 끔. ‘전체 동의’처럼 하위를 한 번에 켜는 상위 체크박스. 일부만 켜지면 ‘–’(indeterminate)\n- radio button: 여러 보기 중 하나만. 보기마다 설명이 길면 줄 전체를 카드로(radio cards)\n- toggle switch: 켜짐·꺼짐. 누르는 즉시 적용되는 설정\n## 효과\n- 한눈에 비교: 모든 보기가 펼쳐져 있어 고르기 전에 비교함\n## 구현\n- 라벨까지 눌리게 해 누를 영역을 넓힘\n- ‘저장’을 눌러야 적용되는 항목에는 toggle switch 대신 checkbox\n## 대안\n- [[select|드롭다운과 피커]]: 보기가 많을 때\n- [[filter-chip|필터 칩]]: 목록을 거르는 보기',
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

  T(N, {
    id: 'filter-chip', ko: '필터 칩', en: 'Filter Chips',
    ai: 'Filter chips',
    desc: '알약 모양 버튼을 켜고 꺼서 목록을 걸러내는 UI',
    aka: ['필터 버튼', '퀵 필터', '태그 필터', '칩 필터'],
    find: '알약 버튼 여러개 눌러서 필터 무료배송 할인 조건 버튼 거르기',
    more: '목록 위에 가로로 놓여, 눌러서 조건을 켜고 끄는 칩\n## 사용\n- 상품·검색 결과처럼 많은 목록을 거를 때\n## 효과\n- 빠른 거르기: 설정 화면을 열지 않고 바로 결과를 바꿈\n- 현재 조건 확인: 켜진 칩이 지금 걸린 조건을 보여 줌\n## 구현\n- 여러 개를 동시에 켬. 켜진 칩은 색이 채워짐\n- 끝에 상세 필터 버튼과 결과 개수\n## 대안\n- [[tabs|상단 탭]](segmented control): 하나만 고를 때\n- [[checkbox|체크박스]] 목록: 조건이 많을 때',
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
    id: 'cascader', ko: '캐스케이더', en: 'Cascader / Cascading Select',
    ai: 'Cascader (cascading select)',
    desc: '여러 단계를 열마다 차례로 골라 하나의 값을 정하는 선택 상자',
    aka: ['단계별 선택', '연쇄 선택', '다단계 셀렉트', 'Cascading Dropdown', 'Multi-level Select'],
    find: '시 구 동 차례로 고르기 지역 선택 열이 옆으로 늘어나는 선택 카테고리 단계 선택',
    more: '열을 하나씩 열어 가며 계층이 있는 값을 고르는 입력\n## 사용\n- 주소(시 / 구 / 동), 상품 분류처럼 단계가 정해진 값\n## 효과\n- 한눈에 경로: 앞 단계 선택을 보면서 다음 단계를 고름\n## 구현\n- 하나를 고르면 오른쪽에 다음 열, 마지막 열에서 고르면 ‘서울 / 강남구 / 역삼동’\n## 대안\n- [[drill-down|드릴다운 메뉴]]: 좁은 화면\n- [[select|드롭다운과 피커]] 여러 개: 단계가 2개뿐일 때',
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
    id: 'tag', ko: '태그', en: 'Tag / Label / Chip',
    ai: 'Tag',
    desc: '상태를 알리는 글자 상자와 누를 수 있는 작은 선택값',
    aka: ['태그·칩', '태그', '라벨', '상태 라벨', '상태 뱃지', '플래그', '스티커'],
    find: '배송중 표시 작은 색깔 박스 상태 표시 품절 NEW BEST 라벨 알약 모양 작은 버튼 추천 검색어',
    more: '상태나 분류를 알려 주는 작은 글자 상자\n## 사용\n- tag: 누를 수 없음. ‘배송 중’, ‘품절’, ‘NEW’\n- chip: 누를 수 있음. filter chip, choice chip, input chip, suggestion chip\n## 효과\n- 빠른 분류: 글을 읽지 않고 상태를 앎\n- 종류 구분: 색으로 나눔\n## 구현\n- 짧은 글자. 색만이 아니라 글자로도 구분\n## 대안\n- [[filter-chip|필터 칩]]: 목록을 거르는 chip\n- [[tag-input|태그 입력]]: 입력값을 chip으로 바꾸는 칸\n- [[badge|뱃지]]: 아이콘에 붙는 개수',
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
})();
