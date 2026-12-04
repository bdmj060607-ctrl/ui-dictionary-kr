/* 피드백·상태 */
(function () {
  const N = 'feedback';

  T(N, {
    id: 'toast', ko: '토스트', en: 'Toast',
    ai: 'Toast notification',
    desc: '잠깐 떴다가 저절로 사라지는 짧은 알림',
    aka: ['토스트 메시지', '토스트 팝업', '알림 메시지'],
    find: '잠깐 떴다 사라지는 알림 저절로 사라지는 메시지 화면 아래 검은 말풍선 저장되었습니다',
    more: '잠깐 나타났다가 저절로 사라지는 알림이에요. ‘저장했어요’처럼 결과만 알려 줘요. 버튼이 없어요. ‘실행 취소’ 버튼이 붙으면 snackbar라고 해요.',
    ask: '저장 버튼을 누르면 화면 아래에 ‘저장했어요’ toast notification을 2초 동안 보여 줘. 그다음 서서히 사라지게 해 줘.',
    rel: ['snackbar', 'banner', 'push-notification'],
    parts: [
      ['.ts', 'Toast', '토스트', 1, 0],
      ['.ts .ic', 'Status icon', '상태 아이콘', 0, 0],
    ],
    demo: {
      html: '<div class="phone"><div class="pg"><div class="t3">프로필 편집</div><div class="fld mt8">홍길동</div><div class="fld mt8 mut">한 줄 소개</div><button class="btn full mt8 sv">저장</button></div><div class="ts">' + I.check + '저장했어요</div></div>',
      css: '$ .pg{padding:16px 10px}$ .fld{height:28px;font-size:11px}$ .sv{height:28px}' +
        '$ .ts{position:absolute;left:50%;bottom:14px;transform:translate(-50%,16px);opacity:0;background:rgba(25,31,40,.92);color:#fff;padding:7px 12px;border-radius:18px;font-size:10px;font-weight:700;display:flex;gap:4px;align-items:center;white-space:nowrap;transition:all .3s cubic-bezier(.3,.8,.3,1.2)}' +
        '$ .ts .ic{width:12px;height:12px;color:#5ee0a8;stroke-width:3}$ .ts.on{transform:translate(-50%,0);opacity:1}',
      play: async S => {
        await S.tap('.sv');
        S.hide();
        S.on('.ts');
        await S.w(1800);
        S.off('.ts');
        await S.w(300);
      },
      live: S => {
        let t;
        S.onTap('.sv', () => { S.off('.ts'); void S.q('.ts').offsetWidth; S.on('.ts'); clearTimeout(t); t = setTimeout(() => S.off('.ts'), 1800); });
      },
    },
  });

  T(N, {
    id: 'snackbar', ko: '스낵바', en: 'Snackbar',
    ai: 'Snackbar with undo',
    desc: '화면 아래 잠깐 뜨는 알림에 ‘실행 취소’ 같은 버튼이 붙은 것',
    aka: ['스낵 바', '실행 취소 알림', 'Undo 바'],
    find: '아래에 뜨는 알림 실행 취소 버튼 되돌리기 삭제했어요 취소',
    more: 'toast처럼 화면 아래에 잠깐 떠요. 다른 점은 오른쪽에 ‘실행 취소’ 같은 버튼이 하나 있다는 거예요. Material Design에서 쓰는 이름이에요.',
    ask: '메일을 삭제하면 화면 아래에 snackbar를 4초 동안 보여 줘. 문구는 ‘메일을 삭제했어요’, 버튼은 ‘실행 취소’야. 버튼을 누르면 메일을 복구해 줘.',
    rel: ['toast', 'swipe-action', 'banner'],
    parts: [
      ['.sb', 'Snackbar', '스낵바', 0, 0],
      ['.sb span', 'Message', '안내 문구', .5, 0],
      ['.ud', 'Action button', '실행 취소 버튼', 1, 0],
    ],
    demo: {
      html: '<div class="phone"><div class="pg"><div class="t3" style="margin-bottom:6px">받은 메일</div><div class="ls">' + H.rows([['배송 시작 안내', '', 'c3'], ['12월 뉴스레터', '', 'c1'], ['결제 영수증', '', 'c2']]) + '</div></div><div class="sb"><span>메일을 삭제했어요</span><b class="ud">실행 취소</b></div></div>',
      css: '$ .pg{padding:16px 8px}$ .row{padding:5px 6px;transition:all .3s;max-height:40px;overflow:hidden}$ .th{width:22px;height:22px}$ .row.gone{max-height:0;padding:0 6px;margin:0;opacity:0}' +
        '$ .sb{position:absolute;left:8px;right:8px;bottom:10px;background:#2b3038;color:#fff;border-radius:9px;padding:9px 10px;font-size:9.5px;display:flex;justify-content:space-between;align-items:center;transform:translateY(60px);transition:transform .3s cubic-bezier(.3,.8,.3,1)}' +
        '$ .sb.on{transform:none}$ .ud{color:#6aa8ff;font-size:9.5px;border-radius:5px;padding:2px 4px;transition:background .15s}$ .ud.pressed{background:rgba(255,255,255,.15)}',
      play: async S => {
        const r = S.qa('.row')[1];
        await S.to(r);
        await S.drag(-40, 0, 400, t => r.style.transform = 'translateX(' + (-120 * t) + 'px)');
        r.classList.add('gone');
        S.on('.sb');
        await S.w(900);
        await S.tap('.ud');
        r.classList.remove('gone'); r.style.transform = '';
        S.off('.sb');
        await S.w(600); S.hide();
      },
      live: S => {
        let gone = null, t;
        S.onTap('.row', r => {
          if (gone) { gone.remove(); }
          r.style.transition = 'transform .25s'; r.style.transform = 'translateX(-120px)'; r.classList.add('gone'); gone = r;
          S.on('.sb'); clearTimeout(t); t = setTimeout(() => { S.off('.sb'); }, 4000);
        });
        S.onTap('.ud', () => { if (gone) { gone.classList.remove('gone'); gone.style.transform = ''; gone = null; } S.off('.sb'); });
      },
    },
  });

  T(N, {
    id: 'banner', ko: '배너 알림', en: 'Banner / Alert Banner',
    ai: 'Alert banner',
    desc: '화면 위쪽이나 콘텐츠 사이에 띠처럼 고정되는 안내 문구',
    aka: ['공지 배너', '알림 바', '띠 배너', '상단 배너'],
    find: '위쪽 띠 공지 노란 안내 박스 점검 안내 닫기 버튼 있는 안내',
    more: '화면 위쪽이나 내용 사이에 띠처럼 고정되는 안내예요. 사용자가 닫을 때까지 남아요. 색으로 종류를 나눠요: 정보는 파랑, 경고는 노랑, 오류는 빨강, 성공은 초록이에요.',
    ask: '대시보드 맨 위에 노란 경고 alert banner를 넣어 줘. 문구는 ‘12월 10일 새벽 2시~4시 점검 예정’이야. 오른쪽 X를 누르면 닫히게 해 줘.',
    rel: ['toast', 'snackbar', 'empty-state'],
    parts: [
      ['.bn', 'Alert banner', '배너', 1, 0],
      ['.bn > .ic', 'Status icon', '상태 아이콘', 0, 0],
      ['.bn .xx', 'Dismiss button', '닫기 버튼', 1, 1],
    ],
    demo: {
      html: '<div class="scr"><div class="bn">' + I.alert + '<span class="grow">12월 10일 새벽 2~4시 서버 점검이 있어요</span><span class="xx">' + I.x + '</span></div><div class="bd"><div class="t1">대시보드</div>' + H.lines([90, 70, 80]) + '</div></div>',
      css: '$ .bn{display:flex;gap:7px;align-items:center;padding:9px 10px;border-radius:10px;background:#fff6dc;color:#8a5a00;font-size:10.5px;font-weight:600;transition:all .35s;max-height:60px;overflow:hidden}' +
        '$ .bn .ic{width:14px;height:14px;flex:none}$ .xx{width:20px;height:20px;display:grid;place-items:center;border-radius:5px}$ .xx .ic{width:12px;height:12px}' +
        '$ .bn.off{max-height:0;padding:0 10px;opacity:0}$ .bd{margin-top:10px;transition:margin .35s}$ .bn.off+.bd{margin-top:0}' +
        '$ .bn.in{animation:bnIn .35s}@keyframes bnIn{from{opacity:0;transform:translateY(-8px)}}',
      play: async S => {
        await S.w(1200);
        await S.tap('.xx');
        S.on('.bn', 'off');
        await S.w(1000);
        S.off('.bn', 'off'); S.on('.bn', 'in');
        S.hide();
      },
      live: S => {
        S.onTap('.xx', () => { S.on('.bn', 'off'); setTimeout(() => { S.off('.bn', 'off'); S.on('.bn', 'in'); }, 1500); });
      },
    },
  });

  T(N, {
    id: 'progress-bar', ko: '프로그레스 바', en: 'Progress Bar',
    ai: 'Progress bar',
    desc: '작업이 얼마나 진행됐는지 채워지는 막대',
    aka: ['진행 바', '진행률 표시줄', '로딩 바', '게이지 바'],
    find: '채워지는 막대 진행률 퍼센트 다운로드 진행 업로드 몇 퍼센트',
    more: '작업이 얼마나 진행됐는지 막대가 채워지며 보여 줘요. 업로드와 설치처럼 끝이 정해진 작업에 써요. 걸리는 시간을 모르면 막대가 계속 움직이는 indeterminate 형태를 써요.',
    ask: '사진 업로드 중에 파일마다 progress bar와 퍼센트를 보여 줘. 업로드가 끝나면 초록 체크로 바꿔 줘.',
    rel: ['progress-ring', 'spinner', 'step-indicator', 'scroll-progress'],
    demo: {
      html: '<div class="scr"><div class="between"><span class="t3">사진 업로드 중</span><b class="pc">0%</b></div><div class="pb"><i></i></div><div class="t2 mt4 rm">24장 중 0장</div><div class="t3 mt12">불확정 진행 바</div><div class="pb ind"><i></i></div></div>',
      css: '$ .pb{height:8px;border-radius:4px;background:var(--ln);margin-top:8px;overflow:hidden;position:relative}$ .pb i{position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:var(--b);width:0}' +
        '$ .pb.ok i{background:var(--grn)}$ .ind i{width:35%;animation:pbInd 1.3s ease-in-out infinite}@keyframes pbInd{from{left:-35%}to{left:100%}}$ .pc{font-variant-numeric:tabular-nums}',
      play: async S => {
        await S.anim(2600, t => { const p = Math.round(t * 100); S.css('.pb:not(.ind) i', { width: p + '%' }); S.txt('.pc', p + '%'); S.txt('.rm', '24장 중 ' + Math.round(t * 24) + '장'); }, 'lin');
        S.on('.pb:not(.ind)', 'ok'); S.txt('.rm', '업로드 완료');
        await S.w(800);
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
    rel: ['skeleton', 'progress-bar', 'loading-button'],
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
    id: 'progress-ring', ko: '원형 프로그레스', en: 'Circular Progress / Progress Ring',
    ai: 'Circular progress indicator',
    desc: '동그란 테두리가 채워지며 진행률을 보여 줌',
    aka: ['프로그레스 링', '도넛 차트', '원형 게이지', '진행 링'],
    find: '동그라미 채워짐 원형 진행 퍼센트 원 목표 달성률 링',
    more: '원의 테두리가 채워지며 진행률을 보여 줘요. 가운데에 숫자를 넣기 좋아요. 목표 달성률과 저장 공간 사용량에 써요.',
    ask: '오늘 걸음 수 목표 달성률을 circular progress indicator로 보여 줘. 가운데에 퍼센트를 크게 표시해 줘.',
    rel: ['progress-bar', 'count-up', 'spinner'],
    demo: {
      html: '<div class="scr" style="display:flex;align-items:center;gap:16px"><svg class="rg" viewBox="0 0 80 80"><circle cx="40" cy="40" r="32" class="bg"/><circle cx="40" cy="40" r="32" class="fg"/></svg><div><div class="t2">오늘 걸음</div><div class="big n">0%</div><div class="t2 st">0 / 8,000보</div></div></div>',
      css: '$ .rg{width:84px;height:84px;transform:rotate(-90deg)}$ .rg circle{fill:none;stroke-width:9}$ .bg{stroke:var(--ln)}$ .fg{stroke:var(--b);stroke-linecap:round;stroke-dasharray:201;stroke-dashoffset:201}$ .n{font-variant-numeric:tabular-nums}',
      play: async S => {
        await S.anim(1800, t => { const p = t * .78; S.css('.fg', { strokeDashoffset: 201 * (1 - p) }); S.txt('.n', Math.round(p * 100) + '%'); S.txt('.st', Math.round(p * 8000).toLocaleString() + ' / 8,000보'); }, 'out');
        await S.w(1200);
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
    id: 'badge', ko: '뱃지', en: 'Badge (Count)',
    ai: 'Notification badge',
    desc: '아이콘 모서리에 붙어 새 소식 개수를 알려 주는 작은 숫자',
    aka: ['배지', '카운트 뱃지', '알림 숫자', 'Notification Badge'],
    find: '숫자 빨간 동그라미 알림 개수 아이콘 위 숫자 안 읽은 개수',
    more: '아이콘 오른쪽 위에 붙는 빨간 숫자예요. 새 소식 개수를 알려 줘요. 숫자가 크면 ‘99+’로 줄여요. 숫자 없이 점만 있으면 notification dot이라고 해요.',
    ask: '하단 탭의 알림 아이콘에 notification badge를 달아 줘. 안 읽은 알림 개수를 보여 줘. 99개가 넘으면 ‘99+’로 보여 줘.',
    rel: ['dot-badge', 'tag', 'tab-bar'],
    demo: {
      html: '<div class="scr"><div class="ics"><span class="b1">' + I.bell + '<i class="bdg n">2</i></span><span>' + I.msg + '<i class="bdg">99+</i></span><span>' + I.cart + '<i class="bdg n2" style="background:var(--b)">1</i></span></div><div class="row mt12"><div class="grow"><div class="t3">새로운 소식</div><div class="sm mut">업데이트를 확인해 보세요</div></div><span class="nw">NEW</span></div></div>',
      css: '$ .ics{display:flex;justify-content:space-around}$ .ics span{position:relative;width:34px;height:34px;display:grid;place-items:center;color:#333}$ .ics .ic{width:22px;height:22px}' +
        '$ .ics .bdg{position:absolute;top:0;left:20px;box-shadow:0 0 0 2px #fff}$ .bdg.bump{animation:bp .35s}@keyframes bp{40%{transform:scale(1.4)}}' +
        '$ .nw{font-size:9px;font-weight:800;color:var(--b);background:var(--b2);border-radius:5px;padding:2px 6px}',
      play: async S => {
        for (const v of ['3', '4', '5']) {
          await S.w(700);
          S.txt('.n', v); S.off('.n', 'bump'); void S.q('.n').offsetWidth; S.on('.n', 'bump');
        }
        await S.w(500);
        await S.tap('.b1');
        S.css('.n', { transform: 'scale(0)', transition: 'transform .2s' });
        await S.w(600); S.hide();
      },
    },
  });

  T(N, {
    id: 'dot-badge', ko: '레드닷', en: 'Dot Badge',
    ai: 'Notification dot',
    desc: '숫자 없이 작은 빨간 점으로 새 소식만 알리는 표시',
    aka: ['닷 뱃지', 'N 표시', '새 소식 점', '빨간 점', '도트 인디케이터'],
    find: '빨간 점 작은 점 새로운 것 있음 표시 N 표시 확인 안 한 것',
    more: '숫자 없이 작은 빨간 점으로 새 소식만 알려요. 개수가 중요하지 않을 때 써요. 확인하면 사라져요. 한국 업계에서는 레드닷이라고 불러요.',
    ask: '설정 메뉴에서 새 기능이 있는 항목 옆에 notification dot을 붙여 줘. 그 항목에 한 번 들어가면 점을 없애 줘.',
    rel: ['badge', 'tag'],
    demo: {
      html: '<div class="scr" style="padding:6px"><div class="it">' + I.bell + '<span class="grow">공지사항</span><i class="dot"></i></div><div class="it">' + I.box + '<span class="grow">이벤트</span><i class="nn">N</i></div><div class="it">' + I.sliders + '<span class="grow">설정</span></div></div>',
      css: '$ .it{display:flex;gap:10px;align-items:center;padding:11px 10px;border-radius:10px;font-weight:600;transition:background .15s}$ .it .ic{color:var(--mut)}$ .it.pressed{background:var(--bg2)}' +
        '$ .dot{width:7px;height:7px;border-radius:50%;background:var(--red);transition:transform .2s}$ .nn{width:15px;height:15px;border-radius:50%;background:var(--red);color:#fff;font-style:normal;font-size:8px;font-weight:800;display:grid;place-items:center;transition:transform .2s}' +
        '$ .gone{transform:scale(0)}',
      play: async S => {
        await S.w(800);
        await S.tap('.it:nth-child(1)'); S.on('.dot', 'gone'); await S.w(700);
        await S.tap('.it:nth-child(2)'); S.on('.nn', 'gone'); await S.w(800);
        S.hide();
      },
    },
  });

  T(N, {
    id: 'pull-to-refresh', ko: '당겨서 새로고침', en: 'Pull to Refresh',
    ai: 'Pull to refresh',
    desc: '목록 맨 위에서 아래로 당겼다 놓으면 새로 불러옴',
    aka: ['풀 투 리프레시', '아래로 당겨 새로고침', 'PTR'],
    find: '아래로 당기면 새로고침 위에서 끌어내리기 빙글 돌고 새 글',
    more: '목록 맨 위에서 아래로 끌면 spinner가 나타나요. 손을 놓으면 최신 내용으로 바뀌어요. 모바일 피드와 메일함의 표준 동작이에요.',
    ask: '알림 목록에 pull to refresh를 넣어 줘. 끌어내리면 위에 spinner를 보여 줘. 손을 놓으면 새 알림을 맨 위에 추가해 줘.',
    rel: ['infinite-scroll', 'spinner', 'overscroll'],
    parts: [
      ['.sp2', 'Refresh indicator', '새로고침 표시', 1, 0, S => { S.css('.sp2', { opacity: 1 }); S.css('.ct', { transform: 'translateY(44px)' }); }],
      ['.ct', 'List', '목록', 1, 0],
    ],
    demo: {
      html: '<div class="phone"><div class="sp2"><div class="spin"></div></div><div class="ct"><div class="t3" style="padding:0 4px 6px">알림</div><div class="ls">' + H.rows([['주문이 접수됐어요', '1시간 전', 'c3'], ['쿠폰이 도착했어요', '어제', 'c4'], ['리뷰를 남겨 주세요', '2일 전', 'c1']]) + '</div></div></div>',
      css: '$ .sp2{position:absolute;top:16px;left:0;right:0;display:grid;place-items:center;opacity:0}$ .sp2 .spin{animation:none}$ .sp2.go .spin{animation:spin .8s linear infinite}' +
        '$ .ct{padding:14px 8px;background:#fff;position:relative}$ .row{padding:5px 6px}$ .th{width:22px;height:22px}$ .row.nw{animation:pIn .4s}@keyframes pIn{from{opacity:0;transform:translateY(-8px)}}',
      play: async S => {
        const ct = S.q('.ct'), sp = S.q('.sp2'), si = sp.querySelector('.spin');
        await S.to('.phone', { y: .3 });
        await S.drag(0, 50, 800, t => { ct.style.transform = 'translateY(' + 44 * t + 'px)'; sp.style.opacity = t; si.style.transform = 'rotate(' + 300 * t + 'deg)'; }, 'out');
        S.hide();
        sp.classList.add('go');
        await S.w(1000);
        const tmp = document.createElement('div'); tmp.innerHTML = H.rows([['새 댓글이 달렸어요', '방금', 'c2']]);
        const r = tmp.firstChild; r.classList.add('nw');
        S.q('.ls').insertBefore(r, S.q('.ls').firstChild);
        await S.anim(350, t => { ct.style.transform = 'translateY(' + 44 * (1 - t) + 'px)'; sp.style.opacity = 1 - t; });
        await S.w(900);
      },
      live: S => {
        const ct = S.q('.ct'), sp = S.q('.sp2'), si = sp.querySelector('.spin'), ph = S.q('.phone');
        let y0 = 0, busy = false;
        ph.style.touchAction = 'none'; ph.style.cursor = 'grab';
        const NEW = [['새 댓글이 달렸어요', '방금', 'c2'], ['친구가 사진을 올렸어요', '방금', 'c5'], ['배송이 완료됐어요', '방금', 'c3']];
        let k = 0;
        S.grab(ph, (x, y, phs) => {
          if (busy) return;
          if (phs === 'down') { y0 = y; ct.style.transition = sp.style.transition = 'none'; return; }
          const d = Math.max(0, Math.min(60, (y - y0) * .6));
          ct.style.transform = 'translateY(' + d + 'px)'; sp.style.opacity = d / 44; si.style.transform = 'rotate(' + d * 7 + 'deg)';
          if (phs === 'up') {
            ct.style.transition = 'transform .3s'; sp.style.transition = 'opacity .3s';
            if (d >= 40) {
              busy = true; sp.classList.add('go'); ct.style.transform = 'translateY(44px)';
              setTimeout(() => {
                const tmp = document.createElement('div'); tmp.innerHTML = H.rows([NEW[k++ % 3]]);
                const r = tmp.firstChild; r.classList.add('nw'); S.q('.ls').insertBefore(r, S.q('.ls').firstChild);
                sp.classList.remove('go'); ct.style.transform = ''; sp.style.opacity = 0; busy = false;
              }, 900);
            } else { ct.style.transform = ''; sp.style.opacity = 0; }
          }
        });
      },
    },
  });

  T(N, {
    id: 'push-notification', ko: '푸시 알림', en: 'Push Notification / Heads-up',
    ai: 'Push notification',
    desc: '앱을 안 보고 있어도 화면 위에서 내려오는 알림',
    aka: ['헤드업 알림', '알림 배너(OS)', '노티', '노티피케이션', '인앱 알림'],
    find: '위에서 내려오는 알림 휴대폰 알림 카톡 오듯 상단 알림 배너',
    more: '서버가 보내는 알림이에요. 앱을 보고 있지 않아도 휴대폰 화면 위에서 내려와요. 앱 안에서 비슷하게 띄우는 알림은 in-app notification이라고 해요.',
    ask: '배송이 시작되면 ‘상품이 출발했어요’ push notification을 보내 줘. 알림을 누르면 배송 조회 화면을 열어 줘.',
    rel: ['toast', 'banner', 'badge'],
    demo: {
      html: '<div class="phone"><div class="stat" style="color:#fff;position:relative;z-index:1"><span>9:41</span><span>●●●</span></div><div class="ls2"><div class="tm">9:41</div><div class="dt">12월 4일 목요일</div></div><div class="pn"><div class="ap">' + I.truck + '</div><div class="grow"><div class="between"><b>배송 알림</b><span class="mut">지금</span></div><div>상품이 출발했어요! 내일 도착 예정</div></div></div></div>',
      css: '$ .phone{background:linear-gradient(160deg,#5b6cc9,#a46fb8)}$ .ls2{color:#fff;text-align:center;margin-top:20px}$ .tm{font-size:34px;font-weight:300;letter-spacing:-.02em}$ .dt{font-size:9px;opacity:.85}' +
        '$ .pn{position:absolute;left:6px;right:6px;top:8px;background:rgba(255,255,255,.92);backdrop-filter:blur(10px);border-radius:12px;padding:7px;display:flex;gap:6px;font-size:8.5px;transform:translateY(-120%);transition:transform .45s cubic-bezier(.3,.9,.3,1.1);box-shadow:0 6px 18px rgba(0,0,0,.2);z-index:3}' +
        '$ .pn.on{transform:none}$ .pn b{font-size:9px}$ .ap{width:22px;height:22px;border-radius:6px;background:var(--b);color:#fff;display:grid;place-items:center;flex:none}$ .ap .ic{width:13px;height:13px}',
      play: async S => {
        await S.w(500);
        S.on('.pn');
        await S.w(2000);
        S.off('.pn');
        await S.w(500);
      },
    },
  });

  T(N, {
    id: 'page-indicator', ko: '페이지 인디케이터', en: 'Page Indicator / Dots',
    ai: 'Page indicator dots',
    desc: '여러 장 중 지금 몇 번째인지 보여 주는 점들',
    aka: ['인디케이터', '도트 인디케이터', '페이지 컨트롤', '페이지 점', '캐러셀 점'],
    find: '점 여러개 슬라이드 위치 동그라미 점 넘기기 몇번째 배너 점',
    more: '옆으로 넘기는 화면에서 지금 몇 번째인지 점으로 보여 줘요. 현재 점을 길쭉한 알약 모양으로 늘리는 형태도 많아요. ‘1/5’처럼 숫자로 보여 주기도 해요.',
    ask: '추천 배너 carousel 아래에 page indicator dots를 넣어 줘. 현재 페이지의 점은 길쭉한 알약 모양으로 해 줘.',
    rel: ['carousel', 'onboarding', 'step-indicator'],
    parts: [
      ['.dts', 'Page indicator', '쪽 표시 점', 1, .5],
      ['.dts i.on', 'Current dot', '지금 쪽', .5, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="t1">추천 콘텐츠</div><div class="t2">당신을 위한 새로운 발견</div><div class="vw"><div class="tr"><div class="pg c3"><b>이달의 추천</b></div><div class="pg c1"><b>겨울 소품</b></div><div class="pg c2"><b>새로 나온 책</b></div><div class="pg c5"><b>주말 클래스</b></div></div></div><div class="dts"><i class="on"></i><i></i><i></i><i></i></div><div class="cnt">1/4</div></div>',
      css: '$ .vw{overflow:hidden;border-radius:12px;margin-top:8px;position:relative}$ .tr{display:flex;transition:transform .45s cubic-bezier(.3,.8,.3,1)}$ .pg{flex:none;width:100%;height:76px;padding:10px;display:flex;align-items:flex-end;color:#1d2129}' +
        '$ .dts{display:flex;justify-content:center;gap:5px;margin-top:8px}$ .dts i{width:6px;height:6px;border-radius:3px;background:#d1d6db;transition:all .3s}$ .dts i.on{width:16px;background:var(--ink)}' +
        '$ .cnt{position:absolute;right:22px;top:66px;background:rgba(0,0,0,.45);color:#fff;font-size:9px;font-weight:700;border-radius:9px;padding:2px 7px}',
      play: async S => {
        for (const i of [1, 2, 3, 0]) {
          await S.w(1000);
          S.css('.tr', { transform: 'translateX(' + (-100 * i) + '%)' });
          S.qa('.dts i').forEach((d, k) => d.classList.toggle('on', k === i));
          S.txt('.cnt', (i + 1) + '/4');
        }
        await S.w(400);
      },
      rest: 0,
      live: S => {
        let i = 0;
        const go = n => { i = (n + 4) % 4; S.css('.tr', { transform: 'translateX(' + (-100 * i) + '%)' }); S.qa('.dts i').forEach((d, k) => d.classList.toggle('on', k === i)); S.txt('.cnt', (i + 1) + '/4'); };
        S.onTap('.dts i', (d, k) => go(k));
        const vw = S.q('.vw'); vw.style.touchAction = 'pan-y'; vw.style.cursor = 'grab';
        let x0 = 0;
        S.grab(vw, (x, y, ph) => { if (ph === 'down') x0 = x; if (ph === 'up' && Math.abs(x - x0) > 30) go(i + (x < x0 ? 1 : -1)); });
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
    id: 'scroll-progress', ko: '스크롤 진행 표시', en: 'Scroll Progress Bar / Reading Progress',
    ai: 'Reading progress bar',
    desc: '글을 얼마나 읽었는지 화면 맨 위 얇은 막대로 보여 줌',
    aka: ['읽기 진행률', '리딩 프로그레스', '스크롤 인디케이터'],
    find: '맨 위 얇은 줄 읽은 만큼 차는 막대 스크롤 위치 표시 블로그 진행률',
    more: '긴 글을 내릴수록 화면 맨 위의 얇은 막대가 채워져요. 남은 분량을 알 수 있어요.',
    ask: '블로그 글 화면 맨 위에 3px 두께의 reading progress bar를 붙여 줘. 읽은 만큼 파란색으로 채워 줘.',
    rel: ['progress-bar', 'scrollspy', 'sticky-header'],
    parts: [
      ['.pb', 'Progress track', '진행 막대 자리', .9, 1],
      ['.pb i', 'Progress fill', '읽은 만큼 채워진 부분', 1, 1, S => S.css('.pb i', { width: '40%' })],
    ],
    demo: {
      html: '<div class="phone"><div class="pb"><i></i></div><div class="ct"><div class="t3">겨울 여행지 5곳</div><div class="sm mut">5분 읽기</div><div class="th c3" style="width:100%;height:50px;margin-top:6px"></div>' + H.lines([95, 85, 90, 70, 92, 80, 88, 60, 90, 85, 75, 90, 66]) + '</div></div>',
      css: '$ .pb{position:absolute;top:0;left:0;right:0;height:3px;background:var(--ln);z-index:2}$ .pb i{display:block;height:100%;width:0;background:var(--b)}$ .ct{padding:12px 10px}',
      play: async S => {
        const ct = S.q('.ct');
        await S.to('.phone', { y: .6 });
        for (const [a, b] of [[0, .45], [.45, 1]]) {
          await S.drag(0, -40, 1000, t => { const p = a + (b - a) * t; ct.style.transform = 'translateY(' + (-150 * p) + 'px)'; S.css('.pb i', { width: p * 100 + '%' }); }, 'out');
          await S.w(500);
          if (a === 0) await S.to('.phone', { y: .6, d: 300 });
        }
        S.hide();
      },
      live: S => {
        let p = 0;
        S.scrollable('.phone', dy => { p = Math.max(0, Math.min(1, p + dy / 300)); S.q('.ct').style.transform = 'translateY(' + (-150 * p) + 'px)'; S.css('.pb i', { width: p * 100 + '%' }); });
      },
    },
  });

  T(N, {
    id: 'inline-alert', ko: '인라인 알림 박스', en: 'Inline Alert / Callout',
    ai: 'Inline alert (callout)',
    desc: '내용 사이에 아이콘과 색 배경으로 놓이는 안내 상자',
    aka: ['콜아웃', '안내 박스', '알림 상자', 'Callout', 'Admonition', 'Notice Box'],
    find: '내용 중간에 색깔 박스 안내 느낌표 아이콘 주의 팁 노란 박스 파란 박스',
    more: '본문이나 폼 사이에 놓이는 안내 상자예요. 왼쪽 아이콘과 배경색으로 종류를 나눠요: 정보, 성공, 경고, 오류. 화면 맨 위에 띠처럼 붙는 alert banner와 달리 관련 내용 바로 옆에 있어요. 문서에서는 callout이라고 많이 불러요.',
    ask: '결제 수단 입력 위에 노란 inline alert를 넣어 줘. 왼쪽에 경고 아이콘, 문구는 ‘등록된 카드가 3일 뒤 만료돼요’야. 오른쪽에 ‘카드 변경’ text link를 넣어 줘.',
    rel: ['banner', 'validation', 'helper-text', 'toast'],
    parts: [
      ['.ia.wn', 'Container', '상자', 1, 0],
      ['.ia.wn .ic', 'Status icon', '종류 아이콘', 0, 0],
      ['.ia.wn .msg', 'Message', '안내 문구', .5, 0],
      ['.ia.wn a', 'Action link', '행동 링크', 1, 1],
    ],
    demo: {
      html: '<div class="scr"><div class="t1">결제 수단</div><div class="ia wn mt8">' + I.alert + '<span class="msg">등록된 카드가 3일 뒤 만료돼요.</span><a>카드 변경</a></div>' +
        '<div class="ia inf mt8">' + I.info + '<span class="msg">해외 결제는 수수료가 붙어요.</span></div><div class="row mt8"><div class="th c6"></div><div class="grow"><div class="t3">신한카드 ····1234</div><div class="sm mut">12/26 만료</div></div></div></div>',
      css: '$ .ia{display:flex;align-items:flex-start;gap:7px;padding:9px 10px;border-radius:9px;font-size:10.5px;line-height:1.45;transition:transform .2s,box-shadow .3s}$ .ia .ic{width:14px;height:14px;margin-top:1px}$ .msg{flex:1}' +
        '$ .wn{background:#fff8e6;color:#6b4d00}$ .wn .ic{color:#e8a200}$ .wn a{font-weight:700;color:#6b4d00;text-decoration:underline;white-space:nowrap}$ .inf{background:#eef4ff;color:#1d3f7a}$ .inf .ic{color:var(--b)}$ .ia.on{box-shadow:0 0 0 2px #f5c443}',
      play: async S => {
        await S.w(500); S.on('.ia.wn'); await S.w(700); S.off('.ia.wn');
        await S.tap('.ia.wn a'); S.txt('.row .sm', '변경 화면으로 이동…');
        await S.w(1000); S.txt('.row .sm', '12/26 만료'); S.hide();
      },
    },
  });
})();
