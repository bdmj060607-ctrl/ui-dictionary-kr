/* 버튼·액션 */
(function () {
  const N = 'action';

  T(N, {
    id: 'button', ko: '버튼 (주요·보조)', en: 'Primary / Secondary Button',
    desc: '중요도에 따라 색 진하기를 나눈 버튼 한 쌍',
    aka: ['프라이머리 버튼', '세컨더리 버튼', '메인 버튼', '서브 버튼', 'CTA 버튼'],
    find: '파란 버튼 회색 버튼 확인 취소 버튼 두개 중요한 버튼',
    more: '가장 중요한 행동(확인, 결제)은 진한 색의 주요(Primary) 버튼, 덜 중요한 행동(취소, 이전)은 연한 보조(Secondary) 버튼으로 구분해요. 사용자가 꼭 해 주길 바라는 행동을 유도하는 버튼은 CTA(Call To Action)라고도 해요.',
    ask: '팝업 하단 버튼을 ‘취소’는 회색 보조 버튼, ‘삭제’는 빨간 주요 버튼으로 나란히 배치해 줘.',
    rel: ['outline-button', 'text-button', 'sticky-cta', 'disabled'],
    demo: {
      html: '<div class="scr"><div class="t1">구독을 시작할까요?</div><div class="t2">첫 달은 무료예요</div><div class="hstack mt12"><button class="btn gr grow b2">나중에</button><button class="btn grow b1">시작하기</button></div><div class="lbl"><span class="l2">보조 버튼</span><span class="l1">주요 버튼</span></div></div>',
      css: '$ .btn{height:38px}$ .lbl{display:flex;margin-top:6px;font-size:10px;font-weight:700;color:var(--b)}$ .lbl span{flex:1;text-align:center;opacity:0;transition:opacity .25s}$ .lbl span.on{opacity:1}',
      play: async S => {
        S.on('.l2'); await S.w(700); S.on('.l1'); await S.w(700);
        await S.tap('.b1', { hold: 220 });
        await S.w(300);
        await S.tap('.b2', { hold: 220 });
        S.off('.lbl span');
        await S.w(400); S.hide();
      },
    },
  });

  T(N, {
    id: 'outline-button', ko: '아웃라인 버튼', en: 'Outline / Ghost Button',
    desc: '배경 없이 테두리만 있는 버튼',
    aka: ['고스트 버튼', '라인 버튼', '외곽선 버튼', '테두리 버튼', 'Stroke Button'],
    find: '테두리만 있는 버튼 속이 빈 버튼 선 버튼 투명 버튼',
    more: '속이 비어 있어서 주요 버튼보다 덜 눈에 띄어요. 사진 위처럼 배경이 화려한 곳에 놓는 투명 버튼을 특히 고스트 버튼이라고 불러요. 마우스를 올리면 속이 채워지는 효과를 자주 써요.',
    ask: '‘자세히 보기’ 버튼을 회색 테두리만 있는 아웃라인 버튼으로 바꾸고, 마우스를 올리면 배경이 채워지게 해 줘.',
    rel: ['button', 'text-button', 'hover'],
    demo: {
      mouse: true,
      html: '<div class="scr"><div class="hero"><b>겨울 신상 컬렉션</b><span class="gh">둘러보기</span></div><div class="hstack mt12"><button class="btn out ob">자세히 보기</button><button class="btn">구매하기</button></div></div>',
      css: '$ .hero{height:76px;border-radius:12px;background:linear-gradient(135deg,#3a4a7a,#7a5c9e);color:#fff;padding:12px;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start}' +
        '$ .gh{border:1.5px solid rgba(255,255,255,.9);border-radius:8px;padding:4px 10px;font-weight:700;font-size:11px;transition:all .2s}$ .gh.on{background:#fff;color:#3a4a7a}' +
        '$ .ob.on{background:var(--ink);color:#fff;box-shadow:inset 0 0 0 1.5px var(--ink)}',
      play: async S => {
        await S.to('.gh'); S.on('.gh'); await S.w(700);
        await S.to('.ob'); S.off('.gh'); S.on('.ob'); await S.w(700);
        await S.tap('.ob');
        await S.toXY(S._px + 40, S._py + 40, 400); S.off('.ob');
        await S.w(300); S.hide();
      },
    },
  });

  T(N, {
    id: 'text-button', ko: '텍스트 버튼', en: 'Text Button',
    desc: '배경과 테두리 없이 글자만 있는 가벼운 버튼',
    aka: ['링크 버튼', '플랫 버튼', '글자 버튼', 'Tertiary Button'],
    find: '글자만 있는 버튼 파란 글씨 버튼 전체보기 건너뛰기',
    more: '‘전체 보기’, ‘건너뛰기’, ‘비밀번호 찾기’처럼 덜 중요한 행동에 써요. 다른 페이지로 이동하는 밑줄 글자는 보통 텍스트 링크라고 구분해요.',
    ask: '섹션 제목 오른쪽에 ‘전체 보기 ›’ 텍스트 버튼을 넣어 줘.',
    rel: ['button', 'outline-button', 'link'],
    demo: {
      html: '<div class="scr"><div class="between"><span class="t1">인기 상품</span><span class="tb">전체 보기 ›</span></div><div class="hstack mt8"><div class="th c1" style="flex:1;height:60px"></div><div class="th c3" style="flex:1;height:60px"></div><div class="th c4" style="flex:1;height:60px"></div></div><div class="between mt12 sm"><span class="tb2">비밀번호 찾기</span><span class="tb2">건너뛰기</span></div></div>',
      css: '$ .tb,$ .tb2{color:var(--b);font-weight:700;font-size:11px;padding:4px 6px;border-radius:6px;transition:background .15s,transform .12s}$ .tb2{color:var(--mut)}$ .pressed{background:var(--b2)}',
      play: async S => {
        await S.tap('.tb', { hold: 220 }); await S.w(500);
        await S.tap('.tb2:last-child', { hold: 220 }); await S.w(300);
        S.hide();
      },
    },
  });

  T(N, {
    id: 'icon-button', ko: '아이콘 버튼', en: 'Icon Button',
    desc: '글자 없이 아이콘 하나로 된 버튼',
    aka: ['아이콘 버튼', '심볼 버튼'],
    find: '아이콘만 있는 버튼 공유 버튼 검색 아이콘 버튼 닫기 x',
    more: '공유, 검색, 닫기처럼 뜻이 잘 알려진 동작에 써요. 아이콘만으로 뜻이 애매하면 툴팁이나 라벨을 함께 두는 게 좋아요. 터치 영역은 보이는 아이콘보다 넉넉하게(약 44px) 잡아요.',
    ask: '상단 바 오른쪽에 공유, 북마크 아이콘 버튼을 두고, 누르면 회색 원 배경이 잠깐 보이게 해 줘.',
    rel: ['toggle-button', 'tooltip', 'app-bar'],
    demo: {
      html: '<div class="scr"><div class="between"><span class="ib">' + I.chevL + '</span><span class="hstack"><span class="ib">' + I.search + '</span><span class="ib">' + I.share + '</span><span class="ib">' + I.moreV + '</span></span></div><div class="th c2 mt8" style="width:100%;height:80px"></div></div>',
      css: '$ .ib{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;color:#333;transition:background .15s,transform .12s}$ .ib .ic{width:18px;height:18px}$ .ib.pressed{background:var(--bg2)}',
      play: async S => {
        for (const n of [1, 2, 3]) { await S.tap('.hstack .ib:nth-child(' + n + ')', { hold: 230 }); await S.w(250); }
        await S.tap('.between > .ib', { hold: 230 });
        await S.w(300); S.hide();
      },
    },
  });

  T(N, {
    id: 'toggle-button', ko: '좋아요 버튼', en: 'Like Button / Toggle Button',
    desc: '누를 때마다 켜짐·꺼짐이 바뀌는 아이콘 버튼',
    aka: ['토글 버튼', '하트 버튼', '찜 버튼', '북마크 버튼', '마이크로 인터랙션'],
    find: '하트 누르면 빨개짐 좋아요 찜하기 북마크 채워짐 하트 팡',
    more: '누르면 아이콘이 채워지고(켜짐), 다시 누르면 비어요(꺼짐). 켜질 때 살짝 커졌다 돌아오는 작은 애니메이션을 ‘마이크로 인터랙션’이라고 불러요.',
    ask: '상품 카드의 찜(하트) 버튼을 누르면 빨갛게 채워지면서 톡 튀는 애니메이션이 나오고 숫자가 1 올라가게 해 줘.',
    rel: ['icon-button', 'double-tap', 'toggle'],
    demo: {
      html: '<div class="scr" style="width:200px"><div class="th c1" style="width:100%;height:90px"></div><div class="between mt8"><div><div class="t3">니트 베스트</div><div class="sm mut">32,000원</div></div><span class="lk"><span class="h">' + I.heart + '</span><b class="n">128</b></span></div></div>',
      css: '$ .lk{display:flex;flex-direction:column;align-items:center;font-size:9px;color:var(--mut)}$ .h{position:relative;display:grid;place-items:center;width:30px;height:30px}' +
        '$ .h .ic{width:22px;height:22px;color:#8b95a1;transition:color .2s,fill .2s}$ .lk.on .h .ic{color:var(--red);fill:var(--red);animation:pop .4s}' +
        '$ .lk.on .h::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid var(--red);animation:burst .45s forwards}' +
        '@keyframes pop{30%{transform:scale(.7)}60%{transform:scale(1.25)}}@keyframes burst{from{transform:scale(.3);opacity:1}to{transform:scale(1.5);opacity:0}}',
      play: async S => {
        await S.tap('.h', { nopress: true }); S.on('.lk'); S.txt('.n', '129');
        await S.w(1200);
        await S.tap('.h', { nopress: true }); S.off('.lk'); S.txt('.n', '128');
        await S.w(500); S.hide();
      },
    },
  });

  T(N, {
    id: 'split-button', ko: '스플릿 버튼', en: 'Split Button',
    desc: '기본 동작 버튼과 다른 옵션을 여는 ▾ 버튼이 붙어 있는 형태',
    aka: ['분할 버튼', '드롭다운 버튼', '옵션 버튼'],
    find: '버튼 오른쪽에 작은 화살표 버튼 두개로 나뉜 버튼 저장 옵션',
    more: '왼쪽은 가장 자주 쓰는 동작을 바로 실행하고, 오른쪽 ▾를 누르면 비슷한 다른 동작을 골라요. 예: ‘저장 | ▾(다른 이름으로 저장)’. GitHub의 ‘Merge pull request ▾’ 버튼이 대표적이에요.',
    ask: '‘저장’ 버튼을 스플릿 버튼으로 바꿔서 오른쪽 화살표를 누르면 ‘다른 이름으로 저장’, ‘PDF로 내보내기’ 메뉴가 나오게 해 줘.',
    rel: ['dropdown-menu', 'button'],
    demo: {
      mouse: true,
      html: '<div class="scr" style="height:160px"><div class="spb"><span class="m">' + I.check + '저장</span><span class="ar">' + I.chevD + '</span></div><div class="dd"><span>다른 이름으로 저장</span><span>PDF로 내보내기</span><span>사본 만들기</span></div></div>',
      css: '$ .spb{display:inline-flex;border-radius:10px;overflow:hidden;background:var(--b);color:#fff;font-weight:700}$ .spb span{display:flex;align-items:center;gap:5px;height:34px;padding:0 12px;transition:background .15s}' +
        '$ .spb .ar{padding:0 8px;border-left:1px solid rgba(255,255,255,.35)}$ .spb .ic{width:14px;height:14px}$ .spb span.pressed{background:#1b64da}' +
        '$ .dd{position:absolute;left:14px;top:52px;width:150px;background:#fff;border-radius:10px;padding:4px;box-shadow:0 8px 22px rgba(0,0,0,.14),0 0 0 1px rgba(0,0,0,.04);opacity:0;transform:translateY(-6px);transition:all .2s}$ .dd.on{opacity:1;transform:none}' +
        '$ .dd span{display:block;padding:6px 8px;border-radius:7px;font-weight:600}$ .dd span.hv{background:var(--bg2)}',
      play: async S => {
        await S.tap('.m', { hold: 200 });
        await S.w(500);
        await S.tap('.ar'); S.on('.dd');
        await S.to('.dd span:nth-child(2)', { x: .3 }); S.on('.dd span:nth-child(2)', 'hv');
        await S.w(500);
        await S.tap('.dd span:nth-child(2)'); S.off('.dd');
        await S.w(400); S.hide();
      },
    },
  });

  T(N, {
    id: 'loading-button', ko: '로딩 버튼', en: 'Loading Button',
    desc: '누른 뒤 처리 중임을 버튼 안 스피너로 보여 줌',
    aka: ['버튼 로딩 상태', '진행 중 버튼', '스피너 버튼'],
    find: '버튼 누르면 빙글빙글 처리중 버튼 안에 로딩 결제 중 두번 클릭 방지',
    more: '결제·전송처럼 시간이 걸리는 동작에서 버튼 글자 대신 스피너를 보여 주고, 끝나면 체크 표시 같은 완료 상태로 바꿔요. 처리 중에는 버튼을 다시 누를 수 없게 막아 중복 요청을 방지해요.',
    ask: '결제하기 버튼을 누르면 버튼 안에 스피너를 보여 주고 다시 누를 수 없게 한 뒤, 완료되면 체크 표시로 바꿔 줘.',
    rel: ['spinner', 'button', 'success-check'],
    demo: {
      html: '<div class="scr"><div class="between"><span class="t2">총 결제 금액</span><b>48,000원</b></div><button class="btn full mt12 pay">48,000원 결제하기</button></div>',
      css: '$ .pay{height:40px;transition:background .3s,width .3s}$ .pay.ok{background:var(--grn)}$ .pay .ic{width:16px;height:16px;stroke-width:3}',
      play: async S => {
        await S.tap('.pay');
        S.q('.pay').innerHTML = '<div class="spin"></div>처리 중';
        S.hide();
        await S.w(1500);
        S.on('.pay', 'ok'); S.q('.pay').innerHTML = I.check + '결제 완료';
        await S.w(1000);
      },
    },
  });

  T(N, {
    id: 'sticky-cta', ko: '하단 고정 버튼', en: 'Sticky CTA / Bottom Button Bar',
    desc: '스크롤해도 화면 아래에 붙어 있는 핵심 행동 버튼',
    aka: ['하단 CTA', '플로팅 버튼 바', '고정 버튼', '바텀 버튼', '스티키 버튼'],
    find: '화면 아래 고정된 구매 버튼 스크롤해도 아래 붙은 버튼 결제 버튼 하단',
    more: '상품 상세의 ‘구매하기’처럼 가장 중요한 행동을 언제든 누를 수 있게 화면 아래에 고정해요. 위쪽에 흰 그라데이션을 깔아 콘텐츠가 자연스럽게 가려지게 하는 경우가 많아요.',
    ask: '상품 상세 화면에서 ‘장바구니’와 ‘바로 구매’ 버튼을 하단에 고정하고, 내용이 버튼 뒤로 지나갈 때 위쪽에 흰 그라데이션을 깔아 줘.',
    rel: ['sticky-header', 'button', 'fab'],
    demo: {
      html: '<div class="phone"><div class="ct"><div class="th c4" style="width:100%;height:70px"></div><div class="t3 mt8">한라봉 선물세트</div><div class="sm mut">29,900원</div>' + H.lines([90, 80, 85, 70, 90, 60, 80, 75]) + '</div><div class="cta"><span class="ib">' + I.heart + '</span><button class="btn grow">구매하기</button></div></div>',
      css: '$ .ct{padding:10px}$ .cta{position:absolute;left:0;right:0;bottom:0;padding:16px 8px 8px;display:flex;gap:6px;background:linear-gradient(rgba(255,255,255,0),#fff 35%)}' +
        '$ .ib{width:32px;height:32px;border-radius:9px;box-shadow:inset 0 0 0 1.5px var(--ln);display:grid;place-items:center;color:var(--mut)}$ .ib .ic{width:15px;height:15px}',
      play: async S => {
        const ct = S.q('.ct');
        await S.to('.phone', { y: .4 });
        await S.drag(0, -50, 1000, t => ct.style.transform = 'translateY(' + (-70 * t) + 'px)', 'out');
        await S.w(400);
        await S.tap('.cta .btn');
        await S.w(300);
        await S.to('.phone', { y: .3 });
        await S.drag(0, 50, 800, t => ct.style.transform = 'translateY(' + (-70 + 70 * t) + 'px)', 'out');
        S.hide();
      },
    },
  });

  T(N, {
    id: 'fab', ko: '플로팅 액션 버튼', en: 'Floating Action Button (FAB)',
    desc: '화면 위에 둥둥 떠 있는 동그란 핵심 버튼',
    aka: ['FAB', '플로팅 버튼', '떠 있는 버튼', '스피드 다이얼', '글쓰기 버튼'],
    find: '오른쪽 아래 동그란 플러스 버튼 떠있는 버튼 글쓰기 버튼 눌러서 펼쳐짐',
    more: '오른쪽 아래에 떠 있는 동그란 버튼으로 화면의 가장 중요한 행동(글쓰기, 새로 만들기)을 해요. 누르면 작은 버튼 여러 개가 펼쳐지는 형태는 ‘스피드 다이얼’이라고 불러요.',
    ask: '게시판 목록 오른쪽 아래에 글쓰기 FAB를 띄우고, 누르면 + 아이콘이 X로 돌면서 ‘사진’, ‘글’ 작은 버튼이 위로 펼쳐지게 해 줘.',
    rel: ['back-to-top', 'sticky-cta', 'icon-button'],
    demo: {
      html: '<div class="phone"><div class="ct">' + H.rows([['오늘 점심 메뉴', '', 'c1'], ['산책 코스 추천', '', 'c2'], ['주말 계획', '', 'c3'], ['책 리뷰', '', 'c4']]) + '</div><div class="dim"></div><div class="sd"><span class="s s2"><em>글쓰기</em><i>' + I.edit + '</i></span><span class="s s1"><em>사진</em><i>' + I.image + '</i></span></div><span class="fb">' + I.plus + '</span></div>',
      css: '$ .ct{padding:14px 8px}$ .row{padding:5px 6px}$ .th{width:22px;height:22px}' +
        '$ .fb{position:absolute;right:10px;bottom:10px;width:38px;height:38px;border-radius:50%;background:var(--b);color:#fff;display:grid;place-items:center;box-shadow:0 4px 12px rgba(49,130,246,.45);z-index:7;transition:transform .25s}' +
        '$ .fb .ic{width:18px;height:18px;transition:transform .25s}$ .fb.on .ic{transform:rotate(135deg)}' +
        '$ .sd{position:absolute;right:14px;bottom:56px;display:flex;flex-direction:column;gap:8px;align-items:flex-end;z-index:7}' +
        '$ .s{display:flex;align-items:center;gap:6px;opacity:0;transform:translateY(10px) scale(.8);transition:all .22s}$ .sd.on .s{opacity:1;transform:none}$ .sd.on .s2{transition-delay:.06s}' +
        '$ .s em{font-style:normal;font-size:9px;font-weight:700;color:var(--ink);background:#fff;padding:3px 7px;border-radius:6px}$ .s i{width:30px;height:30px;border-radius:50%;background:#fff;display:grid;place-items:center;color:var(--b)}$ .s .ic{width:14px;height:14px}',
      play: async S => {
        await S.tap('.fb');
        S.on('.fb'); S.on('.sd'); S.on('.dim');
        await S.w(1300);
        await S.tap('.fb');
        S.off('.fb'); S.off('.sd'); S.off('.dim');
        await S.w(400); S.hide();
      },
    },
  });

  T(N, {
    id: 'ripple', ko: '리플 효과', en: 'Ripple Effect',
    desc: '누른 지점에서 물결이 퍼지는 터치 반응',
    aka: ['물결 효과', '잉크 효과', '터치 피드백', 'Ink Ripple'],
    find: '누르면 물결 퍼짐 동그랗게 번지는 효과 클릭 효과 안드로이드',
    more: '머티리얼 디자인의 대표적인 터치 피드백이에요. 손가락이 닿은 위치에서 원이 퍼지며 눌렸다는 걸 알려 줘요.',
    ask: '목록 항목과 버튼을 누르면 누른 위치에서 연한 회색 리플 효과가 퍼지게 해 줘.',
    rel: ['button', 'press-state'],
    demo: {
      html: '<div class="scr" style="padding:6px"><div class="it">' + I.bell + '<span>알림 설정</span></div><div class="it">' + I.lock + '<span>개인정보 보호</span></div><div class="it">' + I.globe + '<span>언어</span></div></div>',
      css: '$ .it{position:relative;overflow:hidden;display:flex;align-items:center;gap:10px;padding:12px 10px;border-radius:10px;font-weight:600}$ .it .ic{color:var(--mut)}' +
        '$ .rp{position:absolute;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;background:rgba(49,130,246,.22);animation:rp .6s ease-out forwards;pointer-events:none}@keyframes rp{to{transform:scale(18);opacity:0}}',
      play: async S => {
        const its = S.qa('.it');
        for (const [i, x] of [[0, .3], [1, .75], [2, .5]]) {
          await S.to(its[i], { x });
          const p = S.pt(its[i], x, .5), q = S.pt(its[i], 0, 0);
          const r = document.createElement('i'); r.className = 'rp';
          r.style.left = (p.x - q.x) + 'px'; r.style.top = (p.y - q.y) + 'px';
          its[i].appendChild(r);
          await S.tap(null);
          await S.w(450);
        }
        S.hide();
      },
    },
  });

  T(N, {
    id: 'copy-button', ko: '복사 버튼', en: 'Copy Button',
    desc: '누르면 내용을 복사하고 잠깐 ‘복사됨’으로 바뀌는 버튼',
    aka: ['클립보드 복사', '복사하기', 'Copy to Clipboard'],
    find: '복사 아이콘 눌렀더니 체크로 바뀜 계좌번호 복사 코드 복사 링크 복사',
    more: '계좌번호, 쿠폰 코드, 링크처럼 옮겨 적기 귀찮은 값 옆에 둬요. 누르면 아이콘이 잠깐 체크로 바뀌거나 ‘복사했어요’ 토스트를 띄워 결과를 알려 줘요.',
    ask: '쿠폰 코드 옆에 복사 버튼을 두고, 누르면 아이콘이 2초 동안 체크 표시와 ‘복사됨’으로 바뀌게 해 줘.',
    rel: ['toast', 'icon-button'],
    demo: {
      html: '<div class="scr"><div class="t2">쿠폰 코드</div><div class="cd"><b>WINTER-2026</b><span class="cp">' + I.copy + '<em>복사</em></span></div></div>',
      css: '$ .cd{display:flex;align-items:center;justify-content:space-between;margin-top:6px;padding:10px 10px 10px 12px;border-radius:10px;background:var(--bg2);border:1.5px dashed #c4cad1}$ .cd b{font-size:14px;letter-spacing:.04em}' +
        '$ .cp{display:flex;align-items:center;gap:4px;padding:5px 8px;border-radius:8px;background:#fff;font-weight:700;font-size:11px;color:#4e5968;transition:all .2s}$ .cp .ic{width:13px;height:13px}$ .cp em{font-style:normal}$ .cp.on{color:var(--grn)}',
      play: async S => {
        await S.tap('.cp');
        S.on('.cp'); S.q('.cp').innerHTML = I.check + '<em>복사됨</em>';
        await S.w(1500);
        S.off('.cp'); S.q('.cp').innerHTML = I.copy + '<em>복사</em>';
        await S.w(300); S.hide();
      },
    },
  });

  T(N, {
    id: 'slide-to-confirm', ko: '밀어서 실행', en: 'Swipe to Confirm / Slide to Unlock',
    desc: '손잡이를 끝까지 밀어야 실행되는 확인 장치',
    aka: ['밀어서 잠금 해제', '슬라이드 투 액션', '스와이프 버튼', 'Slide Button'],
    find: '밀어서 잠금해제 끝까지 밀기 옆으로 밀어서 확인 송금 밀기',
    more: '실수로 누르면 곤란한 행동(송금, 주문 확정, 출근 체크)을 막기 위해 단순 탭 대신 끝까지 밀게 해요. 중간에 놓으면 손잡이가 처음 자리로 돌아가요.',
    ask: '송금 확인 버튼을 ‘밀어서 보내기’ 슬라이드 버튼으로 바꿔서, 끝까지 밀었을 때만 송금되고 중간에 놓으면 되돌아가게 해 줘.',
    rel: ['swipe-action', 'slider', 'alert-dialog'],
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
    id: 'link', ko: '텍스트 링크', en: 'Text Link / Hyperlink',
    desc: '누르면 다른 페이지로 이동하는 밑줄 글자',
    aka: ['하이퍼링크', '링크', '앵커', '인라인 링크'],
    find: '밑줄 글자 파란 글씨 누르면 이동 하이퍼링크 약관 보기',
    more: '문장 속에 섞여 다른 곳으로 이동시켜요. 보통 파란색이나 밑줄로 구분하고, 마우스를 올리면 밑줄이 생기거나 진해져요. 이미 방문한 링크는 보라색으로 보이기도 해요.',
    ask: '약관 안내 문장 속 ‘이용약관’과 ‘개인정보 처리방침’을 텍스트 링크로 만들고, 마우스를 올리면 밑줄이 생기게 해 줘.',
    rel: ['text-button', 'breadcrumb'],
    demo: {
      mouse: true,
      html: '<div class="scr"><p class="tx">가입하면 <a class="a1">이용약관</a>과 <a class="a2">개인정보 처리방침</a>에 동의하는 것으로 간주돼요. 자세한 내용은 <a class="a3">고객센터</a>에서 확인하세요.</p></div>',
      css: '$ .tx{margin:0;line-height:1.7;color:#4e5968}$ a{color:var(--b);font-weight:600;text-decoration:underline;text-decoration-color:transparent;text-underline-offset:2px;transition:text-decoration-color .15s,color .2s}$ a.on{text-decoration-color:currentColor}$ a.vis{color:#7b4fd6}',
      play: async S => {
        for (const c of ['.a1', '.a2']) { await S.to(c, { y: .7 }); S.on(c); await S.w(500); S.off(c); }
        await S.to('.a3', { y: .7 }); S.on('.a3'); await S.w(300);
        await S.tap('.a3', { nopress: true }); S.on('.a3', 'vis');
        await S.w(600); S.hide();
      },
    },
  });
})();
