/* 묶음·레이아웃 */
(function () {
  const N = 'layout';

  T(N, {
    id: 'card', ko: '카드', en: 'Card',
    ai: 'Card',
    desc: '사진·제목·설명을 하나의 둥근 상자로 묶은 단위',
    aka: ['카드 UI', '카드형 레이아웃', '타일', '카드 컴포넌트'],
    find: '둥근 네모 박스 사진이랑 제목 묶음 그림자 있는 상자 상품 카드',
    more: '관련 정보를 한 덩어리로 묶은 상자예요. 보통 둥근 모서리와 옅은 그림자가 있어요. 카드 전체를 누르면 상세 화면으로 가요.',
    ask: '여행지 목록을 card 형태로 바꿔 줘. 위에는 사진, 아래에는 제목과 가격을 넣어 줘. 모서리는 16px로 둥글게 하고 옅은 그림자를 줘.',
    rel: ['list', 'grid-view', 'hover', 'skeleton'],
    parts: [
      ['.cd:nth-child(1)', 'Card', '카드', 0, 0],
      ['.cd:nth-child(1) .im', 'Media', '사진', 1, 0],
      ['.cd:nth-child(1) .tx b', 'Title', '제목', 1, 0],
      ['.cd:nth-child(1) .tx span', 'Supporting text', '보조 설명', 1, 1],
    ],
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
      live: S => {
        S.hoverable('.cd');
        S.pressable('.cd');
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
      ['.li:nth-child(1) .ld', 'Leading icon', '앞 요소', 0, 0],
      ['.li:nth-child(1) .grow b', 'Primary text', '제목', 1, 0],
      ['.li:nth-child(1) .grow span', 'Secondary text', '보조 설명', 1, 1],
      ['.li:nth-child(3) em', 'Trailing meta', '뒤쪽 값', .5, 0],
      ['.li:nth-child(1) > .ic', 'Chevron', '이동 표시', 1, 0],
    ],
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
      live: S => {
        S.q('.ann').style.display = 'none';
        S.onTap('.li', li => { li.classList.add('hl'); setTimeout(() => li.classList.remove('hl'), 250); });
      },
    },
  });

  T(N, {
    id: 'grid-view', ko: '그리드 뷰', en: 'Grid View',
    ai: 'Grid view',
    desc: '항목을 바둑판처럼 여러 열로 배치한 보기',
    aka: ['격자형', '갤러리 뷰', '바둑판 배열', '타일 뷰', '그리드 레이아웃'],
    find: '바둑판 모양 격자 2열 3열 사진 여러개 나란히 리스트 그리드 전환',
    more: '항목을 여러 열로 나란히 배치해요. 사진 중심 내용에는 grid view가, 글 중심 내용에는 list view가 잘 맞아요. 두 보기를 아이콘으로 바꾸는 기능도 흔해요.',
    ask: '상품 목록 오른쪽 위에 보기 전환 아이콘을 넣어 줘. 누르면 list view와 2열 grid view를 바꿔 줘.',
    rel: ['list', 'card', 'masonry', 'bento'],
    parts: [
      ['.vt', 'View toggle', '보기 전환 버튼', 1, 0],
      ['.gi:nth-child(1)', 'Grid item', '격자 항목', 0, 0],
    ],
    demo: {
      html: '<div class="scr" style="height:180px"><div class="between"><b>전체 상품</b><span class="vt">' + I.grid + '</span></div><div class="gv"><div class="gi"><i class="c1"></i><b>베레모</b></div><div class="gi"><i class="c3"></i><b>머플러</b></div><div class="gi"><i class="c4"></i><b>니트 장갑</b></div><div class="gi"><i class="c2"></i><b>털모자</b></div></div></div>',
      css: '$ .vt{width:26px;height:26px;border-radius:7px;display:grid;place-items:center;background:var(--bg2)}$ .vt .ic{width:14px;height:14px}' +
        '$ .gv{display:grid;grid-template-columns:1fr;gap:6px;margin-top:8px}$ .gi{display:flex;align-items:center;gap:8px;font-size:11px}$ .gi i{width:26px;height:26px;border-radius:7px;flex:none;transition:all .3s}' +
        '$ .gv.on{grid-template-columns:1fr 1fr 1fr 1fr}$ .gv.on .gi{flex-direction:column;align-items:flex-start;gap:3px}$ .gv.on .gi i{width:100%;height:58px;border-radius:9px}$ .gv.on b{font-size:9.5px}' +
        '$ .gv.fade{opacity:0;transition:opacity .15s}',
      play: async S => {
        for (let i = 0; i < 2; i++) {
          await S.w(800);
          await S.tap('.vt');
          S.on('.gv', 'fade'); await S.w(150);
          S.tg('.gv'); S.q('.vt').innerHTML = S.q('.gv').classList.contains('on') ? I.list : I.grid;
          S.off('.gv', 'fade');
          await S.w(800);
        }
        S.hide();
      },
      live: S => {
        S.onTap('.vt', () => { S.tg('.gv'); S.q('.vt').innerHTML = S.q('.gv').classList.contains('on') ? I.list : I.grid; });
      },
    },
  });

  T(N, {
    id: 'accordion', ko: '아코디언', en: 'Accordion',
    ai: 'Accordion',
    desc: '제목을 누르면 아래 내용이 펼쳐지고 접히는 목록',
    aka: ['접이식 메뉴', '펼침 메뉴', '익스팬더', 'Collapse', '토글 목록', 'FAQ 목록'],
    find: '누르면 펼쳐짐 접었다 폈다 자주 묻는 질문 FAQ 화살표 눌러서 내용 보기',
    more: '제목을 누르면 아래 내용이 펼쳐지고, 다시 누르면 접혀요. FAQ처럼 내용이 많을 때 써요. 하나만 펼치는 방식과 여러 개를 함께 펼치는 방식이 있어요.',
    ask: 'FAQ를 accordion으로 만들어 줘. 질문을 누르면 답을 부드럽게 펼치고 화살표를 위로 돌려 줘. 다른 질문을 펼치면 이전 질문은 접어 줘.',
    rel: ['tree', 'read-more', 'list'],
    parts: [
      ['.ac:nth-child(2) .q', 'Header', '질문 줄', 0, 0],
      ['.ac:nth-child(2) .q .ic', 'Chevron', '펼침 화살표', 1, 0],
      ['.ac:nth-child(2) .a', 'Panel', '펼쳐지는 내용', 1, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="t1">자주 묻는 질문</div><div class="ac"><div class="q">배송은 얼마나 걸리나요?' + I.chevD + '</div><div class="a"><p>보통 2~3일 안에 도착해요.</p></div></div><div class="ac"><div class="q">주문을 취소할 수 있나요?' + I.chevD + '</div><div class="a"><p>배송 시작 전까지 마이페이지에서 취소할 수 있어요.</p></div></div></div>',
      css: '$ .ac{border-bottom:1px solid var(--ln)}$ .ac:last-child{border:0}$ .q{display:flex;justify-content:space-between;align-items:center;padding:10px 0;font-weight:700;transition:transform .12s}$ .q .ic{width:14px;height:14px;color:var(--mut);transition:transform .3s}' +
        '$ .a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s}$ .a p{overflow:hidden;margin:0;font-size:11px;color:#4e5968}$ .ac.on .a{grid-template-rows:1fr}$ .ac.on .a p{padding-bottom:10px}$ .ac.on .q .ic{transform:rotate(180deg)}',
      play: async S => {
        await S.tap('.ac:nth-child(2) .q'); S.on('.ac:nth-child(2)'); await S.w(1100);
        await S.tap('.ac:nth-child(3) .q'); S.off('.ac'); S.on('.ac:nth-child(3)'); await S.w(1200);
        await S.tap('.ac:nth-child(3) .q'); S.off('.ac'); await S.w(500);
        S.hide();
      },
      live: S => {
        S.onTap('.ac .q', q => { const ac = q.parentNode, on = !ac.classList.contains('on'); S.off('.ac'); ac.classList.toggle('on', on); });
      },
    },
  });

  T(N, {
    id: 'divider', ko: '디바이더', en: 'Divider / Separator',
    ai: 'Divider',
    desc: '콘텐츠 영역 사이를 나누는 선이나 굵은 띠',
    aka: ['구분선', '세퍼레이터', '구분 띠', '섹션 구분', 'HR'],
    find: '가로줄 구분 선 회색 줄 영역 나누는 선 굵은 회색 띠',
    more: '내용 사이를 나누는 선이에요. 1px 얇은 선은 같은 그룹 안의 항목을 나눠요. 8~12px 두께의 회색 띠는 큰 섹션을 나눠요.',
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
    id: 'carousel', ko: '캐러셀', en: 'Carousel / Slider',
    ai: 'Carousel',
    desc: '여러 장의 콘텐츠를 옆으로 넘겨 보는 회전 영역',
    aka: ['슬라이더', '롤링 배너', '슬라이드 배너', '배너 슬라이드', '이미지 슬라이더', '스와이퍼'],
    find: '옆으로 넘기는 배너 자동으로 넘어가는 이미지 메인 배너 좌우 화살표 넘기기',
    more: '여러 장의 내용을 한 자리에서 옆으로 넘겨 보여 줘요. 자동으로 넘어가거나 스와이프로 넘겨요. 아래 점으로 현재 위치를 알려요. 한국에서는 ‘롤링 배너’라고도 불러요.',
    ask: '메인 상단에 이벤트 배너 carousel을 넣어 줘. 3초마다 자동으로 넘겨 줘. 좌우 스와이프도 되게 해 줘. 아래에 page indicator dots를 넣어 줘.',
    rel: ['page-indicator', 'horizontal-scroll', 'hero', 'onboarding'],
    parts: [
      ['.vw', 'Viewport', '보이는 영역', 0, 0],
      ['.sl2.a', 'Slide', '슬라이드', 1, 0],
      ['.ar2.r', 'Next arrow', '다음 화살표', 1, 0],
      ['.dts', 'Page dots', '쪽 점', 1, .5],
    ],
    demo: {
      html: '<div class="scr wide" style="padding:10px"><div class="vw"><div class="tr"><div class="sl2 a"><b>겨울 세일</b><span>최대 50%</span></div><div class="sl2 b"><b>신규 회원 쿠폰</b><span>첫 구매 10%</span></div><div class="sl2 c"><b>무료 배송 주간</b><span>12/1 ~ 12/7</span></div></div><span class="ar2 l">' + I.chevL + '</span><span class="ar2 r">' + I.chevR + '</span></div><div class="dts"><i class="on"></i><i></i><i></i></div></div>',
      css: '$ .vw{position:relative;overflow:hidden;border-radius:12px}$ .tr{display:flex;transition:transform .5s cubic-bezier(.3,.8,.3,1)}' +
        '$ .sl2{flex:none;width:100%;height:100px;padding:14px;color:#fff;display:flex;flex-direction:column;justify-content:flex-end}$ .sl2 b{font-size:15px}$ .sl2 span{font-size:10px;opacity:.85}' +
        '$ .a{background:linear-gradient(135deg,#3b5bdb,#748ffc)}$ .b{background:linear-gradient(135deg,#e8590c,#ffa94d)}$ .c{background:linear-gradient(135deg,#0ca678,#63e6be)}' +
        '$ .ar2{position:absolute;top:50%;margin-top:-12px;width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,.85);display:grid;place-items:center;transition:transform .12s}$ .ar2 .ic{width:13px;height:13px}$ .l{left:6px}$ .r{right:6px}' +
        '$ .dts{display:flex;justify-content:center;gap:5px;margin-top:8px}$ .dts i{width:6px;height:6px;border-radius:3px;background:#d1d6db;transition:all .3s}$ .dts i.on{width:16px;background:var(--ink)}',
      play: async S => {
        const go = i => { S.css('.tr', { transform: 'translateX(' + (-100 * i) + '%)' }); S.qa('.dts i').forEach((d, k) => d.classList.toggle('on', k === i)); };
        await S.w(1300); go(1);
        await S.w(1300);
        await S.tap('.r'); go(2);
        await S.w(1000);
        await S.tap('.l'); go(1);
        await S.w(700); S.hide();
        await S.w(500); go(0);
        await S.w(500);
      },
      rest: 300,
      live: S => {
        let i = 0;
        const go = n => { i = (n + 3) % 3; S.css('.tr', { transform: 'translateX(' + (-100 * i) + '%)' }); S.qa('.dts i').forEach((d, k) => d.classList.toggle('on', k === i)); };
        S.pressable('.ar2');
        S.onTap('.ar2.r', () => go(i + 1)); S.onTap('.ar2.l', () => go(i - 1));
        S.onTap('.dts i', (d, k) => go(k));
        const vw = S.q('.vw'); vw.style.touchAction = 'pan-y';
        let x0 = 0;
        S.grab(vw, (x, y, ph) => { if (ph === 'down') x0 = x; if (ph === 'up' && Math.abs(x - x0) > 30) go(i + (x < x0 ? 1 : -1)); });
      },
    },
  });

  T(N, {
    id: 'horizontal-scroll', ko: '가로 스크롤 목록', en: 'Horizontal Scroll List',
    ai: 'Horizontal scroll list',
    desc: '옆으로 밀어서 보는 한 줄짜리 목록',
    aka: ['가로 스크롤', '수평 스크롤', '스크롤 스냅', '가로 리스트', '횡스크롤'],
    find: '옆으로 밀어서 보는 목록 가로로 넘기는 카드 오른쪽이 잘려 보임 스냅',
    more: '옆으로 밀어서 보는 한 줄 목록이에요. 다음 카드가 화면 오른쪽에서 일부 보여서 더 있다는 걸 알려 줘요. 손을 떼면 카드가 정해진 위치에 맞춰 멈추는 효과를 scroll snap이라고 해요.',
    ask: '홈의 ‘최근 본 상품’을 horizontal scroll list로 만들어 줘. 다음 카드가 살짝 보이게 해 줘. 손을 떼면 카드 단위로 scroll snap되게 해 줘.',
    rel: ['carousel', 'chip', 'card'],
    parts: [
      ['.vw', 'Scroll container', '옆으로 넘기는 영역', 1, 0],
      ['.hc:nth-child(1)', 'Item', '항목', 0, 0],
      ['.hc:nth-child(4)', 'Peeking item', '살짝 보이는 다음 항목', 1, 0],
    ],
    demo: {
      html: '<div class="scr" style="padding:12px 0 12px 12px"><div class="t3">최근 본 상품</div><div class="vw"><div class="tr"><div class="hc"><i class="c1"></i>머그컵</div><div class="hc"><i class="c3"></i>러그</div><div class="hc"><i class="c4"></i>조명</div><div class="hc"><i class="c2"></i>화분</div><div class="hc"><i class="c5"></i>쿠션</div></div></div></div>',
      css: '$ .vw{overflow:hidden;margin-top:8px}$ .tr{display:flex;gap:8px}$ .hc{flex:none;width:82px;font-size:10px;font-weight:600}$ .hc i{display:block;height:82px;border-radius:10px;margin-bottom:4px}',
      play: async S => {
        const tr = S.q('.tr');
        let x = 0;
        for (const to of [-90 * 1 - 20, -180, -270]) {
          await S.to('.vw', { x: .7, y: .4 });
          const x0 = x, over = to - 25;
          await S.drag(-60, 0, 450, t => { x = x0 + (over - x0) * t; tr.style.transform = 'translateX(' + x + 'px)'; });
          const s0 = x, snap = Math.round(to / 90) * 90;
          await S.anim(350, t => { x = s0 + (snap - s0) * t; tr.style.transform = 'translateX(' + x + 'px)'; }, 'out');
          await S.w(350);
        }
        await S.anim(600, t => tr.style.transform = 'translateX(' + (x * (1 - t)) + 'px)');
        S.hide();
      },
      live: S => {
        const tr = S.q('.tr'), vw = S.q('.vw');
        const max = tr.scrollWidth - vw.offsetWidth + 12;
        let x = 0, x0 = 0, s0 = 0;
        vw.style.touchAction = 'pan-y'; vw.style.cursor = 'grab';
        const set = v => { x = Math.max(-max, Math.min(0, v)); tr.style.transform = 'translateX(' + x + 'px)'; };
        S.wheel(vw, e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) { set(x - (e.deltaX || e.deltaY)); } });
        S.grab(vw, (px, py, ph) => {
          if (ph === 'down') { x0 = px; s0 = x; tr.style.transition = 'none'; return; }
          set(s0 + px - x0);
          if (ph === 'up') { tr.style.transition = 'transform .3s cubic-bezier(.3,.8,.3,1)'; set(Math.round(x / 90) * 90); }
        });
      },
    },
  });

  T(N, {
    id: 'swipe-action', ko: '스와이프 액션', en: 'Swipe Actions',
    ai: 'Swipe actions',
    desc: '목록 항목을 옆으로 밀면 삭제 같은 버튼이 드러남',
    aka: ['밀어서 삭제', 'Swipe to Delete', '스와이프 메뉴', '숨은 버튼'],
    find: '밀어서 삭제 옆으로 밀면 빨간 삭제 버튼 왼쪽으로 밀기 리스트 밀기',
    more: '목록 항목을 옆으로 밀면 뒤에 숨은 ‘삭제’, ‘보관’ 버튼이 나와요. 끝까지 밀면 바로 실행되기도 해요. iOS 메일 앱이 대표적이에요.',
    ask: '알림 목록 항목에 swipe actions를 넣어 줘. 왼쪽으로 밀면 빨간 삭제 버튼을 보여 줘. 끝까지 밀면 바로 삭제해 줘.',
    rel: ['snackbar', 'swipe', 'list'],
    parts: [
      ['.sw3:first-child .fr2', 'List row', '목록 행', 0, 0],
      ['.ar3', 'Secondary action', '보조 동작', 0, 0],
      ['.dl', 'Destructive action', '삭제 동작', 1, 0],
    ],
    demo: {
      html: '<div class="scr" style="padding:8px"><div class="sw3"><div class="bk2"><span class="ar3">' + I.box + '보관</span><span class="dl">' + I.trash + '삭제</span></div><div class="fr2">' + H.rows([['주문하신 상품이 출발했어요', '오전 10:24', 'c3']]) + '</div></div><div class="sw3 mt4"><div class="fr2">' + H.rows([['리뷰를 남기면 포인트 적립', '어제', 'c4']]) + '</div></div></div>',
      css: '$ .sw3{position:relative;border-radius:10px;overflow:hidden}$ .bk2{position:absolute;inset:0;display:flex;justify-content:flex-end}$ .bk2 span{width:56px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;color:#fff;font-size:9px;font-weight:700}' +
        '$ .bk2 .ic{width:14px;height:14px}$ .ar3{background:#8b95a1}$ .dl{background:var(--red)}$ .fr2{position:relative;background:#fff}$ .row{background:var(--bg2);margin:0 !important}',
      play: async S => {
        const fr = S.q('.fr2');
        await S.to(fr, { x: .8 });
        await S.drag(-100, 0, 600, t => fr.style.transform = 'translateX(' + (-112 * t) + 'px)', 'out');
        await S.w(1000);
        await S.tap('.dl');
        S.css('.sw3:first-child', { transition: 'max-height .3s, opacity .3s', maxHeight: '0px', opacity: 0 });
        await S.w(900); S.hide();
      },
      live: S => {
        S.qa('.sw3').forEach(sw => {
          const fr = sw.querySelector('.fr2');
          if (!sw.querySelector('.bk2')) sw.insertAdjacentHTML('afterbegin', '<div class="bk2"><span class="ar3">' + I.box + '보관</span><span class="dl">' + I.trash + '삭제</span></div>');
          let x0 = 0, open = 0;
          fr.style.touchAction = 'pan-y'; fr.style.cursor = 'grab';
          S.grab(fr, (x, y, ph) => {
            if (ph === 'down') { x0 = x; fr.style.transition = 'none'; return; }
            const v = Math.max(-140, Math.min(0, open + x - x0));
            fr.style.transform = 'translateX(' + v + 'px)';
            if (ph === 'up') { open = v < -56 ? -112 : 0; fr.style.transition = 'transform .25s'; fr.style.transform = 'translateX(' + open + 'px)'; }
          });
          sw.querySelectorAll('.bk2 span').forEach(b => { b.style.cursor = 'pointer'; b.addEventListener('click', () => { sw.style.transition = 'max-height .3s, opacity .3s'; sw.style.maxHeight = sw.offsetHeight + 'px'; requestAnimationFrame(() => { sw.style.maxHeight = '0px'; sw.style.opacity = 0; }); }); });
        });
      },
    },
  });

  T(N, {
    id: 'drag-drop', ko: '드래그 앤 드롭 정렬', en: 'Drag and Drop Reorder',
    ai: 'Drag-and-drop reordering',
    desc: '손잡이를 잡고 끌어 항목 순서를 바꾸는 방식',
    aka: ['순서 변경', '드래그 정렬', '재정렬', 'Reorder', 'Sortable'],
    find: '끌어서 순서 바꾸기 손잡이 점 여섯개 위아래로 옮기기 드래그',
    more: '항목 옆의 손잡이(drag handle)를 잡고 끌어 순서를 바꿔요. 끄는 항목은 살짝 떠올라요. 다른 항목은 비켜서 자리를 내줘요.',
    ask: '즐겨찾기 목록에 drag-and-drop reordering을 넣어 줘. 항목 오른쪽에 drag handle을 둬. 끄는 항목은 살짝 떠오르게 해 줘.',
    rel: ['kanban', 'file-upload', 'list'],
    parts: [
      ['.di[data-i="1"] span', 'Drag handle', '끌기 손잡이', 1, 0],
      ['.di[data-i="1"]', 'Draggable item', '옮길 항목', 0, 0],
    ],
    demo: {
      html: '<div class="scr" style="padding:10px"><div class="dl2"><div class="di" data-i="0"><i class="c1"></i>출근 루틴<span>' + I.grip + '</span></div><div class="di" data-i="1"><i class="c3"></i>운동 기록<span>' + I.grip + '</span></div><div class="di" data-i="2"><i class="c2"></i>장보기<span>' + I.grip + '</span></div><div class="di" data-i="3"><i class="c4"></i>독서 메모<span>' + I.grip + '</span></div></div></div>',
      css: '$ .dl2{position:relative;height:148px}$ .di{position:absolute;left:0;right:0;height:34px;display:flex;align-items:center;gap:8px;padding:0 8px;border-radius:9px;background:var(--bg2);font-weight:600;transition:transform .25s,box-shadow .2s}' +
        '$ .di i{width:20px;height:20px;border-radius:6px}$ .di span{margin-left:auto;color:#b0b8c1}$ .di.up{box-shadow:0 10px 20px rgba(0,0,0,.18);background:#fff;z-index:2;transition:box-shadow .2s}',
      init: S => S.qa('.di').forEach((d, k) => d.style.transform = 'translateY(' + k * 38 + 'px)'),
      play: async S => {
        const ds = S.qa('.di');
        const d = ds[0];
        await S.to(d.querySelector('span'));
        d.classList.add('up');
        S.down();
        await S.w(200);
        await S.drag(0, 76, 900, t => {
          const y = 76 * t;
          d.style.transform = 'translateY(' + y + 'px) scale(1.03)';
          ds[1].style.transform = 'translateY(' + (y > 19 ? 0 : 38) + 'px)';
          ds[2].style.transform = 'translateY(' + (y > 57 ? 38 : 76) + 'px)';
        });
        d.style.transform = 'translateY(76px)'; d.classList.remove('up');
        await S.w(1000); S.hide();
      },
      live: S => {
        const ds = S.qa('.di');
        let order = ds.slice();
        const lay = skip => order.forEach((d, k) => { if (d !== skip) d.style.transform = 'translateY(' + k * 38 + 'px)'; });
        ds.forEach(d => {
          const h = d.querySelector('span'); h.style.cursor = 'grab'; h.style.touchAction = 'none';
          let y0 = 0, start = 0;
          S.grab(h, (x, y, ph) => {
            if (ph === 'down') { y0 = y; start = order.indexOf(d) * 38; d.classList.add('up'); return; }
            const ny = Math.max(0, Math.min(38 * (order.length - 1), start + y - y0));
            d.style.transform = 'translateY(' + ny + 'px) scale(1.03)';
            const k = Math.round(ny / 38);
            order = order.filter(e => e !== d); order.splice(k, 0, d);
            lay(d);
            if (ph === 'up') { d.classList.remove('up'); lay(); }
          });
        });
      },
    },
  });

  T(N, {
    id: 'table', ko: '테이블', en: 'Data Table',
    ai: 'Sortable data table',
    desc: '행과 열로 데이터를 정리하고, 머리글을 눌러 정렬하는 표',
    aka: ['데이터 테이블', '표', '그리드(데이터)', '정렬 가능한 표', 'Sortable Table'],
    find: '표 엑셀처럼 행 열 머리글 눌러서 정렬 오름차순 내림차순 화살표',
    more: '데이터를 행(row)과 열(column)로 보여 주는 표예요. 열 머리글을 누르면 그 기준으로 정렬돼요. 화살표 아이콘으로 정렬 방향을 보여 줘요.',
    ask: '주문 목록을 sortable data table로 만들어 줘. ‘금액’ 열 머리글을 누르면 금액순으로 정렬해 줘. 정렬 방향은 ▲▼ 아이콘으로 보여 줘.',
    rel: ['pagination', 'filter-chip', 'list'],
    parts: [
      ['thead', 'Header row', '머리글 행', 0, 0],
      ['.sh2', 'Sortable column header', '정렬할 수 있는 열 제목', 1, 0],
      ['.ar4', 'Sort indicator', '정렬 표시', 1, 1],
      ['tbody tr:nth-child(2)', 'Row', '행', 1, .5],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="padding:8px"><table><thead><tr><th>상품</th><th>수량</th><th class="sh2">금액 <span class="ar4">↕</span></th></tr></thead><tbody></tbody></table></div>',
      css: '$ table{width:100%;border-collapse:collapse;font-size:11px}$ th{text-align:left;font-size:10px;color:var(--mut);padding:7px 8px;border-bottom:1.5px solid var(--ln);font-weight:700}$ td{padding:7px 8px;border-bottom:1px solid var(--ln)}' +
        '$ th:last-child,$ td:last-child{text-align:right}$ .sh2{border-radius:6px;transition:background .15s}$ .sh2.on{color:var(--b)}$ .sh2.hv{background:var(--bg2)}$ tbody{transition:opacity .15s}',
      init: S => {
        S.rows = [['머그컵', 2, 18000], ['담요', 1, 39000], ['캔들', 3, 27000], ['슬리퍼', 1, 12000]];
        S.draw = () => S.q('tbody').innerHTML = S.rows.map(r => '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2].toLocaleString() + '원</td></tr>').join('');
        S.draw();
      },
      play: async S => {
        await S.to('.sh2'); S.on('.sh2', 'hv'); await S.w(300);
        for (const dir of [-1, 1]) {
          await S.tap('.sh2');
          S.on('.sh2'); S.txt('.ar4', dir < 0 ? '▼' : '▲');
          S.css('tbody', { opacity: 0 }); await S.w(150);
          S.rows.sort((a, b) => dir * (a[2] - b[2])); S.draw(); S.css('tbody', { opacity: 1 });
          await S.w(1100);
        }
        S.off('.sh2', 'hv'); S.hide();
      },
      live: S => {
        let dir = 0;
        S.hoverable('.sh2', 'hv');
        S.onTap('.sh2', () => {
          dir = dir === -1 ? 1 : -1;
          S.on('.sh2'); S.txt('.ar4', dir < 0 ? '▼' : '▲');
          S.rows.sort((a, b) => dir * (a[2] - b[2])); S.draw();
        });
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
    id: 'tree', ko: '트리 뷰', en: 'Tree View',
    ai: 'Tree view',
    desc: '폴더처럼 상위·하위 항목을 들여쓰기로 펼쳐 보는 구조',
    aka: ['트리', '계층 목록', '폴더 트리', '트리 메뉴', 'Nested List'],
    find: '폴더 안에 폴더 들여쓰기 펼치기 화살표 계층 구조 파일 탐색기',
    more: '폴더처럼 상위와 하위 항목을 들여쓰기로 보여 줘요. ▸를 누르면 하위 항목이 펼쳐져요. 파일 탐색기와 문서 목차에 써요.',
    ask: '사이드바의 문서 목록을 tree view로 만들어 줘. 폴더 옆 ▸를 누르면 하위 문서를 들여쓰기로 펼쳐 줘.',
    rel: ['accordion', 'breadcrumb', 'lnb'],
    parts: [
      ['.f1 em', 'Expand toggle', '펼침 화살표', 0, 0],
      ['.f1', 'Parent node', '상위 항목', 1, 0],
      ['.c1x .l2', 'Child node', '하위 항목', 1, 0],
    ],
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
    id: 'masonry', ko: '메이슨리 레이아웃', en: 'Masonry Layout',
    ai: 'Masonry grid',
    desc: '높이가 다른 카드를 벽돌처럼 빈틈없이 쌓는 배치',
    aka: ['핀터레스트 레이아웃', '벽돌 레이아웃', '워터폴 레이아웃', '엇갈린 그리드'],
    find: '핀터레스트처럼 높이 다른 사진 엇갈려 쌓임 벽돌 배치 들쭉날쭉 그리드',
    more: '높이가 다른 카드를 빈틈없이 쌓아요. 열마다 카드 높이가 달라요. Pinterest가 대표적이에요. 같은 높이로 줄을 맞추는 일반 grid와 달라요.',
    ask: '사진 갤러리를 2열 masonry grid로 바꿔 줘. 사진은 원래 비율을 유지해 줘. 높이가 달라도 빈틈없이 쌓아 줘.',
    rel: ['grid-view', 'bento', 'infinite-scroll'],
    demo: {
      html: '<div class="scr" style="padding:8px;height:180px;overflow:hidden"><div class="ms"><div class="cl3"><i class="c1" style="height:60px"></i><i class="c3" style="height:90px"></i><i class="c5" style="height:50px"></i></div><div class="cl3"><i class="c4" style="height:84px"></i><i class="c2" style="height:56px"></i><i class="c6" style="height:70px"></i></div><div class="cl3"><i class="c3" style="height:46px"></i><i class="c5" style="height:76px"></i><i class="c1" style="height:66px"></i></div></div></div>',
      css: '$ .ms{display:flex;gap:6px}$ .cl3{flex:1;display:flex;flex-direction:column;gap:6px}$ .cl3 i{display:block;border-radius:8px;opacity:0;transform:translateY(14px);transition:all .4s cubic-bezier(.3,.8,.3,1)}$ .cl3 i.on{opacity:1;transform:none}',
      play: async S => {
        const cols = S.qa('.cl3').map(c => Array.from(c.children));
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { cols[c][r].classList.add('on'); await S.w(140); }
        await S.w(1400);
        S.qa('.cl3 i').forEach(e => e.classList.remove('on'));
        await S.w(400);
      },
      rest: 0,
    },
  });

  T(N, {
    id: 'bento', ko: '벤토 그리드', en: 'Bento Grid',
    ai: 'Bento grid',
    desc: '크기가 다른 네모 칸을 도시락처럼 짜 맞춘 배치',
    aka: ['벤토 레이아웃', '도시락 레이아웃', '타일 레이아웃', '비대칭 그리드'],
    find: '크기 다른 칸 도시락 칸막이 큰 칸 작은 칸 섞인 그리드 애플 소개 페이지',
    more: '크고 작은 칸을 격자 위에 맞춰 넣는 배치예요. 핵심 기능은 큰 칸에, 부가 정보는 작은 칸에 둬요. 제품 소개 페이지에서 많이 써요.',
    ask: '기능 소개 섹션을 bento grid로 만들어 줘. 대표 기능은 2×2 큰 칸, 나머지는 1×1 작은 칸으로 해 줘.',
    rel: ['grid-view', 'masonry', 'card'],
    demo: {
      html: '<div class="scr wide" style="padding:8px"><div class="bg2"><div class="b1"><b>빠른 송금</b><span>수수료 0원</span></div><div class="b2"><b>카드</b></div><div class="b3"><b>적금</b></div><div class="b4"><b>투자</b><span>소수점 주식</span></div><div class="b5"><b>보험</b></div></div></div>',
      css: '$ .bg2{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:52px 52px 44px;gap:6px}$ .bg2>div{border-radius:10px;padding:8px;display:flex;flex-direction:column;justify-content:flex-end;opacity:0;transform:scale(.9);transition:all .35s cubic-bezier(.3,.9,.3,1.2)}$ .bg2>div.on{opacity:1;transform:none}' +
        '$ .bg2 b{font-size:11px}$ .bg2 span{font-size:9px;opacity:.75}' +
        '$ .b1{grid-column:span 2;grid-row:span 2;background:linear-gradient(140deg,#3182f6,#7fb2ff);color:#fff}$ .b1 b{font-size:14px}$ .b2{grid-column:span 2;background:#ffe5d0}$ .b3{background:#d3f9e6}$ .b4{grid-column:1/span 3;background:#ece5ff}$ .b5{grid-column:4;grid-row:2/span 2;background:#fff3bf}' +
        '$ .b3{grid-column:3;grid-row:2}',
      play: async S => {
        for (const c of ['.b1', '.b2', '.b3', '.b5', '.b4']) { S.on(c); await S.w(180); }
        await S.w(1600);
        S.off('.bg2>div'); await S.w(400);
      },
      rest: 0,
    },
  });

  T(N, {
    id: 'split-view', ko: '분할 화면', en: 'Split View / Resizable Panes',
    ai: 'Resizable split view',
    desc: '화면을 두 칸으로 나누고 가운데 경계선을 끌어 크기를 조절',
    aka: ['스플릿 뷰', '리사이저', '분할 패널', '마스터-디테일', '2단 레이아웃', '리사이즈 핸들'],
    find: '화면 두개로 나눔 가운데 선 끌어서 크기 조절 왼쪽 목록 오른쪽 내용',
    more: '화면을 두 칸으로 나눠요. 왼쪽에 목록, 오른쪽에 상세를 두는 구성을 master-detail이라고 해요. 가운데 경계선(resize handle)을 끌어 두 칸의 너비를 바꿔요.',
    ask: '메일 화면을 resizable split view로 만들어 줘. 왼쪽은 목록, 오른쪽은 본문이야. 가운데 경계선을 끌면 목록 너비를 바꿔 줘.',
    rel: ['side-sheet', 'lnb', 'responsive', 'comparison-slider'],
    parts: [
      ['.lp2', 'Master pane', '목록 칸', .9, 0],
      ['.hn', 'Resize handle', '경계선 손잡이', .5, .2],
      ['.rp2', 'Detail pane', '상세 칸', .95, 0],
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
      live: S => {
        const lp = S.q('.lp2'), scr = S.q('.scr'), hn = S.q('.hn');
        hn.style.touchAction = 'none';
        S.grab(hn, (x, y, ph) => {
          hn.classList.toggle('on', ph !== 'up');
          const w = Math.max(.2, Math.min(.75, (x - scr.offsetLeft) / scr.offsetWidth));
          lp.style.width = w * 100 + '%';
        });
      },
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
      ['.co:nth-child(1) b', 'Column header', '열 이름', 1, .5],
      ['.mv', 'Card', '업무 카드', 1, .5],
    ],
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
      live: S => {
        const cols = S.qa('.co');
        S.qa('.kc').forEach(c => {
          c.style.cursor = 'grab'; c.style.touchAction = 'none';
          let x0, y0;
          S.grab(c, (x, y, ph) => {
            if (ph === 'down') { x0 = x; y0 = y; c.classList.add('up'); return; }
            c.style.transform = 'translate(' + (x - x0) + 'px,' + (y - y0) + 'px) rotate(2deg)';
            if (ph === 'up') {
              c.classList.remove('up'); c.style.transform = '';
              const R = S.root.getBoundingClientRect();
              const tgt = cols.find(co => { const r = co.getBoundingClientRect(); return x + R.left >= r.left && x + R.left <= r.right; });
              if (tgt && tgt !== c.parentNode) tgt.appendChild(c);
            }
          });
        });
      },
    },
  });

  T(N, {
    id: 'hero', ko: '히어로 섹션', en: 'Hero Section',
    ai: 'Hero section',
    desc: '페이지 맨 위에서 가장 크게 핵심 메시지를 보여 주는 영역',
    aka: ['히어로 배너', '메인 비주얼', '키 비주얼', '첫 화면', '상단 비주얼', 'Above the Fold'],
    find: '홈페이지 맨 위 큰 이미지 큰 제목 메인 이미지 첫 화면 대표 문구',
    more: '페이지 맨 위에서 핵심 메시지를 가장 크게 보여 주는 영역이에요. 큰 제목, 짧은 설명, 핵심 버튼, 배경 이미지로 구성돼요. 한국 업계에서는 ‘메인 비주얼’이라고도 불러요.',
    ask: '랜딩 페이지 맨 위에 hero section을 만들어 줘. 큰 제목, 한 줄 설명, ‘무료로 시작하기’ 버튼을 넣어 줘. 오른쪽에는 앱 화면 이미지를 넣어 줘.',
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
    id: 'footer', ko: '푸터', en: 'Footer',
    ai: 'Footer',
    desc: '페이지 맨 아래 회사 정보·약관·고객센터를 모아 둔 영역',
    aka: ['하단 정보', '바닥글', '풋터', '사이트 하단', 'FNB'],
    find: '맨 아래 회사 정보 사업자 정보 약관 개인정보 처리방침 고객센터 번호',
    more: '페이지 맨 아래의 정보 영역이에요. 한국 웹사이트에는 사업자 정보, 이용약관, 개인정보 처리방침, 고객센터 연락처가 거의 꼭 들어가요.',
    ask: '모든 페이지 하단에 footer를 넣어 줘. 이용약관과 개인정보 처리방침 링크, 고객센터 번호, 사업자 정보를 넣어 줘. 글씨는 작은 회색으로 해 줘.',
    rel: ['gnb', 'hero'],
    demo: {
      html: '<div class="scr wide" style="padding:0;height:170px"><div class="ct">' + '<div style="padding:12px"><b>오늘의 추천</b>' + H.lines([90, 75, 85, 60, 92, 70]) + '</div>' + '<div class="ft2"><div class="lk2"><b>이용약관</b><b>개인정보 처리방침</b><span>고객센터</span></div><div class="inf">(주)모노마켓 · 대표 김모노 · 사업자등록번호 123-45-67890<br>고객센터 1588-0000 (평일 9시~18시)</div><div class="cp3">© 2026 MONO MARKET</div></div></div></div>',
      css: '$ .ct{transition:none}$ .ft2{background:#f7f8fa;border-top:1px solid var(--ln);padding:12px;font-size:9px;color:var(--mut)}$ .lk2{display:flex;gap:10px;font-size:10px;color:#4e5968;margin-bottom:6px}$ .lk2 b{color:var(--ink)}$ .inf{line-height:1.6}$ .cp3{margin-top:6px;font-weight:700}',
      play: async S => {
        const ct = S.q('.ct');
        const H2 = ct.offsetHeight - S.q('.scr').offsetHeight;
        await S.to('.scr', { y: .6 });
        await S.drag(0, -50, 1100, t => ct.style.transform = 'translateY(' + (-H2 * t) + 'px)', 'out');
        await S.w(1500);
        await S.anim(500, t => ct.style.transform = 'translateY(' + (-H2 * (1 - t)) + 'px)');
        S.hide();
      },
    },
  });

  T(N, {
    id: 'scroll-fade', ko: '스크롤 끝 흐림', en: 'Scroll-Edge Fade / Scroll Shadow',
    ai: 'Scroll-edge fade (scroll shadow)',
    desc: '목록 끝을 흐리게 하거나 그림자를 넣어 더 스크롤할 내용이 있다고 알림',
    aka: ['스크롤 그림자', '페이드 아웃 가장자리', '스크롤 힌트', 'Scroll Shadow', 'Fade Mask'],
    find: '목록 끝이 흐려짐 아래 더 있다는 표시 가장자리 그라데이션 스크롤 그림자 잘린 느낌',
    more: '스크롤되는 영역의 끝을 흐리게 해요. 내용이 더 있다는 신호예요. 맨 끝까지 내리면 흐림이 사라져요. 맨 위에서 내려오면 위쪽에도 흐림이 생겨요. CSS의 mask-image로 만들어요.',
    ask: '설정 목록에 scroll-edge fade를 넣어 줘. 아래에 더 내용이 있으면 아래 24px를 흐리게 해 줘. 맨 아래에 닿으면 흐림을 없애 줘. 위로 스크롤할 내용이 있으면 위쪽도 흐리게 해 줘.',
    rel: ['horizontal-scroll', 'list', 'scroll-progress'],
    parts: [
      ['.sf', 'Scroll container', '스크롤 영역', 1, 0],
      ['.sf', 'Bottom fade', '아래쪽 흐림', .5, .92],
    ],
    demo: {
      html: '<div class="scr"><div class="t1">새 기능</div><div class="sf mt8 bot"><div class="sfi">' + ['다크 모드', '빠른 검색', '공유 폴더', '오프라인 저장', '새 편집기', '단축키 설정', '팀 초대', '알림 묶기'].map((x, i) => '<div class="li2"><i class="th c' + (i % 6 + 1) + '"></i>' + x + '</div>').join('') + '</div></div></div>',
      css: '$ .sf{height:120px;overflow:hidden;position:relative;touch-action:none}$ .sfi{transition:transform .1s linear}$ .li2{display:flex;align-items:center;gap:8px;padding:6px 2px;font-size:11.5px;font-weight:600;border-bottom:1px solid var(--ln)}$ .li2 .th{width:18px;height:18px;border-radius:5px}' +
        '$ .sf.bot{-webkit-mask-image:linear-gradient(#000 70%,transparent);mask-image:linear-gradient(#000 70%,transparent)}$ .sf.top{-webkit-mask-image:linear-gradient(transparent,#000 30%);mask-image:linear-gradient(transparent,#000 30%)}' +
        '$ .sf.top.bot{-webkit-mask-image:linear-gradient(transparent,#000 30%,#000 70%,transparent);mask-image:linear-gradient(transparent,#000 30%,#000 70%,transparent)}',
      play: async S => {
        const sf = S.q('.sf'), inn = S.q('.sfi'), max = inn.offsetHeight - sf.offsetHeight;
        const set = y => { inn.style.transform = 'translateY(' + -y + 'px)'; sf.classList.toggle('top', y > 2); sf.classList.toggle('bot', y < max - 2); };
        await S.to('.sf', { y: .7 });
        await S.drag(0, -50, 1000, t => set(max * t), 'out');
        await S.w(800);
        await S.drag(0, 50, 1000, t => set(max * (1 - t)), 'out');
        S.hide();
      },
      live: S => {
        const sf = S.q('.sf'), inn = S.q('.sfi'), max = inn.offsetHeight - sf.offsetHeight;
        let y = 0, last = 0;
        const set = v => { y = Math.max(0, Math.min(max, v)); inn.style.transform = 'translateY(' + -y + 'px)'; sf.classList.toggle('top', y > 2); sf.classList.toggle('bot', y < max - 2); };
        S.wheel(sf, e => { set(y + e.deltaY * .4); });
        S.grab(sf, (x, yy, ph) => { if (ph !== 'down') set(y - (yy - last)); last = yy; });
      },
    },
  });
})();
