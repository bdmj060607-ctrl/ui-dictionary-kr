/* 손동작 */
(function () {
  const N = 'gesture';

  T(N, {
    id: 'swipe', ko: '스와이프', en: 'Swipe',
    ai: 'Swipe gesture',
    desc: '손가락으로 화면을 빠르게 쓸어 넘기는 동작',
    aka: ['밀기', '쓸어넘기기', '플링', '스와이프 제스처', '틴더 스와이프'],
    find: '옆으로 밀기 넘기기 쓸어넘기기 카드 좌우로 넘기기 손가락으로 밀기',
    more: '손가락을 대고 한 방향으로 빠르게 미는 동작이에요. 사진 넘기기, 카드 넘기기, 뒤로 가기에 써요.',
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
    id: 'swipe-action', ko: '스와이프 액션', en: 'Swipe Actions',
    ai: 'Swipe actions',
    desc: '목록 항목을 옆으로 밀면 삭제 같은 버튼이 드러남',
    aka: ['밀어서 삭제', 'Swipe to Delete', '스와이프 메뉴', '숨은 버튼'],
    find: '밀어서 삭제 옆으로 밀면 빨간 삭제 버튼 왼쪽으로 밀기 리스트 밀기',
    more: '목록 항목을 옆으로 밀면 뒤에 숨은 ‘삭제’, ‘보관’ 버튼이 나와요. 끝까지 밀면 바로 실행되기도 해요. iOS 메일 앱이 대표적이에요.',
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
    id: 'drag-drop', ko: '드래그 앤 드롭 정렬', en: 'Drag and Drop Reorder',
    ai: 'Drag-and-drop reordering',
    desc: '손잡이를 잡고 끌어 항목 순서를 바꾸는 방식',
    aka: ['순서 변경', '드래그 정렬', '재정렬', 'Reorder', 'Sortable'],
    find: '끌어서 순서 바꾸기 손잡이 점 여섯개 위아래로 옮기기 드래그',
    more: '항목 옆의 손잡이(drag handle)를 잡고 끌어 순서를 바꿔요. 끄는 항목은 살짝 떠올라요. 다른 항목은 비켜서 자리를 내줘요.',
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
    id: 'pinch-zoom', ko: '핀치 줌', en: 'Pinch to Zoom',
    ai: 'Pinch to zoom',
    desc: '두 손가락을 벌리거나 오므려 확대·축소하는 동작',
    aka: ['핀치', '두 손가락 확대', '줌 인 줌 아웃', '핀치 아웃'],
    find: '두 손가락 벌리기 확대 축소 사진 크게 보기 지도 확대',
    more: '두 손가락을 벌리면 확대되고, 오므리면 축소돼요. 사진 뷰어와 지도에서 써요. double tap으로 확대하는 기능과 함께 쓰는 경우가 많아요.',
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
    id: 'pull-to-refresh', ko: '당겨서 새로고침', en: 'Pull to Refresh',
    ai: 'Pull to refresh',
    desc: '목록 맨 위에서 아래로 당겼다 놓으면 새로 불러옴',
    aka: ['풀 투 리프레시', '아래로 당겨 새로고침', 'PTR'],
    find: '아래로 당기면 새로고침 위에서 끌어내리기 빙글 돌고 새 글',
    more: '목록 맨 위에서 아래로 끌면 spinner가 나타나요. 손을 놓으면 최신 내용으로 바뀌어요. 모바일 피드와 메일함의 표준 동작이에요. 새로고침이 없는 목록에서는 끝에서 더 당기면 살짝 늘어났다가 돌아와요. 이것을 overscroll bounce라고 해요. 끝에 닿았다는 신호예요. iOS에서는 rubber-band effect라고 해요.',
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
})();
