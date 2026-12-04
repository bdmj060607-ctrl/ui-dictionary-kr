/* 손동작 */
(function () {
  const N = 'gesture';

  T(N, {
    id: 'long-press', ko: '길게 누르기', en: 'Long Press',
    ai: 'Long press',
    desc: '손가락을 떼지 않고 잠시 누르고 있으면 숨은 메뉴가 나옴',
    aka: ['롱프레스', '꾹 누르기', '롱 탭', '터치 앤 홀드', 'Press and Hold'],
    find: '꾹 누르기 오래 누르면 메뉴 나옴 길게 터치 반응 확대 미리보기',
    more: '손가락을 떼지 않고 잠시 누르고 있는 동작이에요. 모바일에서 오른쪽 클릭 대신 써요. 길게 누르면 context menu나 미리보기가 열려요.',
    ask: '채팅 메시지에 long press를 넣어 줘. 길게 누르면 메시지를 살짝 키우고 위에 ‘답장·복사·삭제’ 메뉴를 열어 줘.',
    rel: ['context-menu', 'double-tap', 'swipe'],
    parts: [
      ['.tg4', 'Pressed message', '길게 누른 메시지', 0, 0],
      ['.lpm', 'Context menu', '나타난 메뉴', 1, 0],
    ],
    demo: {
      html: '<div class="phone"><div class="pg"><div class="yo">내일 몇 시에 만날까?</div><div class="me2 tg4">7시 강남역 어때?</div><div class="yo">좋아!</div></div><div class="dim"></div><div class="rg2"><svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="12"/></svg></div><div class="lpm"><span>답장</span><span>복사</span><span class="rd">삭제</span></div></div>',
      css: '$ .pg{padding:18px 8px;display:flex;flex-direction:column;gap:5px}$ .yo,$ .me2{max-width:80%;padding:6px 9px;border-radius:12px;font-size:10px;width:fit-content}$ .yo{background:var(--bg2)}$ .me2{margin-left:auto;background:var(--b);color:#fff;transition:transform .25s;position:relative;z-index:6}' +
        '$ .me2.on{transform:scale(1.08)}$ .rg2{position:absolute;width:30px;height:30px;z-index:8;pointer-events:none;opacity:0}$ .rg2 circle{fill:none;stroke:#fff;stroke-width:3;stroke-dasharray:76;stroke-dashoffset:76;transform:rotate(-90deg);transform-origin:center}' +
        '$ .lpm{position:absolute;right:8px;width:90px;background:#fff;border-radius:10px;overflow:hidden;z-index:7;opacity:0;transform:scale(.8);transform-origin:top right;transition:all .2s}$ .lpm.on{opacity:1;transform:none}$ .lpm span{display:block;padding:6px 10px;font-size:10px;font-weight:600;border-top:1px solid var(--ln)}$ .lpm span:first-child{border:0}$ .rd{color:var(--red)}',
      play: async S => {
        await S.to('.tg4');
        const p = S.pt('.tg4'), o = S.pt('.phone', 0, 0), ph = S.q('.phone');
        p.x -= o.x + ph.clientLeft; p.y -= o.y + ph.clientTop;
        S.css('.rg2', { left: p.x - 15 + 'px', top: p.y - 15 + 'px', opacity: 1 });
        S.down();
        await S.anim(700, t => S.css('.rg2 circle', { strokeDashoffset: 76 * (1 - t) }), 'lin');
        S.css('.rg2', { opacity: 0 });
        S.on('.tg4'); S.on('.dim');
        const r = S.q('.tg4').offsetTop + S.q('.tg4').offsetHeight + 24;
        S.css('.lpm', { top: r + 'px' }); S.on('.lpm');
        S.down(false);
        await S.w(1400);
        S.off('.lpm'); S.off('.tg4'); S.off('.dim');
        await S.w(400); S.hide();
      },
      live: S => {
        const tg = S.q('.tg4'), ph = S.q('.phone');
        let t, raf, t0;
        S.qa('.pg > div').forEach(m => {
          m.style.cursor = 'pointer';
          m.addEventListener('pointerdown', e => {
            const ph = S.q('.phone'), R0 = ph.getBoundingClientRect(), R = { left: R0.left + ph.clientLeft, top: R0.top + ph.clientTop }, r = m.getBoundingClientRect();
            S.css('.rg2', { left: (e.clientX - R.left - 15) + 'px', top: (e.clientY - R.top - 15) + 'px', opacity: 1 });
            t0 = performance.now();
            const step = now => { const p = Math.min(1, (now - t0) / 600); S.css('.rg2 circle', { strokeDashoffset: 76 * (1 - p) }); if (p < 1) raf = requestAnimationFrame(step); };
            raf = requestAnimationFrame(step);
            t = setTimeout(() => {
              S.css('.rg2', { opacity: 0 });
              S.qa('.pg > div').forEach(x => x.classList.remove('on')); m.classList.add('on'); S.on('.dim');
              S.css('.lpm', { top: (m.offsetTop + m.offsetHeight + 24) + 'px' }); S.on('.lpm');
            }, 600);
          });
          ['pointerup', 'pointerleave'].forEach(ev => m.addEventListener(ev, () => { clearTimeout(t); cancelAnimationFrame(raf); S.css('.rg2', { opacity: 0 }); }));
        });
        S.q('.dim').style.pointerEvents = 'auto';
        const close = () => { S.off('.lpm'); S.off('.dim'); S.qa('.pg > div').forEach(x => x.classList.remove('on')); };
        S.onTap('.dim, .lpm span', close);
      },
    },
  });

  T(N, {
    id: 'double-tap', ko: '더블 탭', en: 'Double Tap',
    ai: 'Double tap',
    desc: '같은 곳을 빠르게 두 번 톡톡 누르는 동작',
    aka: ['두 번 탭', '더블 클릭', '톡톡', '더블탭 좋아요'],
    find: '두번 톡톡 누르면 하트 사진 두번 누르기 좋아요 확대',
    more: '같은 곳을 빠르게 두 번 누르는 동작이에요. Instagram처럼 사진을 두 번 누르면 하트가 나타나며 좋아요가 눌려요. 사진과 지도에서는 확대에도 써요.',
    ask: '피드 사진에 double tap 좋아요를 넣어 줘. 두 번 누르면 가운데에 큰 하트를 보여 주고 사라지게 해 줘. 아래 like button도 함께 켜 줘.',
    rel: ['toggle-button', 'pinch-zoom', 'long-press'],
    parts: [
      ['.ph4', 'Photo', '사진', 1, 0],
      ['.bh', 'Heart burst', '가운데 큰 하트', 1, 0],
      ['.lk4', 'Like button', '좋아요 버튼', 0, 0],
      ['.n4', 'Like count', '좋아요 수', 1, .5],
    ],
    demo: {
      html: '<div class="scr" style="padding:8px;width:180px"><div class="ph4 c1"><span class="bh">' + I.heart + '</span></div><div class="hstack mt8"><span class="lk4">' + I.heart + '</span><b class="sm n4">좋아요 41개</b></div></div>',
      css: '$ .ph4{height:110px;border-radius:10px;display:grid;place-items:center}$ .bh{color:#fff;opacity:0;transform:scale(0)}$ .bh .ic{width:54px;height:54px;fill:#fff;stroke:none;filter:drop-shadow(0 4px 10px rgba(0,0,0,.2))}$ .bh.on{animation:bh .9s forwards}' +
        '@keyframes bh{0%{opacity:0;transform:scale(0)}20%{opacity:1;transform:scale(1.2)}35%{transform:scale(.95)}50%{transform:scale(1)}80%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.1) translateY(-20px)}}' +
        '$ .lk4 .ic{width:18px;height:18px;transition:all .2s}$ .lk4.on .ic{color:var(--red);fill:var(--red)}',
      play: async S => {
        await S.to('.ph4');
        await S.tap(null); await S.w(10); await S.tap(null);
        S.on('.bh'); S.on('.lk4'); S.txt('.n4', '좋아요 42개');
        await S.w(1300); S.hide();
      },
      live: S => {
        let on = false;
        const set = v => { on = v; S.q('.lk4').classList.toggle('on', on); S.txt('.n4', '좋아요 ' + (on ? 42 : 41) + '개'); };
        const ph = S.q('.ph4'); ph.style.cursor = 'pointer';
        ph.addEventListener('dblclick', () => { S.off('.bh'); void S.q('.bh').offsetWidth; S.on('.bh'); set(true); });
        S.onTap('.lk4', () => set(!on));
      },
    },
  });

  T(N, {
    id: 'swipe', ko: '스와이프', en: 'Swipe',
    ai: 'Swipe gesture',
    desc: '손가락으로 화면을 빠르게 쓸어 넘기는 동작',
    aka: ['밀기', '쓸어넘기기', '플링', '스와이프 제스처', '틴더 스와이프'],
    find: '옆으로 밀기 넘기기 쓸어넘기기 카드 좌우로 넘기기 손가락으로 밀기',
    more: '손가락을 대고 한 방향으로 빠르게 미는 동작이에요. 사진 넘기기, 카드 넘기기, 뒤로 가기에 써요.',
    ask: '추천 카드에 swipe gesture를 넣어 줘. 오른쪽으로 밀면 ‘관심 있음’, 왼쪽으로 밀면 ‘관심 없음’으로 처리해 줘. 처리된 카드는 화면 밖으로 날려 줘.',
    rel: ['swipe-action', 'carousel', 'long-press'],
    parts: [
      ['.top', 'Swipeable card', '넘길 카드', 0, 0],
      ['.lk3', 'Like stamp', '좋아요 표시', 1, 0, S => S.css('.lk3', { opacity: 1 })],
      ['.b2x', 'Next card', '다음 카드', 1, 1],
    ],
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
      live: S => {
        const T = [['북한산 둘레길', '난이도 쉬움 · 2시간', 'c2'], ['서울숲 산책', '난이도 쉬움 · 1시간', 'c3'], ['관악산 정상', '난이도 보통 · 3시간', 'c4'], ['남산 야경 코스', '난이도 쉬움 · 1시간', 'c5']];
        let k = 0;
        const c = S.q('.top');
        c.style.touchAction = 'none'; c.style.cursor = 'grab';
        let x0 = 0, y0 = 0;
        S.grab(c, (x, y, ph) => {
          if (ph === 'down') { x0 = x; y0 = y; c.style.transition = 'none'; return; }
          const dx = x - x0;
          c.style.transform = 'translate(' + dx + 'px,' + (y - y0) * .3 + 'px) rotate(' + dx / 10 + 'deg)';
          S.css('.lk3', { opacity: Math.max(0, dx / 80) }); S.css('.no2', { opacity: Math.max(0, -dx / 80) });
          if (ph === 'up') {
            c.style.transition = 'transform .3s, opacity .3s';
            if (Math.abs(dx) > 80) {
              c.style.transform = 'translateX(' + Math.sign(dx) * 260 + 'px) rotate(' + Math.sign(dx) * 25 + 'deg)'; c.style.opacity = 0;
              setTimeout(() => {
                k = (k + 1) % T.length;
                c.style.transition = 'none'; c.style.transform = ''; c.style.opacity = 1; S.css('.lk3,.no2', { opacity: 0 });
                c.querySelector('.ph3').className = 'ph3 ' + T[k][2]; c.querySelector('b').textContent = T[k][0]; c.querySelector('span').textContent = T[k][1];
              }, 320);
            } else { c.style.transform = ''; S.css('.lk3,.no2', { opacity: 0 }); }
          }
        });
      },
    },
  });

  T(N, {
    id: 'swipe-action', ko: '스와이프 액션', en: 'Swipe Actions',
    ai: 'Swipe actions',
    desc: '목록 항목을 옆으로 밀면 삭제 같은 버튼이 드러남',
    aka: ['밀어서 삭제', 'Swipe to Delete', '스와이프 메뉴', '숨은 버튼'],
    find: '밀어서 삭제 옆으로 밀면 빨간 삭제 버튼 왼쪽으로 밀기 리스트 밀기',
    more: '목록 항목을 옆으로 밀면 뒤에 숨은 ‘삭제’, ‘보관’ 버튼이 나와요. 끝까지 밀면 바로 실행되기도 해요. iOS 메일 앱이 대표적이에요.',
    ask: '알림 목록 항목에 swipe actions를 넣어 줘. 왼쪽으로 밀면 빨간 삭제 버튼을 보여 줘. 끝까지 밀면 바로 삭제해 줘.',
    rel: ['snackbar', 'swipe', 'list'],
    parts: [
      ['.sw3:first-child .fr2', 'List row', '목록 행', 0, 0],
      ['.ar3', 'Secondary action', '보조 동작', 0, 0],
      ['.dl', 'Destructive action', '삭제 동작', 1, 0],
    ],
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
      live: S => {
        S.qa('.sw3').forEach(sw => {
          const fr = sw.querySelector('.fr2');
          if (!sw.querySelector('.bk2')) sw.insertAdjacentHTML('afterbegin', '<div class="bk2"><span class="ar3">' + I.box + '보관</span><span class="dl">' + I.trash + '삭제</span></div>');
          let x0 = 0, open = 0;
          fr.style.touchAction = 'pan-y'; fr.style.cursor = 'grab';
          S.grab(fr, (x, y, ph) => {
            if (ph === 'down') { x0 = x; fr.style.transition = 'none'; return; }
            const v = Math.max(-140, Math.min(0, open + x - x0));
            fr.style.transform = 'translateX(' + v + 'px)';
            if (ph === 'up') { open = v < -56 ? -112 : 0; fr.style.transition = 'transform .25s'; fr.style.transform = 'translateX(' + open + 'px)'; }
          });
          sw.querySelectorAll('.bk2 span').forEach(b => { b.style.cursor = 'pointer'; b.addEventListener('click', () => { sw.style.transition = 'max-height .3s, opacity .3s'; sw.style.maxHeight = sw.offsetHeight + 'px'; requestAnimationFrame(() => { sw.style.maxHeight = '0px'; sw.style.opacity = 0; }); }); });
        });
      },
    },
  });

  T(N, {
    id: 'drag-drop', ko: '드래그 앤 드롭 정렬', en: 'Drag and Drop Reorder',
    ai: 'Drag-and-drop reordering',
    desc: '손잡이를 잡고 끌어 항목 순서를 바꾸는 방식',
    aka: ['순서 변경', '드래그 정렬', '재정렬', 'Reorder', 'Sortable'],
    find: '끌어서 순서 바꾸기 손잡이 점 여섯개 위아래로 옮기기 드래그',
    more: '항목 옆의 손잡이(drag handle)를 잡고 끌어 순서를 바꿔요. 끄는 항목은 살짝 떠올라요. 다른 항목은 비켜서 자리를 내줘요.',
    ask: '즐겨찾기 목록에 drag-and-drop reordering을 넣어 줘. 항목 오른쪽에 drag handle을 둬. 끄는 항목은 살짝 떠오르게 해 줘.',
    rel: ['kanban', 'file-upload', 'list'],
    parts: [
      ['.di[data-i="1"] span', 'Drag handle', '끌기 손잡이', 1, 0],
      ['.di[data-i="1"]', 'Draggable item', '옮길 항목', 0, 0],
    ],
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
      live: S => {
        const ds = S.qa('.di');
        let order = ds.slice();
        const lay = skip => order.forEach((d, k) => { if (d !== skip) d.style.transform = 'translateY(' + k * 38 + 'px)'; });
        ds.forEach(d => {
          const h = d.querySelector('span'); h.style.cursor = 'grab'; h.style.touchAction = 'none';
          let y0 = 0, start = 0;
          S.grab(h, (x, y, ph) => {
            if (ph === 'down') { y0 = y; start = order.indexOf(d) * 38; d.classList.add('up'); return; }
            const ny = Math.max(0, Math.min(38 * (order.length - 1), start + y - y0));
            d.style.transform = 'translateY(' + ny + 'px) scale(1.03)';
            const k = Math.round(ny / 38);
            order = order.filter(e => e !== d); order.splice(k, 0, d);
            lay(d);
            if (ph === 'up') { d.classList.remove('up'); lay(); }
          });
        });
      },
    },
  });

  T(N, {
    id: 'pinch-zoom', ko: '핀치 줌', en: 'Pinch to Zoom',
    ai: 'Pinch to zoom',
    desc: '두 손가락을 벌리거나 오므려 확대·축소하는 동작',
    aka: ['핀치', '두 손가락 확대', '줌 인 줌 아웃', '핀치 아웃'],
    find: '두 손가락 벌리기 확대 축소 사진 크게 보기 지도 확대',
    more: '두 손가락을 벌리면 확대되고, 오므리면 축소돼요. 사진 뷰어와 지도에서 써요. double tap으로 확대하는 기능과 함께 쓰는 경우가 많아요.',
    ask: '상품 이미지 lightbox에 pinch to zoom을 넣어 줘. 최대 3배까지 확대되게 해 줘.',
    rel: ['lightbox', 'double-tap'],
    parts: [
      ['.map', 'Zoomable content', '확대할 내용', 1, 0],
      ['.pn2', 'Map pin', '지도 핀', 1, 0],
    ],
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
      live: S => {
        const m = S.q('.map'), zm = S.q('.zm');
        let s = 1;
        const set = v => { s = Math.max(1, Math.min(3, v)); m.style.transition = 'transform .1s'; m.style.transform = 'scale(' + s + ')'; };
        zm.style.touchAction = 'none';
        S.wheel(zm, e => { set(s * (e.deltaY < 0 ? 1.1 : .9)); });
        const pts = new Map(); let d0 = 0, s0 = 1;
        zm.addEventListener('pointerdown', e => { zm.setPointerCapture(e.pointerId); pts.set(e.pointerId, e); if (pts.size === 2) { const [a, b] = [...pts.values()]; d0 = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); s0 = s; } });
        zm.addEventListener('pointermove', e => { if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, e); if (pts.size === 2) { const [a, b] = [...pts.values()]; set(s0 * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / d0); } });
        ['pointerup', 'pointercancel'].forEach(t => zm.addEventListener(t, e => pts.delete(e.pointerId)));
        zm.addEventListener('dblclick', () => set(s > 1.5 ? 1 : 2.5));
      },
    },
  });

  T(N, {
    id: 'overscroll', ko: '오버스크롤 바운스', en: 'Overscroll / Rubber-band Effect',
    ai: 'Overscroll bounce',
    desc: '끝까지 스크롤한 뒤 더 당기면 고무줄처럼 늘어났다 돌아옴',
    aka: ['바운스 효과', '고무줄 효과', '러버밴드', '스크롤 바운스', '엣지 효과'],
    find: '끝에서 더 당기면 튕김 스크롤 끝 튕기기 늘어났다 돌아옴',
    more: '목록 끝에서 더 당기면 살짝 늘어났다가 돌아와요. 끝에 닿았다는 신호예요. iOS에서는 rubber-band effect라고 해요.',
    ask: 'modal 안의 목록을 끝까지 스크롤해도 뒤 페이지가 스크롤되지 않게 막아 줘(overscroll-behavior: contain). 목록 끝에서는 overscroll bounce만 보여 줘.',
    rel: ['pull-to-refresh', 'easing'],
    parts: [
      ['.ct', 'Scroll content', '스크롤 내용', 1, 0],
      ['.end', 'End of list', '목록 끝', 1, .5, S => { const ct = S.q('.ct'), ph = S.q('.phone'); ct.style.transform = 'translateY(' + -Math.max(0, ct.offsetHeight - ph.clientHeight + 10) + 'px)'; }],
    ],
    demo: {
      html: '<div class="phone"><div class="ct">' + H.rows([['1월', '', 'c1'], ['2월', '', 'c2'], ['3월', '', 'c3'], ['4월', '', 'c4'], ['5월', '', 'c5']]) + '<div class="end">마지막이에요</div></div></div>',
      css: '$ .ct{padding:16px 8px}$ .row{padding:6px}$ .th{width:22px;height:22px}$ .end{text-align:center;font-size:9px;color:var(--mut);padding:8px}',
      play: async S => {
        const ct = S.q('.ct');
        await S.to('.phone', { y: .3 });
        await S.drag(0, 40, 600, t => ct.style.transform = 'translateY(' + 30 * t + 'px)', 'out');
        await S.anim(500, t => ct.style.transform = 'translateY(' + 30 * (1 - t) + 'px)', t => 1 - Math.pow(1 - t, 3) * Math.cos(t * 4));
        await S.w(500); S.hide();
      },
      live: S => {
        const ct = S.q('.ct'), ph = S.q('.phone');
        const max = Math.max(0, ct.offsetHeight - ph.clientHeight + 10);
        let y = 0, y0 = 0, s0 = 0;
        ph.style.touchAction = 'none'; ph.style.cursor = 'grab';
        const rubber = v => v > 0 ? v * .35 : v < -max ? -max + (v + max) * .35 : v;
        S.grab(ph, (x, py, phs) => {
          if (phs === 'down') { y0 = py; s0 = y; ct.style.transition = 'none'; return; }
          const raw = s0 + py - y0;
          ct.style.transform = 'translateY(' + rubber(raw) + 'px)';
          if (phs === 'up') { y = Math.max(-max, Math.min(0, raw)); ct.style.transition = 'transform .45s cubic-bezier(.2,1.2,.4,1)'; ct.style.transform = 'translateY(' + y + 'px)'; }
        });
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
})();
