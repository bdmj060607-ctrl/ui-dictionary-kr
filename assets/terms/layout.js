/* 레이아웃 */
(function () {
  const N = 'layout';

  const lab = t => '<div class="lb">' + t + '</div>';
  const BASE = '$ .lb{font-size:11px;font-weight:700;color:#4e5968;margin-bottom:5px}$ .msg{font-size:10px;margin-top:5px;min-height:13px;transition:color .2s}';
  T(N, {
    id: 'list', ko: '리스트', en: 'List / List Item',
    ai: 'List view',
    desc: '같은 형식의 항목을 세로로 줄지어 놓은 것',
    aka: ['목록', '리스트 아이템', '셀', '리스트 셀', '테이블 셀', '테이블 뷰(iOS)', '리스트 뷰', '로우', 'Cell', 'Table view cell', 'List cell', 'Disclosure indicator'],
    find: '세로 목록 한 줄씩 항목 줄줄이 메뉴 목록 설정 목록 행',
    more: '같은 형식의 항목을 세로로 한 줄씩 늘어놓는 배치. 한 줄은 list item, row, cell\n## 사용\n- 이름·제목처럼 글자로 훑어보는 항목(예: 연락처, 설정, 메일)\n## 효과\n- 빠른 훑어보기: 눈이 한 방향(위 → 아래)으로만 움직임\n- 많은 항목: 한 화면에 가장 많은 항목을 담음\n## 구현\n- 한 줄(cell): 왼쪽 아이콘, 가운데 제목·보조 글, 오른쪽 값·화살표·스위치\n- 오른쪽 › 화살표(disclosure indicator)는 누르면 다음 화면으로 간다는 뜻\n- 줄 사이는 [[divider|구분선]]\n- 항목을 밀어 동작을 꺼내기도 함 → [[swipe-action|밀어서 삭제]]\n## 대안\n- [[card-grid|카드 그리드]]: 사진이 중요할 때\n- [[table|테이블]]: 항목마다 비교할 값이 많을 때',
    rel: ['card', 'divider', 'swipe-action', 'grid-view'],
    parts: [
      ['.li:nth-child(1) .ld', 'Leading icon', '앞 요소', 0, .5],
      ['.li:nth-child(1) .grow b', 'Primary text', '제목', .5, 0],
      ['.li:nth-child(3) .grow span', 'Secondary text', '보조 설명', .5, 1],
      ['.li:nth-child(1) em', 'Trailing meta', '뒤쪽 값', .5, 0],
      ['.li:nth-child(1) > .ic', 'Disclosure indicator', '오른쪽 화살표', 1, .5],
    ],
    anat: {
      side: { 1: 't', 3: 't' },
      html: '<div class="sp ls sf">' + [['c4', I.globe, '언어', '', '한국어'], ['c3', I.bell, '알림', '푸시, 이메일', ''], ['c2', I.lock, '보안', '비밀번호, 2단계 인증', '']].map(r => '<div class="li"><span class="ld ' + r[0] + 'x">' + r[1] + '</span><div class="grow"><b>' + r[2] + '</b>' + (r[3] ? '<span class="cap">' + r[3] + '</span>' : '') + '</div>' + (r[4] ? '<em>' + r[4] + '</em>' : '') + I.chevR + '</div>').join('') + '</div>',
      css: '$ .ls{width:250px;padding:0 12px}$ .li{display:flex;align-items:center;gap:10px;min-height:50px}$ .li+.li{border-top:1px solid var(--ln)}$ .grow{display:flex;flex-direction:column}' +
        '$ .ld{width:30px;height:30px;border-radius:8px;display:grid;place-items:center;color:#fff}$ .ld .ic{width:16px;height:16px}$ .c4x{background:#f2b84b}$ .c3x{background:#5b8def}$ .c2x{background:#3fb68b}' +
        '$ .li em{font-style:normal;color:var(--mut)}$ .li > .ic{width:16px;height:16px;color:#b0b8c1}',
    },
    demo: {
      html: '<div class="scr" style="padding:4px 12px"><div class="li"><span class="ld c3">' + I.bell + '</span><div class="grow"><b>알림</b><span>푸시, 이메일</span></div>' + I.chevR + '</div><div class="li"><span class="ld c2">' + I.lock + '</span><div class="grow"><b>보안</b><span>비밀번호, 2단계 인증</span></div>' + I.chevR + '</div><div class="li"><span class="ld c4">' + I.globe + '</span><div class="grow"><b>언어</b></div><em>한국어</em>' + I.chevR + '</div></div><div class="ann"><span class="a1">리딩</span><span class="a2">본문</span><span class="a3">트레일링</span></div>',
      css: '$ .li{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid var(--ln);transition:background .15s}$ .li:last-child{border:0}$ .li>.ic{width:14px;height:14px;color:#c4cad1}' +
        '$ .ld{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;color:#333}$ .ld .ic{width:14px;height:14px}$ .li b{display:block;font-size:12px}$ .li span{font-size:10px;color:var(--mut)}$ .li em{font-style:normal;color:var(--mut);font-size:11px}' +
        '$ .li.hl{background:rgba(49,130,246,.07)}$ .ann{position:absolute;bottom:6px;left:0;right:0;display:flex;justify-content:center;gap:8px;font-size:9px;font-weight:800}$ .ann span{padding:2px 6px;border-radius:5px;opacity:0;transition:opacity .3s}$ .ann span.on{opacity:1}' +
        '$ .a1{background:#ffe9b8;color:#7a5200}$ .a2{background:#d9f5e8;color:#0c6b4b}$ .a3{background:#e3dcff;color:#4b2fb3}' +
        '$ .ld.ring{box-shadow:0 0 0 2px #f5b83d}$ .grow.ring{box-shadow:0 0 0 2px #43c59e;border-radius:4px}$ .li>.ic.ring{box-shadow:0 0 0 2px #8f74ff;border-radius:4px}',
      play: async S => {
        const li = S.qa('.li')[1];
        S.on('.a1'); li.querySelector('.ld').classList.add('ring'); await S.w(800);
        S.on('.a2'); li.querySelector('.grow').classList.add('ring'); await S.w(800);
        S.on('.a3'); li.querySelector(':scope>.ic').classList.add('ring'); await S.w(1200);
        S.qa('.ring').forEach(e => e.classList.remove('ring')); S.off('.ann span');
        await S.tap(li, { nopress: true }); li.classList.add('hl'); await S.w(300); li.classList.remove('hl');
        S.hide();
      },
    },
  });


  T(N, {
    id: 'grid-view', ko: '그리드', en: 'Grid Layout / Layout Grid',
    ai: 'Grid layout',
    desc: '화면을 같은 너비의 열(컬럼)과 간격(거터), 바깥 여백(마진)으로 나눠 요소를 맞추는 틀',
    aka: ['그리드 레이아웃', '레이아웃 그리드', '그리드 시스템', '12열 그리드', '컬럼 그리드', '그리드 뷰', '격자형', 'Layout grid', 'Column grid', 'Grid system', 'Grid view', '컬럼', 'Column'],
    find: '열 나누기 칸 맞추기 바둑판 2열 3열 12열 정렬 기준선',
    more: '화면을 같은 너비의 세로 열로 나누고, 요소를 열에 맞춰 놓는 틀\n## 사용\n- 모든 화면 배치의 기준. 디자이너와 개발자가 간격을 맞추는 약속\n## 효과\n- 일관성: 화면마다 간격과 정렬이 같아짐\n- 반응형: 열 수만 바꿔 여러 화면 크기에 맞춤 → [[responsive|반응형 레이아웃]]\n## 구현\n- column(컬럼): 내용이 놓이는 열. 휴대폰 4열, 태블릿 8열, 데스크톱 12열\n- gutter(거터): 열과 열 사이 간격\n- margin(마진): 화면 가장자리와 첫 열 사이 바깥 여백\n- 요소는 열 몇 개에 걸쳐 놓임\n## 대안\n- 이 틀에 카드를 채우면 [[card-grid|카드 그리드]], 높이가 다르면 [[masonry|메이슨리]], 칸 크기를 섞으면 [[bento|벤토 그리드]]',
    rel: ['masonry', 'bento', 'card', 'responsive'],
    parts: [
      ['.ov .c1', 'Column', '컬럼', .5, 0],
      ['.ov .g1', 'Gutter', '거터', .5, 0],
      ['.ov .ml', 'Margin', '마진', .5, 1],
      ['.ct2 .w4', 'Element spanning columns', '여러 열에 걸친 요소', 1, .5],
    ],
    anat: {
      side: { 0: 't', 1: 't', 2: 'b' },
      html: '<div class="sp s1"><div class="fr"><div class="ov"><i class="mg ml"></i><i class="col c1"></i><i class="gt g1"></i><i class="col"></i><i class="gt"></i><i class="col"></i><i class="gt"></i><i class="col"></i><i class="mg"></i></div><div class="ct2"><div class="w4"></div><div class="w2"></div><div class="w2"></div></div></div></div>',
      css: '$ .fr{position:relative;width:240px;height:170px;border:1px solid #d1d6db;border-radius:10px;background:#fff;overflow:hidden}$ .ov{position:absolute;inset:0;display:flex}$ .mg{width:16px;flex:none}$ .gt{width:12px;flex:none}$ .col{flex:1;background:rgba(240,68,82,.09);border-left:1px solid rgba(240,68,82,.25);border-right:1px solid rgba(240,68,82,.25)}' +
        '$ .ct2{position:absolute;inset:16px;display:grid;grid-template-columns:repeat(4,1fr);gap:12px;align-content:start}$ .ct2 div{border:1px solid #9aa4b0;border-radius:6px;background:rgba(255,255,255,.6)}$ .w4{grid-column:1/-1;height:52px}$ .w2{grid-column:span 2;height:66px}',
    },
    demo: {
      html: '<div class="scr"><div class="t3">전체 상품</div><div class="gw"><div class="gv"><div class="bn2 c5">겨울 기획전</div>' + [['c1', '베레모'], ['c3', '머플러'], ['c4', '니트 장갑'], ['c2', '털모자']].map(g => '<div class="gi"><i class="' + g[0] + '"></i><b>' + g[1] + '</b></div>').join('') + '</div><div class="ov2"><i></i><i></i><i></i><i></i></div></div></div>',
      css: '$ .gw{position:relative;margin-top:8px}$ .gv{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}$ .bn2{grid-column:1/-1;height:30px;border-radius:8px;display:grid;place-items:center;font-size:10px;font-weight:700}$ .gi{grid-column:span 2;display:flex;flex-direction:column;gap:3px;font-size:10px}$ .gi i{height:40px;border-radius:8px}' +
        '$ .ov2{position:absolute;inset:-2px 0;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;opacity:0;transition:opacity .4s;pointer-events:none}$ .ov2 i{background:rgba(240,68,82,.13);border-left:1px solid rgba(240,68,82,.35);border-right:1px solid rgba(240,68,82,.35)}$ .ov2.on{opacity:1}',
      play: async S => {
        await S.w(500); S.on('.ov2');
        await S.w(1900); S.off('.ov2');
        await S.w(900);
      },
    },
  });


  T(N, {
    id: 'card', ko: '카드', en: 'Card',
    ai: 'Card',
    desc: '사진·제목·설명을 하나의 상자로 묶은 단위',
    aka: ['카드 UI', '카드형 레이아웃', '타일', '카드 컴포넌트'],
    find: '둥근 네모 박스 사진이랑 제목 묶음 그림자 있는 상자 상품 카드',
    more: '사진·제목·요약처럼 관련 정보를 한 덩어리로 묶은, 따로 떠 있는 상자\n## 사용\n- 사진과 글이 함께 있는 항목(예: 상품, 글, 숙소)\n- [[card-grid|카드 그리드]], 추천 영역, [[carousel|캐러셀]]\n## 효과\n- 묶음 인지: 상자 경계로 무엇이 한 항목인지 앎\n- 재사용: 같은 틀을 목록, 그리드, 추천 영역 어디서나 씀\n## 구현\n- 둥근 모서리, 옅은 그림자나 테두리. 카드 전체가 눌림\n- padding(패딩): 테두리와 안쪽 내용 사이 여백. 화면 안 카드끼리 같은 값으로 맞추면 가지런함\n## 대안\n- [[list|리스트]]: 글자 위주로 많은 항목을 훑을 때. 한 줄(cell)이 선으로 이어짐',
    rel: ['list', 'card-grid', 'grid-view', 'skeleton'],
    parts: [
      ['.s1 .cd', 'Card', '카드', 0, .3],
      ['.s1 .im', 'Media', '사진', 1, .5],
      ['.s1 .tx b', 'Title', '제목', 1, .5],
      ['.s1 .pd', 'Padding', '패딩', 0, .8],
    ],
    anat: {
      side: { 2: 'r', 3: 'l' },
      html: '<div class="sp s1"><div class="cd sf"><div class="im"></div><div class="tx"><b>제주 한 달 살기</b><span class="cap">4박부터 · 320,000원</span><i class="pd"></i></div></div></div>',
      css: '$ .cd{width:200px;overflow:hidden}$ .im{height:110px;background:#cfe0ff}$ .tx{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:12px}$ .pd{position:absolute;inset:0;border:12px solid rgba(240,68,82,.1);pointer-events:none}$ .ls2{width:200px;padding:0 12px}$ .ce{display:flex;align-items:center;gap:10px;height:46px}$ .ce+.ce{border-top:1px solid var(--ln)}$ .ce > .ic{width:16px;height:16px;color:var(--mut)}$ .ce b{display:block;font-size:12px;font-weight:600}$ .ce small{font-size:10px;color:var(--mut)}$ .cv{display:grid;color:#b0b8c1}$ .cv .ic{width:14px;height:14px}',
    },
    demo: {
      mouse: true,
      html: '<div class="cs"><div class="cd c1x"><div class="im c3"></div><div class="tx"><b>제주 한 달 살기</b><span>4박부터 · 320,000원</span></div></div><div class="cd"><div class="im c2"></div><div class="tx"><b>강릉 바다 숙소</b><span>2박부터 · 180,000원</span></div></div></div>',
      css: '$ .cs{display:flex;gap:10px}$ .cd{width:120px;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 2px 8px rgba(30,40,70,.08);transition:transform .25s,box-shadow .25s}' +
        '$ .cd.on{transform:translateY(-5px);box-shadow:0 12px 24px rgba(30,40,70,.16)}$ .im{height:74px}$ .tx{padding:8px 9px;display:flex;flex-direction:column;gap:2px}$ .tx b{font-size:11px}$ .tx span{font-size:9.5px;color:var(--mut)}',
      play: async S => {
        await S.to('.cd:nth-child(1)'); S.on('.cd:nth-child(1)'); await S.w(800);
        S.off('.cd'); await S.to('.cd:nth-child(2)'); S.on('.cd:nth-child(2)'); await S.w(800);
        await S.tap('.cd:nth-child(2)', { nopress: true });
        S.off('.cd'); await S.toXY(S._px, S._py + 60, 300); S.hide();
      },
    },
  });


  T(N, {
    id: 'carousel', ko: '캐러셀', en: 'Carousel / Horizontal Scroll List',
    ai: 'Carousel',
    desc: '옆으로 넘겨 보는 영역: 한 장씩, 또는 자유롭게',
    aka: ['캐러셀·가로 스크롤', '캐러셀', '슬라이더', '롤링 배너', '슬라이드 배너', '배너 슬라이드', '이미지 슬라이더', '스와이퍼'],
    find: '옆으로 넘기는 배너 자동으로 넘어가는 이미지 메인 배너 좌우 화살표 넘기기 옆으로 밀어서 보는 목록 오른쪽이 잘려 보임',
    more: '여러 장의 내용을 한 자리에서 옆으로 넘겨 보여 주는 배치\n## 사용\n- carousel: 한 번에 한 장(예: 첫 화면 배너, 상품 사진). 한국 이름 ‘롤링 배너’\n- horizontal scroll list: 한 번에 여러 항목이 보이는 한 줄 목록(예: 추천 상품)\n## 효과\n- 공간 절약: 한 자리에 여러 내용을 담음\n- 단점: 첫 장 말고는 잘 보지 않음. 중요한 내용은 첫 장에\n## 구현\n- 아래 점으로 위치 표시 → [[page-indicator|페이지 인디케이터]]\n- 자동 넘김 또는 [[swipe|스와이프]]. 자동 넘김에는 멈춤 버튼을 둠\n- 다음 항목을 오른쪽에서 일부 보여 더 있음을 알림\n- scroll snap: 손을 떼면 항목이 정해진 위치에 맞춰 멈춤\n## 대안\n- [[card-grid|카드 그리드]]: 모든 항목을 한꺼번에 보여 줄 때',
    rel: ['page-indicator', 'hero', 'swipe', 'card'],
    parts: [
      ['.s1 .vw', 'Viewport', '보이는 영역', .5, 0],
      ['.sl2.a', 'Slide', '슬라이드', 0, .8],
      ['.ar2.r', 'Next arrow', '다음 화살표', 1, .5],
      ['.dts', 'Page indicator dots', '페이지 인디케이터', .5, 1],
      ['.s2 .hv', 'Horizontal scroll list', '가로 스크롤 목록', .5, 0],
      ['.hc:nth-child(1)', 'Item', '항목', 0, .5],
      ['.hc:nth-child(4)', 'Peeking item', '살짝 보이는 다음 항목', .08, .4],
    ],
    anat: {
      cols: [['캐러셀', 'Carousel', ['.s1']], ['가로 스크롤 목록', 'Horizontal scroll list', ['.s2']]],
      side: { 1: 'l', 6: 'r' },
      html: '<div class="sp s1"><div class="vw"><div class="tr"><div class="sl2 a"><b>겨울 세일</b><span>최대 50%</span></div><div class="sl2 b"><b>신규 회원 쿠폰</b></div><div class="sl2 c"><b>무료 배송 주간</b></div></div><span class="ar2 l">' + I.chevL + '</span><span class="ar2 r">' + I.chevR + '</span></div><div class="dts"><i class="on"></i><i></i><i></i></div></div>' +
        '<div class="sp s2"><div class="hv"><div class="htr">' + [['#ffd0be', '머그컵'], ['#cfe0ff', '러그'], ['#f8e3a8', '조명'], ['#c3f0dc', '화분'], ['#e0d4ff', '쿠션'], ['#ffcdb8', '액자']].map(c => '<div class="hc"><i style="background:' + c[0] + '"></i>' + c[1] + '</div>').join('') + '</div></div></div>',
      css: '$ .vw{position:relative;width:250px;height:120px;border-radius:10px;overflow:hidden}$ .tr{display:flex;gap:8px;height:100%}$ .sl2{flex:none;width:200px;border-radius:10px;padding:14px;display:flex;flex-direction:column;justify-content:flex-end;color:#fff}' +
        '$ .sl2 b{font-size:16px}$ .a{background:#3f63d8}$ .b{background:#2fa27a}$ .c{background:#c46a2b}$ .tr{transition:transform .3s}$ .tr.dr{transition:none}$ .vw,$ .hv{cursor:grab}$ .ar2{cursor:pointer}$ .ar2.hz{visibility:hidden}$ .dts i{transition:width .2s}$ .ar2{position:absolute;top:calc(50% - 14px);width:28px;height:28px;border-radius:50%;background:#fff;border:1px solid #d1d6db;display:grid;place-items:center}$ .ar2 .ic{width:15px;height:15px}$ .ar2.l{left:6px}$ .ar2.r{right:6px}' +
        '$ .dts{display:flex;justify-content:center;gap:6px;margin-top:10px}$ .dts i{width:6px;height:6px;border-radius:50%;background:#c4cad1}$ .dts .on{background:var(--ink);width:16px;border-radius:3px}' +
        '$ .s2{margin-top:28px}$ .hv{width:250px;overflow:hidden;border-right:1px dashed #9aa4b0}$ .htr{display:flex;gap:10px}$ .hc{flex:none;width:70px;display:flex;flex-direction:column;gap:5px;font-size:12px}$ .hc i{height:70px;border-radius:8px}',
      // 직접 해 보기: 화살표를 누르거나 슬라이드를 옆으로 끈다. 아래 목록도 옆으로 끌어 넘긴다
      live: (root, api) => {
        const vw = root.querySelector('.vw'), tr = root.querySelector('.tr'), n = tr.children.length, step = 208, max = n * 200 + (n - 1) * 8 - 250;
        let i = 0, x = 0;
        const set = k => {
          i = Math.max(0, Math.min(n - 1, k)); x = Math.min(i * step, max);
          tr.classList.remove('dr'); tr.style.transform = 'translateX(' + -x + 'px)';
          root.querySelectorAll('.dts i').forEach((d, j) => d.classList.toggle('on', j === i));
          root.querySelector('.ar2.l').classList.toggle('hz', i === 0); root.querySelector('.ar2.r').classList.toggle('hz', i === n - 1);
        };
        set(0);
        root.querySelector('.ar2.l').addEventListener('click', e => { e.stopPropagation(); set(i - 1); });
        root.querySelector('.ar2.r').addEventListener('click', e => { e.stopPropagation(); set(i + 1); });
        api.drag(vw, (dx, dy, e, first) => {
          if (first) return e.target.closest('.ar2') ? false : undefined;
          tr.classList.add('dr'); tr.style.transform = 'translateX(' + (-x + dx) + 'px)';
        }, dx => set(Math.abs(dx) > 40 ? i + (dx < 0 ? 1 : -1) : i));
        const hv = root.querySelector('.hv'); let s0 = 0;
        api.drag(hv, (dx, dy, e, first) => { if (first) s0 = hv.scrollLeft; else hv.scrollLeft = s0 - dx; });
      },
    },
    merged: [
      { id: 'horizontal-scroll', ko: '가로 스크롤 목록', part: 'Horizontal scroll list', en: 'Horizontal scroll list',
        aka: ['가로 스크롤', '수평 스크롤', '스크롤 스냅', '가로 리스트', '횡스크롤'],
        find: '옆으로 밀어서 보는 목록 가로로 넘기는 카드 오른쪽이 잘려 보임 스냅' },
    ],
    demo: {
      html: '<div class="scr wide" style="padding:10px"><div class="vw"><div class="tr"><div class="sl2 a"><b>겨울 세일</b><span>최대 50%</span></div><div class="sl2 b"><b>신규 회원 쿠폰</b><span>첫 구매 10%</span></div><div class="sl2 c"><b>무료 배송 주간</b><span>12/1 ~ 12/7</span></div></div><span class="ar2 l">' + I.chevL + '</span><span class="ar2 r">' + I.chevR + '</span></div><div class="dts"><i class="on"></i><i></i><i></i></div>' +
        '<div class="t3 mt8">최근 본 상품</div><div class="hv"><div class="htr"><div class="hc"><i class="c1"></i>머그컵</div><div class="hc"><i class="c3"></i>러그</div><div class="hc"><i class="c4"></i>조명</div><div class="hc"><i class="c2"></i>화분</div><div class="hc"><i class="c5"></i>쿠션</div><div class="hc"><i class="c6"></i>시계</div></div></div></div>',
      css: '$ .vw{position:relative;overflow:hidden;border-radius:10px}$ .tr{display:flex;transition:transform .5s cubic-bezier(.3,.8,.3,1)}' +
        '$ .sl2{flex:none;width:100%;height:68px;padding:10px 34px;color:#fff;display:flex;flex-direction:column;justify-content:flex-end}$ .sl2 b{font-size:13px}$ .sl2 span{font-size:9.5px;opacity:.85}' +
        '$ .a{background:linear-gradient(135deg,#3b5bdb,#748ffc)}$ .b{background:linear-gradient(135deg,#e8590c,#ffa94d)}$ .c{background:linear-gradient(135deg,#0ca678,#63e6be)}' +
        '$ .ar2{position:absolute;top:50%;margin-top:-11px;width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,.85);display:grid;place-items:center;transition:transform .12s}$ .ar2 .ic{width:12px;height:12px}$ .l{left:6px}$ .r{right:6px}' +
        '$ .dts{display:flex;justify-content:center;gap:5px;margin-top:6px}$ .dts i{width:6px;height:6px;border-radius:3px;background:#d1d6db;transition:all .3s}$ .dts i.on{width:16px;background:var(--ink)}' +
        '$ .t3{font-size:10.5px}$ .hv{overflow:hidden;margin:4px -10px 0 0}$ .htr{display:flex;gap:6px}$ .hc{flex:none;width:58px;font-size:9px;font-weight:600}$ .hc i{display:block;height:40px;border-radius:8px;margin-bottom:2px}',
      play: async S => {
        const go = i => { S.css('.tr', { transform: 'translateX(' + (-100 * i) + '%)' }); S.qa('.dts i').forEach((d, k) => d.classList.toggle('on', k === i)); };
        await S.w(1000); go(1);
        await S.w(900);
        await S.tap('.r'); go(2);
        await S.w(900);
        const tr = S.q('.htr');
        let x = 0;
        for (const to of [-84, -168]) {
          await S.to('.hv', { x: .7, y: .4 });
          const x0 = x, over = to - 20;
          await S.drag(-60, 0, 450, t => { x = x0 + (over - x0) * t; tr.style.transform = 'translateX(' + x + 'px)'; });
          const s0 = x, snap = Math.round(to / 64) * 64;
          await S.anim(350, t => { x = s0 + (snap - s0) * t; tr.style.transform = 'translateX(' + x + 'px)'; }, 'out');
          await S.w(350);
        }
        S.hide();
        await S.anim(600, t => tr.style.transform = 'translateX(' + (x * (1 - t)) + 'px)');
        go(0);
        await S.w(500);
      },
      rest: 300,
    },
  });


  T(N, {
    id: 'table', ko: '테이블', en: 'Data Table',
    ai: 'Sortable data table',
    desc: '행과 열로 데이터를 정리하고, 머리글을 눌러 정렬하는 표',
    aka: ['데이터 테이블', '표', '그리드(데이터)', '정렬 가능한 표', 'Sortable Table'],
    find: '표 엑셀처럼 행 열 머리글 눌러서 정렬 오름차순 내림차순 화살표',
    more: '데이터를 행(row)과 열(column)로 보여 주는 표\n## 사용\n- 항목마다 같은 속성을 비교해야 할 때(예: 주문 목록, 회원 관리)\n## 효과\n- 비교: 같은 열을 위아래로 훑어 값을 비교\n- 정리: 열 머리글을 눌러 원하는 순서로 정렬\n## 구현\n- 열 머리글 옆 화살표로 정렬 방향 표시\n- 행 앞 [[checkbox|체크박스]]로 여러 행을 고르면 bulk action bar(‘2개 선택됨’, 삭제, 이동)가 나타남\n- 행이 많으면 [[pagination|페이지네이션]]\n## 대안\n- [[list|리스트]]: 모바일, 비교할 값이 적을 때',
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
    },
  });


  T(N, {
    id: 'masonry', ko: '메이슨리', en: 'Masonry Layout',
    ai: 'Masonry layout',
    desc: '높이가 다른 카드를 열마다 빈틈없이 쌓는 배치',
    aka: ['메이슨리 레이아웃', '핀터레스트 레이아웃', '벽돌 레이아웃', '워터폴 레이아웃', '엇갈린 그리드', 'Masonry grid', 'Waterfall layout'],
    find: '핀터레스트처럼 높이 다른 사진 엇갈려 쌓임 벽돌 배치 들쭉날쭉 그리드',
    more: '열 너비는 같고 카드 높이는 다르게, 가장 짧은 열 아래에 새 카드를 붙여 빈틈 없이 쌓는 배치\n## 사용\n- 원래 비율을 살려야 하는 사진·그림 목록(예: Pinterest)\n## 효과\n- 원본 비율 유지: 사진을 잘라 내지 않음\n- 빈틈 없음: 높이가 달라도 공간을 꽉 채움\n## 구현\n- 새 카드는 지금 가장 짧은 열 아래에\n- 순서가 좌우로 오가므로 순서가 중요한 목록에는 맞지 않음\n## 대안\n- [[card-grid|카드 그리드]]: 높이를 맞춰 줄을 가지런히',
    rel: ['grid-view', 'bento'],
    parts: [
      ['.mc > div:first-child', 'Column', '열', 0, .5],
      ['.mc i:nth-child(2)', 'Variable-height item', '높이가 다른 칸', 1, .5],
      ['.mc > div:last-child i:last-child', 'Shortest column', '가장 짧은 열', 1, .5],
    ],
    anat: {
      html: '<div class="sp"><div class="mc"><div><i style="height:50px;background:#ffd0be"></i><i style="height:80px;background:#cfe0ff"></i><i style="height:40px;background:#c3f0dc"></i></div><div><i style="height:76px;background:#f8e3a8"></i><i style="height:46px;background:#e5dbff"></i><i style="height:30px;background:#ffd0be"></i></div></div></div>',
      css: '$ .mc{display:flex;gap:6px;width:160px;align-items:flex-start}$ .mc>div{flex:1;display:flex;flex-direction:column;gap:6px}$ .mc i{display:block;border-radius:6px}',
    },
    demo: {
      html: '<div class="scr"><div class="ms"><div class="cl3"><i class="it c1" style="height:40px"></i><i class="it c3" style="height:62px"></i><i class="it c5" style="height:30px"></i></div><div class="cl3"><i class="it c4" style="height:58px"></i><i class="it c2" style="height:34px"></i><i class="it c6" style="height:46px"></i></div><div class="cl3"><i class="it c2" style="height:30px"></i><i class="it c5" style="height:54px"></i><i class="it c1" style="height:44px"></i></div></div></div>',
      css: '$ .ms{display:flex;gap:6px;height:150px;overflow:hidden;align-items:flex-start}$ .cl3{flex:1;display:flex;flex-direction:column;gap:6px}' +
        '$ .it{display:block;border-radius:6px;opacity:0;transform:translateY(10px);transition:all .4s cubic-bezier(.3,.8,.3,1)}$ .it.on{opacity:1;transform:none}',
      play: async S => {
        const cols = S.qa('.cl3').map(c => Array.from(c.children));
        for (let r = 0; r < 3; r++) { cols.forEach(c => c[r].classList.add('on')); await S.w(220); }
        await S.w(1800);
        S.qa('.it').forEach(e => e.classList.remove('on'));
        await S.w(400);
      },
      rest: 0,
    },
  });


  T(N, {
    id: 'hero', ko: '히어로', en: 'Hero Section',
    ai: 'Hero section',
    desc: '페이지 맨 위에서 가장 크게 핵심 메시지를 보여 주는 영역',
    aka: ['히어로 섹션', '히어로 배너', '메인 비주얼', '키 비주얼', '첫 화면', '상단 비주얼', 'Above the Fold'],
    find: '홈페이지 맨 위 큰 이미지 큰 제목 메인 이미지 첫 화면 대표 문구',
    more: '페이지 맨 위에서 핵심 메시지를 가장 크게 보여 주는 영역. 한국 업계 이름 ‘메인 비주얼’\n## 사용\n- 랜딩 페이지, 제품 소개, 이벤트 페이지의 첫 화면\n## 효과\n- 첫인상: 들어오자마자 무엇을 하는 곳인지 알림\n- 행동 유도: 핵심 버튼을 가장 눈에 띄는 곳에 둠\n## 구현\n- 큰 제목, 짧은 설명, 핵심 버튼 1~2개, 배경 이미지\n## 대안\n- [[carousel|캐러셀]]: 메시지가 여러 개일 때(첫 장 말고는 잘 보지 않음)\n- [[full-bleed|풀블리드]]: 사진을 화면 끝까지 채울 때',
    rel: ['carousel', 'parallax', 'button'],
    demo: {
      html: '<div class="scr wide" style="padding:0"><div class="nv"><i></i><span></span><span></span><span></span></div><div class="hr"><div class="tx2"><b class="h1">일정 관리,<br>이제 한 곳에서</b><span>팀 캘린더와 할 일을 하나로</span><button class="btn sm2 mt8">무료로 시작하기</button></div><div class="mk"></div></div></div>',
      css: '$ .nv{display:flex;gap:8px;align-items:center;padding:8px 12px}$ .nv i{width:14px;height:14px;border-radius:4px;background:var(--b);margin-right:auto}$ .nv span{width:22px;height:5px;border-radius:3px;background:var(--ln)}' +
        '$ .hr{display:flex;align-items:center;gap:8px;padding:10px 12px 16px;background:linear-gradient(180deg,#fff,#eef4ff)}$ .tx2{flex:1}$ .h1{display:block;font-size:16px;line-height:1.25;letter-spacing:-.03em}$ .tx2 span{display:block;font-size:9.5px;color:var(--mut);margin-top:4px}' +
        '$ .mk{width:62px;height:88px;border-radius:10px;border:3px solid #1d2129;background:linear-gradient(#cfe0ff,#e8e2ff)}' +
        '$ .tx2>*,$ .mk{opacity:0;transform:translateY(10px);transition:all .5s cubic-bezier(.3,.8,.3,1)}$ .on{opacity:1 !important;transform:none !important}',
      play: async S => {
        for (const s of ['.h1', '.tx2 span', '.tx2 .btn', '.mk']) { S.on(s); await S.w(220); }
        await S.w(1800);
        S.off('.on');
        S.qa('.tx2>*, .mk').forEach(e => e.classList.remove('on'));
        await S.w(400);
      },
      rest: 0,
    },
  });


  T(N, {
    id: 'bento', ko: '벤토 그리드', en: 'Bento Grid',
    ai: 'Bento grid',
    desc: '크고 작은 칸을 격자 위에 맞춰 넣는 배치',
    aka: ['벤토', '벤토 레이아웃', '도시락 레이아웃', '타일 레이아웃', '비대칭 그리드', 'Bento layout'],
    find: '크기 다른 칸 도시락 칸막이 큰 칸 작은 칸 섞인 그리드 애플 소개 페이지',
    more: '일정한 격자 위에 크고 작은 칸을 맞춰 넣는 배치. 도시락 칸막이에서 온 이름\n## 사용\n- 제품 소개 페이지의 기능 소개, [[dashboard|대시보드]]\n## 효과\n- 중요도 구분: 핵심 기능은 큰 칸, 부가 정보는 작은 칸\n- 한눈에 보기: 여러 내용을 한 화면에 정돈해 담음\n## 구현\n- 칸마다 내용은 다르지만 모서리와 간격은 같게\n## 대안\n- [[card-grid|카드 그리드]]: 모든 항목이 같은 중요도일 때',
    rel: ['grid-view', 'masonry', 'hero', 'card'],
    parts: [
      ['.k1', 'Featured tile', '큰 칸', 0, .5],
      ['.k4', 'Small tile', '작은 칸', 1, .5],
      ['.k3', 'Wide tile', '가로로 긴 칸', .5, 1],
    ],
    anat: {
      html: '<div class="sp"><div class="bt"><i class="k1"></i><i class="k2"></i><i class="k3"></i><i class="k4"></i></div></div>',
      css: '$ .bt{display:grid;grid-template-columns:repeat(3,50px);grid-template-rows:50px 50px 40px;gap:6px}$ .bt i{border-radius:8px;border:1px solid #d1d6db;background:#fff}$ .k1{grid-column:span 2;grid-row:span 2;background:#e8f1fe !important}$ .k2{grid-row:span 2}$ .k3{grid-column:span 2}',
    },
    demo: {
      html: '<div class="scr"><div class="bg2"><i class="it b1"><b>빠른 검색</b></i><i class="it b2"></i><i class="it b3"></i><i class="it b4"></i><i class="it b5"></i></div></div>',
      css: '$ .bg2{display:grid;grid-template-columns:1fr 1fr 1fr;grid-template-rows:44px 44px 36px;gap:6px}$ .b1{grid-column:span 2;grid-row:span 2;background:#3182f6;color:#fff;padding:8px;font-size:11px;font-style:normal}$ .b2{grid-row:span 2;background:#ffe5d0}$ .b3{grid-column:span 2;background:#d3f9e6}$ .b4{background:#fff3bf}$ .b5{display:none}' +
        '$ .it{display:block;border-radius:8px;opacity:0;transform:translateY(10px);transition:all .4s cubic-bezier(.3,.8,.3,1)}$ .it.on{opacity:1;transform:none}',
      play: async S => {
        for (const it of S.qa('.it')) { it.classList.add('on'); await S.w(160); }
        await S.w(1800);
        S.qa('.it').forEach(e => e.classList.remove('on'));
        await S.w(400);
      },
      rest: 0,
    },
  });


  T(N, {
    id: 'card-grid', ko: '카드 그리드', en: 'Card Grid',
    ai: 'Card grid',
    desc: '같은 크기 카드를 여러 열로 줄 맞춰 늘어놓은 목록',
    aka: ['카드 목록', '카드 리스트', '타일 그리드', '상품 그리드', 'Card list', 'Tile grid', 'Product grid'],
    find: '카드 여러 개 바둑판 줄 맞춤 상품 목록 3열 카드 같은 크기 카드',
    more: '같은 크기의 카드를 여러 열로 줄 맞춰 늘어놓은 목록\n## 사용\n- 상품, 글, 앱 목록처럼 사진과 제목이 함께 있는 항목\n## 효과\n- 비교: 같은 크기라 항목끼리 공평하게 비교\n- 훑어보기: 사진으로 빠르게 고름\n## 구현\n- 화면이 좁아지면 열 수가 줄어듦(4열 → 2열 → 1열)\n- [[grid-view|그리드]]가 화면을 나누는 틀이고, 카드 그리드는 그 틀에 [[card|카드]]를 채운 것\n## 대안\n- [[masonry|메이슨리]]: 카드 높이가 제각각일 때\n- [[list|리스트]]: 글자 위주일 때',
    rel: ['grid-view', 'card', 'masonry'],
    demo: {
      html: '<div class="bw"><div class="bb"><i></i><i></i><i></i></div><div class="cg">' + '<div class="cc2 k"><div class="bk"></div><i class="ln3"></i><i class="ln3" style="width:60%"></i></div>'.repeat(6) + '</div></div>',
      css: '$ .bw{width:270px;height:178px;border:1px solid var(--ln);border-radius:10px;background:#fff;overflow:hidden;position:relative}$ .bb{height:14px;border-bottom:1px solid var(--ln);display:flex;gap:3px;align-items:center;padding:0 6px}$ .bb i{width:5px;height:5px;border-radius:50%;background:#d1d6db}' +
        '$ .bk{background:#e9ecf0;border-radius:4px}$ .ln3{display:block;height:4px;border-radius:2px;background:#d1d6db;margin-top:4px}$ .k{opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s}$ .k.on{opacity:1;transform:none}$.posed .k{opacity:1;transform:none;transition:none}' +
        '$ .cg{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;padding:10px 12px}$ .cc2{border:1px solid var(--ln);border-radius:6px;padding:4px}$ .cc2 .bk{height:34px}',
      play: async S => { S.qa('.k').forEach(e => e.classList.remove('on')); await S.w(300); for (const e of S.qa('.k')) { e.classList.add('on'); await S.w(160); } await S.w(1800); },
    },
  });


  T(N, {
    id: 'split-view', ko: '스플릿', en: 'Split View / Split Screen / Resizable Panes',
    ai: 'Split view',
    desc: '화면을 두 칸으로 나누고 가운데 경계선을 끌어 크기를 조절',
    aka: ['분할 화면', '스플릿 뷰', 'Split screen', 'Resizable split view', '리사이저', '분할 패널', '마스터-디테일', '2단 레이아웃', '리사이즈 핸들'],
    find: '화면 두개로 나눔 가운데 선 끌어서 크기 조절 왼쪽 목록 오른쪽 내용',
    more: '화면을 두 칸으로 나눠 왼쪽에 목록, 오른쪽에 상세를 함께 보여 주는 배치(master-detail)\n## 사용\n- 넓은 화면의 메일, 메모, 파일 관리\n## 효과\n- 빠른 비교: 목록을 떠나지 않고 항목을 차례로 열어 봄\n## 구현\n- 가운데 경계선(resize handle)을 끌어 너비를 바꿈\n- resize handle은 여러 줄 입력칸·패널의 오른쪽 아래 빗금에도 씀\n- 화면이 좁으면 목록 → 상세 [[push|푸시]] 이동으로 바꿈\n## 대안\n- [[side-sheet|사이드 시트]]: 상세를 잠깐 띄울 때',
    rel: ['bottom-sheet', 'lnb', 'responsive', 'comparison-slider'],
    parts: [
      ['.lp2', 'Master pane', '목록 칸', 0, .5],
      ['.hn', 'Resize handle', '경계선 손잡이', .5, 0],
      ['.rp2', 'Detail pane', '상세 칸', 1, .5],
    ],
    anat: {
      html: '<div class="sp fr sf"><div class="lp2">' + ['받은 편지함', '보낸 편지함', '임시 보관함'].map((m, k) => '<span' + (k ? '' : ' class="on"') + '>' + m + '</span>').join('') + '</div><div class="hn"><i></i></div><div class="rp2"><b>받은 편지함</b>' + [90,70,85].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div></div>',
      css: '$ .fr{display:flex;width:270px;height:150px;overflow:hidden}$ .lp2{width:100px;padding:6px;display:flex;flex-direction:column;gap:2px}$ .lp2 span{padding:7px 8px;border-radius:6px;font-size:12px}$ .lp2 .on{background:var(--b2);color:var(--b);font-weight:700}' +
        '$ .hn{width:9px;border-left:1px solid #d1d6db;border-right:1px solid #d1d6db;background:#f8f9fb;display:grid;place-items:center}$ .hn i{width:3px;height:24px;border-radius:2px;background:#9aa4b0}$ .rp2{flex:1;padding:12px 0}$ .rp2 b{display:block;padding:0 12px 10px}$ .lp2{flex:none;overflow:hidden}$ .lp2 span{white-space:nowrap;cursor:pointer}$ .hn{flex:none;cursor:col-resize}$ .hn.dr{background:var(--b2)}$ .hn.dr i{background:var(--b)}',
      // 직접 해 보기: 손잡이를 옆으로 끌어 칸 너비를 바꾸고, 목록을 누르면 상세가 바뀐다
      live: (root, api) => {
        const lp = root.querySelector('.lp2'), hn = root.querySelector('.hn');
        let w0 = 100;
        api.drag(hn, (dx, dy, e, first) => { if (first) { w0 = lp.offsetWidth; hn.classList.add('dr'); } lp.style.width = api.clamp(w0 + dx, 56, 190) + 'px'; }, () => hn.classList.remove('dr'));
        lp.addEventListener('click', e => {
          const s = e.target.closest('span'); if (!s) return;
          lp.querySelectorAll('span').forEach(x => x.classList.toggle('on', x === s));
          root.querySelector('.rp2 b').textContent = s.textContent;
        });
      },
    },
    merged: [
      { id: 'resize-handle', ko: '크기 조절 손잡이', part: 'Resize handle', en: 'Resize Handle / Size Grip',
        aka: ['리사이즈 핸들', '사이즈 그립', '크기 조절 모서리', 'Size Grip', 'Resizer'],
        find: '오른쪽 아래 모서리 빗금 끌어서 크기 늘리기 입력창 크기 조절 대각선 줄' },
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="padding:0;height:160px;display:flex"><div class="lp2">' + H.rows([['팀 회의록', '', 'c3'], ['견적서 회신', '', 'c1'], ['주간 보고', '', 'c2']]) + '</div><div class="hn"><i></i></div><div class="rp2"><b>팀 회의록</b>' + H.lines([95, 80, 90, 70, 85]) + '</div></div>',
      css: '$ .lp2{width:40%;padding:8px;flex:none}$ .row{padding:5px 6px;font-size:10px}$ .th{width:18px;height:18px}$ .rp2{flex:1;padding:10px;min-width:0}' +
        '$ .hn{width:8px;flex:none;display:grid;place-items:center;cursor:col-resize;background:var(--bg2)}$ .hn i{width:2px;height:24px;border-radius:1px;background:#c4cad1;transition:background .2s}$ .hn.on i{background:var(--b)}$ .hn.on{background:var(--b2)}',
      play: async S => {
        const lp = S.q('.lp2'), W = S.q('.scr').offsetWidth;
        await S.to('.hn'); S.on('.hn');
        let w = .4;
        const mv = async to => { const w0 = w; await S.drag((to - w0) * W, 0, 800, t => { w = w0 + (to - w0) * t; lp.style.width = w * 100 + '%'; }); };
        await mv(.62); await S.w(300);
        await mv(.28); await S.w(300);
        await mv(.4);
        S.off('.hn'); await S.w(300); S.hide();
      },
    },
  });


  T(N, {
    id: 'magazine', ko: '매거진', en: 'Magazine Layout',
    ai: 'Magazine layout',
    desc: '큰 대표 기사 하나와 크기가 다른 기사 여러 개를 잡지처럼 섞어 놓는 배치',
    aka: ['매거진 레이아웃', '잡지형 레이아웃', '에디토리얼 레이아웃', '뉴스 레이아웃', 'Editorial layout', 'News layout'],
    find: '잡지처럼 큰 사진 하나 작은 기사 여러 개 신문 첫 화면 기사 배치 크기가 다른 칸',
    more: '잡지 첫 면처럼 가장 중요한 글 하나를 크게, 나머지를 작게 둘러싸는 배치\n## 사용\n- 뉴스, 블로그, 쇼핑 기획전\n## 효과\n- 읽는 순서: 제목 글자 크기와 사진 크기로 중요도를 알림\n## 구현\n- 큰 기사 1개 + 작은 기사 여러 개\n## 대안\n- [[card-grid|카드 그리드]]: 모든 글이 같은 중요도일 때\n- [[bento|벤토 그리드]]: 기사보다 기능 소개에',
    rel: ['card-grid', 'bento', 'hero'],
    demo: {
      html: '<div class="bw"><div class="bb"><i></i><i></i><i></i></div><div class="mg2"><div class="ft k"><div class="bk"></div><i class="ln3 tl"></i><i class="ln3"></i></div><div class="sd2">' + '<div class="sm2 k"><div class="bk"></div><div><i class="ln3"></i><i class="ln3" style="width:70%"></i></div></div>'.repeat(3) + '</div></div><div class="rw3">' + '<div class="k"><div class="bk"></div></div>'.repeat(3) + '</div></div>',
      css: '$ .bw{width:270px;height:178px;border:1px solid var(--ln);border-radius:10px;background:#fff;overflow:hidden;position:relative}$ .bb{height:14px;border-bottom:1px solid var(--ln);display:flex;gap:3px;align-items:center;padding:0 6px}$ .bb i{width:5px;height:5px;border-radius:50%;background:#d1d6db}' +
        '$ .bk{background:#e9ecf0;border-radius:4px}$ .ln3{display:block;height:4px;border-radius:2px;background:#d1d6db;margin-top:4px}$ .k{opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s}$ .k.on{opacity:1;transform:none}$.posed .k{opacity:1;transform:none;transition:none}' +
        '$ .mg2{display:grid;grid-template-columns:1.4fr 1fr;gap:9px;padding:9px 12px 0}$ .ft .bk{height:70px}$ .ft .tl{height:7px;background:#b0b8c1;width:80%}$ .sd2{display:grid;gap:6px}$ .sm2{display:flex;gap:5px}$ .sm2 .bk{width:26px;height:24px;flex:none}$ .sm2 div{flex:1}$ .rw3{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;padding:9px 12px}$ .rw3 .bk{height:30px}',
      play: async S => { S.qa('.k').forEach(e => e.classList.remove('on')); await S.w(300); for (const e of S.qa('.k')) { e.classList.add('on'); await S.w(160); } await S.w(1800); },
    },
  });


  T(N, {
    id: 'dashboard', ko: '대시보드', en: 'Dashboard Layout',
    ai: 'Dashboard layout',
    desc: '여러 숫자 카드와 차트를 한 화면에 모아 한눈에 보는 배치',
    aka: ['대시보드 레이아웃', '관리자 화면', '어드민 화면', '현황판', 'Admin dashboard', 'Analytics dashboard'],
    find: '숫자 카드 여러 개 차트 여러 개 한 화면 관리자 페이지 현황 통계 화면',
    more: '중요한 숫자와 차트를 한 화면에 모아 한눈에 보게 하는 배치\n## 사용\n- 매출, 방문자, 서버 상태처럼 계속 지켜봐야 하는 지표\n## 효과\n- 상황 파악: 여러 지표를 화면 이동 없이 비교\n## 구현\n- 맨 위 [[kpi-card|KPI 카드]] 한 줄, 아래 큰 차트·작은 차트·표\n- 왼쪽 [[sidebar-layout|사이드바 레이아웃]] 메뉴\n- 가장 중요한 정보는 왼쪽 위\n- 카드마다 제목과 기간\n## 대안\n- [[bento|벤토 그리드]]: 소개용으로 크기를 섞을 때',
    rel: ['kpi-card', 'sidebar-layout', 'pie-chart'],
    demo: {
      html: '<div class="bw"><div class="db"><div class="sb2 k">' + '<i class="ln3"></i>'.repeat(5) + '</div><div class="mn3"><div class="kp">' + '<div class="k"><i class="ln3" style="width:60%"></i><b></b></div>'.repeat(4) + '</div><div class="ch2"><div class="k"><svg viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M0 32 L15 26 L30 29 L45 18 L60 21 L75 10 L100 6"/></svg></div><div class="k dn2"><i></i></div></div><div class="k tb3">' + '<i class="ln3"></i>'.repeat(3) + '</div></div></div></div>',
      css: '$ .bw{width:270px;height:178px;border:1px solid var(--ln);border-radius:10px;background:#fff;overflow:hidden;position:relative}$ .bb{height:14px;border-bottom:1px solid var(--ln);display:flex;gap:3px;align-items:center;padding:0 6px}$ .bb i{width:5px;height:5px;border-radius:50%;background:#d1d6db}' +
        '$ .bk{background:#e9ecf0;border-radius:4px}$ .ln3{display:block;height:4px;border-radius:2px;background:#d1d6db;margin-top:4px}$ .k{opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s}$ .k.on{opacity:1;transform:none}$.posed .k{opacity:1;transform:none;transition:none}' +
        '$ .db{display:flex;height:100%}$ .sb2{width:44px;padding:10px 7px;border-right:1px solid var(--ln);background:#f8f9fb}$ .mn3{flex:1;padding:8px;display:grid;gap:6px;align-content:start}$ .kp{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}$ .kp div,$ .ch2 > div,$ .tb3{border:1px solid var(--ln);border-radius:5px;padding:4px}$ .kp b{display:block;height:8px;width:70%;margin-top:4px;border-radius:2px;background:#4e5968}' +
        '$ .ch2{display:grid;grid-template-columns:1.8fr 1fr;gap:5px}$ .ch2 svg{display:block;width:100%;height:50px}$ .ch2 path{fill:none;stroke:var(--b);stroke-width:2;vector-effect:non-scaling-stroke}$ .dn2{display:grid;place-items:center}$ .dn2 i{width:40px;height:40px;border-radius:50%;border:8px solid #3182f6;border-right-color:#12b886;border-bottom-color:#f5b83d}',
      play: async S => { S.qa('.k').forEach(e => e.classList.remove('on')); await S.w(300); for (const e of S.qa('.k')) { e.classList.add('on'); await S.w(160); } await S.w(1800); },
    },
  });


  T(N, {
    id: 'z-pattern', ko: 'Z 패턴', en: 'Z-pattern Layout',
    ai: 'Z-pattern layout',
    desc: '눈이 왼쪽 위 → 오른쪽 위 → 왼쪽 아래 → 오른쪽 아래로 Z자를 그리며 읽는 순서에 맞춘 배치',
    aka: ['Z 패턴 레이아웃', 'Z자 시선', '지그재그 레이아웃', 'Z-pattern', 'Zigzag layout', 'F 패턴', 'F-pattern'],
    find: 'Z 모양 시선 흐름 왼쪽 위 로고 오른쪽 위 메뉴 왼쪽 아래 설명 오른쪽 아래 버튼 랜딩 페이지',
    more: '사람의 눈이 Z자로 움직인다는 점에 맞춘 배치\n## 사용\n- 글이 적은 랜딩 페이지\n## 효과\n- 시선 유도: 로고 → 메뉴 → 그림 → 설명 → 버튼 순서로 읽게 함\n## 구현\n- 왼쪽 위 로고, 오른쪽 위 메뉴, 가운데 큰 그림, 왼쪽 아래 설명, 오른쪽 아래 행동 버튼(CTA)\n## 대안\n- F-pattern: 글이 많은 화면. 눈이 왼쪽을 따라 내려가며 가로로 훑음',
    rel: ['hero', 'magazine', 'full-bleed'],
    demo: {
      html: '<div class="bw"><div class="zl"><b class="lg2">LOGO</b><span class="nv"><i class="ln3"></i><i class="ln3"></i><i class="ln3"></i></span><div class="bk hr2"></div><span class="ds"><i class="ln3"></i><i class="ln3" style="width:70%"></i></span><span class="ct3">시작하기</span></div><svg class="zp" viewBox="0 0 270 178"><path d="M30 22 L238 22 L32 150 L236 150"/></svg><i class="eye"></i></div>',
      css: '$ .bw{width:270px;height:178px;border:1px solid var(--ln);border-radius:10px;background:#fff;overflow:hidden;position:relative}$ .bb{height:14px;border-bottom:1px solid var(--ln);display:flex;gap:3px;align-items:center;padding:0 6px}$ .bb i{width:5px;height:5px;border-radius:50%;background:#d1d6db}' +
        '$ .bk{background:#e9ecf0;border-radius:4px}$ .ln3{display:block;height:4px;border-radius:2px;background:#d1d6db;margin-top:4px}$ .k{opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s}$ .k.on{opacity:1;transform:none}$.posed .k{opacity:1;transform:none;transition:none}' +
        '$ .zl{position:absolute;inset:0;padding:14px 16px}$ .lg2{position:absolute;left:16px;top:14px;font-size:10px;font-weight:900;letter-spacing:.05em}$ .nv{position:absolute;right:16px;top:12px;display:flex;gap:5px}$ .nv i{width:18px}$ .hr2{position:absolute;left:16px;right:16px;top:40px;height:84px}$ .ds{position:absolute;left:16px;top:138px;width:110px}$ .ct3{position:absolute;right:16px;top:138px;padding:5px 10px;border-radius:6px;background:#333d4b;color:#fff;font-size:9.5px;font-weight:700}' +
        '$ .zp{position:absolute;inset:0;width:100%;height:100%}$ .zp path{fill:none;stroke:#f04452;stroke-width:2;stroke-dasharray:4 4;stroke-linejoin:round}$ .eye{position:absolute;left:-6px;top:-6px;width:12px;height:12px;border-radius:50%;background:#f04452}',
      play: async S => { const p = S.q('.zp path'), L = p.getTotalLength(); p.style.strokeDashoffset = 0; const at = t => { const q = p.getPointAtLength(L * t); S.css('.eye', { transform: 'translate(' + q.x + 'px,' + q.y + 'px)' }); S.css('.zp', { clipPath: 'inset(0 0 0 0)' }); }; S.css('.zp path', { strokeDasharray: '4 4' }); at(0); await S.w(400); await S.anim(2600, t => { at(t); p.style.opacity = 1; }, 'io'); await S.w(1200); },
    },
  });


  T(N, {
    id: 'full-bleed', ko: '풀블리드', en: 'Full-bleed Layout',
    ai: 'Full-bleed layout',
    desc: '여백 없이 화면 가로 끝에서 끝까지 사진이나 배경을 채우는 배치',
    aka: ['풀 블리드', '풀와이드', '전체 폭 이미지', '엣지 투 엣지', 'Full-width section', 'Edge-to-edge', 'Bleed'],
    find: '여백 없이 화면 꽉 찬 사진 가로 전체 배경 끝까지 이미지 본문은 가운데',
    more: '사진이나 배경을 화면 가로 끝에서 끝까지 여백 없이 채우는 배치. 인쇄 용어 bleed에서 옴\n## 사용\n- 큰 사진, 강조 섹션, [[hero|히어로]]\n## 효과\n- 시원함: 화면이 넓어 보이고 몰입감이 큼\n- 리듬: 좁은 본문 사이에 넓은 섹션을 끼워 흐름을 나눔\n## 구현\n- 글 본문은 가운데 좁은 폭, 사진·강조 섹션만 전체 폭\n## 대안\n- [[grid-view|그리드]] 안에 두기: 여백을 일정하게 유지할 때',
    rel: ['hero', 'grid-view', 'z-pattern'],
    demo: {
      html: '<div class="bw"><div class="bb"><i></i><i></i><i></i></div><div class="cn"><i class="ln3 k"></i><i class="ln3 k"></i><i class="ln3 k" style="width:70%"></i></div><div class="fb k"><svg viewBox="0 0 120 40" preserveAspectRatio="xMidYMid slice"><rect width="120" height="40" fill="#cfe0f5"/><path d="M0 40 L30 16 L50 30 L70 18 L120 40Z" fill="#7d93ad"/></svg></div><div class="cn"><i class="ln3 k"></i><i class="ln3 k"></i></div><i class="ar l2"></i><i class="ar r2"></i></div>',
      css: '$ .bw{width:270px;height:178px;border:1px solid var(--ln);border-radius:10px;background:#fff;overflow:hidden;position:relative}$ .bb{height:14px;border-bottom:1px solid var(--ln);display:flex;gap:3px;align-items:center;padding:0 6px}$ .bb i{width:5px;height:5px;border-radius:50%;background:#d1d6db}' +
        '$ .bk{background:#e9ecf0;border-radius:4px}$ .ln3{display:block;height:4px;border-radius:2px;background:#d1d6db;margin-top:4px}$ .k{opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s}$ .k.on{opacity:1;transform:none}$.posed .k{opacity:1;transform:none;transition:none}' +
        '$ .cn{width:130px;margin:10px auto}$ .fb{height:66px}$ .fb svg{display:block;width:100%;height:100%}$ .ar{position:absolute;top:81px;width:10px;height:10px;border-top:2px solid #f04452;opacity:0;transition:opacity .3s}$ .ar.on{opacity:1}$ .l2{left:3px;border-left:2px solid #f04452;transform:rotate(-45deg)}$ .r2{right:3px;border-right:2px solid #f04452;transform:rotate(45deg)}',
      play: async S => { S.qa('.k').forEach(e => e.classList.remove('on')); S.off('.ar'); await S.w(300); for (const e of S.qa('.k')) { e.classList.add('on'); await S.w(160); } await S.w(300); S.on('.ar'); await S.w(1600); },
    },
  });


  T(N, {
    id: 'sidebar-layout', ko: '사이드바 레이아웃', en: 'Sidebar Layout',
    ai: 'Sidebar layout',
    desc: '화면 왼쪽(또는 오른쪽)에 세로 메뉴 띠를 고정하고 나머지에 본문을 두는 배치',
    aka: ['사이드바', '좌측 메뉴 레이아웃', '2단 레이아웃', '접히는 사이드바', 'Sidebar', 'Side navigation layout', 'Collapsible sidebar'],
    find: '왼쪽 세로 메뉴 고정 오른쪽 본문 관리자 화면 메뉴 접기 아이콘만 남음',
    more: '화면 한쪽에 세로 메뉴 띠(sidebar)를 두고, 나머지 넓은 곳에 본문을 두는 배치\n## 사용\n- 메뉴가 많은 관리자 화면, 메일, 문서 도구\n## 효과\n- 빠른 이동: 메뉴가 늘 보여 한 번에 이동\n- 현재 위치 확인: 선택한 메뉴가 강조됨\n## 구현\n- collapsible sidebar: 버튼으로 아이콘만 남게 접음\n- 화면이 좁으면 숨기고 햄버거 버튼으로 여는 [[drawer|내비게이션 드로어]]로 바꿈\n## 대안\n- [[lnb|LNB (로컬 내비게이션)]]: 한 섹션 안의 메뉴',
    rel: ['dashboard', 'lnb', 'drawer'],
    demo: {
      html: '<div class="bw"><div class="sl"><div class="sb3"><b class="tg">' + I.menu + '</b>' + [I.home, I.grid, I.cal, I.user].map(i => '<span>' + i + '<i class="ln3"></i></span>').join('') + '</div><div class="bd3"><i class="ln3" style="width:40%;height:7px;background:#b0b8c1"></i><div class="bk" style="height:60px;margin-top:8px"></div><i class="ln3"></i><i class="ln3"></i><i class="ln3" style="width:70%"></i></div></div></div>',
      css: '$ .bw{width:270px;height:178px;border:1px solid var(--ln);border-radius:10px;background:#fff;overflow:hidden;position:relative}$ .bb{height:14px;border-bottom:1px solid var(--ln);display:flex;gap:3px;align-items:center;padding:0 6px}$ .bb i{width:5px;height:5px;border-radius:50%;background:#d1d6db}' +
        '$ .bk{background:#e9ecf0;border-radius:4px}$ .ln3{display:block;height:4px;border-radius:2px;background:#d1d6db;margin-top:4px}$ .k{opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s}$ .k.on{opacity:1;transform:none}$.posed .k{opacity:1;transform:none;transition:none}' +
        '$ .sl{display:flex;height:100%}$ .sb3{width:86px;flex:none;padding:8px 7px;border-right:1px solid var(--ln);background:#f8f9fb;overflow:hidden;transition:width .35s}$ .sb3.mini{width:30px}$ .tg{display:grid;width:16px;height:16px;place-items:center;margin-bottom:8px;border-radius:4px}$ .tg.pressed{background:#e5e8eb}$ .sb3 .ic{width:12px;height:12px;flex:none;color:#6b7684}$ .sb3 span{display:flex;align-items:center;gap:6px;height:20px}$ .sb3 span .ln3{margin:0;flex:1;min-width:30px}$ .bd3{flex:1;padding:12px}',
      play: async S => { await S.w(700); await S.tap('.tg'); S.on('.sb3', 'mini'); await S.w(1300); await S.tap('.tg'); S.off('.sb3', 'mini'); await S.w(900); S.hide(); },
    },
  });

  T(N, {
    id: 'responsive', ko: '반응형 레이아웃', en: 'Responsive Layout',
    ai: 'Responsive layout',
    desc: '화면 너비에 따라 배치가 자동으로 바뀌는 구성',
    aka: ['반응형 웹', '반응형 디자인', '브레이크포인트', '모바일 대응', '적응형 레이아웃'],
    find: '화면 줄이면 배치가 바뀜 모바일 PC 다르게 3열에서 1열로 창 크기 따라',
    more: '화면 너비에 따라 배치가 자동으로 바뀌는 방식\n## 사용\n- 휴대폰, 태블릿, 데스크톱에서 모두 쓰는 웹사이트\n## 효과\n- 하나로 모두: 사이트 하나로 모든 화면 크기에 맞춤\n## 구현\n- breakpoint: 배치가 바뀌는 너비 기준(예: 768px)\n- 넓으면 여러 열, 좁으면 한 열 → [[grid-view|그리드]]\n- 좁으면 메뉴를 [[drawer|내비게이션 드로어]]로\n## 대안\n- 적응형(adaptive): 화면 크기별로 따로 만든 화면',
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
})();
