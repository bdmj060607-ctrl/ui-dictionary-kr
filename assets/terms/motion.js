/* 제스처·움직임 */
(function () {
  const N = 'motion';

  T(N, {
    id: 'press-state', ko: '인터랙션 상태', en: 'Interaction States (Hover · Pressed · Focus)',
    ai: 'Interaction states (hover, pressed, focus, disabled)',
    desc: '같은 버튼이 기본·호버·눌림·비활성일 때 달라지는 모습',
    aka: ['버튼 상태', '호버 상태', '프레스 상태', '액티브 상태', 'Pressed', 'Active', '스테이트'],
    find: '마우스 올렸을 때 눌렀을 때 색 변화 버튼 상태 진해짐',
    more: '한 요소는 여러 상태를 가져요: default, hover, pressed(active), focus, disabled. 요청할 때 바꿀 상태 이름을 정확히 말하면 결과가 정확해져요.',
    ask: 'primary button의 interaction states를 바꿔 줘. hover는 한 단계 진한 파랑으로 해 줘. pressed는 크기를 98%로 줄여 줘. disabled는 회색으로 해 줘.',
    rel: ['hover', 'focus-ring', 'disabled', 'ripple'],
    parts: [
      ['.bb2', 'Button', '버튼', 1, 0],
      ['.st4', 'State name', '상태 이름', 1, .5],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr" style="text-align:center"><button class="btn bb2">구매하기</button><div class="st4">기본 (Default)</div></div>',
      css: '$ .bb2{height:40px;padding:0 26px;transition:all .15s}$ .bb2.hv{background:#1b64da}$ .bb2.pr{background:#1957c2;transform:scale(.96)}$ .bb2.fc{outline:2.5px solid var(--b);outline-offset:3px}$ .bb2.ds{background:#e5e8eb;color:#b0b8c1}' +
        '$ .st4{margin-top:12px;font-size:11px;font-weight:700;color:var(--b)}',
      play: async S => {
        await S.w(700);
        await S.to('.bb2', { x: .7 }); S.on('.bb2', 'hv'); S.txt('.st4', '호버 (Hover)'); await S.w(900);
        S.down(); S.on('.bb2', 'pr'); S.txt('.st4', '눌림 (Pressed)'); await S.w(900); S.down(false); S.off('.bb2', 'pr');
        await S.toXY(S._px + 50, S._py + 40, 300); S.off('.bb2', 'hv'); S.hide();
        S.on('.bb2', 'fc'); S.txt('.st4', '포커스 (Focus)'); await S.w(900); S.off('.bb2', 'fc');
        S.on('.bb2', 'ds'); S.txt('.st4', '비활성 (Disabled)'); await S.w(900); S.off('.bb2', 'ds');
        S.txt('.st4', '기본 (Default)');
      },
      live: S => {
        const b = S.q('.bb2'), st = s => S.txt('.st4', s);
        b.style.cursor = 'pointer';
        b.addEventListener('pointerenter', () => { b.classList.add('hv'); st('호버 (Hover)'); });
        b.addEventListener('pointerleave', () => { b.classList.remove('hv', 'pr'); st('기본 (Default)'); });
        b.addEventListener('pointerdown', () => { b.classList.add('pr'); st('눌림 (Pressed)'); });
        b.addEventListener('pointerup', () => { b.classList.remove('pr'); st('호버 (Hover)'); });
        b.addEventListener('focus', () => { b.classList.add('fc'); st('포커스 (Focus)'); });
        b.addEventListener('blur', () => { b.classList.remove('fc'); st('기본 (Default)'); });
      },
    },
  });

  T(N, {
    id: 'hover', ko: '호버 효과', en: 'Hover Effect',
    ai: 'Hover effect',
    desc: '마우스를 올렸을 때 요소가 떠오르거나 색이 바뀌는 반응',
    aka: ['마우스오버', '롤오버', '호버', '호버 애니메이션', 'Mouse Over'],
    find: '마우스 올리면 커짐 떠오름 색 바뀜 그림자 생김 이미지 확대 롤오버',
    more: '마우스 포인터가 위에 있을 때만 생기는 변화예요. 카드가 떠오르거나, 이미지가 커지거나, 숨은 버튼이 나타나요. 터치 화면에는 hover가 없어요. 그래서 중요한 정보를 hover에만 두면 안 돼요.',
    ask: '상품 카드에 hover effect를 넣어 줘. 마우스를 올리면 이미지를 1.05배 키워 줘. 카드 아래에 ‘장바구니 담기’ 버튼을 보여 줘.',
    rel: ['press-state', 'card', 'tooltip'],
    parts: [
      ['.hc2', 'Hover target', '마우스를 올릴 카드', 0, 0],
      ['.iw .im', 'Zooming image', '커지는 이미지', 1, 0],
      ['.qa', 'Revealed action', '나타나는 버튼', 1, 0],
    ],
    demo: {
      mouse: true,
      html: '<div class="hc2"><div class="iw"><div class="im c3"></div><span class="qa">장바구니 담기</span></div><div class="tx"><b>울 블렌드 코트</b><span>129,000원</span></div></div>',
      css: '$ .hc2{width:150px;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 2px 8px rgba(30,40,70,.08);transition:all .3s}$ .hc2.on{transform:translateY(-4px);box-shadow:0 14px 26px rgba(30,40,70,.16)}' +
        '$ .iw{position:relative;overflow:hidden;height:96px}$ .im{height:100%;transition:transform .5s}$ .hc2.on .im{transform:scale(1.08)}' +
        '$ .qa{position:absolute;left:8px;right:8px;bottom:8px;background:rgba(25,31,40,.85);color:#fff;text-align:center;font-size:10px;font-weight:700;padding:6px;border-radius:7px;opacity:0;transform:translateY(8px);transition:all .3s}$ .hc2.on .qa{opacity:1;transform:none}' +
        '$ .tx{padding:8px 10px;display:flex;flex-direction:column}$ .tx b{font-size:11px}$ .tx span{font-size:10px;color:var(--mut)}',
      play: async S => {
        await S.to('.hc2', { x: .6, y: .4 }); S.on('.hc2'); await S.w(1600);
        await S.toXY(S._px + 120, S._py + 20, 500); S.off('.hc2'); await S.w(500); S.hide();
      },
      live: S => {
        S.hoverable('.hc2');
      },
    },
  });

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
    id: 'parallax', ko: '패럴랙스 스크롤', en: 'Parallax Scrolling',
    ai: 'Parallax scrolling',
    desc: '스크롤할 때 배경과 앞의 요소가 서로 다른 속도로 움직임',
    aka: ['시차 스크롤', '패럴랙스', '패럴렉스', '깊이감 스크롤'],
    find: '배경은 천천히 앞은 빠르게 깊이감 스크롤 입체감 다른 속도',
    more: '스크롤할 때 배경은 천천히, 앞의 요소는 빠르게 움직여요. 깊이감을 줘요. 너무 강하면 어지러울 수 있어요.',
    ask: '랜딩 페이지 hero section의 배경 이미지에 parallax scrolling을 넣어 줘. 배경은 스크롤 속도의 절반으로 움직이게 해 줘.',
    rel: ['hero', 'reveal', 'large-title'],
    parts: [
      ['.sky', 'Background layer (slowest)', '배경 층 (가장 느림)', .8, .2],
      ['.mt2', 'Middle layer', '가운데 층', .9, .3],
      ['.fg', 'Foreground layer (fastest)', '앞 층 (가장 빠름)', 1, .1],
    ],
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
      live: S => {
        let y = 0;
        S.scrollable('.phone', dy => { y = Math.max(0, Math.min(90, y + dy)); S.css('.fg', { transform: 'translateY(' + -y + 'px)' }); S.css('.mt2', { transform: 'translateY(' + -y * .4 + 'px)' }); S.css('.sky', { transform: 'translateY(' + -y * .15 + 'px)' }); });
      },
    },
  });

  T(N, {
    id: 'page-transition', ko: '화면 전환', en: 'Screen Transition (Push · Modal · Fade)',
    ai: 'Screen transition',
    desc: '화면이 바뀔 때 옆에서 밀려오거나 아래서 올라오는 움직임',
    aka: ['페이지 트랜지션', '푸시 전환', '슬라이드 전환', '모달 전환', '페이드 전환', '네비게이션 애니메이션'],
    find: '화면 넘어갈 때 옆에서 들어옴 아래에서 올라옴 화면 바뀌는 애니메이션',
    more: '화면이 바뀔 때의 움직임이에요. 대표적인 것은 세 가지예요. push는 오른쪽에서 밀려 들어와요. modal transition은 아래에서 올라와요. fade는 서서히 바뀌어요.',
    ask: '목록에서 상세로 갈 때는 push screen transition을 써 줘. 글쓰기 화면은 아래에서 올라오는 modal transition으로 열어 줘.',
    rel: ['shared-element', 'app-bar', 'bottom-sheet'],
    demo: {
      html: '<div class="phone"><div class="v v0"><div class="t3">목록</div>' + H.rows([['항목 A', '', 'c1'], ['항목 B', '', 'c3']]) + '</div><div class="v v1"><div class="t3">‹ 상세</div><div class="th c1" style="width:100%;height:60px;margin-top:6px"></div></div><div class="v v2"><div class="t3">새 글 쓰기</div><div class="fld mt8" style="height:60px"></div></div><div class="lb5"></div></div>',
      css: '$ .v{position:absolute;inset:0;background:#fff;padding:16px 8px;transition:transform .45s cubic-bezier(.3,.8,.3,1),opacity .4s}$ .row{padding:5px 6px;margin-top:6px}$ .th{width:22px;height:22px}' +
        '$ .v1{transform:translateX(100%);box-shadow:-8px 0 16px rgba(0,0,0,.08)}$ .v1.on{transform:none}$ .v0.pushed{transform:translateX(-30%)}$ .v2{transform:translateY(100%);border-radius:14px 14px 0 0;top:10px;box-shadow:0 -6px 16px rgba(0,0,0,.12)}$ .v2.on{transform:none}' +
        '$ .lb5{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);background:var(--ink);color:#fff;font-size:9px;font-weight:800;padding:3px 8px;border-radius:9px;z-index:5;opacity:0;transition:opacity .2s;white-space:nowrap}$ .lb5.on{opacity:1}',
      play: async S => {
        S.txt('.lb5', '푸시 (Push)'); S.on('.lb5');
        await S.w(400); S.on('.v1'); S.on('.v0', 'pushed'); await S.w(1100);
        S.off('.v1'); S.off('.v0', 'pushed'); await S.w(700);
        S.txt('.lb5', '모달 (Modal)');
        S.on('.v2'); await S.w(1100); S.off('.v2'); await S.w(700);
        S.txt('.lb5', '페이드 (Fade)');
        S.css('.v1', { transition: 'opacity .5s', transform: 'none', opacity: 0 }); await S.w(50); S.css('.v1', { opacity: 1 }); await S.w(1100);
        S.css('.v1', { opacity: 0 }); await S.w(500);
        S.off('.lb5');
      },
      rest: 300,
    },
  });

  T(N, {
    id: 'shared-element', ko: '공유 요소 전환', en: 'Shared Element Transition',
    ai: 'Shared element transition',
    desc: '누른 썸네일이 그대로 커지며 다음 화면의 큰 이미지가 됨',
    aka: ['히어로 애니메이션', '매직 무브', '컨테이너 트랜스폼', '뷰 트랜지션', 'Hero Transition'],
    find: '사진 눌렀더니 그대로 커지면서 상세 화면 썸네일 확대 전환 이어지는 애니메이션',
    more: '두 화면에 같이 있는 요소를 끊김 없이 이어서 움직여요. 예: 누른 썸네일이 커지며 다음 화면의 큰 사진이 돼요. 웹에서는 View Transitions API로 만들어요.',
    ask: '앨범 목록의 사진을 누르면 shared element transition을 넣어 줘. 썸네일이 커지면서 상세 화면의 큰 사진으로 이어지게 해 줘.',
    rel: ['page-transition', 'lightbox', 'card'],
    demo: {
      html: '<div class="phone"><div class="pg"><div class="t3">앨범</div><div class="gd"><i class="c1"></i><i class="c3 src"></i><i class="c2"></i><i class="c4"></i></div></div><div class="big2 c3"></div><div class="dt2"><b>강릉 바다</b><span>2026.11.30</span></div></div>',
      css: '$ .pg{padding:16px 8px}$ .gd{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:6px}$ .gd i{height:58px;border-radius:8px}' +
        '$ .big2{position:absolute;border-radius:8px;opacity:0;z-index:4;transition:all .45s cubic-bezier(.3,.8,.3,1)}$ .dt2{position:absolute;left:10px;top:120px;opacity:0;transition:opacity .3s .2s;z-index:5}$ .dt2 b{display:block;font-size:12px}$ .dt2 span{font-size:9px;color:var(--mut)}$ .dt2.on{opacity:1}' +
        '$ .ph5{position:absolute;inset:0;background:#fff;opacity:0;transition:opacity .35s;z-index:3}',
      play: async S => {
        const src = S.q('.src'), b = S.q('.big2');
        const r = () => { const p = S.pt(src, 0, 0); return { left: p.x + 'px', top: p.y + 'px', width: src.offsetWidth + 'px', height: src.offsetHeight + 'px' }; };
        const bg = document.createElement('div'); bg.className = 'ph5'; S.q('.phone').appendChild(bg);
        await S.tap(src);
        const ph = S.q('.phone').getBoundingClientRect(), R = S.root.getBoundingClientRect();
        const o = { x: ph.left - R.left + 5, y: ph.top - R.top + 5 };
        const s = r(); b.style.transition = 'none'; Object.assign(b.style, { left: parseFloat(s.left) - o.x + 'px', top: parseFloat(s.top) - o.y + 'px', width: s.width, height: s.height, opacity: 1 });
        void b.offsetWidth; b.style.transition = '';
        bg.style.opacity = 1;
        Object.assign(b.style, { left: '0px', top: '0px', width: '140px', height: '110px', borderRadius: '0px' });
        S.on('.dt2'); S.hide();
        await S.w(1400);
        S.off('.dt2'); bg.style.opacity = 0;
        Object.assign(b.style, { left: parseFloat(s.left) - o.x + 'px', top: parseFloat(s.top) - o.y + 'px', width: s.width, height: s.height, borderRadius: '8px' });
        await S.w(500);
      },
    },
  });

  T(N, {
    id: 'reveal', ko: '스크롤 등장 애니메이션', en: 'Scroll Reveal / Fade-in on Scroll',
    ai: 'Scroll reveal animation',
    desc: '스크롤해서 화면에 들어올 때 요소가 서서히 떠오르며 나타남',
    aka: ['페이드 인 업', '스크롤 애니메이션', '등장 효과', '인뷰 애니메이션', 'AOS'],
    find: '스크롤하면 아래에서 올라오며 나타남 서서히 나타남 스르륵 등장',
    more: '요소가 화면에 들어올 때 아래에서 살짝 올라오며 나타나요. 랜딩 페이지에서 흔해요.',
    ask: '소개 페이지의 각 섹션에 scroll reveal animation을 넣어 줘. 화면에 들어오면 20px 아래에서 올라오며 서서히 나타나게 해 줘.',
    rel: ['stagger', 'parallax', 'count-up'],
    demo: {
      html: '<div class="phone"><div class="ct"><div class="bk3 on"><b>쉬운 기록</b>' + H.lines([90, 70]) + '</div><div class="bk3"><b>똑똑한 분석</b>' + H.lines([85, 60]) + '</div><div class="bk3"><b>안전한 보관</b>' + H.lines([80, 70]) + '</div><div class="bk3"><b>어디서나 동기화</b>' + H.lines([90, 55]) + '</div></div></div>',
      css: '$ .ct{padding:16px 10px}$ .bk3{padding:10px;border-radius:10px;background:var(--bg2);margin-bottom:8px;opacity:0;transform:translateY(18px);transition:all .6s cubic-bezier(.3,.8,.3,1)}$ .bk3.on{opacity:1;transform:none}$ .bk3 b{font-size:11px}',
      play: async S => {
        const ct = S.q('.ct'), bks = S.qa('.bk3');
        await S.w(300); bks[1].classList.add('on');
        await S.to('.phone', { y: .7 });
        await S.drag(0, -50, 1400, t => {
          const y = 140 * t; ct.style.transform = 'translateY(' + -y + 'px)';
          bks.forEach(b => { if (b.offsetTop - y < 150) b.classList.add('on'); });
        }, 'lin');
        await S.w(900); S.hide();
      },
    },
  });

  T(N, {
    id: 'stagger', ko: '스태거', en: 'Stagger Animation',
    ai: 'Staggered animation',
    desc: '여러 요소가 한꺼번에가 아니라 조금씩 시차를 두고 차례로 등장',
    aka: ['순차 애니메이션', '시차 등장', '스태거링', '캐스케이드'],
    find: '하나씩 차례로 나타남 순서대로 등장 줄줄이 나타남 시간차',
    more: '여러 요소가 한꺼번에 나타나지 않고 조금씩 시차를 두고 나타나요. 간격은 보통 0.05~0.1초예요. 시선이 위에서 아래로 자연스럽게 흘러요.',
    ask: '검색 결과 목록에 staggered animation을 넣어 줘. 항목마다 0.06초씩 시차를 두고 아래에서 위로 나타나게 해 줘.',
    rel: ['reveal', 'easing', 'skeleton'],
    demo: {
      html: '<div class="scr"><div class="ls">' + H.rows([['아메리카노', '4,500원', 'c4'], ['카페 라테', '5,000원', 'c1'], ['바닐라 라테', '5,500원', 'c3'], ['녹차 라테', '5,500원', 'c2']]) + '</div></div>',
      css: '$ .row{padding:5px 7px;opacity:0;transform:translateY(12px);transition:all .45s cubic-bezier(.3,.8,.3,1)}$ .th{width:22px;height:22px}$ .row.on{opacity:1;transform:none}',
      play: async S => {
        for (const r of S.qa('.row')) { r.classList.add('on'); await S.w(110); }
        await S.w(1500);
        S.off('.row'); await S.w(500);
      },
      rest: 0,
    },
  });

  T(N, {
    id: 'shake', ko: '흔들림 피드백', en: 'Shake Animation (Error)',
    ai: 'Shake animation',
    desc: '틀렸을 때 입력칸이 좌우로 부르르 떨리는 반응',
    aka: ['셰이크', '흔들기', '도리도리 애니메이션', '오류 진동'],
    find: '비밀번호 틀리면 흔들림 좌우로 떨림 부르르 고개 젓기 에러',
    more: '틀렸을 때 입력칸이 좌우로 떨리는 반응이에요. 빨간 테두리, 오류 메시지와 함께 써요. 휴대폰에서는 진동을 함께 주기도 해요.',
    ask: '잠금 화면에서 비밀번호 4자리가 틀리면 점들에 shake animation을 넣어 줘. 점을 빨갛게 바꾼 다음 지워 줘.',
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

  T(N, {
    id: 'easing', ko: '이징', en: 'Easing',
    ai: 'Easing curve',
    desc: '움직임이 시작·끝에서 빨라지고 느려지는 속도 곡선',
    aka: ['이징 커브', '가속 감속', 'ease-in', 'ease-out', '베지어 곡선', '스프링', '바운스'],
    find: '움직임 부드럽게 천천히 멈춤 가속 감속 튕기며 멈춤 애니메이션 속도',
    more: '움직임의 속도 변화 곡선이에요. linear는 기계적이에요. 끝에서 느려지는 ease-out은 자연스러워요. 살짝 넘쳤다 돌아오는 spring은 경쾌해요. “더 부드럽게”보다 곡선 이름을 말하면 정확해요.',
    ask: 'bottom sheet가 올라오는 easing curve를 linear에서 ease-out으로 바꿔 줘. 시간은 0.3초로 해 줘. 버튼을 누를 때는 살짝 튕기는 spring을 써 줘.',
    rel: ['stagger', 'overscroll', 'page-transition'],
    demo: {
      html: '<div class="scr"><div class="ez"><span>linear</span><div class="tk"><i class="e1"></i></div></div><div class="ez"><span>ease-in</span><div class="tk"><i class="e2"></i></div></div><div class="ez"><span>ease-out</span><div class="tk"><i class="e3"></i></div></div><div class="ez"><span>spring</span><div class="tk"><i class="e4"></i></div></div></div>',
      css: '$ .ez{display:flex;align-items:center;gap:8px;padding:5px 0}$ .ez span{width:54px;font-size:10px;font-weight:700;color:#4e5968;font-family:ui-monospace,monospace}$ .tk{flex:1;height:18px;border-radius:9px;background:var(--bg2);position:relative}' +
        '$ .tk i{position:absolute;left:2px;top:2px;width:14px;height:14px;border-radius:50%;background:var(--b)}$ .e2{background:#f76707 !important}$ .e3{background:#0ca678 !important}$ .e4{background:#ae3ec9 !important}',
      play: async S => {
        const W = S.q('.tk').offsetWidth - 18;
        const f = [t => t, t => t * t * t, t => 1 - Math.pow(1 - t, 3), t => 1 - Math.exp(-6 * t) * Math.cos(10 * t)];
        const ds = S.qa('.tk i');
        await S.anim(1300, t => ds.forEach((d, i) => d.style.transform = 'translateX(' + W * f[i](t) + 'px)'), 'lin');
        await S.w(700);
        await S.anim(500, t => ds.forEach(d => d.style.transform = 'translateX(' + W * (1 - t) + 'px)'));
        await S.w(300);
      },
      rest: 200,
    },
  });

  T(N, {
    id: 'confetti', ko: '컨페티', en: 'Confetti',
    ai: 'Confetti animation',
    desc: '축하할 때 색종이 조각이 터져 흩날리는 효과',
    aka: ['폭죽 효과', '축하 애니메이션', '색종이 효과', '파티클'],
    find: '색종이 터짐 축하 폭죽 빵빠레 완료 축하 효과',
    more: '축하할 때 색종이 조각이 터져 흩날리는 효과예요. 목표 달성이나 첫 구매처럼 특별한 순간에만 써요.',
    ask: '첫 주문을 완료하면 화면 위에서 confetti animation을 터뜨려 줘. ‘첫 주문 축하해요!’ 문구도 보여 줘.',
    rel: ['success-check', 'count-up'],
    demo: {
      html: '<div class="scr" style="text-align:center;overflow:visible"><div class="t1">첫 주문 축하해요!</div><div class="t2">1,000 포인트를 드렸어요</div></div><div class="cf"></div>',
      css: '$ .cf{position:absolute;inset:0;pointer-events:none}$ .cf i{position:absolute;left:50%;top:45%;width:7px;height:10px;border-radius:2px}',
      play: async S => {
        const cf = S.q('.cf');
        const cols = ['#3182f6', '#f04452', '#ffc23d', '#12b886', '#ae3ec9', '#ff922b'];
        const ps = [];
        for (let i = 0; i < 46; i++) {
          const e = document.createElement('i');
          e.style.background = cols[i % cols.length];
          cf.appendChild(e);
          const a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 110;
          ps.push({ e, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90, r: Math.random() * 720 });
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
    id: 'blur', ko: '배경 블러', en: 'Background Blur / Glassmorphism',
    ai: 'Background blur (glassmorphism)',
    desc: '뒤 배경을 뿌옇게 흐려 반투명 유리처럼 보이게 하는 효과',
    aka: ['글래스모피즘', '반투명 유리 효과', '프로스티드 글라스', '백드롭 블러', '블러 처리'],
    find: '뿌옇게 흐림 반투명 유리 뒤가 비치는 배경 흐리게 블러',
    more: '뒤 배경을 흐리게 비춰 보여 주는 반투명 면이에요. iOS 상단 바가 대표적이에요. 이런 스타일을 glassmorphism이라고 해요. CSS의 backdrop-filter로 만들어요.',
    ask: '상단 바에 background blur를 넣어 줘. 흰색 70% 반투명 배경에 backdrop-filter blur를 줘서 뒤 내용이 흐리게 비치게 해 줘.',
    rel: ['dim', 'sticky-header'],
    demo: {
      html: '<div class="phone"><div class="ct"><div class="th c1" style="width:100%;height:50px"></div><div class="th c3" style="width:100%;height:50px;margin-top:6px"></div><div class="th c2" style="width:100%;height:50px;margin-top:6px"></div><div class="th c5" style="width:100%;height:50px;margin-top:6px"></div></div><div class="gl"><b>둘러보기</b></div><div class="gl2"><span>' + I.home + '</span><span>' + I.search + '</span><span>' + I.user + '</span></div></div>',
      css: '$ .ct{padding:40px 8px}$ .gl{position:absolute;left:0;right:0;top:0;height:36px;padding:14px 10px 0;background:rgba(255,255,255,.6);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font-size:11px;z-index:2}' +
        '$ .gl2{position:absolute;left:12px;right:12px;bottom:8px;height:34px;border-radius:17px;background:rgba(255,255,255,.55);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:flex;justify-content:space-around;align-items:center;box-shadow:0 4px 14px rgba(0,0,0,.1),inset 0 0 0 1px rgba(255,255,255,.6)}$ .gl2 .ic{width:15px;height:15px}',
      play: async S => {
        const ct = S.q('.ct');
        await S.anim(2200, t => ct.style.transform = 'translateY(' + (-60 * Math.sin(t * Math.PI)) + 'px)');
        await S.w(300);
      },
      rest: 200,
    },
  });

  T(N, {
    id: 'spring', ko: '스프링 애니메이션', en: 'Spring Animation',
    ai: 'Spring animation',
    desc: '용수철처럼 목표를 살짝 지나쳤다가 흔들리며 멈추는 움직임',
    aka: ['스프링 물리', '탄성 애니메이션', '바운스', 'Spring Physics', 'Bouncy Animation'],
    find: '튕기듯 움직임 용수철 출렁 살짝 넘쳤다 돌아옴 끌었다 놓으면 튕겨 돌아감',
    more: '시간과 곡선 대신 stiffness(단단함)와 damping(멈추는 힘)으로 움직임을 정해요. 목표를 살짝 지나쳤다가 흔들리며 자리를 잡아요. 끌던 요소를 놓을 때 자연스러워요. easing curve의 한 종류로 보기도 해요.',
    ask: '카드를 끌다가 놓으면 spring animation으로 제자리에 돌아가게 해 줘. stiffness 300, damping 20 정도로 살짝만 튕기게 해 줘.',
    rel: ['easing', 'drag-drop', 'swipe'],
    parts: [
      ['.bx2', 'Dragged element', '움직이는 요소', 1, 0],
      ['.home', 'Rest position', '돌아갈 자리', 0, 1],
    ],
    demo: {
      html: '<div class="scr wide" style="height:170px"><div class="t2">끌었다가 놓아 보세요</div><i class="home"></i><div class="bx2">' + I.heart + '</div></div>',
      css: '$ .home{position:absolute;left:50%;top:60%;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:16px;border:1.5px dashed #c4cad1}' +
        '$ .bx2{position:absolute;left:50%;top:60%;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:16px;background:var(--b);color:#fff;display:grid;place-items:center;box-shadow:0 6px 14px rgba(49,130,246,.35);touch-action:none}$ .bx2 .ic{width:22px;height:22px}$.live .bx2{cursor:grab}',
      init: S => {
        S._spring = (x0, y0, done) => {
          let x = x0, y = y0, vx = 0, vy = 0, last = performance.now();
          const k = 260, c = 14, el = S.q('.bx2');
          const step = now => {
            const dt = Math.min(.032, (now - last) / 1000); last = now;
            vx += (-k * x - c * vx) * dt; vy += (-k * y - c * vy) * dt; x += vx * dt; y += vy * dt;
            el.style.transform = 'translate(' + x + 'px,' + y + 'px)';
            if (Math.abs(x) + Math.abs(y) + Math.abs(vx) + Math.abs(vy) > .3 && S.q('.bx2') === el) requestAnimationFrame(step);
            else { el.style.transform = ''; if (done) done(); }
          };
          requestAnimationFrame(step);
        };
      },
      play: async S => {
        const el = S.q('.bx2');
        for (const [dx, dy] of [[-90, -40], [80, 30]]) {
          await S.to('.bx2'); S.down();
          const p = S.pt('.bx2');
          await S.anim(600, t => { el.style.transform = 'translate(' + dx * t + 'px,' + dy * t + 'px)'; S._setPtr(p.x + dx * t, p.y + dy * t); });
          S.down(false); S.hide();
          await new Promise(r => S._spring(dx, dy, r));
          await S.w(500);
        }
      },
      live: S => {
        const el = S.q('.bx2');
        let ox, oy, dx = 0, dy = 0;
        S.grab(el, (x, y, ph) => {
          if (ph === 'down') { ox = x; oy = y; return; }
          dx = x - ox; dy = y - oy;
          el.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
          if (ph === 'up') S._spring(dx, dy);
        });
      },
    },
  });

  T(N, {
    id: 'stacking-cards', ko: '쌓이는 카드 스크롤', en: 'Stacking Cards on Scroll',
    ai: 'Stacking cards scroll effect',
    desc: '스크롤하면 다음 카드가 올라와 앞 카드 위에 겹겹이 쌓임',
    aka: ['스택 카드', '스티키 카드 스택', '카드 쌓기', 'Sticky Stacking Cards', 'Card Stack Scroll'],
    find: '스크롤하면 카드가 위에 쌓임 카드 겹침 앞 카드 작아지고 뒤로 밀림 고정되며 쌓이는',
    more: '카드마다 position: sticky를 줘서 위쪽에 차례로 붙게 해요. 다음 카드가 올라와 앞 카드를 덮어요. 덮인 카드는 살짝 작아지거나 어두워져요. 기능 소개나 작업 사례를 순서대로 보여 줄 때 써요.',
    ask: '기능 소개 섹션을 stacking cards scroll effect로 만들어 줘. 카드가 화면 위에서 24px 지점에 붙게 해 줘. 다음 카드가 덮으면 앞 카드를 95%로 줄여 줘.',
    rel: ['reveal', 'sticky-header', 'parallax'],
    parts: [
      ['.sk:nth-child(1)', 'Stacked card', '쌓인 카드', 1, 0],
      ['.sk:nth-child(2)', 'Incoming card', '올라오는 카드', 1, 0],
    ],
    demo: {
      html: '<div class="phone"><div class="vp3">' + [['01', '일정 공유', 'c3'], ['02', '할 일 정리', 'c2'], ['03', '자동 알림', 'c4']].map((c, i) => '<div class="sk ' + c[2] + '" data-i="' + i + '"><em>' + c[0] + '</em><b>' + c[1] + '</b></div>').join('') + '</div></div>',
      css: '$ .vp3{position:absolute;inset:14px 0 0;overflow:hidden;touch-action:none}$ .sk{position:absolute;left:10px;right:10px;height:110px;border-radius:14px;padding:12px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 -4px 12px rgba(0,0,0,.08);transform-origin:top center}' +
        '$ .sk em{font-style:normal;font-size:10px;font-weight:800;opacity:.6}$ .sk b{font-size:14px}',
      init: S => {
        const ks = S.qa('.sk');
        S._stack = y => {
          ks.forEach((k, i) => {
            const natural = 14 + i * 130 - y, top = 10 + i * 6;
            const pos = Math.max(top, natural);
            const covered = Math.max(0, Math.min(1, (top + 130 - (14 + (i + 1) * 130 - y)) / 130));
            const next = ks[i + 1] ? covered : 0;
            k.style.transform = 'translateY(' + pos + 'px) scale(' + (1 - .06 * next) + ')';
            k.style.filter = 'brightness(' + (1 - .12 * next) + ')';
            k.style.zIndex = i;
          });
        };
        S._stack(0);
      },
      play: async S => {
        await S.to('.phone', { y: .8 });
        await S.drag(0, -60, 1800, t => S._stack(270 * t), 'io');
        await S.w(700);
        await S.to('.phone', { y: .3 });
        await S.drag(0, 60, 1200, t => S._stack(270 * (1 - t)), 'io');
        S.hide();
      },
      live: S => {
        const vp = S.q('.vp3');
        let y = 0, last = 0;
        const set = v => { y = Math.max(0, Math.min(270, v)); S._stack(y); };
        S.wheel(vp, e => { set(y + e.deltaY * .5); });
        S.grab(vp, (x, yy, ph) => { if (ph !== 'down') set(y - (yy - last)); last = yy; });
      },
    },
  });

  T(N, {
    id: 'cursor-spotlight', ko: '커서 스포트라이트', en: 'Cursor Spotlight / Glow Hover',
    ai: 'Cursor spotlight hover effect',
    desc: '마우스가 있는 자리만 은은하게 밝아지며 카드 테두리가 빛남',
    aka: ['마우스 글로우', '스포트라이트 카드', '커서 따라 빛', 'Glow Card', 'Mouse Follow Glow'],
    find: '마우스 따라 빛나는 카드 커서 위치 밝아짐 테두리 빛 어두운 카드 글로우',
    more: '카드 위에서 마우스를 움직이면 그 자리에 둥근 빛이 따라다녀요. 가까운 테두리도 함께 밝아져요. 어두운 배경의 랜딩 페이지에서 자주 써요. CSS 변수에 마우스 좌표를 넣고 radial-gradient로 만들어요.',
    ask: '어두운 기능 카드 3개에 cursor spotlight hover effect를 넣어 줘. 마우스 위치에 지름 200px의 옅은 흰 빛을 따라다니게 해 줘. 가까운 카드 테두리도 밝게 해 줘.',
    rel: ['hover', 'card', 'blur'],
    parts: [
      ['.gw:nth-child(1)', 'Card', '카드', 0, 0],
      ['.gw:nth-child(2)', 'Spotlight', '빛', .5, .5],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide gs" style="background:#0f1216">' + [['빠른 검색', '입력하는 즉시 찾아요'], ['자동 백업', '매일 밤 저장해요'], ['팀 공유', '링크 하나로 함께 봐요']].map(c => '<div class="gw"><b>' + c[0] + '</b><span>' + c[1] + '</span></div>').join('') + '</div>',
      css: '$ .gs{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;padding:10px;--mx:-200px;--my:-200px}' +
        '$ .gw{position:relative;height:110px;border-radius:12px;padding:10px;display:flex;flex-direction:column;justify-content:flex-end;gap:3px;color:#e9edf2;background:#1a1f26;overflow:hidden}' +
        '$ .gw::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;background:radial-gradient(120px circle at var(--x,-200px) var(--y,-200px),rgba(255,255,255,.55),rgba(255,255,255,.07) 70%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}' +
        '$ .gw::after{content:"";position:absolute;inset:0;background:radial-gradient(90px circle at var(--x,-200px) var(--y,-200px),rgba(255,255,255,.12),transparent 70%)}' +
        '$ .gw b{font-size:11px;position:relative;z-index:1}$ .gw span{font-size:9px;color:#8b95a1;position:relative;z-index:1}',
      init: S => {
        S._glow = (x, y) => S.qa('.gw').forEach(g => {
          const r = g.getBoundingClientRect(), R = S.root.getBoundingClientRect();
          g.style.setProperty('--x', (x - (r.left - R.left)) + 'px'); g.style.setProperty('--y', (y - (r.top - R.top)) + 'px');
        });
      },
      play: async S => {
        const a = S.pt('.gw:nth-child(1)', .3, .3), b = S.pt('.gw:nth-child(3)', .7, .7);
        await S.toXY(a.x, a.y, 500);
        await S.anim(2200, t => { const x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * (.5 - .5 * Math.cos(t * Math.PI * 2)); S._setPtr(x, y); S._glow(x, y); }, 'lin');
        await S.anim(900, t => { const x = b.x + (a.x - b.x) * t * .5, y = b.y; S._setPtr(x, y); S._glow(x, y); });
        S.hide(); S._glow(-500, -500); await S.w(300);
      },
      live: S => {
        const gs = S.q('.gs');
        gs.addEventListener('pointermove', e => { const R = S.root.getBoundingClientRect(); S._glow(e.clientX - R.left, e.clientY - R.top); });
        gs.addEventListener('pointerleave', () => S._glow(-500, -500));
      },
    },
  });
})();
