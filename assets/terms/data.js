/* 표·차트 */
(function () {
  const N = 'data';

  T(N, {
    id: 'table', ko: '테이블', en: 'Data Table',
    ai: 'Sortable data table',
    desc: '행과 열로 데이터를 정리하고, 머리글을 눌러 정렬하는 표',
    aka: ['데이터 테이블', '표', '그리드(데이터)', '정렬 가능한 표', 'Sortable Table'],
    find: '표 엑셀처럼 행 열 머리글 눌러서 정렬 오름차순 내림차순 화살표',
    more: '데이터를 행(row)과 열(column)로 보여 주는 표예요. 열 머리글을 누르면 그 기준으로 정렬돼요. 화살표 아이콘으로 정렬 방향을 보여 줘요. 행 앞의 체크박스로 여러 행을 고르면 bulk action bar가 나타나요. ‘2개 선택됨’과 삭제, 이동 같은 버튼이 있어요. 고른 것을 모두 풀면 사라져요.',
    ask: '주문 목록을 sortable data table로 만들어 줘. ‘금액’ 열 머리글을 누르면 금액순으로 정렬해 줘. 정렬 방향은 ▲▼ 아이콘으로 보여 줘. 행마다 체크박스를 넣고, 하나 이상 고르면 ‘N개 선택됨’과 ‘삭제’ 버튼이 있는 bulk action bar를 띄워 줘.',
    rel: ['pagination', 'filter-chip', 'list', 'checkbox'],
    parts: [
      ['thead', 'Header row', '머리글 행', 0, .5],
      ['.sh2', 'Sortable column header', '정렬할 수 있는 열 제목', .3, 0],
      ['.ar4', 'Sort indicator', '정렬 표시', 1, .5],
      ['tbody tr:nth-child(2)', 'Row', '행', 1, .5],
      ['tbody tr:nth-child(1) .cb', 'Row checkbox', '행 체크박스', 0, .5],
      ['.ba', 'Bulk action bar', '일괄 작업 바', 1, .5],
    ],
    anat: {
      side: { 1: 't', 2: 'r' },
      html: '<div class="sp"><table><thead><tr><th><i class="cb"></i></th><th>상품</th><th>수량</th><th class="sh2">금액 <span class="ar4">↓</span></th></tr></thead><tbody>' +
        [['머그컵', 2, '24,000', 1], ['러그', 1, '59,000', 1], ['조명', 1, '38,000', 0]].map(r => '<tr' + (r[3] ? ' class="on"' : '') + '><td><i class="cb' + (r[3] ? ' on' : '') + '"></i></td><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>').join('') + '</tbody></table>' +
        '<div class="ba"><span>2개 선택됨</span><span class="b2">이동</span><span class="b2 d">삭제</span></div></div>',
      css: '$ table{width:260px;border-collapse:collapse;background:#fff;font-size:12px;border:1px solid #d1d6db}$ th{text-align:left;font-weight:700;color:#4e5968;background:#f8f9fb;padding:8px}$ td{padding:8px;border-top:1px solid var(--ln)}$ th:first-child,$ td:first-child{width:30px}' +
        '$ tr.on td{background:#eef4ff}$ .cb{display:block;width:15px;height:15px;border-radius:4px;border:1.5px solid #c4cad1}$ .cb.on{background:var(--b);border-color:var(--b)}$ .ar4{color:var(--b)}' +
        '$ .ba{display:flex;align-items:center;gap:6px;margin-top:6px;padding:6px 6px 6px 12px;border-radius:8px;background:#1d2129;color:#fff;font-size:12px}$ .ba span:first-child{margin-right:auto}$ .b2{padding:4px 10px;border-radius:6px;background:#3a404a;font-weight:700}$ .b2.d{background:var(--red)}',
    },
    merged: [
      { id: 'bulk-action-bar', ko: '일괄 작업 바', part: 'Bulk action bar',
        aka: ['선택 작업 바', '일괄 처리 바', '컨텍스추얼 액션 바', 'Contextual Action Bar', 'Batch Actions'],
        find: '여러개 체크하면 아래 위에 나타나는 바 3개 선택됨 삭제 이동 한꺼번에 처리' },
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="padding:8px 8px 48px"><table><thead><tr><th></th><th>상품</th><th>수량</th><th class="sh2">금액 <span class="ar4">↕</span></th></tr></thead><tbody></tbody></table>' +
        '<div class="ba"><span class="cnt2">0개 선택됨</span><span class="btn sm2 gr">이동</span><span class="btn sm2" style="background:var(--red)">삭제</span></div></div>',
      css: '$ table{width:100%;border-collapse:collapse;font-size:11px}$ th{text-align:left;font-size:10px;color:var(--mut);padding:7px 8px;border-bottom:1.5px solid var(--ln);font-weight:700}$ td{padding:7px 8px;border-bottom:1px solid var(--ln);transition:background .15s}' +
        '$ th:first-child,$ td:first-child{width:14px;padding-right:0}$ th:last-child,$ td:last-child{text-align:right}$ .sh2{border-radius:6px;transition:background .15s}$ .sh2.on{color:var(--b)}$ .sh2.hv{background:var(--bg2)}$ tbody{transition:opacity .15s}' +
        '$ .cb{width:14px;height:14px;border-radius:4px;box-shadow:inset 0 0 0 1.5px #c4cad1;display:grid;place-items:center;color:#fff;transition:all .15s}$ .cb .ic{width:10px;height:10px;opacity:0}$ tr.on td{background:var(--b2)}$ tr.on .cb{background:var(--b);box-shadow:none}$ tr.on .cb .ic{opacity:1}' +
        '$ .ba{position:absolute;left:8px;right:8px;bottom:8px;display:flex;align-items:center;gap:6px;padding:6px 6px 6px 12px;border-radius:10px;background:var(--ink);color:#fff;transform:translateY(60px);transition:transform .25s cubic-bezier(.3,.8,.3,1)}$ .ba.on{transform:none}$ .cnt2{flex:1;font-size:11px;font-weight:700}$ .ba .gr{background:rgba(255,255,255,.14);color:#fff}',
      init: S => {
        S.rows = [['머그컵', 2, 18000, 0], ['담요', 1, 39000, 0], ['캔들', 3, 27000, 0], ['슬리퍼', 1, 12000, 0]];
        S.draw = () => {
          S.q('tbody').innerHTML = S.rows.map(r => '<tr class="' + (r[3] ? 'on' : '') + '"><td><i class="cb">' + I.check + '</i></td><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2].toLocaleString() + '원</td></tr>').join('');
          const n = S.rows.filter(r => r[3]).length; S.txt('.cnt2', n + '개 선택됨'); S.q('.ba').classList.toggle('on', n > 0);
        };
        S.draw();
      },
      play: async S => {
        await S.to('.sh2'); S.on('.sh2', 'hv'); await S.w(300);
        for (const dir of [-1, 1]) {
          await S.tap('.sh2');
          S.on('.sh2'); S.txt('.ar4', dir < 0 ? '▼' : '▲');
          S.css('tbody', { opacity: 0 }); await S.w(150);
          S.rows.sort((a, b) => dir * (a[2] - b[2])); S.draw(); S.css('tbody', { opacity: 1 });
          await S.w(1000);
        }
        S.off('.sh2', 'hv');
        for (const n of [1, 3]) { await S.tap('tbody tr:nth-child(' + n + ') .cb'); S.rows[n - 1][3] = 1; S.draw(); await S.w(350); }
        await S.to('.ba .btn:last-child'); await S.w(600); await S.tap('.ba .btn:last-child');
        S.rows.forEach(r => r[3] = 0); S.draw();
        await S.w(700); S.hide();
      },
      live: S => {
        let dir = 0;
        S.hoverable('.sh2', 'hv');
        S.onTap('.sh2', () => {
          dir = dir === -1 ? 1 : -1;
          S.on('.sh2'); S.txt('.ar4', dir < 0 ? '▼' : '▲');
          S.rows.sort((a, b) => dir * (a[2] - b[2])); S.draw();
        });
        S.q('tbody').addEventListener('click', e => { const tr = e.target.closest('tr'); if (!tr) return; const r = S.rows[[...tr.parentNode.children].indexOf(tr)]; r[3] = r[3] ? 0 : 1; S.draw(); });
        S.q('tbody').style.cursor = 'pointer';
        S.qa('.ba .btn').forEach(b => { b.style.cursor = 'pointer'; b.addEventListener('click', () => { S.rows.forEach(r => r[3] = 0); S.draw(); }); });
      },
    },
  });

  T(N, {
    id: 'tree', ko: '트리 뷰', en: 'Tree View',
    ai: 'Tree view',
    desc: '폴더처럼 상위·하위 항목을 들여쓰기로 펼쳐 보는 구조',
    aka: ['트리', '계층 목록', '폴더 트리', '트리 메뉴', 'Nested List'],
    find: '폴더 안에 폴더 들여쓰기 펼치기 화살표 계층 구조 파일 탐색기',
    more: '폴더처럼 상위와 하위 항목을 들여쓰기로 보여 줘요. ▸를 누르면 하위 항목이 펼쳐져요. 파일 탐색기와 문서 목차에 써요.',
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
      live: S => {
        S.onTap('.f1', () => { const on = !S.q('.f1').classList.contains('open'); S.q('.f1').classList.toggle('open', on); S.q('.c1x').classList.toggle('on', on); });
        S.onTap('.f2', () => { S.tg('.f2', 'open'); S.tg('.c2x'); });
      },
    },
  });

  T(N, {
    id: 'timeline', ko: '타임라인', en: 'Timeline',
    ai: 'Vertical timeline',
    desc: '일어난 일을 시간 순서대로 점과 선으로 이어 보여 줌',
    aka: ['진행 내역', '히스토리', '배송 조회 단계', '활동 기록', 'Activity Feed'],
    find: '세로 선 점 시간 순서 배송 조회 진행 상황 기록 순서대로',
    more: '세로선 위에 점을 찍어 일을 시간 순서대로 보여 줘요. 배송 조회와 활동 기록에 써요. 현재 단계는 강조색 점으로 보여 줘요.',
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
    id: 'kpi-card', ko: '지표 카드', en: 'Stat Card / KPI Card',
    ai: 'KPI card',
    desc: '핵심 숫자 하나와 증감을 크게 보여 주는 대시보드 카드',
    aka: ['KPI 카드', '스탯 카드', '숫자 카드', '요약 카드', '메트릭 카드', '스코어카드'],
    find: '대시보드 숫자 카드 매출 방문자 증가 화살표 전주 대비 퍼센트',
    more: '핵심 숫자 하나를 크게 보여 주는 대시보드 카드예요. 지표 이름, 지난 기간 대비 증감(▲ 초록, ▼ 빨강), 작은 추세선(sparkline)이 함께 있어요.',
    ask: '관리자 대시보드 맨 위에 KPI card 3개를 나란히 넣어 줘. 지표는 오늘 매출, 주문 수, 방문자 수야. 어제 대비 증감률을 초록/빨강 화살표로 보여 줘.',
    rel: ['count-up', 'card', 'progress-bar'],
    demo: {
      html: '<div class="kp"><div class="kc2"><span>오늘 매출</span><b>₩4.2M</b><em class="up">▲ 12.4%</em><svg viewBox="0 0 60 18" preserveAspectRatio="none"><path d="M0 14 L10 12 L20 13 L30 8 L40 9 L50 4 L60 2"/></svg></div><div class="kc2"><span>방문자</span><b>8,341</b><em class="dn2">▼ 3.1%</em><svg viewBox="0 0 60 18" preserveAspectRatio="none" class="r"><path d="M0 4 L10 6 L20 5 L30 9 L40 8 L50 12 L60 13"/></svg></div></div>',
      css: '$ .kp{display:flex;gap:8px}$ .kc2{width:128px;background:#fff;border-radius:12px;padding:10px;box-shadow:0 2px 8px rgba(30,40,70,.07);display:flex;flex-direction:column;gap:1px}' +
        '$ .kc2 span{font-size:10px;color:var(--mut);font-weight:600}$ .kc2 b{font-size:18px;letter-spacing:-.02em}$ .kc2 em{font-style:normal;font-size:10px;font-weight:700}$ .up{color:#0ca678}$ .dn2{color:var(--red)}' +
        '$ svg{width:100%;height:20px;margin-top:4px}$ svg{clip-path:inset(0 100% 0 0);animation:spk 1.2s .2s ease-out forwards}$ path{fill:none;stroke:#0ca678;stroke-width:2;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round}$ .r path{stroke:var(--red)}@keyframes spk{to{clip-path:inset(0 0 0 0)}}',
      play: async S => { await S.w(3000); },
    },
  });

  T(N, {
    id: 'pie-chart', ko: '파이 차트', en: 'Pie Chart',
    ai: 'Pie chart',
    desc: '원을 부채꼴로 나눠 전체에서 각 항목이 차지하는 비율을 보여 줌',
    aka: ['원 그래프', '원형 차트', '파이 그래프', 'Pie Graph', 'Circle Chart'],
    find: '원 그래프 부채꼴 비율 나눠진 동그라미 퍼센트 점유율 원형',
    more: '원 하나를 100%로 보고 항목마다 부채꼴로 나눠요. 항목이 5개 이하일 때 읽기 쉬워요. 비슷한 크기끼리는 비교가 어려우니 값이나 %를 함께 적어요. 가운데를 비운 형태는 donut chart라고 해요. donut chart는 빈 가운데에 합계나 핵심 숫자를 적어요. 한 가지 진행률만 보여 줄 때는 progress ring이 더 맞아요.',
    ask: '지출 비율을 pie chart로 보여 줘. 항목은 식비, 교통, 쇼핑, 기타 4개야. 조각에 마우스를 올리면 그 조각을 살짝 밖으로 빼고 금액을 보여 줘. 오른쪽에 legend를 넣어 줘.',
    rel: ['kpi-card', 'progress-bar', 'table'],
    parts: [
      ['.s1 svg', 'Slice', '조각', .85, .25],
      ['.lgd', 'Legend', '범례', 1, .5],
      ['.lgd div:nth-child(1) i', 'Color key', '색 표시', .5, 0],
      ['.s2 text', 'Donut chart (center label)', '도넛 차트', 1, .5],
    ],
    anat: {
      side: { 0: 't', 2: 't' },
      html: '<div class="sp s1"><svg viewBox="0 0 100 100">' + [[70.7, 0, '#3f63d8'], [47.1, 70.7, '#2fa27a'], [39.3, 117.8, '#f2b84b']].map(s => '<circle cx="50" cy="50" r="25" fill="none" stroke="' + s[2] + '" stroke-width="50" stroke-dasharray="' + s[0] + ' 157.1" stroke-dashoffset="' + -s[1] + '" transform="rotate(-90 50 50)"/>').join('') + '</svg>' +
        '<div class="lgd">' + [['#3f63d8', '식비', '45%'], ['#2fa27a', '교통', '30%'], ['#f2b84b', '쇼핑', '25%']].map(l => '<div><i style="background:' + l[0] + '"></i>' + l[1] + '<b>' + l[2] + '</b></div>').join('') + '</div></div>' +
        '<div class="sp s2"><svg viewBox="0 0 100 100">' + [[113.1, 0, '#3f63d8'], [75.4, 113.1, '#2fa27a'], [62.8, 188.5, '#f2b84b']].map(s => '<circle cx="50" cy="50" r="40" fill="none" stroke="' + s[2] + '" stroke-width="16" stroke-dasharray="' + s[0] + ' 251.3" stroke-dashoffset="' + -s[1] + '" transform="rotate(-90 50 50)"/>').join('') + '<text x="50" y="55" text-anchor="middle" font-size="13" font-weight="800" fill="#191f28">82만 원</text></svg></div>',
      css: '$ .s1{display:flex;align-items:center;gap:18px}$ svg{display:block;width:110px;height:110px}$ .lgd{display:flex;flex-direction:column;gap:6px;font-size:12px}$ .lgd div{display:flex;align-items:center;gap:6px}$ .lgd i{width:10px;height:10px;border-radius:2px}$ .lgd b{margin-left:8px}',
    },
    merged: [
      { id: 'donut-chart', ko: '도넛 차트', part: 'Donut chart (center label)', en: 'Donut chart',
        aka: ['도넛 그래프', '링 차트', '고리형 차트', 'Ring Chart', 'Doughnut Chart'],
        find: '가운데 구멍 뚫린 원 그래프 링 모양 비율 가운데 합계 숫자 도넛' },
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide"><div class="between"><span class="t1">이번 달 지출</span><span class="sg"><span class="on">파이</span><span>도넛</span></span></div><div class="pc mt8"><svg viewBox="-60 -60 120 120"></svg><div class="lgd"></div></div><div class="tip2"></div></div>',
      css: '$ .pc{display:flex;align-items:center;gap:16px}$ .pc svg{width:118px;height:118px;flex:none;overflow:visible}$ .pc path{transition:transform .2s;stroke:#fff;stroke-width:1.5}$ .pc path.on{transform:var(--o)}' +
        '$ .sg{display:inline-flex;border:1px solid var(--ln);border-radius:7px;overflow:hidden;font-size:10px;font-weight:700}$ .sg span{padding:3px 9px;color:var(--mut);transition:background .15s,color .15s}$ .sg span+span{border-left:1px solid var(--ln)}$ .sg span.on{background:var(--b2);color:var(--b)}' +
        '$ .lgd{display:flex;flex-direction:column;gap:5px;font-size:10.5px;font-weight:600}$ .lgd div{display:flex;align-items:center;gap:6px}$ .lgd i{width:9px;height:9px;border-radius:2px}$ .lgd em{font-style:normal;color:var(--mut);margin-left:auto;padding-left:8px}' +
        '$ .tip2{position:absolute;padding:4px 7px;border-radius:6px;background:var(--ink);color:#fff;font-size:10px;font-weight:700;pointer-events:none;opacity:0;transition:opacity .15s}$ .tip2.on{opacity:1}',
      init: S => {
        const D = [['식비', 42, '#3182f6'], ['교통', 18, '#12b886'], ['쇼핑', 27, '#f5b83d'], ['기타', 13, '#c4cad1']];
        S._draw = hole => {
          let a = -Math.PI / 2, h = '';
          D.forEach(([n, v, c], i) => {
            const b = a + v / 100 * Math.PI * 2, m = (a + b) / 2, L = b - a > Math.PI ? 1 : 0, R = 56;
            const p = (r, t) => (r * Math.cos(t)).toFixed(2) + ' ' + (r * Math.sin(t)).toFixed(2);
            const d = hole ? 'M' + p(R, a) + 'A' + R + ' ' + R + ' 0 ' + L + ' 1 ' + p(R, b) + 'L' + p(hole, b) + 'A' + hole + ' ' + hole + ' 0 ' + L + ' 0 ' + p(hole, a) + 'Z'
              : 'M0 0L' + p(R, a) + 'A' + R + ' ' + R + ' 0 ' + L + ' 1 ' + p(R, b) + 'Z';
            h += '<path d="' + d + '" fill="' + c + '" data-i="' + i + '" style="--o:translate(' + (5 * Math.cos(m)).toFixed(1) + 'px,' + (5 * Math.sin(m)).toFixed(1) + 'px)"/>';
            a = b;
          });
          if (hole) h += '<text x="0" y="-2" text-anchor="middle" font-size="9" fill="#8b95a1" font-weight="600">합계</text><text x="0" y="12" text-anchor="middle" font-size="14" font-weight="800" fill="#191f28">132만</text>';
          S.q('.pc svg').innerHTML = h;
          S.qa('.sg span').forEach((e, i) => e.classList.toggle('on', i === (hole ? 1 : 0)));
        };
        S._draw(0);
        S.q('.lgd').innerHTML = D.map(([n, v, c]) => '<div><i style="background:' + c + '"></i>' + n + '<em>' + v + '%</em></div>').join('');
        S._pie = i => {
          S.qa('.pc path').forEach(p => p.classList.toggle('on', +p.dataset.i === i));
          const tip = S.q('.tip2');
          if (i < 0) { tip.classList.remove('on'); return; }
          const won = Math.round(132 * D[i][1] / 100);
          tip.textContent = D[i][0] + ' ' + won + '만 원';
          const pt = S.pt('.pc path[data-i="' + i + '"]'), sc = S.pt('.scr', 0, 0);
          tip.style.left = (pt.x - sc.x - 30) + 'px'; tip.style.top = (pt.y - sc.y - 26) + 'px';
          tip.classList.add('on');
        };
      },
      play: async S => {
        for (const i of [0, 2]) { await S.to('.pc path[data-i="' + i + '"]'); S._pie(i); await S.w(900); }
        S._pie(-1);
        await S.tap('.sg span:nth-child(2)'); S._draw(34); await S.w(500);
        for (const i of [1, 0]) { await S.to('.pc path[data-i="' + i + '"]'); S._pie(i); await S.w(900); }
        S._pie(-1); await S.toXY(300, 40, 500); S.hide();
      },
      live: S => {
        const svg = S.q('.pc svg');
        svg.addEventListener('pointerover', e => { const p = e.target.closest('path'); S._pie(p ? +p.dataset.i : -1); });
        svg.addEventListener('pointerleave', () => S._pie(-1));
        S.onTap('.sg span', (e, i) => { S._pie(-1); S._draw(i ? 34 : 0); });
      },
    },
  });

  /* 도넛 차트는 파이 차트와 같은 예시를 쓰고, 가운데만 비운다 */
})();
