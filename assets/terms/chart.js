/* 차트 */
(function () {
  const N = 'chart';
  const MON = ['7월', '8월', '9월', '10월', '11월', '12월'];
  const AX = '$ .cw{position:relative;height:110px;margin-top:8px;border-bottom:1px solid #b0b8c1}$ .gl3{position:absolute;left:0;right:0;border-top:1px dashed var(--ln)}$ .xl{display:flex;justify-content:space-around;font-size:9px;color:var(--mut);margin-top:3px}';

  T(N, {
    id: 'bar-chart', ko: '막대 그래프', en: 'Bar Chart / Column Chart',
    ai: 'Bar chart',
    desc: '항목마다 막대 길이로 값을 비교하는 차트',
    aka: ['막대 차트', '바 차트', '컬럼 차트', '세로 막대', '가로 막대', 'Column chart', 'Horizontal bar chart'],
    find: '막대 높이 비교 월별 매출 세로 막대 가로 막대 값 비교 그래프',
    more: '항목마다 막대를 세우고 막대 길이로 값을 비교하는 차트\n## 사용\n- 항목끼리 크기를 비교할 때(예: 지역별 매출)\n- 세로 막대 = column chart, 항목 이름이 길면 가로 막대(horizontal bar chart)\n## 효과\n- 정확한 비교: 사람은 길이 차이를 가장 정확히 읽음\n## 구현\n- 세로축은 0에서 시작. 아니면 길이 비교가 틀어짐\n- 막대 위 숫자(data label)\n## 대안\n- [[line-chart|선 그래프]]: 시간에 따른 변화\n- [[stacked-bar|누적 막대]]: 구성까지 보여 줄 때',
    ask: '월별 매출을 bar chart로 보여 줘. 가로축은 7월부터 12월, 세로축은 0부터 시작하게 해 줘. 막대 위에 금액을 적고, 이번 달 막대만 진한 색으로 해 줘.',
    rel: ['line-chart', 'stacked-bar', 'kpi-card'],
    demo: {
      html: '<div class="scr wide"><div class="t3">월별 매출</div><div class="cw"><i class="gl3" style="top:33%"></i><i class="gl3" style="top:66%"></i><div class="bs">' + [40, 55, 48, 70, 62, 88].map((v, i) => '<div class="bc"><em>' + v + '</em><i data-v="' + v + '"' + (i === 5 ? ' class="cur"' : '') + '></i></div>').join('') + '</div></div><div class="xl">' + MON.map(m => '<span>' + m + '</span>').join('') + '</div></div>',
      css: AX + '$ .bs{position:absolute;inset:0;display:flex;justify-content:space-around;align-items:flex-end}$ .bc{width:22px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%}$ .bc em{font-style:normal;font-size:8.5px;font-weight:700;color:#4e5968;margin-bottom:2px}$ .bc i{width:100%;border-radius:3px 3px 0 0;background:#b0c8f5}$ .bc i.cur{background:#3182f6}',
      play: async S => { const bs = S.qa('.bc i'); await S.anim(900, t => bs.forEach((b, i) => { const k = Math.max(0, Math.min(1, t * 1.6 - i * .12)); b.style.height = b.dataset.v * k + '%'; }), 'out'); await S.w(2000); },
    },
  });

  T(N, {
    id: 'line-chart', ko: '선 그래프', en: 'Line Chart',
    ai: 'Line chart',
    desc: '점을 선으로 이어 시간에 따른 값의 변화를 보여 주는 차트',
    aka: ['라인 차트', '꺾은선 그래프', '추세선', '영역 차트', 'Area chart', 'Trend line'],
    find: '꺾은선 시간에 따라 오르내림 추세 변화 점을 이은 선 그래프 주가',
    more: '시간 순서로 찍은 점을 선으로 이어 값의 변화를 보여 주는 차트\n## 사용\n- 시간에 따른 추세(예: 월별 방문자, 주가)\n## 효과\n- 추세 파악: 오르내림과 방향을 한눈에 봄\n## 구현\n- 선 아래를 옅게 칠하면 area chart\n- 선은 4개까지. 넘으면 읽기 어려움\n- 점에 마우스를 올리면 [[tooltip|툴팁]]으로 값 표시\n## 대안\n- [[sparkline|스파크라인]]: 축 없이 작게 흐름만\n- [[bar-chart|막대 그래프]]: 항목 비교',
    ask: '방문자 수를 line chart로 보여 줘. 가로축은 최근 6개월로 해 줘. 선 아래는 옅은 파랑으로 칠하고, 점에 마우스를 올리면 tooltip으로 값을 보여 줘.',
    rel: ['bar-chart', 'sparkline', 'dashboard'],
    demo: {
      html: '<div class="scr wide"><div class="t3">월별 방문자</div><div class="cw"><i class="gl3" style="top:33%"></i><i class="gl3" style="top:66%"></i><svg viewBox="0 0 300 110" preserveAspectRatio="none"><path class="ar3" d="M25 80 L75 62 L125 70 L175 40 L225 48 L275 18 L275 110 L25 110Z"/><path class="ln4" d="M25 80 L75 62 L125 70 L175 40 L225 48 L275 18"/></svg><b class="tp3">12월 3.4만 명</b></div><div class="xl">' + MON.map(m => '<span>' + m + '</span>').join('') + '</div></div>',
      css: AX + '$ .cw svg{position:absolute;inset:0;width:100%;height:100%}$ .ln4{fill:none;stroke:#3182f6;stroke-width:2.5;vector-effect:non-scaling-stroke;stroke-linejoin:round}$ .ar3{fill:#3182f6;opacity:.12}$ .tp3{position:absolute;right:0;top:-6px;padding:3px 6px;border-radius:5px;background:#191f28;color:#fff;font-size:9px;opacity:0;transition:opacity .2s}$ .tp3.on{opacity:1}',
      play: async S => { const p = S.q('.ln4'), L = p.getTotalLength(); S.off('.tp3'); p.style.strokeDasharray = L; S.css('.ar3', { opacity: 0 }); await S.anim(1300, t => p.style.strokeDashoffset = L * (1 - t), 'io'); await S.anim(400, t => S.css('.ar3', { opacity: .12 * t })); S.on('.tp3'); await S.w(1800); },
    },
  });

  T(N, {
    id: 'pie-chart', ko: '도넛 차트', en: 'Donut Chart / Pie Chart',
    ai: 'Donut chart',
    desc: '고리나 원을 나눠 전체에서 각 항목이 차지하는 비율을 보여 줌',
    aka: ['파이 차트', '원 그래프', '원형 차트', '파이 그래프', 'Pie chart', 'Circle Chart'],
    find: '원 그래프 부채꼴 비율 나눠진 동그라미 퍼센트 점유율 원형',
    more: '원 하나를 100%로 보고 항목마다 부채꼴로 나눠 비율을 보여 주는 차트. 가운데를 비우면 donut chart\n## 사용\n- 전체 중 각 항목의 비율(항목 5개 이하)\n## 효과\n- 부분과 전체: 한 덩어리를 나눈다는 것을 설명 없이 앎\n- donut chart는 빈 가운데에 합계나 핵심 숫자를 적음\n## 구현\n- 비슷한 크기끼리는 비교가 어려워 값이나 %를 함께 적음\n- 범례(legend)와 색 표시\n## 대안\n- [[progress-ring|원형 진행률]]: 한 가지 진행률만\n- [[stacked-bar|누적 막대]]: 여러 기간의 비율을 비교할 때',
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
    },
  });

  T(N, {
    id: 'sparkline', ko: '스파크라인', en: 'Sparkline',
    ai: 'Sparkline',
    desc: '축과 눈금 없이 글자 옆에 작게 그린 추세 선',
    aka: ['미니 차트', '작은 선 그래프', '인라인 차트', 'Mini chart', 'Inline chart', 'Micro chart'],
    find: '숫자 옆 작은 선 그래프 주식 목록 작은 차트 축 없는 선',
    more: '축, 눈금, 범례 없이 글자 크기 정도로 작게 그린 선 그래프\n## 사용\n- 숫자 옆의 최근 흐름(예: 주식 목록, [[kpi-card|KPI 카드]], [[table|테이블]] 칸)\n## 효과\n- 공간 절약: 작은 자리에 추세를 더함\n## 구현\n- 오름·내림을 색으로 표시. 한국은 오름 = 빨강, 미국은 오름 = 초록. 서비스 지역에 맞춤\n## 대안\n- [[line-chart|선 그래프]]: 정확한 값을 읽어야 할 때',
    ask: '관심 종목 목록의 각 줄 오른쪽에 최근 30일 sparkline을 넣어 줘. 폭 60px, 높이 20px로 하고 오르면 빨강, 내리면 파랑으로 그려 줘.',
    rel: ['line-chart', 'kpi-card', 'table'],
    demo: {
      html: '<div class="scr">' + [['가나전자', '72,400', '+2.1%', 'M0 16 L8 14 L16 15 L24 10 L32 12 L40 7 L48 8 L56 3', 'up'], ['다라화학', '31,050', '-1.4%', 'M0 5 L8 7 L16 6 L24 10 L32 9 L40 13 L48 12 L56 16', 'dn'], ['마바식품', '18,900', '+0.6%', 'M0 12 L8 10 L16 13 L24 11 L32 9 L40 11 L48 8 L56 7', 'up']].map(r => '<div class="sr"><b>' + r[0] + '</b><svg viewBox="0 0 56 20"><path class="' + r[4] + '" d="' + r[3] + '"/></svg><span class="' + r[4] + '">' + r[1] + '<em>' + r[2] + '</em></span></div>').join('') + '</div>',
      css: '$ .sr{display:flex;align-items:center;gap:10px;padding:8px 2px;font-size:11px}$ .sr+.sr{border-top:1px solid var(--ln)}$ .sr b{flex:1}$ .sr svg{width:60px;height:20px}$ .sr path{fill:none;stroke-width:1.6;stroke-linejoin:round}$ path.up{stroke:#f04452}$ path.dn{stroke:#3182f6}$ .sr span{width:62px;text-align:right;font-weight:700}$ .sr em{display:block;font-style:normal;font-size:9px}$ span.up{color:#f04452}$ span.dn{color:#3182f6}',
      play: async S => { const ps = S.qa('.sr path'); ps.forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; }); await S.w(300); await S.anim(1100, t => ps.forEach((p, i) => { const k = Math.max(0, Math.min(1, t * 1.5 - i * .25)); p.style.strokeDashoffset = p.getTotalLength() * (1 - k); }), 'lin'); await S.w(2000); },
    },
  });

  T(N, {
    id: 'gauge', ko: '게이지', en: 'Gauge Chart',
    ai: 'Gauge chart',
    desc: '반원 눈금 위의 바늘이나 채운 호로 목표 대비 값을 보여 주는 차트',
    aka: ['게이지 차트', '계기판 차트', '반원 차트', '속도계 차트', 'Speedometer chart', 'Dial chart', 'Radial gauge'],
    find: '반원 바늘 속도계 계기판 목표 달성률 점수 신용 점수',
    more: '자동차 속도계처럼 반원 눈금 위에 바늘이나 채운 호로 값 하나를 보여 주는 차트\n## 사용\n- 최솟값과 최댓값이 정해진 값(예: 신용 점수, 서버 사용률)\n## 효과\n- 위치 파악: 범위 안 어디쯤인지 한눈에 앎\n- 상태 판단: 초록·노랑·빨강 구간으로 좋음·주의·나쁨\n## 구현\n- 자리를 많이 차지함\n## 대안\n- [[bar-chart|막대 그래프]]: 여러 값을 비교할 때\n- [[progress-ring|원형 진행률]]: 좋고 나쁨 구간이 필요 없을 때',
    ask: '신용 점수를 gauge chart로 보여 줘. 0~1000점 반원으로 하고, 600점 아래는 빨강, 600~800은 노랑, 800 이상은 초록 구간으로 칠해 줘. 가운데에 점수를 크게 적어 줘.',
    rel: ['progress-ring', 'kpi-card', 'pie-chart'],
    demo: {
      html: '<div class="scr"><div class="t3">신용 점수</div><div class="gg"><svg viewBox="0 0 120 70"><path class="z1" d="M10 62 A50 50 0 0 1 44.5 14.4"/><path class="z2" d="M44.5 14.4 A50 50 0 0 1 90.4 22.4"/><path class="z3" d="M90.4 22.4 A50 50 0 0 1 110 62"/><line class="nd" x1="60" y1="62" x2="60" y2="20"/><circle cx="60" cy="62" r="4"/></svg><b class="sc2">0</b><span class="t2">/ 1000점</span></div></div>',
      css: '$ .gg{display:flex;flex-direction:column;align-items:center;margin-top:4px}$ .gg svg{width:180px;height:105px}$ .gg path{fill:none;stroke-width:10}$ .z1{stroke:#f04452}$ .z2{stroke:#f5b83d}$ .z3{stroke:#12b886}$ .nd{stroke:#191f28;stroke-width:3;stroke-linecap:round;transform-origin:60px 62px}$ .gg circle{fill:#191f28}$ .sc2{font-size:22px;font-weight:800;margin-top:-4px}',
      play: async S => { const set = v => { S.q('.nd').style.transform = 'rotate(' + (-90 + 180 * v / 1000) + 'deg)'; S.txt('.sc2', Math.round(v)); }; set(0); await S.w(300); await S.anim(1400, t => set(842 * t), 'out'); await S.w(2000); },
    },
  });

  T(N, {
    id: 'heatmap', ko: '히트맵', en: 'Heatmap',
    ai: 'Heatmap',
    desc: '칸을 줄과 열로 늘어놓고 값의 크기를 색의 진하기로 보여 주는 차트',
    aka: ['히트 맵', '열지도', '잔디 그래프', '활동 그래프', 'Calendar heatmap', 'Contribution graph', 'Heat map'],
    find: '네모 칸 색이 진할수록 많음 요일 시간대 잔디 심기 활동 기록 달력 색칠',
    more: '칸을 줄과 열로 늘어놓고, 값이 클수록 진한 색으로 칠하는 차트\n## 사용\n- 두 기준이 겹치는 데이터(예: 요일 × 시간대 방문자)\n- calendar heatmap: 날짜를 칸으로. 하루 활동량을 보여 주는 ‘잔디’\n## 효과\n- 몰림 파악: 값이 많은 곳을 한눈에 찾음\n## 구현\n- 색 단계 옆에 적음·많음 범례\n## 대안\n- [[table|테이블]]: 정확한 숫자가 필요할 때',
    ask: '요일별·시간대별 주문 수를 heatmap으로 보여 줘. 세로는 월~일, 가로는 0시~23시로 해 줘. 주문이 많을수록 진한 초록으로 칠하고, 칸에 마우스를 올리면 주문 수를 보여 줘.',
    rel: ['table', 'bar-chart', 'dashboard'],
    demo: {
      html: '<div class="scr wide"><div class="t3">요일별 주문</div><div class="hm3">' + ['월', '화', '수', '목', '금', '토', '일'].map((d, r) => '<span>' + d + '</span>' + Array.from({ length: 12 }, (_, c) => { const v = Math.max(0, Math.min(4, Math.round(2 + 1.6 * Math.sin(c / 1.9 + r) + (r > 4 ? 1 : 0) - (c < 2 ? 1.5 : 0)))); return '<i data-l="' + v + '"></i>'; }).join('')).join('') + '</div><div class="lg3">적음<i data-l="0"></i><i data-l="1"></i><i data-l="2"></i><i data-l="3"></i><i data-l="4"></i>많음</div></div>',
      css: '$ .hm3{display:grid;grid-template-columns:14px repeat(12,1fr);gap:3px;margin-top:8px;font-size:8.5px;color:var(--mut)}$ .hm3 i,$ .lg3 i{display:block;height:11px;border-radius:2px;background:#ebedf0;transition:background .3s}$ .lg3{display:flex;align-items:center;justify-content:flex-end;gap:3px;margin-top:6px;font-size:8.5px;color:var(--mut)}$ .lg3 i{width:9px;height:9px}' + [1, 2, 3, 4].map(l => '$ .on[data-l="' + l + '"],$ .lg3 [data-l="' + l + '"]{background:' + ['#c6e48b', '#7bc96f', '#239a3b', '#196127'][l - 1] + '}').join(''),
      play: async S => { const cs = S.qa('.hm3 i'); cs.forEach(c => c.classList.remove('on')); await S.w(300); await S.anim(1200, t => cs.forEach((c, i) => c.classList.toggle('on', (i % 12) / 12 < t * 1.05)), 'lin'); await S.w(2000); },
    },
  });

  T(N, {
    id: 'kpi-card', ko: 'KPI 카드', en: 'Stat Card / KPI Card',
    ai: 'KPI card',
    desc: '핵심 숫자 하나와 증감을 크게 보여 주는 대시보드 카드',
    aka: ['지표 카드', '스탯 카드', '숫자 카드', '요약 카드', '메트릭 카드', '스코어카드'],
    find: '대시보드 숫자 카드 매출 방문자 증가 화살표 전주 대비 퍼센트',
    more: '핵심 지표 하나를 크게 보여 주는 대시보드 카드\n## 사용\n- [[dashboard|대시보드]] 맨 위(예: 오늘 매출, 가입자 수)\n## 효과\n- 우선순위: 가장 중요한 숫자를 먼저 보게 함\n- 맥락: 증감과 추세로 좋은지 나쁜지 판단\n## 구현\n- 지표 이름, 큰 숫자, 지난 기간 대비 증감(▲·▼), 작은 [[sparkline|스파크라인]]\n- 숫자가 바뀔 때 [[count-up|카운트 업]]\n## 대안\n- [[gauge|게이지]]: 목표 범위 안 위치를 보여 줄 때',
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
    id: 'stacked-bar', ko: '누적 막대', en: 'Stacked Bar Chart',
    ai: 'Stacked bar chart',
    desc: '한 막대를 항목별 색 구간으로 쌓아 합계와 구성을 함께 보여 주는 차트',
    aka: ['누적 막대 그래프', '스택 막대', '누적 바 차트', '100% 누적 막대', 'Stacked column chart', '100% stacked bar'],
    find: '막대 안에 색이 여러 층 쌓임 합계와 비율 함께 구성 비교 누적',
    more: '막대 하나를 항목별 색 구간으로 나눠 쌓은 차트. 막대 길이 = 합계, 색 구간 = 구성\n## 사용\n- 합계와 구성을 함께 볼 때(예: 월별 매출을 온라인·매장·기타로)\n- 100% stacked bar chart: 길이를 모두 100%로 맞춰 비율 변화만 볼 때\n## 효과\n- 두 정보를 한 번에: 합계 변화와 구성 변화\n## 구현\n- 맨 아래 구간이 아니면 길이 비교가 어려워, 중요한 항목을 맨 아래에\n## 대안\n- [[pie-chart|도넛 차트]]: 한 시점의 비율만\n- [[bar-chart|막대 그래프]]: 합계만',
    ask: '월별 매출을 stacked bar chart로 보여 줘. 각 막대를 온라인, 매장, 기타 순서로 아래부터 쌓고 위에 legend를 넣어 줘. 막대 위에는 합계를 적어 줘.',
    rel: ['bar-chart', 'pie-chart', 'dashboard'],
    demo: {
      html: '<div class="scr wide"><div class="between"><span class="t3">월별 매출</span><span class="lg4"><i style="background:#3182f6"></i>온라인<i style="background:#12b886"></i>매장<i style="background:#f5b83d"></i>기타</span></div><div class="cw"><i class="gl3" style="top:33%"></i><i class="gl3" style="top:66%"></i><div class="bs">' + [[20, 15, 5], [24, 18, 6], [22, 14, 9], [30, 20, 8], [28, 22, 7], [38, 24, 10]].map(v => '<div class="bc"><em>' + (v[0] + v[1] + v[2]) + '</em>' + v.slice().reverse().map((x, j) => '<i data-v="' + x + '" class="g' + (2 - j) + '"></i>').join('') + '</div>').join('') + '</div></div><div class="xl">' + MON.map(m => '<span>' + m + '</span>').join('') + '</div></div>',
      css: AX + '$ .bs{position:absolute;inset:0;display:flex;justify-content:space-around;align-items:flex-end}$ .bc{width:22px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%}$ .bc em{font-style:normal;font-size:8.5px;font-weight:700;color:#4e5968;margin-bottom:2px}$ .bc i{width:100%}$ .g0{background:#3182f6}$ .g1{background:#12b886}$ .g2{background:#f5b83d;border-radius:3px 3px 0 0}$ .lg4{display:flex;align-items:center;gap:4px;font-size:9px;color:var(--mut)}$ .lg4 i{width:8px;height:8px;border-radius:2px;margin-left:4px}',
      play: async S => { const bs = S.qa('.bc i'); await S.anim(1000, t => bs.forEach((b, i) => { const k = Math.max(0, Math.min(1, t * 1.6 - Math.floor(i / 3) * .12)); b.style.height = b.dataset.v * 1.25 * k + '%'; }), 'out'); await S.w(2000); },
    },
  });
})();
