/* 목록·카드 */
(function () {
  const N = 'content';

  T(N, {
    id: 'card', ko: '카드', en: 'Card',
    ai: 'Card',
    desc: '사진·제목·설명을 하나의 둥근 상자로 묶은 단위',
    aka: ['카드 UI', '카드형 레이아웃', '타일', '카드 컴포넌트'],
    find: '둥근 네모 박스 사진이랑 제목 묶음 그림자 있는 상자 상품 카드',
    more: '관련 정보를 한 덩어리로 묶은 상자예요. 보통 둥근 모서리와 옅은 그림자가 있어요. 카드 전체를 누르면 상세 화면으로 가요.',
    ask: '여행지 목록을 card 형태로 바꿔 줘. 위에는 사진, 아래에는 제목과 가격을 넣어 줘. 모서리는 16px로 둥글게 하고 옅은 그림자를 줘.',
    rel: ['list', 'grid-view', 'press-state', 'skeleton'],
    parts: [
      ['.cd', 'Card', '카드', 0, .5],
      ['.cd .im', 'Media', '사진', 1, .5],
      ['.cd .tx b', 'Title', '제목', 1, .5],
      ['.cd .tx span', 'Supporting text', '보조 설명', .5, 1],
    ],
    anat: {
      side: { 2: 'r' },
      html: '<div class="sp cd sf"><div class="im"></div><div class="tx"><b>제주 한 달 살기</b><span class="cap">4박부터 · 320,000원</span></div></div>',
      css: '$ .cd{width:200px;overflow:hidden}$ .im{height:110px;background:#cfe0ff}$ .tx{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:10px 12px 12px}',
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
    id: 'list', ko: '리스트', en: 'List / List Item',
    ai: 'List view',
    desc: '같은 형식의 항목을 세로로 줄지어 놓은 것',
    aka: ['목록', '리스트 아이템', '셀', '테이블 뷰(iOS)', '리스트 뷰', '로우'],
    find: '세로 목록 한 줄씩 항목 줄줄이 메뉴 목록 설정 목록 행',
    more: '같은 형식의 항목을 세로로 줄지어 놓아요. 한 줄은 list item, row, cell이라고 해요. 왼쪽에 아이콘, 가운데에 제목, 오른쪽에 화살표나 스위치를 두는 구조가 흔해요.',
    ask: '설정 화면을 list view로 만들어 줘. 항목마다 왼쪽에 아이콘, 가운데에 제목, 오른쪽에 › 화살표를 넣어 줘. 항목 사이에 divider를 넣어 줘.',
    rel: ['card', 'divider', 'swipe-action', 'grid-view'],
    parts: [
      ['.li:nth-child(1) .ld', 'Leading icon', '앞 요소', 0, .5],
      ['.li:nth-child(1) .grow b', 'Primary text', '제목', .5, 0],
      ['.li:nth-child(3) .grow span', 'Secondary text', '보조 설명', .5, 1],
      ['.li:nth-child(1) em', 'Trailing meta', '뒤쪽 값', .5, 0],
      ['.li:nth-child(1) > .ic', 'Chevron', '이동 표시', 1, .5],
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
    id: 'accordion', ko: '아코디언·더보기', en: 'Accordion / Read More',
    ai: 'Accordion and read more toggle',
    desc: '접어 둔 내용을 눌러서 펼치고 다시 접는 UI',
    aka: ['아코디언', '접이식 메뉴', '펼침 메뉴', '익스팬더', 'Collapse', '토글 목록', 'FAQ 목록'],
    find: '누르면 펼쳐짐 접었다 폈다 자주 묻는 질문 FAQ 화살표 눌러서 내용 보기 글 더보기 긴 글 접힘',
    more: 'Accordion은 제목을 누르면 아래 내용이 펼쳐지고, 다시 누르면 접혀요. FAQ처럼 항목이 많을 때 써요. 하나만 펼치는 방식과 여러 개를 함께 펼치는 방식이 있어요.\n\nRead more toggle은 긴 글을 몇 줄만 보여 주고 끝에 ‘더보기’를 붙여요. 누르면 전체가 펼쳐지고 ‘접기’로 바뀌어요. 목록에 항목을 더 불러오는 load more button과 달라요.\n\n칸보다 긴 글자를 잘라 끝에 ‘…’을 붙이는 처리는 text truncation이에요. 한 줄만 남기거나 몇 줄까지 보여 주고 자를 수 있어요(line clamp).',
    ask: 'FAQ를 accordion으로 만들어 줘. 질문을 누르면 답을 부드럽게 펼치고 화살표를 위로 돌려 줘. 리뷰 본문에는 read more toggle을 넣어 줘. 처음에는 2줄만 보여 주고 ‘더보기’를 누르면 전체를 펼쳐 줘. 상품명이 길면 한 줄로 자르고 ellipsis(…)를 붙여 줘.',
    rel: ['tree', 'list', 'pagination'],
    parts: [
      ['.ac:nth-child(1) .q', 'Accordion header', '질문 줄', 0, .5],
      ['.ac:nth-child(1) .q .ic', 'Chevron', '펼침 화살표', 1, .5],
      ['.ac:nth-child(1) .a', 'Panel', '펼쳐지는 내용', 0, .5],
      ['.nm3', 'Text truncation (ellipsis)', '말줄임표', 1, .5],
      ['.rv', 'Truncated text', '잘린 글', 0, .5],
      ['.mr2', 'Read more toggle', '더보기 버튼', 1, .5],
    ],
    anat: {
      html: '<div class="sp s1"><div class="ac op"><div class="q">배송은 얼마나 걸리나요?' + I.chevD + '</div><div class="a">보통 2~3일 안에 도착해요.</div></div><div class="ac"><div class="q">주문을 취소할 수 있나요?' + I.chevD + '</div><div class="a">결제 후 1시간 안에는 바로 취소돼요.</div></div></div>' +
        '<div class="sp"><b class="nm3">[단독 특가] 프리미엄 구스다운 롱패딩 오버핏 후드 탈부착 겨울 아우터</b></div>' +
        '<div class="sp s3"><p class="rv">두께감이 적당해서 한겨울에도 충분히 따뜻해요. 소매 기장도 딱 맞고 색감이 사진보다 더 예뻐요. 세탁 후에도 보풀이 거의 안 생겨요.</p><span class="mr2">더보기</span></div>',
      css: '$ .s1{width:250px}$ .ac{border-bottom:1px solid #d1d6db}$ .ac:first-child{border-top:1px solid #d1d6db}$ .q{display:flex;align-items:center;justify-content:space-between;height:44px;font-weight:700}$ .q .ic{width:16px;height:16px;color:var(--mut)}' +
        '$ .op .q .ic{transform:rotate(180deg)}$ .a{padding:0 0 12px;color:#4e5968;font-size:12.5px}$ .ac:not(.op) .a{display:none}$ .q .ic{transition:transform .2s}$ .q,$ .mr2{cursor:pointer}$ .rv.ex{-webkit-line-clamp:unset}' +
        '$ .nm3{display:block;width:220px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}$ .s3{width:220px}$ .rv{margin:0;color:#4e5968;font-size:12.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}$ .mr2{display:inline-block;margin-top:4px;font-weight:700;color:var(--mut);font-size:12px}',
      // 왼쪽: 질문을 차례로 펼치고, 더보기로 글을 펼쳤다 접는다
      play: async S => {
        await S.tap('.ac:nth-child(2) .q'); S.off('.ac', 'op'); S.on('.ac:nth-child(2)', 'op'); await S.w(1000);
        await S.tap('.ac:nth-child(1) .q'); S.off('.ac', 'op'); S.on('.ac:nth-child(1)', 'op'); await S.w(700);
        await S.tap('.mr2'); S.on('.rv', 'ex'); S.txt('.mr2', '접기'); await S.w(1100);
        await S.tap('.mr2'); S.off('.rv', 'ex'); S.txt('.mr2', '더보기'); S.hide(); await S.w(500);
      },
      // 오른쪽: 질문 줄과 더보기를 직접 누른다
      live: root => {
        root.addEventListener('click', e => {
          const q = e.target.closest('.q');
          if (q) { const ac = q.parentNode, was = ac.classList.contains('op'); root.querySelectorAll('.ac').forEach(a => a.classList.remove('op')); ac.classList.toggle('op', !was); }
          const m = e.target.closest('.mr2');
          if (m) { const ex = root.querySelector('.rv').classList.toggle('ex'); m.textContent = ex ? '접기' : '더보기'; }
        });
      },
    },
    merged: [
      { id: 'read-more', ko: '더보기 (글 펼치기)', part: 'Read more toggle', en: 'Read more toggle',
        aka: ['더보기', '펼치기', '접기', '전체 보기', 'See More', 'Show More', 'Expandable Text'],
        find: '글 더보기 눌러서 펼치기 긴 글 접힘 ...더보기 접기' },
      { id: 'truncate', ko: '말줄임표', part: 'Text truncation (ellipsis)', en: 'Truncation / Ellipsis',
        aka: ['말줄임', '엘립시스', '텍스트 자르기', '줄임표 처리', '...처리', 'Line Clamp'],
        find: '글자 잘림 점점점 ... 처리 한줄로 자르기 제목 길면 잘림 두줄 말줄임' },
    ],
    demo: {
      html: '<div class="scr"><b class="nm3">[단독 특가] 프리미엄 구스다운 롱패딩 오버핏 후드 탈부착 겨울 아우터 5컬러</b><p class="rv">두께감이 적당해서 한겨울에도 충분히 따뜻해요. 소매 기장도 딱 맞고 색감이 사진보다 더 예뻐요. 세탁 후에도 보풀이 거의 안 생겨서 만족합니다.</p><span class="mr2">더보기</span>' +
        '<div class="fq"><div class="ac"><div class="q">배송은 얼마나 걸리나요?' + I.chevD + '</div><div class="a"><p>보통 2~3일 안에 도착해요.</p></div></div><div class="ac"><div class="q">주문을 취소할 수 있나요?' + I.chevD + '</div><div class="a"><p>배송 시작 전까지 취소할 수 있어요.</p></div></div></div></div>',
      css: '$ .nm3{display:block;font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}$ .rv{margin:6px 0 2px;font-size:11px;line-height:1.5;color:#333;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}$ .rv.on{-webkit-line-clamp:6}' +
        '$ .mr2{font-size:10.5px;font-weight:700;color:var(--mut);border-radius:5px;padding:2px 3px;transition:background .15s}' +
        '$ .fq{margin-top:6px;border-top:1px solid var(--ln)}$ .ac{border-bottom:1px solid var(--ln)}$ .ac:last-child{border:0}$ .q{display:flex;justify-content:space-between;align-items:center;padding:8px 0;font-weight:700;font-size:11.5px;transition:transform .12s}$ .q .ic{width:14px;height:14px;color:var(--mut);transition:transform .3s}' +
        '$ .a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s}$ .a p{overflow:hidden;margin:0;font-size:11px;color:#4e5968}$ .ac.on .a{grid-template-rows:1fr}$ .ac.on .a p{padding-bottom:8px}$ .ac.on .q .ic{transform:rotate(180deg)}',
      play: async S => {
        await S.w(600);
        await S.tap('.mr2'); S.on('.rv'); S.txt('.mr2', '접기'); await S.w(1400);
        await S.tap('.mr2'); S.off('.rv'); S.txt('.mr2', '더보기'); await S.w(500);
        await S.tap('.ac:nth-child(1) .q'); S.on('.ac:nth-child(1)'); await S.w(1000);
        await S.tap('.ac:nth-child(2) .q'); S.off('.ac'); S.on('.ac:nth-child(2)'); await S.w(1100);
        await S.tap('.ac:nth-child(2) .q'); S.off('.ac'); await S.w(500);
        S.hide();
      },
    },
  });

  T(N, {
    id: 'carousel', ko: '캐러셀·가로 스크롤', en: 'Carousel / Horizontal Scroll List',
    ai: 'Carousel',
    desc: '옆으로 넘겨 보는 영역: 한 장씩, 또는 자유롭게',
    aka: ['캐러셀', '슬라이더', '롤링 배너', '슬라이드 배너', '배너 슬라이드', '이미지 슬라이더', '스와이퍼'],
    find: '옆으로 넘기는 배너 자동으로 넘어가는 이미지 메인 배너 좌우 화살표 넘기기 옆으로 밀어서 보는 목록 오른쪽이 잘려 보임',
    more: 'Carousel은 여러 장의 내용을 한 자리에서 한 장씩 옆으로 넘겨 보여 줘요. 자동으로 넘어가거나 스와이프로 넘겨요. 아래 점(page indicator)으로 지금 몇 번째인지 알려요. 현재 점을 길쭉하게 늘리거나 ‘1/5’처럼 숫자로 보여 주기도 해요. 한국에서는 ‘롤링 배너’라고도 불러요.\n\nHorizontal scroll list는 옆으로 밀어서 보는 한 줄 목록이에요. 한 번에 여러 항목이 보여요. 다음 항목이 오른쪽에서 일부 보여서 더 있다는 걸 알려 줘요. 손을 떼면 항목이 정해진 위치에 맞춰 멈추는 효과를 scroll snap이라고 해요.',
    ask: '메인 상단에 이벤트 배너 carousel을 넣어 줘. 3초마다 자동으로 넘겨 줘. 아래에 page indicator dots를 넣어 줘. ‘최근 본 상품’은 horizontal scroll list로 만들어 줘. 다음 카드가 살짝 보이게 해 줘. 손을 떼면 카드 단위로 scroll snap되게 해 줘.',
    rel: ['hero', 'onboarding', 'swipe', 'card'],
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
      { id: 'page-indicator', ko: '페이지 인디케이터', part: 'Page indicator dots',
        aka: ['인디케이터', '도트 인디케이터', '페이지 컨트롤', '페이지 점', '캐러셀 점', 'Pagination dots'],
        find: '점 여러개 슬라이드 위치 동그라미 점 넘기기 몇번째 배너 점' },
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
    id: 'kanban', ko: '칸반 보드', en: 'Kanban Board',
    ai: 'Kanban board',
    desc: '할 일 카드를 단계별 열 사이로 끌어 옮기는 보드',
    aka: ['칸반', '보드 뷰', '태스크 보드', '스크럼 보드'],
    find: '할일 진행중 완료 열 카드 옮기기 트렐로 보드 업무 관리',
    more: '‘할 일 / 진행 중 / 완료’처럼 단계별 열을 둬요. 업무 카드를 끌어 다음 열로 옮겨요. Trello와 Jira가 대표적이에요.',
    ask: '업무 목록을 3열 kanban board로 보여 줘. 열은 ‘할 일 / 진행 중 / 완료’야. 카드를 끌어서 다른 열로 옮기게 해 줘.',
    rel: ['drag-drop', 'card'],
    parts: [
      ['.co:nth-child(1)', 'Column', '단계 열', .5, 1],
      ['.co:nth-child(1) b', 'Column header', '열 이름', 0, .5],
      ['.mv', 'Card', '업무 카드', 0, .5],
    ],
    anat: {
      html: '<div class="sp kb3"><div class="co"><b>할 일</b><div class="kc mv">로고 수정</div><div class="kc">문구 검토</div></div><div class="co"><b>진행 중</b><div class="kc">홈 화면</div></div><div class="co"><b>완료</b><div class="kc">회원가입</div></div></div>',
      css: '$ .kb3{position:relative;display:flex;gap:6px}$ .co{width:84px;min-height:130px;padding:6px;border-radius:8px;background:#e5e8eb;display:flex;flex-direction:column;gap:6px}$ .co b{font-size:12px;padding:2px 2px 0}' +
        '$ .kc{padding:8px;border-radius:6px;background:#fff;border:1px solid #d1d6db;font-size:11.5px}$ .kc{cursor:grab;touch-action:none;user-select:none}$ .kc.drag{position:absolute;z-index:3;border-color:var(--b);transform:rotate(-2deg)}$ .kc.slot{border:1px dashed #9aa4b0;background:none;padding:0}',
      // 직접 해 보기: 카드를 다른 열로 끌어 옮긴다
      live: (root, api) => {
        const kb = root.querySelector('.kb3');
        kb.addEventListener('pointerdown', e => {
          const it = e.target.closest('.kc');
          if (!it || it.classList.contains('slot') || e.button > 0) return;
          e.preventDefault();
          const slot = document.createElement('div'); slot.className = 'kc slot'; slot.style.height = it.offsetHeight + 'px';
          const l0 = it.offsetLeft, t0 = it.offsetTop, x0 = e.clientX, y0 = e.clientY;
          it.style.width = it.offsetWidth + 'px'; it.after(slot); it.classList.add('drag'); it.style.left = l0 + 'px'; it.style.top = t0 + 'px';
          it.setPointerCapture(e.pointerId);
          const move = ev => {
            it.style.left = l0 + ev.clientX - x0 + 'px'; it.style.top = t0 + ev.clientY - y0 + 'px';
            const co = [...kb.children].find(c => { const r = c.getBoundingClientRect(); return ev.clientX >= r.left - 3 && ev.clientX <= r.right + 3; });
            if (!co) return;
            const after = [...co.querySelectorAll('.kc')].filter(c => c !== it && c !== slot && c.getBoundingClientRect().top + c.offsetHeight / 2 < ev.clientY).pop();
            if (after) after.after(slot); else co.querySelector('b').after(slot);
          };
          const up = () => {
            it.removeEventListener('pointermove', move); it.removeEventListener('pointerup', up); it.removeEventListener('pointercancel', up);
            slot.replaceWith(it); it.classList.remove('drag'); it.style.cssText = ''; api.relayout();
          };
          it.addEventListener('pointermove', move); it.addEventListener('pointerup', up); it.addEventListener('pointercancel', up);
        });
      },
    },
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="padding:8px"><div class="kb3"><div class="co"><b>할 일</b><div class="kc mv">로고 수정</div><div class="kc">문구 검토</div></div><div class="co"><b>진행 중</b><div class="kc">홈 화면</div></div><div class="co"><b>완료</b><div class="kc dn">회원가입</div></div></div></div>',
      css: '$ .kb3{display:flex;gap:6px}$ .co{flex:1;background:var(--bg2);border-radius:9px;padding:6px;min-height:120px;display:flex;flex-direction:column;gap:5px}$ .co b{font-size:10px;color:var(--mut);padding:0 2px}' +
        '$ .kc{background:#fff;border-radius:7px;padding:7px;font-size:10.5px;font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.06);transition:box-shadow .2s}$ .kc.up{box-shadow:0 10px 18px rgba(0,0,0,.18);position:relative;z-index:3}$ .dn{color:var(--mut);text-decoration:line-through}' +
        '$ .ph2{height:30px;border-radius:7px;border:1.5px dashed #b0b8c1}',
      play: async S => {
        const c = S.q('.mv'), co2 = S.qa('.co')[1];
        await S.to(c);
        const ph = document.createElement('div'); ph.className = 'ph2';
        const a = S.pt(c), b0 = S.pt(co2.querySelector('.kc'), .5, 1);
        const dx = b0.x - a.x, dy = b0.y - a.y + 22;
        c.classList.add('up');
        await S.drag(dx, dy, 900, t => { c.style.transform = 'translate(' + dx * t + 'px,' + dy * t + 'px) rotate(' + 3 * Math.sin(t * Math.PI) + 'deg)'; if (t > .6 && !ph.parentNode) co2.appendChild(ph); });
        ph.remove(); c.style.transform = ''; c.classList.remove('up');
        co2.appendChild(c);
        await S.w(1200); S.hide();
      },
    },
  });

  T(N, {
    id: 'avatar', ko: '아바타', en: 'Avatar',
    ai: 'Avatar',
    desc: '사람을 나타내는 동그란 프로필 이미지',
    aka: ['프로필 사진', '프로필 이미지', '유저 아이콘', '프사'],
    find: '동그란 프로필 사진 사람 얼굴 동그라미 이니셜 동그라미',
    more: '사람을 나타내는 동그란 프로필 이미지예요. 사진이 없으면 이름 첫 글자나 기본 사람 아이콘을 보여 줘요. 오른쪽 아래의 작은 점은 presence indicator예요. 접속 상태를 알려요. 초록은 온라인, 노랑은 자리 비움, 빨강은 방해 금지, 회색은 오프라인이에요. 여러 사람은 avatar를 살짝 겹쳐 나열해요. 이것을 avatar stack이라고 해요. 넘치는 인원은 ‘+5’ 같은 숫자 원으로 줄여요. 참가자와 공동 작업자를 보여 줄 때 써요.',
    ask: '댓글 작성자 이름 왼쪽에 32px 원형 avatar를 넣어 줘. 프로필 사진이 없으면 이름 첫 글자와 무작위 배경색으로 보여 줘. avatar 오른쪽 아래에 presence indicator를 붙여 줘. 모임 카드에는 참가자 avatar stack을 넣어 줘. 4명까지 겹쳐 보여 주고 나머지는 ‘+N’ 원으로 표시해 줘.',
    rel: ['badge', 'chat-bubble'],
    parts: [
      ['.s1 .av', 'Image avatar', '사진 아바타', .5, 0],
      ['.s2 .av', 'Initials avatar', '이니셜 아바타', .5, 0],
      ['.s4 .av', 'Fallback avatar', '기본 아바타', .5, 0],
      ['.s2 .sd2', 'Presence indicator', '상태 표시 점', .5, 1],
      ['.ag', 'Avatar stack', '아바타 그룹', 0, .5],
      ['.ag .mr', 'Overflow count', '나머지 인원', 1, .5],
    ],
    anat: {
      html: '<div class="sp s1"><span class="av im3"><i></i></span></div><div class="sp s2"><span class="av a2">하</span><i class="sd2"></i></div><div class="sp s4"><span class="av df">' + I.user + '</span></div>' +
        '<div class="sp ag"><span class="av">민</span><span class="av a2">하</span><span class="av a3">준</span><span class="av a4">홍</span><span class="av mr">+5</span></div>',
      css: '$ .av{width:44px;height:44px;font-size:15px;box-shadow:0 0 0 2px #fff}$ .im3{background:#cfdcff;overflow:hidden;display:block;position:relative}$ .im3 i{position:absolute;left:12px;top:9px;width:20px;height:20px;border-radius:50%;background:#7d93c9}$ .im3::after{content:"";position:absolute;left:5px;top:31px;width:34px;height:30px;border-radius:50%;background:#7d93c9}' +
        '$ .sd2{position:absolute;right:0;bottom:0;width:12px;height:12px;border-radius:50%;background:var(--grn);border:2px solid #fff}$ .df{background:#e5e8eb;color:#9aa4b0}$ .df .ic{width:24px;height:24px}' +
        '$ .ag{display:flex}$ .ag .av{width:34px;height:34px;font-size:12px}$ .ag .av+.av{margin-left:-8px}$ .mr{background:#e5e8eb;color:#4e5968}',
    },
    merged: [
      { id: 'status-dot', ko: '상태 표시 점', part: 'Presence indicator', en: 'Status indicator',
        aka: ['온라인 표시', '접속 상태', '프레즌스', '초록 불', '라이브 표시', 'Presence dot'],
        find: '초록 점 온라인 상태 접속중 표시 자리비움 노란 점 라이브 빨간 점' },
      { id: 'avatar-group', ko: '아바타 그룹', part: 'Avatar stack', en: 'Avatar group',
        aka: ['아바타 스택', '겹친 프로필', '참여자 목록', '+3 표시'],
        find: '프로필 사진 겹쳐서 여러명 +3 참여자 겹친 동그라미 함께하는 사람' },
    ],
    demo: {
      html: '<div class="scr"><div class="avs"><span class="aw"><div class="av im3 s1"></div><i class="sd2 on"></i></span><span class="aw p2"><div class="av a2 s2">하</div><i class="sd2 aw2"></i></span><span class="aw"><div class="av a3 s3">준</div><i class="sd2"></i></span><span class="aw"><div class="av df s4">' + I.user + '</div></span></div><div class="lbl3"><span>사진</span><span>이니셜</span><span>이니셜</span><span>기본</span></div><div class="ag"><div class="av">민</div><div class="av a2">하</div><div class="av a3">준</div><div class="av a4">홍</div><div class="av mr">+5</div><span class="t2">9명 참여</span></div></div>',
      css: '$ .avs{display:flex;justify-content:space-around;align-items:center;height:70px}$ .aw{position:relative}$ .av{transition:transform .3s cubic-bezier(.3,.9,.3,1.4)}$ .s1{width:52px;height:52px}$ .s2{width:42px;height:42px;font-size:15px}$ .s3{width:34px;height:34px}$ .s4{width:28px;height:28px}' +
        '$ .im3{background:radial-gradient(circle at 50% 38%,#ffd9c2 0 22%,transparent 23%),radial-gradient(circle at 50% 100%,#5c7cfa 0 45%,transparent 46%),#dbe4ff}$ .df{background:#e5e8eb;color:#8b95a1}$ .df .ic{width:16px;height:16px}' +
        '$ .sd2{position:absolute;right:0;bottom:0;width:11px;height:11px;border-radius:50%;background:#b0b8c1;box-shadow:0 0 0 2px #fff;transition:background .3s}$ .s1+.sd2{right:2px;bottom:2px;width:13px;height:13px}$ .sd2.on{background:#20c997}$ .sd2.aw2{background:#fab005}' +
        '$ .lbl3{display:flex;justify-content:space-around;font-size:10px;color:var(--mut);font-weight:600}$ .av.pop{transform:scale(1.15)}' +
        '$ .ag{display:flex;align-items:center;margin-top:14px;padding-top:12px;border-top:1px solid var(--ln)}$ .ag .av{width:30px;height:30px;font-size:11px;box-shadow:0 0 0 2.5px #fff;transition:margin .4s cubic-bezier(.3,.8,.3,1)}$ .ag .av+.av{margin-left:-9px}$ .ag .mr{background:#e5e8eb;color:#4e5968;font-size:10px}$ .ag .t2{margin-left:10px}$ .ag.sp .av+.av{margin-left:4px}',
      play: async S => {
        for (const n of [1, 2, 3, 4]) { S.on('.s' + n, 'pop'); await S.w(350); S.off('.s' + n, 'pop'); await S.w(150); }
        await S.w(500);
        S.off('.p2 .sd2', 'aw2'); S.on('.p2 .sd2');
        await S.w(1200);
        S.off('.p2 .sd2'); S.on('.p2 .sd2', 'aw2');
        await S.w(500);
        S.on('.ag', 'sp'); await S.w(1200); S.off('.ag', 'sp'); await S.w(600);
      },
      rest: 300,
    },
  });

  T(N, {
    id: 'chat-bubble', ko: '말풍선', en: 'Chat Bubble / Message Bubble',
    ai: 'Chat bubbles',
    desc: '채팅에서 내 메시지와 상대 메시지를 담는 둥근 상자',
    aka: ['채팅 버블', '메시지 버블', '대화 말풍선', '채팅 UI'],
    find: '채팅 말풍선 카톡 대화 오른쪽 내 메시지 왼쪽 상대 메시지 읽음 표시',
    more: '채팅에서 메시지를 담는 둥근 상자예요. 내 메시지는 오른쪽에 강조색으로, 상대 메시지는 왼쪽에 회색으로 둬요. 옆에 보낸 시간과 읽음 표시를 붙여요. 상대가 메시지를 쓰는 동안에는 말풍선 안에서 점 세 개가 차례로 튀어요. 이것을 typing indicator라고 해요. 메시지가 오면 그 자리에 실제 말풍선이 나타나요.',
    ask: '1:1 문의 화면을 chat bubbles 형태로 바꿔 줘. 내 메시지는 오른쪽 파란 말풍선, 상담원 메시지는 왼쪽 회색 말풍선이야. 옆에 보낸 시간을 작게 넣어 줘. 상담원이 답을 쓰는 동안 typing indicator를 보여 줘.',
    rel: ['avatar', 'spinner'],
    parts: [
      ['.yo .bb', 'Received message', '받은 메시지', 0, .5],
      ['.me .bb', 'Sent message', '보낸 메시지', 1, .5],
      ['.me .tm2', 'Timestamp', '보낸 시간', 0, .5],
      ['.ty', 'Typing indicator', '입력 중 표시', 1, .5],
    ],
    anat: {
      side: { 2: 'l', 3: 'r' },
      html: '<div class="sp"><div class="yo"><span class="bb">내일 몇 시에 만나요?</span></div><div class="me"><span class="tm2">오후 3:12</span><span class="bb">7시 어때요?</span></div><div class="yo"><span class="bb ty"><i></i><i></i><i></i></span></div></div>',
      css: '$ .sp{width:240px;display:flex;flex-direction:column;gap:8px}$ .yo,$ .me{display:flex;align-items:flex-end;gap:6px}$ .me{justify-content:flex-end}$ .bb{padding:8px 12px;border-radius:14px;font-size:12.5px}' +
        '$ .yo .bb{background:#e5e8eb;border-bottom-left-radius:4px}$ .me .bb{background:var(--b);color:#fff;border-bottom-right-radius:4px}$ .tm2{font-size:10.5px;color:var(--mut)}' +
        '$ .ty{display:flex;gap:4px;padding:12px}$ .ty i{width:6px;height:6px;border-radius:50%;background:#8b95a1}$ .ty i+i{opacity:.6}$ .ty i+i+i{opacity:.35}',
    },
    merged: [
      { id: 'typing-indicator', ko: '입력 중 표시', part: 'Typing indicator',
        aka: ['타이핑 인디케이터', '작성 중 표시', '... 말풍선'],
        find: '채팅 점 세개 상대가 입력중 말풍선 점 메시지 쓰는 중' },
    ],
    demo: {
      html: '<div class="scr" style="height:176px;display:flex;flex-direction:column;justify-content:flex-end;gap:5px"></div>',
      css: '$ .m{display:flex;align-items:flex-end;gap:4px;animation:cbIn .3s cubic-bezier(.3,.9,.3,1.2)}$ .m.me{flex-direction:row-reverse}$ .bb{max-width:70%;padding:7px 11px;border-radius:14px;font-size:11.5px}' +
        '$ .yo .bb{background:var(--bg2);border-bottom-left-radius:4px}$ .me .bb{background:var(--b);color:#fff;border-bottom-right-radius:4px}$ .tm2{font-size:8.5px;color:var(--mut);text-align:right}$ .tm2 b{color:#f5a623;display:block}' +
        '$ .bb.ty{display:flex;gap:4px;padding:10px 12px}$ .ty i{width:6px;height:6px;border-radius:50%;background:#8b95a1;animation:dt2 1.1s infinite}$ .ty i:nth-child(2){animation-delay:.15s}$ .ty i:nth-child(3){animation-delay:.3s}@keyframes dt2{0%,60%,100%{transform:none;opacity:.45}30%{transform:translateY(-4px);opacity:1}}' +
        '@keyframes cbIn{from{opacity:0;transform:translateY(8px) scale(.95)}}',
      play: async S => {
        const box = S.q('.scr');
        const add = (who, t, rd) => { const m = document.createElement('div'); m.className = 'm ' + who; m.innerHTML = '<div class="bb">' + t + '</div><div class="tm2">' + (rd ? '<b>1</b>' : '') + '오후 2:1' + box.children.length + '</div>'; box.appendChild(m); return m; };
        add('yo', '안녕하세요! 무엇을 도와드릴까요?'); await S.w(900);
        const m = add('me', '배송지를 바꾸고 싶어요', true); await S.w(900);
        m.querySelector('.tm2 b').remove(); await S.w(300);
        const ty = add('yo', '<i></i><i></i><i></i>');
        const bb = ty.querySelector('.bb'), tm = ty.querySelector('.tm2');
        bb.classList.add('ty'); tm.style.visibility = 'hidden';
        await S.w(1800);
        bb.classList.remove('ty'); bb.textContent = '네, 주문 번호를 알려 주세요 😊'; tm.style.visibility = '';
        await S.w(1300);
      },
    },
  });

})();
