/* 상태 */
(function () {
  const N = 'state';

  T(N, {
    id: 'press-state', ko: '인터랙션 상태', en: 'Interaction States (Hover · Pressed · Focus · Disabled)',
    ai: 'Interaction states (hover, pressed, focus, disabled)',
    desc: '같은 버튼이 기본·호버·눌림·비활성일 때 달라지는 모습',
    aka: ['버튼 상태', '호버 상태', '프레스 상태', '액티브 상태', 'Pressed', 'Active', '스테이트'],
    find: '마우스 올렸을 때 눌렀을 때 색 변화 버튼 상태 진해짐',
    more: '한 요소는 여러 상태를 가져요: default, hover, pressed(active), focus, disabled. 요청할 때 바꿀 상태 이름을 정확히 말하면 결과가 정확해져요.\n\nHover effect는 마우스를 올렸을 때만 생기는 변화예요. 카드가 떠오르거나 이미지가 커지기도 해요. 터치 화면에는 hover가 없어서 중요한 정보를 hover에만 두면 안 돼요.\n\nFocus ring은 Tab 키로 이동할 때 선택된 요소를 감싸는 테두리예요. 접근성에 꼭 필요해서 지우지 말고 색과 두께만 바꿔요.\n\nDisabled state는 지금 누를 수 없어서 흐린 상태예요. 필수 입력을 다 채우기 전까지 ‘다음’ 버튼을 disabled로 두는 경우가 흔해요. 누른 뒤 처리 중인 loading 상태는 ‘비활성·로딩 상태’에서 설명해요.',
    ask: 'primary button의 interaction states를 바꿔 줘. hover는 한 단계 진한 파랑으로 해 줘. pressed는 크기를 98%로 줄여 줘. disabled는 회색으로 해 줘.',
    rel: ['button', 'disabled-loading', 'ripple', 'card'],
    parts: [
      ['.s0 .btn', 'Button', '버튼', .5, 0],
      ['.s0 .cp2', 'State name', '상태 이름', .5, 1],
      ['.s1 .btn', 'Hover state', '호버 효과', .5, 0],
      ['.s2 .btn', 'Pressed state', '눌림 상태', .5, 0],
      ['.s3 .btn', 'Focus ring', '포커스 링', .5, 0],
      ['.s4 .btn', 'Disabled state', '비활성 상태', .5, 0],
    ],
    anat: {
      html: [['기본', ''], ['호버', 'hv'], ['눌림', 'pr'], ['포커스', 'fc'], ['비활성', 'ds']].map((s, k) => '<div class="sp s' + k + '"><span class="btn ' + s[1] + '">구매하기</span><span class="cp2">' + s[0] + '</span></div>').join(''),
      css: '$ .sp{display:flex;flex-direction:column;align-items:center;gap:8px}$ .btn{height:38px;padding:0 18px;border-radius:8px;font-size:13px}$ .cp2{font-size:12px;color:var(--mut)}' +
        '$ .hv{background:#1b6ee6}$ .pr{background:#1559bd;transform:scale(.96)}$ .fc{box-shadow:0 0 0 2px #fff,0 0 0 4px var(--b)}$ .ds{background:#e5e8eb;color:#b0b8c1}' +
        '$ .btn{transition:background .2s,color .2s,transform .15s,box-shadow .2s}' +
        '$ .tr{flex-direction:row;gap:14px}$ button.btn{border:0;font:inherit;font-size:13px;font-weight:700;cursor:pointer}$ button.btn:hover{background:#1b6ee6}$ button.btn:active{background:#1559bd;transform:scale(.96)}' +
        '$ button.btn:focus{outline:none}$ button.btn:focus-visible{box-shadow:0 0 0 2px #fff,0 0 0 4px var(--b)}$ button.btn:disabled{background:#e5e8eb;color:#b0b8c1;cursor:not-allowed;transform:none}',
      // 왼쪽: 기본 모습에서 각 상태로 바뀌는 모습을 되풀이한다
      play: async S => {
        const st = ['', 'hv', 'pr', 'fc', 'ds'], b = S.qa('.btn');
        b.forEach((e, k) => st[k] && e.classList.remove(st[k]));
        await S.w(900);
        for (let k = 1; k < 5; k++) { b[k].classList.add(st[k]); await S.w(450); }
        await S.w(1500);
      },
      rest: 200,
      side: { 1: 'l' },
      // 오른쪽: 마우스를 올리고, 누르고, Tab 키로 옮겨 본다. 오른쪽 버튼은 비활성
      tryHtml: '<div class="sp tr"><button type="button" class="btn">구매하기</button><button type="button" class="btn" disabled>구매하기</button></div>',
      live: () => {},
    },
    merged: [
      { id: 'hover', ko: '호버 효과', part: 'Hover state', en: 'Hover effect',
        aka: ['마우스오버', '롤오버', '호버', '호버 애니메이션', 'Mouse Over'],
        find: '마우스 올리면 커짐 떠오름 색 바뀜 그림자 생김 이미지 확대 롤오버' },
      { id: 'focus-ring', ko: '포커스 링', part: 'Focus ring',
        aka: ['포커스 표시', '포커스 아웃라인', '포커스 상태', 'Focus Indicator'],
        find: '탭 키 누르면 테두리 이동 키보드 이동 강조 테두리 접근성 파란 테두리' },
      { id: 'disabled', ko: '비활성 상태', part: 'Disabled state',
        aka: ['디세이블드', '비활성화', '딤드 버튼', '회색 버튼', '잠긴 버튼'],
        find: '회색 버튼 못 누르는 버튼 흐린 버튼 입력하면 활성화 버튼 파래짐' },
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
    },
  });

  T(N, {
    id: 'disabled-loading', ko: '비활성·로딩 상태', en: 'Disabled State / Loading Button',
    ai: 'Disabled and loading states',
    desc: '조건이 안 맞거나 처리 중이라 누를 수 없는 버튼',
    aka: ['누를 수 없는 상태', '버튼 비활성', '처리 중 상태', 'Busy State'],
    find: '회색 버튼 못 누르는 버튼 처리 중 버튼 빙글빙글',
    more: 'Disabled state는 지금 누를 수 없어서 흐린 상태예요. 필수 입력을 다 채우기 전까지 ‘다음’ 버튼을 disabled로 두는 경우가 흔해요. 조건이 맞으면 원래 색으로 돌아와요. 왜 누를 수 없는지 helper text로 알려 주면 좋아요.\n\nLoading button은 누른 뒤 처리 중인 버튼이에요. 버튼 글자 대신 spinner를 보여 줘요. 처리 중에는 다시 누를 수 없어요. 결제처럼 두 번 누르면 안 되는 버튼에 꼭 써요.',
    ask: '가입 화면의 ‘다음’ 버튼을 필수 입력을 다 채우기 전까지 disabled state로 둬. 누르면 loading button으로 바꿔서 글자 대신 spinner를 보여 줘. 처리 중에는 다시 누를 수 없게 해 줘.',
    rel: ['press-state', 'button', 'spinner', 'validation'],
    parts: [
      ['.s1 .fl', 'Required field', '필수 입력칸', 1, .5],
      ['.s1 .btn', 'Disabled state', '비활성 상태', 1, .5],
      ['.s2 .btn', 'Loading button', '로딩 버튼', 1, .5],
      ['.s2 .spin', 'Spinner', '스피너', .5, 1],
    ],
    anat: {
      side: { 3: 'b' },
      html: '<div class="sp s1"><span class="lb">이름</span><div class="fl"><span class="ph">이름 입력</span></div><span class="btn ds">다음</span></div>' +
        '<div class="sp s2"><span class="lb">이름</span><div class="fl"><span>홍길동</span></div><span class="btn"><i class="spin"></i><span class="bl">다음</span></span></div>',
      css: '$ .sp{width:180px;display:flex;flex-direction:column}$ .btn{height:38px;margin-top:10px;border-radius:8px;font-size:13px}$ .ds{background:#e5e8eb;color:#b0b8c1}$ .spin{animation:none}$ .bl{display:none}$ .idle .bl{display:inline}$ .idle .spin{display:none}$ .spin.go{animation:spin .8s linear infinite}$ .fl.on{border-color:var(--b)}',
      init: S => { S.on('.s2 .btn', 'idle'); },
      play: async S => {
        await S.tap('.s1 .fl'); S.on('.s1 .fl'); const e = S.q('.s1 .fl span'); e.className = ''; e.textContent = '';
        await S.type('.s1 .fl span', '홍길동', 180); await S.w(200); S.off('.s1 .btn', 'ds'); S.off('.s1 .fl'); await S.w(700);
        await S.tap('.s2 .btn'); S.off('.s2 .btn', 'idle'); S.on('.s2 .spin', 'go'); S.hide(); await S.w(1800);
      },
    },
    merged: [
      { id: 'loading-button', ko: '로딩 버튼', part: 'Loading button', en: 'Loading button',
        aka: ['버튼 로딩 상태', '진행 중 버튼', '스피너 버튼'],
        find: '버튼 누르면 빙글빙글 처리중 버튼 안에 로딩 결제 중 두번 클릭 방지' },
    ],
    demo: {
      html: '<div class="scr"><div class="lb">이름</div><div class="fld f1"><span class="tx"></span><span class="ph">이름 입력</span></div><div class="lb l2">이메일</div><div class="fld f2"><span class="tx"></span><span class="ph">이메일 입력</span></div><button class="btn full nx ds">다음</button></div>',
      css: '$ .lb{font-size:10.5px;font-weight:700;margin-bottom:4px}$ .l2{margin-top:8px}$ .fld{height:30px;font-size:11px}$ .tx:not(:empty)+.ph{display:none}' +
        '$ .nx{height:34px;margin-top:12px;transition:background .25s,color .25s}$ .nx.ds{background:#e5e8eb;color:#b0b8c1}',
      play: async S => {
        await S.w(500);
        await S.tap('.nx'); await S.w(300);
        await S.tap('.f1'); S.on('.f1'); S.on('.f1 .tx', 'caret');
        await S.type('.f1 .tx', '홍길동', 140);
        S.off('.f1'); S.off('.f1 .tx', 'caret');
        await S.tap('.f2'); S.on('.f2'); S.on('.f2 .tx', 'caret');
        await S.type('.f2 .tx', 'hong@mail.com', 60);
        S.off('.f2'); S.off('.f2 .tx', 'caret');
        S.off('.nx', 'ds'); await S.w(500);
        await S.tap('.nx');
        S.q('.nx').innerHTML = '<i class="spin"></i>';
        await S.w(1400);
        S.txt('.nx', '다음'); S.on('.nx', 'ds'); S.txt('.f1 .tx', ''); S.txt('.f2 .tx', '');
        S.hide();
      },
    },
  });

  T(N, {
    id: 'success-check', ko: '완료 애니메이션·컨페티', en: 'Success Checkmark / Confetti',
    ai: 'Success checkmark animation and confetti',
    desc: '끝났을 때 체크 표시가 그려지거나 색종이가 터짐',
    aka: ['완료 애니메이션', '성공 화면', '완료 화면', '체크 애니메이션', '컨펌 화면'],
    find: '체크 표시 그려짐 완료 화면 성공 초록 체크 결제 완료 동그라미 체크 색종이 터짐 축하 폭죽',
    more: 'Success checkmark animation은 작업이 끝나면 체크 표시가 그려지며 성공을 알려요. 주문과 송금 완료 화면에 써요. 아래에 다음 행동 버튼을 함께 둬요.\n\nConfetti animation은 축하할 때 색종이 조각이 터져 흩날리는 효과예요. 목표 달성이나 첫 구매처럼 특별한 순간에만 써요. 자주 쓰면 의미가 약해져요.',
    ask: '송금이 끝나면 success checkmark animation을 보여 줘. 초록 원 안에 체크 표시를 그려 줘. 첫 주문을 완료하면 화면 위에서 confetti animation을 터뜨려 줘. ‘첫 주문 축하해요!’ 문구도 보여 줘.',
    rel: ['toast', 'count-up', 'disabled-loading'],
    parts: [
      ['.s1 .ck', 'Success checkmark', '체크 표시', 1, .5],
      ['.s1 .btn', 'Next action', '다음 행동 버튼', 1, .5],
      ['.s2 .pc:nth-child(3)', 'Confetti', '컨페티', .5, 0],
    ],
    anat: {
      side: { 0: 'r', 2: 't' },
      html: '<div class="sp s1"><svg class="ck" viewBox="0 0 52 52"><circle cx="26" cy="26" r="23"/><path d="M15 27l7 7 15-16"/></svg><b>송금을 완료했어요</b><span class="cap">홍길동님에게 50,000원</span><span class="btn">확인</span></div>' +
        '<div class="sp s2">' + [[12, 8, 20, '#3182f6'], [40, 30, -30, '#f04452'], [78, 4, 45, '#ffc23d'], [120, 22, 10, '#12b886'], [160, 6, -50, '#ae3ec9'], [190, 34, 30, '#ff922b'], [20, 120, 60, '#ffc23d'], [70, 132, -20, '#12b886'], [150, 128, 15, '#3182f6'], [196, 112, -35, '#f04452']].map(p => '<i class="pc" style="left:' + p[0] + 'px;top:' + p[1] + 'px;transform:rotate(' + p[2] + 'deg);background:' + p[3] + '"></i>').join('') + '<b>첫 주문 축하해요!</b><span class="cap">1,000 포인트를 드렸어요</span></div>',
      css: '$ .sp{display:flex;flex-direction:column;align-items:center;gap:4px;width:210px}$ .ck{width:52px;height:52px;margin-bottom:6px}$ .ck circle{fill:#e6f8f1;stroke:var(--grn);stroke-width:3}$ .ck path{fill:none;stroke:var(--grn);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}' +
        '$ .s1 .btn{width:100%;height:36px;margin-top:10px;border-radius:8px}$ .s2{height:150px;justify-content:center}$ .pc{position:absolute;width:8px;height:11px;border-radius:2px}',
      init: S => {
        S.css('.ck path', { strokeDasharray: 34, strokeDashoffset: 34 }); S.css('.ck circle', { transformOrigin: '26px 26px', transform: 'scale(.6)', opacity: 0 });
        S.qa('.pc').forEach(e => { e.dataset.t = e.style.transform; e.style.opacity = 0; });
      },
      play: async S => {
        await S.anim(300, t => S.css('.ck circle', { transform: 'scale(' + (.6 + .4 * t) + ')', opacity: t }), 'out');
        await S.anim(400, t => S.css('.ck path', { strokeDashoffset: 34 * (1 - t) }), 'out');
        await S.w(800);
        await S.anim(1100, (t, l) => S.qa('.pc').forEach((e, i) => {
          e.style.transform = 'translateY(' + (-70 * (1 - t)) + 'px) ' + e.dataset.t.replace(/-?\d+/, n => +n + 240 * (1 - t) * (i % 2 ? 1 : -1));
          e.style.opacity = Math.min(1, l * 4);
        }), 'out');
        await S.w(1400);
      },
    },
    merged: [
      { id: 'confetti', ko: '컨페티', part: 'Confetti', en: 'Confetti animation',
        aka: ['폭죽 효과', '축하 애니메이션', '색종이 효과', '파티클'],
        find: '색종이 터짐 축하 폭죽 빵빠레 완료 축하 효과' },
    ],
    demo: {
      html: '<div class="scr" style="text-align:center;overflow:visible;height:120px"><div class="v1"><svg class="ck" viewBox="0 0 52 52"><circle cx="26" cy="26" r="23"/><path d="M15 27l7 7 15-16"/></svg><div class="t1 mt8 tt">송금을 완료했어요</div><div class="t2">홍길동님에게 50,000원</div></div>' +
        '<div class="v2"><div class="t1">첫 주문 축하해요!</div><div class="t2">1,000 포인트를 드렸어요</div></div></div><div class="cf"></div>',
      css: '$ .v1,$ .v2{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);transition:opacity .3s}$ .v2{opacity:0}$ .v2.on{opacity:1}$ .v1.off{opacity:0}' +
        '$ .ck{width:52px;height:52px}$ .ck circle{fill:#e6f8f1;stroke:var(--grn);stroke-width:3;stroke-dasharray:145;stroke-dashoffset:145}$ .ck.on circle{animation:ckc .5s ease-out forwards}' +
        '$ .ck path{fill:none;stroke:var(--grn);stroke-width:4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:40;stroke-dashoffset:40}$ .ck.on path{animation:ckp .35s .45s ease-out forwards}' +
        '@keyframes ckc{to{stroke-dashoffset:0}}@keyframes ckp{to{stroke-dashoffset:0}}$ .tt{opacity:0}$ .ck.on+.tt{animation:msIn2 .4s .6s both}@keyframes msIn2{from{opacity:0;transform:translateY(6px)}to{opacity:1}}' +
        '$ .cf{position:absolute;inset:0;pointer-events:none}$ .cf i{position:absolute;left:50%;top:45%;width:7px;height:10px;border-radius:2px}',
      play: async S => {
        S.on('.ck');
        await S.w(2200);
        S.on('.v1', 'off'); S.on('.v2');
        await S.w(300);
        const cf = S.q('.cf');
        const cols = ['#3182f6', '#f04452', '#ffc23d', '#12b886', '#ae3ec9', '#ff922b'];
        const ps = [];
        let sd = 7; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
        for (let i = 0; i < 46; i++) {
          const e = document.createElement('i');
          e.style.background = cols[i % cols.length];
          cf.appendChild(e);
          const a = rnd() * Math.PI * 2, v = 60 + rnd() * 110;
          ps.push({ e, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90, r: rnd() * 720 });
        }
        await S.anim(1800, (t, raw) => {
          const s = raw * 1.8;
          ps.forEach(p => { p.e.style.transform = 'translate(' + p.vx * s + 'px,' + (p.vy * s + 140 * s * s) + 'px) rotate(' + p.r * s + 'deg)'; p.e.style.opacity = 1 - raw * raw; });
        }, 'lin');
        await S.w(300);
      },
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
      ['.ic2', 'Illustration', '그림', .5, 0],
      ['.er .t3', 'Message', '안내 문구', 1, .5],
      ['.rt', 'Retry button', '다시 시도 버튼', 1, .5],
    ],
    anat: {
      html: '<div class="sp er"><div class="ic2">' + I.wifi + '</div><div class="t3">연결이 불안정해요</div><div class="cap">네트워크 상태를 확인해 주세요</div><span class="btn out rt">' + I.refresh + '다시 시도</span></div>',
      css: '$ .er{display:flex;flex-direction:column;align-items:center;gap:4px;width:220px}$ .ic2{width:56px;height:56px;border-radius:50%;background:#e5e8eb;display:grid;place-items:center;margin-bottom:6px}$ .ic2 .ic{width:26px;height:26px;color:var(--mut)}' +
        '$ .t3{font-size:14px;font-weight:700}$ .rt{margin-top:10px;height:34px;border-radius:8px;box-shadow:none;border:1px solid #d1d6db}$ .rt .ic{width:14px;height:14px}',
    },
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
    rel: ['checkbox', 'tabs'],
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
