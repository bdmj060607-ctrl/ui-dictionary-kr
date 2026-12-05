/* 알림 */
(function () {
  const N = 'notice';

  T(N, {
    id: 'toast', ko: '토스트', en: 'Toast',
    ai: 'Toast notification',
    desc: '잠깐 떴다가 저절로 사라지는 짧은 알림',
    aka: ['토스트 메시지', '토스트 팝업', '알림 메시지'],
    find: '잠깐 떴다 사라지는 알림 저절로 사라지는 메시지 화면 아래 검은 말풍선 저장되었습니다',
    more: '잠깐 나타났다가 저절로 사라지는 알림이에요. ‘저장했어요’처럼 결과만 알려 줘요. 버튼이 없어요. 오른쪽에 ‘실행 취소’ 같은 버튼이 하나 붙으면 snackbar라고 해요. snackbar는 Material Design에서 쓰는 이름이에요.',
    ask: '저장 버튼을 누르면 화면 아래에 ‘저장했어요’ toast notification을 2초 동안 보여 줘. 그다음 서서히 사라지게 해 줘.',
    rel: ['banner', 'push-notification', 'swipe-action'],
    parts: [
      ['.ts', 'Toast', '토스트', 1, .5],
      ['.ts .ic', 'Status icon', '상태 아이콘', 0, .5],
      ['.sb', 'Snackbar', '스낵바', 0, .5],
      ['.ud', 'Action button', '실행 취소 버튼', 1, .5],
    ],
    anat: {
      html: '<div class="sp"><div class="ts">' + I.check + '모두 읽음으로 표시했어요</div></div><div class="sp"><div class="sb"><span>삭제했어요</span><b class="ud">실행 취소</b></div></div>',
      css: '$ .ts,$ .sb{display:flex;align-items:center;gap:8px;height:40px;padding:0 14px;border-radius:10px;background:#1d2129;color:#fff;font-size:12.5px}$ .ts .ic{width:16px;height:16px;color:#4ad395}' +
        '$ .sb{width:230px;justify-content:space-between}$ .ud{color:#8cb8ff}',
    },
    merged: [
      { id: 'snackbar', ko: '스낵바', part: 'Snackbar', en: 'Snackbar with undo',
        aka: ['스낵 바', '실행 취소 알림', 'Undo 바'],
        find: '아래에 뜨는 알림 실행 취소 버튼 되돌리기 삭제했어요 취소' },
    ],
    demo: {
      html: '<div class="phone"><div class="pg"><div class="between" style="margin-bottom:6px"><span class="t3">받은 메일</span><span class="ra">모두 읽음</span></div><div class="ls">' + H.rows([['배송 시작 안내', '', 'c3'], ['12월 뉴스레터', '', 'c1'], ['결제 영수증', '', 'c2']]) + '</div></div>' +
        '<div class="ts">' + I.check + '모두 읽음으로 표시했어요</div><div class="sb"><span>삭제했어요</span><b class="ud">실행 취소</b></div></div>',
      css: '$ .pg{padding:16px 8px}$ .row{padding:5px 6px;transition:all .3s;max-height:40px;overflow:hidden}$ .th{width:22px;height:22px}$ .row.gone{max-height:0;padding:0 6px;margin:0;opacity:0}' +
        '$ .ra{color:var(--b);font-size:10px;font-weight:700;padding:2px 4px;border-radius:5px;transition:background .15s}$ .ra.pressed{background:var(--b2)}' +
        '$ .ts{position:absolute;left:50%;bottom:14px;transform:translate(-50%,16px);opacity:0;background:rgba(25,31,40,.92);color:#fff;padding:7px 12px;border-radius:18px;font-size:10px;font-weight:700;display:flex;gap:4px;align-items:center;white-space:nowrap;transition:all .3s cubic-bezier(.3,.8,.3,1.2)}' +
        '$ .ts .ic{width:12px;height:12px;color:#5ee0a8;stroke-width:3}$ .ts.on{transform:translate(-50%,0);opacity:1}' +
        '$ .sb{position:absolute;left:8px;right:8px;bottom:10px;white-space:nowrap;background:#2b3038;color:#fff;border-radius:9px;padding:9px 10px;font-size:9.5px;display:flex;justify-content:space-between;align-items:center;transform:translateY(60px);transition:transform .3s cubic-bezier(.3,.8,.3,1)}' +
        '$ .sb.on{transform:none}$ .ud{color:#6aa8ff;font-size:9.5px;border-radius:5px;padding:2px 4px;transition:background .15s}$ .ud.pressed{background:rgba(255,255,255,.15)}',
      play: async S => {
        await S.tap('.ra');
        S.on('.ts');
        await S.w(1800);
        S.off('.ts');
        await S.w(500);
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
        let gone = null, t, t2;
        S.onTap('.ra', () => { S.off('.sb'); S.off('.ts'); void S.q('.ts').offsetWidth; S.on('.ts'); clearTimeout(t2); t2 = setTimeout(() => S.off('.ts'), 1800); });
        S.onTap('.row', r => {
          if (gone) { gone.remove(); }
          S.off('.ts');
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
    rel: ['toast', 'empty-state'],
    parts: [
      ['.bn', 'Alert banner', '배너', .5, 1],
      ['.bn > .ic', 'Status icon', '상태 아이콘', 0, .5],
      ['.bn .xx', 'Dismiss button', '닫기 버튼', 1, .5],
    ],
    anat: {
      html: '<div class="sp"><div class="bn">' + I.alert + '<span class="grow">12월 10일 새벽 2~4시에 서버 점검이 있어요</span><span class="xx">' + I.x + '</span></div></div>',
      css: '$ .bn{display:flex;align-items:center;gap:8px;width:270px;padding:10px 12px;background:#fff5d6;border:1px solid #f2d27a;border-radius:8px;font-size:12px}$ .bn > .ic{width:16px;height:16px;color:#c98a00}$ .xx .ic{width:14px;height:14px}',
    },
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
    id: 'inline-alert', ko: '인라인 알림 박스', en: 'Inline Alert / Callout',
    ai: 'Inline alert (callout)',
    desc: '내용 사이에 아이콘과 색 배경으로 놓이는 안내 상자',
    aka: ['콜아웃', '안내 박스', '알림 상자', 'Callout', 'Admonition', 'Notice Box'],
    find: '내용 중간에 색깔 박스 안내 느낌표 아이콘 주의 팁 노란 박스 파란 박스',
    more: '본문이나 폼 사이에 놓이는 안내 상자예요. 왼쪽 아이콘과 배경색으로 종류를 나눠요: 정보, 성공, 경고, 오류. 화면 맨 위에 띠처럼 붙는 alert banner와 달리 관련 내용 바로 옆에 있어요. 문서에서는 callout이라고 많이 불러요.',
    ask: '결제 수단 입력 위에 노란 inline alert를 넣어 줘. 왼쪽에 경고 아이콘, 문구는 ‘등록된 카드가 3일 뒤 만료돼요’야. 오른쪽에 ‘카드 변경’ text link를 넣어 줘.',
    rel: ['banner', 'validation', 'text-field', 'toast'],
    parts: [
      ['.ia.wn', 'Container', '상자', 1, .5],
      ['.ia.wn > .ic', 'Status icon', '종류 아이콘', 0, .5],
      ['.ia.wn .msg', 'Message', '안내 문구', .3, 0],
      ['.ia.wn a', 'Action link', '행동 링크', .5, 1],
    ],
    anat: {
      side: { 2: 't' },
      html: '<div class="sp"><div class="ia wn">' + I.alert + '<span class="msg">등록된 카드가 3일 뒤 만료돼요.</span><a>카드 변경</a></div></div><div class="sp"><div class="ia inf">' + I.info + '<span class="msg">해외 결제는 수수료가 붙어요.</span></div></div>',
      css: '$ .ia{display:flex;align-items:center;gap:8px;width:250px;padding:10px 12px;border-radius:8px;font-size:12px}$ .ia > .ic{width:16px;height:16px}$ .msg{flex:1}' +
        '$ .wn{background:#fff5d6;border:1px solid #f2d27a}$ .wn > .ic{color:#c98a00}$ .wn a{font-weight:700;text-decoration:underline;white-space:nowrap}$ .inf{background:#eef4ff;border:1px solid #c5d8fb}$ .inf > .ic{color:var(--b)}',
    },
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
    id: 'badge', ko: '뱃지', en: 'Badge',
    ai: 'Notification badge',
    desc: '아이콘이나 항목 옆에 붙어 새 소식을 알리는 작은 숫자나 점',
    aka: ['배지', '카운트 뱃지', '알림 숫자', 'Notification Badge', 'Count badge'],
    find: '숫자 빨간 동그라미 알림 개수 아이콘 위 숫자 안 읽은 개수',
    more: '아이콘 오른쪽 위에 붙는 빨간 숫자예요. 새 소식 개수를 알려 줘요. 숫자가 크면 ‘99+’로 줄여요. 개수가 중요하지 않으면 숫자 없이 작은 빨간 점만 붙여요. 이 점은 notification dot이라고 해요. 한국 업계에서는 레드닷이라고 불러요. 사용자가 확인하면 숫자와 점을 없애요.',
    ask: '하단 탭의 알림 아이콘에 notification badge를 달아 줘. 안 읽은 알림 개수를 보여 줘. 99개가 넘으면 ‘99+’로 보여 줘.',
    rel: ['tag', 'tab-bar', 'avatar'],
    parts: [
      ['.n', 'Notification badge', '숫자 뱃지', .5, 0],
      ['.dot', 'Notification dot', '점 뱃지', 1, .5],
      ['.nn', 'New badge (N)', 'N 표시', 1, .5],
    ],
    anat: {
      html: '<div class="sp"><span class="b1">' + I.bell + '<i class="bdg n">2</i></span></div>' +
        '<div class="sp ls sf"><div class="it">' + I.bell + '<span class="grow">공지사항</span><i class="dot"></i></div><div class="it">' + I.box + '<span class="grow">이벤트</span><i class="nn">N</i></div></div>',
      css: '$ .b1{position:relative;display:block}$ .b1 > .ic{width:28px;height:28px}$ .b1 .bdg{position:absolute;right:-6px;top:-4px}' +
        '$ .ls{width:170px;padding:4px 12px}$ .it{display:flex;align-items:center;gap:8px;height:36px}$ .it+.it{border-top:1px solid var(--ln)}$ .it .ic{width:16px;height:16px;color:var(--mut)}' +
        '$ .dot{width:7px;height:7px;border-radius:50%;background:var(--red)}$ .nn{font-style:normal;font-size:10px;font-weight:800;color:#fff;background:var(--red);width:16px;height:16px;border-radius:4px;display:grid;place-items:center}',
    },
    merged: [
      { id: 'dot-badge', ko: '레드닷', part: 'Notification dot', en: 'Dot badge',
        aka: ['닷 뱃지', 'N 표시', '새 소식 점', '빨간 점', '도트 인디케이터'],
        find: '빨간 점 작은 점 새로운 것 있음 표시 N 표시 확인 안 한 것' },
    ],
    demo: {
      html: '<div class="scr"><div class="ics"><span class="b1">' + I.bell + '<i class="bdg n">2</i></span><span>' + I.msg + '<i class="bdg">99+</i></span><span>' + I.cart + '<i class="bdg n2" style="background:var(--b)">1</i></span></div>' +
        '<div class="it mt8">' + I.bell + '<span class="grow">공지사항</span><i class="dot"></i></div><div class="it">' + I.box + '<span class="grow">이벤트</span><i class="nn">N</i></div></div>',
      css: '$ .ics{display:flex;justify-content:space-around}$ .ics span{position:relative;width:34px;height:34px;display:grid;place-items:center;color:#333}$ .ics .ic{width:22px;height:22px}' +
        '$ .ics .bdg{position:absolute;top:0;left:20px;box-shadow:0 0 0 2px #fff}$ .bdg.bump{animation:bp .35s}@keyframes bp{40%{transform:scale(1.4)}}' +
        '$ .it{display:flex;gap:10px;align-items:center;padding:8px 10px;border-radius:10px;font-weight:600;transition:background .15s}$ .it .ic{color:var(--mut);width:16px;height:16px}$ .it.pressed{background:var(--bg2)}' +
        '$ .dot{width:7px;height:7px;border-radius:50%;background:var(--red);transition:transform .2s}$ .nn{width:15px;height:15px;border-radius:50%;background:var(--red);color:#fff;font-style:normal;font-size:8px;font-weight:800;display:grid;place-items:center;transition:transform .2s}' +
        '$ .gone{transform:scale(0)}',
      play: async S => {
        for (const v of ['3', '4', '5']) {
          await S.w(700);
          S.txt('.n', v); S.off('.n', 'bump'); void S.q('.n').offsetWidth; S.on('.n', 'bump');
        }
        await S.w(500);
        await S.tap('.b1');
        S.css('.n', { transform: 'scale(0)', transition: 'transform .2s' });
        await S.w(600);
        await S.tap('.it:nth-child(2)'); S.on('.dot', 'gone'); await S.w(700);
        await S.tap('.it:nth-child(3)'); S.on('.nn', 'gone'); await S.w(800);
        S.hide();
      },
    },
  });
})();
