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
    demo: {
      html: '<div class="scr"><div class="t3">주말 등산 모임</div><div class="t2">12월 13일 토요일 오전 8시</div><div class="ag mt12"><div class="av">민</div><div class="av a2">하</div><div class="av a3">준</div><div class="av a4">홍</div><div class="av mr">+5</div><span class="t2" style="margin-left:10px">9명 참여</span></div></div>',
      css: '$ .ag{display:flex;align-items:center}$ .ag .av{box-shadow:0 0 0 2.5px #fff;transition:margin .4s cubic-bezier(.3,.8,.3,1)}$ .ag .av+.av{margin-left:-9px}$ .mr{background:#e5e8eb;color:#4e5968;font-size:10px}' +
        '$ .ag.sp .av+.av{margin-left:4px}',
      play: async S => { await S.w(1200); S.on('.ag', 'sp'); await S.w(1200); S.off('.ag', 'sp'); await S.w(800); },
      rest: 200,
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
    demo: {
      html: '<div class="scr"><div class="hstack"><div class="av a4" style="width:24px;height:24px">윤</div><b class="sm">윤아</b><span class="sm" style="color:#f5a623">★★★★★</span></div><p class="rv">두께감이 적당해서 한겨울에도 충분히 따뜻해요. 소매 기장도 딱 맞고 색감이 사진보다 더 예뻐요. 세탁 후에도 보풀이 거의 안 생겨서 만족합니다. 다른 색도 하나 더 사려고요!</p><span class="mr2">더보기</span></div>',
      css: '$ .rv{margin:8px 0 2px;font-size:11.5px;line-height:1.55;color:#333;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}$ .rv.on{-webkit-line-clamp:8}$ .mr2{font-size:11px;font-weight:700;color:var(--mut);border-radius:5px;padding:2px 3px;transition:background .15s}',
      play: async S => {
        await S.w(700);
        await S.tap('.mr2'); S.on('.rv'); S.txt('.mr2', '접기'); await S.w(1600);
        await S.tap('.mr2'); S.off('.rv'); S.txt('.mr2', '더보기'); await S.w(400);
        S.hide();
      },
    },
  });

  T(N, {
    id: 'rolling-text', ko: '롤링 텍스트', en: 'Rolling Text / News Ticker',
    ai: 'Vertical news ticker',
    desc: '한 줄 공지나 순위가 위로 굴러가며 바뀌는 영역',
    aka: ['롤링', '롤링 공지', '실시간 검색어 롤링', '티커', '마키', 'Marquee', '전광판'],
    find: '공지가 위로 넘어감 한줄 공지 바뀜 실시간 순위 위로 굴러감 흐르는 글자 전광판',
    more: '한 줄 공간에서 공지나 순위가 몇 초마다 위로 바뀌어요. 한국 웹에서는 ‘롤링’이라고 불러요. 글자가 옆으로 계속 흘러가는 형태는 marquee라고 해요.',
    ask: '헤더 아래 한 줄 공지 영역을 vertical news ticker로 만들어 줘. 공지 3개를 3초마다 위로 바꿔 줘.',
    rel: ['carousel', 'banner'],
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
})();
