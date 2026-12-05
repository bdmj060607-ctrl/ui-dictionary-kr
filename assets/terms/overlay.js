/* 팝업·오버레이 */
(function () {
  const N = 'overlay';

  T(N, {
    id: 'modal', ko: '모달', en: 'Modal / Dialog',
    ai: 'Modal dialog',
    desc: '화면 가운데 떠서 닫기 전까지 뒤를 막는 창',
    aka: ['모달 창', '팝업', '다이얼로그', '대화상자', '모달 팝업'],
    find: '가운데 뜨는 창 팝업창 뒤가 어두워지는 창 닫아야 하는 창',
    more: '화면 가운데에 뜨는 창이에요. 창이 떠 있는 동안 뒤 화면을 쓸 수 없어요. 뒤 화면은 backdrop으로 어둡게 덮어요. backdrop은 반투명 검정 막이에요. Material Design에서는 scrim이라고 하고, 한국 업계에서는 ‘딤’이라고 불러요. X, 바깥 영역, Esc 키로 닫아요. 한국에서는 modal dialog를 흔히 ‘팝업’이라고 불러요. 되돌리기 어려운 행동 직전에 확인을 받는 작은 창은 confirmation dialog(alert dialog)라고 해요. 짧은 제목, 설명, ‘취소/확인’ 버튼만 있고, 위험한 행동의 버튼은 빨간색으로 강조해요. 페이지에 들어오자마자 뜨는 공지·이벤트 창은 promotional popup이에요. 아래에 ‘오늘 하루 보지 않기 | 닫기’가 있는 형태가 많아요. 한국 업계에서는 ‘레이어 팝업’이라고 불러요.',
    ask: '‘쿠폰 받기’를 누르면 화면 가운데에 modal dialog를 열어 쿠폰 내용을 보여 줘. 뒤 화면은 backdrop으로 어둡게 덮어 줘. 바깥을 누르면 닫히게 해 줘. 게시물 삭제 버튼에는 confirmation dialog를 열어 취소(회색)와 삭제(빨간색) 버튼을 보여 줘.',
    rel: ['bottom-sheet', 'side-sheet', 'blur', 'banner'],
    parts: [
      ['.m1 .md', 'Modal dialog', '가운데 창', 1, .62],
      ['.m1 .xx', 'Close button', '닫기 버튼', .5, 0],
      ['.m1 .ok', 'Primary action', '주요 버튼', .5, 1],
      ['.m1', 'Backdrop', '어두운 배경', 0, .15],
      ['.al', 'Confirmation dialog', '얼럿 (확인 창)', 0, .3],
      ['.al .d', 'Destructive button', '위험한 동작 버튼', .5, 1],
      ['.lp', 'Promotional popup', '레이어 팝업', 1, .35],
      ['.td2', 'Don\'t show today', '오늘 하루 보지 않기', .5, 1],
    ],
    anat: {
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
        '$ .ft{display:flex;font-size:10.5px;background:#1d2129;color:#fff}$ .ft span{flex:1;text-align:center;padding:9px 0}$ .td2{border-right:1px solid rgba(255,255,255,.2);white-space:nowrap}',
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
      live: S => {
        S.q('.dim').style.pointerEvents = 'auto';
        const close = () => { S.off('.md'); S.off('.al'); S.off('.lp'); S.off('.dim'); };
        S.onTap('.cp2', () => { S.on('.dim'); S.on('.md'); });
        S.onTap('.del', () => { S.on('.dim'); S.on('.al'); });
        S.onTap('.xx, .ok, .dim, .bt span, .ft span', close);
        S.on('.dim'); S.on('.lp');
      },
    },
  });

  T(N, {
    id: 'bottom-sheet', ko: '바텀 시트', en: 'Bottom Sheet',
    ai: 'Bottom sheet',
    desc: '화면 아래에서 올라오는 패널',
    aka: ['하단 시트', '바텀 팝업', '하단 팝업', '드로어(하단)', '슬라이드 업 패널'],
    find: '아래에서 올라오는 창 밑에서 올라오는 팝업 하단에서 슬라이드 위로 올라오는 패널 손잡이',
    more: '화면 아래에서 올라오는 패널이에요. 위쪽 가운데의 짧은 막대(grab handle)를 끌어 더 펼치거나 닫아요. 모바일에서 옵션 선택과 필터에 많이 써요. 행동 목록만 담고 맨 아래에 따로 떨어진 ‘취소’ 버튼이 있으면 action sheet라고 해요. iOS에서 자주 보여요.',
    ask: '‘옵션 선택’을 누르면 화면 아래에서 bottom sheet를 올려 줘. 위쪽에 grab handle을 넣어 줘. 아래로 끌어내리면 닫히게 해 줘.',
    rel: ['modal', 'side-sheet', 'kebab'],
    parts: [
      ['.s1 .hd2', 'Drag handle', '끌기 손잡이', .5, 0],
      ['.s1 .bs', 'Bottom sheet', '아래 시트', 1, .5],
      ['.s1 .dm2', 'Backdrop', '어두운 배경', 0, .15],
      ['.as2 .gp', 'Action sheet', '액션 시트', 1, .5],
      ['.cn', 'Cancel button', '취소 버튼', 1, .5],
    ],
    anat: {
      side: { 0: 't' },
      html: '<div class="sp s1 vp"><div class="pg">' + [90,70,85,60].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div><i class="dm2"></i><div class="bs"><i class="hd2"></i><b>사이즈</b><div class="hstack mt4"><span class="chip">S</span><span class="chip on">M</span><span class="chip">L</span></div><span class="btn full mt8">담기</span></div></div>' +
        '<div class="sp s2 vp"><div class="pg">' + [90,70,85,60].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div><i class="dm2"></i><div class="as2"><div class="gp"><span>공유하기</span><span>찜하기</span><span class="rd">신고하기</span></div><div class="gp cn"><span>취소</span></div></div></div>',
      css: '$ .vp{width:170px;height:220px}$ .pg{padding-top:12px}$ .bs{position:absolute;left:0;right:0;bottom:0;padding:18px 12px 12px;background:#fff;border-radius:14px 14px 0 0}' +
        '$ .hd2{position:absolute;left:calc(50% - 16px);top:6px;width:32px;height:4px;border-radius:2px;background:#c4cad1}$ .btn{height:32px;border-radius:8px}' +
        '$ .as2{position:absolute;left:8px;right:8px;bottom:8px;display:flex;flex-direction:column;gap:6px}$ .gp{background:#fff;border-radius:10px;overflow:hidden}' +
        '$ .gp span{display:block;text-align:center;padding:8px 0;font-size:12px;color:var(--b)}$ .gp span+span{border-top:1px solid var(--ln)}$ .gp .rd{color:var(--red)}$ .cn span{font-weight:700}',
    },
    merged: [
      { id: 'action-sheet', ko: '액션 시트', part: 'Action sheet',
        aka: ['옵션 시트', '선택 시트', '공유 시트', 'iOS 액션 시트'],
        find: '아래에서 올라오는 메뉴 목록 취소 버튼 사진 찍기 앨범에서 선택' },
    ],
    demo: {
      html: '<div class="phone"><div class="pg"><div class="th c5" style="width:100%;height:64px"></div><div class="between mt8"><span class="t3">울 코트</span><span class="mo2">' + I.moreH + '</span></div><div class="sm mut">129,000원</div><button class="btn full mt8 op2">옵션 선택</button></div><div class="dim"></div><div class="bs"><i class="hd2"></i><div class="t3">사이즈</div><div class="hstack mt4"><span class="chip">S</span><span class="chip on">M</span><span class="chip">L</span></div><div class="t3 mt8">색상</div><div class="hstack mt4"><span class="chip on">차콜</span><span class="chip">베이지</span></div><button class="btn full mt8" style="height:28px">담기</button></div>' +
        '<div class="as2"><div class="gp"><span>공유하기</span><span>찜하기</span><span class="rd">신고하기</span></div><div class="gp cn"><span>취소</span></div></div></div>',
      css: '$ .pg{padding:16px 10px}$ .op2{height:28px}' +
        '$ .bs{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:16px 16px 0 0;padding:6px 10px 10px;z-index:6;transform:translateY(105%);transition:transform .35s cubic-bezier(.3,.8,.3,1)}$ .bs.on{transform:none}$ .bs.drag{transition:none}' +
        '$ .hd2{display:block;width:30px;height:4px;border-radius:2px;background:#d1d6db;margin:0 auto 8px}$ .chip{height:22px;font-size:10px}' +
        '$ .mo2{width:20px;height:20px;display:grid;place-items:center;color:#4e5968}$ .mo2 .ic{width:14px;height:14px}' +
        '$ .as2{position:absolute;left:6px;right:6px;bottom:6px;z-index:6;transform:translateY(110%);transition:transform .3s cubic-bezier(.3,.8,.3,1)}$ .as2.on{transform:none}' +
        '$ .gp{background:rgba(255,255,255,.96);border-radius:11px;overflow:hidden}$ .gp span{display:block;text-align:center;padding:7px 0;font-size:10.5px;color:var(--b);border-top:1px solid var(--ln);transition:background .15s}$ .gp span:first-child{border:0}' +
        '$ .rd{color:var(--red) !important}$ .cn{margin-top:5px}$ .cn span{font-weight:700}$ .gp span.pressed{background:#e9ebee}',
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
        await S.w(500); S.hide();
      },
      live: S => {
        const bs = S.q('.bs'), dim = S.q('.dim');
        dim.style.pointerEvents = 'auto';
        const close = () => { bs.style.transform = ''; S.off('.bs'); S.off('.dim'); S.off('.as2'); };
        S.onTap('.op2', () => { S.on('.dim'); S.on('.bs'); });
        S.onTap('.mo2', () => { S.on('.dim'); S.on('.as2'); });
        S.onTap('.as2 span', close);
        S.onTap('.dim', close);
        S.onTap('.bs .chip', c => { c.parentNode.querySelectorAll('.chip').forEach(x => x.classList.remove('on')); c.classList.add('on'); });
        S.onTap('.bs .btn', close);
        let y0 = 0, dy = 0;
        S.q('.hd2').style.cursor = 'grab'; bs.style.touchAction = 'none';
        S.grab('.hd2', (x, y, ph) => {
          if (ph === 'down') { y0 = y; bs.classList.add('drag'); return; }
          dy = Math.max(0, y - y0); bs.style.transform = 'translateY(' + dy + 'px)';
          if (ph === 'up') { bs.classList.remove('drag'); if (dy > 40) close(); else bs.style.transform = ''; }
        });
      },
    },
  });

  T(N, {
    id: 'side-sheet', ko: '사이드 시트', en: 'Side Sheet / Side Panel',
    ai: 'Side panel',
    desc: '화면 옆(주로 오른쪽)에서 밀려 나오는 상세·설정 패널',
    aka: ['사이드 패널', '오른쪽 패널', '슬라이드 패널', '디테일 패널', '오프캔버스'],
    find: '오른쪽에서 나오는 창 옆에서 슬라이드 상세 패널 필터 패널',
    more: '화면 옆(주로 오른쪽)에서 나오는 패널이에요. 목록을 그대로 둔 채 상세 정보나 필터를 보여 줘요. 데스크톱 관리 도구에서 많이 써요. Material Design에서는 side sheet라고 해요.',
    ask: '주문 목록에서 행을 클릭하면 오른쪽에서 side panel을 열어 주문 상세를 보여 줘. 목록은 그대로 보이게 해 줘.',
    rel: ['drawer', 'bottom-sheet', 'split-view'],
    parts: [
      ['.ss', 'Side sheet', '옆 패널', 1, .5],
      ['.ss .xx', 'Close button', '닫기 버튼', .5, 0],
      ['.tr2.sel', 'Selected row', '고른 행', 0, .5],
    ],
    anat: {
      html: '<div class="sp fr sf"><div class="ls"><b class="th2">주문 관리</b><div class="tr2"><span>#1024</span><span>배송중</span></div><div class="tr2 sel"><span>#1023</span><span>결제완료</span></div><div class="tr2"><span>#1022</span><span>배송완료</span></div></div>' +
        '<div class="ss"><div class="between"><b>주문 #1023</b><span class="xx">' + I.x + '</span></div><span class="cap">결제완료</span>' + [90,70,80].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '<span class="btn sm2 full">배송 시작</span></div></div>',
      css: '$ .fr{display:flex;width:270px;height:170px;overflow:hidden}$ .ls{flex:1;padding:10px 0}$ .th2{display:block;padding:0 10px 8px}$ .tr2{display:flex;justify-content:space-between;padding:8px 10px;font-size:11.5px;border-top:1px solid var(--ln)}$ .tr2.sel{background:var(--b2)}' +
        '$ .ss{width:140px;padding:10px;border-left:1px solid #d1d6db;display:flex;flex-direction:column;gap:6px}$ .ss .ln2{margin:0;height:6px}$ .xx{width:20px;height:20px;display:grid;place-items:center}$ .xx .ic{width:14px;height:14px}',
    },
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="padding:0;height:172px"><div class="tb2"><b>주문 관리</b></div><div class="ls"><div class="tr2"><span>#1024</span><span>김*수</span><span class="st2">배송중</span></div><div class="tr2 sel"><span>#1023</span><span>이*진</span><span class="st2">결제완료</span></div><div class="tr2"><span>#1022</span><span>박*호</span><span class="st2">배송완료</span></div></div><div class="ss"><div class="between"><b>주문 #1023</b><span class="xx">' + I.x + '</span></div><div class="sm mut mt4">이*진 · 결제완료</div>' + H.lines([90, 70, 80, 60]) + '<button class="btn sm2 full mt8">배송 시작</button></div></div>',
      css: '$ .tb2{padding:10px 12px;border-bottom:1px solid var(--ln)}$ .ls{padding:4px 8px}$ .tr2{display:flex;gap:12px;padding:7px 6px;border-radius:7px;font-size:11px;transition:background .2s}$ .tr2 span:first-child{font-weight:700}$ .tr2.on{background:var(--b2)}' +
        '$ .st2{color:var(--mut)}$ .ss{position:absolute;top:0;right:0;bottom:0;width:58%;background:#fff;box-shadow:-8px 0 20px rgba(0,0,0,.12);padding:12px;transform:translateX(105%);transition:transform .35s cubic-bezier(.3,.8,.3,1);z-index:4}$ .ss.on{transform:none}' +
        '$ .xx{width:20px;height:20px;display:grid;place-items:center}$ .xx .ic{width:12px;height:12px}',
      play: async S => {
        await S.tap('.sel');
        S.on('.sel'); S.on('.ss');
        await S.w(1400);
        await S.tap('.xx');
        S.off('.ss'); S.off('.sel');
        await S.w(500); S.hide();
      },
      live: S => {
        S.onTap('.tr2', r => { S.off('.tr2'); r.classList.add('on'); S.q('.ss b').textContent = '주문 ' + r.children[0].textContent; S.q('.ss .sm').textContent = r.children[1].textContent + ' · ' + r.children[2].textContent; S.on('.ss'); });
        S.onTap('.xx', () => { S.off('.ss'); S.off('.tr2'); });
      },
    },
  });

  T(N, {
    id: 'drawer', ko: '내비게이션 드로어', en: 'Navigation Drawer',
    ai: 'Navigation drawer',
    desc: '옆에서 서랍처럼 밀려 나오는 메뉴 패널',
    aka: ['사이드 메뉴', '사이드 드로어', '슬라이드 메뉴', '오프캔버스 메뉴', '전체 메뉴'],
    find: '왼쪽에서 나오는 메뉴 옆에서 튀어나오는 메뉴 서랍 슬라이드 메뉴',
    more: '평소에는 숨어 있는 메뉴 패널이에요. hamburger menu를 누르면 옆에서 나와요. hamburger menu는 가로줄 세 개(≡) 아이콘 버튼이에요. 메뉴가 열리면 아이콘이 X로 바뀌기도 해요. 뒤 화면은 어둡게 덮여요. 오른쪽에서 나오는 정보 패널은 side panel이라고 해요.',
    ask: 'hamburger menu를 누르면 왼쪽에서 navigation drawer가 나오게 해 줘. 너비는 화면의 80%로 해 줘. 바깥 backdrop을 누르면 닫히게 해 줘.',
    rel: ['side-sheet', 'kebab', 'gnb'],
    parts: [
      ['.mb', 'Hamburger button', '햄버거 버튼', .5, 0],
      ['.dr', 'Drawer', '옆 서랍', 0, .5],
      ['.s2 .dm2', 'Backdrop', '어두운 배경', 1, .5],
    ],
    anat: {
      html: '<div class="sp"><span class="mb">' + I.menu + '</span></div>' +
        '<div class="sp s2 vp"><div class="pg">' + [90,70,85,60,75].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div><i class="dm2"></i><div class="dr"><div class="pf"><span class="av">홍</span><b>홍길동</b></div><span>' + I.home + '홈</span><span>' + I.bookmark + '저장함</span><span>' + I.bell + '알림</span><span>' + I.sliders + '설정</span></div></div>',
      css: '$ .mb{width:40px;height:40px;display:grid;place-items:center;border-radius:8px;background:var(--bg2)}$ .mb .ic{width:22px;height:22px}' +
        '$ .vp{width:180px;height:210px}$ .pg{padding-top:12px}$ .dr{position:absolute;left:0;top:0;bottom:0;width:122px;background:#fff;padding:12px 8px;display:flex;flex-direction:column;gap:2px}' +
        '$ .pf{display:flex;align-items:center;gap:6px;padding-bottom:10px;margin-bottom:4px;border-bottom:1px solid var(--ln)}$ .pf .av{width:26px;height:26px;font-size:10px}' +
        '$ .dr > span{display:flex;align-items:center;gap:8px;padding:6px 4px;font-size:12px}$ .dr .ic{width:15px;height:15px;color:var(--mut)}',
    },
    merged: [
      { id: 'hamburger', ko: '햄버거 메뉴', part: 'Hamburger button', en: 'Hamburger menu',
        aka: ['햄버거 버튼', '삼선 메뉴', '≡ 아이콘', '메뉴 버튼'],
        find: '줄 세 개 가로줄 3개 버튼 삼선 메뉴 아이콘' },
    ],
    demo: {
      html: '<div class="phone"><div class="stat"><span>9:41</span><span>●●●</span></div><div class="hd"><span class="mb">' + I.menu + '</span><b>홈</b></div><div class="pg">' + H.lines([90, 70, 80, 60, 75]) + '</div><div class="dim"></div><div class="dr"><div class="pf"><div class="av">홍</div><div><b>홍길동</b><div class="sm mut">내 정보</div></div></div><span>' + I.home + '홈</span><span>' + I.bookmark + '저장함</span><span>' + I.bell + '알림</span><span>' + I.sliders + '설정</span></div></div>',
      css: '$ .hd{display:flex;gap:8px;align-items:center;padding:6px 10px;font-size:12px}$ .mb{width:24px;height:24px;display:grid;place-items:center;border-radius:6px}' +
        '$ .pg{padding:4px 12px}' +
        '$ .dr{position:absolute;top:0;bottom:0;left:0;width:78%;background:#fff;z-index:6;transform:translateX(-102%);transition:transform .35s cubic-bezier(.2,.8,.2,1);padding:22px 10px 10px;box-shadow:4px 0 18px rgba(0,0,0,.15)}' +
        '$ .dr.on{transform:none}' +
        '$ .pf{display:flex;gap:8px;align-items:center;padding:0 4px 10px;border-bottom:1px solid var(--ln);margin-bottom:6px;font-size:11px}$ .pf .av{width:26px;height:26px}' +
        '$ .dr span{display:flex;gap:8px;align-items:center;padding:7px 6px;font-size:11px;font-weight:600;color:#333}$ .dr span .ic{width:14px;height:14px;color:var(--mut)}',
      play: async S => {
        await S.tap('.mb');
        S.on('.dr'); S.on('.dim');
        await S.w(1300);
        await S.tap('.dim', { x: .9, y: .5, nopress: true });
        S.off('.dr'); S.off('.dim');
        await S.w(400);
        S.hide();
      },
      live: S => {
        S.onTap('.mb', () => { S.on('.dr'); S.on('.dim'); });
        S.q('.dim').style.pointerEvents = 'auto';
        S.onTap('.dim', () => { S.off('.dr'); S.off('.dim'); });
        S.onTap('.dr span', () => { S.off('.dr'); S.off('.dim'); });
      },
    },
  });

  T(N, {
    id: 'lightbox', ko: '라이트박스', en: 'Lightbox',
    ai: 'Lightbox',
    desc: '작은 사진을 누르면 어두운 배경 위에 크게 띄워 보여 줌',
    aka: ['이미지 뷰어', '사진 확대 보기', '갤러리 뷰어', '이미지 팝업'],
    find: '사진 누르면 크게 보기 이미지 확대 검은 배경 사진 넘기기',
    more: '작은 사진을 누르면 어두운 배경 위에 크게 보여 줘요. 좌우로 넘겨 다른 사진을 봐요.',
    ask: '리뷰 사진 썸네일을 누르면 lightbox로 크게 열어 줘. 좌우로 넘기면 다른 사진을 보여 줘. X를 누르면 닫아 줘.',
    rel: ['modal', 'pinch-zoom', 'shared-element', 'carousel'],
    parts: [
      ['.lbx', 'Lightbox', '크게 보기 화면', 0, .5],
      ['.im2', 'Enlarged image', '큰 이미지', 1, .5],
      ['.lbx .xx', 'Close button', '닫기 버튼', .5, 0],
      ['.cn2', 'Counter', '순서 표시', .5, 1],
    ],
    anat: {
      html: '<div class="sp lbx"><span class="xx">' + I.x + '</span><span class="ar l">' + I.chevL + '</span><div class="im2"></div><span class="ar r">' + I.chevR + '</span><div class="cn2">1 / 3</div></div>',
      css: '$ .lbx{width:240px;height:210px;border-radius:10px;background:#15181d;color:#fff;display:flex;align-items:center;justify-content:center;gap:10px}' +
        '$ .xx{position:absolute;right:8px;top:8px;width:24px;height:24px;display:grid;place-items:center}$ .xx .ic{width:16px;height:16px}$ .ar .ic{width:18px;height:18px;opacity:.8}' +
        '$ .im2{width:140px;height:120px;border-radius:4px;background:#ffcdb8}$ .cn2{position:absolute;left:0;right:0;bottom:10px;text-align:center;font-size:12px}',
    },
    demo: {
      html: '<div class="scr"><div class="t3">리뷰 사진</div><div class="hstack mt8"><div class="th c1 t1x" style="width:56px;height:56px"></div><div class="th c3" style="width:56px;height:56px"></div><div class="th c2" style="width:56px;height:56px"></div></div><div class="lbx"><span class="xx">' + I.x + '</span><div class="im2 c1"></div><div class="cn2">1 / 3</div></div></div>',
      css: '$ .lbx{position:absolute;inset:0;background:rgba(10,12,16,.92);z-index:6;display:grid;place-items:center;opacity:0;transition:opacity .25s;pointer-events:none}$ .lbx.on{opacity:1}' +
        '$ .im2{width:60%;height:62%;border-radius:6px;transform:scale(.4);transition:transform .35s cubic-bezier(.3,.9,.3,1.1),background .3s}$ .lbx.on .im2{transform:none}' +
        '$ .xx{position:absolute;right:10px;top:10px;color:#fff}$ .cn2{position:absolute;bottom:8px;color:#fff;font-size:10px;font-weight:700}',
      play: async S => {
        await S.tap('.t1x');
        S.on('.lbx');
        await S.w(1000);
        const im = S.q('.im2');
        await S.to('.im2', { x: .8 });
        await S.drag(-60, 0, 400, t => im.style.transform = 'translateX(' + (-50 * t) + 'px)');
        im.style.transform = ''; im.className = 'im2 c3'; S.txt('.cn2', '2 / 3');
        await S.w(900);
        await S.tap('.xx');
        S.off('.lbx');
        await S.w(500); S.hide();
      },
      live: S => {
        const C = ['c1', 'c3', 'c2'];
        let i = 0;
        const show = n => { i = (n + 3) % 3; S.q('.im2').className = 'im2 ' + C[i]; S.txt('.cn2', (i + 1) + ' / 3'); };
        S.onTap('.hstack .th', (t, n) => { show(n); S.on('.lbx'); });
        S.onTap('.lbx .xx', () => S.off('.lbx'));
        let x0 = 0;
        const im = S.q('.im2'); im.style.touchAction = 'none';
        S.grab(im, (x, y, ph) => {
          if (ph === 'down') { x0 = x; return; }
          im.style.transform = 'translateX(' + (x - x0) + 'px)';
          if (ph === 'up') { im.style.transform = ''; if (Math.abs(x - x0) > 30) show(i + (x < x0 ? 1 : -1)); }
        });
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
    rel: ['bottom-sheet', 'modal', 'onboarding'],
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
    id: 'coachmark', ko: '코치마크', en: 'Coach Mark',
    ai: 'Coach mark',
    desc: '처음 쓰는 사람에게 기능 위치를 강조해 알려 주는 안내',
    aka: ['온보딩 툴팁', '가이드 오버레이', '스포트라이트', '기능 안내', '튜토리얼 툴팁', 'Product Tour'],
    find: '처음 들어가면 나오는 사용법 안내 기능 강조 동그라미 화면 어둡고 한 부분만 밝게',
    more: '처음 쓰는 사람에게 기능 위치를 알려 주는 안내예요. 화면을 어둡게 덮고 알려 줄 버튼만 밝게 보여 줘요(spotlight). 여러 단계로 이어지면 product tour라고 해요.',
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
      live: S => {
        const spotTo = (sel, d) => { const p = S.pt(sel), o = S.pt('.phone', 0, 0), ph = S.q('.phone'); p.x -= o.x + ph.clientLeft; p.y -= o.y + ph.clientTop; S.css('.spot', { left: p.x - (d / 2) + 'px', top: p.y - (d / 2) + 'px', width: d + 'px', height: d + 'px' }); };
        let step = 0;
        const draw = () => {
          if (step === 0) { spotTo('.ad', 46); S.css('.cm2', { top: '86px' }); S.txt('.cmt', '여기서 기록을 추가해요'); S.txt('.cmn', '1/2'); S.txt('.nx2', '다음'); S.on('.spot'); S.on('.cm2'); }
          else if (step === 1) { spotTo('.sr', 36); S.css('.cm2', { top: '52px' }); S.txt('.cmt', '지출 내역을 검색할 수 있어요'); S.txt('.cmn', '2/2'); S.txt('.nx2', '완료'); }
          else { S.off('.spot'); S.off('.cm2'); setTimeout(() => { step = 0; draw(); }, 1500); }
        };
        draw();
        S.onTap('.nx2', () => { step++; draw(); });
      },
    },
  });

  T(N, {
    id: 'tooltip', ko: '툴팁', en: 'Tooltip',
    ai: 'Tooltip',
    desc: '마우스를 올리면 옆에 뜨는 짧은 설명 말풍선',
    aka: ['툴팁 말풍선', '도움말 말풍선', '힌트', '마우스오버 설명'],
    find: '마우스 올리면 설명 말풍선 물음표 아이콘 설명 작은 검은 말풍선',
    more: '마우스를 올리면 뜨는 짧은 설명이에요. 마우스가 벗어나면 사라져요. 안에 버튼이나 링크가 있으면 popover라고 해요.',
    ask: '수수료 옆에 ⓘ 아이콘을 넣어 줘. 마우스를 올리면 위쪽에 tooltip을 보여 줘. 문구는 ‘결제 금액의 3%가 부과돼요’야.',
    rel: ['popover', 'coachmark', 'icon-button'],
    parts: [
      ['.if', 'Trigger icon', '안내 아이콘', .5, 1],
      ['.tt2', 'Tooltip', '툴팁', 1, .5],
      ['.sh', 'Icon button with tooltip', '툴팁이 붙은 아이콘 버튼', .5, 0],
    ],
    anat: {
      side: { 2: 't' },
      html: '<div class="sp s1"><div class="tt2">결제 금액의 3%가 부과돼요</div><span class="hstack">수수료 <span class="if">' + I.info + '</span></span></div>' +
        '<div class="sp s2"><span class="sh">' + I.share + '</span><div class="tt3">공유하기</div></div>',
      css: '$ .s1{display:flex;flex-direction:column;align-items:flex-start}$ .tt2,$ .tt3{position:relative;padding:6px 10px;border-radius:6px;background:#1d2129;color:#fff;font-size:12px;white-space:nowrap}' +
        '$ .tt2{margin:0 0 8px 0}$ .tt2::after{content:"";position:absolute;left:44px;bottom:-4px;width:8px;height:8px;background:#1d2129;transform:rotate(45deg)}$ .if .ic{width:16px;height:16px;color:var(--mut)}' +
        '$ .s2{display:flex;flex-direction:column;align-items:center}$ .sh{width:38px;height:38px;display:grid;place-items:center;border-radius:8px;background:var(--bg2)}$ .sh .ic{width:18px;height:18px}$ .tt3{margin-top:8px}$ .tt3::after{content:"";position:absolute;left:calc(50% - 4px);top:-4px;width:8px;height:8px;background:#1d2129;transform:rotate(45deg)}',
    },
    demo: {
      mouse: true,
      html: '<div class="scr" style="padding-top:44px"><div class="between"><span class="hstack">수수료 <span class="if">' + I.info + '</span></span><b>1,500원</b></div><div class="between mt8"><span>총 결제 금액</span><b>51,500원</b></div><div class="tt2">결제 금액의 3%가 부과돼요</div><div class="ed hstack mt12"><span class="ib2">' + I.edit + '</span><span class="ib2 sh">' + I.share + '</span></div><div class="tt3">공유하기</div></div>',
      css: '$ .if{color:var(--mut);display:grid;place-items:center}$ .if .ic{width:14px;height:14px}' +
        '$ .tt2,$ .tt3{position:absolute;background:#2b3038;color:#fff;font-size:10px;font-weight:600;padding:5px 8px;border-radius:7px;white-space:nowrap;opacity:0;transform:translateY(4px);transition:all .15s;pointer-events:none}' +
        '$ .tt2::after,$ .tt3::after{content:"";position:absolute;left:50%;bottom:-4px;margin-left:-4px;border:4px solid transparent;border-bottom:0;border-top-color:#2b3038}$ .tt2.on,$ .tt3.on{opacity:1;transform:none}' +
        '$ .ib2{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;background:var(--bg2)}$ .ib2 .ic{width:14px;height:14px}',
      play: async S => {
        const place = (tip, el) => { const p0 = S.pt(el, .5, 0), o = S.pt('.scr', 0, 0); const p = { x: p0.x - o.x, y: p0.y - o.y }; const t = S.q(tip); t.style.left = Math.max(6, p.x - t.offsetWidth / 2) + 'px'; t.style.top = (p.y - t.offsetHeight - 8) + 'px'; };
        place('.tt2', '.if'); place('.tt3', '.sh');
        await S.to('.if'); S.on('.tt2'); await S.w(1300);
        S.off('.tt2'); await S.to('.sh'); S.on('.tt3'); await S.w(1200);
        S.off('.tt3'); await S.toXY(S._px + 30, S._py + 30, 300); S.hide();
      },
      live: S => {
        const place = (tip, el) => { const p0 = S.pt(el, .5, 0), o = S.pt('.scr', 0, 0); const p = { x: p0.x - o.x, y: p0.y - o.y }; const t = S.q(tip); t.style.left = Math.max(6, p.x - t.offsetWidth / 2) + 'px'; t.style.top = (p.y - t.offsetHeight - 8) + 'px'; };
        place('.tt2', '.if'); place('.tt3', '.sh');
        let t;
        [['.if', '.tt2'], ['.sh', '.tt3']].forEach(([a, b]) => {
          const e = S.q(a);
          e.addEventListener('pointerenter', () => { clearTimeout(t); t = setTimeout(() => S.on(b), 300); });
          e.addEventListener('pointerleave', () => { clearTimeout(t); S.off(b); });
        });
      },
    },
  });

  T(N, {
    id: 'popover', ko: '팝오버', en: 'Popover',
    ai: 'Popover',
    desc: '누른 요소 옆에 말풍선 모양으로 뜨는 작은 패널',
    aka: ['팝오버 메뉴', '말풍선 팝업', '플라이아웃', 'Flyout'],
    find: '누르면 옆에 뜨는 작은 창 꼬리 달린 박스 말풍선 패널',
    more: '누른 요소 옆에 뜨는 작은 패널이에요. tooltip보다 크고, 버튼이나 링크를 넣을 수 있어요. 바깥을 누르면 닫혀요. 뒤 화면을 막지 않는 점이 modal과 달라요.',
    ask: '프로필 사진을 누르면 아래에 popover를 열어 줘. 안에 이름, 이메일, ‘로그아웃’ 버튼을 넣어 줘.',
    rel: ['tooltip', 'dropdown-menu', 'modal'],
    parts: [
      ['.me2', 'Trigger', '여는 버튼', .5, 0],
      ['.po', 'Popover', '팝오버', 0, .5],
      ['.po .dv', 'Divider', '구분선', 1, .5],
    ],
    anat: {
      html: '<div class="sp"><span class="av a5 me2">홍</span><div class="po sf"><div class="hstack"><span class="av a5">홍</span><div><b>홍길동</b><div class="cap">내 계정</div></div></div><i class="dv"></i><span class="it2">' + I.sliders + '설정</span><span class="it2 lo">로그아웃</span></div></div>',
      css: '$ .sp{display:flex;flex-direction:column;align-items:flex-end}$ .me2{width:34px;height:34px}$ .po{position:relative;margin-top:10px;width:190px;padding:12px}$ .po::before{content:"";position:absolute;right:12px;top:-6px;width:10px;height:10px;background:#fff;border-left:1px solid #d1d6db;border-top:1px solid #d1d6db;transform:rotate(45deg)}' +
        '$ .po .av{width:30px;height:30px}$ .dv{display:block;height:1px;background:var(--ln);margin:10px 0 6px}$ .it2{display:flex;align-items:center;gap:8px;padding:6px 0}$ .it2 .ic{width:15px;height:15px;color:var(--mut)}$ .lo{color:var(--red)}',
    },
    demo: {
      mouse: true,
      html: '<div class="scr" style="height:172px"><div class="between"><b>대시보드</b><span class="av a5 me2">홍</span></div><div class="po"><div class="hstack"><span class="av a5" style="width:26px;height:26px">홍</span><div><b>홍길동</b><div class="sm mut">내 계정</div></div></div><div class="ln2"></div><span class="it2">' + I.sliders + '설정</span><span class="it2 lo">로그아웃</span></div>' + H.lines([90, 70, 80]) + '</div>',
      css: '$ .me2{width:28px;height:28px;transition:box-shadow .2s}$ .me2.on{box-shadow:0 0 0 3px var(--b2)}' +
        '$ .po{position:absolute;right:10px;top:50px;width:130px;background:#fff;border-radius:11px;padding:9px;box-shadow:0 10px 26px rgba(0,0,0,.16),0 0 0 1px rgba(0,0,0,.05);z-index:4;opacity:0;transform:translateY(-6px);transition:all .2s;font-size:11px}' +
        '$ .po.on{opacity:1;transform:none}$ .po::before{content:"";position:absolute;right:14px;top:-5px;width:10px;height:10px;background:#fff;transform:rotate(45deg);box-shadow:-1px -1px 0 rgba(0,0,0,.05)}' +
        '$ .ln2{height:1px;background:var(--ln);margin:8px 0 4px}$ .it2{display:flex;gap:6px;align-items:center;padding:5px 2px;font-weight:600}$ .it2 .ic{width:13px;height:13px;color:var(--mut)}$ .lo{color:var(--red)}',
      play: async S => {
        await S.tap('.me2');
        S.on('.me2'); S.on('.po');
        await S.w(1500);
        await S.tap('.scr', { x: .2, y: .8, nopress: true });
        S.off('.po'); S.off('.me2');
        await S.w(500); S.hide();
      },
      live: S => {
        S.onTap('.me2', () => { S.tg('.me2'); S.tg('.po'); });
        S.q('.po').addEventListener('click', e => e.stopPropagation());
        S.root.addEventListener('click', () => { S.off('.po'); S.off('.me2'); });
      },
    },
  });

  T(N, {
    id: 'hover-card', ko: '호버 카드', en: 'Hover Card / Preview Card',
    ai: 'Hover card',
    desc: '이름이나 링크에 마우스를 올리면 잠시 뒤 뜨는 미리보기 카드',
    aka: ['프로필 미리보기', '링크 미리보기', '미리보기 카드', 'Preview Card', 'Profile Card'],
    find: '이름에 마우스 올리면 프로필 카드 뜸 링크 미리보기 사진 팔로우 버튼 작은 카드',
    more: '@이름이나 링크에 마우스를 올리고 잠시 기다리면 떠요. 프로필 사진, 소개, 팔로우 버튼처럼 tooltip보다 많은 정보를 보여 줘요. 마우스를 카드로 옮겨도 닫히지 않아요. 누르지 않아도 열린다는 점이 popover와 달라요.',
    ask: '댓글의 @이름에 hover card를 넣어 줘. 마우스를 0.5초 올리면 프로필 사진, 이름, 소개, ‘팔로우’ 버튼을 담은 카드를 보여 줘.',
    rel: ['tooltip', 'popover', 'avatar'],
    parts: [
      ['.mt2', 'Trigger', '여는 글자', .5, 0],
      ['.hc', 'Card', '카드', 0, .5],
      ['.hc .btn', 'Action', '행동 버튼', 1, .5],
    ],
    anat: {
      html: '<div class="sp"><p class="tx2"><span class="mt2">@이도윤</span> 님 시안 잘 봤어요.</p><div class="hc sf"><div class="between"><span class="av a3">이</span><span class="btn sm2">팔로우</span></div><b>이도윤</b><span class="cap">프로덕트 디자이너 · 서울</span></div></div>',
      css: '$ .sp{width:220px}$ .tx2{margin:0 0 6px}$ .mt2{color:var(--b);font-weight:600;text-decoration:underline;text-underline-offset:2px}$ .hc{display:flex;flex-direction:column;gap:2px;padding:12px;width:200px}$ .hc .between{margin-bottom:6px}',
    },
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="height:178px"><div class="hstack"><span class="av a2" style="width:24px;height:24px;font-size:9px">김</span><b style="font-size:11px">김하늘</b></div><p class="tx2"><span class="mn">@이도윤</span> 님 시안 잘 봤어요. 색만 조금 바꾸면 좋겠어요.</p>' +
        '<div class="hc"><div class="between"><span class="av a3">이</span><span class="btn sm2">팔로우</span></div><b>이도윤</b><span>프로덕트 디자이너 · 서울</span></div></div>',
      css: '$ .tx2{font-size:11.5px;line-height:1.7;margin:8px 0 0}$ .mn{color:var(--b);font-weight:700;border-radius:3px;transition:background .15s}$ .mn.on{background:var(--b2)}' +
        '$ .hc{position:absolute;left:14px;top:76px;width:170px;padding:10px;border-radius:12px;background:#fff;box-shadow:0 8px 24px rgba(20,30,60,.18);display:flex;flex-direction:column;gap:2px;opacity:0;transform:translateY(4px);transition:all .18s;pointer-events:none}$ .hc.on{opacity:1;transform:none;pointer-events:auto}' +
        '$ .hc b{font-size:12px;margin-top:6px}$ .hc>span{font-size:10px;color:var(--mut)}',
      play: async S => {
        await S.to('.mn'); S.on('.mn');
        await S.w(550); S.on('.hc');
        await S.w(500);
        await S.to('.hc .btn', { d: 600 });
        await S.w(900);
        await S.toXY(260, 40, 500); S.off('.hc'); S.off('.mn');
        await S.w(400); S.hide();
      },
      live: S => {
        const mn = S.q('.mn'), hc = S.q('.hc');
        let t;
        const open = () => { clearTimeout(t); mn.classList.add('on'); t = setTimeout(() => hc.classList.add('on'), 450); };
        const close = () => { clearTimeout(t); t = setTimeout(() => { hc.classList.remove('on'); mn.classList.remove('on'); }, 200); };
        mn.addEventListener('pointerenter', open); mn.addEventListener('pointerleave', close);
        hc.addEventListener('pointerenter', () => clearTimeout(t)); hc.addEventListener('pointerleave', close);
        const b = S.q('.hc .btn'); b.style.cursor = 'pointer';
        b.addEventListener('click', () => { b.textContent = b.textContent === '팔로우' ? '팔로잉' : '팔로우'; b.classList.toggle('gr'); });
      },
    },
  });

})();
