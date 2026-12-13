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
    id: 'validation', ko: '인라인 오류', en: 'Inline Error / Inline Validation / Input Mask',
    ai: 'Inline error message',
    desc: '입력값의 형식을 맞추고, 틀리면 칸 아래에 빨간 안내를 보여 줌',
    aka: ['입력값 검사', '유효성 검사·입력 마스크', '유효성 검사', 'Input validation', '유효성 검사 메시지', '에러 메시지', '인라인 에러', '밸리데이션', '경고 문구', '오류 표시', '형식 검사'],
    find: '빨간 글씨 빨간 테두리 잘못 입력 형식 오류 입력 에러 표시',
    more: '입력값이 규칙에 맞지 않을 때, 그 칸 바로 아래에 무엇이 틀렸는지 보여 주는 문구\n## 사용\n- 형식이 정해진 칸(예: 이메일, 전화번호, 비밀번호)\n- 칸을 떠날 때(blur) 검사. 치는 동안 바로 빨간색을 띄우면 불안감을 줌\n## 효과\n- 빠른 수정: 제출한 뒤가 아니라 그 자리에서 고침\n- 위치 파악: 어느 칸이 틀렸는지 찾지 않아도 됨\n## 구현\n- 칸 테두리를 빨갛게, 아래에 오류 문구. 맞으면 초록 체크\n- helper text: 칸 아래 작은 도움말. 오류가 나면 그 자리를 오류 문구가 대신함\n- input mask: 입력하는 동안 형식을 자동으로 맞춤(예: 010-1234-5678, 1,000,000)\n## 대안\n- [[banner|배너]]: 폼 전체에 관한 오류\n- [[shake|흔들림 피드백]]: 틀렸음을 움직임으로 함께 알릴 때',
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
        '<div class="s2"><span class="lb">이메일</span><div class="fl er"><span>user@example</span></div><span class="msg">올바른 이메일 형식이 아니에요</span></div></div>' +
        '<div class="sp s3"><span class="lb">휴대폰 번호</span><div class="fl"><span>010<b class="mk">-</b>1234-5678</span></div></div>',
      css: '$ .sp{width:180px}$ .s2{margin-top:18px}$ .er{border:1.5px solid var(--red)}$ .msg{display:block;margin-top:6px;font-size:11.5px;color:var(--red)}$ .mk{font-weight:400}$ .msg{transition:opacity .2s}$ .ok3{border:1.5px solid var(--grn)}',
      // 틀린 형식을 치면 빨간 오류 문구가 뜨고, 고치면 사라진다. 휴대폰 번호는 숫자만 쳐도 줄표가 저절로 들어간다
      init: S => { S.off('.s2 .fl', 'er'); S.txt('.s2 .fl span', ''); S.css('.s2 .msg', { opacity: 0 }); S.txt('.s3 .fl span', ''); },
      play: async S => {
        await S.tap('.s2 .fl', { nopress: true });
        await S.type('.s2 .fl span', 'user@example', 70);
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
        await S.type('.te', 'user@mail', 110);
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
    id: 'push-notification', ko: '푸시 알림', en: 'Push Notification / Heads-up',
    ai: 'Push notification',
    desc: '앱을 안 보고 있어도 화면 위에서 내려오는 알림',
    aka: ['헤드업 알림', '알림 배너(OS)', '노티', '노티피케이션', '인앱 알림'],
    find: '위에서 내려오는 알림 휴대폰 알림 카톡 오듯 상단 알림 배너',
    more: '앱을 보고 있지 않아도 서버가 보내 휴대폰 화면 위에 내려오는 알림\n## 사용\n- 메시지, 배송 상태, 예약 알림처럼 사용자가 지금 알아야 할 일\n## 효과\n- 재방문: 앱 밖에 있는 사용자를 다시 부름\n- 단점: 너무 자주 보내면 알림을 끔\n## 구현\n- 운영체제 허락이 필요 → 권한 요청\n- 앱 안에서 비슷하게 띄우면 in-app notification\n## 대안\n- [[toast|토스트]], [[banner|배너]]: 앱 안의 알림\n- [[badge|뱃지]]: 조용히 개수만',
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
    id: 'success-check', ko: '완료 표시', en: 'Success Checkmark / Confetti',
    ai: 'Success feedback',
    desc: '끝났을 때 체크 표시가 그려지거나 색종이가 터짐',
    aka: ['완료 애니메이션·컨페티', '완료 애니메이션', '성공 화면', '완료 화면', '체크 애니메이션', '컨펌 화면'],
    find: '체크 표시 그려짐 완료 화면 성공 초록 체크 결제 완료 동그라미 체크 색종이 터짐 축하 폭죽',
    more: '작업이 성공적으로 끝났음을 움직임으로 알리는 표시\n## 사용\n- success checkmark: 주문, 송금, 제출 완료 화면\n- confetti: 목표 달성, 첫 구매처럼 특별한 순간\n## 효과\n- 안심: 작업이 확실히 끝났음을 앎\n- 성취감: confetti로 축하 분위기\n## 구현\n- 체크 표시가 선으로 그려짐\n- 아래에 다음 행동 버튼\n- confetti는 자주 쓰면 의미가 약해짐\n## 대안\n- [[toast|토스트]]: 작은 작업의 결과',
    rel: ['toast', 'count-up'],
    parts: [
      ['.s1 .ck', 'Success checkmark', '체크 표시', 1, .5],
      ['.s1 .btn', 'Next action', '다음 행동 버튼', 1, .5],
      ['.s2 .pc:nth-child(3)', 'Confetti', '컨페티', .5, 0],
    ],
    anat: {
      cols: [['체크 애니메이션', 'Success checkmark', ['.s1']], ['컨페티', 'Confetti', ['.s2']]],
      side: { 0: 'r', 2: 't' },
      html: '<div class="sp s1"><svg class="ck" viewBox="0 0 52 52"><circle cx="26" cy="26" r="23"/><path d="M15 27l7 7 15-16"/></svg><b>결제를 완료했어요</b><span class="cap">결제 금액 50,000원</span><span class="btn">확인</span></div>' +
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
      html: '<div class="scr" style="text-align:center;overflow:visible;height:120px"><div class="v1"><svg class="ck" viewBox="0 0 52 52"><circle cx="26" cy="26" r="23"/><path d="M15 27l7 7 15-16"/></svg><div class="t1 mt8 tt">결제를 완료했어요</div><div class="t2">결제 금액 50,000원</div></div>' +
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
    more: '보여 줄 내용이 없을 때, 빈 화면 대신 보여 주는 안내 화면\n## 사용\n- 아직 데이터가 없을 때(첫 사용), 검색 결과가 없을 때, 모두 처리했을 때\n## 효과\n- 오해 방지: 오류가 아니라 비어 있을 뿐임을 알림\n- 다음 행동: 무엇을 하면 채워지는지 버튼으로 안내\n## 구현\n- 아이콘이나 그림, 안내 문구, 행동 버튼\n## 대안\n- [[error-state|에러 화면]]: 불러오기에 실패했을 때\n- [[skeleton|스켈레톤]]: 아직 불러오는 중일 때',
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
    more: '불러오기에 실패했을 때 무엇이 잘못됐는지 알리고 다시 시도하게 하는 화면\n## 사용\n- 네트워크 오류, 서버 오류, 없는 주소(404 page)\n## 효과\n- 불안 해소: 쉬운 말로 무슨 일인지 알림\n- 복구: ‘다시 시도’ 버튼으로 바로 해결\n## 구현\n- 그림, 쉬운 오류 문구(오류 코드는 작게), 다시 시도 버튼\n## 대안\n- [[empty-state|빈 상태]]: 오류가 아니라 내용이 없을 때\n- [[banner|배너]]: 화면 일부만 실패했을 때',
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
    id: 'shake', ko: '흔들림 피드백', en: 'Shake Animation (Error)',
    ai: 'Shake animation',
    desc: '틀렸을 때 입력칸이 좌우로 부르르 떨리는 반응',
    aka: ['셰이크', '흔들기', '도리도리 애니메이션', '오류 진동'],
    find: '비밀번호 틀리면 흔들림 좌우로 떨림 부르르 고개 젓기 에러',
    more: '틀렸을 때 요소가 좌우로 떨리는 반응\n## 사용\n- 비밀번호·인증번호가 틀렸을 때\n## 효과\n- 즉시 인지: 고개를 젓는 동작처럼 ‘아니’라는 뜻이 바로 전달됨\n## 구현\n- 빨간 테두리, 오류 문구와 함께 → [[validation|인라인 오류]]\n- 휴대폰에서는 짧은 진동\n- 0.3~0.5초, 3~4번\n## 대안\n- [[validation|인라인 오류]]만: 움직임이 과할 때',
    rel: ['validation', 'otp'],
    demo: {
      html: '<div class="scr" style="text-align:center"><div class="t3 tt">비밀번호를 입력하세요</div><div class="pd"><i></i><i></i><i></i><i></i></div></div>',
      css: '$ .pd{display:flex;justify-content:center;gap:12px;margin-top:14px}$ .pd i{width:14px;height:14px;border-radius:50%;box-shadow:inset 0 0 0 2px #c4cad1;transition:all .1s}$ .pd i.on{background:var(--ink);box-shadow:none}' +
        '$ .pd.err i{background:var(--red)}$ .pd.sh{animation:sh .45s}@keyframes sh{15%,55%{transform:translateX(-9px)}35%,75%{transform:translateX(9px)}90%{transform:translateX(-3px)}}$ .tt.err{color:var(--red)}',
      play: async S => {
        for (const d of S.qa('.pd i')) { d.classList.add('on'); await S.w(220); }
        S.on('.pd', 'err'); S.on('.pd', 'sh'); S.on('.tt', 'err'); S.txt('.tt', '비밀번호가 틀렸어요');
        await S.w(700);
        S.off('.pd', 'sh'); S.off('.pd', 'err'); S.off('.pd i');
        await S.w(900);
        S.off('.tt', 'err'); S.txt('.tt', '비밀번호를 입력하세요');
      },
    },
  });
})();
