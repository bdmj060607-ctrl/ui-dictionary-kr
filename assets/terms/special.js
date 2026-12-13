/* 특수 입력 */
(function () {
  const N = 'special';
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
    id: 'date-picker', ko: '날짜 선택', en: 'Date Picker / Calendar',
    ai: 'Date picker',
    desc: '날짜 칸을 누르면 달력이 열려 날짜를 고르는 입력',
    aka: ['데이트 피커', '날짜 선택기', '캘린더 피커', '달력 선택', 'Date range picker', '기간 선택'],
    find: '달력 날짜 고르기 캘린더 팝업 예약 날짜 선택 기간 시작일 종료일',
    more: '날짜 칸을 누르면 달력이 열리고, 달력에서 날짜를 눌러 고르는 입력\n## 사용\n- 요일과 주가 중요한 가까운 날짜(예: 예약, 배송일, 일정)\n- 시작일·종료일을 함께 고르면 date range picker(예: 숙소 체크인·체크아웃)\n## 효과\n- 형식 오류 방지: 날짜 형식을 몰라도 됨\n- 맥락 제공: 요일, 주말, 오늘과의 거리를 함께 봄\n## 구현\n- 오늘 날짜 표시, 고를 수 없는 날짜는 흐리게\n- 화살표로 달 이동\n- 생년월일처럼 먼 날짜는 달력보다 직접 입력이 빠름\n## 대안\n- [[time-picker|시간 선택]]: 시간을 고를 때\n- [[select|드롭다운과 피커]]: 연·월만 고를 때',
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
    id: 'file-upload', ko: '파일 업로드 영역', en: 'File Upload / Dropzone',
    ai: 'File dropzone',
    desc: '파일을 끌어다 놓거나 눌러서 올리는 점선 영역',
    aka: ['드롭존', '드래그 앤 드롭 업로드', '첨부 영역', '업로더'],
    find: '파일 끌어다 놓기 점선 박스 첨부 파일 올리기 사진 업로드',
    more: '파일을 끌어다 놓거나 눌러서 올리는 점선 상자\n## 사용\n- 첨부 파일, 사진, 문서를 올리는 곳\n## 효과\n- 빠른 올리기: 파일 창을 열지 않고 바로 끌어 놓음\n## 구현\n- 파일을 끌어오면 상자 강조 → [[drag-drop|드래그]]\n- 상자를 누르면 파일 선택 창\n- 올리는 동안 파일마다 [[progress-bar|진행 바]]\n- 허용 형식과 최대 크기를 미리 적음\n## 대안\n- 일반 ‘파일 선택’ 버튼: 모바일',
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
    id: 'slide-to-confirm', ko: '밀어서 실행', en: 'Swipe to Confirm / Slide to Unlock',
    ai: 'Slide to confirm',
    desc: '손잡이를 끝까지 밀어야 실행되는 확인 장치',
    aka: ['밀어서 잠금 해제', '슬라이드 투 액션', '스와이프 버튼', 'Slide Button'],
    find: '밀어서 잠금해제 끝까지 밀기 옆으로 밀어서 확인 송금 밀기',
    more: '손잡이를 끝까지 밀어야 실행되는 컨트롤\n## 사용\n- 실수하면 곤란한 행동(예: 송금, 전원 끄기, 주문 확정)\n## 효과\n- 실수 방지: 스치듯 누르는 것으로는 실행되지 않음\n- 흐름 유지: 확인 창 없이도 신중함을 요구\n## 구현\n- 중간에 놓으면 처음 자리로 돌아감\n## 대안\n- [[modal|모달]](confirmation dialog): 데스크톱, 설명이 필요할 때',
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
    id: 'otp', ko: '비밀번호와 OTP', en: 'Password Field / OTP Input',
    ai: 'Password field and OTP input',
    desc: '글자를 점으로 가리는 비밀번호 칸과, 한 자리씩 칸이 나뉜 인증 코드 입력',
    aka: ['인증번호 입력', '비밀번호 칸', '비밀번호 입력', '패스워드 필드', 'Password field', 'Password input', 'OTP 입력', 'PIN 입력', '코드 입력', '인증 코드 칸', '분할 입력칸'],
    find: '숫자 칸 6개 인증번호 문자 인증 코드 한칸씩 비밀번호 4자리',
    more: '남이 보면 안 되는 값을 받는 입력칸\n## 사용\n- password field: 비밀번호. 글자를 점(•)으로 가림\n- OTP input: 문자·앱으로 받은 인증번호. 한 칸에 한 자리\n## 효과\n- 엿보기 방지: 옆 사람이 볼 수 없음\n- 빠른 입력: OTP는 한 칸을 채우면 다음 칸으로 자동 이동, 다 채우면 자동 확인\n## 구현\n- 비밀번호는 눈 아이콘으로 잠깐 보이게 함 → [[password-toggle|보기 토글과 지우기 버튼]]\n- OTP는 휴대폰이 문자에서 번호를 자동으로 채우게 함(autocomplete="one-time-code")\n## 대안\n- [[sign-in-form|로그인 폼]]: 아이디와 함께 쓰는 전체 폼',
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
})();
