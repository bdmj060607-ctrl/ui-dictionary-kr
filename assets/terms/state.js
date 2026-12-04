/* 상태 */
(function () {
  const N = 'state';

  T(N, {
    id: 'press-state', ko: '인터랙션 상태', en: 'Interaction States (Hover · Pressed · Focus)',
    ai: 'Interaction states (hover, pressed, focus, disabled)',
    desc: '같은 버튼이 기본·호버·눌림·비활성일 때 달라지는 모습',
    aka: ['버튼 상태', '호버 상태', '프레스 상태', '액티브 상태', 'Pressed', 'Active', '스테이트'],
    find: '마우스 올렸을 때 눌렀을 때 색 변화 버튼 상태 진해짐',
    more: '한 요소는 여러 상태를 가져요: default, hover, pressed(active), focus, disabled. 요청할 때 바꿀 상태 이름을 정확히 말하면 결과가 정확해져요.',
    ask: 'primary button의 interaction states를 바꿔 줘. hover는 한 단계 진한 파랑으로 해 줘. pressed는 크기를 98%로 줄여 줘. disabled는 회색으로 해 줘.',
    rel: ['hover', 'focus-ring', 'disabled', 'ripple'],
    parts: [
      ['.bb2', 'Button', '버튼', 1, 0],
      ['.st4', 'State name', '상태 이름', 1, .5],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr" style="text-align:center"><button class="btn bb2">구매하기</button><div class="st4">기본 (Default)</div></div>',
      css: '$ .bb2{height:40px;padding:0 26px;transition:all .15s}$ .bb2.hv{background:#1b64da}$ .bb2.pr{background:#1957c2;transform:scale(.96)}$ .bb2.fc{outline:2.5px solid var(--b);outline-offset:3px}$ .bb2.ds{background:#e5e8eb;color:#b0b8c1}' +
        '$ .st4{margin-top:12px;font-size:11px;font-weight:700;color:var(--b)}',
      play: async S => {
        await S.w(700);
        await S.to('.bb2', { x: .7 }); S.on('.bb2', 'hv'); S.txt('.st4', '호버 (Hover)'); await S.w(900);
        S.down(); S.on('.bb2', 'pr'); S.txt('.st4', '눌림 (Pressed)'); await S.w(900); S.down(false); S.off('.bb2', 'pr');
        await S.toXY(S._px + 50, S._py + 40, 300); S.off('.bb2', 'hv'); S.hide();
        S.on('.bb2', 'fc'); S.txt('.st4', '포커스 (Focus)'); await S.w(900); S.off('.bb2', 'fc');
        S.on('.bb2', 'ds'); S.txt('.st4', '비활성 (Disabled)'); await S.w(900); S.off('.bb2', 'ds');
        S.txt('.st4', '기본 (Default)');
      },
      live: S => {
        const b = S.q('.bb2'), st = s => S.txt('.st4', s);
        b.style.cursor = 'pointer';
        b.addEventListener('pointerenter', () => { b.classList.add('hv'); st('호버 (Hover)'); });
        b.addEventListener('pointerleave', () => { b.classList.remove('hv', 'pr'); st('기본 (Default)'); });
        b.addEventListener('pointerdown', () => { b.classList.add('pr'); st('눌림 (Pressed)'); });
        b.addEventListener('pointerup', () => { b.classList.remove('pr'); st('호버 (Hover)'); });
        b.addEventListener('focus', () => { b.classList.add('fc'); st('포커스 (Focus)'); });
        b.addEventListener('blur', () => { b.classList.remove('fc'); st('기본 (Default)'); });
      },
    },
  });

  T(N, {
    id: 'hover', ko: '호버 효과', en: 'Hover Effect',
    ai: 'Hover effect',
    desc: '마우스를 올렸을 때 요소가 떠오르거나 색이 바뀌는 반응',
    aka: ['마우스오버', '롤오버', '호버', '호버 애니메이션', 'Mouse Over'],
    find: '마우스 올리면 커짐 떠오름 색 바뀜 그림자 생김 이미지 확대 롤오버',
    more: '마우스 포인터가 위에 있을 때만 생기는 변화예요. 카드가 떠오르거나, 이미지가 커지거나, 숨은 버튼이 나타나요. 터치 화면에는 hover가 없어요. 그래서 중요한 정보를 hover에만 두면 안 돼요.',
    ask: '상품 카드에 hover effect를 넣어 줘. 마우스를 올리면 이미지를 1.05배 키워 줘. 카드 아래에 ‘장바구니 담기’ 버튼을 보여 줘.',
    rel: ['press-state', 'card', 'tooltip'],
    parts: [
      ['.hc2', 'Hover target', '마우스를 올릴 카드', 0, 0],
      ['.iw .im', 'Zooming image', '커지는 이미지', 1, 0],
      ['.qa', 'Revealed action', '나타나는 버튼', 1, 0],
    ],
    demo: {
      mouse: true,
      html: '<div class="hc2"><div class="iw"><div class="im c3"></div><span class="qa">장바구니 담기</span></div><div class="tx"><b>울 블렌드 코트</b><span>129,000원</span></div></div>',
      css: '$ .hc2{width:150px;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 2px 8px rgba(30,40,70,.08);transition:all .3s}$ .hc2.on{transform:translateY(-4px);box-shadow:0 14px 26px rgba(30,40,70,.16)}' +
        '$ .iw{position:relative;overflow:hidden;height:96px}$ .im{height:100%;transition:transform .5s}$ .hc2.on .im{transform:scale(1.08)}' +
        '$ .qa{position:absolute;left:8px;right:8px;bottom:8px;background:rgba(25,31,40,.85);color:#fff;text-align:center;font-size:10px;font-weight:700;padding:6px;border-radius:7px;opacity:0;transform:translateY(8px);transition:all .3s}$ .hc2.on .qa{opacity:1;transform:none}' +
        '$ .tx{padding:8px 10px;display:flex;flex-direction:column}$ .tx b{font-size:11px}$ .tx span{font-size:10px;color:var(--mut)}',
      play: async S => {
        await S.to('.hc2', { x: .6, y: .4 }); S.on('.hc2'); await S.w(1600);
        await S.toXY(S._px + 120, S._py + 20, 500); S.off('.hc2'); await S.w(500); S.hide();
      },
      live: S => {
        S.hoverable('.hc2');
      },
    },
  });

  T(N, {
    id: 'focus-ring', ko: '포커스 링', en: 'Focus Ring',
    ai: 'Focus ring',
    desc: '키보드로 이동할 때 지금 선택된 요소를 감싸는 테두리',
    aka: ['포커스 표시', '포커스 아웃라인', '포커스 상태', 'Focus Indicator'],
    find: '탭 키 누르면 테두리 이동 키보드 이동 강조 테두리 접근성 파란 테두리',
    more: 'Tab 키로 이동할 때 선택된 요소를 감싸는 테두리예요. 접근성에 꼭 필요해요. 지우지 말고 색과 두께만 바꿔요.',
    ask: '버튼과 입력칸에 focus ring을 넣어 줘. 키보드로 이동할 때만 보이게 해 줘(:focus-visible). 파란색 2px 테두리를 2px 띄워서 그려 줘.',
    rel: ['text-field', 'button', 'disabled'],
    parts: [
      ['.fr', 'Focus ring', '포커스 테두리', 1, 0, S => S.qa('.f1')[0].classList.add('fr')],
      ['.kk kbd', 'Tab key', 'Tab 키', 0, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="fld f1">이름</div><div class="hstack mt8"><span class="ck"></span><span class="sm">로그인 유지</span></div><div class="hstack mt8"><button class="btn f3">로그인</button><button class="btn out f4">취소</button></div><div class="kk"><kbd>Tab ⇥</kbd></div></div>',
      css: '$ .fld{color:var(--mut)}$ .ck{width:16px;height:16px;border-radius:4px;box-shadow:inset 0 0 0 1.8px #c4cad1}' +
        '$ .fr{outline:2.5px solid var(--b);outline-offset:2px;transition:outline-offset .15s}' +
        '$ .kk{position:absolute;right:12px;bottom:12px}$ kbd{font:700 10px/1 inherit;background:#fff;border-radius:6px;padding:5px 8px;box-shadow:0 2px 0 #c9ced6,0 0 0 1px #d1d6db;display:inline-block;transition:transform .08s}$ kbd.p{transform:translateY(2px);box-shadow:0 0 0 #c9ced6,0 0 0 1px #d1d6db}',
      play: async S => {
        const els = ['.f1', '.ck', '.f3', '.f4'];
        for (const e of els) {
          S.on('kbd', 'p'); await S.w(120); S.off('kbd', 'p');
          S.off('.fr', 'fr'); S.qa('.f1,.ck,.f3,.f4').forEach(x => x.classList.remove('fr'));
          S.on(e, 'fr');
          await S.w(700);
        }
        S.qa('.f1,.ck,.f3,.f4').forEach(x => x.classList.remove('fr'));
      },
      live: S => {
        const els = S.qa('.f1, .ck, .f3, .f4');
        els.forEach(e => {
          e.tabIndex = 0; e.style.outline = 'none';
          e.addEventListener('focus', () => { els.forEach(x => x.classList.remove('fr')); e.classList.add('fr'); });
          e.addEventListener('blur', () => e.classList.remove('fr'));
        });
        S.root.addEventListener('keydown', e => { if (e.key === 'Tab') { S.on('kbd', 'p'); setTimeout(() => S.off('kbd', 'p'), 120); } });
        els[0].focus({ preventScroll: true });
      },
    },
  });

  T(N, {
    id: 'disabled', ko: '비활성 상태', en: 'Disabled State',
    ai: 'Disabled state',
    desc: '조건이 안 맞아 지금은 누를 수 없게 흐려진 상태',
    aka: ['디세이블드', '비활성화', '딤드 버튼', '회색 버튼', '잠긴 버튼'],
    find: '회색 버튼 못 누르는 버튼 흐린 버튼 입력하면 활성화 버튼 파래짐',
    more: '지금은 누를 수 없어서 흐리게 보이는 상태예요. 필수 입력을 다 채우기 전까지 ‘다음’ 버튼을 회색으로 두는 경우가 흔해요. 왜 누를 수 없는지 안내를 함께 두면 좋아요.',
    ask: '‘다음’ 버튼을 이름과 전화번호를 모두 입력하기 전까지 disabled state(회색)로 둬. 다 입력하면 파란색으로 활성화해 줘.',
    rel: ['button', 'validation', 'sticky-cta'],
    parts: [
      ['.nx', 'Disabled button', '누를 수 없는 버튼', 1, 0],
      ['.a1', 'Required field', '꼭 채울 칸', 1, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="fld a1"><span class="tx t1x"></span><span class="ph">이름</span></div><div class="fld a2 mt8"><span class="tx t2x"></span><span class="ph">전화번호</span></div><button class="btn full mt12 nx dis">다음</button></div>',
      css: '$ .tx:not(:empty)+.ph{display:none}$ .nx{transition:background .3s,color .3s}$ .nx.dis{background:#e5e8eb;color:#b0b8c1}',
      play: async S => {
        await S.tap('.nx', { nopress: true });
        await S.w(300);
        await S.tap('.a1'); S.on('.a1');
        await S.type('.t1x', '이도윤', 140);
        S.off('.a1');
        await S.tap('.a2'); S.on('.a2');
        await S.type('.t2x', '010-5555-1234', 70);
        S.off('.a2');
        await S.w(200);
        S.off('.nx', 'dis');
        await S.w(500);
        await S.tap('.nx');
        await S.w(500); S.hide();
      },
      live: S => {
        const sync = () => S.q('.nx').classList.toggle('dis', !(a.value.trim() && b.value.trim()));
        const a = S.input('.a1', '.t1x', { on: sync }), b = S.input('.a2', '.t2x', { on: sync });
        S.pressable('.nx');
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
    id: 'typing-indicator', ko: '입력 중 표시', en: 'Typing Indicator',
    ai: 'Typing indicator',
    desc: '상대가 메시지를 쓰는 중임을 알리는 통통 튀는 점 세 개',
    aka: ['타이핑 인디케이터', '작성 중 표시', '... 말풍선'],
    find: '채팅 점 세개 상대가 입력중 말풍선 점 메시지 쓰는 중',
    more: '상대가 메시지를 쓰는 동안 말풍선 안에서 점 세 개가 차례로 튀어요. 메시지가 오면 그 자리에 실제 말풍선이 나타나요.',
    ask: '챗봇이 답을 만드는 동안 typing indicator(점 세 개가 튀는 말풍선)를 보여 줘. 답이 오면 그 말풍선을 답으로 바꿔 줘.',
    rel: ['chat-bubble', 'spinner'],
    demo: {
      html: '<div class="scr"><div class="me">오늘 저녁 뭐 먹을까?</div><div class="yo ty"><i></i><i></i><i></i></div><div class="yo ms">떡볶이 어때? 🌶️</div></div>',
      css: '$ .me,$ .yo{max-width:75%;padding:7px 11px;border-radius:14px;font-size:11.5px;width:fit-content}$ .me{margin-left:auto;background:var(--b);color:#fff;border-bottom-right-radius:4px}' +
        '$ .yo{background:var(--bg2);border-bottom-left-radius:4px;margin-top:8px}$ .ty{display:flex;gap:4px;padding:10px 12px}$ .ty i{width:6px;height:6px;border-radius:50%;background:#8b95a1;animation:dt2 1.1s infinite}$ .ty i:nth-child(2){animation-delay:.15s}$ .ty i:nth-child(3){animation-delay:.3s}@keyframes dt2{0%,60%,100%{transform:none;opacity:.45}30%{transform:translateY(-4px);opacity:1}}' +
        '$ .ms{display:none;animation:msIn .3s}$ .ms.on{display:block}@keyframes msIn{from{opacity:0;transform:translateY(6px)}}$ .ty.off{display:none}',
      play: async S => { await S.w(2200); S.on('.ty', 'off'); S.on('.ms'); await S.w(1300); },
    },
  });

  T(N, {
    id: 'success-check', ko: '완료 애니메이션', en: 'Success State / Checkmark Animation',
    ai: 'Success checkmark animation',
    desc: '작업이 끝났을 때 체크 표시가 그려지며 성공을 알림',
    aka: ['성공 화면', '완료 화면', '체크 애니메이션', '컨펌 화면'],
    find: '체크 표시 그려짐 완료 화면 성공 초록 체크 결제 완료 동그라미 체크',
    more: '작업이 끝나면 체크 표시가 그려지며 성공을 알려요. 주문과 송금 완료 화면에 써요. 아래에 다음 행동 버튼을 함께 둬요.',
    ask: '송금이 끝나면 success checkmark animation을 보여 줘. 초록 원 안에 체크 표시를 그려 줘. 아래에 ‘보냈어요’ 문구를 넣어 줘.',
    rel: ['loading-button', 'confetti', 'toast'],
    demo: {
      html: '<div class="scr" style="text-align:center"><svg class="ck" viewBox="0 0 52 52"><circle cx="26" cy="26" r="23"/><path d="M15 27l7 7 15-16"/></svg><div class="t1 mt8 tt">송금을 완료했어요</div><div class="t2">김하늘님에게 50,000원</div></div>',
      css: '$ .ck{width:56px;height:56px}$ .ck circle{fill:#e6f8f1;stroke:var(--grn);stroke-width:3;stroke-dasharray:145;stroke-dashoffset:145;animation:ckc .5s ease-out forwards}' +
        '$ .ck path{fill:none;stroke:var(--grn);stroke-width:4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:40;stroke-dashoffset:40;animation:ckp .35s .45s ease-out forwards}' +
        '@keyframes ckc{to{stroke-dashoffset:0}}@keyframes ckp{to{stroke-dashoffset:0}}$ .tt{animation:msIn2 .4s .6s both}@keyframes msIn2{from{opacity:0;transform:translateY(6px)}}',
      play: async S => { await S.w(2400); },
    },
  });

  T(N, {
    id: 'empty-state', ko: '빈 상태', en: 'Empty State',
    ai: 'Empty state',
    desc: '보여 줄 내용이 없을 때 그 이유와 다음 행동을 알려 주는 화면',
    aka: ['엠티 스테이트', '빈 화면', '제로 스테이트', '결과 없음', 'No Data'],
    find: '아무것도 없을 때 화면 내역 없음 비어 있음 검색 결과 없음 일러스트',
    more: '보여 줄 내용이 없을 때의 화면이에요. 빈 화면 대신 아이콘, 안내 문구, 행동 버튼을 보여 줘요.',
    ask: '장바구니가 비었을 때 empty state를 보여 줘. 가운데에 아이콘, ‘장바구니가 비어 있어요’ 문구, ‘상품 둘러보기’ 버튼을 넣어 줘.',
    rel: ['error-state', 'skeleton', 'banner'],
    demo: {
      html: '<div class="scr" style="text-align:center"><div class="ic2">' + I.cart + '</div><div class="t3 mt8">장바구니가 비어 있어요</div><div class="t2">마음에 드는 상품을 담아 보세요</div><button class="btn sec mt12 go">상품 둘러보기</button></div>',
      css: '$ .ic2{width:52px;height:52px;margin:0 auto;border-radius:50%;background:var(--bg2);display:grid;place-items:center;color:#b0b8c1;animation:eb 2.4s ease-in-out infinite}$ .ic2 .ic{width:24px;height:24px}@keyframes eb{50%{transform:translateY(-4px)}}',
      play: async S => { await S.w(1500); await S.tap('.go'); await S.w(400); S.hide(); },
    },
  });

  T(N, {
    id: 'error-state', ko: '에러 화면', en: 'Error State',
    ai: 'Error state with retry',
    desc: '불러오기에 실패했을 때 원인과 ‘다시 시도’를 보여 주는 화면',
    aka: ['오류 화면', '에러 페이지', '404 페이지', '네트워크 오류 화면', 'Retry'],
    find: '오류 났을 때 화면 다시 시도 버튼 인터넷 연결 끊김 404 페이지 없음',
    more: '불러오기에 실패했을 때의 화면이에요. 무엇이 잘못됐는지 쉬운 말로 알려 줘요. ‘다시 시도’ 버튼을 함께 둬요. 없는 주소의 화면은 404 page라고 해요.',
    ask: '목록 불러오기에 실패하면 error state를 보여 줘. 문구는 ‘연결이 불안정해요’, 버튼은 ‘다시 시도’야. 버튼을 누르면 목록을 다시 불러와 줘.',
    rel: ['empty-state', 'spinner', 'banner'],
    parts: [
      ['.ic2', 'Illustration', '그림', 1, 0],
      ['.er .t3', 'Message', '안내 문구', 1, 0],
      ['.rt', 'Retry button', '다시 시도 버튼', 1, 0],
    ],
    demo: {
      html: '<div class="scr" style="text-align:center;height:160px"><div class="er"><div class="ic2">' + I.wifi + '</div><div class="t3 mt8">연결이 불안정해요</div><div class="t2">네트워크 상태를 확인해 주세요</div><button class="btn out mt8 rt">' + I.refresh + '다시 시도</button></div><div class="ok3">' + H.rows([['새 소식 3개', '', 'c2'], ['오늘의 추천', '', 'c3']]) + '</div></div>',
      css: '$ .ic2{width:44px;height:44px;margin:0 auto;border-radius:50%;background:#fff0f1;display:grid;place-items:center;color:var(--red)}$ .ic2 .ic{width:22px;height:22px}$ .rt .ic{width:13px;height:13px}' +
        '$ .er,$ .ok3{transition:opacity .3s}$ .ok3{position:absolute;inset:14px;opacity:0;text-align:left}$ .ok3.on{opacity:1}$ .er.off{opacity:0}',
      play: async S => {
        await S.w(900);
        await S.tap('.rt');
        S.q('.rt').innerHTML = '<div class="spin"></div>';
        S.hide();
        await S.w(900);
        S.on('.er', 'off'); S.on('.ok3');
        await S.w(1200);
      },
      live: S => {
        S.onTap('.rt', b => {
          b.innerHTML = '<div class="spin"></div>';
          setTimeout(() => { S.on('.er', 'off'); S.on('.ok3'); }, 900);
          setTimeout(() => { S.off('.er', 'off'); S.off('.ok3'); b.innerHTML = I.refresh + '다시 시도'; }, 3000);
        });
      },
    },
  });

  T(N, {
    id: 'dark-mode', ko: '다크 모드', en: 'Dark Mode',
    ai: 'Dark mode',
    desc: '배경을 어둡게, 글자를 밝게 바꾼 화면 테마',
    aka: ['다크 테마', '어두운 모드', '야간 모드', '테마 전환', '라이트/다크'],
    find: '검은 배경 어두운 화면 밤 모드 테마 바꾸기 달 아이콘',
    more: '어두운 배경에 밝은 글자를 쓰는 테마예요. 시스템 설정을 따르거나 앱 안의 토글로 바꿔요. 배경에는 순수한 검정보다 짙은 회색을 많이 써요.',
    ask: '설정에 테마 선택(라이트/다크/시스템 설정)을 넣어 줘. dark mode에서는 배경을 #121212, 카드를 #1E1E1E로 해 줘.',
    rel: ['toggle', 'segmented'],
    demo: {
      html: '<div class="phone thm"><div class="hd4"><b>설정</b><span class="mo">' + I.moon + '</span></div><div class="cd3"><div class="th c3"></div><div><b>홍길동</b><div class="sub2">프로필 편집</div></div></div><div class="cd3 r2"><span>알림</span><i class="tg5"></i></div><div class="cd3 r2"><span>다크 모드</span><i class="tg5 dk"></i></div></div>',
      css: '$ .thm{--pb:#f2f4f6;--pc:#fff;--pt:#191f28;--pm:#8b95a1;background:var(--pb);color:var(--pt);transition:background .4s,color .4s}$ .thm.dark{--pb:#121417;--pc:#1f2329;--pt:#eef1f5;--pm:#8d97a5}' +
        '$ .hd4{display:flex;justify-content:space-between;align-items:center;padding:16px 10px 6px;font-size:12px}$ .mo{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--pc);transition:background .4s}$ .mo .ic{width:13px;height:13px}' +
        '$ .cd3{margin:6px 8px 0;padding:8px;border-radius:10px;background:var(--pc);display:flex;align-items:center;gap:8px;font-size:10.5px;transition:background .4s}$ .cd3 .th{width:26px;height:26px;border-radius:50%}$ .sub2{font-size:9px;color:var(--pm)}$ .r2{justify-content:space-between}' +
        '$ .tg5{width:28px;height:16px;border-radius:8px;background:#c4cad1;position:relative;transition:background .3s}$ .tg5::after{content:"";position:absolute;left:2px;top:2px;width:12px;height:12px;border-radius:50%;background:#fff;transition:transform .3s}$ .tg5:not(.dk){background:var(--b)}$ .tg5:not(.dk)::after{transform:translateX(12px)}$ .thm.dark .tg5.dk{background:var(--b)}$ .thm.dark .tg5.dk::after{transform:translateX(12px)}',
      play: async S => {
        await S.tap('.tg5.dk', { nopress: true }); S.on('.thm', 'dark'); S.q('.mo').innerHTML = I.sun;
        await S.w(1500);
        await S.tap('.tg5.dk', { nopress: true }); S.off('.thm', 'dark'); S.q('.mo').innerHTML = I.moon;
        await S.w(600); S.hide();
      },
    },
  });
})();
