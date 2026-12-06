/* 제스처 */
(function () {
  const N = 'gesture';

  T(N, {
    id: 'tap', ko: '탭', en: 'Tap',
    ai: 'Tap',
    desc: '손가락으로 한 번 짧게 눌렀다 떼는 동작',
    aka: ['터치', '누르기', '클릭', 'Click', 'Single tap', 'Touch'],
    find: '한번 누르기 짧게 터치 클릭 손가락으로 누름 터치 영역',
    more: '손가락으로 한 번 짧게 눌렀다 떼는 가장 기본적인 터치 동작. 마우스의 click과 같음\n## 사용\n- 버튼 누르기, 항목 열기, 선택하기 등 거의 모든 실행\n## 효과\n- 학습 필요 없음: 누구나 아는 동작이라 따로 알려 주지 않아도 됨\n## 구현\n- 누를 수 있는 영역(touch target): 최소 44×44pt(iOS), 48×48dp(Android). 아이콘이 작아도 영역은 넓게\n- 누르는 순간 색 변화나 [[ripple|리플 효과]]로 눌렸음을 즉시 알림\n## 대안\n- [[double-tap|더블 탭]], [[long-press|길게 누르기]]: 같은 자리에 기능을 하나 더 둘 때',
    ask: '목록의 작은 아이콘 버튼은 아이콘을 20px로 두고, tap 영역은 48×48px로 넓혀 줘. 누르는 동안 배경을 옅은 회색으로 바꿔 줘.',
    rel: ['double-tap', 'long-press', 'ripple', 'icon-button'],
    parts: [
      ['.ib .ic', 'Icon', '아이콘', .5, 0],
      ['.ta', 'Touch target', '누를 수 있는 영역 (48×48)', 1, .5],
      ['.tap', 'Touch point', '손가락이 닿는 점', .5, 1],
    ],
    anat: {
      side: { 0: 't', 2: 'b' },
      html: '<div class="sp"><div class="ib"><span class="ta"></span>' + I.heart + '<i class="tap"><b></b><b></b></i></div></div>',
      css: '$ .ib{position:relative;width:96px;height:96px;display:grid;place-items:center}$ .ib .ic{width:30px;height:30px;color:var(--ink)}$ .ta{position:absolute;inset:0;border:1px dashed #9aa4b0;border-radius:12px;transition:background .15s}$ .ta.on{background:rgba(25,31,40,.06)}' +
        '$ .tap{position:absolute;left:52px;top:48px;width:30px;height:30px;transition:opacity .15s}$ .tap b{position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(25,31,40,.55)}$ .tap b+b{inset:7px;background:rgba(25,31,40,.35);border:0}$ .tap.hz{opacity:0}',
      init: S => { S.on('.tap', 'hz'); },
      play: async S => {
        for (let k = 0; k < 2; k++) { await S.w(700); S.off('.tap', 'hz'); S.on('.ta'); await S.w(220); S.on('.tap', 'hz'); S.off('.ta'); }
        await S.w(800);
      },
    },
    demo: {
      html: '<div class="phone"><div class="v v0"><div class="t3">설정</div><div class="ls">' + ['알림', '개인정보', '화면'].map(t => '<div class="it2">' + t + '<span>›</span></div>').join('') + '</div></div><div class="v v1"><div class="t3">‹ 알림</div><div class="it2">푸시 알림<i class="tg"></i></div></div></div>',
      css: '$ .v{position:absolute;inset:0;background:#fff;padding:16px 8px;transition:transform .35s cubic-bezier(.3,.8,.3,1)}$ .v1{transform:translateX(100%)}$ .v1.on{transform:none}$ .ls{margin-top:6px}' +
        '$ .it2{display:flex;justify-content:space-between;align-items:center;padding:8px 6px;border-bottom:1px solid var(--ln);font-size:10.5px;transition:background .12s}$ .it2 span{color:var(--mut)}$ .it2.pressed{background:var(--bg2)}' +
        '$ .tg{width:22px;height:13px;border-radius:7px;background:var(--grn);position:relative}$ .tg::after{content:"";position:absolute;right:2px;top:2px;width:9px;height:9px;border-radius:50%;background:#fff}',
      play: async S => {
        await S.tap(S.qa('.v0 .it2')[0], { hold: 180 }); S.on('.v1'); await S.w(1300);
        await S.tap('.v1 .t3', { x: .1 }); S.off('.v1'); await S.w(600); S.hide();
      },
    },
  });

  T(N, {
    id: 'long-press', ko: '길게 누르기', en: 'Long Press / Press and Hold',
    ai: 'Long press',
    desc: '손가락을 떼지 않고 0.5초쯤 누르고 있는 동작',
    aka: ['롱프레스', '꾹 누르기', '롱 탭', '터치 앤 홀드', 'Press and Hold', 'Touch and hold'],
    find: '꾹 누르기 오래 누르면 메뉴 나옴 길게 터치 반응 확대 미리보기 공감 이모지',
    more: '손가락을 떼지 않고 약 0.5초 이상 누르고 있는 동작\n## 사용\n- 데스크톱 오른쪽 클릭과 같은 역할: 메뉴 열기, 미리 보기, 메시지에 공감 이모지 달기\n## 효과\n- 화면 정리: 자주 쓰지 않는 기능을 숨겨 두고 필요할 때 꺼냄\n## 구현\n- 0.5초가 지나면 반응, 짧은 진동으로 알림\n- 숨은 기능이라 찾기 어려움. 중요한 기능은 long press에만 두지 않음\n## 대안\n- [[context-menu|컨텍스트 메뉴]]: long press로 여는 메뉴\n- 더보기(⋯) 버튼: 눈에 보이는 곳에 같은 기능을 둘 때',
    ask: '채팅 말풍선을 long press하면 말풍선 위에 공감 이모지 6개를 보여 줘. 아래에는 답장, 복사, 삭제 context menu를 열어 줘. 0.5초가 지나면 열리게 해 줘.',
    rel: ['context-menu', 'double-tap', 'chat-bubble'],
    parts: [
      ['.bb', 'Press target', '누른 대상', 0, .5],
      ['.tap', 'Touch point', '누르고 있는 손가락', .5, 1],
      ['.hr', 'Hold timer', '누르는 시간', 1, .5],
      ['.rx', 'Reaction bar', '공감 이모지', 1, .5],
      ['.cm', 'Context menu', '컨텍스트 메뉴', 1, .5],
    ],
    anat: {
      side: { 1: 'b', 2: 'r' },
      html: '<div class="sp ch"><div class="rx sf">' + ['👍', '❤️', '😂', '😮', '😢', '🙏'].map(e => '<i>' + e + '</i>').join('') + '</div><div class="bw"><span class="bb">내일 3시에 봐요</span><i class="tap"><b></b><b></b></i><svg class="hr" viewBox="0 0 40 40"><circle cx="20" cy="20" r="16"/></svg></div>' +
        '<div class="cm sf mn"><span>' + I.reply + '답장</span><span>' + I.copy + '복사</span><span class="rd">' + I.trash + '삭제</span></div></div>',
      css: '$ .ch{width:210px;display:flex;flex-direction:column;align-items:flex-start;gap:6px}$ .rx{display:flex;gap:2px;padding:4px 6px;border-radius:18px}$ .rx i{font-style:normal;font-size:17px;width:26px;text-align:center}' +
        '$ .bw{position:relative}$ .bb{display:inline-block;padding:9px 13px;border-radius:16px 16px 16px 4px;background:var(--bg2);font-size:13px}' +
        '$ .tap{position:absolute;width:30px;height:30px}$ .tap b{position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(25,31,40,.55)}$ .tap b+b{inset:7px;background:rgba(25,31,40,.35);border:0}$ .tap{left:70px;top:6px}$ .hr{position:absolute;left:62px;top:-2px;width:46px;height:46px;transform:rotate(-90deg)}$ .hr circle{fill:none;stroke:var(--b);stroke-width:2.5;stroke-dasharray:101;stroke-dashoffset:0}' +
        '$ .cm{width:140px}$ .rd,$ .cm .rd .ic{color:var(--red)}$ .rx,$ .cm{transition:opacity .2s,transform .2s}$ .hz{opacity:0;transform:scale(.9)}$ .tap.hz,$ .hr.hz{transform:none}',
      init: S => { S.on('.rx', 'hz'); S.on('.cm', 'hz'); S.on('.tap', 'hz'); S.css('.hr circle', { strokeDashoffset: 101 }); },
      play: async S => {
        await S.w(500); S.off('.tap', 'hz');
        await S.anim(600, t => S.css('.hr circle', { strokeDashoffset: 101 * (1 - t) }), 'lin');
        S.off('.rx', 'hz'); S.off('.cm', 'hz'); S.on('.tap', 'hz'); S.on('.hr', 'hz');
        await S.w(1600);
      },
    },
    demo: {
      html: '<div class="phone"><div class="cw"><div class="me">점심 뭐 먹을까요?</div><div class="yo"><span class="bb">내일 3시에 봐요</span></div><div class="me">좋아요</div></div><div class="dim"></div>' +
        '<div class="rx">' + ['👍', '❤️', '😂', '😮', '😢'].map(e => '<i>' + e + '</i>').join('') + '</div><div class="cm"><span>답장</span><span>복사</span><span class="rd">삭제</span></div>' +
        '<svg class="hr" viewBox="0 0 40 40"><circle cx="20" cy="20" r="16"/></svg></div>',
      css: '$ .cw{padding:22px 8px;display:flex;flex-direction:column;gap:6px;font-size:9.5px}$ .me,$ .bb{padding:6px 9px;border-radius:12px;max-width:80%}$ .me{align-self:flex-end;background:var(--b);color:#fff}$ .bb{display:inline-block;background:var(--bg2);transition:transform .2s;position:relative;z-index:3}$ .bb.on{transform:scale(1.06)}' +
        '$ .dim{position:absolute;inset:0;background:rgba(25,31,40,.35);opacity:0;transition:opacity .2s;z-index:2}$ .dim.on{opacity:1}' +
        '$ .rx{position:absolute;left:8px;top:22px;display:flex;gap:1px;padding:3px 5px;border-radius:14px;background:#fff;z-index:4;opacity:0;transform:translateY(6px) scale(.9);transition:all .2s}$ .rx i{font-style:normal;font-size:12px;width:18px;text-align:center;transition:transform .15s}$ .rx i.on{transform:scale(1.35) translateY(-2px)}' +
        '$ .cm{position:absolute;left:8px;top:86px;width:84px;background:#fff;border-radius:9px;padding:3px;z-index:4;opacity:0;transform:scale(.9);transform-origin:top left;transition:all .2s;font-size:9.5px}$ .cm span{display:block;padding:5px 7px}$ .cm .rd{color:var(--red)}$ .rx.on,$ .cm.on{opacity:1;transform:none}' +
        '$ .hr{position:absolute;width:40px;height:40px;margin:-20px;transform:rotate(-90deg);z-index:6;opacity:0}$ .hr circle{fill:none;stroke:#fff;stroke-width:3;stroke-dasharray:101;stroke-dashoffset:101}$ .hr.on{opacity:1}',
      play: async S => {
        await S.to('.bb', { x: .4 });
        const p = S.pt('.bb', .4, .5);
        S.css('.hr', { left: p.x + 'px', top: p.y + 'px' }); S.on('.hr'); S.down();
        await S.anim(600, t => S.css('.hr circle', { strokeDashoffset: 101 * (1 - t) }), 'lin');
        S.off('.hr'); S.css('.hr circle', { strokeDashoffset: 101 });
        S.on('.bb'); S.on('.dim'); S.on('.rx'); S.on('.cm');
        await S.w(250); S.down(false);
        await S.w(900);
        await S.to('.rx i:nth-child(2)', { d: 350 }); S.on('.rx i:nth-child(2)'); await S.tap(null);
        S.off('.rx'); S.off('.cm'); S.off('.dim'); S.off('.bb'); S.off('.rx i');
        await S.w(500); S.hide();
      },
    },
  });

  T(N, {
    id: 'swipe', ko: '스와이프', en: 'Swipe',
    ai: 'Swipe gesture',
    desc: '손가락으로 화면을 빠르게 쓸어 넘기는 동작',
    aka: ['밀기', '쓸어넘기기', '플링', '스와이프 제스처', '틴더 스와이프'],
    find: '옆으로 밀기 넘기기 쓸어넘기기 카드 좌우로 넘기기 손가락으로 밀기',
    more: '손가락을 대고 한 방향으로 빠르게 미는 동작\n## 사용\n- 사진·카드 넘기기, 뒤로 가기, 좋아요·싫어요 고르기\n## 효과\n- 빠른 탐색: 버튼을 찾지 않고 화면 어디서나 넘김\n- 직관성: 실제 종이를 넘기는 동작과 닮음\n## 구현\n- 미는 거리와 속도가 기준을 넘으면 넘김, 아니면 제자리로 돌아옴\n- 넘길 수 있다는 단서를 줌(예: 옆 카드가 살짝 보임, [[page-indicator|페이지 인디케이터]])\n## 대안\n- [[swipe-action|밀어서 삭제]]: 목록 항목을 밀어 버튼을 꺼냄\n- [[edge-swipe|가장자리 스와이프]]: 화면 끝에서 시작',
    ask: '추천 카드에 swipe gesture를 넣어 줘. 오른쪽으로 밀면 ‘관심 있음’, 왼쪽으로 밀면 ‘관심 없음’으로 처리해 줘. 처리된 카드는 화면 밖으로 날려 줘.',
    rel: ['swipe-action', 'carousel', 'dropdown-menu'],
    parts: [
      ['.top', 'Swipeable card', '넘길 카드', 0, .5],
      ['.lk3', 'Like stamp', '좋아요 표시', .5, 0],
      ['.b2x', 'Next card', '다음 카드', .5, 1],
    ],
    anat: {
      side: { 1: 't' },
      html: '<div class="sp st"><div class="cd2 b2x"></div><div class="cd2 top"><div class="ph3"></div><b>북한산 둘레길</b><span class="cap">난이도 쉬움 · 2시간</span><i class="lk3">좋아요</i></div><span class="ar">→</span></div>',
      css: '$ .st{width:200px;height:210px}$ .cd2{position:absolute;left:20px;top:0;width:150px;height:190px;border-radius:12px;background:#fff;border:1px solid #d1d6db}$ .b2x{top:12px;transform:scale(.94);background:#f8f9fb}' +
        '$ .top{transform:translateX(14px) rotate(7deg);transform-origin:50% 100%;padding:8px;display:flex;flex-direction:column;gap:2px}$ .ph3{height:110px;border-radius:8px;background:#c3e4d4;margin-bottom:6px}' +
        '$ .lk3{position:absolute;left:14px;top:18px;font-style:normal;font-weight:800;font-size:13px;color:var(--grn);border:2px solid var(--grn);border-radius:6px;padding:2px 6px;transform:rotate(-12deg);background:rgba(255,255,255,.85)}$ .ar{position:absolute;right:0;top:80px;font-size:20px;color:#9aa4b0}$ .top{cursor:grab;touch-action:none;user-select:none}$ .top.go{transition:transform .3s,opacity .3s}$ .ar.hz{opacity:0}',
      // 직접 해 보기: 카드를 옆으로 끌어 넘긴다. 오른쪽으로 끌면 좋아요 표시가 진해진다
      live: (root, api) => {
        const c = root.querySelector('.top'), lk = root.querySelector('.lk3');
        let x = 14;
        const set = v => { x = v; c.style.transform = 'translateX(' + v + 'px) rotate(' + Math.sign(v) * (Math.min(Math.abs(v), 14) / 2 + Math.max(0, Math.abs(v) - 14) / 10) + 'deg)'; lk.style.opacity = api.clamp(v / 40); };
        let x0 = 14;
        api.drag(c, (dx, dy, e, first) => { if (first) { x0 = x; c.classList.remove('go'); root.querySelector('.ar').classList.add('hz'); } set(x0 + dx); }, () => {
          c.classList.add('go');
          if (Math.abs(x) < 90) return set(0);
          set(x > 0 ? 260 : -260); c.style.opacity = 0;
          setTimeout(() => { c.classList.remove('go'); set(0); requestAnimationFrame(() => { c.classList.add('go'); c.style.opacity = 1; }); }, 350);
        });
      },
    },
    demo: {
      html: '<div class="sp4"><div class="cd2 b3"></div><div class="cd2 b2x"></div><div class="cd2 top"><div class="ph3 c2"></div><b>북한산 둘레길</b><span>난이도 쉬움 · 2시간</span><i class="lk3">좋아요</i><i class="no2">별로</i></div></div>',
      css: '$ .sp4{position:relative;width:140px;height:170px}$ .cd2{position:absolute;inset:0;background:#fff;border-radius:16px;box-shadow:0 4px 14px rgba(30,40,70,.12);padding:8px;display:flex;flex-direction:column}' +
        '$ .b3{transform:translateY(10px) scale(.9)}$ .b2x{transform:translateY(5px) scale(.95)}$ .ph3{flex:1;border-radius:10px}$ .cd2 b{font-size:12px;margin-top:6px}$ .cd2 span{font-size:9.5px;color:var(--mut)}' +
        '$ .lk3,$ .no2{position:absolute;top:16px;font-style:normal;font-size:12px;font-weight:900;padding:2px 6px;border:2.5px solid;border-radius:6px;opacity:0}$ .lk3{left:14px;color:#0ca678;transform:rotate(-14deg)}$ .no2{right:14px;color:var(--red);transform:rotate(14deg)}',
      play: async S => {
        const c = S.q('.top');
        await S.to(c, { y: .55 });
        await S.drag(70, -10, 500, t => { c.style.transform = 'translateX(' + 90 * t + 'px) rotate(' + 12 * t + 'deg)'; S.css('.lk3', { opacity: t }); }, 'in');
        await S.anim(250, t => { c.style.transform = 'translateX(' + (90 + 160 * t) + 'px) rotate(' + (12 + 10 * t) + 'deg)'; c.style.opacity = 1 - t; });
        await S.w(500); S.hide();
        await S.w(300);
      },
    },
  });

  T(N, {
    id: 'swipe-action', ko: '밀어서 삭제', en: 'Swipe to Delete / Swipe Actions',
    ai: 'Swipe to delete',
    desc: '목록 항목을 옆으로 밀면 삭제 같은 버튼이 드러남',
    aka: ['스와이프 액션', 'Swipe actions', '스와이프 메뉴', '숨은 버튼'],
    find: '밀어서 삭제 옆으로 밀면 빨간 삭제 버튼 왼쪽으로 밀기 리스트 밀기',
    more: '목록 항목을 옆으로 밀면 뒤에 숨은 버튼(예: 삭제, 보관)이 나오는 동작\n## 사용\n- 항목마다 같은 행동을 자주 하는 목록(예: 메일함, 알림 목록)\n## 효과\n- 화면 정리: 버튼을 숨겨 목록이 깔끔함\n- 빠른 처리: 항목을 열지 않고 바로 처리\n## 구현\n- 조금 밀면 버튼이 드러나고, 끝까지 밀면 바로 실행\n- 삭제 뒤에는 [[toast|토스트]](snackbar)로 실행 취소를 줌\n- 숨은 기능이므로 같은 기능을 메뉴에도 둠\n## 대안\n- [[long-press|길게 누르기]]로 여는 메뉴',
    ask: '알림 목록 항목에 swipe actions를 넣어 줘. 왼쪽으로 밀면 빨간 삭제 버튼을 보여 줘. 끝까지 밀면 바로 삭제해 줘.',
    rel: ['toast', 'swipe', 'list'],
    parts: [
      ['.fr2.n', 'List row', '목록 행', 0, .5],
      ['.ar3', 'Secondary action', '보조 동작', .5, 0],
      ['.dl', 'Destructive action', '삭제 동작', 1, .5],
    ],
    anat: {
      html: '<div class="sp"><div class="sw3"><div class="fr2"><b>주문하신 상품이 출발했어요</b><span class="cap">오전 10:24</span></div><span class="ar3">' + I.box + '보관</span><span class="dl">' + I.trash + '삭제</span></div><div class="sw3"><div class="fr2 n"><b>리뷰를 남기면 포인트 적립</b><span class="cap">어제</span></div><span class="ar3">' + I.box + '보관</span><span class="dl">' + I.trash + '삭제</span></div></div>',
      css: '$ .sp{width:260px;border:1px solid #d1d6db;border-radius:10px;overflow:hidden;background:#fff}$ .sw3{display:flex;height:52px}$ .sw3+.sw3{border-top:1px solid var(--ln)}' +
        '$ .fr2{flex:none;width:150px;margin-left:-40px;padding:8px 12px 8px 52px;display:flex;flex-direction:column;justify-content:center;white-space:nowrap;overflow:hidden;font-size:12px;background:#fff}$ .fr2.n{width:260px;margin:0;padding-left:12px}' +
        '$ .ar3,$ .dl{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;color:#fff;font-size:11px;font-weight:700}$ .ar3{background:#8b95a1}$ .dl{background:var(--red)}$ .ar3 .ic,$ .dl .ic{width:16px;height:16px}$ .ar3,$ .dl{min-width:0;overflow:hidden;cursor:pointer}$ .sw3{transition:height .25s}$ .sw3.gone{height:0;border:0}$ .fr2{touch-action:none;cursor:grab;user-select:none}$ .fr2.go{transition:width .25s}',
      // 직접 해 보기: 행을 왼쪽으로 밀어 버튼을 꺼내고, 버튼을 누른다
      live: (root, api) => {
        root.querySelectorAll('.sw3').forEach(row => {
          const f = row.querySelector('.fr2');
          let o = f.classList.contains('n') ? 0 : 150, o0 = o;
          const set = v => { o = v; f.style.cssText = 'width:' + (300 - v) + 'px;margin-left:-40px;padding-left:52px'; };
          set(o);
          api.drag(f, (dx, dy, e, first) => { if (first) { o0 = o; f.classList.remove('go'); } set(api.clamp(o0 - dx, 0, 170)); }, () => { f.classList.add('go'); set(o > 70 ? 150 : 0); });
          row.addEventListener('click', e => {
            if (e.target.closest('.ar3')) { f.classList.add('go'); set(0); }
            if (e.target.closest('.dl')) { row.classList.add('gone'); setTimeout(() => { f.classList.remove('go'); set(0); row.classList.remove('gone'); api.relayout(); }, 1400); }
          });
        });
      },
    },
    demo: {
      html: '<div class="scr" style="padding:8px"><div class="sw3"><div class="bk2"><span class="ar3">' + I.box + '보관</span><span class="dl">' + I.trash + '삭제</span></div><div class="fr2">' + H.rows([['주문하신 상품이 출발했어요', '오전 10:24', 'c3']]) + '</div></div><div class="sw3 mt4"><div class="fr2">' + H.rows([['리뷰를 남기면 포인트 적립', '어제', 'c4']]) + '</div></div></div>',
      css: '$ .sw3{position:relative;border-radius:10px;overflow:hidden}$ .bk2{position:absolute;inset:0;display:flex;justify-content:flex-end}$ .bk2 span{width:56px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;color:#fff;font-size:9px;font-weight:700}' +
        '$ .bk2 .ic{width:14px;height:14px}$ .ar3{background:#8b95a1}$ .dl{background:var(--red)}$ .fr2{position:relative;background:#fff}$ .row{background:var(--bg2);margin:0 !important}',
      play: async S => {
        const fr = S.q('.fr2');
        await S.to(fr, { x: .8 });
        await S.drag(-100, 0, 600, t => fr.style.transform = 'translateX(' + (-112 * t) + 'px)', 'out');
        await S.w(1000);
        await S.tap('.dl');
        S.css('.sw3:first-child', { transition: 'max-height .3s, opacity .3s', maxHeight: '0px', opacity: 0 });
        await S.w(900); S.hide();
      },
    },
  });

  T(N, {
    id: 'drag-drop', ko: '드래그', en: 'Drag and Drop / Drag to Reorder',
    ai: 'Drag and drop',
    desc: '손잡이를 잡고 끌어 항목 순서를 바꾸는 방식',
    aka: ['드래그 앤 드롭', '드래그 앤 드롭 정렬', 'Drag-and-drop reordering', '순서 변경', '드래그 정렬', '재정렬', 'Reorder', 'Sortable'],
    find: '끌어서 순서 바꾸기 손잡이 점 여섯개 위아래로 옮기기 드래그',
    more: '요소를 잡고 끌어 다른 자리에 놓는 동작\n## 사용\n- 목록 순서 바꾸기, [[kanban|칸반 보드]]의 카드 옮기기, [[file-upload|파일 업로드 영역]]에 파일 넣기\n## 효과\n- 직접 조작: 실제 물건을 옮기는 것처럼 결과를 보며 바꿈\n## 구현\n- 손잡이(drag handle, ⋮⋮)를 잡고 끎\n- 끄는 항목은 살짝 떠오르고, 다른 항목은 비켜서 자리를 내줌\n- 놓을 자리는 선(drop indicator)으로 표시\n- 키보드와 화면 낭독기 사용자를 위해 ‘위로·아래로’ 버튼도 둠\n## 대안\n- 위·아래 화살표 버튼: 항목이 적을 때',
    ask: '즐겨찾기 목록에 drag-and-drop reordering을 넣어 줘. 항목 오른쪽에 drag handle을 둬. 끄는 항목은 살짝 떠오르게 해 줘.',
    rel: ['kanban', 'file-upload', 'list'],
    parts: [
      ['.di.cur span', 'Drag handle', '끌기 손잡이', 1, .5],
      ['.di.cur', 'Draggable item', '옮길 항목', 0, .5],
      ['.slot', 'Drop indicator', '놓을 자리', 0, .5],
    ],
    anat: {
      html: '<div class="sp">' + [['#ffd0be', '출근 루틴', ''], ['#cfe0ff', '운동 기록', ' lift cur'], ['', '', ' slot'], ['#c3f0dc', '장보기', ''], ['#f8e3a8', '독서 메모', '']].map(d => '<div class="di' + d[2] + '">' + (d[1] ? '<i style="background:' + d[0] + '"></i>' + d[1] + '<span>' + I.grip + '</span>' : '') + '</div>').join('') + '</div>',
      css: '$ .sp{width:210px;display:flex;flex-direction:column;gap:6px}$ .di{display:flex;align-items:center;gap:8px;height:38px;padding:0 10px;border-radius:8px;background:#fff;border:1px solid #d1d6db;font-size:12.5px}$ .di i{width:20px;height:20px;border-radius:5px}' +
        '$ .di span{margin-left:auto;color:#9aa4b0}$ .di span .ic{width:16px;height:16px}$ .lift{border:1.5px solid var(--b);transform:translateX(12px) rotate(-2deg)}$ .slot{border:1.5px dashed #9aa4b0;background:none}' +
        '$ .di:not(.slot){cursor:grab;touch-action:none}$ .di.drag{cursor:grabbing;position:relative;z-index:2;transition:none}$ .di.lift.drag{transform:none}',
      // 항목을 잡고 위아래로 끌면 순서가 바뀐다. 끄는 동안 원래 자리에 놓을 자리가 보인다
      live: (root, api) => {
        const sp = root.querySelector('.sp');
        sp.addEventListener('pointerdown', e => {
          const it = e.target.closest('.di');
          if (!it || it.classList.contains('slot')) return;
          e.preventDefault();
          sp.querySelectorAll('.lift,.cur').forEach(d => d.classList.remove('lift', 'cur'));
          let slot = sp.querySelector('.slot');
          if (!slot) { slot = document.createElement('div'); slot.className = 'di slot'; }
          it.after(slot);
          it.classList.add('lift', 'cur', 'drag');
          const top0 = it.offsetTop, y0 = e.clientY;
          it.style.position = 'absolute'; it.style.width = it.offsetWidth + 'px'; it.style.top = top0 + 'px';
          it.setPointerCapture(e.pointerId);
          const move = ev => {
            const y = top0 + ev.clientY - y0;
            it.style.transform = 'translate(12px,' + (ev.clientY - y0) + 'px) rotate(-2deg)';
            const mid = y + it.offsetHeight / 2;
            const rows = [...sp.children].filter(d => d !== it && d !== slot);
            const after = rows.filter(d => d.offsetTop + d.offsetHeight / 2 < mid).pop();
            if (after) after.after(slot); else sp.prepend(slot);
            api.relayout();
          };
          const up = () => {
            it.removeEventListener('pointermove', move); it.removeEventListener('pointerup', up); it.removeEventListener('pointercancel', up);
            slot.replaceWith(it);
            it.classList.remove('lift', 'drag'); it.style.cssText = '';
            api.relayout();
          };
          it.addEventListener('pointermove', move); it.addEventListener('pointerup', up); it.addEventListener('pointercancel', up);
        });
      },
    },
    demo: {
      html: '<div class="scr" style="padding:10px"><div class="dl2"><div class="di" data-i="0"><i class="c1"></i>출근 루틴<span>' + I.grip + '</span></div><div class="di" data-i="1"><i class="c3"></i>운동 기록<span>' + I.grip + '</span></div><div class="di" data-i="2"><i class="c2"></i>장보기<span>' + I.grip + '</span></div><div class="di" data-i="3"><i class="c4"></i>독서 메모<span>' + I.grip + '</span></div></div></div>',
      css: '$ .dl2{position:relative;height:148px}$ .di{position:absolute;left:0;right:0;height:34px;display:flex;align-items:center;gap:8px;padding:0 8px;border-radius:9px;background:var(--bg2);font-weight:600;transition:transform .25s,box-shadow .2s}' +
        '$ .di i{width:20px;height:20px;border-radius:6px}$ .di span{margin-left:auto;color:#b0b8c1}$ .di.up{box-shadow:0 10px 20px rgba(0,0,0,.18);background:#fff;z-index:2;transition:box-shadow .2s}',
      init: S => S.qa('.di').forEach((d, k) => d.style.transform = 'translateY(' + k * 38 + 'px)'),
      play: async S => {
        const ds = S.qa('.di');
        const d = ds[0];
        await S.to(d.querySelector('span'));
        d.classList.add('up');
        S.down();
        await S.w(200);
        await S.drag(0, 76, 900, t => {
          const y = 76 * t;
          d.style.transform = 'translateY(' + y + 'px) scale(1.03)';
          ds[1].style.transform = 'translateY(' + (y > 19 ? 0 : 38) + 'px)';
          ds[2].style.transform = 'translateY(' + (y > 57 ? 38 : 76) + 'px)';
        });
        d.style.transform = 'translateY(76px)'; d.classList.remove('up');
        await S.w(1000); S.hide();
      },
    },
  });

  T(N, {
    id: 'pinch-zoom', ko: '핀치', en: 'Pinch to Zoom',
    ai: 'Pinch to zoom',
    desc: '두 손가락을 벌리거나 오므려 확대·축소하는 동작',
    aka: ['핀치 줌', '두 손가락 확대', '줌 인 줌 아웃', '핀치 아웃'],
    find: '두 손가락 벌리기 확대 축소 사진 크게 보기 지도 확대',
    more: '두 손가락을 벌려 확대하고, 오므려 축소하는 동작\n## 사용\n- 사진 뷰어, 지도, 문서처럼 세부를 봐야 하는 화면\n## 효과\n- 자유로운 확대: 원하는 곳을 원하는 만큼 확대\n## 구현\n- 두 손가락 사이의 가운데를 기준으로 확대\n- 최소·최대 배율을 정하고, 넘으면 살짝 늘어났다 돌아옴\n## 대안\n- [[double-tap|더블 탭]]: 한 손으로 정해진 배율만큼 확대\n- +·− 버튼: 마우스 사용자',
    ask: '상품 이미지 lightbox에 pinch to zoom을 넣어 줘. 최대 3배까지 확대되게 해 줘.',
    rel: ['lightbox', 'toggle-button'],
    parts: [
      ['.map', 'Zoomable content', '확대할 내용', 0, .5],
      ['.pn2', 'Map pin', '지도 핀', 1, .5],
    ],
    anat: {
      html: '<div class="sp map"><div class="zm"><i class="rd1"></i><i class="rd2"></i><i class="pn2">' + I.pin + '</i></div><i class="f f1"></i><i class="f f2"></i><em class="a1">↖</em><em class="a2">↘</em></div>',
      css: '$ .map{width:210px;height:170px;border-radius:10px;overflow:hidden;background:#e6efe1;border:1px solid #d1d6db}$ .rd1,$ .rd2{position:absolute;background:#fff}$ .rd1{left:0;right:0;top:70px;height:14px}$ .rd2{top:0;bottom:0;left:120px;width:12px}' +
        '$ .pn2{position:absolute;left:96px;top:52px;color:var(--red)}$ .pn2 .ic{width:30px;height:30px}' +
        '$ .f{position:absolute;width:26px;height:26px;border-radius:50%;background:rgba(25,31,40,.3);border:1.5px solid rgba(25,31,40,.55)}$ .f1{left:40px;top:28px}$ .f2{left:150px;top:116px}$ .a1,$ .a2{position:absolute;font-style:normal;color:#4e5968;font-size:15px}$ .a1{left:22px;top:8px}$ .a2{left:176px;top:138px}$ .zm{position:absolute;inset:0;transform-origin:110px 70px}',
      // 두 손가락이 벌어지면 지도가 커지고, 모이면 작아진다
      play: async S => {
        const go = (a, b) => S.anim(1100, t => {
          const k = a + (b - a) * t;
          S.css('.zm', { transform: 'scale(' + (1 + k * .8) + ')' });
          S.css('.f1', { transform: 'translate(' + -k * 24 + 'px,' + -k * 18 + 'px)' }); S.css('.f2', { transform: 'translate(' + k * 24 + 'px,' + k * 18 + 'px)' });
          S.css('.a1,.a2', { opacity: 1 - k });
        });
        await S.w(400); await go(0, 1); await S.w(900); await go(1, 0); await S.w(500);
      },
    },
    demo: {
      html: '<div class="phone" style="background:#111"><div class="zm"><div class="map"><i class="pn2">' + I.pin + '</i></div></div><i class="f1x"></i><i class="f2x"></i></div>',
      css: '$ .zm{position:absolute;inset:0;overflow:hidden}$ .map{position:absolute;inset:0;background:linear-gradient(90deg,transparent 47%,#fff 47% 53%,transparent 53%),linear-gradient(0deg,transparent 30%,#ffe8a3 30% 36%,transparent 36%),linear-gradient(35deg,transparent 60%,#cfe8c4 60%),#e9eef3;transform-origin:50% 45%}' +
        '$ .pn2{position:absolute;left:50%;top:45%;transform:translate(-50%,-100%);color:var(--red)}$ .pn2 .ic{width:22px;height:22px;fill:#ffc9c9}' +
        '$ .f1x,$ .f2x{position:absolute;width:24px;height:24px;margin:-12px;border-radius:50%;background:rgba(25,31,40,.3);border:2px solid #fff;opacity:0;transition:opacity .2s;z-index:3}',
      play: async S => {
        const f1 = S.q('.f1x'), f2 = S.q('.f2x'), m = S.q('.map');
        const cx = 70, cy = 85;
        S.css('.f1x,.f2x', { opacity: 1 });
        const set = (d, s) => { f1.style.left = (cx - d) + 'px'; f1.style.top = (cy + d) + 'px'; f2.style.left = (cx + d) + 'px'; f2.style.top = (cy - d) + 'px'; m.style.transform = 'scale(' + s + ')'; };
        set(10, 1); await S.w(400);
        await S.anim(900, t => set(10 + 30 * t, 1 + 1.6 * t));
        await S.w(700);
        await S.anim(900, t => set(40 - 30 * t, 2.6 - 1.6 * t));
        S.css('.f1x,.f2x', { opacity: 0 });
        await S.w(400);
      },
    },
  });

  T(N, {
    id: 'double-tap', ko: '더블 탭', en: 'Double Tap',
    ai: 'Double tap',
    desc: '같은 자리를 빠르게 두 번 누르는 동작',
    aka: ['두 번 탭', '더블 클릭', '톡톡', '더블탭 좋아요', 'Double tap to like', 'Double tap to zoom'],
    find: '두번 톡톡 누르면 하트 사진 두번 누르기 좋아요 확대',
    more: '같은 자리를 0.3초 안에 두 번 누르는 동작. 마우스의 더블 클릭과 같음\n## 사용\n- SNS 사진의 좋아요(가운데에 큰 하트가 떴다 사라짐)\n- 사진·지도의 확대(2배) 또는 원래 크기로 돌아가기\n## 효과\n- 빠른 반응: 버튼을 찾지 않고 사진 어디서나 좋아요\n## 구현\n- 한 번 누르기는 0.3초 기다린 뒤 실행해야 두 동작을 구분함\n- 숨은 기능이므로 같은 기능을 버튼으로도 둠 → [[toggle-button|좋아요 버튼]]\n## 대안\n- [[pinch-zoom|핀치]]: 확대 정도를 직접 정할 때',
    ask: '피드 사진을 double tap하면 like button을 켜 줘. 사진 가운데에 흰 하트를 0.8초 동안 크게 보여 줘.',
    rel: ['toggle-button', 'pinch-zoom', 'long-press'],
    parts: [
      ['.ph5', 'Tap target', '누르는 사진', 0, .5],
      ['.tap', 'Double tap', '두 번 누르기', .5, 1],
      ['.bh', 'Heart burst', '가운데 큰 하트', 1, .3],
    ],
    anat: {
      side: { 1: 'b' },
      html: '<div class="sp ph5"><span class="bh">' + I.heart + '</span><i class="tap"><b></b><b></b></i></div>',
      css: '$ .ph5{width:170px;height:150px;border-radius:10px;background:#f3d9cb}$ .bh{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%)}$ .bh .ic{width:56px;height:56px;color:#fff;fill:#fff}' +
        '$ .bh{transition:opacity .25s,transform .35s cubic-bezier(.3,1.6,.5,1)}$ .bh.hz{opacity:0;transform:translate(-50%,-50%) scale(.4)}$ .tap{transition:opacity .15s}$ .tap.hz{opacity:0}' +
        '$ .tap{position:absolute;width:30px;height:30px}$ .tap b{position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(25,31,40,.55)}$ .tap b+b{inset:7px;background:rgba(25,31,40,.35);border:0}$ .tap{left:110px;top:108px}',
      init: S => { S.on('.bh', 'hz'); S.on('.tap', 'hz'); },
      play: async S => {
        await S.w(500); S.off('.tap', 'hz'); await S.w(120); S.on('.tap', 'hz'); await S.w(100); S.off('.tap', 'hz'); await S.w(120); S.on('.tap', 'hz');
        S.off('.bh', 'hz'); await S.w(900); S.on('.bh', 'hz'); await S.w(600);
      },
    },
    demo: {
      html: '<div class="scr" style="width:200px"><div class="hstack" style="margin-bottom:6px"><div class="th c4" style="width:18px;height:18px;border-radius:50%"></div><span class="t3" style="font-size:10px">홍길동</span></div><div class="ph5 th c1"><span class="bh">' + I.heart + '</span></div><div class="hstack mt8"><span class="lk"><span class="h">' + I.heart + '</span></span><span class="sm mut n">좋아요 128개</span></div></div>',
      css: '$ .ph5{width:100%;height:100px;display:grid;place-items:center}$ .bh{opacity:0;transform:scale(0)}$ .bh .ic{width:46px;height:46px;fill:#fff;color:#fff;stroke:none}$ .bh.on{animation:bh .9s forwards}' +
        '@keyframes bh{0%{opacity:0;transform:scale(0)}20%{opacity:1;transform:scale(1.2)}35%{transform:scale(.95)}50%{transform:scale(1)}80%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.1) translateY(-20px)}}' +
        '$ .h .ic{width:18px;height:18px;color:#8b95a1;transition:color .2s,fill .2s}$ .lk.on .h .ic{color:var(--red);fill:var(--red);animation:pop .4s}@keyframes pop{30%{transform:scale(.7)}60%{transform:scale(1.25)}}',
      play: async S => {
        await S.to('.ph5', { x: .6, y: .6 });
        await S.tap(null); await S.w(10); await S.tap(null);
        S.on('.bh'); S.on('.lk'); S.txt('.n', '좋아요 129개');
        await S.w(1400); S.hide();
        await S.w(400); S.off('.bh'); S.off('.lk'); S.txt('.n', '좋아요 128개');
      },
    },
  });

  T(N, {
    id: 'pull-to-refresh', ko: '당겨서 새로고침', en: 'Pull to Refresh',
    ai: 'Pull to refresh',
    desc: '목록 맨 위에서 아래로 당겼다 놓으면 새로 불러옴',
    aka: ['풀 투 리프레시', '아래로 당겨 새로고침', 'PTR'],
    find: '아래로 당기면 새로고침 위에서 끌어내리기 빙글 돌고 새 글',
    more: '목록 맨 위에서 아래로 끌었다가 놓으면 최신 내용을 다시 불러오는 동작\n## 사용\n- 새 내용이 계속 쌓이는 모바일 목록(예: 피드, 메일함)\n## 효과\n- 사용자 주도: 원할 때 바로 새 내용을 확인\n- 자리 절약: 새로고침 버튼이 필요 없음\n## 구현\n- 끄는 동안 [[spinner|스피너]]가 나타나고, 놓으면 불러오기 시작\n- overscroll bounce: 새로고침이 없는 목록 끝에서 더 당기면 살짝 늘어났다 돌아옴. 끝에 닿았다는 신호. iOS 이름 rubber-band effect\n## 대안\n- 새 글 알림 띠(‘새 글 3개’): 새 내용을 자동으로 받아 알려 줄 때',
    ask: '알림 목록에 pull to refresh를 넣어 줘. 끌어내리면 위에 spinner를 보여 줘. 손을 놓으면 새 알림을 맨 위에 추가해 줘. 목록 맨 아래에서는 overscroll bounce만 보여 줘.',
    rel: ['pagination', 'spinner'],
    parts: [
      ['.rf', 'Refresh indicator', '새로고침 표시', 1, .5],
      ['.ls', 'List', '목록', 0, .5],
      ['.vp', 'Overscroll bounce', '오버스크롤 바운스', .5, 1],
    ],
    anat: {
      html: '<div class="sp vp"><div class="rf"><i class="spin"></i></div><div class="ls">' + ['주문이 접수됐어요', '쿠폰이 도착했어요', '리뷰를 남겨 주세요', '배송이 시작됐어요'].map(x => '<div class="li3">' + x + '</div>').join('') + '</div></div>',
      css: '$ .vp{width:170px;height:210px;background:#f8f9fb}$ .rf{height:50px;display:grid;place-items:center}$ .spin{animation:none;width:22px;height:22px}$ .ls{background:#fff;border-top:1px solid #d1d6db;border-radius:10px 10px 0 0}' +
        '$ .li3{padding:10px 12px;font-size:12px;border-bottom:1px solid var(--ln)}$ .vp{overflow:hidden;touch-action:none;cursor:grab;user-select:none}$ .go .rf,$ .go .ls{transition:transform .3s}$ .spin.on{animation:spin .8s linear infinite}$ .li3.nw{background:var(--b2)}',
      // 직접 해 보기: 목록을 아래로 당겼다 놓으면 새로고침한다
      live: (root, api) => {
        const vp = root.querySelector('.vp'), sp = root.querySelector('.spin'), ls = root.querySelector('.ls');
        let y = 0, y0 = 0, busy = false;
        const set = v => { y = v; [root.querySelector('.rf'), ls].forEach(e => e.style.transform = 'translateY(' + v + 'px)'); sp.style.transform = 'rotate(' + (v + 50) * 5 + 'deg)'; };
        api.drag(vp, (dx, dy, e, first) => { if (busy) return false; if (first) { y0 = y; vp.classList.remove('go'); } set(api.clamp(y0 + dy * .5, -50, 50)); }, () => {
          vp.classList.add('go');
          if (y < -10) return set(-50);
          busy = true; set(0); sp.style.transform = ''; sp.classList.add('on');
          setTimeout(() => {
            sp.classList.remove('on'); const n = document.createElement('div'); n.className = 'li3 nw'; n.textContent = '새 알림이 왔어요'; ls.prepend(n);
            set(-50); busy = false; setTimeout(api.relayout, 350);
          }, 1200);
        });
      },
    },
    merged: [
      { id: 'overscroll', ko: '오버스크롤 바운스', part: 'Overscroll bounce', en: 'Overscroll / Rubber-band Effect',
        aka: ['바운스 효과', '고무줄 효과', '러버밴드', '스크롤 바운스', '엣지 효과'],
        find: '끝에서 더 당기면 튕김 스크롤 끝 튕기기 늘어났다 돌아옴' },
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
    },
  });

  T(N, {
    id: 'edge-swipe', ko: '가장자리 스와이프', en: 'Edge Swipe',
    ai: 'Edge swipe',
    desc: '화면 왼쪽이나 오른쪽 끝에서 안쪽으로 미는 동작. 뒤로 가거나 메뉴를 엶',
    aka: ['엣지 스와이프', '스와이프 백', '뒤로 가기 제스처', 'Swipe back', 'Back gesture', 'Edge gesture'],
    find: '화면 왼쪽 끝에서 밀기 뒤로 가기 제스처 가장자리에서 오른쪽으로 밀기 아이폰 뒤로',
    more: '화면 가장자리(약 20px 안)에서 시작해 안쪽으로 미는 동작\n## 사용\n- iOS: 왼쪽 끝에서 오른쪽으로 밀어 이전 화면으로\n- Android: 양쪽 끝 모두 뒤로 가기\n- 앱에 따라 왼쪽 끝에서 [[drawer|내비게이션 드로어]] 열기\n## 효과\n- 한 손 조작: 화면 위쪽 뒤로 가기 버튼까지 손을 뻗지 않음\n## 구현\n- 미는 만큼 지금 화면이 따라오고 아래에 이전 화면이 드러남\n- 절반쯤 밀고 놓으면 돌아가고, 덜 밀면 제자리로\n- 가장자리에서 시작해야 일반 [[swipe|스와이프]]와 구분됨\n## 대안\n- 뒤로 가기 버튼 → [[push|푸시]] 전환과 함께',
    ask: '상세 화면에서 왼쪽 edge swipe로 뒤로 가게 해 줘. 화면이 손가락을 따라오게 하고, 40% 넘게 밀고 놓으면 목록으로 돌아가게 해 줘.',
    rel: ['swipe', 'push', 'drawer'],
    parts: [
      ['.ez', 'Edge zone', '시작 영역 (가장자리)', 0, .5],
      ['.nw', 'Current screen', '지금 화면', 1, .5],
      ['.od', 'Previous screen', '이전 화면', .3, 0],
      ['.ar', 'Swipe direction', '미는 방향', .5, 1],
    ],
    anat: {
      side: { 0: 'l', 2: 't', 3: 'b' },
      html: '<div class="sp"><div class="vp"><div class="od"><b>목록</b><i class="ln2"></i><i class="ln2"></i><i class="ln2"></i></div><div class="nw"><b>‹ 상세</b><i class="im c3"></i><i class="ln2"></i></div><i class="ez"></i><span class="ar">→</span></div></div>',
      css: '$ .vp{width:150px;height:190px}$ .od,$ .nw{position:absolute;inset:0;padding-top:12px;background:#fff}$ .od b,$ .nw b{display:block;padding:0 12px 8px;font-size:12px}$ .od{opacity:.5;transform:translateX(-18%)}' +
        '$ .nw{left:60px;border-left:1px solid #9aa4b0}$ .im{display:block;height:58px;margin:0 12px 9px;border-radius:6px}$ .ez{position:absolute;left:0;top:0;bottom:0;width:12px;background:rgba(49,130,246,.15);border-right:1px dashed var(--b)}$ .ar{position:absolute;left:24px;bottom:20px;font-size:16px;color:#4e5968}',
      init: S => { S.css('.nw', { left: '0px' }); S.css('.od', { opacity: 1, transform: 'translateX(-30%)' }); },
      play: async S => {
        await S.w(500);
        await S.anim(900, t => { S.css('.nw', { left: 60 * t + 'px' }); S.css('.od', { transform: 'translateX(' + (-30 + 12 * t) + '%)' }); }, 'out');
        await S.w(500);
        await S.anim(400, t => { S.css('.nw', { left: 60 + 90 * t + 'px' }); S.css('.od', { transform: 'translateX(' + (-18 + 18 * t) + '%)' }); }, 'out');
        await S.w(900);
      },
    },
    demo: {
      html: '<div class="phone"><div class="v v0"><div class="t3">목록</div>' + H.rows([['겨울 패딩', '89,000원', 'c1'], ['니트 베스트', '32,000원', 'c3'], ['울 머플러', '19,000원', 'c4']]) + '</div><div class="v v1"><div class="t3">‹ 상세</div><div class="th c3" style="width:100%;height:64px;margin-top:6px"></div><div class="t3 mt8">니트 베스트</div></div><i class="eg"></i></div>',
      css: '$ .v{position:absolute;inset:0;background:#fff;padding:16px 8px}$ .row{padding:5px 6px;margin-top:6px}$ .th{width:22px;height:22px}$ .v0{transform:translateX(-30%)}$ .v1{box-shadow:-8px 0 16px rgba(0,0,0,.08)}' +
        '$ .eg{position:absolute;left:0;top:0;bottom:0;width:10px;background:rgba(49,130,246,.18);opacity:0;transition:opacity .2s;z-index:3}$ .eg.on{opacity:1}',
      play: async S => {
        const v0 = S.q('.v0'), v1 = S.q('.v1'), W = 140;
        const set = t => { v1.style.transform = 'translateX(' + W * t + 'px)'; v0.style.transform = 'translateX(' + (-30 + 30 * t) + '%)'; };
        set(0);
        await S.w(500); S.on('.eg'); await S.w(400);
        await S.to('.phone', { x: .03, y: .55 });
        await S.drag(60, 0, 700, t => set(t * .43));
        S.off('.eg');
        await S.anim(300, t => set(.43 + .57 * t), 'out');
        S.hide(); await S.w(1100);
        await S.anim(400, t => set(1 - t), 'out');
      },
    },
  });
})();
