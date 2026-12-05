/* 레이아웃 */
(function () {
  const N = 'layout';

  T(N, {
    id: 'grid-view', ko: '그리드 뷰', en: 'Grid View',
    ai: 'Grid view',
    desc: '항목을 바둑판처럼 여러 열로 배치한 보기',
    aka: ['격자형', '갤러리 뷰', '바둑판 배열', '타일 뷰', '그리드 레이아웃'],
    find: '바둑판 모양 격자 2열 3열 사진 여러개 나란히 리스트 그리드 전환',
    more: '항목을 여러 열로 나란히 배치해요. 사진 중심 내용에는 grid view가, 글 중심 내용에는 list view가 잘 맞아요. 두 보기를 아이콘으로 바꾸는 기능도 흔해요.',
    ask: '상품 목록 오른쪽 위에 보기 전환 아이콘을 넣어 줘. 누르면 list view와 2열 grid view를 바꿔 줘.',
    rel: ['list', 'card', 'masonry', 'bento'],
    parts: [
      ['.vt', 'View toggle', '보기 전환 버튼', .5, 0],
      ['.gi:nth-child(1)', 'Grid item', '격자 항목', 0, .5],
    ],
    anat: {
      html: '<div class="sp"><div class="between"><b>전체 상품</b><span class="vt"><i class="on">' + I.grid + '</i><i>' + I.list + '</i></span></div><div class="gv">' + [['#ffd0be', '베레모'], ['#cfe0ff', '머플러'], ['#f8e3a8', '니트 장갑'], ['#c3f0dc', '털모자']].map(g => '<div class="gi"><i style="background:' + g[0] + '"></i>' + g[1] + '</div>').join('') + '</div></div>',
      css: '$ .sp{width:220px}$ .vt{display:flex;border:1px solid #d1d6db;border-radius:7px;overflow:hidden;background:#fff}$ .vt i{width:28px;height:26px;display:grid;place-items:center;color:var(--mut)}$ .vt i.on{background:var(--b2);color:var(--b)}$ .vt .ic{width:15px;height:15px}' +
        '$ .gv{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}$ .gi{display:flex;flex-direction:column;gap:4px;font-size:12px}$ .gi i{height:62px;border-radius:8px}',
    },
    demo: {
      html: '<div class="scr" style="height:180px"><div class="between"><b>전체 상품</b><span class="vt">' + I.grid + '</span></div><div class="gv"><div class="gi"><i class="c1"></i><b>베레모</b></div><div class="gi"><i class="c3"></i><b>머플러</b></div><div class="gi"><i class="c4"></i><b>니트 장갑</b></div><div class="gi"><i class="c2"></i><b>털모자</b></div></div></div>',
      css: '$ .vt{width:26px;height:26px;border-radius:7px;display:grid;place-items:center;background:var(--bg2)}$ .vt .ic{width:14px;height:14px}' +
        '$ .gv{display:grid;grid-template-columns:1fr;gap:6px;margin-top:8px}$ .gi{display:flex;align-items:center;gap:8px;font-size:11px}$ .gi i{width:26px;height:26px;border-radius:7px;flex:none;transition:all .3s}' +
        '$ .gv.on{grid-template-columns:1fr 1fr 1fr 1fr}$ .gv.on .gi{flex-direction:column;align-items:flex-start;gap:3px}$ .gv.on .gi i{width:100%;height:58px;border-radius:9px}$ .gv.on b{font-size:9.5px}' +
        '$ .gv.fade{opacity:0;transition:opacity .15s}',
      play: async S => {
        for (let i = 0; i < 2; i++) {
          await S.w(800);
          await S.tap('.vt');
          S.on('.gv', 'fade'); await S.w(150);
          S.tg('.gv'); S.q('.vt').innerHTML = S.q('.gv').classList.contains('on') ? I.list : I.grid;
          S.off('.gv', 'fade');
          await S.w(800);
        }
        S.hide();
      },
      live: S => {
        S.onTap('.vt', () => { S.tg('.gv'); S.q('.vt').innerHTML = S.q('.gv').classList.contains('on') ? I.list : I.grid; });
      },
    },
  });

  T(N, {
    id: 'masonry', ko: '메이슨리 레이아웃', en: 'Masonry Layout',
    ai: 'Masonry grid',
    desc: '높이가 다른 카드를 벽돌처럼 빈틈없이 쌓는 배치',
    aka: ['핀터레스트 레이아웃', '벽돌 레이아웃', '워터폴 레이아웃', '엇갈린 그리드'],
    find: '핀터레스트처럼 높이 다른 사진 엇갈려 쌓임 벽돌 배치 들쭉날쭉 그리드',
    more: '높이가 다른 카드를 빈틈없이 쌓아요. 열마다 카드 높이가 달라요. Pinterest가 대표적이에요. 같은 높이로 줄을 맞추는 일반 grid와 달라요.',
    ask: '사진 갤러리를 2열 masonry grid로 바꿔 줘. 사진은 원래 비율을 유지해 줘. 높이가 달라도 빈틈없이 쌓아 줘.',
    rel: ['grid-view', 'bento', 'pagination'],
    demo: {
      html: '<div class="scr" style="padding:8px;height:180px;overflow:hidden"><div class="ms"><div class="cl3"><i class="c1" style="height:60px"></i><i class="c3" style="height:90px"></i><i class="c5" style="height:50px"></i></div><div class="cl3"><i class="c4" style="height:84px"></i><i class="c2" style="height:56px"></i><i class="c6" style="height:70px"></i></div><div class="cl3"><i class="c3" style="height:46px"></i><i class="c5" style="height:76px"></i><i class="c1" style="height:66px"></i></div></div></div>',
      css: '$ .ms{display:flex;gap:6px}$ .cl3{flex:1;display:flex;flex-direction:column;gap:6px}$ .cl3 i{display:block;border-radius:8px;opacity:0;transform:translateY(14px);transition:all .4s cubic-bezier(.3,.8,.3,1)}$ .cl3 i.on{opacity:1;transform:none}',
      play: async S => {
        const cols = S.qa('.cl3').map(c => Array.from(c.children));
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { cols[c][r].classList.add('on'); await S.w(140); }
        await S.w(1400);
        S.qa('.cl3 i').forEach(e => e.classList.remove('on'));
        await S.w(400);
      },
      rest: 0,
    },
  });

  T(N, {
    id: 'bento', ko: '벤토 그리드', en: 'Bento Grid',
    ai: 'Bento grid',
    desc: '크기가 다른 네모 칸을 도시락처럼 짜 맞춘 배치',
    aka: ['벤토 레이아웃', '도시락 레이아웃', '타일 레이아웃', '비대칭 그리드'],
    find: '크기 다른 칸 도시락 칸막이 큰 칸 작은 칸 섞인 그리드 애플 소개 페이지',
    more: '크고 작은 칸을 격자 위에 맞춰 넣는 배치예요. 핵심 기능은 큰 칸에, 부가 정보는 작은 칸에 둬요. 제품 소개 페이지에서 많이 써요.',
    ask: '기능 소개 섹션을 bento grid로 만들어 줘. 대표 기능은 2×2 큰 칸, 나머지는 1×1 작은 칸으로 해 줘.',
    rel: ['grid-view', 'masonry', 'card'],
    demo: {
      html: '<div class="scr wide" style="padding:8px"><div class="bg2"><div class="b1"><b>빠른 송금</b><span>수수료 0원</span></div><div class="b2"><b>카드</b></div><div class="b3"><b>적금</b></div><div class="b4"><b>투자</b><span>소수점 주식</span></div><div class="b5"><b>보험</b></div></div></div>',
      css: '$ .bg2{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:52px 52px 44px;gap:6px}$ .bg2>div{border-radius:10px;padding:8px;display:flex;flex-direction:column;justify-content:flex-end;opacity:0;transform:scale(.9);transition:all .35s cubic-bezier(.3,.9,.3,1.2)}$ .bg2>div.on{opacity:1;transform:none}' +
        '$ .bg2 b{font-size:11px}$ .bg2 span{font-size:9px;opacity:.75}' +
        '$ .b1{grid-column:span 2;grid-row:span 2;background:linear-gradient(140deg,#3182f6,#7fb2ff);color:#fff}$ .b1 b{font-size:14px}$ .b2{grid-column:span 2;background:#ffe5d0}$ .b3{background:#d3f9e6}$ .b4{grid-column:1/span 3;background:#ece5ff}$ .b5{grid-column:4;grid-row:2/span 2;background:#fff3bf}' +
        '$ .b3{grid-column:3;grid-row:2}',
      play: async S => {
        for (const c of ['.b1', '.b2', '.b3', '.b5', '.b4']) { S.on(c); await S.w(180); }
        await S.w(1600);
        S.off('.bg2>div'); await S.w(400);
      },
      rest: 0,
    },
  });

  T(N, {
    id: 'split-view', ko: '분할 화면', en: 'Split View / Resizable Panes',
    ai: 'Resizable split view',
    desc: '화면을 두 칸으로 나누고 가운데 경계선을 끌어 크기를 조절',
    aka: ['스플릿 뷰', '리사이저', '분할 패널', '마스터-디테일', '2단 레이아웃', '리사이즈 핸들'],
    find: '화면 두개로 나눔 가운데 선 끌어서 크기 조절 왼쪽 목록 오른쪽 내용',
    more: '화면을 두 칸으로 나눠요. 왼쪽에 목록, 오른쪽에 상세를 두는 구성을 master-detail이라고 해요. 가운데 경계선(resize handle)을 끌어 두 칸의 너비를 바꿔요. 여러 줄 입력칸이나 패널의 오른쪽 아래 모서리에 있는 작은 빗금도 resize handle이에요. 끌면 상자의 너비나 높이가 바뀌어요.',
    ask: '메일 화면을 resizable split view로 만들어 줘. 왼쪽은 목록, 오른쪽은 본문이야. 가운데 경계선을 끌면 목록 너비를 바꿔 줘.',
    rel: ['side-sheet', 'lnb', 'responsive', 'comparison-slider'],
    parts: [
      ['.lp2', 'Master pane', '목록 칸', 0, .5],
      ['.hn', 'Resize handle', '경계선 손잡이', .5, 0],
      ['.rp2', 'Detail pane', '상세 칸', 1, .5],
    ],
    anat: {
      html: '<div class="sp fr sf"><div class="lp2">' + ['받은 편지함', '보낸 편지함', '임시 보관함'].map((m, k) => '<span' + (k ? '' : ' class="on"') + '>' + m + '</span>').join('') + '</div><div class="hn"><i></i></div><div class="rp2"><b>받은 편지함</b>' + [90,70,85].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div></div>',
      css: '$ .fr{display:flex;width:270px;height:150px;overflow:hidden}$ .lp2{width:100px;padding:6px;display:flex;flex-direction:column;gap:2px}$ .lp2 span{padding:7px 8px;border-radius:6px;font-size:12px}$ .lp2 .on{background:var(--b2);color:var(--b);font-weight:700}' +
        '$ .hn{width:9px;border-left:1px solid #d1d6db;border-right:1px solid #d1d6db;background:#f8f9fb;display:grid;place-items:center}$ .hn i{width:3px;height:24px;border-radius:2px;background:#9aa4b0}$ .rp2{flex:1;padding:12px 0}$ .rp2 b{display:block;padding:0 12px 10px}',
    },
    merged: [
      { id: 'resize-handle', ko: '크기 조절 손잡이', part: 'Resize handle', en: 'Resize Handle / Size Grip',
        aka: ['리사이즈 핸들', '사이즈 그립', '크기 조절 모서리', 'Size Grip', 'Resizer'],
        find: '오른쪽 아래 모서리 빗금 끌어서 크기 늘리기 입력창 크기 조절 대각선 줄' },
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide" style="padding:0;height:160px;display:flex"><div class="lp2">' + H.rows([['팀 회의록', '', 'c3'], ['견적서 회신', '', 'c1'], ['주간 보고', '', 'c2']]) + '</div><div class="hn"><i></i></div><div class="rp2"><b>팀 회의록</b>' + H.lines([95, 80, 90, 70, 85]) + '</div></div>',
      css: '$ .lp2{width:40%;padding:8px;flex:none}$ .row{padding:5px 6px;font-size:10px}$ .th{width:18px;height:18px}$ .rp2{flex:1;padding:10px;min-width:0}' +
        '$ .hn{width:8px;flex:none;display:grid;place-items:center;cursor:col-resize;background:var(--bg2)}$ .hn i{width:2px;height:24px;border-radius:1px;background:#c4cad1;transition:background .2s}$ .hn.on i{background:var(--b)}$ .hn.on{background:var(--b2)}',
      play: async S => {
        const lp = S.q('.lp2'), W = S.q('.scr').offsetWidth;
        await S.to('.hn'); S.on('.hn');
        let w = .4;
        const mv = async to => { const w0 = w; await S.drag((to - w0) * W, 0, 800, t => { w = w0 + (to - w0) * t; lp.style.width = w * 100 + '%'; }); };
        await mv(.62); await S.w(300);
        await mv(.28); await S.w(300);
        await mv(.4);
        S.off('.hn'); await S.w(300); S.hide();
      },
      live: S => {
        const lp = S.q('.lp2'), scr = S.q('.scr'), hn = S.q('.hn');
        hn.style.touchAction = 'none';
        S.grab(hn, (x, y, ph) => {
          hn.classList.toggle('on', ph !== 'up');
          const w = Math.max(.2, Math.min(.75, (x - scr.offsetLeft) / scr.offsetWidth));
          lp.style.width = w * 100 + '%';
        });
      },
    },
  });

  T(N, {
    id: 'comparison-slider', ko: '비교 슬라이더', en: 'Comparison Slider / Before-After Slider',
    ai: 'Before-and-after comparison slider',
    desc: '두 이미지를 겹쳐 놓고 가운데 선을 끌어 전과 후를 비교',
    aka: ['비포 애프터 슬라이더', '전후 비교', '이미지 비교 슬라이더', 'Before/After Slider', 'Image Compare'],
    find: '전후 비교 사진 겹쳐서 선 끌기 비포 애프터 보정 전 후 가운데 선 좌우로',
    more: '같은 크기의 이미지 두 장을 겹쳐요. 가운데 세로선의 왼쪽은 ‘전’, 오른쪽은 ‘후’ 이미지를 보여 줘요. 선의 손잡이(handle)를 끌면 보이는 비율이 바뀌어요. 사진 보정, 리디자인, 지도 비교에 써요. 두 칸의 너비를 바꾸는 resizable split view와 달라요. 여기서는 두 이미지가 같은 자리에 겹쳐 있어요.',
    ask: '보정 전후 사진에 before-and-after comparison slider를 넣어 줘. 가운데 handle을 끌면 경계선을 옮겨 줘. 위쪽 모서리에 ‘Before’와 ‘After’ 라벨을 넣어 줘. 키보드 화살표로도 움직이게 해 줘.',
    rel: ['split-view', 'slider', 'lightbox'],
    parts: [
      ['.bf', 'Before image', '전 이미지', 0, .6],
      ['.af', 'After image', '후 이미지', 1, .6],
      ['.ln', 'Divider line', '경계선', .5, 1],
      ['.kn', 'Handle', '손잡이', .5, 0],
      ['.l1', 'Label', '라벨', .5, 0],
    ],
    anat: {
      side: { 3: 't', 4: 't' },
      html: '<div class="sp cmp"><div class="ly bf"><div class="bs">' + [40, 52, 47, 63, 70, 86].map(h => '<i style="height:' + h * .6 + '%"></i>').join('') + '</div></div>' +
        '<div class="ly af"><div class="bs">' + [40, 52, 47, 63, 70, 86].map(h => '<i style="height:' + h + '%"></i>').join('') + '</div></div>' +
        '<i class="ln"></i><span class="kn">' + I.chevL + I.chevR + '</span><em class="lb l1">Before</em><em class="lb l2">After</em></div>',
      css: '$ .cmp{width:260px;height:150px;border-radius:10px;overflow:hidden;border:1px solid #d1d6db;background:#fff}$ .ly{position:absolute;top:0;bottom:0;overflow:hidden}$ .bf{left:0;width:50%;background:#f2f4f6}$ .af{left:50%;right:0}' +
        '$ .bs{position:absolute;left:14px;bottom:14px;width:232px;height:90px;display:flex;align-items:flex-end;gap:12px}$ .af .bs{left:-116px}$ .bs i{flex:1;border-radius:3px 3px 0 0;background:#b0b8c1}$ .af .bs i{background:var(--b)}' +
        '$ .ln{position:absolute;left:calc(50% - 1px);top:0;bottom:0;width:2px;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.12)}$ .kn{position:absolute;left:calc(50% - 16px);top:calc(50% - 16px);width:32px;height:32px;border-radius:50%;background:#fff;border:1px solid #d1d6db;display:flex;align-items:center;justify-content:center}$ .kn .ic{width:11px;height:11px}' +
        '$ .lb{position:absolute;top:8px;font-style:normal;font-size:10.5px;font-weight:700;padding:2px 6px;border-radius:4px;background:rgba(25,31,40,.7);color:#fff}$ .l1{left:8px}$ .l2{right:8px}',
    },
    demo: {
      mouse: true,
      html: '<div class="scr wide cmp" style="--x:50%">' +
        '<div class="ly af"><div class="hd2"><b>매출</b><span>+12%</span></div><div class="bs">' + [40, 52, 47, 63, 70, 86].map(h => '<i style="height:' + h + '%"></i>').join('') + '</div></div>' +
        '<div class="ly bf"><div class="hd2"><b>매출</b><span>+12%</span></div><div class="bs">' + [40, 52, 47, 63, 70, 86].map(h => '<i style="height:' + h + '%"></i>').join('') + '</div></div>' +
        '<i class="ln"></i><span class="kn" role="slider" tabindex="0" aria-label="비교 위치" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">' + I.chevL + I.chevR + '</span>' +
        '<em class="lb l1">Before</em><em class="lb l2">After</em></div>',
      css: '$ .cmp{height:170px;padding:0;touch-action:none}$ .ly{position:absolute;inset:0;padding:14px}' +
        '$ .af{background:#fff}$ .af .hd2 span{color:var(--grn)}$ .af .bs i{background:var(--b)}' +
        '$ .bf{background:#f6f7f8;clip-path:inset(0 calc(100% - var(--x)) 0 0);filter:grayscale(1)}$ .bf .hd2 b,$ .bf .hd2 span{font-family:ui-monospace,Menlo,monospace;font-weight:500;color:#8b95a1}$ .bf .bs i{background:none;border:1.5px dashed #b0b8c1}' +
        '$ .hd2{display:flex;justify-content:space-between;align-items:baseline;margin-top:16px}$ .hd2 b{font-size:13px}$ .hd2 span{font-size:11px;font-weight:700}' +
        '$ .bs{display:flex;align-items:flex-end;gap:7px;height:96px;margin-top:10px}$ .bs i{flex:1;border-radius:3px 3px 0 0}' +
        '$ .ln{position:absolute;top:0;bottom:0;left:var(--x);width:2px;margin-left:-1px;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.12)}' +
        '$ .kn{position:absolute;top:50%;left:var(--x);width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;color:#4e5968;cursor:ew-resize;outline:none}' +
        '$ .kn .ic{width:11px;height:11px;margin:0 -2px}$ .kn:focus-visible{box-shadow:0 0 0 3px var(--b)}' +
        '$ .lb{position:absolute;top:8px;font:600 9px/1 ui-monospace,Menlo,monospace;letter-spacing:.06em;text-transform:uppercase;font-style:normal;padding:4px 6px;border-radius:4px;background:rgba(25,31,40,.72);color:#fff}$ .l1{left:8px}$ .l2{right:8px}' +
        '$.live .cmp{cursor:ew-resize}',
      play: async S => {
        const c = S.q('.cmp'), W = c.offsetWidth;
        let x = .5;
        const set = v => { x = v; c.style.setProperty('--x', v * 100 + '%'); };
        await S.to('.kn');
        for (const to of [.82, .18, .5]) {
          const x0 = x;
          await S.drag((to - x0) * W, 0, 900, t => set(x0 + (to - x0) * t));
          await S.w(350);
        }
        S.hide();
      },
      live: S => {
        const c = S.q('.cmp'), kn = S.q('.kn');
        const set = v => {
          v = Math.max(0, Math.min(1, v));
          c.style.setProperty('--x', v * 100 + '%');
          kn.setAttribute('aria-valuenow', Math.round(v * 100));
        };
        S.grab(c, x => set((x - c.offsetLeft) / c.offsetWidth));
        kn.addEventListener('keydown', e => {
          const v = +kn.getAttribute('aria-valuenow') / 100;
          if (e.key === 'ArrowLeft') { set(v - .05); e.preventDefault(); }
          if (e.key === 'ArrowRight') { set(v + .05); e.preventDefault(); }
        });
      },
    },
  });

  T(N, {
    id: 'divider', ko: '디바이더', en: 'Divider / Separator',
    ai: 'Divider',
    desc: '콘텐츠 영역 사이를 나누는 선이나 굵은 띠',
    aka: ['구분선', '세퍼레이터', '구분 띠', '섹션 구분', 'HR'],
    find: '가로줄 구분 선 회색 줄 영역 나누는 선 굵은 회색 띠',
    more: '내용 사이를 나누는 선이에요. 1px 얇은 선은 같은 그룹 안의 항목을 나눠요. 8~12px 두께의 회색 띠는 큰 섹션을 나눠요.',
    ask: '홈 화면의 ‘나의 자산’과 ‘이번 주 추천’ 섹션 사이에 8px 두께의 연회색 divider를 넣어 줘.',
    rel: ['list', 'card'],
    demo: {
      html: '<div class="scr" style="padding:0"><div class="sc"><div class="t1">홈</div><div class="t2">오늘의 내 활동을 살펴보세요</div><div class="as3"><span class="sm">나의 자산</span><b>2,480,000원</b></div></div><div class="dv"></div><div class="sc"><div class="t3">이번 주 추천</div><div class="t2">지금 확인할 만한 소식을 모았어요</div></div></div>',
      css: '$ .sc{padding:12px 14px}$ .as3{margin-top:8px;padding:9px 10px;border-radius:10px;background:var(--b2)}$ .as3 span{display:block;color:#4e5968}$ .as3 b{font-size:15px}' +
        '$ .dv{height:0;background:var(--bg2);transition:height .5s cubic-bezier(.3,.8,.3,1);box-shadow:inset 0 0 0 0 #f5b83d}$ .dv.on{height:9px}$ .dv.hl{box-shadow:inset 0 0 0 1.5px #f5b83d}',
      play: async S => {
        await S.w(600); S.on('.dv'); await S.w(500); S.on('.dv', 'hl'); await S.w(1100); S.off('.dv', 'hl');
        await S.w(500); S.off('.dv'); await S.w(500);
      },
      rest: 400,
    },
  });

  T(N, {
    id: 'hero', ko: '히어로 섹션', en: 'Hero Section',
    ai: 'Hero section',
    desc: '페이지 맨 위에서 가장 크게 핵심 메시지를 보여 주는 영역',
    aka: ['히어로 배너', '메인 비주얼', '키 비주얼', '첫 화면', '상단 비주얼', 'Above the Fold'],
    find: '홈페이지 맨 위 큰 이미지 큰 제목 메인 이미지 첫 화면 대표 문구',
    more: '페이지 맨 위에서 핵심 메시지를 가장 크게 보여 주는 영역이에요. 큰 제목, 짧은 설명, 핵심 버튼, 배경 이미지로 구성돼요. 한국 업계에서는 ‘메인 비주얼’이라고도 불러요.',
    ask: '랜딩 페이지 맨 위에 hero section을 만들어 줘. 큰 제목, 한 줄 설명, ‘무료로 시작하기’ 버튼을 넣어 줘. 오른쪽에는 앱 화면 이미지를 넣어 줘.',
    rel: ['carousel', 'parallax', 'button'],
    demo: {
      html: '<div class="scr wide" style="padding:0"><div class="nv"><i></i><span></span><span></span><span></span></div><div class="hr"><div class="tx2"><b class="h1">일정 관리,<br>이제 한 곳에서</b><span>팀 캘린더와 할 일을 하나로</span><button class="btn sm2 mt8">무료로 시작하기</button></div><div class="mk"></div></div></div>',
      css: '$ .nv{display:flex;gap:8px;align-items:center;padding:8px 12px}$ .nv i{width:14px;height:14px;border-radius:4px;background:var(--b);margin-right:auto}$ .nv span{width:22px;height:5px;border-radius:3px;background:var(--ln)}' +
        '$ .hr{display:flex;align-items:center;gap:8px;padding:10px 12px 16px;background:linear-gradient(180deg,#fff,#eef4ff)}$ .tx2{flex:1}$ .h1{display:block;font-size:16px;line-height:1.25;letter-spacing:-.03em}$ .tx2 span{display:block;font-size:9.5px;color:var(--mut);margin-top:4px}' +
        '$ .mk{width:62px;height:88px;border-radius:10px;border:3px solid #1d2129;background:linear-gradient(#cfe0ff,#e8e2ff)}' +
        '$ .tx2>*,$ .mk{opacity:0;transform:translateY(10px);transition:all .5s cubic-bezier(.3,.8,.3,1)}$ .on{opacity:1 !important;transform:none !important}',
      play: async S => {
        for (const s of ['.h1', '.tx2 span', '.tx2 .btn', '.mk']) { S.on(s); await S.w(220); }
        await S.w(1800);
        S.off('.on');
        S.qa('.tx2>*, .mk').forEach(e => e.classList.remove('on'));
        await S.w(400);
      },
      rest: 0,
    },
  });

  T(N, {
    id: 'footer', ko: '푸터', en: 'Footer',
    ai: 'Footer',
    desc: '페이지 맨 아래 회사 정보·약관·고객센터를 모아 둔 영역',
    aka: ['하단 정보', '바닥글', '풋터', '사이트 하단', 'FNB'],
    find: '맨 아래 회사 정보 사업자 정보 약관 개인정보 처리방침 고객센터 번호',
    more: '페이지 맨 아래의 정보 영역이에요. 한국 웹사이트에는 사업자 정보, 이용약관, 개인정보 처리방침, 고객센터 연락처가 거의 꼭 들어가요.',
    ask: '모든 페이지 하단에 footer를 넣어 줘. 이용약관과 개인정보 처리방침 링크, 고객센터 번호, 사업자 정보를 넣어 줘. 글씨는 작은 회색으로 해 줘.',
    rel: ['gnb', 'hero'],
    demo: {
      html: '<div class="scr wide" style="padding:0;height:170px"><div class="ct">' + '<div style="padding:12px"><b>오늘의 추천</b>' + H.lines([90, 75, 85, 60, 92, 70]) + '</div>' + '<div class="ft2"><div class="lk2"><b>이용약관</b><b>개인정보 처리방침</b><span>고객센터</span></div><div class="inf">(주)모노마켓 · 대표 김모노 · 사업자등록번호 123-45-67890<br>고객센터 1588-0000 (평일 9시~18시)</div><div class="cp3">© 2026 MONO MARKET</div></div></div></div>',
      css: '$ .ct{transition:none}$ .ft2{background:#f7f8fa;border-top:1px solid var(--ln);padding:12px;font-size:9px;color:var(--mut)}$ .lk2{display:flex;gap:10px;font-size:10px;color:#4e5968;margin-bottom:6px}$ .lk2 b{color:var(--ink)}$ .inf{line-height:1.6}$ .cp3{margin-top:6px;font-weight:700}',
      play: async S => {
        const ct = S.q('.ct');
        const H2 = ct.offsetHeight - S.q('.scr').offsetHeight;
        await S.to('.scr', { y: .6 });
        await S.drag(0, -50, 1100, t => ct.style.transform = 'translateY(' + (-H2 * t) + 'px)', 'out');
        await S.w(1500);
        await S.anim(500, t => ct.style.transform = 'translateY(' + (-H2 * (1 - t)) + 'px)');
        S.hide();
      },
    },
  });

  T(N, {
    id: 'responsive', ko: '반응형 레이아웃', en: 'Responsive Layout',
    ai: 'Responsive layout',
    desc: '화면 너비에 따라 배치가 자동으로 바뀌는 구성',
    aka: ['반응형 웹', '반응형 디자인', '브레이크포인트', '모바일 대응', '적응형 레이아웃'],
    find: '화면 줄이면 배치가 바뀜 모바일 PC 다르게 3열에서 1열로 창 크기 따라',
    more: '화면 너비에 따라 배치가 자동으로 바뀌어요. 넓으면 여러 열, 좁으면 한 열이에요. 배치가 바뀌는 너비 기준을 breakpoint라고 해요(예: 768px).',
    ask: '상품 목록을 responsive layout으로 만들어 줘. breakpoint는 1024px 이상 4열, 768px 이상 3열, 그보다 작으면 2열이야.',
    rel: ['grid-view', 'drawer', 'split-view'],
    demo: {
      html: '<div class="rs2"><div class="win"><div class="hd5"><i></i><span class="mn2"><b></b><b></b><b></b></span><span class="hb2">' + I.menu + '</span></div><div class="gr"><i class="c1"></i><i class="c3"></i><i class="c2"></i><i class="c4"></i><i class="c5"></i><i class="c6"></i></div></div><div class="bp">1280px</div></div>',
      css: '$ .rs2{position:relative;width:min(92%,320px);height:180px;display:flex;flex-direction:column;align-items:center}$ .win{width:100%;height:150px;background:#fff;border-radius:10px;box-shadow:0 4px 14px rgba(30,40,70,.1);overflow:hidden;border-top:12px solid #e5e8eb}' +
        '$ .hd5{display:flex;align-items:center;gap:6px;padding:6px 8px}$ .hd5>i{width:12px;height:12px;border-radius:4px;background:var(--b);margin-right:auto}$ .mn2{display:flex;gap:5px}$ .mn2 b{width:20px;height:5px;border-radius:3px;background:var(--ln)}$ .hb2{display:none}$ .hb2 .ic{width:13px;height:13px}' +
        '$ .gr{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;padding:0 8px}$ .gr i{height:44px;border-radius:6px}$ .win.m .gr{grid-template-columns:repeat(3,1fr)}$ .win.s .gr{grid-template-columns:repeat(2,1fr)}$ .win.s .mn2{display:none}$ .win.s .hb2{display:block}' +
        '$ .bp{margin-top:6px;font-size:10px;font-weight:800;color:var(--b);font-family:ui-monospace,monospace}',
      play: async S => {
        const w = S.q('.win');
        const full = S.q('.rs2').offsetWidth;
        const set = f => { w.style.width = f * 100 + '%'; const px = Math.round(1280 * f); S.txt('.bp', px + 'px'); w.classList.toggle('m', px < 1024 && px >= 700); w.classList.toggle('s', px < 700); };
        await S.to('.win', { x: 1, y: .5 });
        await S.drag(-full * .55, 0, 1800, t => set(1 - .55 * t), 'lin');
        await S.w(700);
        await S.drag(full * .55, 0, 1200, t => set(.45 + .55 * t));
        S.hide();
      },
    },
  });

  T(N, {
    id: 'scroll-fade', ko: '스크롤 끝 흐림', en: 'Scroll-Edge Fade / Scroll Shadow',
    ai: 'Scroll-edge fade (scroll shadow)',
    desc: '목록 끝을 흐리게 하거나 그림자를 넣어 더 스크롤할 내용이 있다고 알림',
    aka: ['스크롤 그림자', '페이드 아웃 가장자리', '스크롤 힌트', 'Scroll Shadow', 'Fade Mask'],
    find: '목록 끝이 흐려짐 아래 더 있다는 표시 가장자리 그라데이션 스크롤 그림자 잘린 느낌',
    more: '스크롤되는 영역의 끝을 흐리게 해요. 내용이 더 있다는 신호예요. 맨 끝까지 내리면 흐림이 사라져요. 맨 위에서 내려오면 위쪽에도 흐림이 생겨요. CSS의 mask-image로 만들어요.',
    ask: '설정 목록에 scroll-edge fade를 넣어 줘. 아래에 더 내용이 있으면 아래 24px를 흐리게 해 줘. 맨 아래에 닿으면 흐림을 없애 줘. 위로 스크롤할 내용이 있으면 위쪽도 흐리게 해 줘.',
    rel: ['horizontal-scroll', 'list', 'scroll-progress'],
    parts: [
      ['.sc', 'Scroll container', '스크롤 영역', 1, .4],
      ['.fd', 'Bottom fade', '아래쪽 흐림', .5, 1],
    ],
    anat: {
      html: '<div class="sp sc"><div class="sci">' + ['다크 모드', '빠른 검색', '공유 폴더', '오프라인 저장', '새 편집기'].map(x => '<div class="li2"><i></i>' + x + '</div>').join('') + '</div><i class="fd"></i></div>',
      css: '$ .sc{width:200px;height:150px;overflow:hidden;border:1px solid #d1d6db;border-radius:10px;background:#fff}$ .sci{padding:6px 10px}$ .li2{display:flex;align-items:center;gap:8px;height:32px;font-size:12px}$ .li2 i{width:20px;height:20px;border-radius:6px;background:#e5e8eb}' +
        '$ .fd{position:absolute;left:0;right:0;bottom:0;height:50px;background:linear-gradient(rgba(255,255,255,0),#fff)}',
    },
    demo: {
      html: '<div class="scr"><div class="t1">새 기능</div><div class="sf mt8 bot"><div class="sfi">' + ['다크 모드', '빠른 검색', '공유 폴더', '오프라인 저장', '새 편집기', '단축키 설정', '팀 초대', '알림 묶기'].map((x, i) => '<div class="li2"><i class="th c' + (i % 6 + 1) + '"></i>' + x + '</div>').join('') + '</div></div></div>',
      css: '$ .sf{height:120px;overflow:hidden;position:relative;touch-action:none}$ .sfi{transition:transform .1s linear}$ .li2{display:flex;align-items:center;gap:8px;padding:6px 2px;font-size:11.5px;font-weight:600;border-bottom:1px solid var(--ln)}$ .li2 .th{width:18px;height:18px;border-radius:5px}' +
        '$ .sf.bot{-webkit-mask-image:linear-gradient(#000 70%,transparent);mask-image:linear-gradient(#000 70%,transparent)}$ .sf.top{-webkit-mask-image:linear-gradient(transparent,#000 30%);mask-image:linear-gradient(transparent,#000 30%)}' +
        '$ .sf.top.bot{-webkit-mask-image:linear-gradient(transparent,#000 30%,#000 70%,transparent);mask-image:linear-gradient(transparent,#000 30%,#000 70%,transparent)}',
      play: async S => {
        const sf = S.q('.sf'), inn = S.q('.sfi'), max = inn.offsetHeight - sf.offsetHeight;
        const set = y => { inn.style.transform = 'translateY(' + -y + 'px)'; sf.classList.toggle('top', y > 2); sf.classList.toggle('bot', y < max - 2); };
        await S.to('.sf', { y: .7 });
        await S.drag(0, -50, 1000, t => set(max * t), 'out');
        await S.w(800);
        await S.drag(0, 50, 1000, t => set(max * (1 - t)), 'out');
        S.hide();
      },
      live: S => {
        const sf = S.q('.sf'), inn = S.q('.sfi'), max = inn.offsetHeight - sf.offsetHeight;
        let y = 0, last = 0;
        const set = v => { y = Math.max(0, Math.min(max, v)); inn.style.transform = 'translateY(' + -y + 'px)'; sf.classList.toggle('top', y > 2); sf.classList.toggle('bot', y < max - 2); };
        S.wheel(sf, e => { set(y + e.deltaY * .4); });
        S.grab(sf, (x, yy, ph) => { if (ph !== 'down') set(y - (yy - last)); last = yy; });
      },
    },
  });

  T(N, {
    id: 'onboarding', ko: '온보딩', en: 'Onboarding / Walkthrough',
    ai: 'Onboarding carousel',
    desc: '처음 쓰는 사람에게 핵심 기능을 몇 장의 화면으로 소개',
    aka: ['워크스루', '튜토리얼', '인트로 슬라이드', '앱 소개 화면', '가입 안내'],
    find: '처음 설치하면 나오는 소개 화면 넘기는 설명 화면 시작하기 버튼 건너뛰기',
    more: '앱을 처음 열었을 때 2~4장의 화면으로 핵심 가치를 소개해요. 아래에 page indicator dots, 오른쪽 위에 ‘건너뛰기’, 마지막 장에 ‘시작하기’ 버튼이 있어요.',
    ask: '첫 실행 때 3장짜리 onboarding carousel을 보여 줘. 옆으로 넘기게 해 줘. 아래에 page indicator dots, 오른쪽 위에 ‘건너뛰기’, 마지막 장에 ‘시작하기’ 버튼을 넣어 줘.',
    rel: ['carousel', 'coachmark', 'splash'],
    demo: {
      html: '<div class="phone"><span class="sk2">건너뛰기</span><div class="vw"><div class="tr"><div class="sl3"><div class="il c3">' + I.cal + '</div><b>일정을 한눈에</b><span>할 일과 약속을 한 곳에서</span></div><div class="sl3"><div class="il c2">' + I.bell + '</div><b>잊지 않게 알림</b><span>중요한 순간에 알려 드려요</span></div><div class="sl3"><div class="il c4">' + I.user + '</div><b>함께 공유해요</b><span>가족, 친구와 일정 공유</span></div></div></div><div class="dts"><i class="on"></i><i></i><i></i></div><button class="btn full go2">다음</button></div>',
      css: '$ .sk2{position:absolute;right:10px;top:8px;font-size:8.5px;color:var(--mut);font-weight:700;z-index:2}$ .vw{overflow:hidden;margin-top:24px}$ .tr{display:flex;transition:transform .45s cubic-bezier(.3,.8,.3,1)}' +
        '$ .sl3{flex:none;width:100%;display:flex;flex-direction:column;align-items:center;text-align:center;gap:3px;padding:0 10px}$ .il{width:60px;height:60px;border-radius:18px;display:grid;place-items:center;margin-bottom:8px}$ .il .ic{width:26px;height:26px;color:#fff}$ .sl3 b{font-size:12px}$ .sl3 span{font-size:9px;color:var(--mut)}' +
        '$ .dts{display:flex;justify-content:center;gap:4px;margin-top:12px}$ .dts i{width:5px;height:5px;border-radius:3px;background:#d1d6db;transition:all .3s}$ .dts i.on{width:13px;background:var(--b)}$ .go2{position:absolute;left:8px;right:8px;bottom:8px;width:auto;height:28px}',
      play: async S => {
        for (let i = 1; i <= 2; i++) {
          await S.w(900);
          await S.tap('.go2');
          S.css('.tr', { transform: 'translateX(' + (-100 * i) + '%)' });
          S.qa('.dts i').forEach((d, k) => d.classList.toggle('on', k === i));
          if (i === 2) S.txt('.go2', '시작하기');
        }
        await S.w(1200); S.hide();
      },
    },
  });

  T(N, {
    id: 'pricing-table', ko: '요금제 비교표', en: 'Pricing Table',
    ai: 'Pricing table',
    desc: '요금제 카드 여러 장을 나란히 놓고 추천 플랜을 강조',
    aka: ['가격표', '플랜 비교', '요금제 카드', '프라이싱', '구독 플랜'],
    find: '요금제 비교 베이직 프로 가격 카드 추천 플랜 강조 월간 연간',
    more: '요금제를 카드로 나란히 놓고 기능 차이를 비교해요. 추천 요금제는 테두리와 ‘인기’ badge로 강조해요. 위에 월간/연간 전환을 두는 경우가 많아요.',
    ask: '요금제 페이지에 pricing table을 만들어 줘. 무료, 프로, 팀 세 카드를 나란히 놓아 줘. 프로는 ‘가장 인기’ badge와 파란 테두리로 강조해 줘. 위에 월간/연간 segmented control을 넣어 줘.',
    rel: ['segmented', 'card', 'badge'],
    demo: {
      html: '<div class="scr wide" style="padding:10px"><div class="sg2"><span class="on">월간</span><span>연간 <em>-20%</em></span></div><div class="pl"><div class="pc3"><b>무료</b><div class="pr2" data-m="0원" data-y="0원">0원</div><span>기본 기능</span></div><div class="pc3 hi"><i class="pop2">가장 인기</i><b>프로</b><div class="pr2" data-m="9,900원" data-y="7,900원">9,900원</div><span>모든 기능</span></div><div class="pc3"><b>팀</b><div class="pr2" data-m="29,000원" data-y="23,000원">29,000원</div><span>5명까지</span></div></div></div>',
      css: '$ .sg2{display:flex;width:150px;margin:0 auto 10px;background:var(--bg2);border-radius:9px;padding:2px}$ .sg2 span{flex:1;text-align:center;padding:4px 0;font-size:10px;font-weight:700;color:var(--mut);border-radius:7px;transition:all .2s}$ .sg2 span.on{background:#fff;color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.1)}$ .sg2 em{font-style:normal;color:var(--red)}' +
        '$ .pl{display:flex;gap:6px;align-items:stretch}$ .pc3{flex:1;position:relative;border-radius:10px;box-shadow:inset 0 0 0 1px var(--ln);padding:12px 6px 8px;text-align:center;display:flex;flex-direction:column;gap:2px}$ .pc3 b{font-size:11px}$ .pc3 span{font-size:9px;color:var(--mut)}' +
        '$ .pr2{font-size:12px;font-weight:800;transition:opacity .15s}$ .hi{box-shadow:inset 0 0 0 2px var(--b);transform:translateY(-3px)}$ .pop2{position:absolute;top:-8px;left:50%;transform:translateX(-50%);background:var(--b);color:#fff;font-style:normal;font-size:8px;font-weight:800;padding:2px 6px;border-radius:6px;white-space:nowrap}',
      play: async S => {
        for (const k of ['y', 'm']) {
          await S.w(900);
          const s = '.sg2 span:nth-child(' + (k === 'y' ? 2 : 1) + ')';
          await S.tap(s); S.off('.sg2 span'); S.on(s);
          S.css('.pr2', { opacity: 0 }); await S.w(150);
          S.qa('.pr2').forEach(p => p.textContent = p.dataset[k]); S.css('.pr2', { opacity: 1 });
        }
        await S.w(600); S.hide();
      },
    },
  });
})();
