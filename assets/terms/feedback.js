/* 알림과 피드백 */
(function () {
  const N = 'feedback';
  const lab = t => '<div class="lb">' + t + '</div>';
  const BASE = '$ .lb{font-size:11px;font-weight:700;color:#4e5968;margin-bottom:5px}$ .msg{font-size:10px;margin-top:5px;min-height:13px;transition:color .2s}';

  T(N, {
    id: 'toast', ko: '토스트', en: 'Toast / Snackbar',
    ai: 'Toast notification',
    desc: '잠깐 떴다가 저절로 사라지는 짧은 알림. 버튼이 하나 붙으면 스낵바',
    aka: ['토스트 메시지', '토스트 팝업', '알림 메시지', '스낵바', 'Snackbar'],
    find: '잠깐 떴다 사라지는 알림 저절로 사라지는 메시지 화면 아래 검은 말풍선 저장되었습니다',
    more: '잠깐 나타났다가 저절로 사라지는, 결과를 알리는 작은 알림\n## 사용\n- toast: 결과만 알릴 때(예: ‘저장했어요’)\n- snackbar: 결과와 함께 되돌릴 기회를 줄 때(예: 삭제 뒤 ‘실행 취소’)\n## 효과\n- 흐름 유지: 확인 버튼을 누를 필요가 없어 하던 일을 계속함\n- 실수 복구: snackbar의 실행 취소로 확인 창 없이도 되돌림\n## 구현\n- 4~10초 뒤 저절로 사라짐\n- snackbar는 오른쪽에 버튼 하나. Material Design 이름\n- 중요한 오류는 사라지면 놓치므로 쓰지 않음\n## 대안\n- [[banner|배너]]: 사용자가 닫을 때까지 남아야 할 때\n- [[modal|모달]]: 꼭 확인을 받아야 할 때',
    ask: '저장 버튼을 누르면 화면 아래에 ‘저장했어요’ toast notification을 2초 동안 보여 줘. 메일을 지우면 ‘삭제했어요’ snackbar를 5초 동안 보여 주고, 오른쪽에 ‘실행 취소’ 버튼을 넣어 줘.',
    rel: ['banner', 'swipe-action', 'push-notification'],
    parts: [
      ['.ts', 'Toast', '토스트', 1, .5],
      ['.ts .ic', 'Status icon', '상태 아이콘', 0, .5],
      ['.sb', 'Snackbar', '스낵바', 1, .2],
      ['.ud', 'Action button', '실행 취소 버튼', .5, 1],
    ],
    anat: {
      side: { 1: 'l', 3: 'b' },
      cols: [['토스트', 'Toast', ['.s1']], ['스낵바', 'Snackbar', ['.s2']]],
      html: '<div class="sp s1"><div class="ts">' + I.check + '모두 읽음으로 표시했어요</div></div><div class="sp s2"><div class="sb"><span>삭제했어요</span><b class="ud">실행 취소</b></div></div>',
      css: '$ .ts,$ .sb{display:flex;align-items:center;gap:8px;height:40px;padding:0 14px;border-radius:10px;background:#1d2129;color:#fff;font-size:12.5px}$ .ts .ic{width:16px;height:16px;color:#4ad395}' +
        '$ .sb{width:230px;justify-content:space-between}$ .ud{color:#8cb8ff}$ .ts,$ .sb{transition:opacity .25s,transform .25s}$ .hz{opacity:0;transform:translateY(12px)}',
      init: S => { S.on('.ts', 'hz'); S.on('.sb', 'hz'); },
      play: async S => {
        await S.w(400); S.off('.ts', 'hz'); await S.w(1800);
        S.on('.ts', 'hz'); await S.w(500);
        S.off('.sb', 'hz'); await S.w(900);
        await S.tap('.ud'); S.on('.sb', 'hz'); S.hide(); await S.w(900);
      },
    },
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
        await S.w(1600);
        S.off('.ts');
        await S.w(400);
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
    },
    merged: [
      { id: 'snackbar', ko: '스낵바', part: 'Snackbar', en: 'Snackbar',
        aka: ['스낵 바', '실행 취소 알림', 'Undo 바', 'Snackbar with undo'], find: '아래에 뜨는 알림 실행 취소 버튼 되돌리기 삭제했어요 취소' },
    ],
  });

  T(N, {
    id: 'banner', ko: '배너', en: 'Alert Banner / Inline Alert / Callout',
    ai: 'Alert banner',
    desc: '닫을 때까지 남는 안내: 화면 위 띠, 내용 사이 상자',
    aka: ['알림 배너', '배너 알림·인라인 알림', '배너 알림', '공지 배너', '알림 바', '띠 배너', '상단 배너'],
    find: '위쪽 띠 공지 노란 안내 박스 점검 안내 닫기 버튼 있는 안내 내용 중간에 색깔 박스 느낌표 아이콘 주의 팁',
    more: '사용자가 닫거나 문제가 풀릴 때까지 화면에 남는 안내\n## 사용\n- alert banner: 화면 전체에 관한 내용(예: 점검 안내). 화면 위쪽 띠\n- inline alert: 특정 영역에 관한 내용. 본문이나 폼 사이 상자. 문서에서는 callout\n## 효과\n- 놓치지 않음: 사라지지 않아 나중에 봐도 읽을 수 있음\n- 종류 구분: 정보 = 파랑, 경고 = 노랑, 오류 = 빨강, 성공 = 초록\n## 구현\n- 왼쪽 상태 아이콘, 오른쪽 X(닫기), 필요하면 행동 링크\n## 대안\n- [[toast|토스트]]: 잠깐 알리고 사라져도 될 때\n- [[validation|인라인 오류]]: 입력칸 하나의 오류',
    ask: '대시보드 맨 위에 노란 경고 alert banner를 넣어 줘. 문구는 ‘12월 10일 새벽 2시~4시 점검 예정’이야. 오른쪽 X를 누르면 닫히게 해 줘. 결제 수단 입력 위에는 노란 inline alert ‘등록된 카드가 3일 뒤 만료돼요’를 넣어 줘. 오른쪽에 ‘카드 변경’ text link를 넣어 줘.',
    rel: ['toast', 'validation', 'empty-state'],
    parts: [
      ['.bn', 'Alert banner', '배너 알림', .5, 0],
      ['.bn > .ic', 'Status icon', '상태 아이콘', 0, .5],
      ['.bn .xx', 'Dismiss button', '닫기 버튼', 1, .5],
      ['.ia.wn', 'Inline alert', '인라인 알림', 0, .5],
      ['.ia.wn a', 'Action link', '행동 링크', 1, .5],
    ],
    anat: {
      cols: [['배너 알림', 'Alert banner', ['.sp:nth-child(1)']], ['인라인 알림', 'Inline alert', ['.sp:nth-child(2)']]],
      html: '<div class="sp"><div class="bn">' + I.alert + '<span class="grow">12월 10일 새벽 2~4시에 서버 점검이 있어요</span><span class="xx">' + I.x + '</span></div></div>' +
        '<div class="sp"><div class="ia wn">' + I.alert + '<span class="msg">등록된 카드가 3일 뒤 만료돼요.</span><a>카드 변경</a></div></div>',
      css: '$ .bn{display:flex;align-items:center;gap:8px;width:270px;padding:10px 12px;background:#fff5d6;border:1px solid #f2d27a;border-radius:8px;font-size:12px}$ .bn > .ic{width:16px;height:16px;color:#c98a00}$ .xx .ic{width:14px;height:14px}' +
        '$ .ia{display:flex;align-items:center;gap:8px;width:250px;padding:10px 12px;border-radius:8px;font-size:12px}$ .ia > .ic{width:16px;height:16px}$ .msg{flex:1}' +
        '$ .wn{background:#fff5d6;border:1px solid #f2d27a}$ .wn > .ic{color:#c98a00}$ .wn a{font-weight:700;text-decoration:underline;white-space:nowrap}$ .inf{background:#eef4ff;border:1px solid #c5d8fb}$ .inf > .ic{color:var(--b)}',
    },
    merged: [
      { id: 'inline-alert', ko: '인라인 알림 박스', part: 'Inline alert', en: 'Inline alert (callout)',
        aka: ['인라인 알림', '콜아웃', '안내 박스', '알림 상자', 'Callout', 'Admonition', 'Notice Box'],
        find: '내용 중간에 색깔 박스 안내 느낌표 아이콘 주의 팁 노란 박스 파란 박스' },
    ],
    demo: {
      html: '<div class="scr"><div class="bn">' + I.alert + '<span class="grow">12월 10일 새벽 2~4시 서버 점검이 있어요</span><span class="xx">' + I.x + '</span></div><div class="bd"><div class="t1">결제 수단</div>' +
        '<div class="ia wn mt8">' + I.alert + '<span class="msg">등록된 카드가 3일 뒤 만료돼요.</span><a>카드 변경</a></div><div class="row mt8"><div class="th c6"></div><div class="grow"><div class="t3">신한카드 ····1234</div><div class="sm mut">12/26 만료</div></div></div></div></div>',
      css: '$ .bn{display:flex;gap:7px;align-items:center;padding:8px 10px;border-radius:9px;background:#fff6dc;color:#8a5a00;font-size:10px;font-weight:600;transition:all .35s;max-height:60px;overflow:hidden}' +
        '$ .bn .ic{width:14px;height:14px;flex:none}$ .xx{width:20px;height:20px;display:grid;place-items:center;border-radius:5px}$ .xx .ic{width:12px;height:12px}' +
        '$ .bn.off{max-height:0;padding:0 10px;opacity:0}$ .bd{margin-top:10px;transition:margin .35s}$ .bn.off+.bd{margin-top:0}' +
        '$ .bn.in{animation:bnIn .35s}@keyframes bnIn{from{opacity:0;transform:translateY(-8px)}}' +
        '$ .ia{display:flex;align-items:flex-start;gap:7px;padding:8px 10px;border-radius:9px;font-size:10.5px;line-height:1.45;transition:box-shadow .3s}$ .ia .ic{width:14px;height:14px;margin-top:1px}$ .msg{flex:1}' +
        '$ .wn{background:#fff8e6;color:#6b4d00}$ .wn .ic{color:#e8a200}$ .wn a{font-weight:700;color:#6b4d00;text-decoration:underline;white-space:nowrap}$ .ia.on{box-shadow:0 0 0 2px #f5c443}$ .row{padding:4px 0}',
      play: async S => {
        await S.w(1000);
        await S.tap('.xx');
        S.on('.bn', 'off');
        await S.w(700);
        S.on('.ia.wn'); await S.w(700); S.off('.ia.wn');
        await S.tap('.ia.wn a'); S.txt('.row .sm', '변경 화면으로 이동…');
        await S.w(1000); S.txt('.row .sm', '12/26 만료');
        S.off('.bn', 'off'); S.on('.bn', 'in');
        S.hide();
      },
    },
  });

  T(N, {
    id: 'modal', ko: '모달', en: 'Modal / Dialog',
    ai: 'Modal dialog',
    desc: '화면 가운데 떠서 닫기 전까지 뒤를 막는 창',
    aka: ['모달 창', '팝업', '다이얼로그', '대화상자', '모달 팝업'],
    find: '가운데 뜨는 창 팝업창 뒤가 어두워지는 창 닫아야 하는 창',
    more: '화면 가운데에 떠서, 닫기 전까지 뒤 화면을 쓸 수 없게 막는 창\n## 사용\n- modal dialog: 지금 하던 일을 멈추고 꼭 처리해야 할 내용\n- confirmation dialog(alert dialog): 되돌리기 어려운 행동 직전 확인(예: 삭제)\n- promotional popup: 들어오자마자 보여 주는 공지·이벤트. 한국 업계 이름 ‘레이어 팝업’\n## 효과\n- 주의 집중: 다른 일을 막아 이 결정에만 집중하게 함\n- 실수 방지: 위험한 행동 앞에서 한 번 더 생각하게 함\n## 구현\n- 뒤 화면은 반투명 검정 막(backdrop)으로 덮음. Material 이름 scrim, 한국 업계 이름 ‘딤’\n- X, 바깥 영역, Esc 키로 닫음\n- 위험한 행동의 버튼은 빨간색\n- 자주 띄우면 흐름이 끊겨 귀찮음을 줌\n## 대안\n- [[bottom-sheet|바텀시트]]: 모바일에서 선택지를 보여 줄 때\n- [[toast|토스트]]: 확인이 필요 없는 결과',
    ask: '‘쿠폰 받기’를 누르면 화면 가운데에 modal dialog를 열어 쿠폰 내용을 보여 줘. 뒤 화면은 backdrop으로 어둡게 덮어 줘. 바깥을 누르면 닫히게 해 줘. 게시물 삭제 버튼에는 confirmation dialog를 열어 취소(회색)와 삭제(빨간색) 버튼을 보여 줘.',
    rel: ['bottom-sheet', 'blur', 'banner'],
    parts: [
      ['.m1 .md', 'Modal dialog', '가운데 창', 1, .62],
      ['.m1 .xx', 'Close button', '닫기 버튼', .5, 0],
      ['.m1 .ok', 'Primary action', '주요 버튼', .5, 1],
      ['.m1', 'Backdrop', '어두운 배경', 0, .15],
      ['.al', 'Confirmation dialog', '얼럿 (확인 창)', 0, .3],
      ['.al .d', 'Destructive button', '위험한 동작 버튼', .5, 1],
      ['.lp', 'Promotional popup', '팝업', 1, .35],
      ['.td2', 'Don\'t show today', '오늘 하루 보지 않기', .5, 1],
    ],
    anat: {
      cols: [['모달', 'Modal dialog', ['.m1']], ['얼럿', 'Alert dialog', ['.al']], ['팝업', 'Promotional popup', ['.lp']]],
      html: '<div class="sp m1"><div class="md"><span class="xx">' + I.x + '</span><div class="cpn">10%</div><b>첫 구매 쿠폰</b><span class="sm">3만 원 이상 구매 시</span><span class="ok">받기</span></div></div>' +
        '<div class="sp al sf"><b>게시물을 삭제할까요?</b><p>삭제하면 되돌릴 수 없어요.</p><div class="bt"><span class="c">취소</span><span class="d">삭제</span></div></div>' +
        '<div class="sp lp"><div class="ev"><b>WINTER SALE</b><span>최대 50% 할인</span></div><div class="ft"><span class="td2">오늘 하루 보지 않기</span><span>닫기</span></div></div>',
      css: '$ .m1{width:190px;height:190px;border-radius:10px;background:rgba(25,31,40,.55);display:grid;place-items:center}' +
        '$ .md{position:relative;width:150px;background:#fff;border-radius:12px;padding:16px 12px 12px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:2px}' +
        '$ .xx{position:absolute;right:6px;top:6px;width:22px;height:22px;display:grid;place-items:center}$ .xx .ic{width:13px;height:13px}' +
        '$ .cpn{font-size:24px;font-weight:900;color:var(--b);line-height:1.1}$ .md .sm{font-size:11px;color:var(--mut)}' +
        '$ .ok{margin-top:8px;align-self:stretch;height:30px;border-radius:8px;background:var(--b);color:#fff;font-weight:700;display:grid;place-items:center}' +
        '$ .al{width:180px;text-align:center;overflow:hidden}$ .al b{display:block;padding:16px 10px 2px}$ .al p{margin:0 0 14px;font-size:11.5px;color:var(--mut)}' +
        '$ .al .bt{display:flex;border-top:1px solid var(--ln)}$ .al .bt span{flex:1;padding:10px 0;font-weight:700}$ .al .c{color:#4e5968;border-right:1px solid var(--ln)}$ .al .d{color:var(--red)}' +
        '$ .lp{width:180px;border-radius:10px;overflow:hidden;border:1px solid #d1d6db}' +
        '$ .ev{height:110px;background:#2b4bd1;color:#fff;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:2px}$ .ev b{font-size:16px;letter-spacing:.04em}$ .ev span{font-size:11px}' +
        '$ .ft{display:flex;font-size:10.5px;background:#1d2129;color:#fff}$ .ft span{flex:1;text-align:center;padding:9px 0}$ .td2{border-right:1px solid rgba(255,255,255,.2);white-space:nowrap}' +
        '$ .m1{transition:background .25s}$ .md,$ .al,$ .lp{transition:opacity .2s,transform .2s}$ .m1.hz{background:transparent}$ .m1.hz .md,$ .al.hz,$ .lp.hz{opacity:0;transform:scale(.94)}' +
        '$ .tv{width:220px;height:200px;border:1px solid #d1d6db;border-radius:10px;background:#fff;overflow:hidden;display:grid;place-items:center}$ .tv .btn{height:34px;padding:0 14px;border-radius:8px;cursor:pointer}' +
        '$ .dmk{position:absolute;inset:0;background:rgba(25,31,40,.55);display:grid;place-items:center;transition:opacity .2s}$ .dmk.hz{opacity:0;pointer-events:none}$ .dmk .al{width:180px}$ .dmk .bt span{cursor:pointer}',
      // 왼쪽: 창이 차례로 떴다가 버튼을 누르면 닫힌다
      play: async S => {
        for (const [sp, b] of [['.m1', '.ok'], ['.al', '.c'], ['.lp', '.td2']]) {
          await S.tap(sp + ' ' + b); S.on(sp, 'hz'); await S.w(600);
          S.off(sp, 'hz'); await S.w(700);
        }
        S.hide(); await S.w(600);
      },
      // 오른쪽: 버튼을 누르면 확인 창이 뜨고, 버튼이나 바깥을 누르면 닫힌다
      tryHtml: '<div class="sp tv"><span class="btn op">게시물 삭제</span><div class="dmk hz"><div class="al sf"><b>게시물을 삭제할까요?</b><p>삭제하면 되돌릴 수 없어요.</p><div class="bt"><span class="c">취소</span><span class="d">삭제</span></div></div></div></div>',
      live: root => {
        const dm = root.querySelector('.dmk'), op = root.querySelector('.op');
        root.addEventListener('click', e => {
          if (e.target.closest('.op')) dm.classList.remove('hz');
          else if (e.target.closest('.bt span') || e.target === dm) { dm.classList.add('hz'); if (e.target.closest('.d')) op.textContent = '삭제했어요'; }
        });
      },
    },
    merged: [
      { id: 'dim', ko: '딤', part: 'Backdrop', en: 'Scrim',
        aka: ['딤 처리', '딤드', '스크림', '오버레이', '백드롭', '어두운 배경', 'Dim', 'Backdrop overlay'],
        find: '뒤가 어두워짐 뒤가 어두워지는 화면 어둡게 검은 반투명 배경 팝업 뒤 어둡게 회색 막' },
      { id: 'alert-dialog', ko: '얼럿', part: 'Confirmation dialog', en: 'Alert dialog',
        aka: ['알럿', '확인창', '컨펌 창', '경고창', '확인 대화상자', '얼럿 팝업', 'Confirm Dialog'],
        find: '정말 삭제하시겠어요 취소 확인 버튼 두개 경고 창 확인 받는 팝업' },
      { id: 'layer-popup', ko: '레이어 팝업', part: 'Promotional popup', en: 'Promotional popup modal',
        aka: ['공지 팝업', '이벤트 팝업', '오늘 하루 보지 않기 팝업', '프로모션 모달'],
        find: '오늘 하루 보지 않기 이벤트 팝업 공지 팝업 들어가자마자 뜨는 창' },
    ],
    demo: {
      html: '<div class="phone"><div class="pg"><div class="th c4" style="width:100%;height:50px"></div><button class="btn full mt8 cp2">쿠폰 받기</button><button class="btn gr full mt4 del">' + I.trash + '게시물 삭제</button>' + H.lines([90, 70]) + '</div><div class="dim"></div>' +
        '<div class="md"><span class="xx">' + I.x + '</span><div class="cpn">10%</div><div class="t3 mt4">첫 구매 쿠폰</div><div class="sm mut">30,000원 이상 구매 시</div><button class="btn sm2 full mt8 ok">받기</button></div>' +
        '<div class="al"><b>게시물을 삭제할까요?</b><p>삭제하면 되돌릴 수 없어요.</p><div class="bt"><span class="c">취소</span><span class="d">삭제</span></div></div>' +
        '<div class="lp"><div class="ev"><b>WINTER SALE</b><span>최대 50% 할인</span></div><div class="ft"><span class="td2">오늘 하루 보지 않기</span><span class="cl2">닫기</span></div></div></div>',
      css: '$ .pg{padding:16px 10px}$ .cp2,$ .del{height:26px}$ .del{color:var(--red)}$ .del .ic{width:12px;height:12px}' +
        '$ .md,$ .al,$ .lp{position:absolute;left:12px;right:12px;background:#fff;z-index:6;opacity:0;pointer-events:none;transition:all .25s cubic-bezier(.3,.9,.3,1.2)}$ .md.on,$ .al.on,$ .lp.on{opacity:1;transform:none;pointer-events:auto}' +
        '$ .md{top:40px;border-radius:14px;padding:12px;text-align:center;transform:scale(.9)}' +
        '$ .xx{position:absolute;right:6px;top:6px;width:20px;height:20px;display:grid;place-items:center}$ .xx .ic{width:12px;height:12px}' +
        '$ .cpn{font-size:22px;font-weight:900;color:var(--b)}' +
        '$ .al{top:56px;left:16px;right:16px;border-radius:14px;text-align:center;overflow:hidden;transform:scale(1.1)}' +
        '$ .al b{display:block;font-size:11px;padding:12px 8px 2px}$ .al p{margin:0 0 10px;font-size:9px;color:var(--mut)}' +
        '$ .bt{display:flex;border-top:1px solid var(--ln)}$ .bt span{flex:1;padding:8px 0;font-weight:700;font-size:11px;transition:background .15s}$ .bt .c{color:#4e5968;border-right:1px solid var(--ln)}$ .bt .d{color:var(--red)}$ .bt span.pressed{background:var(--bg2)}' +
        '$ .lp{top:30px;border-radius:10px;overflow:hidden;transform:translateY(10px)}' +
        '$ .ev{height:90px;background:#2b4bd1;color:#fff;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:2px}$ .ev b{font-size:14px;letter-spacing:.04em}$ .ev span{font-size:10px}' +
        '$ .ft{display:flex;font-size:9px;background:#1d2129;color:#fff}$ .ft span{flex:1;text-align:center;padding:7px 0;transition:background .15s}$ .td2{border-right:1px solid rgba(255,255,255,.2);white-space:nowrap}$ .ft span.pressed{background:#3a404a}',
      play: async S => {
        await S.w(500);
        S.on('.dim'); S.on('.lp');
        await S.w(1200);
        await S.tap('.td2');
        S.off('.lp'); S.off('.dim');
        await S.w(500);
        await S.tap('.cp2');
        S.on('.dim'); S.on('.md');
        await S.w(1300);
        await S.tap('.ok');
        S.off('.md'); S.off('.dim');
        await S.w(500);
        await S.tap('.del');
        S.on('.dim'); S.on('.al');
        await S.w(1200);
        await S.tap('.bt .c');
        S.off('.al'); S.off('.dim');
        await S.w(500); S.hide();
      },
    },
  });

  T(N, {
    id: 'bottom-sheet', ko: '바텀시트', en: 'Bottom Sheet / Action Sheet',
    ai: 'Bottom sheet',
    desc: '화면 아래에서 밀려 올라오는 패널',
    aka: ['시트', '바텀 시트·액션 시트', '바텀 시트', '하단 시트', '바텀 팝업', '하단 팝업', '드로어(하단)', '슬라이드 업 패널'],
    find: '아래에서 올라오는 창 밑에서 올라오는 팝업 하단에서 슬라이드 위로 올라오는 패널 손잡이',
    more: '화면 아래에서 올라와, 지금 화면을 남긴 채 선택지나 추가 내용을 보여 주는 패널\n## 사용\n- bottom sheet: 모바일의 옵션 선택, 필터, 공유\n- action sheet: 행동 목록만 담음. 맨 아래에 따로 떨어진 ‘취소’. iOS에서 자주 씀\n## 효과\n- 맥락 유지: 원래 화면이 뒤에 보여 하던 일을 잊지 않음\n- 엄지 접근성: 모바일에서 손가락이 닿기 쉬운 아래쪽에 선택지를 둠\n## 구현\n- 위쪽 가운데 짧은 막대(grab handle)를 끌어 내리면 닫힘. 여러 높이로 멈추게 하면 [[sheet-expand|시트 확장]]\n- 뒤 화면은 backdrop으로 어둡게 덮음\n## 대안\n- [[side-sheet|사이드 시트]]: 데스크톱에서 옆에서 열 때\n- [[modal|모달]]: 꼭 처리해야 할 결정',
    ask: '‘옵션 선택’을 누르면 화면 아래에서 bottom sheet를 올려 줘. 위쪽에 grab handle을 넣어 줘. 아래로 끌어내리면 닫히게 해 줘.',
    rel: ['side-sheet', 'sheet-expand', 'modal', 'drawer'],
    parts: [
      ['.s1 .hd2', 'Drag handle', '끌기 손잡이', .5, 0],
      ['.s1 .bs', 'Bottom sheet', '아래 시트', 1, .5],
      ['.s1 .dm2', 'Backdrop', '어두운 배경', 0, .15],
      ['.as2 .gp', 'Action sheet', '액션 시트', 1, .5],
      ['.cn', 'Cancel button', '취소 버튼', 1, .5],
    ],
    anat: {
      cols: [['바텀 시트', 'Bottom sheet', ['.s1']], ['액션 시트', 'Action sheet', ['.s2']]],
      side: { 0: 't' },
      html: '<div class="sp s1 vp"><div class="pg">' + [90,70,85,60].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div><i class="dm2"></i><div class="bs"><i class="hd2"></i><b>사이즈</b><div class="hstack mt4"><span class="chip">S</span><span class="chip on">M</span><span class="chip">L</span></div><span class="btn full mt8">담기</span></div></div>' +
        '<div class="sp s2 vp"><div class="pg">' + [90,70,85,60].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div><i class="dm2"></i><div class="as2"><div class="gp"><span>공유하기</span><span>찜하기</span><span class="rd">신고하기</span></div><div class="gp cn"><span>취소</span></div></div></div>',
      css: '$ .vp{width:170px;height:220px}$ .pg{padding-top:12px}$ .bs{position:absolute;left:0;right:0;bottom:0;padding:18px 12px 12px;background:#fff;border-radius:14px 14px 0 0}' +
        '$ .hd2{position:absolute;left:calc(50% - 16px);top:6px;width:32px;height:4px;border-radius:2px;background:#c4cad1}$ .btn{height:32px;border-radius:8px}' +
        '$ .as2{position:absolute;left:8px;right:8px;bottom:8px;display:flex;flex-direction:column;gap:6px}$ .gp{background:#fff;border-radius:10px;overflow:hidden}' +
        '$ .gp span{display:block;text-align:center;padding:8px 0;font-size:12px;color:var(--b)}$ .gp span+span{border-top:1px solid var(--ln)}$ .gp .rd{color:var(--red)}$ .cn span{font-weight:700}' +
        '$ .fr{display:flex;width:270px;height:170px;overflow:hidden}$ .ls{flex:1;padding:10px 0}$ .th2{display:block;padding:0 10px 8px}$ .tr2{display:flex;justify-content:space-between;padding:8px 10px;font-size:11.5px;border-top:1px solid var(--ln)}$ .tr2.sel{background:var(--b2)}' +
        '$ .ss{width:140px;padding:10px;border-left:1px solid #d1d6db;display:flex;flex-direction:column;gap:6px}$ .ss .ln2{margin:0;height:6px}$ .xx{width:20px;height:20px;display:grid;place-items:center}$ .xx .ic{width:14px;height:14px}' +
        '$ .ss{transition:transform .3s,opacity .3s}$ .ss.hz{transform:translateX(100%);opacity:0}$ .tr2{transition:background .2s}$ .as2{transition:transform .3s}$ .as2.hz{transform:translateY(130%)}$ .dm2{transition:opacity .3s}$ .hz2{opacity:0}' +
        '$ .tb2 .bs{touch-action:none;cursor:grab}$ .tb2 .bs.go{transition:transform .25s}$ .tb2 .op2{position:absolute;left:12px;top:100px;height:30px;padding:0 12px;border-radius:8px;background:var(--b);color:#fff;font-weight:700;display:grid;place-items:center;cursor:pointer}',
      // 왼쪽: 액션 시트가 아래에서 올라오고, 취소로 닫힌다
      init: S => { S.on('.as2', 'hz'); S.on('.s2 .dm2', 'hz2'); },
      play: async S => {
        await S.w(400);
        await S.tap('.s2 .pg'); S.off('.as2', 'hz'); S.off('.s2 .dm2', 'hz2'); await S.w(1000);
        await S.tap('.cn span'); S.on('.as2', 'hz'); S.on('.s2 .dm2', 'hz2'); S.hide(); await S.w(500);
        S.off('.as2', 'hz'); S.off('.s2 .dm2', 'hz2'); await S.w(1100);
      },
      // 오른쪽: 바텀 시트를 손잡이로 끌어 내리면 닫히고, 버튼을 누르면 다시 올라온다
      tryHtml: '<div class="sp tb2 vp"><div class="pg">' + [90, 70, 85, 60].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '<span class="op2">사이즈 고르기</span></div><i class="dm2"></i><div class="bs"><i class="hd2"></i><b>사이즈</b><div class="hstack mt4"><span class="chip">S</span><span class="chip on">M</span><span class="chip">L</span></div><span class="btn full mt8">담기</span></div></div>',
      live: (root, api) => {
        const bs = root.querySelector('.bs'), dm = root.querySelector('.dm2'), h = () => bs.offsetHeight;
        const put = (y, go) => { bs.classList.toggle('go', !!go); bs.style.transform = 'translateY(' + y + 'px)'; dm.style.opacity = Math.max(0, 1 - y / h()); };
        let y0 = 0;
        api.drag(bs, (dx, dy, e, first) => { if (first) y0 = 0; put(Math.max(-10, y0 + dy)); }, dy => put(dy > 50 ? h() + 2 : 0, true));
        root.querySelector('.op2').addEventListener('click', () => put(0, true));
        root.querySelector('.tb2').addEventListener('click', e => { if (e.target.closest('.chip')) e.target.parentElement.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === e.target)); });
      },
    },
    merged: [
      { id: 'action-sheet', ko: '액션 시트', part: 'Action sheet',
        aka: ['옵션 시트', '선택 시트', '공유 시트', 'iOS 액션 시트'],
        find: '아래에서 올라오는 메뉴 목록 취소 버튼 사진 찍기 앨범에서 선택' },
    ],
    demo: {
      html: '<div class="two"><div class="phone"><div class="pg"><div class="th c5" style="width:100%;height:64px"></div><div class="between mt8"><span class="t3">울 코트</span><span class="mo2">' + I.moreH + '</span></div><div class="sm mut">129,000원</div><button class="btn full mt8 op2">옵션 선택</button></div><div class="dim"></div><div class="bs"><i class="hd2"></i><div class="t3">사이즈</div><div class="hstack mt4"><span class="chip">S</span><span class="chip on">M</span><span class="chip">L</span></div><div class="t3 mt8">색상</div><div class="hstack mt4"><span class="chip on">차콜</span><span class="chip">베이지</span></div><button class="btn full mt8" style="height:28px">담기</button></div>' +
        '<div class="as2"><div class="gp"><span>공유하기</span><span>찜하기</span><span class="rd">신고하기</span></div><div class="gp cn"><span>취소</span></div></div></div>' +
        '<div class="dk"><div class="tb2"><b>주문 관리</b></div><div class="ls"><div class="tr2"><span>#1024</span><span class="st2">배송중</span></div><div class="tr2 sel"><span>#1023</span><span class="st2">결제완료</span></div><div class="tr2"><span>#1022</span><span class="st2">배송완료</span></div></div><div class="ss"><div class="between"><b>#1023</b><span class="xx">' + I.x + '</span></div><div class="sm mut mt4">결제완료</div>' + H.lines([90, 70, 80]) + '<button class="btn sm2 full mt8">배송 시작</button></div></div></div>',
      css: '$ .dk{display:none!important}$ .two{display:flex;gap:12px;align-items:center;justify-content:center}$ .pg{padding:16px 10px}$ .op2{height:28px}' +
        '$ .bs{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:16px 16px 0 0;padding:6px 10px 10px;z-index:6;transform:translateY(105%);transition:transform .35s cubic-bezier(.3,.8,.3,1)}$ .bs.on{transform:none}$ .bs.drag{transition:none}' +
        '$ .hd2{display:block;width:30px;height:4px;border-radius:2px;background:#d1d6db;margin:0 auto 8px}$ .chip{height:22px;font-size:10px}' +
        '$ .mo2{width:20px;height:20px;display:grid;place-items:center;color:#4e5968}$ .mo2 .ic{width:14px;height:14px}' +
        '$ .as2{position:absolute;left:6px;right:6px;bottom:6px;z-index:6;transform:translateY(110%);transition:transform .3s cubic-bezier(.3,.8,.3,1)}$ .as2.on{transform:none}' +
        '$ .gp{background:rgba(255,255,255,.96);border-radius:11px;overflow:hidden}$ .gp span{display:block;text-align:center;padding:7px 0;font-size:10.5px;color:var(--b);border-top:1px solid var(--ln);transition:background .15s}$ .gp span:first-child{border:0}' +
        '$ .rd{color:var(--red) !important}$ .cn{margin-top:5px}$ .cn span{font-weight:700}$ .gp span.pressed{background:#e9ebee}' +
        '$ .dk{position:relative;overflow:hidden;width:180px;height:150px;background:#fff;border-radius:10px;box-shadow:0 0 0 1px var(--ln)}$ .tb2{padding:8px 10px;border-bottom:1px solid var(--ln);font-size:11px}$ .ls{padding:4px 6px}$ .tr2{display:flex;justify-content:space-between;padding:6px 6px;border-radius:7px;font-size:10px;transition:background .2s}$ .tr2 span:first-child{font-weight:700}$ .tr2.on{background:var(--b2)}' +
        '$ .st2{color:var(--mut)}$ .ss{position:absolute;top:0;right:0;bottom:0;width:62%;background:#fff;box-shadow:-8px 0 20px rgba(0,0,0,.12);padding:10px;font-size:11px;transform:translateX(105%);transition:transform .35s cubic-bezier(.3,.8,.3,1);z-index:4}$ .ss.on{transform:none}' +
        '$ .xx{width:20px;height:20px;display:grid;place-items:center}$ .xx .ic{width:12px;height:12px}$ .ss .btn{height:24px;font-size:10px}',
      play: async S => {
        await S.tap('.op2');
        S.on('.dim'); S.on('.bs');
        await S.w(1500);
        const bs = S.q('.bs');
        await S.to('.hd2', { dy: 4 });
        S.on('.bs', 'drag');
        await S.drag(0, 50, 500, t => bs.style.transform = 'translateY(' + 50 * t + 'px)');
        S.off('.bs', 'drag'); bs.style.transform = '';
        S.off('.bs'); S.off('.dim');
        await S.w(500);
        await S.tap('.mo2');
        S.on('.dim'); S.on('.as2');
        await S.w(1200);
        await S.tap('.cn span');
        S.off('.as2'); S.off('.dim');
        await S.w(500);
        await S.w(500); S.hide();
      },
    },
  });

  T(N, {
    id: 'side-sheet', ko: '사이드 시트', en: 'Side Sheet / Side Panel',
    ai: 'Side sheet',
    desc: '목록을 둔 채 화면 옆에서 밀려 나와 상세를 보여 주는 패널',
    aka: ['사이드 패널', '오른쪽 패널', '슬라이드 패널', '디테일 패널', '오프캔버스', 'Side Panel', 'Offcanvas'],
    find: '오른쪽에서 나오는 창 옆에서 슬라이드 상세 패널 필터 패널',
    more: '화면 옆(주로 오른쪽)에서 밀려 나와, 원래 화면을 둔 채 상세나 필터를 보여 주는 패널\n## 사용\n- 데스크톱 관리 도구에서 목록의 행을 눌러 상세를 볼 때(예: 주문, 고객, 이슈)\n- 필터·설정처럼 결과를 보면서 바꿀 내용\n## 효과\n- 맥락 유지: 목록이 그대로 보여 다른 행으로 바로 옮겨 감\n- 넓은 화면 활용: 페이지 이동 없이 옆 공간에 내용을 더함\n## 구현\n- 위쪽 X로 닫음, Esc 키로도\n- 고른 행은 목록에서 강조\n- 뒤를 막지 않는 형태(non-modal)와 어둡게 덮는 형태(modal)\n## 대안\n- [[split-view|스플릿]]: 상세 칸이 늘 열려 있을 때\n- [[bottom-sheet|바텀시트]]: 모바일\n- [[drawer|내비게이션 드로어]]: 메뉴를 담아 왼쪽에서 열 때',
    ask: '주문 목록에서 행을 클릭하면 오른쪽에서 side sheet를 열어 주문 상세를 보여 줘. 목록은 그대로 두고, X나 Esc로 닫게 해 줘.',
    rel: ['bottom-sheet', 'split-view', 'drawer', 'table'],
    parts: [
      ['.ss', 'Side sheet', '사이드 시트', 1, .5],
      ['.ss .xx', 'Close button', '닫기 버튼', .5, 0],
      ['.tr2.sel', 'Selected row', '고른 행', 0, .5],
    ],
    anat: {
      html: '<div class="sp fr sf"><div class="ls"><b class="th2">주문 관리</b><div class="tr2"><span>#1024</span><span>배송중</span></div><div class="tr2 sel"><span>#1023</span><span>결제완료</span></div><div class="tr2"><span>#1022</span><span>배송완료</span></div></div>' +
        '<div class="ss"><div class="between"><b>주문 #1023</b><span class="xx">' + I.x + '</span></div><span class="cap">결제완료</span>' + [90,70,80].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '<span class="btn sm2 full">배송 시작</span></div></div>',
      css: '$ .vp{width:170px;height:220px}$ .pg{padding-top:12px}$ .bs{position:absolute;left:0;right:0;bottom:0;padding:18px 12px 12px;background:#fff;border-radius:14px 14px 0 0}' +
        '$ .hd2{position:absolute;left:calc(50% - 16px);top:6px;width:32px;height:4px;border-radius:2px;background:#c4cad1}$ .btn{height:32px;border-radius:8px}' +
        '$ .as2{position:absolute;left:8px;right:8px;bottom:8px;display:flex;flex-direction:column;gap:6px}$ .gp{background:#fff;border-radius:10px;overflow:hidden}' +
        '$ .gp span{display:block;text-align:center;padding:8px 0;font-size:12px;color:var(--b)}$ .gp span+span{border-top:1px solid var(--ln)}$ .gp .rd{color:var(--red)}$ .cn span{font-weight:700}' +
        '$ .fr{display:flex;width:270px;height:170px;overflow:hidden}$ .ls{flex:1;padding:10px 0}$ .th2{display:block;padding:0 10px 8px}$ .tr2{display:flex;justify-content:space-between;padding:8px 10px;font-size:11.5px;border-top:1px solid var(--ln)}$ .tr2.sel{background:var(--b2)}' +
        '$ .ss{width:140px;padding:10px;border-left:1px solid #d1d6db;display:flex;flex-direction:column;gap:6px}$ .ss .ln2{margin:0;height:6px}$ .xx{width:20px;height:20px;display:grid;place-items:center}$ .xx .ic{width:14px;height:14px}' +
        '$ .ss{transition:transform .3s,opacity .3s}$ .ss.hz{transform:translateX(100%);opacity:0}$ .tr2{transition:background .2s}$ .as2{transition:transform .3s}$ .as2.hz{transform:translateY(130%)}$ .dm2{transition:opacity .3s}$ .hz2{opacity:0}' +
        '$ .tb2 .bs{touch-action:none;cursor:grab}$ .tb2 .bs.go{transition:transform .25s}$ .tb2 .op2{position:absolute;left:12px;top:100px;height:30px;padding:0 12px;border-radius:8px;background:var(--b);color:#fff;font-weight:700;display:grid;place-items:center;cursor:pointer}',
      // 행을 누르면 사이드 시트가 옆에서 밀려 나오고, X로 닫힌다
      init: S => { S.on('.ss', 'hz'); S.off('.tr2', 'sel'); },
      play: async S => {
        await S.tap('.tr2:nth-of-type(3)'); S.on('.tr2:nth-of-type(3)', 'sel'); S.off('.ss', 'hz'); await S.w(1000);
        await S.tap('.ss .xx'); S.on('.ss', 'hz'); S.off('.tr2', 'sel'); await S.w(400);
        S.hide(); await S.w(500);
        S.on('.tr2:nth-of-type(3)', 'sel'); S.off('.ss', 'hz'); await S.w(1100);
      },
    },
    demo: {
      html: '<div class="two"><div class="phone"><div class="pg"><div class="th c5" style="width:100%;height:64px"></div><div class="between mt8"><span class="t3">울 코트</span><span class="mo2">' + I.moreH + '</span></div><div class="sm mut">129,000원</div><button class="btn full mt8 op2">옵션 선택</button></div><div class="dim"></div><div class="bs"><i class="hd2"></i><div class="t3">사이즈</div><div class="hstack mt4"><span class="chip">S</span><span class="chip on">M</span><span class="chip">L</span></div><div class="t3 mt8">색상</div><div class="hstack mt4"><span class="chip on">차콜</span><span class="chip">베이지</span></div><button class="btn full mt8" style="height:28px">담기</button></div>' +
        '<div class="as2"><div class="gp"><span>공유하기</span><span>찜하기</span><span class="rd">신고하기</span></div><div class="gp cn"><span>취소</span></div></div></div>' +
        '<div class="dk"><div class="tb2"><b>주문 관리</b></div><div class="ls"><div class="tr2"><span>#1024</span><span class="st2">배송중</span></div><div class="tr2 sel"><span>#1023</span><span class="st2">결제완료</span></div><div class="tr2"><span>#1022</span><span class="st2">배송완료</span></div></div><div class="ss"><div class="between"><b>#1023</b><span class="xx">' + I.x + '</span></div><div class="sm mut mt4">결제완료</div>' + H.lines([90, 70, 80]) + '<button class="btn sm2 full mt8">배송 시작</button></div></div></div>',
      css: '$ .phone{display:none!important}$ .two{display:flex;gap:12px;align-items:center;justify-content:center}$ .two .dk{width:260px}$ .pg{padding:16px 10px}$ .op2{height:28px}' +
        '$ .bs{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:16px 16px 0 0;padding:6px 10px 10px;z-index:6;transform:translateY(105%);transition:transform .35s cubic-bezier(.3,.8,.3,1)}$ .bs.on{transform:none}$ .bs.drag{transition:none}' +
        '$ .hd2{display:block;width:30px;height:4px;border-radius:2px;background:#d1d6db;margin:0 auto 8px}$ .chip{height:22px;font-size:10px}' +
        '$ .mo2{width:20px;height:20px;display:grid;place-items:center;color:#4e5968}$ .mo2 .ic{width:14px;height:14px}' +
        '$ .as2{position:absolute;left:6px;right:6px;bottom:6px;z-index:6;transform:translateY(110%);transition:transform .3s cubic-bezier(.3,.8,.3,1)}$ .as2.on{transform:none}' +
        '$ .gp{background:rgba(255,255,255,.96);border-radius:11px;overflow:hidden}$ .gp span{display:block;text-align:center;padding:7px 0;font-size:10.5px;color:var(--b);border-top:1px solid var(--ln);transition:background .15s}$ .gp span:first-child{border:0}' +
        '$ .rd{color:var(--red) !important}$ .cn{margin-top:5px}$ .cn span{font-weight:700}$ .gp span.pressed{background:#e9ebee}' +
        '$ .dk{position:relative;overflow:hidden;width:180px;height:150px;background:#fff;border-radius:10px;box-shadow:0 0 0 1px var(--ln)}$ .tb2{padding:8px 10px;border-bottom:1px solid var(--ln);font-size:11px}$ .ls{padding:4px 6px}$ .tr2{display:flex;justify-content:space-between;padding:6px 6px;border-radius:7px;font-size:10px;transition:background .2s}$ .tr2 span:first-child{font-weight:700}$ .tr2.on{background:var(--b2)}' +
        '$ .st2{color:var(--mut)}$ .ss{position:absolute;top:0;right:0;bottom:0;width:62%;background:#fff;box-shadow:-8px 0 20px rgba(0,0,0,.12);padding:10px;font-size:11px;transform:translateX(105%);transition:transform .35s cubic-bezier(.3,.8,.3,1);z-index:4}$ .ss.on{transform:none}' +
        '$ .xx{width:20px;height:20px;display:grid;place-items:center}$ .xx .ic{width:12px;height:12px}$ .ss .btn{height:24px;font-size:10px}',
      play: async S => {
        await S.w(500);
        await S.tap('.sel');
        S.on('.sel'); S.on('.ss');
        await S.w(1400);
        await S.tap('.xx');
        S.off('.ss'); S.off('.sel');
        await S.w(500); S.hide();
      },
    },
  });

  T(N, {
    id: 'validation', ko: '인라인 오류', en: 'Inline Error / Inline Validation / Input Mask',
    ai: 'Inline error message',
    desc: '입력값의 형식을 맞추고, 틀리면 칸 아래에 빨간 안내를 보여 줌',
    aka: ['입력값 검사', '유효성 검사·입력 마스크', '유효성 검사', 'Input validation', '유효성 검사 메시지', '에러 메시지', '인라인 에러', '밸리데이션', '경고 문구', '오류 표시', '형식 검사'],
    find: '빨간 글씨 빨간 테두리 잘못 입력 형식 오류 입력 에러 표시',
    more: '입력값이 규칙에 맞지 않을 때, 그 칸 바로 아래에 무엇이 틀렸는지 보여 주는 문구\n## 사용\n- 형식이 정해진 칸(예: 이메일, 전화번호, 비밀번호)\n- 칸을 떠날 때(blur) 검사. 치는 동안 바로 빨간색을 띄우면 불안감을 줌\n## 효과\n- 빠른 수정: 제출한 뒤가 아니라 그 자리에서 고침\n- 위치 파악: 어느 칸이 틀렸는지 찾지 않아도 됨\n## 구현\n- 칸 테두리를 빨갛게, 아래에 오류 문구. 맞으면 초록 체크\n- helper text: 칸 아래 작은 도움말. 오류가 나면 그 자리를 오류 문구가 대신함\n- input mask: 입력하는 동안 형식을 자동으로 맞춤(예: 010-1234-5678, 1,000,000)\n## 대안\n- [[banner|배너]]: 폼 전체에 관한 오류\n- [[shake|흔들림 피드백]]: 틀렸음을 움직임으로 함께 알릴 때',
    ask: '이메일 칸 아래에 helper text로 ‘로그인할 때 쓰는 주소예요’를 보여 줘. 칸에서 focus가 빠질 때 형식을 검사해 줘. 틀리면 테두리를 빨갛게 하고 그 자리에 inline validation error ‘올바른 이메일 형식이 아니에요’를 보여 줘. 휴대폰 번호 칸에는 input mask를 넣어 010-1234-5678 형식으로 맞춰 줘.',
    rel: ['text-field', 'otp', 'shake'],
    parts: [
      ['.s1 .fl', 'Input field', '입력칸', 1, .5],
      ['.s1 .hp', 'Helper text', '헬퍼 텍스트', 0, .5],
      ['.s2 .msg', 'Validation message', '오류 문구', 0, .5],
      ['.mk', 'Input mask', '입력 마스크', .5, 1],
    ],
    anat: {
      cols: [['유효성 검사', 'Inline validation', ['.s1']], ['입력 마스크', 'Input mask', ['.s3']]],
      html: '<div class="sp s1"><span class="lb">비밀번호</span><div class="fl"><span class="ph">비밀번호 입력</span></div><span class="hp">영문과 숫자를 섞어 8자 이상</span>' +
        '<div class="s2"><span class="lb">이메일</span><div class="fl er"><span>hong@example</span></div><span class="msg">올바른 이메일 형식이 아니에요</span></div></div>' +
        '<div class="sp s3"><span class="lb">휴대폰 번호</span><div class="fl"><span>010<b class="mk">-</b>1234-5678</span></div></div>',
      css: '$ .sp{width:180px}$ .s2{margin-top:18px}$ .er{border:1.5px solid var(--red)}$ .msg{display:block;margin-top:6px;font-size:11.5px;color:var(--red)}$ .mk{font-weight:400}$ .msg{transition:opacity .2s}$ .ok3{border:1.5px solid var(--grn)}',
      // 틀린 형식을 치면 빨간 오류 문구가 뜨고, 고치면 사라진다. 휴대폰 번호는 숫자만 쳐도 줄표가 저절로 들어간다
      init: S => { S.off('.s2 .fl', 'er'); S.txt('.s2 .fl span', ''); S.css('.s2 .msg', { opacity: 0 }); S.txt('.s3 .fl span', ''); },
      play: async S => {
        await S.tap('.s2 .fl', { nopress: true });
        await S.type('.s2 .fl span', 'hong@example', 70);
        S.on('.s2 .fl', 'er'); S.css('.s2 .msg', { opacity: 1 }); await S.w(1000);
        await S.type('.s2 .fl span', '.com', 90);
        S.off('.s2 .fl', 'er'); S.css('.s2 .msg', { opacity: 0 }); S.on('.s2 .fl', 'ok3'); await S.w(600);
        await S.tap('.s3 .fl', { nopress: true });
        const d = '01012345678', e = S.q('.s3 .fl span');
        for (let k = 1; k <= d.length; k++) {
          const v = d.slice(0, k);
          e.innerHTML = v.slice(0, 3) + (k > 3 ? '<b class="mk">-</b>' + v.slice(3, 7) : '') + (k > 7 ? '-' + v.slice(7) : '');
          await S.w(110);
        }
        await S.w(1000); S.hide();
      },
    },
    merged: [
      { id: 'helper-text', ko: '헬퍼 텍스트', part: 'Helper text',
        aka: ['도움말 문구', '보조 텍스트', '가이드 문구', '안내 문구', '힌트 텍스트'],
        find: '칸 아래 작은 회색 글씨 입력 규칙 설명 비밀번호 조건' },
      { id: 'input-mask', ko: '입력 마스크', part: 'Input mask',
        aka: ['자동 하이픈', '자동 포맷', '포맷팅 입력', '마스킹 입력', '형식 입력'],
        find: '전화번호 하이픈 자동 숫자 쉼표 자동 카드번호 띄어쓰기 형식 자동' },
    ],
    demo: {
      html: '<div class="scr wide vm"><div class="ca">' + lab('이메일') + '<div class="fld v1"><span class="tx te"></span><span class="ph">이메일 입력</span></div><div class="msg"></div><div class="hp">로그인할 때 쓰는 주소예요</div></div>' +
        '<div class="cb">' + lab('휴대폰 번호') + '<div class="fld m1"><span class="tx tm"></span><span class="ph">010-0000-0000</span></div>' +
        '<div class="lb l2">송금액</div><div class="fld m2"><span class="tx ta2"></span><span class="ph">0</span><span class="mut wn">원</span></div></div></div>',
      css: BASE + '$ .vm{display:flex;gap:12px}$ .ca,$ .cb{flex:1;min-width:0}$ .l2{margin-top:8px}$ .fld{height:30px;font-size:11px}$ .tx:not(:empty)+.ph{display:none}' +
        '$ .msg:empty{display:none}$ .msg:not(:empty)+.hp{display:none}$ .msg.e{color:var(--red)}$ .msg.g{color:var(--grn)}$ .hp{margin-top:5px;font-size:10px;color:var(--mut)}' +
        '$ .tm,$ .ta2{font-weight:600;font-variant-numeric:tabular-nums}$ .wn{margin-left:auto}',
      init: S => {
        S.fmt = s => s.length < 4 ? s : s.length < 8 ? s.slice(0, 3) + '-' + s.slice(3) : s.slice(0, 3) + '-' + s.slice(3, 7) + '-' + s.slice(7);
      },
      play: async S => {
        await S.tap('.v1');
        S.on('.v1'); S.on('.te', 'caret');
        await S.type('.te', 'hong@mail', 110);
        await S.w(200);
        S.off('.v1'); S.on('.v1', 'err'); S.txt('.msg', '올바른 이메일 형식이 아니에요'); S.on('.msg', 'e');
        await S.w(1300);
        await S.type('.te', '.com', 120);
        S.off('.v1', 'err'); S.on('.v1'); S.off('.msg', 'e'); S.on('.msg', 'g'); S.txt('.msg', '✓ 사용할 수 있는 이메일이에요');
        await S.w(900);
        S.off('.v1'); S.off('.te', 'caret');
        await S.tap('.m1');
        S.on('.m1'); S.on('.tm', 'caret');
        let v = '';
        for (const c of '01012345678') { v += c; S.txt('.tm', S.fmt(v)); await S.w(120); }
        await S.w(400);
        S.off('.m1'); S.off('.tm', 'caret');
        await S.tap('.m2');
        S.on('.m2'); S.on('.ta2', 'caret');
        v = '';
        for (const c of '1500000') { v += c; S.txt('.ta2', Number(v).toLocaleString()); await S.w(130); }
        await S.w(1000);
        S.off('.m2'); S.off('.ta2', 'caret');
        S.hide();
      },
    },
  });

  T(N, {
    id: 'tooltip', ko: '툴팁', en: 'Tooltip / Hover Card',
    ai: 'Tooltip',
    desc: '마우스를 올리면 요소 옆에 뜨는 짧은 설명이나 미리보기 카드',
    aka: ['툴팁·호버 카드', '툴팁', '툴팁 말풍선', '도움말 말풍선', '힌트', '마우스오버 설명'],
    find: '마우스 올리면 설명 말풍선 물음표 아이콘 설명 작은 검은 말풍선 이름에 마우스 올리면 프로필 카드',
    more: '마우스를 올리면 요소 옆에 떠서 그 요소를 설명하거나 미리 보여 주는 작은 상자\n## 사용\n- tooltip: 짧은 설명(예: 아이콘 버튼의 이름, ⓘ 아이콘의 뜻). 글자만\n- hover card: @이름·링크에 마우스를 올리고 잠시 기다리면 프로필 같은 미리보기\n## 효과\n- 화면 정리: 설명을 숨겨 두고 필요할 때만 보여 줌\n- 이동 없이 확인: 페이지를 열지 않고 내용을 미리 봄\n## 구현\n- tooltip은 마우스가 벗어나면 사라짐. 누를 것을 넣지 않음\n- hover card는 0.5초쯤 기다린 뒤 열고, 마우스를 카드로 옮겨도 닫히지 않음\n- 터치 화면에는 hover가 없어 중요한 정보를 넣지 않음\n## 대안\n- [[popover|팝오버]]: 눌러서 열고, 버튼·링크를 넣을 때\n- [[coachmark|코치마크]]: 처음 쓰는 사람에게 먼저 알려 줄 때',
    ask: '수수료 옆에 ⓘ 아이콘을 넣어 줘. 마우스를 올리면 위쪽에 tooltip ‘결제 금액의 3%가 부과돼요’를 보여 줘. 댓글의 @이름에는 hover card를 넣어 줘. 마우스를 0.5초 올리면 프로필 사진, 이름, 소개, ‘팔로우’ 버튼을 보여 줘.',
    rel: ['popover', 'coachmark', 'avatar', 'icon-button'],
    parts: [
      ['.if', 'Trigger icon', '안내 아이콘', .5, 1],
      ['.tt2', 'Tooltip', '툴팁', 1, .5],
      ['.sh', 'Icon button with tooltip', '툴팁이 붙은 아이콘 버튼', .5, 0],
      ['.mt2', 'Hover card trigger', '호버 카드를 여는 글자', .5, 0],
      ['.hc', 'Hover card', '호버 카드', 0, .5],
      ['.hc .btn', 'Action', '행동 버튼', 1, .5],
    ],
    anat: {
      cols: [['툴팁', 'Tooltip', ['.ta', '.tb']], ['호버 카드', 'Hover card', ['.hh']]],
      side: { 2: 't' },
      html: '<div class="sp ta"><div class="tt2">결제 금액의 3%가 부과돼요</div><span class="hstack">수수료 <span class="if">' + I.info + '</span></span></div>' +
        '<div class="sp tb"><span class="sh">' + I.share + '</span><div class="tt3">공유하기</div></div>' +
        '<div class="sp hh"><p class="tx2"><span class="mt2">@이도윤</span> 님 시안 잘 봤어요.</p><div class="hc sf"><div class="between"><span class="av a3">이</span><span class="btn sm2">팔로우</span></div><b>이도윤</b><span class="cap">프로덕트 디자이너 · 서울</span></div></div>',
      css: '$ .ta{display:flex;flex-direction:column;align-items:flex-start}$ .tt2,$ .tt3{position:relative;padding:6px 10px;border-radius:6px;background:#1d2129;color:#fff;font-size:12px;white-space:nowrap}' +
        '$ .tt2{margin:0 0 8px 0}$ .tt2::after{content:"";position:absolute;left:44px;bottom:-4px;width:8px;height:8px;background:#1d2129;transform:rotate(45deg)}$ .if .ic{width:16px;height:16px;color:var(--mut)}' +
        '$ .tb{display:flex;flex-direction:column;align-items:center}$ .sh{width:38px;height:38px;display:grid;place-items:center;border-radius:8px;background:var(--bg2)}$ .sh .ic{width:18px;height:18px}$ .tt3{margin-top:8px}$ .tt3::after{content:"";position:absolute;left:calc(50% - 4px);top:-4px;width:8px;height:8px;background:#1d2129;transform:rotate(45deg)}' +
        '$ .pp{display:flex;flex-direction:column;align-items:flex-end}$ .me2{width:38px;height:38px;display:grid;place-items:center;border-radius:8px;background:var(--bg2)}$ .me2 .ic{width:18px;height:18px}$ .po b{font-size:12.5px}$ .nc{padding-left:23px!important}$ .it2 .ic{color:var(--b)!important}$ .po{position:relative;margin-top:10px;width:190px;padding:12px}$ .po::before{content:"";position:absolute;right:12px;top:-6px;width:10px;height:10px;background:#fff;border-left:1px solid #d1d6db;border-top:1px solid #d1d6db;transform:rotate(45deg)}' +
        '$ .po .av{width:30px;height:30px}$ .dv{display:block;height:1px;background:var(--ln);margin:8px 0 4px}$ .it2{display:flex;align-items:center;gap:8px;padding:6px 0}$ .it2 .ic{width:15px;height:15px;color:var(--mut)}$ .lo{color:var(--red)}' +
        '$ .hh{width:220px}$ .tx2{margin:0 0 6px}$ .mt2{color:var(--b);font-weight:600;text-decoration:underline;text-underline-offset:2px}$ .hc{display:flex;flex-direction:column;gap:2px;padding:12px;width:200px}$ .hc .between{margin-bottom:6px}$ .tt2,$ .tt3,$ .po,$ .hc{transition:opacity .18s}$ .hz{opacity:0}',
      // 마우스를 올리면 툴팁과 호버 카드가 뜨고, 누르면 팝오버가 열린다. 떠나면 사라진다
      mouse: true,
      play: async S => {
        for (const [tr, tip, tap] of [['.if', '.tt2'], ['.sh', '.tt3'], ['.mt2', '.hc']]) {
          S.on(tip, 'hz'); await S.w(250);
          if (tap) await S.tap(tr); else { await S.to(tr); await S.w(tip === '.hc' ? 450 : 150); }
          S.off(tip, 'hz'); await S.w(900);
        }
        S.hide(); await S.w(600);
      },
    },
    merged: [
      { id: 'hover-card', ko: '호버 카드', part: 'Hover card', en: 'Hover card',
        aka: ['프로필 미리보기', '링크 미리보기', '미리보기 카드', 'Preview Card', 'Profile Card'],
        find: '이름에 마우스 올리면 프로필 카드 뜸 링크 미리보기 사진 팔로우 버튼 작은 카드' },
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="height:184px"><div class="between"><b>주문서</b><span class="av a5 me2">홍</span></div>' +
        '<div class="between mt12"><span class="hstack">수수료 <span class="if">' + I.info + '</span></span><b>1,500원</b></div><div class="between mt4"><span>총 결제 금액</span><b>51,500원</b></div>' +
        '<div class="cm"><span class="av a2">김</span><p class="tx2"><span class="mn">@이도윤</span> 님 주소 확인 부탁해요.</p></div>' +
        '<div class="tt2">결제 금액의 3%가 부과돼요</div>' +
        '<div class="hc"><div class="between"><span class="av a3">이</span><span class="btn sm2">팔로우</span></div><b>이도윤</b><span>프로덕트 디자이너 · 서울</span></div></div>',
      css: '$ .if{color:var(--mut);display:grid;place-items:center}$ .if .ic{width:14px;height:14px}$ .me2{width:28px;height:28px;transition:box-shadow .2s}$ .me2.on{box-shadow:0 0 0 3px var(--b2)}' +
        '$ .cm{display:flex;gap:8px;align-items:center;margin-top:14px;padding-top:10px;border-top:1px solid var(--ln)}$ .cm .av{width:22px;height:22px;font-size:9px;flex:none}$ .tx2{font-size:11px;margin:0}$ .mn{color:var(--b);font-weight:700;border-radius:3px;transition:background .15s}$ .mn.on{background:var(--b2)}' +
        '$ .tt2{position:absolute;background:#2b3038;color:#fff;font-size:10px;font-weight:600;padding:5px 8px;border-radius:7px;white-space:nowrap;opacity:0;transform:translateY(4px);transition:all .15s;pointer-events:none;z-index:4}' +
        '$ .tt2::after{content:"";position:absolute;left:50%;bottom:-4px;margin-left:-4px;border:4px solid transparent;border-bottom:0;border-top-color:#2b3038}$ .tt2.on{opacity:1;transform:none}' +
        '$ .po{position:absolute;right:10px;top:50px;width:130px;background:#fff;border-radius:11px;padding:9px;box-shadow:0 10px 26px rgba(0,0,0,.16),0 0 0 1px rgba(0,0,0,.05);z-index:4;opacity:0;transform:translateY(-6px);transition:all .2s;font-size:11px}' +
        '$ .po.on{opacity:1;transform:none}$ .po::before{content:"";position:absolute;right:14px;top:-5px;width:10px;height:10px;background:#fff;transform:rotate(45deg);box-shadow:-1px -1px 0 rgba(0,0,0,.05)}' +
        '$ .ln2{height:1px;background:var(--ln);margin:8px 0 4px}$ .it2{display:flex;gap:6px;align-items:center;padding:5px 2px;font-weight:600}$ .it2 .ic{width:13px;height:13px;color:var(--mut)}$ .lo{color:var(--red)}' +
        '$ .hc{position:absolute;left:44px;width:170px;padding:10px;border-radius:12px;background:#fff;box-shadow:0 8px 24px rgba(20,30,60,.18);display:flex;flex-direction:column;gap:2px;opacity:0;transform:translateY(4px);transition:all .18s;pointer-events:none;z-index:4}$ .hc.on{opacity:1;transform:none;pointer-events:auto}' +
        '$ .hc b{font-size:12px;margin-top:6px}$ .hc>span{font-size:10px;color:var(--mut)}',
      init: S => {
        const o = S.pt('.scr', 0, 0);
        const p = S.pt('.if', .5, 0), t = S.q('.tt2');
        t.style.left = Math.max(6, p.x - o.x - t.offsetWidth / 2) + 'px'; t.style.top = (p.y - o.y - t.offsetHeight - 8) + 'px';
        const m = S.pt('.mn', 0, 0), h = S.q('.hc');
        h.style.top = (m.y - o.y - h.offsetHeight - 6) + 'px';
      },
      play: async S => {
        await S.to('.if'); S.on('.tt2'); await S.w(1300);
        S.off('.tt2');
        await S.to('.mn'); S.on('.mn');
        await S.w(550); S.on('.hc');
        await S.w(500);
        await S.to('.hc .btn', { d: 600 });
        await S.w(900);
        await S.toXY(300, 40, 500); S.off('.hc'); S.off('.mn');
        await S.w(400); S.hide();
      },
    },
  });

  T(N, {
    id: 'popover', ko: '팝오버', en: 'Popover',
    desc: '누른 요소 옆에 뜨는, 버튼과 링크를 담은 작은 패널',
    aka: ['팝오버 메뉴', '말풍선 팝업', '플라이아웃', 'Flyout'],
    find: '누르면 옆에 뜨는 작은 창 꼬리 달린 박스 말풍선 패널',
    more: '요소를 누르면 그 옆에 떠서, 버튼·링크·짧은 설정을 담는 작은 패널\n## 사용\n- 작은 설정이나 선택을 그 자리에서 바로 할 때(예: 정렬 방식, 내 계정 요약)\n- 설명에 링크나 버튼이 들어가야 할 때\n## 효과\n- 맥락 유지: [[modal|모달]]과 달리 뒤 화면을 막지 않아 하던 일이 보임\n- 위치 연결: 꼬리(arrow)로 어느 요소에서 나왔는지 알림\n## 구현\n- 누르면 열리고, 바깥을 누르거나 Esc로 닫힘\n- 화면 끝에 닿으면 반대쪽으로 뒤집어 띄움\n## 대안\n- [[tooltip|툴팁]]: 마우스를 올리면 보이는 짧은 설명\n- [[dropdown-menu|드롭다운 메뉴]]: 명령 목록만 담을 때',
    ask: '필터 아이콘을 누르면 아래에 popover를 열어 줘. 안에 정렬 방식(최신순, 인기순, 가격 낮은 순)을 넣고, 바깥을 누르면 닫아 줘.',
    rel: ['tooltip', 'dropdown-menu', 'modal', 'account-menu'],
    parts: [
      ['.me2', 'Popover trigger', '팝오버를 여는 버튼', .5, 0],
      ['.po', 'Popover', '팝오버', 0, .5],
    ],
    anat: {
      html: '<div class="sp pp"><span class="me2">' + I.sliders + '</span><div class="po sf"><b>정렬</b><i class="dv"></i><span class="it2">' + I.check + '최신순</span><span class="it2 nc">인기순</span><span class="it2 nc">가격 낮은 순</span></div></div>',
      css: '$ .pp{display:flex;flex-direction:column;align-items:flex-end}$ .me2{width:38px;height:38px;display:grid;place-items:center;border-radius:8px;background:var(--bg2)}$ .me2 .ic{width:18px;height:18px}$ .po b{font-size:12.5px}$ .nc{padding-left:23px!important}$ .it2 .ic{color:var(--b)!important}$ .po{position:relative;margin-top:10px;width:190px;padding:12px;transition:opacity .18s}$ .po::before{content:"";position:absolute;right:12px;top:-6px;width:10px;height:10px;background:#fff;border-left:1px solid #d1d6db;border-top:1px solid #d1d6db;transform:rotate(45deg)}' +
        '$ .dv{display:block;height:1px;background:var(--ln);margin:8px 0 4px}$ .it2{display:flex;align-items:center;gap:8px;padding:6px 0}$ .it2 .ic{width:15px;height:15px;color:var(--mut)}$ .hz{opacity:0}',
      play: async S => {
        S.on('.po', 'hz'); await S.w(300);
        await S.tap('.me2'); S.off('.po', 'hz'); await S.w(1600);
        S.hide(); await S.w(500);
      },
    },
    demo: {
      html: '<div class="scr wide" style="height:184px"><div class="between"><b>주문서</b><span class="av a5 me2">홍</span></div>' +
        '<div class="between mt12"><span>상품 금액</span><b>50,000원</b></div><div class="between mt4"><span>총 결제 금액</span><b>51,500원</b></div>' +
        '<div class="po"><div class="hstack"><span class="av a5" style="width:26px;height:26px">홍</span><div><b>홍길동</b><div class="sm mut">내 계정</div></div></div><div class="ln2"></div><span class="it2">' + I.sliders + '설정</span><span class="it2 lo">로그아웃</span></div></div>',
      css: '$ .me2{width:28px;height:28px;transition:box-shadow .2s}$ .me2.on{box-shadow:0 0 0 3px var(--b2)}' +
        '$ .po{position:absolute;right:10px;top:50px;width:130px;background:#fff;border-radius:11px;padding:9px;box-shadow:0 10px 26px rgba(0,0,0,.16),0 0 0 1px rgba(0,0,0,.05);z-index:4;opacity:0;transform:translateY(-6px);transition:all .2s;font-size:11px}' +
        '$ .po.on{opacity:1;transform:none}$ .po::before{content:"";position:absolute;right:14px;top:-5px;width:10px;height:10px;background:#fff;transform:rotate(45deg);box-shadow:-1px -1px 0 rgba(0,0,0,.05)}' +
        '$ .ln2{height:1px;background:var(--ln);margin:8px 0 4px}$ .it2{display:flex;gap:6px;align-items:center;padding:5px 2px;font-weight:600}$ .it2 .ic{width:13px;height:13px;color:var(--mut)}$ .lo{color:var(--red)}',
      play: async S => {
        await S.w(400);
        await S.tap('.me2'); S.on('.me2'); S.on('.po');
        await S.w(1600);
        await S.tap('.scr', { x: .3, y: .7, nopress: true });
        S.off('.po'); S.off('.me2');
        await S.w(500); S.hide();
      },
    },
  });

  T(N, {
    id: 'coachmark', ko: '코치마크', en: 'Coach Mark',
    ai: 'Coach mark',
    desc: '처음 쓰는 사람에게 기능 위치를 강조해 알려 주는 안내',
    aka: ['온보딩 툴팁', '가이드 오버레이', '스포트라이트', '기능 안내', '튜토리얼 툴팁', 'Product Tour'],
    find: '처음 들어가면 나오는 사용법 안내 기능 강조 동그라미 화면 어둡고 한 부분만 밝게',
    more: '처음 쓰는 사람에게 기능의 위치를 알려 주려고, 화면을 어둡게 덮고 알려 줄 요소만 밝게 보여 주는 안내\n## 사용\n- 새 기능을 내놓았을 때, 처음 들어온 사람에게\n- 여러 단계로 이어지면 product tour\n## 효과\n- 주의 집중: 주변을 어둡게 해 한 곳만 보게 함(spotlight)\n- 학습: 실제 화면 위에서 위치를 알려 줘 기억하기 쉬움\n## 구현\n- 밝은 구멍(spotlight), 설명 말풍선, ‘1 / 3’ 단계 수, ‘다음’ 버튼\n- 언제든 건너뛰게 함. 단계가 많으면 끝까지 보지 않음\n## 대안\n- [[tooltip|툴팁]]: 사용자가 원할 때만 볼 설명\n- [[onboarding|온보딩]]: 앱을 쓰기 전에 몇 장으로 소개',
    ask: '앱을 처음 열면 하단 ‘기록하기’ 버튼에 coach mark를 보여 줘. ‘다음’을 누르면 검색 버튼 안내로 넘어가게 해 줘.',
    rel: ['tooltip', 'onboarding', 'modal'],
    parts: [
      ['.spot', 'Spotlight', '강조 구멍', 1, .5],
      ['.cm2', 'Coach mark', '안내 말풍선', 0, .3],
      ['.cmn', 'Step count', '단계 표시', 0, .5],
      ['.nx2', 'Next button', '다음 버튼', 1, .5],
    ],
    anat: {
      html: '<div class="sp fr"><div class="cm2"><b>여기서 기록을 추가해요</b><div class="between mt8"><span class="cap cmn">1/2</span><span class="nx2">다음</span></div></div><span class="spot">' + I.plus + '</span></div>',
      css: '$ .fr{width:230px;height:200px;border-radius:10px;overflow:hidden;background:#fff}' +
        '$ .spot{position:absolute;right:22px;bottom:22px;width:48px;height:48px;border-radius:50%;background:var(--b);color:#fff;display:grid;place-items:center;box-shadow:0 0 0 6px #fff,0 0 0 400px rgba(25,31,40,.55)}$ .spot .ic{width:22px;height:22px}' +
        '$ .cm2{position:absolute;left:16px;top:30px;width:170px;padding:12px;border-radius:10px;background:#fff;z-index:1}$ .cm2::after{content:"";position:absolute;right:26px;bottom:-6px;width:12px;height:12px;background:#fff;transform:rotate(45deg)}' +
        '$ .nx2{padding:4px 10px;border-radius:6px;background:var(--b);color:#fff;font-weight:700;font-size:12px}',
    },
    demo: {
      html: '<div class="phone"><div class="hd3"><b>가계부</b><span class="sr">' + I.search + '</span></div><div class="pg">' + H.rows([['점심 식사', '-9,000원', 'c1'], ['월급', '+3,200,000원', 'c2']]) + '</div><span class="ad">' + I.plus + '</span><i class="spot"></i><div class="cm2"><b class="cmt">여기서 기록을 추가해요</b><div class="between mt4"><span class="sm mut cmn">1/2</span><span class="nx2">다음</span></div></div></div>',
      css: '$ .hd3{display:flex;justify-content:space-between;align-items:center;padding:16px 10px 6px}$ .sr{width:26px;height:26px;display:grid;place-items:center}$ .sr .ic{width:15px;height:15px}' +
        '$ .pg{padding:0 8px}$ .row{padding:5px 6px}$ .th{width:22px;height:22px}' +
        '$ .ad{position:absolute;right:12px;bottom:12px;width:34px;height:34px;border-radius:50%;background:var(--b);color:#fff;display:grid;place-items:center}' +
        '$ .spot{position:absolute;width:46px;height:46px;border-radius:50%;box-shadow:0 0 0 400px rgba(0,0,0,.6);opacity:0;transition:all .4s cubic-bezier(.3,.8,.3,1);z-index:5;pointer-events:none}$ .spot.on{opacity:1}' +
        '$ .cm2{position:absolute;left:10px;right:10px;background:#fff;border-radius:10px;padding:8px;z-index:6;font-size:10px;opacity:0;transition:all .35s}$ .cm2.on{opacity:1}' +
        '$ .nx2{background:var(--b);color:#fff;font-weight:700;border-radius:6px;padding:3px 8px;font-size:9.5px;transition:transform .12s}',
      play: async S => {
        const spotTo = (sel, d) => { const p = S.pt(sel), o = S.pt('.phone', 0, 0), ph = S.q('.phone'); p.x -= o.x + ph.clientLeft; p.y -= o.y + ph.clientTop; S.css('.spot', { left: p.x - (d / 2) + 'px', top: p.y - (d / 2) + 'px', width: d + 'px', height: d + 'px' }); };
        spotTo('.ad', 46);
        S.css('.cm2', { top: '86px' });
        await S.w(400);
        S.on('.spot'); S.on('.cm2');
        await S.w(1400);
        await S.tap('.nx2');
        spotTo('.sr', 36);
        S.css('.cm2', { top: '52px' });
        S.txt('.cmt', '지출 내역을 검색할 수 있어요'); S.txt('.cmn', '2/2'); S.txt('.nx2', '완료');
        await S.w(1400);
        await S.tap('.nx2');
        S.off('.spot'); S.off('.cm2');
        await S.w(500); S.hide();
      },
    },
  });

  T(N, {
    id: 'badge', ko: '뱃지', en: 'Badge',
    ai: 'Notification badge',
    desc: '아이콘이나 항목 옆에 붙어 새 소식을 알리는 작은 숫자나 점',
    aka: ['배지', '카운트 뱃지', '알림 숫자', '닷', '레드닷', 'Notification Badge', 'Count badge', 'Notification dot'],
    find: '숫자 빨간 동그라미 알림 개수 아이콘 위 숫자 안 읽은 개수',
    more: '아이콘 오른쪽 위에 붙어, 확인하지 않은 새 소식이 있음을 알리는 작은 표시\n## 사용\n- notification badge(숫자): 개수가 중요할 때(예: 안 읽은 메시지 3개)\n- notification dot(점): 개수는 중요하지 않을 때. 한국 업계 이름 ‘레드닷’\n- ‘N’ 뱃지: 새로 생긴 항목\n## 효과\n- 확인 유도: 빨간 표시가 눈에 띄어 들어가 보게 함\n- 화면 절약: 숫자 하나로 상태를 알림\n## 구현\n- 숫자가 크면 ‘99+’\n- 사용자가 확인하면 없앰. 계속 남으면 무시하게 됨\n## 대안\n- [[tag|태그]]: 상태나 분류를 글자로 붙일 때',
    ask: '하단 탭의 알림 아이콘에 notification badge를 달아 줘. 안 읽은 알림 개수를 보여 줘. 99개가 넘으면 ‘99+’로 보여 줘.',
    rel: ['tag', 'tab-bar', 'avatar'],
    parts: [
      ['.n', 'Notification badge', '숫자 뱃지', .5, 0],
      ['.dot', 'Notification dot', '닷', 1, .5],
      ['.nn', 'New badge (N)', 'N 표시', 1, .5],
    ],
    anat: {
      cols: [['뱃지', 'Notification badge', ['.s1', '.s3']], ['닷', 'Notification dot', ['.s2']]],
      html: '<div class="sp s1"><span class="b1">' + I.bell + '<i class="bdg n">2</i></span></div>' +
        '<div class="sp ls sf s3"><div class="it">' + I.box + '<span class="grow">이벤트</span><i class="nn">N</i></div></div>' +
        '<div class="sp ls sf s2"><div class="it">' + I.bell + '<span class="grow">공지사항</span><i class="dot"></i></div></div>',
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
