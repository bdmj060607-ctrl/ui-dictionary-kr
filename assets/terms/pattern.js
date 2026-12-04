/* 화면 패턴 */
(function () {
  const N = 'pattern';

  T(N, {
    id: 'splash', ko: '스플래시 화면', en: 'Splash Screen',
    ai: 'Splash screen',
    desc: '앱을 켤 때 로고와 함께 잠깐 보이는 첫 화면',
    aka: ['스플래시', '로딩 화면', '인트로 화면', '런치 스크린', 'Launch Screen'],
    find: '앱 켤 때 로고 화면 처음 뜨는 화면 시작 화면 로딩 로고',
    more: '앱을 켤 때 1~2초 동안 로고를 보여 주는 첫 화면이에요. iOS에서는 launch screen이라고 해요. 준비가 끝나면 바로 홈으로 넘어가요.',
    ask: '앱을 실행하면 splash screen을 1초 보여 줘. 흰 배경 가운데에 로고가 살짝 커지며 나타나게 해 줘. 그다음 홈으로 fade 전환해 줘.',
    rel: ['onboarding', 'page-transition'],
    demo: {
      html: '<div class="phone"><div class="sp5"><div class="lg2"><i></i></div><b>마이노트</b></div><div class="hm"><div class="t3">홈</div>' + H.rows([['오늘 메모', '', 'c4'], ['할 일', '', 'c2']]) + '</div></div>',
      css: '$ .sp5{position:absolute;inset:0;background:var(--b);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:#fff;z-index:2;transition:opacity .45s}$ .sp5 b{font-size:12px;opacity:0;transition:opacity .4s .3s}' +
        '$ .lg2{width:44px;height:44px;border-radius:13px;background:#fff;display:grid;place-items:center;transform:scale(.6);opacity:0;transition:all .5s cubic-bezier(.3,.9,.3,1.4)}$ .lg2 i{width:20px;height:20px;border-radius:6px;background:var(--b)}' +
        '$ .sp5.on .lg2{transform:none;opacity:1}$ .sp5.on b{opacity:1}$ .sp5.out{opacity:0}$ .hm{padding:18px 8px}$ .row{padding:5px 6px;margin-top:6px}$ .th{width:22px;height:22px}',
      play: async S => { S.on('.sp5'); await S.w(1500); S.on('.sp5', 'out'); await S.w(1300); },
      rest: 300,
    },
  });

  T(N, {
    id: 'onboarding', ko: '온보딩', en: 'Onboarding / Walkthrough',
    ai: 'Onboarding carousel',
    desc: '처음 쓰는 사람에게 핵심 기능을 몇 장의 화면으로 소개',
    aka: ['워크스루', '튜토리얼', '인트로 슬라이드', '앱 소개 화면', '가입 안내'],
    find: '처음 설치하면 나오는 소개 화면 넘기는 설명 화면 시작하기 버튼 건너뛰기',
    more: '앱을 처음 열었을 때 2~4장의 화면으로 핵심 가치를 소개해요. 아래에 page indicator dots, 오른쪽 위에 ‘건너뛰기’, 마지막 장에 ‘시작하기’ 버튼이 있어요.',
    ask: '첫 실행 때 3장짜리 onboarding carousel을 보여 줘. 옆으로 넘기게 해 줘. 아래에 page indicator dots, 오른쪽 위에 ‘건너뛰기’, 마지막 장에 ‘시작하기’ 버튼을 넣어 줘.',
    rel: ['page-indicator', 'coachmark', 'carousel', 'splash'],
    demo: {
      html: '<div class="phone"><span class="sk2">건너뛰기</span><div class="vw"><div class="tr"><div class="sl3"><div class="il c3">' + I.cal + '</div><b>일정을 한눈에</b><span>할 일과 약속을 한 곳에서</span></div><div class="sl3"><div class="il c2">' + I.bell + '</div><b>잊지 않게 알림</b><span>중요한 순간에 알려 드려요</span></div><div class="sl3"><div class="il c4">' + I.user + '</div><b>함께 공유해요</b><span>가족, 친구와 일정 공유</span></div></div></div><div class="dts"><i class="on"></i><i></i><i></i></div><button class="btn full go2">다음</button></div>',
      css: '$ .sk2{position:absolute;right:10px;top:8px;font-size:8.5px;color:var(--mut);font-weight:700;z-index:2}$ .vw{overflow:hidden;margin-top:24px}$ .tr{display:flex;transition:transform .45s cubic-bezier(.3,.8,.3,1)}' +
        '$ .sl3{flex:none;width:100%;display:flex;flex-direction:column;align-items:center;text-align:center;gap:3px;padding:0 10px}$ .il{width:60px;height:60px;border-radius:18px;display:grid;place-items:center;margin-bottom:8px}$ .il .ic{width:26px;height:26px;color:#fff}$ .sl3 b{font-size:12px}$ .sl3 span{font-size:9px;color:var(--mut)}' +
        '$ .dts{display:flex;justify-content:center;gap:4px;margin-top:12px}$ .dts i{width:5px;height:5px;border-radius:3px;background:#d1d6db;transition:all .3s}$ .dts i.on{width:13px;background:var(--b)}$ .go2{position:absolute;left:8px;right:8px;bottom:8px;width:auto;height:28px}',
      play: async S => {
        for (let i = 1; i <= 2; i++) {
          await S.w(900);
          await S.tap('.go2');
          S.css('.tr', { transform: 'translateX(' + (-100 * i) + '%)' });
          S.qa('.dts i').forEach((d, k) => d.classList.toggle('on', k === i));
          if (i === 2) S.txt('.go2', '시작하기');
        }
        await S.w(1200); S.hide();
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

  T(N, {
    id: 'responsive', ko: '반응형 레이아웃', en: 'Responsive Layout',
    ai: 'Responsive layout',
    desc: '화면 너비에 따라 배치가 자동으로 바뀌는 구성',
    aka: ['반응형 웹', '반응형 디자인', '브레이크포인트', '모바일 대응', '적응형 레이아웃'],
    find: '화면 줄이면 배치가 바뀜 모바일 PC 다르게 3열에서 1열로 창 크기 따라',
    more: '화면 너비에 따라 배치가 자동으로 바뀌어요. 넓으면 여러 열, 좁으면 한 열이에요. 배치가 바뀌는 너비 기준을 breakpoint라고 해요(예: 768px).',
    ask: '상품 목록을 responsive layout으로 만들어 줘. breakpoint는 1024px 이상 4열, 768px 이상 3열, 그보다 작으면 2열이야.',
    rel: ['grid-view', 'hamburger', 'split-view'],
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

  T(N, {
    id: 'permission', ko: '권한 요청', en: 'Permission Request / Priming',
    ai: 'Permission priming screen',
    desc: '알림·위치·카메라 사용 허락을 받기 전후에 띄우는 안내',
    aka: ['권한 팝업', '접근 권한 안내', '프리퍼미션', '권한 프라이밍', '알림 허용 요청'],
    find: '알림 허용 위치 권한 카메라 접근 허용 안 함 허용 팝업 접근 권한 안내',
    more: '운영체제의 권한 요청 창은 한 번 거절되면 다시 띄우기 어려워요. 그래서 먼저 앱의 안내 화면으로 왜 필요한지 설명해요. 이것을 permission priming이라고 해요.',
    ask: '알림 권한을 바로 요청하지 마. 먼저 permission priming screen을 bottom sheet로 보여 줘. 문구는 ‘배송 소식을 알려 드릴까요?’야. ‘알림 받기’를 누르면 그때 시스템 권한 창을 열어 줘.',
    rel: ['bottom-sheet', 'alert-dialog', 'onboarding'],
    demo: {
      html: '<div class="phone"><div class="pg">' + H.lines([60, 90, 80, 70]) + '</div><div class="dim"></div><div class="pp"><div class="bi">' + I.bell + '</div><b>배송 소식을 알려 드릴까요?</b><span>출발·도착 때만 알림을 보내요</span><button class="btn full sm2 al2">알림 받기</button><span class="lt">나중에</span></div><div class="os"><b>‘마켓’에서 알림을 보내고자 합니다</b><div class="ob"><span>허용 안 함</span><span class="ok4">허용</span></div></div></div>',
      css: '$ .pg{padding:18px 10px}$ .pp{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:16px 16px 0 0;padding:12px 10px 8px;text-align:center;z-index:6;transform:translateY(105%);transition:transform .35s cubic-bezier(.3,.8,.3,1)}$ .pp.on{transform:none}' +
        '$ .bi{width:34px;height:34px;margin:0 auto 6px;border-radius:50%;background:var(--b2);color:var(--b);display:grid;place-items:center}$ .pp b{display:block;font-size:11px}$ .pp>span{display:block;font-size:9px;color:var(--mut);margin:2px 0 8px}$ .pp .lt{margin:6px 0 0}' +
        '$ .os{position:absolute;left:14px;right:14px;top:50px;background:rgba(245,245,247,.97);border-radius:12px;text-align:center;z-index:8;overflow:hidden;opacity:0;transform:scale(1.1);transition:all .2s}$ .os.on{opacity:1;transform:none}$ .os b{display:block;font-size:9.5px;padding:12px 10px}' +
        '$ .ob{display:flex;border-top:1px solid #d1d6db}$ .ob span{flex:1;padding:7px 0;font-size:10px;color:#0a84ff}$ .ob span+span{border-left:1px solid #d1d6db;font-weight:700}',
      play: async S => {
        await S.w(500); S.on('.dim'); S.on('.pp');
        await S.w(1200);
        await S.tap('.al2'); S.off('.pp'); await S.w(300); S.on('.os');
        await S.w(1000);
        await S.tap('.ok4', { nopress: true }); S.off('.os'); S.off('.dim');
        await S.w(500); S.hide();
      },
    },
  });

  T(N, {
    id: 'cookie-banner', ko: '쿠키 동의 배너', en: 'Cookie Consent Banner',
    ai: 'Cookie consent banner',
    desc: '웹사이트 하단에 뜨는 쿠키 사용 동의 요청 띠',
    aka: ['쿠키 배너', '쿠키 팝업', '쿠키 동의', '개인정보 동의 배너', 'Cookie Notice'],
    find: '쿠키 허용 모두 허용 거부 웹사이트 아래 쿠키 안내 동의 배너',
    more: '쿠키 사용 동의를 받는 배너예요. 보통 웹사이트 아래에 떠요. 유럽 서비스에서는 법으로 요구되는 경우가 많아요.',
    ask: '사이트에 처음 들어오면 하단에 cookie consent banner를 보여 줘. 버튼은 ‘모두 허용’, ‘필수만 허용’, ‘설정’이야. 하나를 고르면 다시 보여 주지 마.',
    rel: ['banner', 'layer-popup'],
    demo: {
      html: '<div class="scr wide" style="padding:12px;height:172px"><div class="t1">마켓</div>' + H.lines([90, 70, 85, 60, 80]) + '<div class="ck2"><span class="ci">🍪</span><div class="grow"><b>쿠키를 사용해요</b><div class="sm mut">더 나은 경험을 위해 쿠키를 저장해요</div></div><div class="cb2"><button class="btn sm2 gr">필수만</button><button class="btn sm2 aa">모두 허용</button></div></div></div>',
      css: '$ .ck2{position:absolute;left:8px;right:8px;bottom:8px;background:#fff;border-radius:12px;padding:9px;display:flex;align-items:center;gap:8px;box-shadow:0 8px 24px rgba(0,0,0,.16),0 0 0 1px rgba(0,0,0,.04);transform:translateY(130%);transition:transform .4s cubic-bezier(.3,.8,.3,1)}$ .ck2.on{transform:none}' +
        '$ .ci{font-size:18px}$ .ck2 b{font-size:11px}$ .cb2{display:flex;flex-direction:column;gap:4px}',
      play: async S => {
        await S.w(600); S.on('.ck2'); await S.w(1300);
        await S.tap('.aa'); S.off('.ck2'); await S.w(600); S.hide();
      },
    },
  });

  T(N, {
    id: 'pricing-table', ko: '요금제 비교표', en: 'Pricing Table',
    ai: 'Pricing table',
    desc: '요금제 카드 여러 장을 나란히 놓고 추천 플랜을 강조',
    aka: ['가격표', '플랜 비교', '요금제 카드', '프라이싱', '구독 플랜'],
    find: '요금제 비교 베이직 프로 가격 카드 추천 플랜 강조 월간 연간',
    more: '요금제를 카드로 나란히 놓고 기능 차이를 비교해요. 추천 요금제는 테두리와 ‘인기’ badge로 강조해요. 위에 월간/연간 전환을 두는 경우가 많아요.',
    ask: '요금제 페이지에 pricing table을 만들어 줘. 무료, 프로, 팀 세 카드를 나란히 놓아 줘. 프로는 ‘가장 인기’ badge와 파란 테두리로 강조해 줘. 위에 월간/연간 segmented control을 넣어 줘.',
    rel: ['segmented', 'card', 'badge'],
    demo: {
      html: '<div class="scr wide" style="padding:10px"><div class="sg2"><span class="on">월간</span><span>연간 <em>-20%</em></span></div><div class="pl"><div class="pc3"><b>무료</b><div class="pr2" data-m="0원" data-y="0원">0원</div><span>기본 기능</span></div><div class="pc3 hi"><i class="pop2">가장 인기</i><b>프로</b><div class="pr2" data-m="9,900원" data-y="7,900원">9,900원</div><span>모든 기능</span></div><div class="pc3"><b>팀</b><div class="pr2" data-m="29,000원" data-y="23,000원">29,000원</div><span>5명까지</span></div></div></div>',
      css: '$ .sg2{display:flex;width:150px;margin:0 auto 10px;background:var(--bg2);border-radius:9px;padding:2px}$ .sg2 span{flex:1;text-align:center;padding:4px 0;font-size:10px;font-weight:700;color:var(--mut);border-radius:7px;transition:all .2s}$ .sg2 span.on{background:#fff;color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.1)}$ .sg2 em{font-style:normal;color:var(--red)}' +
        '$ .pl{display:flex;gap:6px;align-items:stretch}$ .pc3{flex:1;position:relative;border-radius:10px;box-shadow:inset 0 0 0 1px var(--ln);padding:12px 6px 8px;text-align:center;display:flex;flex-direction:column;gap:2px}$ .pc3 b{font-size:11px}$ .pc3 span{font-size:9px;color:var(--mut)}' +
        '$ .pr2{font-size:12px;font-weight:800;transition:opacity .15s}$ .hi{box-shadow:inset 0 0 0 2px var(--b);transform:translateY(-3px)}$ .pop2{position:absolute;top:-8px;left:50%;transform:translateX(-50%);background:var(--b);color:#fff;font-style:normal;font-size:8px;font-weight:800;padding:2px 6px;border-radius:6px;white-space:nowrap}',
      play: async S => {
        for (const k of ['y', 'm']) {
          await S.w(900);
          const s = '.sg2 span:nth-child(' + (k === 'y' ? 2 : 1) + ')';
          await S.tap(s); S.off('.sg2 span'); S.on(s);
          S.css('.pr2', { opacity: 0 }); await S.w(150);
          S.qa('.pr2').forEach(p => p.textContent = p.dataset[k]); S.css('.pr2', { opacity: 1 });
        }
        await S.w(600); S.hide();
      },
    },
  });
})();
