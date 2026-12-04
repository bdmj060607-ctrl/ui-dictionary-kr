/* 정보 표시 */
(function () {
  const N = 'display';

  T(N, {
    id: 'avatar', ko: '아바타', en: 'Avatar',
    ai: 'Avatar',
    desc: '사람을 나타내는 동그란 프로필 이미지',
    aka: ['프로필 사진', '프로필 이미지', '유저 아이콘', '프사'],
    find: '동그란 프로필 사진 사람 얼굴 동그라미 이니셜 동그라미',
    more: '사람을 나타내는 동그란 프로필 이미지예요. 사진이 없으면 이름 첫 글자나 기본 사람 아이콘을 보여 줘요.',
    ask: '댓글 작성자 이름 왼쪽에 32px 원형 avatar를 넣어 줘. 프로필 사진이 없으면 이름 첫 글자와 무작위 배경색으로 보여 줘.',
    rel: ['avatar-group', 'status-dot', 'badge'],
    demo: {
      html: '<div class="scr"><div class="avs"><div class="av im3 s1"></div><div class="av a2 s2">하</div><div class="av a3 s3">준</div><div class="av df s4">' + I.user + '</div></div><div class="lbl3"><span>사진</span><span>이니셜</span><span>이니셜</span><span>기본</span></div></div>',
      css: '$ .avs{display:flex;justify-content:space-around;align-items:center;height:70px}$ .av{transition:transform .3s cubic-bezier(.3,.9,.3,1.4)}$ .s1{width:52px;height:52px}$ .s2{width:42px;height:42px;font-size:15px}$ .s3{width:34px;height:34px}$ .s4{width:28px;height:28px}' +
        '$ .im3{background:radial-gradient(circle at 50% 38%,#ffd9c2 0 22%,transparent 23%),radial-gradient(circle at 50% 100%,#5c7cfa 0 45%,transparent 46%),#dbe4ff}$ .df{background:#e5e8eb;color:#8b95a1}$ .df .ic{width:16px;height:16px}' +
        '$ .lbl3{display:flex;justify-content:space-around;font-size:10px;color:var(--mut);font-weight:600}$ .av.pop{transform:scale(1.15)}',
      play: async S => { for (const n of [1, 2, 3, 4]) { S.on('.s' + n, 'pop'); await S.w(350); S.off('.s' + n, 'pop'); await S.w(150); } await S.w(800); },
      rest: 300,
    },
  });

  T(N, {
    id: 'avatar-group', ko: '아바타 그룹', en: 'Avatar Group / Avatar Stack',
    ai: 'Avatar stack',
    desc: '여러 사람의 아바타를 겹쳐 놓고 나머지는 +숫자로 줄임',
    aka: ['아바타 스택', '겹친 프로필', '참여자 목록', '+3 표시'],
    find: '프로필 사진 겹쳐서 여러명 +3 참여자 겹친 동그라미 함께하는 사람',
    more: '여러 사람의 avatar를 살짝 겹쳐 나열해요. 넘치는 인원은 ‘+5’ 같은 숫자 원으로 보여 줘요. 참가자와 공동 작업자를 보여 줄 때 써요.',
    ask: '모임 카드 아래에 참가자 avatar stack을 넣어 줘. 최대 4명까지 겹쳐 보여 줘. 나머지 인원은 ‘+N’ 원으로 표시해 줘.',
    rel: ['avatar', 'badge'],
    parts: [
      ['.ag .av:nth-child(1)', 'Avatar', '프로필 사진', 0, 0],
      ['.ag .mr', 'Overflow count', '나머지 인원', 1, 0],
      ['.ag .av:nth-child(2)', 'Overlap', '겹친 부분', 0, 1],
    ],
    demo: {
      html: '<div class="scr"><div class="t3">주말 등산 모임</div><div class="t2">12월 13일 토요일 오전 8시</div><div class="ag mt12"><div class="av">민</div><div class="av a2">하</div><div class="av a3">준</div><div class="av a4">홍</div><div class="av mr">+5</div><span class="t2" style="margin-left:10px">9명 참여</span></div></div>',
      css: '$ .ag{display:flex;align-items:center}$ .ag .av{box-shadow:0 0 0 2.5px #fff;transition:margin .4s cubic-bezier(.3,.8,.3,1)}$ .ag .av+.av{margin-left:-9px}$ .mr{background:#e5e8eb;color:#4e5968;font-size:10px}' +
        '$ .ag.sp .av+.av{margin-left:4px}',
      play: async S => { await S.w(1200); S.on('.ag', 'sp'); await S.w(1200); S.off('.ag', 'sp'); await S.w(800); },
      rest: 200,
      live: S => {
        S.hoverable('.ag', 'sp');
      },
    },
  });

  T(N, {
    id: 'chip', ko: '칩', en: 'Chip',
    ai: 'Chip',
    desc: '짧은 정보·선택값을 담는 작은 알약 모양 요소',
    aka: ['필 버튼', '알약 버튼', '칩 버튼', 'Pill', '태그 버튼'],
    find: '알약 모양 동그란 네모 작은 버튼 선택된 키워드 둥근 라벨',
    more: '짧은 정보나 선택값을 담는 작은 알약 모양 요소예요. 누를 수 있다는 점이 tag와 달라요. 용도에 따라 filter chip, choice chip, input chip, suggestion chip으로 나눠요.',
    ask: '검색창 아래에 추천 검색어를 chip으로 보여 줘. chip을 누르면 그 검색어로 바로 검색해 줘.',
    rel: ['filter-chip', 'tag', 'tag-input', 'segmented'],
    parts: [
      ['.chip:nth-child(1)', 'Chip', '칩', 0, 0],
      ['.fld', 'Input filled by chip', '칩을 누르면 채워지는 칸', 1, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="t2">추천 검색어</div><div class="hstack mt4 wr"><span class="chip">크리스마스 선물</span><span class="chip">패딩</span><span class="chip">가습기</span><span class="chip">핫팩</span></div><div class="fld mt12"><span class="tx"></span></div></div>',
      css: '$ .wr{flex-wrap:wrap}',
      play: async S => {
        for (const n of [2, 4]) {
          const s = '.chip:nth-child(' + n + ')';
          await S.tap(s); S.on(s);
          S.txt('.tx', S.q(s).textContent); S.on('.fld');
          await S.w(800); S.off(s); S.off('.fld');
        }
        S.txt('.tx', ''); S.hide();
      },
      live: S => {
        S.onTap('.chip', c => { S.off('.chip'); c.classList.add('on'); S.txt('.tx', c.textContent); S.on('.fld'); setTimeout(() => { c.classList.remove('on'); S.off('.fld'); }, 900); });
      },
    },
  });

  T(N, {
    id: 'tag', ko: '태그', en: 'Tag / Label',
    ai: 'Status tag',
    desc: '상태나 분류를 알려 주는 작은 글자 상자',
    aka: ['라벨', '상태 라벨', '상태 뱃지', '플래그', '스티커'],
    find: '배송중 표시 작은 색깔 박스 상태 표시 품절 NEW BEST 라벨',
    more: '상태나 분류를 알려 주는 작은 글자 상자예요. ‘배송 중’, ‘품절’, ‘NEW’ 같은 것이에요. 누를 수 없어서 chip과 달라요. 색으로 종류를 나눠요.',
    ask: '주문 목록의 주문 상태를 색깔 status tag로 보여 줘. 결제 완료는 파랑, 배송 중은 주황, 배송 완료는 초록, 취소는 회색으로 해 줘.',
    rel: ['chip', 'badge', 'dot-badge'],
    demo: {
      html: '<div class="scr"><div class="or"><span class="grow">주문 #2041 · 머플러</span><i class="tg2 t0">결제 완료</i></div><div class="or"><span class="grow">주문 #2040 · 장갑</span><i class="tg2 t1">배송 중</i></div><div class="or"><span class="grow">주문 #2039 · 니트</span><i class="tg2 t2">배송 완료</i></div></div>',
      css: '$ .or{display:flex;align-items:center;padding:8px 0;border-bottom:1px solid var(--ln);font-size:11.5px}$ .or:last-child{border:0}' +
        '$ .tg2{font-style:normal;font-size:10px;font-weight:700;padding:3px 7px;border-radius:6px;transition:all .3s}$ .t0{background:#e8f1fe;color:#1b64da}$ .t1{background:#fff1e0;color:#d9480f}$ .t2{background:#e3f8ee;color:#0c8a5f}$ .t3{background:#f2f4f6;color:#6b7684}',
      play: async S => {
        const states = [['t0', '결제 완료'], ['t1', '배송 중'], ['t2', '배송 완료']];
        const tg = S.qa('.tg2');
        await S.w(900);
        tg[0].className = 'tg2 t1'; tg[0].textContent = '배송 중';
        await S.w(900);
        tg[1].className = 'tg2 t2'; tg[1].textContent = '배송 완료';
        await S.w(1300);
        tg.forEach((t, i) => { t.className = 'tg2 ' + states[i][0]; t.textContent = states[i][1]; });
      },
    },
  });

  T(N, {
    id: 'status-dot', ko: '상태 표시 점', en: 'Status Indicator / Presence Dot',
    ai: 'Presence indicator',
    desc: '아바타 옆 작은 점으로 온라인·자리 비움 상태를 표시',
    aka: ['온라인 표시', '접속 상태', '프레즌스', '초록 불', '라이브 표시'],
    find: '초록 점 온라인 상태 접속중 표시 자리비움 노란 점 라이브 빨간 점',
    more: 'avatar 오른쪽 아래의 작은 점으로 접속 상태를 알려요. 초록은 온라인, 노랑은 자리 비움, 빨강은 방해 금지, 회색은 오프라인이에요.',
    ask: '채팅 상대 목록의 avatar 오른쪽 아래에 presence indicator를 붙여 줘. 온라인은 초록, 자리 비움은 노랑, 오프라인은 회색으로 해 줘.',
    rel: ['avatar', 'dot-badge', 'badge'],
    demo: {
      html: '<div class="scr"><div class="pr"><div class="aw"><div class="av">민</div><i class="sd2 on"></i></div><div class="grow"><b>민지</b><div class="sm mut st3">온라인</div></div><span class="live"><i></i>LIVE</span></div><div class="pr"><div class="aw"><div class="av a3">준</div><i class="sd2 aw2"></i></div><div class="grow"><b>준호</b><div class="sm mut">자리 비움</div></div></div><div class="pr"><div class="aw"><div class="av a5">유</div><i class="sd2"></i></div><div class="grow"><b>유나</b><div class="sm mut">3시간 전</div></div></div></div>',
      css: '$ .pr{display:flex;align-items:center;gap:10px;padding:5px 0}$ .aw{position:relative}$ .sd2{position:absolute;right:-1px;bottom:-1px;width:10px;height:10px;border-radius:50%;background:#b0b8c1;box-shadow:0 0 0 2px #fff;transition:background .3s}' +
        '$ .sd2.on{background:#20c997}$ .sd2.aw2{background:#fab005}$ .live{display:flex;align-items:center;gap:4px;font-size:9px;font-weight:800;color:#fff;background:var(--red);padding:2px 6px;border-radius:5px}$ .live i{width:5px;height:5px;border-radius:50%;background:#fff;animation:lv 1s infinite}@keyframes lv{50%{opacity:.2}}',
      play: async S => {
        await S.w(1300);
        S.off('.pr:nth-child(3) .sd2', 'x'); S.q('.pr:nth-child(3) .sd2').classList.add('on'); S.q('.pr:nth-child(3) .sm').textContent = '온라인';
        await S.w(1300);
        S.q('.pr:nth-child(3) .sd2').classList.remove('on'); S.q('.pr:nth-child(3) .sm').textContent = '3시간 전';
      },
    },
  });

  T(N, {
    id: 'truncate', ko: '말줄임표', en: 'Truncation / Ellipsis',
    ai: 'Text truncation with ellipsis',
    desc: '칸을 넘치는 글자를 잘라 끝에 ‘…’을 붙이는 처리',
    aka: ['말줄임', '엘립시스', '텍스트 자르기', '줄임표 처리', '...처리', 'Line Clamp'],
    find: '글자 잘림 점점점 ... 처리 한줄로 자르기 제목 길면 잘림 두줄 말줄임',
    more: '칸보다 긴 글자를 잘라 끝에 ‘…’을 붙여요. 한 줄만 남기거나 몇 줄까지 보여 주고 자를 수 있어요(line clamp). 전체 내용은 tooltip이나 상세 화면에서 보여 줘요.',
    ask: '상품명이 길면 두 줄까지만 보여 줘. 나머지는 ellipsis(…)로 잘라 줘(line clamp).',
    rel: ['read-more', 'tooltip'],
    demo: {
      html: '<div class="scr"><div class="pc2"><div class="th c5" style="width:50px;height:50px"></div><div class="tx3"><b class="nm3">[단독 특가] 프리미엄 구스다운 롱패딩 오버핏 후드 탈부착 겨울 아우터 5컬러</b><span>89,000원</span></div></div><div class="ln4"><span>1줄</span><span>2줄</span><span>전체</span></div></div>',
      css: '$ .pc2{display:flex;gap:10px;align-items:flex-start}$ .tx3{flex:1;min-width:0}$ .nm3{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:1;overflow:hidden;font-size:12px;line-height:1.4;transition:all .3s}$ .nm3.l2{-webkit-line-clamp:2}$ .nm3.la{-webkit-line-clamp:5}' +
        '$ .tx3 span{display:block;font-size:11px;color:var(--mut);margin-top:3px}$ .ln4{display:flex;gap:4px;margin-top:12px}$ .ln4 span{font-size:10px;font-weight:700;padding:3px 8px;border-radius:6px;background:var(--bg2);color:var(--mut);transition:all .2s}$ .ln4 span.on{background:var(--ink);color:#fff}',
      play: async S => {
        const set = (k, cls) => { S.off('.ln4 span'); S.on('.ln4 span:nth-child(' + k + ')'); S.q('.nm3').className = 'nm3 ' + cls; };
        set(1, ''); await S.w(1200); set(2, 'l2'); await S.w(1200); set(3, 'la'); await S.w(1200); set(1, ''); await S.w(300);
      },
      rest: 400,
    },
  });

  T(N, {
    id: 'read-more', ko: '더보기 (글 펼치기)', en: 'Read More / Expandable Text',
    ai: 'Read more toggle',
    desc: '긴 글을 접어 두고 ‘더보기’를 누르면 전체를 펼침',
    aka: ['더보기', '펼치기', '접기', '전체 보기', 'See More', 'Show More'],
    find: '글 더보기 눌러서 펼치기 긴 글 접힘 ...더보기 접기',
    more: '긴 글을 몇 줄만 보여 주고 끝에 ‘더보기’를 붙여요. 누르면 전체가 펼쳐지고 ‘접기’로 바뀌어요. 목록에 항목을 더 불러오는 load more button과 달라요.',
    ask: '리뷰 본문에 read more toggle을 넣어 줘. 처음에는 3줄만 보여 줘. ‘더보기’를 누르면 전체를 펼치고 ‘접기’로 바꿔 줘.',
    rel: ['truncate', 'accordion', 'load-more'],
    parts: [
      ['.rv', 'Truncated text', '잘린 글', 1, 0],
      ['.mr2', 'Read more toggle', '더보기 버튼', 1, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="hstack"><div class="av a4" style="width:24px;height:24px">윤</div><b class="sm">윤아</b><span class="sm" style="color:#f5a623">★★★★★</span></div><p class="rv">두께감이 적당해서 한겨울에도 충분히 따뜻해요. 소매 기장도 딱 맞고 색감이 사진보다 더 예뻐요. 세탁 후에도 보풀이 거의 안 생겨서 만족합니다. 다른 색도 하나 더 사려고요!</p><span class="mr2">더보기</span></div>',
      css: '$ .rv{margin:8px 0 2px;font-size:11.5px;line-height:1.55;color:#333;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}$ .rv.on{-webkit-line-clamp:8}$ .mr2{font-size:11px;font-weight:700;color:var(--mut);border-radius:5px;padding:2px 3px;transition:background .15s}',
      play: async S => {
        await S.w(700);
        await S.tap('.mr2'); S.on('.rv'); S.txt('.mr2', '접기'); await S.w(1600);
        await S.tap('.mr2'); S.off('.rv'); S.txt('.mr2', '더보기'); await S.w(400);
        S.hide();
      },
      live: S => {
        S.onTap('.mr2', () => { const on = !S.q('.rv').classList.contains('on'); S.q('.rv').classList.toggle('on', on); S.txt('.mr2', on ? '접기' : '더보기'); });
      },
    },
  });

  T(N, {
    id: 'rolling-text', ko: '롤링 텍스트', en: 'Rolling Text / News Ticker',
    ai: 'Vertical news ticker',
    desc: '한 줄 공지나 순위가 위로 굴러가며 바뀌는 영역',
    aka: ['롤링', '롤링 공지', '실시간 검색어 롤링', '티커', '전광판'],
    find: '공지가 위로 넘어감 한줄 공지 바뀜 실시간 순위 위로 굴러감 흐르는 글자 전광판',
    more: '한 줄 공간에서 공지나 순위가 몇 초마다 위로 바뀌어요. 한국 웹에서는 ‘롤링’이라고 불러요. 글자가 옆으로 계속 흘러가는 형태는 marquee라고 해요.',
    ask: '헤더 아래 한 줄 공지 영역을 vertical news ticker로 만들어 줘. 공지 3개를 3초마다 위로 바꿔 줘.',
    rel: ['carousel', 'banner', 'marquee'],
    demo: {
      html: '<div class="scr"><div class="rl2"><b>공지</b><div class="vp"><div class="rt2"><span>12/10 새벽 서버 점검 안내</span><span>겨울 시즌 무료 배송 이벤트</span><span>개인정보 처리방침 변경 안내</span><span>12/10 새벽 서버 점검 안내</span></div></div></div><div class="rk mt8"><b>인기</b><div class="vp"><div class="rt3"><span><em>1</em>패딩</span><span><em>2</em>가습기</span><span><em>3</em>전기장판</span><span><em>1</em>패딩</span></div></div></div><div class="mq mt8"><div class="mqi">오늘만 전 상품 10% 추가 할인 · 무료 배송 · 신규 가입 쿠폰 지급 오늘만 전 상품 10% 추가 할인 · 무료 배송 · 신규 가입 쿠폰 지급 </div></div></div>',
      css: '$ .rl2,$ .rk{display:flex;align-items:center;gap:8px;background:var(--bg2);border-radius:9px;padding:0 10px;height:30px;font-size:11px}$ .rl2 b,$ .rk b{color:var(--b);font-size:10.5px;flex:none}' +
        '$ .vp{height:18px;overflow:hidden;flex:1}$ .rt2 span,$ .rt3 span{display:block;height:18px;line-height:18px;white-space:nowrap}$ .rt3 em{font-style:normal;font-weight:800;margin-right:6px;color:var(--red)}' +
        '$ .mq{overflow:hidden;background:var(--ink);color:#fff;border-radius:9px;height:26px;display:flex;align-items:center;font-size:10.5px;font-weight:600}$ .mqi{white-space:nowrap;animation:mq 9s linear infinite;padding-left:10px}@keyframes mq{to{transform:translateX(-50%)}}',
      play: async S => {
        for (let i = 1; i <= 3; i++) {
          await S.w(1000);
          await S.anim(400, t => { S.css('.rt2', { transform: 'translateY(' + (-18 * (i - 1 + t)) + 'px)' }); S.css('.rt3', { transform: 'translateY(' + (-18 * (i - 1 + t)) + 'px)' }); });
        }
        S.css('.rt2,.rt3', { transform: 'none' });
      },
      rest: 0,
    },
  });

  T(N, {
    id: 'count-up', ko: '카운트업 숫자', en: 'Count-up Animation / Number Ticker',
    ai: 'Count-up number animation',
    desc: '숫자가 0부터 목표값까지 빠르게 올라가며 표시됨',
    aka: ['숫자 애니메이션', '카운터 애니메이션', '숫자 롤링', '슬롯 숫자'],
    find: '숫자 올라감 0부터 숫자 증가 애니메이션 누적 숫자 실적 숫자 촤르륵',
    more: '숫자가 0부터 목표값까지 빠르게 올라가요. 통계나 성과를 강조할 때 써요. 숫자가 화면에 보일 때 시작해요.',
    ask: '서비스 소개 페이지의 ‘누적 가입자 1,250,000명’에 count-up number animation을 넣어 줘. 숫자가 화면에 보이면 0부터 올라가게 해 줘.',
    rel: ['progress-ring', 'kpi-card', 'reveal'],
    demo: {
      html: '<div class="scr" style="text-align:center"><div class="t2">누적 가입자</div><div class="big n1">0명</div><div class="hstack mt8" style="justify-content:center;gap:18px"><div><div class="t2">평점</div><b class="n2">0.0</b></div><div><div class="t2">재구매율</div><b class="n3">0%</b></div></div></div>',
      css: '$ .big{font-size:26px;font-variant-numeric:tabular-nums;color:var(--b)}$ b{font-size:15px;font-variant-numeric:tabular-nums}',
      play: async S => {
        await S.anim(1800, t => { S.txt('.n1', Math.round(1250000 * t).toLocaleString() + '명'); S.txt('.n2', (4.8 * t).toFixed(1)); S.txt('.n3', Math.round(87 * t) + '%'); }, 'out');
        await S.w(1300);
      },
    },
  });

  T(N, {
    id: 'chat-bubble', ko: '말풍선', en: 'Chat Bubble / Message Bubble',
    ai: 'Chat bubbles',
    desc: '채팅에서 내 메시지와 상대 메시지를 담는 둥근 상자',
    aka: ['채팅 버블', '메시지 버블', '대화 말풍선', '채팅 UI'],
    find: '채팅 말풍선 카톡 대화 오른쪽 내 메시지 왼쪽 상대 메시지 읽음 표시',
    more: '채팅에서 메시지를 담는 둥근 상자예요. 내 메시지는 오른쪽에 강조색으로, 상대 메시지는 왼쪽에 회색으로 둬요. 옆에 보낸 시간과 읽음 표시를 붙여요.',
    ask: '1:1 문의 화면을 chat bubbles 형태로 바꿔 줘. 내 메시지는 오른쪽 파란 말풍선, 상담원 메시지는 왼쪽 회색 말풍선이야. 옆에 보낸 시간을 작게 넣어 줘.',
    rel: ['typing-indicator', 'avatar'],
    demo: {
      html: '<div class="scr" style="height:176px;display:flex;flex-direction:column;justify-content:flex-end;gap:5px"></div>',
      css: '$ .m{display:flex;align-items:flex-end;gap:4px;animation:cbIn .3s cubic-bezier(.3,.9,.3,1.2)}$ .m.me{flex-direction:row-reverse}$ .bb{max-width:70%;padding:7px 11px;border-radius:14px;font-size:11.5px}' +
        '$ .yo .bb{background:var(--bg2);border-bottom-left-radius:4px}$ .me .bb{background:var(--b);color:#fff;border-bottom-right-radius:4px}$ .tm2{font-size:8.5px;color:var(--mut);text-align:right}$ .tm2 b{color:#f5a623;display:block}' +
        '@keyframes cbIn{from{opacity:0;transform:translateY(8px) scale(.95)}}',
      play: async S => {
        const box = S.q('.scr');
        const add = (who, t, rd) => { const m = document.createElement('div'); m.className = 'm ' + who; m.innerHTML = '<div class="bb">' + t + '</div><div class="tm2">' + (rd ? '<b>1</b>' : '') + '오후 2:1' + box.children.length + '</div>'; box.appendChild(m); return m; };
        add('yo', '안녕하세요! 무엇을 도와드릴까요?'); await S.w(900);
        const m = add('me', '배송지를 바꾸고 싶어요', true); await S.w(900);
        m.querySelector('.tm2 b').remove(); await S.w(300);
        add('yo', '네, 주문 번호를 알려 주세요 😊'); await S.w(1300);
      },
    },
  });

  T(N, {
    id: 'price', ko: '할인 가격 표시', en: 'Price with Discount',
    ai: 'Strikethrough discount price',
    desc: '원래 가격에 취소선을 긋고 할인율과 판매가를 강조',
    aka: ['취소선 가격', '정가 할인가', '할인율 표시', '세일 가격'],
    find: '취소선 가격 줄 그어진 가격 빨간 할인율 퍼센트 원가 할인가',
    more: '한국 쇼핑몰에서 정해진 가격 표시 형식이에요. 정가는 회색 취소선으로 보여 줘요. 할인율은 빨간 굵은 글씨로 앞에 둬요. 판매가는 검정 굵은 글씨로 보여 줘요.',
    ask: '상품 카드 가격을 strikethrough discount price로 보여 줘. 정가 49,000원은 회색 취소선으로 위에 둬. 그 아래에 빨간 ‘20%’와 굵은 ‘39,200원’을 넣어 줘.',
    rel: ['tag', 'card'],
    demo: {
      html: '<div class="scr" style="display:flex;gap:12px;align-items:center"><div class="th c4" style="width:72px;height:72px"></div><div><div class="sm">캐시미어 머플러</div><div class="og">49,000원</div><div class="hstack"><b class="rt4">20%</b><b class="sp3">39,200원</b></div><span class="tg3">오늘 출발</span></div></div>',
      css: '$ .og{font-size:11px;color:#b0b8c1;text-decoration:line-through;margin-top:2px;opacity:0;transition:opacity .3s}$ .rt4{color:var(--red);font-size:16px;opacity:0;transform:scale(.6);transition:all .3s cubic-bezier(.3,.9,.3,1.5)}$ .sp3{font-size:16px}' +
        '$ .tg3{display:inline-block;margin-top:5px;font-size:9px;font-weight:700;color:#0c8a5f;background:#e3f8ee;padding:2px 6px;border-radius:5px}$ .on{opacity:1 !important;transform:none !important}',
      init: S => S.txt('.sp3', '49,000원'),
      play: async S => {
        await S.w(800);
        S.on('.og'); await S.w(300); S.on('.rt4'); await S.w(200);
        await S.anim(600, t => S.txt('.sp3', Math.round((49000 - 9800 * t) / 100) * 100 > 0 ? (Math.round((49000 - 9800 * t) / 100) * 100).toLocaleString() + '원' : ''), 'out');
        await S.w(1500);
      },
    },
  });

  T(N, {
    id: 'highlight', ko: '검색어 하이라이트', en: 'Search Highlight',
    ai: 'Search term highlighting',
    desc: '결과 속에서 검색한 단어를 색으로 칠해 강조',
    aka: ['하이라이트', '키워드 강조', '매칭 강조', '형광펜 표시'],
    find: '검색한 글자 노란색 강조 형광펜 표시 일치하는 부분 굵게',
    more: '결과 안에서 검색한 단어를 색으로 칠해요. 왜 이 결과가 나왔는지 바로 알 수 있어요.',
    ask: '검색 결과 목록에 search term highlighting을 넣어 줘. 검색어와 같은 부분을 연노랑 배경으로 칠해 줘.',
    rel: ['search-bar', 'autocomplete'],
    demo: {
      html: '<div class="scr"><div class="fld">' + I.search + '<span class="tx"></span></div><div class="rs"><p>따뜻한 <span class="k">겨울</span> 니트 모음</p><p><span class="k">겨울</span>철 피부 관리 꿀팁</p><p>한 <span class="k">겨울</span>에도 끄떡없는 패딩</p></div></div>',
      css: '$ .fld .ic{color:var(--mut);width:15px;height:15px}$ .rs{margin-top:8px}$ .rs p{margin:0;padding:6px 2px;border-bottom:1px solid var(--ln);font-size:11.5px}$ .k{border-radius:3px;transition:background .4s,box-shadow .4s}$ .rs.on .k{background:#ffe066;box-shadow:0 0 0 2px #ffe066;font-weight:700}',
      play: async S => {
        S.on('.fld'); S.on('.tx', 'caret');
        await S.type('.tx', '겨울', 250);
        await S.w(300); S.on('.rs');
        await S.w(1800);
        S.off('.rs'); S.txt('.tx', ''); S.off('.fld'); S.off('.tx', 'caret');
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
    rel: ['count-up', 'card', 'progress-ring'],
    demo: {
      html: '<div class="kp"><div class="kc2"><span>오늘 매출</span><b>₩4.2M</b><em class="up">▲ 12.4%</em><svg viewBox="0 0 60 18" preserveAspectRatio="none"><path d="M0 14 L10 12 L20 13 L30 8 L40 9 L50 4 L60 2"/></svg></div><div class="kc2"><span>방문자</span><b>8,341</b><em class="dn2">▼ 3.1%</em><svg viewBox="0 0 60 18" preserveAspectRatio="none" class="r"><path d="M0 4 L10 6 L20 5 L30 9 L40 8 L50 12 L60 13"/></svg></div></div>',
      css: '$ .kp{display:flex;gap:8px}$ .kc2{width:128px;background:#fff;border-radius:12px;padding:10px;box-shadow:0 2px 8px rgba(30,40,70,.07);display:flex;flex-direction:column;gap:1px}' +
        '$ .kc2 span{font-size:10px;color:var(--mut);font-weight:600}$ .kc2 b{font-size:18px;letter-spacing:-.02em}$ .kc2 em{font-style:normal;font-size:10px;font-weight:700}$ .up{color:#0ca678}$ .dn2{color:var(--red)}' +
        '$ svg{width:100%;height:20px;margin-top:4px}$ svg{clip-path:inset(0 100% 0 0);animation:spk 1.2s .2s ease-out forwards}$ path{fill:none;stroke:#0ca678;stroke-width:2;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round}$ .r path{stroke:var(--red)}@keyframes spk{to{clip-path:inset(0 0 0 0)}}',
      play: async S => { await S.w(3000); },
    },
  });

  T(N, {
    id: 'kbd', ko: '단축키 표시', en: 'Keyboard Shortcut Hint (Kbd)',
    ai: 'Keyboard shortcut hint',
    desc: '메뉴 옆에 키보드 단축키를 키캡 모양으로 보여 줌',
    aka: ['키캡', 'Kbd', '단축키 힌트', '키보드 단축키 라벨'],
    find: '메뉴 옆 ctrl c 단축키 표시 키보드 키 모양 커맨드 키',
    more: '메뉴 옆에 ⌘C, Ctrl+K 같은 단축키를 작은 키 모양으로 보여 줘요. 숙련자가 더 빨리 쓰게 도와요. HTML의 <kbd> 태그로 만들어요.',
    ask: '편집 메뉴의 각 항목 오른쪽 끝에 keyboard shortcut hint를 넣어 줘. 회색 키 모양으로 그려 줘. Mac은 ⌘, Windows는 Ctrl로 보여 줘.',
    rel: ['command-palette', 'dropdown-menu', 'tooltip'],
    demo: {
      html: '<div class="scr" style="padding:6px;width:200px"><div class="mi2"><span>실행 취소</span><span class="ks"><kbd>⌘</kbd><kbd>Z</kbd></span></div><div class="mi2"><span>복사</span><span class="ks"><kbd>⌘</kbd><kbd>C</kbd></span></div><div class="mi2"><span>붙여넣기</span><span class="ks"><kbd>⌘</kbd><kbd>V</kbd></span></div><div class="mi2"><span>모두 선택</span><span class="ks"><kbd>⌘</kbd><kbd>A</kbd></span></div></div>',
      css: '$ .mi2{display:flex;justify-content:space-between;align-items:center;padding:6px 8px;border-radius:7px;font-weight:600;transition:background .15s}$ .mi2.on{background:var(--b2)}$ .ks{display:flex;gap:2px}' +
        '$ kbd{font:600 9.5px/1 inherit;min-width:17px;text-align:center;padding:3px 4px;border-radius:4px;background:var(--bg2);color:#4e5968;box-shadow:inset 0 -1.5px 0 #d1d6db;transition:all .1s}$ kbd.p{background:var(--b);color:#fff;box-shadow:none;transform:translateY(1px)}',
      play: async S => {
        for (const n of [2, 3]) {
          const r = '.mi2:nth-child(' + n + ')';
          S.on(r); await S.w(300);
          S.on(r + ' kbd:first-child', 'p'); await S.w(220); S.on(r + ' kbd:last-child', 'p'); await S.w(300);
          S.off(r + ' kbd', 'p'); await S.w(400); S.off(r);
        }
        await S.w(400);
      },
    },
  });

  T(N, {
    id: 'comparison-slider', ko: '비교 슬라이더', en: 'Comparison Slider / Before-After Slider',
    ai: 'Before-and-after comparison slider',
    desc: '두 이미지를 겹쳐 놓고 가운데 선을 끌어 전과 후를 비교',
    aka: ['비포 애프터 슬라이더', '전후 비교', '이미지 비교 슬라이더', 'Before/After Slider', 'Image Compare'],
    find: '전후 비교 사진 겹쳐서 선 끌기 비포 애프터 보정 전 후 가운데 선 좌우로',
    more: '같은 크기의 이미지 두 장을 겹쳐요. 가운데 세로선의 왼쪽은 ‘전’, 오른쪽은 ‘후’ 이미지를 보여 줘요. 선의 손잡이(handle)를 끌면 보이는 비율이 바뀌어요. 사진 보정, 리디자인, 지도 비교에 써요. 두 칸의 너비를 바꾸는 resizable split view와 달라요. 여기서는 두 이미지가 같은 자리에 겹쳐 있어요.',
    ask: '보정 전후 사진에 before-and-after comparison slider를 넣어 줘. 가운데 handle을 끌면 경계선을 옮겨 줘. 위쪽 모서리에 ‘Before’와 ‘After’ 라벨을 넣어 줘. 키보드 화살표로도 움직이게 해 줘.',
    rel: ['split-view', 'slider', 'lightbox'],
    parts: [
      ['.bf', 'Before image', '전 이미지', .06, .9],
      ['.af', 'After image', '후 이미지', .94, .9],
      ['.ln', 'Divider line', '경계선', .5, .2],
      ['.kn', 'Handle', '손잡이', 1, 0],
      ['.l1', 'Label', '라벨', 1.15, .5],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide cmp" style="--x:50%">' +
        '<div class="ly af"><div class="hd2"><b>매출</b><span>+12%</span></div><div class="bs">' + [40, 52, 47, 63, 70, 86].map(h => '<i style="height:' + h + '%"></i>').join('') + '</div></div>' +
        '<div class="ly bf"><div class="hd2"><b>매출</b><span>+12%</span></div><div class="bs">' + [40, 52, 47, 63, 70, 86].map(h => '<i style="height:' + h + '%"></i>').join('') + '</div></div>' +
        '<i class="ln"></i><span class="kn" role="slider" tabindex="0" aria-label="비교 위치" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">' + I.chevL + I.chevR + '</span>' +
        '<em class="lb l1">Before</em><em class="lb l2">After</em></div>',
      css: '$ .cmp{height:170px;padding:0;touch-action:none}$ .ly{position:absolute;inset:0;padding:14px}' +
        '$ .af{background:#fff}$ .af .hd2 span{color:var(--grn)}$ .af .bs i{background:var(--b)}' +
        '$ .bf{background:#f6f7f8;clip-path:inset(0 calc(100% - var(--x)) 0 0);filter:grayscale(1)}$ .bf .hd2 b,$ .bf .hd2 span{font-family:ui-monospace,Menlo,monospace;font-weight:500;color:#8b95a1}$ .bf .bs i{background:none;border:1.5px dashed #b0b8c1}' +
        '$ .hd2{display:flex;justify-content:space-between;align-items:baseline;margin-top:16px}$ .hd2 b{font-size:13px}$ .hd2 span{font-size:11px;font-weight:700}' +
        '$ .bs{display:flex;align-items:flex-end;gap:7px;height:96px;margin-top:10px}$ .bs i{flex:1;border-radius:3px 3px 0 0}' +
        '$ .ln{position:absolute;top:0;bottom:0;left:var(--x);width:2px;margin-left:-1px;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.12)}' +
        '$ .kn{position:absolute;top:50%;left:var(--x);width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;color:#4e5968;cursor:ew-resize;outline:none}' +
        '$ .kn .ic{width:11px;height:11px;margin:0 -2px}$ .kn:focus-visible{box-shadow:0 0 0 3px var(--b)}' +
        '$ .lb{position:absolute;top:8px;font:600 9px/1 ui-monospace,Menlo,monospace;letter-spacing:.06em;text-transform:uppercase;font-style:normal;padding:4px 6px;border-radius:4px;background:rgba(25,31,40,.72);color:#fff}$ .l1{left:8px}$ .l2{right:8px}' +
        '$.live .cmp{cursor:ew-resize}',
      play: async S => {
        const c = S.q('.cmp'), W = c.offsetWidth;
        let x = .5;
        const set = v => { x = v; c.style.setProperty('--x', v * 100 + '%'); };
        await S.to('.kn');
        for (const to of [.82, .18, .5]) {
          const x0 = x;
          await S.drag((to - x0) * W, 0, 900, t => set(x0 + (to - x0) * t));
          await S.w(350);
        }
        S.hide();
      },
      live: S => {
        const c = S.q('.cmp'), kn = S.q('.kn');
        const set = v => {
          v = Math.max(0, Math.min(1, v));
          c.style.setProperty('--x', v * 100 + '%');
          kn.setAttribute('aria-valuenow', Math.round(v * 100));
        };
        S.grab(c, x => set((x - c.offsetLeft) / c.offsetWidth));
        kn.addEventListener('keydown', e => {
          const v = +kn.getAttribute('aria-valuenow') / 100;
          if (e.key === 'ArrowLeft') { set(v - .05); e.preventDefault(); }
          if (e.key === 'ArrowRight') { set(v + .05); e.preventDefault(); }
        });
      },
    },
  });

  T(N, {
    id: 'odometer', ko: '오도미터 숫자', en: 'Odometer / Rolling Digits',
    ai: 'Odometer number animation',
    desc: '자릿수마다 숫자 띠가 위로 굴러가며 새 값으로 바뀜',
    aka: ['롤링 숫자', '슬롯 숫자', '숫자 굴리기', 'Rolling Number', 'Slot Counter'],
    find: '숫자가 자리마다 위로 굴러감 슬롯머신 숫자 자동차 주행거리 숫자 바뀜',
    more: '자릿수마다 0~9가 적힌 세로 띠가 있어요. 값이 바뀌면 띠가 위로 굴러 새 숫자에 멈춰요. 자동차 주행거리계에서 이름이 왔어요. 값을 한 번에 세어 올리는 count-up과 달리 바뀐 자리만 굴러가요.',
    ask: '좋아요 수에 odometer number animation을 넣어 줘. 숫자가 바뀌면 바뀐 자릿수만 위로 굴려 줘. 시간은 0.6초야.',
    rel: ['count-up', 'flip-clock', 'kpi-card'],
    parts: [
      ['.od', 'Digit reel', '자릿수마다 도는 숫자 띠', .9, -.1],
    ],
    demo: {
      html: '<div class="scr" style="text-align:center"><div class="t2">오늘 방문자</div><div class="od mt4"></div><div class="mt8"><span class="btn sm2 gr plus">+ 새로고침</span></div></div>',
      css: '$ .od{display:inline-flex;font-size:34px;font-weight:800;letter-spacing:-0.02em;font-variant-numeric:tabular-nums;height:40px;line-height:40px;overflow:hidden}' +
        '$ .dg{display:flex;flex-direction:column;transition:transform .7s cubic-bezier(.3,.8,.25,1)}$ .dg span{height:40px}$ .cm{padding:0 1px}',
      init: S => {
        S._odo = v => {
          const s = v.toLocaleString('en-US'), od = S.q('.od');
          if (od.children.length !== s.length) od.innerHTML = [...s].map(c => c === ',' ? '<span class="cm">,</span>' : '<span class="dg">' + '0123456789'.split('').map(d => '<span>' + d + '</span>').join('') + '</span>').join('');
          [...s].forEach((c, i) => { if (c !== ',') od.children[i].style.transform = 'translateY(' + (-40 * +c) + 'px)'; });
        };
        S._odo(1248);
      },
      play: async S => {
        for (const v of [1263, 1307, 1312]) { await S.w(700); await S.tap('.plus'); S._odo(v); await S.w(700); }
        S.hide();
      },
      live: S => {
        let v = 1248; const b = S.q('.plus'); b.style.cursor = 'pointer';
        b.addEventListener('click', () => { v += 1 + Math.floor(Math.random() * 60); S._odo(v); });
      },
    },
  });

  T(N, {
    id: 'flip-clock', ko: '플립 시계', en: 'Flip Clock / Split-flap Display',
    ai: 'Flip clock animation',
    desc: '숫자 카드의 위 절반이 아래로 넘어가며 다음 숫자로 바뀜',
    aka: ['플립 카운터', '스플릿 플랩', '넘김 숫자', 'Split-flap', 'Flip Counter'],
    find: '숫자 카드가 반으로 접히며 넘어감 공항 출발 안내판 탁상시계 카운트다운 넘기기',
    more: '숫자 카드가 위·아래 절반으로 나뉘어 있어요. 값이 바뀌면 위 절반이 아래로 넘어가요. 옛날 탁상시계와 공항 안내판에서 왔어요. 카운트다운 타이머에 자주 써요.',
    ask: '할인 마감 카운트다운을 flip clock animation으로 보여 줘. 시, 분, 초 카드를 나눠 줘. 초가 바뀔 때마다 위 절반이 아래로 넘어가게 해 줘.',
    rel: ['odometer', 'count-up'],
    parts: [
      ['.fc .cd3:nth-child(1)', 'Flip card', '숫자 카드', 0, 0],
      ['.fc .cd3:nth-child(4) .fl2', 'Top flap', '넘어가는 위 절반', 1, .3],
      ['.fc .sep', 'Separator', '구분 기호', .5, 0],
    ],
    demo: {
      html: '<div class="scr" style="text-align:center"><div class="t2">마감까지</div><div class="fc mt8"><span class="cd3"></span><span class="cd3"></span><span class="sep">:</span><span class="cd3"></span><span class="cd3"></span></div></div>',
      css: '$ .fc{display:inline-flex;align-items:center;gap:4px}$ .sep{font-size:22px;font-weight:800;color:var(--mut)}' +
        '$ .cd3{position:relative;width:32px;height:44px;perspective:200px;font-size:28px;font-weight:800;color:#fff;font-variant-numeric:tabular-nums}' +
        '$ .cd3 .h{position:absolute;left:0;right:0;height:22px;overflow:hidden;background:#2b313b}$ .cd3 .h>span{position:absolute;left:0;right:0;top:0;height:44px;line-height:44px;text-align:center}' +
        '$ .cd3 .t{top:0;border-radius:6px 6px 0 0}$ .cd3 .b{top:22px;border-radius:0 0 6px 6px;border-top:1px solid #161a20}$ .cd3 .b>span{top:-22px}' +
        '$ .cd3 .fl2{transform-origin:bottom;transition:transform .45s cubic-bezier(.5,0,.5,1);z-index:2;backface-visibility:hidden}$ .fl2.go{transform:rotateX(-180deg)}',
      init: S => {
        const cell = (d, n) => '<span class="h t"><span>' + n + '</span></span><span class="h b"><span>' + d + '</span></span><span class="h t fl2"><span>' + d + '</span></span>';
        S._flipSet = (el, d, n) => { el.innerHTML = cell(d, n == null ? d : n); };
        S._flip = async (el, from, to) => {
          el.innerHTML = '<span class="h t"><span>' + to + '</span></span><span class="h b"><span>' + from + '</span></span><span class="h t fl2"><span>' + from + '</span></span>';
          void el.offsetWidth; el.querySelector('.fl2').classList.add('go');
          setTimeout(() => { el.querySelector('.b span').textContent = to; }, 230);
        };
        const c = S.qa('.cd3'); ['0', '5', '0', '3'].forEach((d, i) => S._flipSet(c[i], d));
      },
      play: async S => {
        const c = S.qa('.cd3');
        for (const [a, b] of [['3', '2'], ['2', '1'], ['1', '0']]) { await S.w(800); S._flip(c[3], a, b); }
        await S.w(800); S._flip(c[3], '0', '9'); S._flip(c[2], '0', '5'); S._flip(c[1], '5', '4');
        await S.w(1200);
      },
      rest: 400,
    },
  });

  T(N, {
    id: 'typewriter', ko: '타자기 효과', en: 'Typewriter Effect',
    ai: 'Typewriter text animation',
    desc: '글자가 한 자씩 찍히고 끝에 커서가 깜박이는 효과',
    aka: ['타이핑 효과', '타이핑 애니메이션', '한 글자씩 나오기', 'Typing Animation', 'Typed Text'],
    find: '글자 한글자씩 써짐 커서 깜빡 타이핑 되는 문구 지웠다 다시 씀',
    more: '글자가 한 자씩 나타나고 끝에서 커서(|)가 깜박여요. 다 쓰면 잠시 멈췄다가 지우고 다음 문장을 써요. 랜딩 페이지 제목과 AI 답변 화면에서 자주 봐요.',
    ask: 'hero section 제목 뒤쪽 단어에 typewriter text animation을 넣어 줘. ‘디자이너를 위한’, ‘개발자를 위한’, ‘팀을 위한’을 차례로 쓰고 지워 줘. 끝에 깜박이는 커서를 넣어 줘.',
    rel: ['rotating-words', 'text-scramble', 'hero'],
    demo: {
      html: '<div class="scr"><div class="t2">새 협업 도구</div><div class="tw mt4"><span class="tt"></span><i class="cr2"></i></div><div class="t1" style="font-size:18px">일정 관리</div></div>',
      css: '$ .tw{font-size:18px;font-weight:800;color:var(--b);min-height:26px;display:flex;align-items:center}$ .cr2{width:2px;height:20px;background:var(--b);margin-left:2px;animation:blink 1s steps(1) infinite}',
      play: async S => {
        const tt = S.q('.tt');
        for (const w of ['디자이너를 위한', '개발자를 위한', '팀을 위한']) {
          for (const ch of w) { tt.textContent += ch; await S.w(110); }
          await S.w(1100);
          while (tt.textContent.length) { tt.textContent = tt.textContent.slice(0, -1); await S.w(45); }
          await S.w(250);
        }
      },
      rest: 0,
    },
  });

  T(N, {
    id: 'rotating-words', ko: '단어 바꾸기 효과', en: 'Rotating Words / Word Rotator',
    ai: 'Rotating words text animation',
    desc: '문장 속 한 단어만 위아래로 넘어가며 다른 단어로 바뀜',
    aka: ['단어 회전', '텍스트 로테이터', '바뀌는 문구', 'Word Rotator', 'Text Loop'],
    find: '제목 속 단어 하나만 계속 바뀜 위로 올라가며 다른 단어 문장 일부 회전',
    more: '문장은 그대로 두고 한 단어 자리만 몇 초마다 바뀌어요. 새 단어는 아래에서 올라오고 이전 단어는 위로 사라져요. 단어 길이에 맞춰 너비도 부드럽게 바뀌어요. 한 줄 공지를 통째로 바꾸는 vertical news ticker와 달리 문장 안의 단어만 바꿔요.',
    ask: 'hero 제목 ‘___를 더 빠르게’의 빈칸에 rotating words text animation을 넣어 줘. ‘회의’, ‘보고서’, ‘배포’를 2초마다 아래에서 위로 바꿔 줘.',
    rel: ['typewriter', 'rolling-text', 'hero'],
    parts: [
      ['.rw .wd.on', 'Rotating word', '바뀌는 단어', 1, 0],
      ['.st', 'Static text', '고정된 문장', 1, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="hl"><span class="rw"><span class="wd on">회의</span><span class="wd">보고서</span><span class="wd">배포</span></span><span class="st">를 더 빠르게</span></div><div class="t2 mt8">팀 업무를 자동으로 정리해요</div></div>',
      css: '$ .hl{font-size:20px;font-weight:800;display:flex;align-items:baseline;flex-wrap:wrap}$ .rw{position:relative;display:inline-block;height:28px;overflow:hidden;color:var(--b);transition:width .35s;vertical-align:bottom}' +
        '$ .wd{position:absolute;left:0;top:0;white-space:nowrap;transform:translateY(100%);opacity:0;transition:transform .4s cubic-bezier(.3,.8,.3,1),opacity .3s}$ .wd.on{transform:none;opacity:1}$ .wd.out{transform:translateY(-100%);opacity:0}',
      init: S => { const w = S.q('.wd.on'); S.q('.rw').style.width = w.offsetWidth + 'px'; },
      play: async S => {
        const ws = S.qa('.wd');
        for (let i = 1; i <= 3; i++) {
          await S.w(1400);
          const cur = ws[(i - 1) % 3], nx = ws[i % 3];
          nx.classList.remove('out'); void nx.offsetWidth;
          cur.classList.remove('on'); cur.classList.add('out'); nx.classList.add('on');
          S.q('.rw').style.width = nx.offsetWidth + 'px';
          setTimeout(() => cur.classList.remove('out'), 420);
        }
      },
      rest: 0,
    },
  });

  T(N, {
    id: 'text-shimmer', ko: '글자 반짝임', en: 'Text Shimmer',
    ai: 'Shimmering text (loading text shimmer)',
    desc: '글자 위로 밝은 빛줄기가 지나가며 처리 중임을 알림',
    aka: ['시머 텍스트', '반짝이는 글자', '생각 중 표시', 'Shimmer Text', 'Loading Text'],
    find: '글자 위로 빛 지나감 반짝이는 글자 생각 중 AI 답변 기다리는 중 회색 글자 빛',
    more: '회색 글자 위로 밝은 띠가 왼쪽에서 오른쪽으로 계속 지나가요. ‘생각하는 중…’처럼 처리 중인 상태를 글자로 알려요. AI 채팅 화면에서 흔해요. 회색 상자가 반짝이는 skeleton loader와 원리가 같아요.',
    ask: 'AI 답변을 기다리는 동안 ‘생각하는 중…’ 문구에 shimmering text를 넣어 줘. 회색 글자 위로 밝은 띠가 1.5초마다 지나가게 해 줘.',
    rel: ['skeleton', 'typing-indicator', 'spinner'],
    demo: {
      html: '<div class="scr"><div class="bq">이번 달 매출을 요약해 줘</div><div class="sh2 mt12">생각하는 중…</div><div class="sh2 s2 mt4">자료 3개를 읽고 있어요</div></div>',
      css: '$ .bq{margin-left:auto;width:max-content;max-width:80%;padding:7px 10px;border-radius:12px 12px 3px 12px;background:var(--b);color:#fff;font-size:11px;font-weight:600}' +
        '$ .sh2{font-size:13px;font-weight:700;color:transparent;background:linear-gradient(90deg,#8b95a1 0%,#8b95a1 40%,#e5e8eb 50%,#8b95a1 60%,#8b95a1 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;animation:shm 1.6s linear infinite}' +
        '$ .s2{font-size:10.5px;font-weight:500;animation-delay:.2s}@keyframes shm{from{background-position:100% 0}to{background-position:-150% 0}}',
      play: async S => { await S.w(3000); },
      rest: 0,
    },
  });

  T(N, {
    id: 'text-scramble', ko: '글자 뒤섞기 효과', en: 'Text Scramble / Decode Effect',
    ai: 'Text scramble (decode) animation',
    desc: '무작위 글자가 빠르게 바뀌다가 하나씩 제 글자로 맞춰짐',
    aka: ['디코드 효과', '해킹 효과', '스크램블 텍스트', 'Decode Text', 'Glitch Text'],
    find: '글자가 마구 바뀌다가 맞춰짐 해커 영화 암호 풀리는 글자 랜덤 문자 변함',
    more: '글자 자리마다 무작위 문자가 빠르게 바뀌어요. 왼쪽부터 하나씩 진짜 글자로 맞춰져요. 암호를 푸는 느낌을 줘요. 기술 제품 랜딩 페이지와 마우스를 올린 메뉴에 써요.',
    ask: '메뉴 링크에 마우스를 올리면 text scramble animation을 넣어 줘. 무작위 영문과 기호로 0.5초 동안 바뀌다가 왼쪽부터 원래 글자로 맞춰 줘.',
    rel: ['typewriter', 'text-shimmer', 'hover'],
    demo: {
      mouse: true,
      html: '<div class="scr" style="background:#111418;color:#e9edf2"><div class="sc2">NAME&nbsp;THE&nbsp;UI</div><div class="mn2 mt12"><span>WORK</span><span>ABOUT</span><span>CONTACT</span></div></div>',
      css: '$ .sc2{font:700 20px/1.2 ui-monospace,Menlo,monospace;letter-spacing:.04em}$ .mn2{display:flex;gap:14px;font:600 11px ui-monospace,Menlo,monospace;color:#8b95a1}$ .mn2 span.on{color:#fff}',
      init: S => {
        const CH = 'ABCDEFGHJKLMNPQRSTUVWXYZ#%&*+<>/=?';
        S._scr = async (el, text) => {
          const n = text.length;
          for (let f = 0; f <= n * 3; f++) {
            el.textContent = [...text].map((c, i) => (c === ' ' || i < f / 3) ? c : CH[Math.floor(Math.random() * CH.length)]).join('');
            await S.w(28);
          }
          el.textContent = text;
        };
      },
      play: async S => {
        await S.w(300);
        await S._scr(S.q('.sc2'), 'NAME THE UI');
        await S.w(400);
        for (const n of [1, 3]) {
          const s = '.mn2 span:nth-child(' + n + ')';
          await S.to(s); S.on(s); await S._scr(S.q(s), S.q(s).textContent); await S.w(300); S.off(s);
        }
        S.hide();
      },
    },
  });

  T(N, {
    id: 'marquee', ko: '마키 (흐르는 띠)', en: 'Marquee / Logo Ticker',
    ai: 'Infinite marquee (logo ticker)',
    desc: '로고나 문구가 옆으로 끊김 없이 계속 흘러가는 띠',
    aka: ['마키', '흐르는 텍스트', '로고 슬라이더', 'Logo Carousel', 'Infinite Scroll Ticker'],
    find: '옆으로 계속 흘러가는 로고 줄 끝없이 흐르는 문구 띠 고객사 로고 흐름',
    more: '같은 내용을 두 번 이어 붙여 옆으로 계속 흘려요. 끝과 처음이 이어져 끊김이 없어요. 고객사 로고 줄과 할인 문구 띠에 써요. 마우스를 올리면 멈추게 하는 경우가 많아요. 한 줄씩 위로 바뀌는 vertical news ticker와 달라요.',
    ask: '‘함께하는 회사’ 섹션의 로고들을 infinite marquee로 만들어 줘. 왼쪽으로 30초에 한 바퀴 흐르게 해 줘. 마우스를 올리면 멈추고, 양 끝은 흐리게 해 줘.',
    rel: ['rolling-text', 'carousel', 'scroll-fade'],
    parts: [
      ['.mq2', 'Track', '흐르는 띠', .15, 1],
      ['.mq2 .lg:nth-child(2)', 'Item', '항목', .5, 0],
      ['.mqw', 'Edge fade', '가장자리 흐림', .04, .5],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide"><div class="t2" style="text-align:center">함께하는 회사</div><div class="mqw mt8"><div class="mq2">' + ('<span class="lg">▲ Vertex</span><span class="lg">● Orbit</span><span class="lg">■ Quadra</span><span class="lg">✦ Nova</span><span class="lg">◆ Prism</span>').repeat(2) + '</div></div></div>',
      css: '$ .mqw{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent);mask-image:linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent)}' +
        '$ .mq2{display:flex;width:max-content;animation:mq2 12s linear infinite}$ .mqw.ps .mq2{animation-play-state:paused}@keyframes mq2{to{transform:translateX(-50%)}}' +
        '$ .lg{padding:8px 14px;font-size:13px;font-weight:800;color:#8b95a1;white-space:nowrap;transition:color .2s}$ .mqw.ps .lg{color:#4e5968}',
      play: async S => {
        await S.w(1500); await S.to('.mqw'); S.on('.mqw', 'ps'); await S.w(1300); S.off('.mqw', 'ps');
        await S.toXY(30, 10, 500); S.hide(); await S.w(800);
      },
      live: S => {
        const w = S.q('.mqw');
        w.addEventListener('pointerenter', () => w.classList.add('ps'));
        w.addEventListener('pointerleave', () => w.classList.remove('ps'));
      },
    },
  });

  T(N, {
    id: 'pie-chart', ko: '파이 차트', en: 'Pie Chart',
    ai: 'Pie chart',
    desc: '원을 부채꼴로 나눠 전체에서 각 항목이 차지하는 비율을 보여 줌',
    aka: ['원 그래프', '원형 차트', '파이 그래프', 'Pie Graph', 'Circle Chart'],
    find: '원 그래프 부채꼴 비율 나눠진 동그라미 퍼센트 점유율 원형',
    more: '원 하나를 100%로 보고 항목마다 부채꼴로 나눠요. 항목이 5개 이하일 때 읽기 쉬워요. 비슷한 크기끼리는 비교가 어려우니 값이나 %를 함께 적어요. 가운데를 비운 형태는 donut chart라고 해요.',
    ask: '지출 비율을 pie chart로 보여 줘. 항목은 식비, 교통, 쇼핑, 기타 4개야. 조각에 마우스를 올리면 그 조각을 살짝 밖으로 빼고 금액을 보여 줘. 오른쪽에 legend를 넣어 줘.',
    rel: ['donut-chart', 'kpi-card', 'progress-ring'],
    parts: [
      ['.pc svg', 'Slice', '조각', .78, .2],
      ['.lgd', 'Legend', '범례', 1, 0],
      ['.lgd div:nth-child(1) i', 'Color key', '색 표시', 0, 0],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide"><div class="t1">이번 달 지출</div><div class="pc mt8"><svg viewBox="-60 -60 120 120"></svg><div class="lgd"></div></div><div class="tip2"></div></div>',
      css: '$ .pc{display:flex;align-items:center;gap:16px}$ .pc svg{width:118px;height:118px;flex:none;overflow:visible}$ .pc path{transition:transform .2s;stroke:#fff;stroke-width:1.5}$ .pc path.on{transform:var(--o)}' +
        '$ .lgd{display:flex;flex-direction:column;gap:5px;font-size:10.5px;font-weight:600}$ .lgd div{display:flex;align-items:center;gap:6px}$ .lgd i{width:9px;height:9px;border-radius:2px}$ .lgd em{font-style:normal;color:var(--mut);margin-left:auto;padding-left:8px}' +
        '$ .tip2{position:absolute;padding:4px 7px;border-radius:6px;background:var(--ink);color:#fff;font-size:10px;font-weight:700;pointer-events:none;opacity:0;transition:opacity .15s}$ .tip2.on{opacity:1}',
      init: S => {
        const D = [['식비', 42, '#3182f6'], ['교통', 18, '#12b886'], ['쇼핑', 27, '#f5b83d'], ['기타', 13, '#c4cad1']];
        const hole = S.def.id === 'donut-chart' ? 34 : 0;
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
        for (const i of [0, 2, 1]) { await S.to('.pc path[data-i="' + i + '"]'); S._pie(i); await S.w(900); }
        S._pie(-1); await S.toXY(300, 40, 500); S.hide();
      },
      live: S => {
        S.qa('.pc path').forEach(p => { p.addEventListener('pointerenter', () => S._pie(+p.dataset.i)); p.addEventListener('pointerleave', () => S._pie(-1)); });
      },
    },
  });

  T(N, {
    id: 'donut-chart', ko: '도넛 차트', en: 'Donut Chart',
    ai: 'Donut chart',
    desc: '가운데가 빈 원형 차트로, 빈 자리에 합계를 적음',
    aka: ['도넛 그래프', '링 차트', '고리형 차트', 'Ring Chart', 'Doughnut Chart'],
    find: '가운데 구멍 뚫린 원 그래프 링 모양 비율 가운데 합계 숫자 도넛',
    more: 'pie chart의 가운데를 비운 형태예요. 빈 가운데에 합계나 핵심 숫자를 적어요. 조각을 길이로 비교하게 돼서 pie chart보다 조금 읽기 쉬워요. 한 가지 진행률만 보여 줄 때는 progress ring이 더 맞아요.',
    ask: '지출 비율을 donut chart로 보여 줘. 가운데에 ‘합계 132만’을 적어 줘. 조각에 마우스를 올리면 그 조각을 살짝 밖으로 빼고 금액을 보여 줘.',
    rel: ['pie-chart', 'progress-ring', 'kpi-card'],
    parts: [
      ['.pc svg', 'Ring segment', '고리 조각', .85, .25],
      ['.pc svg text', 'Center label', '가운데 숫자', 1, 0],
      ['.lgd', 'Legend', '범례', 1, 0],
    ],
    demo: null,
  });
  /* 도넛 차트는 파이 차트와 같은 예시를 쓰고, 가운데만 비운다 */
  window.TERMS.find(t => t.id === 'donut-chart').demo = window.TERMS.find(t => t.id === 'pie-chart').demo;
})();
