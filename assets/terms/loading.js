/* 로딩 */
(function () {
  const N = 'loading';

  T(N, {
    id: 'progress-bar', ko: '프로그레스 바', en: 'Progress Bar',
    ai: 'Progress bar',
    desc: '작업이 얼마나 진행됐는지 채워지는 막대나 원',
    aka: ['진행 바', '진행률 표시줄', '로딩 바', '게이지 바'],
    find: '채워지는 막대 진행률 퍼센트 다운로드 진행 업로드 몇 퍼센트',
    more: '작업이 얼마나 진행됐는지 막대가 채워지며 보여 줘요. 업로드와 설치처럼 끝이 정해진 작업에 써요. 걸리는 시간을 모르면 막대가 계속 움직이는 indeterminate 형태를 써요. 막대 대신 원의 테두리가 채워지면 circular progress indicator(progress ring)라고 해요. 가운데에 숫자를 넣기 좋아서 목표 달성률과 저장 공간 사용량에 써요.',
    ask: '사진 업로드 중에 파일마다 progress bar와 퍼센트를 보여 줘. 업로드가 끝나면 초록 체크로 바꿔 줘.',
    rel: ['spinner', 'step-indicator', 'scroll-progress', 'count-up'],
    parts: [
      ['.s1 .pb', 'Progress bar', '진행 막대', 1, .5],
      ['.pc', 'Percentage label', '퍼센트', 1, .5],
      ['.s2 .pb', 'Indeterminate progress bar', '불확정 진행 바', 1, .5],
      ['.rg', 'Circular progress indicator', '원형 프로그레스', .5, 0],
    ],
    anat: {
      side: { 3: 't' },
      html: '<div class="sp s1"><div class="between"><span>사진 업로드 중</span><b class="pc">60%</b></div><div class="pb"><i style="width:60%"></i></div><span class="cap">24장 중 14장</span></div>' +
        '<div class="sp s2"><span class="cap">불러오는 중</span><div class="pb"><i style="width:35%;margin-left:30%"></i></div></div>' +
        '<div class="sp"><svg class="rg" viewBox="0 0 80 80"><circle cx="40" cy="40" r="32" fill="none" stroke="#e5e8eb" stroke-width="8"/><circle cx="40" cy="40" r="32" fill="none" stroke="#3182f6" stroke-width="8" stroke-linecap="round" stroke-dasharray="201" stroke-dashoffset="70" transform="rotate(-90 40 40)"/><text x="40" y="45" text-anchor="middle" font-size="15" font-weight="700" fill="#191f28">65%</text></svg></div>',
      css: '$ .s1,$ .s2{width:200px;display:flex;flex-direction:column;gap:6px}$ .pb{height:6px;border-radius:3px;background:#e5e8eb;overflow:hidden}$ .pb i{display:block;height:100%;border-radius:3px;background:var(--b)}$ .rg{display:block;width:84px;height:84px}',
      init: S => { S.css('.s1 .pb i', { width: '0%' }); S.txt('.pc', '0%'); S.txt('.s1 .cap', '24장 중 0장'); S.attr('.rg circle + circle', 'stroke-dashoffset', 201); S.txt('.rg text', '0%'); },
      play: async S => {
        const ind = S.q('.s2 .pb i');
        await Promise.all([
          S.anim(2600, t => { S.css('.s1 .pb i', { width: t * 100 + '%' }); S.txt('.pc', Math.round(t * 100) + '%'); S.txt('.s1 .cap', '24장 중 ' + Math.round(t * 24) + '장'); }, 'lin'),
          (async () => { for (let k = 0; k < 2; k++) await S.anim(1300, t => { ind.style.marginLeft = (-35 + 135 * t) + '%'; }, 'lin'); })(),
          S.anim(2600, t => { S.attr('.rg circle + circle', 'stroke-dashoffset', 201 * (1 - t)); S.txt('.rg text', Math.round(t * 100) + '%'); }, 'io'),
        ]);
        await S.w(1000);
      },
    },
    merged: [
      { id: 'progress-ring', ko: '원형 프로그레스', part: 'Circular progress indicator', en: 'Progress ring',
        aka: ['프로그레스 링', '원형 게이지', '진행 링', '원형 진행 표시'],
        find: '동그라미 채워짐 원형 진행 퍼센트 원 목표 달성률 링' },
    ],
    demo: {
      html: '<div class="scr"><div class="between"><span class="t3">사진 업로드 중</span><b class="pc">0%</b></div><div class="pb pd"><i></i></div><div class="t2 mt4 rm">24장 중 0장</div>' +
        '<div class="hstack mt12 rw"><svg class="rg" viewBox="0 0 80 80"><circle cx="40" cy="40" r="32" class="bg"/><circle cx="40" cy="40" r="32" class="fg"/></svg><div><div class="t2">오늘 걸음</div><b class="n">0%</b></div><div class="grow"><div class="t2">불확정</div><div class="pb ind"><i></i></div></div></div></div>',
      css: '$ .pb{height:8px;border-radius:4px;background:var(--ln);margin-top:8px;overflow:hidden;position:relative}$ .pb i{position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:var(--b);width:0}' +
        '$ .pb.ok i{background:var(--grn)}$ .ind{margin-top:6px}$ .ind i{width:35%;animation:pbInd 1.3s ease-in-out infinite}@keyframes pbInd{from{left:-35%}to{left:100%}}$ .pc,$ .n{font-variant-numeric:tabular-nums}' +
        '$ .rw{gap:10px;align-items:center}$ .rg{width:46px;height:46px;transform:rotate(-90deg);flex:none}$ .rg circle{fill:none;stroke-width:10}$ .bg{stroke:var(--ln)}$ .fg{stroke:var(--b);stroke-linecap:round;stroke-dasharray:201;stroke-dashoffset:201}$ .n{font-size:15px}',
      play: async S => {
        await S.anim(2600, t => {
          const p = Math.round(t * 100); S.css('.pd i', { width: p + '%' }); S.txt('.pc', p + '%'); S.txt('.rm', '24장 중 ' + Math.round(t * 24) + '장');
          const q = Math.min(1, t * 1.3) * .78; S.css('.fg', { strokeDashoffset: 201 * (1 - q) }); S.txt('.n', Math.round(q * 100) + '%');
        }, 'lin');
        S.on('.pd', 'ok'); S.txt('.rm', '업로드 완료');
        await S.w(900);
      },
    },
  });

  T(N, {
    id: 'spinner', ko: '스피너', en: 'Spinner / Loading Indicator',
    ai: 'Loading spinner',
    desc: '기다리는 동안 빙글빙글 도는 로딩 표시',
    aka: ['로딩 인디케이터', '로더', '뺑뺑이', '로딩 아이콘', 'Activity Indicator'],
    find: '빙글빙글 도는 동그라미 로딩중 기다리는 표시 돌아가는 원',
    more: '기다리는 동안 계속 도는 로딩 표시예요. 걸리는 시간을 모르는 짧은 대기에 써요. 기다림이 길면 skeleton이나 progress bar가 더 좋아요.',
    ask: '목록을 불러오는 동안 화면 가운데에 작은 loading spinner를 보여 줘. 다 불러오면 없애 줘.',
    rel: ['skeleton', 'progress-bar', 'button'],
    demo: {
      html: '<div class="scr"><div class="sps"><div class="spin s1"></div><div class="dots"><i></i><i></i><i></i></div><div class="ios"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div><div class="lbl2"><span>원형</span><span>점 세 개</span><span>iOS형</span></div></div>',
      css: '$ .sps{display:flex;justify-content:space-around;align-items:center;height:60px}$ .s1{width:28px;height:28px;border-width:3px}' +
        '$ .dots{display:flex;gap:5px}$ .dots i{width:8px;height:8px;border-radius:50%;background:var(--b);animation:dt 1s infinite}$ .dots i:nth-child(2){animation-delay:.15s}$ .dots i:nth-child(3){animation-delay:.3s}@keyframes dt{0%,60%,100%{transform:none;opacity:.4}30%{transform:translateY(-6px);opacity:1}}' +
        '$ .ios{position:relative;width:30px;height:30px;animation:spin .8s steps(8) infinite}$ .ios i{position:absolute;left:13.5px;top:1px;width:3px;height:9px;border-radius:2px;background:#4e5968;transform-origin:1.5px 14px}$ .ios i:nth-child(1){transform:rotate(0deg);opacity:0.18}$ .ios i:nth-child(2){transform:rotate(45deg);opacity:0.30}$ .ios i:nth-child(3){transform:rotate(90deg);opacity:0.41}$ .ios i:nth-child(4){transform:rotate(135deg);opacity:0.53}$ .ios i:nth-child(5){transform:rotate(180deg);opacity:0.65}$ .ios i:nth-child(6){transform:rotate(225deg);opacity:0.77}$ .ios i:nth-child(7){transform:rotate(270deg);opacity:0.88}$ .ios i:nth-child(8){transform:rotate(315deg);opacity:1.00}' +
        '$ .lbl2{display:flex;justify-content:space-around;font-size:10px;color:var(--mut);font-weight:600}',
      play: async S => { await S.w(3000); },
      rest: 0,
    },
  });

  T(N, {
    id: 'skeleton', ko: '스켈레톤', en: 'Skeleton Screen',
    ai: 'Skeleton loader',
    desc: '내용이 뜨기 전 자리에 회색 상자가 반짝이며 미리 보임',
    aka: ['스켈레톤 UI', '스켈레톤 로딩', '시머', 'Shimmer', '플레이스홀더 로딩', '고스트 로딩'],
    find: '로딩 중 회색 박스 반짝이는 회색 네모 뼈대 미리보기 로딩 반짝임',
    more: '내용이 오기 전에 같은 모양의 회색 상자를 먼저 보여 줘요. 상자 위로 빛이 지나가는 효과(shimmer)를 줘요. spinner보다 덜 지루하고 화면이 덜 흔들려요.',
    ask: '피드를 불러오는 동안 카드 모양 skeleton loader를 3개 보여 줘. 왼쪽에서 오른쪽으로 지나가는 shimmer 효과를 넣어 줘.',
    rel: ['spinner', 'progress-bar', 'card'],
    demo: {
      html: '<div class="scr"><div class="sk"><div class="r"><i class="a"></i><div class="grow"><i class="l" style="width:60%"></i><i class="l" style="width:35%"></i></div></div><i class="im"></i><i class="l" style="width:90%"></i><i class="l" style="width:70%"></i></div><div class="rl"><div class="r"><div class="av a3">지</div><div class="grow"><div class="t3">지우</div><div class="sm mut">10분 전</div></div></div><div class="im c2"></div><div class="sm">첫눈 오는 날 산책했어요</div></div></div>',
      css: '$ .sk,$ .rl{transition:opacity .3s}$ .rl{position:absolute;inset:14px;opacity:0}$ .on.rl{opacity:1}$ .sk.off{opacity:0}' +
        '$ .r{display:flex;gap:8px;align-items:center}$ .sk i{display:block;border-radius:6px;background:linear-gradient(90deg,#eceef1 25%,#f8f9fa 45%,#eceef1 65%);background-size:300% 100%;animation:shm 1.3s linear infinite}' +
        '$ .a{width:30px;height:30px;border-radius:50% !important;flex:none}$ .l{height:9px;margin-top:6px}$ .im{height:62px;margin-top:8px;border-radius:10px}' +
        '@keyframes shm{from{background-position:100% 0}to{background-position:0 0}}',
      play: async S => {
        await S.w(2000);
        S.on('.sk', 'off'); S.on('.rl');
        await S.w(1400);
      },
    },
  });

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
})();
