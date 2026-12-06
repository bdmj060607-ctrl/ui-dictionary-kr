/* 전환 */
(function () {
  const N = 'transition';

  T(N, {
    id: 'push', ko: '푸시', en: 'Push Transition',
    ai: 'Push transition',
    desc: '새 화면이 오른쪽에서 밀려 들어오는 전환',
    aka: ['푸시 전환', '슬라이드 전환', '화면 전환', '페이지 트랜지션', '네비게이션 애니메이션', 'Screen transition', 'Page transition'],
    find: '화면 넘어갈 때 옆에서 들어옴 오른쪽에서 밀려옴 상세로 이동 뒤로 가기 화면 바뀌는 애니메이션',
    more: '새 화면이 오른쪽에서 밀려 들어오고 이전 화면은 왼쪽으로 조금 밀려나는 전환\n## 사용\n- 한 단계 깊이 들어가는 이동(예: 목록 → 상세)\n## 효과\n- 위치 감각: 오른쪽 = 앞으로, 왼쪽 = 뒤로라는 공간 감각을 줌\n## 구현\n- 뒤로 가면 반대 방향으로 움직임\n- iOS에서는 [[edge-swipe|가장자리 스와이프]]로 뒤로 감\n## 대안\n- [[shared-element|공유 요소 전환]]: 누른 요소가 다음 화면으로 이어질 때\n- [[bottom-sheet|바텀시트]]: 같은 단계에서 잠깐 내용을 더할 때',
    ask: '목록에서 상품을 누르면 상세 화면을 push transition으로 열어 줘. 새 화면은 오른쪽에서 0.35초 동안 밀려 들어오게 해 줘. 이전 화면은 왼쪽으로 30% 밀려나게 해 줘.',
    rel: ['shared-element', 'swipe', 'easing'],
    parts: [
      ['.od', 'Current screen', '지금 화면', 0, .3],
      ['.nw', 'Incoming screen', '들어오는 화면', 1, .5],
      ['.nw .bk', 'Back button', '뒤로 버튼', .5, 0],
    ],
    anat: {
      side: { 0: 'l', 2: 't' },
      html: '<div class="sp"><div class="vp"><div class="od"><b>목록</b><i class="ln2"></i><i class="ln2"></i><i class="ln2"></i></div><div class="nw"><b><span class="bk">‹</span> 상세</b><i class="im c3"></i><i class="ln2"></i></div></div></div>',
      css: '$ .vp{width:150px;height:190px}$ .od,$ .nw{position:absolute;inset:0;padding-top:12px;background:#fff}$ .od b,$ .nw b{display:block;padding:0 12px 8px;font-size:12px}$ .od{transform:translateX(-30%);opacity:.45}' +
        '$ .nw{left:40px;border-left:1px solid #9aa4b0}$ .bk{display:inline-block;width:16px;font-size:15px}$ .im{display:block;height:58px;margin:0 12px 9px;border-radius:6px}',
      init: S => { S.css('.od', { transform: 'none', opacity: 1 }); S.css('.nw', { transform: 'translateX(110%)' }); },
      play: async S => {
        await S.w(500);
        await S.anim(600, t => { S.css('.nw', { transform: 'translateX(' + 110 * (1 - t) + '%)' }); S.css('.od', { transform: 'translateX(' + -30 * t + '%)', opacity: 1 - .55 * t }); }, 'out');
        await S.w(1000);
        await S.anim(500, t => { S.css('.nw', { transform: 'translateX(' + 110 * t + '%)' }); S.css('.od', { transform: 'translateX(' + -30 * (1 - t) + '%)', opacity: .45 + .55 * t }); }, 'out');
        await S.w(400);
      },
    },
    merged: [
      { id: 'page-transition', ko: '화면 전환', part: 'Incoming screen', en: 'Screen transition',
        aka: ['페이지 트랜지션', '네비게이션 애니메이션'], find: '화면 바뀌는 애니메이션 화면 넘어갈 때' },
    ],
    demo: {
      html: '<div class="phone"><div class="v v0"><div class="t3">목록</div>' + H.rows([['겨울 패딩', '89,000원', 'c1'], ['니트 베스트', '32,000원', 'c3'], ['울 머플러', '19,000원', 'c4']]) + '</div><div class="v v1"><div class="t3">‹ 상세</div><div class="th c3" style="width:100%;height:64px;margin-top:6px"></div><div class="t3 mt8">니트 베스트</div><div class="sm mut">32,000원</div></div></div>',
      css: '$ .v{position:absolute;inset:0;background:#fff;padding:16px 8px;transition:transform .45s cubic-bezier(.3,.8,.3,1)}$ .row{padding:5px 6px;margin-top:6px}$ .th{width:22px;height:22px}' +
        '$ .v1{transform:translateX(100%);box-shadow:-8px 0 16px rgba(0,0,0,.08)}$ .v1.on{transform:none}$ .v0.pushed{transform:translateX(-30%)}',
      play: async S => {
        await S.tap(S.qa('.row')[1]);
        S.on('.v1'); S.on('.v0', 'pushed'); await S.w(1300);
        await S.tap('.v1 .t3', { x: .1 });
        S.off('.v1'); S.off('.v0', 'pushed'); await S.w(600); S.hide();
      },
    },
  });

  T(N, {
    id: 'shared-element', ko: '공유 요소 전환', en: 'Shared Element Transition',
    ai: 'Shared element transition',
    desc: '두 화면에 함께 있는 요소가 끊김 없이 이어져 움직이는 전환',
    aka: ['히어로 애니메이션', '매직 무브', '뷰 트랜지션', 'Hero transition', 'View transition', 'Magic move'],
    find: '사진 눌렀더니 그대로 커지면서 상세 화면 썸네일 확대 전환 이어지는 애니메이션',
    more: '두 화면에 같이 있는 요소를 이어서 움직이는 전환. 누른 썸네일이 그 자리에서 커지며 다음 화면의 큰 사진이 됨\n## 사용\n- 목록의 썸네일 → 상세의 큰 사진처럼 같은 요소가 두 화면에 있을 때\n## 효과\n- 맥락 유지: 어디에서 어디로 왔는지 놓치지 않음\n## 구현\n- 웹: View Transitions API\n- Flutter 이름 Hero animation, Keynote 이름 Magic Move\n## 대안\n- [[card-expand|카드 확장]]: 사진 하나가 아니라 카드 전체가 이어질 때\n- [[push|푸시]]: 이어지는 요소가 없을 때',
    ask: '앨범에서 사진을 누르면 shared element transition으로 상세 화면을 열어 줘. 썸네일이 그 자리에서 커지며 상세 화면의 큰 사진이 되게 해 줘. 뒤로 가면 다시 썸네일 자리로 줄어들게 해 줘.',
    rel: ['push', 'card-expand', 'lightbox', 'stagger'],
    parts: [
      ['.src', 'Shared element', '공유 요소', 1, .5],
      ['.to', 'Destination position', '도착 위치', 1, .5],
      ['.gd i:first-child', 'Other items', '나머지 항목', 0, .5],
    ],
    anat: {
      side: { 2: 'l' },
      html: '<div class="sp"><div class="vp"><div class="gd"><i class="c1"></i><i class="c3 src"></i><i class="c2"></i><i class="c4"></i></div><div class="to"></div></div></div>',
      css: '$ .vp{width:150px;height:190px}$ .gd{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:80px 12px 0}$ .gd i{height:44px;border-radius:6px}$ .to{position:absolute;left:8px;right:8px;top:8px;height:62px;border:1px dashed #9aa4b0;border-radius:6px}',
      play: async S => {
        const a = S.q('.src').getBoundingClientRect(), b = S.q('.to').getBoundingClientRect();
        S.css('.src', { transformOrigin: '0 0', position: 'relative', zIndex: 1 });
        await S.w(500);
        const go = (p, q) => S.anim(650, k => { const t = p + (q - p) * k; S.css('.src', { transform: 'translate(' + (b.left - a.left) * t + 'px,' + (b.top - a.top) * t + 'px) scale(' + (1 + (b.width / a.width - 1) * t) + ',' + (1 + (b.height / a.height - 1) * t) + ')' }); S.css('.gd i:not(.src)', { opacity: 1 - .75 * t }); });
        await go(0, 1); await S.w(1100); await go(1, 0); await S.w(400);
      },
    },
    demo: {
      html: '<div class="phone p2"><div class="pg"><div class="t3">앨범</div><div class="gd"><i class="c1"></i><i class="c3 src"></i><i class="c2"></i><i class="c4"></i></div></div><div class="big2 c3"></div><div class="dt2"><b>강릉 바다</b><span>2026.11.30</span></div></div>',
      css: '$ .pg{padding:16px 8px}$ .gd{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:6px}$ .gd i{height:58px;border-radius:8px}' +
        '$ .big2{position:absolute;border-radius:8px;opacity:0;z-index:4;transition:all .45s cubic-bezier(.3,.8,.3,1)}$ .dt2{position:absolute;left:10px;top:120px;opacity:0;transition:opacity .3s .2s;z-index:5}$ .dt2 b{display:block;font-size:12px}$ .dt2 span{font-size:9px;color:var(--mut)}$ .dt2.on{opacity:1}' +
        '$ .ph5{position:absolute;inset:0;background:#fff;opacity:0;transition:opacity .35s;z-index:3}',
      play: async S => {
        const src = S.q('.src'), b = S.q('.big2'), ph2 = S.q('.p2');
        const bg = document.createElement('div'); bg.className = 'ph5'; ph2.appendChild(bg);
        await S.tap(src);
        const ph = ph2.getBoundingClientRect(), sr = src.getBoundingClientRect();
        const s = { left: sr.left - ph.left - 5 + 'px', top: sr.top - ph.top - 5 + 'px', width: src.offsetWidth + 'px', height: src.offsetHeight + 'px' };
        b.style.transition = 'none'; Object.assign(b.style, s, { opacity: 1 });
        void b.offsetWidth; b.style.transition = '';
        bg.style.opacity = 1;
        Object.assign(b.style, { left: '0px', top: '0px', width: '140px', height: '110px', borderRadius: '0px' });
        S.on('.dt2'); S.hide();
        await S.w(1400);
        S.off('.dt2'); bg.style.opacity = 0;
        Object.assign(b.style, s, { borderRadius: '8px' });
        await S.w(500);
      },
    },
  });

  T(N, {
    id: 'card-expand', ko: '카드 확장', en: 'Card Expand Transition',
    ai: 'Card expand transition',
    desc: '누른 카드가 그 자리에서 커져 그대로 상세 화면이 되는 전환',
    aka: ['카드 펼치기', '카드 확대 전환', '컨테이너 트랜스폼', 'Container transform', 'Expanding card', 'Card to detail'],
    find: '카드 누르면 그대로 커져서 화면 가득 카드가 펼쳐짐 앱스토어 투데이 카드 상세',
    more: '누른 카드 자체가 커져 상세 화면이 되는 전환. Material Design 이름 container transform\n## 사용\n- 카드 목록에서 상세 화면으로 갈 때\n## 효과\n- 맥락 유지: 카드가 곧 상세 화면임을 보여 줘 길을 잃지 않음\n## 구현\n- 카드의 모서리와 테두리가 화면 끝까지 늘어남\n- 그동안 카드 내용이 상세 내용으로 바뀌고, 다른 카드는 흐려짐\n## 대안\n- [[shared-element|공유 요소 전환]]: 사진 하나만 이어질 때\n- [[zoom|줌]]: 완성된 화면이 작은 크기에서 커질 때',
    ask: '추천 목록의 카드를 누르면 card expand transition으로 상세 화면을 열어 줘. 카드가 그 자리에서 0.4초 동안 화면 전체로 커지게 해 줘. 닫으면 다시 원래 카드 자리로 줄어들게 해 줘.',
    rel: ['shared-element', 'card', 'zoom', 'push'],
    parts: [
      ['.ex', 'Expanding card', '커지는 카드', 1, .5],
      ['.to', 'Expanded size', '펼친 크기', 1, .15],
      ['.ls i:first-child', 'Other cards', '나머지 카드', 0, .5],
    ],
    anat: {
      side: { 2: 'l' },
      html: '<div class="sp"><div class="vp"><div class="ls"><i></i><i class="gh"></i><i></i></div><div class="ex"><b>니트 베스트</b><i class="ln2"></i><i class="ln2" style="width:60%"></i><i class="ln2"></i></div><div class="to"></div></div></div>',
      css: '$ .ls{padding:12px 10px;display:grid;gap:10px}$ .ls i{height:44px;border:1px solid #d1d6db;border-radius:8px;background:#fff}$ .ls .gh{visibility:hidden}' +
        '$ .ex{position:absolute;left:10px;top:66px;width:130px;height:44px;border:1px solid #4e5968;border-radius:8px;background:#fff;overflow:hidden;z-index:1}$ .ex b{display:block;padding:14px 10px 10px;font-size:11px;white-space:nowrap}$ .ex .ln2{margin:0 10px 9px}' +
        '$ .to{position:absolute;inset:3px;border:1px dashed #9aa4b0;border-radius:8px;pointer-events:none}',
      play: async S => {
        const go = (p, q) => S.anim(650, k => { const t = p + (q - p) * k; S.css('.ex', { left: 10 - 10 * t + 'px', top: 66 - 66 * t + 'px', width: 130 + 18 * t + 'px', height: 44 + 144 * t + 'px', borderRadius: 8 * (1 - t) + 'px' }); S.css('.ls', { opacity: 1 - .8 * t }); });
        await S.w(500); await go(0, 1); await S.w(1100); await go(1, 0); await S.w(400);
      },
    },
    demo: {
      html: '<div class="phone"><div class="t3 hd">이번 주 추천</div><div class="cd" style="top:34px"><i class="th c1"></i><b>울 머플러</b></div><div class="cd xp" style="top:84px"><span class="bk">‹</span><i class="th c3"></i><b>강릉 바다 여행</b><div class="dt">' + H.lines([90, 75, 85, 60]) + '</div></div><div class="cd" style="top:134px"><i class="th c4"></i><b>겨울 캠핑</b></div></div>',
      css: '$ .hd{position:absolute;left:10px;top:14px}$ .cd{position:absolute;left:8px;width:124px;height:42px;padding:7px;border-radius:10px;background:var(--bg2);overflow:hidden;display:flex;flex-wrap:wrap;align-content:flex-start;align-items:center;gap:7px;transition:all .45s cubic-bezier(.3,.8,.3,1)}' +
        '$ .cd b{font-size:10.5px;white-space:nowrap}$ .th{width:28px;height:28px;transition:all .45s cubic-bezier(.3,.8,.3,1)}$ .bk{display:none;width:100%;font-size:15px;line-height:1}$ .dt{width:100%;opacity:0;transition:opacity .3s .2s}' +
        '$ .phone.op .cd:not(.xp){opacity:.25}$ .xp.on{left:0;top:0 !important;width:140px;height:180px;border-radius:0;background:#fff;padding:14px 10px}$ .xp.on .bk{display:block}$ .xp.on .th{width:100%;height:64px}$ .xp.on .dt{opacity:1}',
      play: async S => {
        await S.w(300);
        await S.tap('.xp');
        S.on('.xp'); S.on('.phone', 'op');
        await S.w(1500);
        await S.tap('.xp .bk', { x: .1 });
        S.off('.xp'); S.off('.phone', 'op');
        await S.w(700); S.hide();
      },
    },
  });

  T(N, {
    id: 'zoom', ko: '줌', en: 'Zoom Transition',
    ai: 'Zoom transition',
    desc: '누른 아이콘이나 사진 자리에서 새 화면이 커지며 열리는 전환',
    aka: ['줌 전환', '확대 전환', '앱 여는 애니메이션', '줌 인', 'Zoom in transition', 'App launch animation'],
    find: '앱 아이콘 누르면 커지면서 열림 확대되며 들어감 닫으면 아이콘 자리로 작아짐 홈 화면',
    more: '새 화면이 누른 요소의 자리에서 커지며 열리고, 닫으면 그 자리로 작아지는 전환\n## 사용\n- 앱 아이콘을 눌러 앱을 열 때처럼, 작은 요소가 화면 전체로 열릴 때\n## 효과\n- 출처 암시: 닫으면 어디로 돌아가는지 앎\n## 구현\n- 화면 전체를 확대(scale)함\n- [[card-expand|카드 확장]]은 카드 모양이 늘어나고, 줌은 완성된 화면이 커짐\n## 대안\n- [[scale-in|스케일 인]]: 화면이 아니라 대화상자·메뉴가 나타날 때',
    ask: '사진 목록에서 사진을 누르면 zoom transition으로 상세 화면을 열어 줘. 누른 사진의 가운데를 기준으로 0.35초 동안 커지게 해 줘. 닫으면 그 사진 자리로 작아지게 해 줘.',
    rel: ['card-expand', 'shared-element', 'scale-in', 'push'],
    parts: [
      ['.src', 'Source item', '누른 아이콘', .5, 1],
      ['.nw', 'Zooming screen', '커지는 화면', 1, .5],
      ['.hm i:first-child', 'Background screen', '뒤 화면', 0, .5],
    ],
    anat: {
      side: { 0: 'b', 2: 'l' },
      html: '<div class="sp"><div class="vp"><div class="hm">' + '<i></i>'.repeat(4) + '<i class="src"></i>' + '<i></i>'.repeat(4) + '</div><div class="nw"><b>사진</b><i class="ln2"></i><i class="ln2" style="width:60%"></i></div></div></div>',
      css: '$ .hm{display:grid;grid-template-columns:repeat(3,30px);gap:16px 15px;padding:20px 0 0 16px}$ .hm i{height:30px;border-radius:8px;background:#e9ecf0}$ .hm .src{position:relative;z-index:2;background:#fff;border:1px solid #4e5968}' +
        '$ .nw{position:absolute;inset:0;padding-top:12px;background:#fff;border:1px solid #4e5968;border-radius:10px;transform-origin:76px 81px;transform:scale(.55)}$ .nw b{display:block;padding:0 12px 8px;font-size:12px}',
      play: async S => {
        const go = (p, q) => S.anim(600, k => { const t = p + (q - p) * k; S.css('.nw', { transform: 'scale(' + (.12 + .88 * t) + ')', opacity: Math.min(1, t * 4) }); S.css('.hm', { opacity: 1 - .6 * t }); S.css('.src', { opacity: 1 - t }); }, 'out');
        S.css('.nw', { opacity: 0 });
        await S.w(500); await go(0, 1); await S.w(1100); await go(1, 0); await S.w(400);
      },
    },
    demo: {
      html: '<div class="phone"><div class="hm2">' + ['c1', 'c2', 'c4', 'c2', 'c3', 'c1', 'c4', 'c1', 'c2'].map(c => '<i class="' + c + '"></i>').join('') + '</div><div class="app2"><div class="t3">사진</div><div class="gd2">' + ['c1', 'c3', 'c2', 'c4', 'c3', 'c1'].map(c => '<i class="' + c + '"></i>').join('') + '</div></div></div>',
      css: '$ .phone{background:#e9ecf0}$ .hm2{display:grid;grid-template-columns:repeat(3,1fr);gap:16px 14px;padding:26px 16px}$ .hm2 i{height:27px;border-radius:8px}' +
        '$ .app2{position:absolute;inset:0;padding:16px 8px;background:#fff;border-radius:16px;transform-origin:70px 80px;transform:scale(.1);opacity:0;transition:transform .45s cubic-bezier(.3,.8,.3,1),opacity .15s,border-radius .45s}$ .app2.on{transform:none;opacity:1;border-radius:0}' +
        '$ .gd2{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:6px}$ .gd2 i{height:40px;border-radius:6px}',
      play: async S => {
        await S.w(300);
        await S.tap('.hm2 i:nth-child(5)'); S.on('.app2');
        await S.w(1500);
        await S.to('.phone', { y: .96 });
        await S.drag(0, -36, 400); S.off('.app2');
        await S.w(800); S.hide();
      },
    },
  });

  T(N, {
    id: 'stagger', ko: '순차 등장', en: 'Stagger Animation',
    ai: 'Staggered animation',
    desc: '여러 요소가 한꺼번에가 아니라 조금씩 시차를 두고 차례로 나타남',
    aka: ['스태거', '스태거링', '순차 애니메이션', '시차 등장', '캐스케이드', 'Staggered entrance', 'Cascade'],
    find: '하나씩 차례로 나타남 순서대로 등장 줄줄이 나타남 시간차 목록이 하나씩',
    more: '여러 요소를 같은 움직임으로, 시작 시간만 조금씩 늦춰 보여 주는 방식\n## 사용\n- 목록, 카드 그리드, 메뉴 항목이 처음 나타날 때\n## 효과\n- 시선 유도: 위 → 아래, 왼쪽 → 오른쪽으로 자연스럽게 읽게 함\n- 생동감: 한꺼번에 나타날 때보다 덜 딱딱함\n## 구현\n- 간격 0.05~0.1초\n- 항목이 많으면 앞의 몇 개에만 시차를 줌. 전체 시간이 길어짐\n## 대안\n- [[letter-stagger|글자 순차 등장]]: 글자 하나하나에 시차를 줄 때',
    ask: '검색 결과 카드가 나타날 때 staggered animation을 넣어 줘. 카드마다 0.06초씩 늦게 시작하게 해 줘. 각 카드는 12px 아래에서 올라오며 서서히 나타나게 해 줘.',
    rel: ['fade', 'easing', 'skeleton'],
    parts: [
      ['.it:nth-child(1)', 'First item', '첫 항목', 0, .5],
      ['.it:nth-child(3)', 'Delayed item', '늦게 시작하는 항목', 1, .5],
      ['.dl', 'Stagger delay', '시차', .5, 1],
    ],
    anat: {
      side: { 2: 'b' },
      html: '<div class="sp"><div class="ls"><div class="it"></div><div class="it"></div><div class="it"></div><div class="it"></div></div><div class="dl"><i></i><i></i><i></i><i></i></div></div>',
      css: '$ .ls{display:flex;flex-direction:column;gap:6px;width:190px}$ .it{height:24px;border-radius:6px;background:#cfe0ff}' +
        '$ .it:nth-child(2){opacity:.7;transform:translateY(4px)}$ .it:nth-child(3){opacity:.4;transform:translateY(8px)}$ .it:nth-child(4){opacity:.15;transform:translateY(12px)}' +
        '$ .dl{position:relative;height:14px;margin-top:10px;border-top:1px solid #9aa4b0}$ .dl i{position:absolute;top:-4px;width:1px;height:8px;background:#4e5968}$ .dl i:nth-child(1){left:0}$ .dl i:nth-child(2){left:20%}$ .dl i:nth-child(3){left:40%}$ .dl i:nth-child(4){left:60%}',
      init: S => { S.css('.it', { opacity: 0, transform: 'translateY(14px)' }); },
      play: async S => {
        await S.w(400);
        for (const it of S.qa('.it')) { S.anim(500, t => { it.style.opacity = t; it.style.transform = 'translateY(' + 14 * (1 - t) + 'px)'; }, 'out').catch(() => {}); await S.w(140); }
        await S.w(1600);
      },
    },
    demo: {
      html: '<div class="scr"><div class="t3">추천 상품</div><div class="gd2">' + ['c1', 'c3', 'c4', 'c2', 'c5', 'c6'].map(c => '<div class="it"><i class="' + c + '"></i><b></b></div>').join('') + '</div></div>',
      css: '$ .gd2{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}$ .it{opacity:0;transform:translateY(16px);transition:opacity .45s,transform .45s cubic-bezier(.3,.8,.3,1)}$ .it.on{opacity:1;transform:none}' +
        '$ .it i{display:block;height:44px;border-radius:8px}$ .it b{display:block;height:6px;width:70%;margin-top:5px;border-radius:3px;background:var(--ln)}',
      play: async S => {
        await S.w(300);
        for (const it of S.qa('.it')) { it.classList.add('on'); await S.w(110); }
        await S.w(1500);
        S.off('.it'); await S.w(500);
      },
    },
  });

  T(N, {
    id: 'sheet-expand', ko: '시트 확장', en: 'Expandable Bottom Sheet',
    ai: 'Expandable bottom sheet',
    desc: '중간 높이로 열린 바텀시트를 위로 끌면 전체 화면으로 커지는 전환',
    aka: ['시트 디텐트', '하프 시트', '풀 시트', '확장형 바텀시트', 'Sheet detents', 'Half sheet', 'Full-screen sheet', 'Medium and large detents'],
    find: '바텀시트 위로 끌면 화면 가득 커짐 절반에서 멈춤 지도 앱 아래 목록 끌어올리기 반만 열림',
    more: '정해 둔 높이 몇 개(detent) 사이를 오가는 바텀시트\n## 사용\n- 지도 앱의 아래 목록처럼, 뒤 화면과 시트 내용을 둘 다 봐야 할 때\n## 효과\n- 단계적 공개: 처음엔 요약만, 끌어 올리면 전체를 보여 줌\n- 맥락 유지: 중간 높이에서는 뒤 화면이 계속 보임\n## 구현\n- 보통 중간 높이(medium)와 전체 높이(large)\n- 손을 놓으면 가까운 높이로 붙음\n## 대안\n- [[bottom-sheet|바텀시트]]: 높이가 하나뿐일 때',
    ask: '장소 목록을 expandable bottom sheet로 만들어 줘. detent는 화면 높이의 50%와 100% 두 개로 해 줘. 손잡이를 끌다가 놓으면 가까운 detent로 붙게 해 줘.',
    rel: ['bottom-sheet', 'drag-drop'],
    parts: [
      ['.sh .hd2', 'Drag handle', '손잡이', 1, .5],
      ['.sh', 'Bottom sheet', '바텀시트', 1, .7],
      ['.dtn1', 'Medium detent', '중간 높이', .03, .5],
      ['.dtn2', 'Large detent', '전체 높이', .03, .5],
    ],
    anat: {
      side: { 2: 'l', 3: 'l' },
      html: '<div class="sp"><div class="vp"><i class="ln2" style="margin-top:28px"></i><i class="ln2"></i><i class="dtn dtn2"></i><i class="dtn dtn1"></i><div class="sh"><i class="hd2"></i><i class="ln2"></i><i class="ln2" style="width:60%"></i><i class="ln2"></i></div></div></div>',
      css: '$ .vp{background:#f2f4f6}$ .dtn{position:absolute;left:0;right:0;height:4px;margin-top:-1px;border-top:1px dashed #9aa4b0;z-index:2}$ .dtn1{top:95px}$ .dtn2{top:15px}' +
        '$ .sh{position:absolute;left:0;right:0;top:96px;bottom:0;padding-top:16px;background:#fff;border-top:1px solid #9aa4b0;border-radius:10px 10px 0 0;z-index:1}$ .hd2{position:absolute;left:61px;top:6px;width:28px;height:4px;border-radius:2px;background:#9aa4b0}',
      play: async S => {
        await S.w(600);
        await S.anim(650, t => S.css('.sh', { top: 96 - 80 * t + 'px' }), 'out');
        await S.w(1100);
        await S.anim(550, t => S.css('.sh', { top: 16 + 80 * t + 'px' }), 'out');
        await S.w(500);
      },
    },
    demo: {
      html: '<div class="phone"><div class="mp"><i class="rd1"></i><i class="rd2"></i><i class="pinx"></i></div><div class="sh"><i class="hd2"></i><div class="t3">근처 카페</div>' + H.rows([['카페 오늘', '120m', 'c1'], ['모퉁이 커피', '240m', 'c3'], ['숲속 다방', '310m', 'c4']]) + '</div></div>',
      css: '$ .mp{position:absolute;inset:0;background:#e8eef3}$ .rd1{position:absolute;left:0;right:0;top:40px;height:8px;background:#fff}$ .rd2{position:absolute;top:0;bottom:0;left:60px;width:8px;background:#fff}$ .pinx{position:absolute;left:80px;top:26px;width:10px;height:10px;border-radius:50%;background:var(--b);border:2px solid #fff}' +
        '$ .sh{position:absolute;left:0;right:0;top:92px;height:180px;padding:16px 8px 0;background:#fff;border-radius:12px 12px 0 0;box-shadow:0 -2px 8px rgba(0,0,0,.08)}$ .hd2{position:absolute;left:56px;top:6px;width:28px;height:4px;border-radius:2px;background:#d1d6db}$ .row{padding:5px 6px;margin-top:6px}$ .th{width:22px;height:22px}',
      play: async S => {
        await S.w(300);
        await S.to('.hd2');
        await S.drag(0, -60, 600, t => S.css('.sh', { top: 92 - 60 * t + 'px' }));
        await S.anim(300, t => S.css('.sh', { top: 32 - 20 * t + 'px' }), 'out');
        await S.w(1200);
        await S.to('.hd2');
        await S.drag(0, 50, 500, t => S.css('.sh', { top: 12 + 50 * t + 'px' }));
        await S.anim(300, t => S.css('.sh', { top: 62 + 30 * t + 'px' }), 'out');
        await S.w(700); S.hide();
      },
    },
  });

  T(N, {
    id: 'scale-in', ko: '스케일 인', en: 'Scale In Animation',
    ai: 'Scale-in animation',
    desc: '조금 작게 시작해 제 크기로 커지며 나타나는 등장 효과',
    aka: ['스케일 업', '커지며 나타남', '팝 인', 'Scale up', 'Pop in', 'Zoom in appear', 'Transform origin'],
    find: '팝업이 커지면서 나타남 메뉴가 버튼에서 펼쳐짐 작았다가 커짐 뿅 등장',
    more: '요소가 조금 작은 크기(약 90~95%)에서 제 크기로 커지며 나타나는 효과\n## 사용\n- 대화상자([[modal|모달]]), 팝업 메뉴([[dropdown-menu|드롭다운 메뉴]])가 나타날 때\n## 효과\n- 출처 암시: 커지는 기준점으로 어디에서 나왔는지 알림\n## 구현\n- 보통 [[fade|페이드]] in과 함께 씀\n- 기준점(transform origin): 대화상자는 가운데, 메뉴는 누른 버튼 쪽 모서리\n## 대안\n- [[bounce|바운스]]: 더 눈에 띄게 튕기며 나타날 때\n- [[zoom|줌]]: 화면 전체가 열릴 때',
    ask: '더 보기 버튼을 누르면 메뉴가 scale-in animation으로 나타나게 해 줘. 95% 크기와 투명도 0에서 0.15초 동안 커지게 해 줘. transform origin은 버튼이 있는 오른쪽 위 모서리로 해 줘.',
    rel: ['modal', 'dropdown-menu', 'fade', 'zoom'],
    parts: [
      ['.s1 .dg', 'Scale from center', '가운데에서 커지기', 1, .5],
      ['.s2 .mb', 'Anchor button', '누른 버튼', 1, .5],
      ['.s2 .mn', 'Scale from anchor', '버튼 쪽에서 커지기', 1, .6],
    ],
    anat: {
      cols: [['가운데에서', 'Scale in from center', ['.s1']], ['누른 자리에서', 'Scale in from anchor', ['.s2']]],
      html: '<div class="sp s1"><div class="dg"><b>삭제할까요?</b><i class="ln2"></i><div class="bt"><i></i><i></i></div></div><i class="og og1"></i></div>' +
        '<div class="sp s2"><span class="mb">' + I.moreV + '</span><div class="mn"><i class="ln2"></i><i class="ln2"></i><i class="ln2" style="width:50%"></i></div><i class="og og2"></i></div>',
      css: '$ .sp{width:150px;height:120px;position:relative;display:grid;place-items:center}$ .dg{width:120px;padding:12px 0 10px;border:1px solid #9aa4b0;border-radius:10px;background:#fff}$ .dg b{display:block;padding:0 12px 8px;font-size:11px}$ .bt{display:flex;gap:6px;padding:0 12px}$ .bt i{flex:1;height:14px;border-radius:5px;background:#e9ecf0}' +
        '$ .mb{position:absolute;right:14px;top:4px;width:22px;height:22px;display:grid;place-items:center;border:1px solid #d1d6db;border-radius:6px;background:#fff}$ .mb .ic{width:14px;height:14px}' +
        '$ .mn{position:absolute;right:14px;top:32px;width:86px;padding:10px 0 1px;border:1px solid #9aa4b0;border-radius:8px;background:#fff;transform-origin:100% 0}$ .mn .ln2{margin:0 10px 9px}' +
        '$ .og{position:absolute;width:7px;height:7px;margin:-3px 0 0 -3px;border-radius:50%;background:#4e5968}$ .og1{left:75px;top:60px}$ .og2{left:136px;top:32px}',
      play: async S => {
        S.css('.dg', { transform: 'scale(.6)', opacity: 0 }); S.css('.mn', { transform: 'scale(.3)', opacity: 0 });
        await S.w(500);
        await S.anim(700, t => S.css('.dg', { transform: 'scale(' + (.6 + .4 * t) + ')', opacity: Math.min(1, t * 2) }), 'out');
        await S.anim(700, t => S.css('.mn', { transform: 'scale(' + (.3 + .7 * t) + ')', opacity: Math.min(1, t * 2) }), 'out');
        await S.w(1300);
      },
    },
    demo: {
      html: '<div class="phone"><div class="ct"><div class="between"><span class="t3">사진 1장</span><span class="mb2">' + I.moreV + '</span></div><div class="im5 c3 mt8"></div></div>' +
        '<div class="mn2"><span>공유</span><span class="dl2">삭제</span></div><div class="dim"></div><div class="dg2"><b>삭제할까요?</b><div class="sm mut mt4">되돌릴 수 없어요.</div><div class="bt2"><span>취소</span><span class="ok">삭제</span></div></div></div>',
      css: '$ .ct{padding:16px 10px}$ .mb2{display:grid}$ .mb2 .ic{width:14px;height:14px}$ .im5{height:110px;border-radius:8px}' +
        '$ .mn2{position:absolute;right:10px;top:34px;width:76px;padding:4px;border:1px solid var(--ln);border-radius:8px;background:#fff;transform-origin:100% 0;transform:scale(.9);opacity:0;transition:transform .2s ease-out,opacity .2s}$ .mn2.on{transform:none;opacity:1}$ .mn2 span{display:block;padding:5px 6px;font-size:10px;border-radius:5px}$ .dl2{color:#f04452}' +
        '$ .dim{position:absolute;inset:0;background:rgba(0,0,0,.35);opacity:0;transition:opacity .2s}$ .dim.on{opacity:1}' +
        '$ .dg2{position:absolute;left:12px;right:12px;top:52px;padding:12px;border-radius:12px;background:#fff;transform:scale(.9);opacity:0;transition:transform .22s ease-out,opacity .22s}$ .dg2.on{transform:none;opacity:1}$ .dg2 b{font-size:11.5px}' +
        '$ .bt2{display:flex;gap:6px;margin-top:10px}$ .bt2 span{flex:1;padding:6px 0;border-radius:7px;background:var(--bg2);font-size:10px;text-align:center}$ .bt2 .ok{background:#f04452;color:#fff}',
      play: async S => {
        await S.w(300);
        await S.tap('.mb2'); S.on('.mn2');
        await S.w(900);
        await S.tap('.dl2'); S.off('.mn2'); S.on('.dim'); S.on('.dg2');
        await S.w(1400);
        await S.tap('.bt2 span'); S.off('.dg2'); S.off('.dim');
        await S.w(600); S.hide();
      },
    },
  });

  T(N, {
    id: 'parallax', ko: '패럴랙스', en: 'Parallax Scrolling',
    ai: 'Parallax scrolling',
    desc: '스크롤할 때 배경과 앞의 요소가 서로 다른 속도로 움직임',
    aka: ['패럴랙스 스크롤', '시차 스크롤', '패럴렉스', '깊이감 스크롤'],
    find: '배경은 천천히 앞은 빠르게 깊이감 스크롤 입체감 다른 속도',
    more: '스크롤할 때 배경은 천천히, 앞의 요소는 빠르게 움직이는 효과\n## 사용\n- 첫 화면([[hero|히어로]]), 소개 페이지, 이야기형 페이지\n## 효과\n- 깊이감: 평면 화면에 앞뒤 거리감을 줌\n## 구현\n- 층마다 스크롤 거리에 다른 배율을 곱함(배경 < 중간 < 앞)\n- 너무 강하면 어지러움. ‘동작 줄이기’ 설정을 켠 사용자에게는 끔\n## 대안\n- [[fade|페이드]] up: 깊이감 없이 등장만 강조할 때',
    ask: '랜딩 페이지 hero section의 배경 이미지에 parallax scrolling을 넣어 줘. 배경은 스크롤 속도의 절반으로 움직이게 해 줘.',
    rel: ['hero', 'fade', 'app-bar'],
    parts: [
      ['.sky', 'Background layer (slowest)', '배경 층 (가장 느림)', 1, .3],
      ['.mt2', 'Middle layer', '가운데 층', 1, .6],
      ['.fg', 'Foreground layer (fastest)', '앞 층 (가장 빠름)', 1, .5],
    ],
    anat: {
      html: '<div class="sp vp"><div class="sky"></div><div class="mt2"></div><div class="fg"><b>겨울 산행</b><span class="cap">지금 떠나 볼까요</span>' + [90,80,70].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div></div>',
      css: '$ .vp{width:180px;height:220px}$ .sky{position:absolute;left:0;right:0;top:0;height:120px;background:#dbe8fb}$ .mt2{position:absolute;left:0;right:0;top:60px;height:70px;background:#9fb3cf;clip-path:polygon(0 100%,0 60%,25% 15%,45% 50%,65% 5%,100% 55%,100% 100%)}' +
        '$ .fg{position:absolute;left:0;right:0;top:128px;bottom:0;background:#fff;border-top:1px solid #d1d6db;padding:10px 0 0;display:flex;flex-direction:column}$ .fg b,$ .fg .cap{padding:0 12px}$ .fg .ln2{margin-top:7px;margin-bottom:0}',
      // 페이지를 내리면 앞 층은 빨리, 뒤 층은 천천히 움직인다
      play: async S => {
        const mv = k => { S.css('.sky', { transform: 'translateY(' + -10 * k + 'px)' }); S.css('.mt2', { transform: 'translateY(' + -30 * k + 'px)' }); S.css('.fg', { transform: 'translateY(' + -90 * k + 'px)' }); };
        await S.w(400); await S.anim(1600, t => mv(t)); await S.w(700); await S.anim(1200, t => mv(1 - t));
      },
    },
    demo: {
      html: '<div class="phone"><div class="sky"></div><div class="mt2"></div><div class="fg"><b>겨울 산행</b><span>지금 떠나 볼까요</span><div class="body">' + H.lines([90, 80, 85, 70, 92, 60]) + '</div></div></div>',
      css: '$ .sky{position:absolute;left:0;right:0;top:0;height:200px;background:linear-gradient(#89a7ff,#ffd5c2)}' +
        '$ .mt2{position:absolute;left:-10px;right:-10px;top:60px;height:80px;background:linear-gradient(135deg,transparent 50%,#5c6bc0 50%) 0 0/60px 60px repeat-x,linear-gradient(225deg,transparent 50%,#5c6bc0 50%) 30px 0/60px 60px repeat-x;opacity:.75}' +
        '$ .fg{position:absolute;left:0;right:0;top:96px}$ .fg b{display:block;color:#fff;font-size:15px;padding:0 10px;text-shadow:0 1px 4px rgba(0,0,0,.2)}$ .fg span{display:block;color:#fff;font-size:9px;padding:0 10px 10px}$ .body{background:#fff;padding:6px 10px 40px;border-radius:12px 12px 0 0}',
      play: async S => {
        await S.to('.phone', { y: .75 });
        const go = async (a, b) => S.drag(0, (a - b) * .5, 1000, t => { const y = a + (b - a) * t; S.css('.fg', { transform: 'translateY(' + -y + 'px)' }); S.css('.mt2', { transform: 'translateY(' + -y * .4 + 'px)' }); S.css('.sky', { transform: 'translateY(' + -y * .15 + 'px)' }); });
        await go(0, 80); await S.w(400);
        await S.to('.phone', { y: .35, d: 300 });
        await go(80, 0);
        S.hide();
      },
    },
  });
})();
