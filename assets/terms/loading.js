/* 로딩 */
(function () {
  const N = 'loading';

  T(N, {
    id: 'spinner', ko: '스피너', en: 'Spinner / Loading Indicator',
    ai: 'Loading spinner',
    desc: '기다리는 동안 빙글빙글 도는 로딩 표시',
    aka: ['로딩 인디케이터', '로더', '뺑뺑이', '로딩 아이콘', 'Activity Indicator'],
    find: '빙글빙글 도는 동그라미 로딩중 기다리는 표시 돌아가는 원',
    more: '걸리는 시간을 모를 때, 기다리는 동안 한자리에서 계속 도는 로딩 표시\n## 사용\n- 걸리는 시간을 예측할 수 없는 짧은 대기(약 1~10초)\n- 버튼 하나, 작은 영역처럼 결과 화면의 모양을 알 수 없는 곳\n## 효과\n- 작동 중 알림: 화면이 멈춘 것이 아니라 처리 중임을 알림\n- 중복 입력 방지: 버튼 안에 넣으면 같은 버튼을 다시 누르지 않게 함\n## 구현\n- 원형, 점 세 개, iOS형(짧은 막대 여러 개)\n- 0.3초 안에 끝나는 일에는 표시하지 않음. 깜빡임만 생김\n## 대안\n- [[skeleton|스켈레톤]]: 다음 화면 모양을 예측할 수 있을 때\n- [[progress-bar|진행 바]]: 진행 정도를 계산할 수 있을 때',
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
    desc: '콘텐츠가 뜨기 전, 그 자리에 같은 모양의 회색 상자가 먼저 보임',
    aka: ['스켈레톤 UI', '스켈레톤 로딩', '플레이스홀더 로딩', '고스트 로딩'],
    find: '로딩 중 회색 박스 반짝이는 회색 네모 뼈대 미리보기 로딩 반짝임',
    more: '콘텐츠가 완전히 로딩되지 않았을 때 임시로 보여 주는 뼈대 형태의 사용자 인터페이스\n## 사용\n- 사용자가 다음 화면 모양을 예측할 수 있는 곳(예: [[list|목록]]·피드·[[card|카드]])\n- 1초 이상 지연 시\n  - 너무 짧게 표시되면 효과를 보기 어렵고, 너무 길면 가짜 콘텐츠로 오해받을 수 있으므로 균형이 필요\n## 효과\n- 기대감 형성: 어떤 콘텐츠가 곧 나타날지 시각적으로 암시해 사용자에게 예측 가능성을 부여\n- 지각 속도 향상: 실제 로딩 속도를 단축하지 않더라도, 사용자 입장에서는 더 빠르게 느낌\n- 브랜딩 유지: 스켈레톤 UI에도 브랜드 컬러나 스타일을 적용함으로써 로딩 중에도 일관된 경험을 제공\n## 구현\n- [[shimmer|시머]]: 멈춘 회색 상자는 고장 난 화면처럼 보일 수 있어, ‘불러오는 중’임을 알리려고 더함\n## 대안\n- [[spinner|스피너]]: 모양을 모르거나 버튼 하나만 기다릴 때',
    ask: '피드를 불러오는 동안 카드 모양 skeleton loader를 3개 보여 줘. 왼쪽에서 오른쪽으로 지나가는 shimmer 효과를 넣어 줘.',
    rel: ['shimmer', 'spinner', 'progress-bar', 'card'],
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
    id: 'shimmer', ko: '시머', en: 'Shimmer',
    ai: 'Shimmer effect',
    desc: '회색 상자나 글자 위로 밝은 띠가 계속 지나가며 불러오는 중임을 알리는 효과',
    aka: ['반짝임', '글자 반짝임', '시머 텍스트', 'Shimmering text', 'Text shimmer', 'Shimmer loading'],
    find: '빛 지나감 반짝임 회색 상자 반짝 글자 위로 빛 생각 중 AI 답변 기다리는 중',
    merged: [{ id: 'text-shimmer', ko: '글자 반짝임', part: 'Shimmering text', aka: ['생각 중 표시', 'Loading text'] }],
    more: '회색 상자나 글자 위로 밝은 띠가 한 방향으로 계속 지나가는 로딩 효과\n## 사용\n- [[skeleton|스켈레톤]]의 회색 상자 위\n- 처리 중임을 글자로 알릴 때(예: AI 답변을 기다리는 동안 ‘생각하는 중…’)\n## 효과\n- 진행 표시: 멈춘 회색 상자나 글자가 고장 난 화면처럼 보이지 않게 함\n- 방향 암시: 글을 읽는 방향(왼쪽 → 오른쪽)으로 지나가 내용이 채워질 것을 암시\n## 구현\n- 배경에 밝은 띠가 있는 linear-gradient를 두고 background-position을 1.3~1.6초마다 반복 이동\n- 글자는 background-clip: text로 그 배경을 글자 모양으로 자름\n## 대안\n- 펄스(pulse): 띠 대신 상자 전체를 옅게 깜빡임',
    ask: '피드를 불러오는 동안 skeleton loader에 shimmer effect를 넣어 줘. 밝은 띠가 1.5초마다 왼쪽에서 오른쪽으로 지나가게 해 줘.',
    rel: ['skeleton', 'spinner', 'chat-bubble', 'typewriter'],
    parts: [
      ['.bx .hl', 'Highlight band', '밝은 띠', .5, 0],
      ['.bx', 'Placeholder block', '회색 상자', 0, .5],
      ['.sh2', 'Shimmering text', '반짝이는 글자', 1, .5],
    ],
    anat: {
      html: '<div class="sp"><div class="bx"><i class="hl"></i></div></div><div class="sp"><span class="sh2">생각하는 중…</span></div>',
      css: '$ .bx{position:relative;width:150px;height:44px;border-radius:6px;background:#eceef1;overflow:hidden}$ .hl{position:absolute;top:0;bottom:0;left:40%;width:30%;background:linear-gradient(90deg,#eceef1,#f8f9fa,#eceef1)}' +
        '$ .sh2{font-size:17px;font-weight:600;background:linear-gradient(90deg,#8b95a1 30%,#e5e8eb 50%,#8b95a1 70%);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent}',
      cols: [['상자', 'Shimmer effect', ['.sp:nth-child(1)']], ['글자', 'Shimmering text', ['.sp:nth-child(2)']]],
      play: async S => {
        for (let k = 0; k < 2; k++) await S.anim(1500, t => { S.css('.hl', { left: (-30 + 130 * t) + '%' }); S.css('.sh2', { backgroundPosition: (100 - 200 * t) + '% 0' }); }, 'lin');
      },
    },
    demo: {
      html: '<div class="scr wide"><div class="sk"><i class="l" style="width:80%"></i><i class="l" style="width:55%"></i></div><div class="ai mt8"><span class="sh2">생각하는 중…</span></div></div>',
      css: '$ .sk i{display:block;height:10px;margin-top:7px;border-radius:5px;background:linear-gradient(90deg,#eceef1 25%,#f8f9fa 45%,#eceef1 65%);background-size:300% 100%;animation:shm 1.4s linear infinite}$ .ai{padding:8px 10px;border-radius:10px;box-shadow:inset 0 0 0 1px var(--ln)}' +
        '$ .sh2{font-size:12px;font-weight:700;color:transparent;background:linear-gradient(90deg,#8b95a1 0%,#8b95a1 40%,#e5e8eb 50%,#8b95a1 60%,#8b95a1 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;animation:shm2 1.6s linear infinite}' +
        '@keyframes shm{from{background-position:100% 0}to{background-position:0 0}}@keyframes shm2{from{background-position:100% 0}to{background-position:-150% 0}}',
      play: async S => { await S.w(3200); },
      rest: 0,
    },
  });


  T(N, {
    id: 'progress-bar', ko: '진행 바', en: 'Progress Bar',
    ai: 'Progress bar',
    desc: '작업이 얼마나 진행됐는지 채워지는 막대',
    aka: ['프로그레스 바', '진행률 표시줄', '로딩 바', '게이지 바'],
    find: '채워지는 막대 진행률 퍼센트 다운로드 진행 업로드 몇 퍼센트',
    more: '작업이 얼마나 진행됐는지 막대가 채워지는 정도로 보여 주는 표시\n## 사용\n- 끝이 정해진 작업(예: 업로드, 설치, 내보내기)\n- 몇 초 이상 걸려 사용자가 남은 시간을 궁금해하는 작업\n## 효과\n- 예측 가능성: 남은 양을 보여 줘 기다림을 견디기 쉽게 함\n- 멈춤 확인: 막대가 움직이면 작업이 계속 진행 중임을 앎\n## 구현\n- 확정형(determinate): 0~100%를 계산할 수 있을 때. 숫자 라벨을 함께 둠\n- 불확정형(indeterminate): 진행 정도를 모를 때 막대 조각이 계속 왕복\n## 대안\n- [[progress-ring|원형 진행률]]: 좁은 자리, 가운데에 숫자를 넣을 때\n- [[spinner|스피너]]: 짧고 진행 정도를 모를 때',
    ask: '사진 업로드 중에 파일마다 progress bar와 퍼센트를 보여 줘. 업로드가 끝나면 초록 체크로 바꿔 줘.',
    rel: ['progress-ring', 'spinner', 'scroll-progress', 'count-up'],
    parts: [
      ['.s1 .pb', 'Progress bar', '진행 막대', 1, .5],
      ['.pc', 'Percentage label', '퍼센트', 1, .5],
      ['.s2 .pb', 'Indeterminate progress bar', '불확정 진행 바', 1, .5],
    ],
    anat: {
      html: '<div class="sp s1"><div class="between"><span>사진 업로드 중</span><b class="pc">60%</b></div><div class="pb"><i style="width:60%"></i></div><span class="cap">24장 중 14장</span></div>' +
        '<div class="sp s2"><span class="cap">불러오는 중</span><div class="pb"><i style="width:35%;margin-left:30%"></i></div></div>',
      css: '$ .s1,$ .s2{width:200px;display:flex;flex-direction:column;gap:6px}$ .pb{height:6px;border-radius:3px;background:#e5e8eb;overflow:hidden}$ .pb i{display:block;height:100%;border-radius:3px;background:var(--b)}$ .rg{display:block;width:84px;height:84px}',
      init: S => { S.css('.s1 .pb i', { width: '0%' }); S.txt('.pc', '0%'); S.txt('.s1 .cap', '24장 중 0장'); },
      play: async S => {
        const ind = S.q('.s2 .pb i');
        await Promise.all([
          S.anim(2600, t => { S.css('.s1 .pb i', { width: t * 100 + '%' }); S.txt('.pc', Math.round(t * 100) + '%'); S.txt('.s1 .cap', '24장 중 ' + Math.round(t * 24) + '장'); }, 'lin'),
          (async () => { for (let k = 0; k < 2; k++) await S.anim(1300, t => { ind.style.marginLeft = (-35 + 135 * t) + '%'; }, 'lin'); })(),
        ]);
        await S.w(1000);
      },
    },
    demo: {
      html: '<div class="scr"><div class="between"><span class="t3">사진 업로드 중</span><b class="pc">0%</b></div><div class="pb pd"><i></i></div><div class="t2 mt4 rm">24장 중 0장</div>' +
        '<div class="t2 mt12">목록 불러오는 중</div><div class="pb ind"><i></i></div></div>',
      css: '$ .pb{height:8px;border-radius:4px;background:var(--ln);margin-top:8px;overflow:hidden;position:relative}$ .pb i{position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:var(--b);width:0}' +
        '$ .pb.ok i{background:var(--grn)}$ .ind{margin-top:6px}$ .ind i{width:35%;animation:pbInd 1.3s ease-in-out infinite}@keyframes pbInd{from{left:-35%}to{left:100%}}$ .pc,$ .n{font-variant-numeric:tabular-nums}' +
        '$ .rw{gap:10px;align-items:center}$ .rg{width:46px;height:46px;transform:rotate(-90deg);flex:none}$ .rg circle{fill:none;stroke-width:10}$ .bg{stroke:var(--ln)}$ .fg{stroke:var(--b);stroke-linecap:round;stroke-dasharray:201;stroke-dashoffset:201}$ .n{font-size:15px}',
      play: async S => {
        await S.anim(2600, t => {
          const p = Math.round(t * 100); S.css('.pd i', { width: p + '%' }); S.txt('.pc', p + '%'); S.txt('.rm', '24장 중 ' + Math.round(t * 24) + '장');
        }, 'lin');
        S.on('.pd', 'ok'); S.txt('.rm', '업로드 완료');
        await S.w(900);
      },
    },
  });
})();
