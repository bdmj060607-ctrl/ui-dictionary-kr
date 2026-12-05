/* 강조 */
(function () {
  const N = 'emphasis';

  T(N, {
    id: 'tag', ko: '태그', en: 'Tag / Label / Chip',
    ai: 'Tag',
    desc: '상태를 알리는 글자 상자와 누를 수 있는 작은 선택값',
    aka: ['태그·칩', '태그', '라벨', '상태 라벨', '상태 뱃지', '플래그', '스티커'],
    find: '배송중 표시 작은 색깔 박스 상태 표시 품절 NEW BEST 라벨 알약 모양 작은 버튼 추천 검색어',
    more: 'Tag는 상태나 분류를 알려 주는 작은 글자 상자예요. ‘배송 중’, ‘품절’, ‘NEW’ 같은 것이에요. 누를 수 없어요. 색으로 종류를 나눠요.\n\nChip은 짧은 정보나 선택값을 담는 작은 상자예요. 누를 수 있어요. 이 점이 tag와 달라요. 용도에 따라 filter chip, choice chip, input chip, suggestion chip으로 나눠요. 목록을 걸러 내는 chip은 filter chip에서, 입력값을 chip으로 바꾸는 칸은 tag input에서 설명해요.',
    ask: '주문 목록의 주문 상태를 색깔 status tag로 보여 줘. 결제 완료는 파랑, 배송 중은 주황, 배송 완료는 초록으로 해 줘. 검색창 아래에는 추천 검색어를 chip으로 보여 줘. chip을 누르면 그 검색어로 바로 검색해 줘.',
    rel: ['badge', 'filter-chip', 'tag-input'],
    parts: [
      ['.s1 .tg2:nth-child(1)', 'Status tag', '태그', 1, .5],
      ['.s2 .chip:nth-child(1)', 'Chip', '칩', .5, 0],
      ['.s2 .fl', 'Input filled by chip', '칩을 누르면 채워지는 칸', 1, .5],
    ],
    anat: {
      cols: [['태그', 'Tag', ['.s1']], ['칩', 'Chip', ['.s2']]],
      html: '<div class="sp s1"><i class="tg2 k0">결제 완료</i><i class="tg2 k1">배송 중</i><i class="tg2 k2">배송 완료</i></div>' +
        '<div class="sp s2"><div class="cs"><span class="chip">크리스마스 선물</span><span class="chip">패딩</span><span class="chip">가습기</span></div><div class="fl">' + I.search + '<span>패딩</span></div></div>',
      css: '$ .s1{display:flex;flex-direction:column;align-items:flex-start;gap:8px}$ .tg2{font-style:normal;font-size:12px;font-weight:700;padding:4px 9px;border-radius:6px}$ .k0{background:#e8f1fe;color:#1b64da}$ .k1{background:#fff1e0;color:#d9480f}$ .k2{background:#e3f8ee;color:#0c8a5f}' +
        '$ .cs{display:flex;gap:6px;margin-bottom:10px}$ .chip{height:30px;padding:0 12px;font-size:12px}$ .fl{width:200px}$ .fl .ic{margin:0}',
    },
    merged: [
      { id: 'chip', ko: '칩', part: 'Chip', en: 'Chip',
        aka: ['필 버튼', '알약 버튼', '칩 버튼', 'Pill', '태그 버튼', '추천 칩', 'Suggestion Chip'],
        find: '알약 모양 동그란 네모 작은 버튼 선택된 키워드 둥근 라벨 추천 검색어 버튼' },
    ],
    demo: {
      html: '<div class="scr"><div class="or"><span class="grow">주문 #2041 · 머플러</span><i class="tg2 k0">결제 완료</i></div><div class="or"><span class="grow">주문 #2040 · 장갑</span><i class="tg2 k1">배송 중</i></div>' +
        '<div class="t2 mt8">추천 검색어</div><div class="hstack mt4 wr"><span class="chip">크리스마스 선물</span><span class="chip">패딩</span><span class="chip">가습기</span></div><div class="fld mt8"><span class="tx"></span></div></div>',
      css: '$ .or{display:flex;align-items:center;padding:6px 0;border-bottom:1px solid var(--ln);font-size:11.5px}' +
        '$ .tg2{font-style:normal;font-size:10px;font-weight:700;padding:3px 7px;border-radius:6px;transition:all .3s}$ .k0{background:#e8f1fe;color:#1b64da}$ .k1{background:#fff1e0;color:#d9480f}$ .k2{background:#e3f8ee;color:#0c8a5f}' +
        '$ .wr{flex-wrap:wrap}$ .chip{height:24px;font-size:10.5px}$ .fld{height:30px}',
      play: async S => {
        const tg = S.qa('.tg2');
        await S.w(800);
        tg[0].className = 'tg2 k1'; tg[0].textContent = '배송 중';
        await S.w(700);
        tg[1].className = 'tg2 k2'; tg[1].textContent = '배송 완료';
        await S.w(700);
        for (const n of [2, 3]) {
          const s = '.chip:nth-child(' + n + ')';
          await S.tap(s); S.on(s);
          S.txt('.tx', S.q(s).textContent); S.on('.fld');
          await S.w(800); S.off(s); S.off('.fld');
        }
        S.txt('.tx', '');
        tg[0].className = 'tg2 k0'; tg[0].textContent = '결제 완료';
        tg[1].className = 'tg2 k1'; tg[1].textContent = '배송 중';
        S.hide();
      },
    },
  });

  T(N, {
    id: 'price', ko: '할인 가격 표시', en: 'Price with Discount',
    ai: 'Strikethrough discount price',
    desc: '원래 가격에 취소선을 긋고 할인율과 판매가를 강조',
    aka: ['취소선 가격', '정가 할인가', '할인율 표시', '세일 가격'],
    find: '취소선 가격 줄 그어진 가격 빨간 할인율 퍼센트 원가 할인가',
    more: '한국 쇼핑몰에서 정해진 가격 표시 형식이에요. 정가는 회색 취소선으로 보여 줘요. 할인율은 빨간 굵은 글씨로 앞에 둬요. 판매가는 검정 굵은 글씨로 보여 줘요.',
    ask: '상품 카드 가격을 strikethrough discount price로 보여 줘. 정가 49,000원은 회색 취소선으로 위에 둬. 그 아래에 빨간 ‘20%’와 굵은 ‘39,200원’을 넣어 줘.',
    rel: ['tag', 'card'],
    demo: {
      html: '<div class="scr" style="display:flex;gap:12px;align-items:center"><div class="th c4" style="width:72px;height:72px"></div><div><div class="sm">캐시미어 머플러</div><div class="og">49,000원</div><div class="hstack"><b class="rt4">20%</b><b class="sp3">39,200원</b></div><span class="tg3">오늘 출발</span></div></div>',
      css: '$ .og{font-size:11px;color:#b0b8c1;text-decoration:line-through;margin-top:2px;opacity:0;transition:opacity .3s}$ .rt4{color:var(--red);font-size:16px;opacity:0;transform:scale(.6);transition:all .3s cubic-bezier(.3,.9,.3,1.5)}$ .sp3{font-size:16px}' +
        '$ .tg3{display:inline-block;margin-top:5px;font-size:9px;font-weight:700;color:#0c8a5f;background:#e3f8ee;padding:2px 6px;border-radius:5px}$ .on{opacity:1 !important;transform:none !important}',
      init: S => S.txt('.sp3', '49,000원'),
      play: async S => {
        await S.w(800);
        S.on('.og'); await S.w(300); S.on('.rt4'); await S.w(200);
        await S.anim(600, t => S.txt('.sp3', Math.round((49000 - 9800 * t) / 100) * 100 > 0 ? (Math.round((49000 - 9800 * t) / 100) * 100).toLocaleString() + '원' : ''), 'out');
        await S.w(1500);
      },
    },
  });

  T(N, {
    id: 'kbd', ko: '단축키 표시', en: 'Keyboard Shortcut Hint (Kbd)',
    ai: 'Keyboard shortcut hint',
    desc: '메뉴 옆에 키보드 단축키를 키캡 모양으로 보여 줌',
    aka: ['키캡', 'Kbd', '단축키 힌트', '키보드 단축키 라벨'],
    find: '메뉴 옆 ctrl c 단축키 표시 키보드 키 모양 커맨드 키',
    more: '메뉴 옆에 ⌘C, Ctrl+K 같은 단축키를 작은 키 모양으로 보여 줘요. 숙련자가 더 빨리 쓰게 도와요. HTML의 <kbd> 태그로 만들어요.',
    ask: '편집 메뉴의 각 항목 오른쪽 끝에 keyboard shortcut hint를 넣어 줘. 회색 키 모양으로 그려 줘. Mac은 ⌘, Windows는 Ctrl로 보여 줘.',
    rel: ['command-palette', 'dropdown-menu', 'tooltip'],
    demo: {
      html: '<div class="scr" style="padding:6px;width:200px"><div class="mi2"><span>실행 취소</span><span class="ks"><kbd>⌘</kbd><kbd>Z</kbd></span></div><div class="mi2"><span>복사</span><span class="ks"><kbd>⌘</kbd><kbd>C</kbd></span></div><div class="mi2"><span>붙여넣기</span><span class="ks"><kbd>⌘</kbd><kbd>V</kbd></span></div><div class="mi2"><span>모두 선택</span><span class="ks"><kbd>⌘</kbd><kbd>A</kbd></span></div></div>',
      css: '$ .mi2{display:flex;justify-content:space-between;align-items:center;padding:6px 8px;border-radius:7px;font-weight:600;transition:background .15s}$ .mi2.on{background:var(--b2)}$ .ks{display:flex;gap:2px}' +
        '$ kbd{font:600 9.5px/1 inherit;min-width:17px;text-align:center;padding:3px 4px;border-radius:4px;background:var(--bg2);color:#4e5968;box-shadow:inset 0 -1.5px 0 #d1d6db;transition:all .1s}$ kbd.p{background:var(--b);color:#fff;box-shadow:none;transform:translateY(1px)}',
      play: async S => {
        for (const n of [2, 3]) {
          const r = '.mi2:nth-child(' + n + ')';
          S.on(r); await S.w(300);
          S.on(r + ' kbd:first-child', 'p'); await S.w(220); S.on(r + ' kbd:last-child', 'p'); await S.w(300);
          S.off(r + ' kbd', 'p'); await S.w(400); S.off(r);
        }
        await S.w(400);
      },
    },
  });
})();
