/* 동작 */
(function () {
  const N = 'motion';
  const EZ = [['linear', t => t], ['ease-in', t => t * t * t], ['ease-out', t => 1 - Math.pow(1 - t, 3)], ['spring', t => 1 - Math.exp(-6 * t) * Math.cos(10 * t)]];
  const ezPath = f => 'M' + Array.from({ length: 41 }, (_, i) => (100 * i / 40).toFixed(1) + ' ' + (70 - 55 * f(i / 40)).toFixed(1)).join(' L');

  T(N, {
    id: 'easing', ko: '이징 곡선', en: 'Easing / Spring Animation',
    ai: 'Easing curve',
    desc: '움직임이 빨라지고 느려지고 튕기는 속도 곡선',
    aka: ['이징·스프링', '이징', '이징 커브', '가속 감속', 'ease-in', 'ease-out', '베지어 곡선'],
    find: '움직임 부드럽게 천천히 멈춤 가속 감속 튕기며 멈춤 애니메이션 속도',
    more: '움직임이 시간에 따라 빨라지고 느려지는 방식을 정하는 속도 곡선\n## 사용\n- 모든 애니메이션. “더 부드럽게” 대신 곡선 이름으로 정확히 요청\n## 효과\n- 자연스러움: 실제 물체처럼 가속·감속해 기계적인 느낌을 없앰\n- 의미 전달: 들어오는 것과 나가는 것을 속도로 구분\n## 구현\n- linear: 일정한 속도. 기계적. 회전·진행 막대에 씀\n- ease-in: 처음에 느림. 화면 밖으로 나갈 때\n- ease-out: 끝에서 느려짐. 화면에 들어올 때\n- spring animation: 목표를 살짝 지나쳤다가 흔들리며 멈춤. stiffness(단단함)와 damping(멈추는 힘)으로 정함. 끌던 요소를 놓을 때\n## 대안\n- [[bounce|바운스]]: 튕기는 곡선',
    ask: 'bottom sheet가 올라오는 easing curve를 linear에서 ease-out으로 바꿔 줘. 시간은 0.3초로 해 줘. 카드를 끌다가 놓으면 spring animation으로 제자리에 돌아가게 해 줘. stiffness 300, damping 20 정도로 살짝만 튕기게 해 줘.',
    rel: ['fade', 'bounce', 'slide', 'push'],
    parts: [
      ['.s0 svg', 'Linear', '일정한 속도', .5, 0],
      ['.s1 svg', 'Ease-in', '점점 빠르게', .5, 0],
      ['.s2 svg', 'Ease-out', '점점 느리게', .5, 0],
      ['.s3 svg', 'Spring animation', '스프링', .5, 0],
    ],
    anat: {
      cols: [['일정한 속도', 'Linear', ['.s0']], ['점점 빠르게', 'Ease-in', ['.s1']], ['점점 느리게', 'Ease-out', ['.s2']], ['스프링', 'Spring', ['.s3']]],
      html: EZ.map(([n, f], k) => '<div class="sp s' + k + '"><svg viewBox="0 0 100 80"><path class="ax0" d="M0 70 H100 M0 70 V0"/><path class="gl" d="M0 15 H100"/><path d="' + ezPath(f) + '"/></svg></div>').join(''),
      css: '$ .sp{display:flex;flex-direction:column;align-items:center;gap:6px}$ svg{width:110px;height:88px;overflow:visible}$ path{fill:none;stroke:var(--ink);stroke-width:2}$ .ax0{stroke:#c4cad1;stroke-width:1}$ .gl{stroke:#c4cad1;stroke-width:1;stroke-dasharray:3 3}$ .cap{font-family:ui-monospace,monospace}$ .bd{fill:var(--b)}$ .bv{fill:#fff;stroke:var(--b);stroke-width:2}',
      init: S => S.qa('svg').forEach(s => { s.insertAdjacentHTML('beforeend', '<circle class="bd" r="3.5" cx="0" cy="70"/><circle class="bv" r="3.5" cx="0" cy="70"/>'); }),
      // 같은 시간 동안 곡선 위의 점(시간)과 세로축의 점(위치)이 움직인다
      play: async S => {
        await S.w(400);
        await S.anim(1500, t => EZ.forEach(([n, f], k) => { const y = 70 - 55 * f(t); S.attr('.s' + k + ' .bd', 'cx', 100 * t); S.attr('.s' + k + ' .bd', 'cy', y); S.attr('.s' + k + ' .bv', 'cy', y); }), 'lin');
        await S.w(1200);
      },
    },
    merged: [
      { id: 'spring', ko: '스프링 애니메이션', part: 'Spring animation', en: 'Spring animation',
        aka: ['스프링', '스프링 물리', '탄성 애니메이션', 'Spring Physics', 'Bouncy Animation'],
        find: '튕기듯 움직임 용수철 출렁 살짝 넘쳤다 돌아옴 끌었다 놓으면 튕겨 돌아감' },
    ],
    demo: {
      html: '<div class="scr">' + EZ.map(([n], k) => '<div class="ez"><span>' + n + '</span><div class="tk"><i class="e' + (k + 1) + '"></i></div></div>').join('') + '</div>',
      css: '$ .ez{display:flex;align-items:center;gap:8px;padding:5px 0}$ .ez span{width:54px;font-size:10px;font-weight:700;color:#4e5968;font-family:ui-monospace,monospace}$ .tk{flex:1;height:18px;border-radius:9px;background:var(--bg2);position:relative}' +
        '$ .tk i{position:absolute;left:2px;top:2px;width:14px;height:14px;border-radius:50%;background:var(--b)}$ .e2{background:#f76707 !important}$ .e3{background:#0ca678 !important}$ .e4{background:#ae3ec9 !important}',
      play: async S => {
        const W = S.q('.tk').offsetWidth - 18;
        const ds = S.qa('.tk i');
        await S.anim(1300, t => ds.forEach((d, i) => d.style.transform = 'translateX(' + W * EZ[i][1](t) + 'px)'), 'lin');
        await S.w(700);
        await S.anim(500, t => ds.forEach(d => d.style.transform = 'translateX(' + W * (1 - t) + 'px)'));
        await S.w(300);
      },
      rest: 200,
    },
  });

  const BK = t => 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2);
  const BO = t => { const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + .75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + .9375; return n * (t -= 2.625 / d) * t + .984375; };
  const HOP = (t, h) => -h * Math.abs(Math.sin(Math.PI * 2 * t)) * (1 - .5 * t);

  T(N, {
    id: 'bounce', ko: '바운스', en: 'Bounce Animation',
    ai: 'Bounce animation',
    desc: '공처럼 튕기며 멈추거나 제자리에서 통통 튀는 움직임',
    aka: ['바운스 인', '바운스 효과', '통통 튀는 애니메이션', '튕기는 효과', 'Bounce in', 'Bounce effect', 'Bouncing'],
    find: '통통 튀어요 튕기며 멈춤 공처럼 떨어짐 장바구니 아이콘 튀기 눈길 끌기 뿅 나타남',
    more: '공처럼 튕기는 움직임\n## 사용\n- bounce in: 배지나 좋아요 표시가 새로 생길 때\n- drop bounce: 위에서 떨어져 바닥에서 몇 번 튕길 때. 이 곡선을 bounce easing이라고 함\n- attention bounce: 사용자가 봐야 할 곳을 알릴 때(예: 장바구니 아이콘)\n## 효과\n- 주의 끌기: 움직임이 커서 눈에 잘 띔\n- 경쾌함: 장난스럽고 생동감 있는 느낌\n## 구현\n- bounce in은 작게 시작해 제 크기를 살짝 넘었다가 돌아옴\n- 자주 쓰면 산만함\n## 대안\n- [[scale-in|스케일 인]]: 튕김 없이 조용히 커질 때\n- [[shake|흔들림 피드백]]: 오류를 알릴 때',
    ask: '상품을 장바구니에 담으면 장바구니 아이콘에 attention bounce를 한 번 넣어 줘. 높이 8px로 두 번만 튀게 해 줘. 개수 배지는 bounce in으로 나타나게 해 줘.',
    rel: ['easing', 'badge', 'scale-in', 'shake'],
    parts: [
      ['.s1 .bx', 'Bounce in', '바운스 인', 1, .5],
      ['.s2 .bl', 'Drop bounce', '떨어지며 튕기기', 1, .5],
      ['.s3 .ic3', 'Attention bounce', '제자리 튕기기', 1, .5],
    ],
    anat: {
      side: { 1: 'r', 2: 'r' },
      cols: [['바운스 인', 'Bounce in', ['.s1']], ['떨어지며 튕기기', 'Drop bounce', ['.s2']], ['제자리 튕기기', 'Attention bounce', ['.s3']]],
      html: '<div class="sp s1"><i class="bx"></i></div><div class="sp s2"><i class="bl"></i><i class="gr"></i></div><div class="sp s3"><span class="ic3">' + I.cart + '</span><i class="gr"></i></div>',
      css: '$ .sp{width:110px;height:110px;display:grid;place-items:center}$ .bx{width:52px;height:52px;border:1px solid #9aa4b0;border-radius:10px;background:#fff}$ .gr{position:absolute;left:15px;right:15px;bottom:14px;height:1px;background:#9aa4b0}' +
        '$ .bl{position:absolute;left:43px;bottom:15px;width:24px;height:24px;border-radius:50%;background:#4e5968}$ .ic3{position:absolute;left:40px;bottom:16px;display:grid}$ .ic3 .ic{width:30px;height:30px;color:#333d4b}',
      play: async S => {
        S.css('.s1 .bx', { transform: 'scale(0)' }); S.css('.s2 .bl', { transform: 'translateY(-64px)' });
        await S.w(400);
        await S.anim(700, t => S.css('.s1 .bx', { transform: 'scale(' + BK(t) + ')' }), 'lin');
        await S.anim(1100, t => S.css('.s2 .bl', { transform: 'translateY(' + -64 * (1 - BO(t)) + 'px)' }), 'lin');
        await S.anim(900, t => S.css('.s3 .ic3', { transform: 'translateY(' + HOP(t, 18) + 'px)' }), 'lin');
        await S.w(1200);
      },
    },
    demo: {
      html: '<div class="scr"><div class="between"><span class="t3">니트 베스트</span><span class="ct">' + I.cart + '<b class="bd">1</b></span></div><div class="im4 c3 mt8"></div><div class="between mt8"><span class="sm mut">32,000원</span><span class="btn sm2">담기</span></div></div>',
      css: '$ .ct{position:relative;display:grid}$ .ct .ic{width:20px;height:20px}$ .bd{position:absolute;right:-7px;top:-6px;width:15px;height:15px;border-radius:50%;background:#f04452;color:#fff;font-size:9px;display:grid;place-items:center;transform:scale(0)}$ .im4{height:70px;border-radius:8px}',
      play: async S => {
        S.css('.bd', { transform: 'scale(0)' });
        await S.w(300);
        await S.tap('.btn');
        await S.anim(600, t => S.css('.bd', { transform: 'scale(' + BK(t) + ')' }), 'lin');
        await S.anim(800, t => S.css('.ct', { transform: 'translateY(' + HOP(t, 9) + 'px)' }), 'lin');
        await S.w(1300); S.hide();
      },
    },
  });

  T(N, {
    id: 'fade', ko: '페이드', en: 'Fade In / Fade Out / Fade Up',
    ai: 'Fade animation',
    desc: '투명도가 바뀌며 서서히 나타나거나 사라지는 움직임',
    aka: ['페이드 인', '페이드 아웃', '페이드 업', '페이드 인 업', '스크롤 등장 애니메이션', '디졸브', 'Fade in', 'Fade out', 'Fade up', 'Scroll reveal', 'AOS'],
    find: '서서히 나타남 서서히 사라짐 스르륵 아래에서 올라오며 나타남 스크롤하면 나타남 흐려지며 사라짐',
    more: '투명도(opacity)만 바꿔 요소를 보이거나 숨기는 가장 기본적인 움직임\n## 사용\n- fade in/out: 요소가 나타나고 사라질 때(예: [[toast|토스트]], 이미지 교체)\n- fade up(fade in up): 스크롤해서 화면에 들어온 요소. scroll reveal이라고도 함\n## 효과\n- 부드러운 변화: 갑자기 생기거나 없어지는 느낌을 줄임\n- 방해 적음: 위치가 바뀌지 않아 시선을 크게 빼앗지 않음\n## 구현\n- 보통 0.2~0.3초\n- fade up은 투명해지면서 12~24px 아래에서 올라옴\n## 대안\n- [[slide|슬라이드]]: 어디서 왔는지 방향을 알려야 할 때\n- [[blur-motion|블러]]: 더 눈에 띄게 나타날 때',
    ask: '소개 페이지의 각 섹션에 fade up 애니메이션을 넣어 줘. 화면에 들어오면 20px 아래에서 0.5초 동안 올라오며 나타나게 해 줘. 닫기 버튼을 누르면 배너는 0.2초 동안 fade out 해 줘.',
    rel: ['stagger', 'easing', 'toast'],
    parts: [
      ['.s1 .bx', 'Fade in', '페이드 인', 1, .5],
      ['.s2 .bx', 'Fade out', '페이드 아웃', 1, .5],
      ['.s3 .bx', 'Fade up', '페이드 업', 1, .5],
    ],
    anat: {
      cols: [['페이드 인', 'Fade in', ['.s1']], ['페이드 아웃', 'Fade out', ['.s2']], ['페이드 업', 'Fade up', ['.s3']]],
      html: '<div class="sp s1"><div class="bx"><b>새 소식</b><i class="ln2"></i><i class="ln2" style="width:60%"></i></div></div>' +
        '<div class="sp s2"><div class="bx"><b>새 소식</b><i class="ln2"></i><i class="ln2" style="width:60%"></i></div></div>' +
        '<div class="sp s3"><div class="bx"><b>새 소식</b><i class="ln2"></i><i class="ln2" style="width:60%"></i></div></div>',
      css: '$ .sp{height:110px;display:grid;place-items:center}$ .bx{width:120px;padding:12px 0 3px;border:1px solid #d1d6db;border-radius:8px;background:#fff}$ .bx b{display:block;padding:0 12px 8px;font-size:12px}',
      init: S => { S.css('.s1 .bx', { opacity: 0 }); S.css('.s3 .bx', { opacity: 0, transform: 'translateY(20px)' }); },
      play: async S => {
        await S.w(400);
        await S.anim(800, t => S.css('.s1 .bx', { opacity: t }), 'lin');
        await S.anim(800, t => S.css('.s2 .bx', { opacity: 1 - t }), 'lin');
        await S.anim(800, t => S.css('.s3 .bx', { opacity: t, transform: 'translateY(' + 20 * (1 - t) + 'px)' }), 'out');
        await S.w(1200);
      },
    },
    merged: [
      { id: 'reveal', ko: '스크롤 등장 애니메이션', part: 'Fade up', en: 'Scroll reveal animation',
        aka: ['스크롤 애니메이션', '등장 효과', '인뷰 애니메이션', 'AOS'], find: '스크롤하면 아래에서 올라오며 나타남 서서히 나타남 스르륵 등장' },
    ],
    demo: {
      html: '<div class="phone"><div class="ct"><div class="bn">' + I.alert + '<span>점검 안내</span><b class="xx">' + I.x + '</b></div><div class="bk3 on"><b>쉬운 기록</b>' + H.lines([90, 70]) + '</div><div class="bk3"><b>똑똑한 분석</b>' + H.lines([85, 60]) + '</div><div class="bk3"><b>안전한 보관</b>' + H.lines([80, 70]) + '</div><div class="bk3"><b>함께 쓰기</b>' + H.lines([75, 55]) + '</div></div></div>',
      css: '$ .ct{padding:16px 10px}$ .bn{display:flex;align-items:center;gap:4px;padding:6px 8px;margin-bottom:8px;border-radius:8px;background:#fff6dc;color:#8a5a00;font-size:9.5px;font-weight:600;transition:opacity .3s}$ .bn .ic{width:12px;height:12px}$ .bn span{flex:1}$ .xx{display:grid}$ .bn.hz{opacity:0}$ .bn.in{opacity:0}' +
        '$ .bk3{padding:10px;border-radius:10px;background:var(--bg2);margin-bottom:8px;opacity:0;transform:translateY(18px);transition:all .6s cubic-bezier(.3,.8,.3,1)}$ .bk3.on{opacity:1;transform:none}$ .bk3 b{font-size:11px}',
      init: S => {
        S.y = 0;
        S.max = () => Math.max(0, S.q('.ct').offsetHeight - S.q('.phone').clientHeight);
        S.go = y => {
          const ct = S.q('.ct'), ph = S.q('.phone');
          S.y = Math.max(0, Math.min(S.max(), y));
          ct.style.transform = 'translateY(' + -S.y + 'px)';
          S.qa('.bk3').forEach(b => { if (b.offsetTop - S.y < ph.clientHeight - 30) b.classList.add('on'); });
        };
        S.on('.bn', 'in');
      },
      play: async S => {
        await S.w(200); S.off('.bn', 'in');
        await S.w(500); S.on('.bk3:nth-child(3)');
        await S.w(600);
        await S.tap('.xx'); S.on('.bn', 'hz');
        await S.w(500);
        await S.to('.phone', { y: .7 });
        await S.drag(0, -50, 1400, t => S.go(t * S.max()), 'lin');
        await S.w(1100); S.hide();
      },
    },
  });

  T(N, {
    id: 'slide', ko: '슬라이드', en: 'Slide In / Slide Out',
    ai: 'Slide animation',
    desc: '요소가 화면 가장자리에서 미끄러져 들어오고 나가는 움직임',
    aka: ['슬라이드 인', '슬라이드 아웃', '슬라이드 업', '슬라이드 다운', '미끄러지는 효과', 'Slide in', 'Slide out', 'Slide up', 'Slide down'],
    find: '옆에서 쓱 들어옴 아래에서 올라옴 위에서 내려옴 미끄러져 나타남 밀려 들어옴',
    more: '요소를 한 방향으로 옮겨 보이거나 숨기는 움직임(slide in, slide out)\n## 사용\n- slide down: 위에서 내려오는 알림 [[banner|배너]]\n- 옆에서: 사이드 패널, [[drawer|내비게이션 드로어]]\n- slide up: [[toast|토스트]], [[bottom-sheet|바텀시트]]\n## 효과\n- 출처 암시: 요소가 어디에 숨어 있었는지 알려 줌. 다시 열 곳을 짐작하게 함\n## 구현\n- 나온 쪽으로 다시 나가야 자연스러움\n- 들어올 때 ease-out, 나갈 때 ease-in → [[easing|이징 곡선]]\n## 대안\n- [[fade|페이드]]: 방향이 중요하지 않을 때',
    ask: '알림 아이콘을 누르면 알림 패널이 오른쪽에서 slide in 하게 해 줘. 시간은 0.3초, ease-out으로 해 줘. 패널 바깥을 누르면 오른쪽으로 slide out 하게 해 줘.',
    rel: ['fade', 'push', 'drawer', 'toast'],
    parts: [
      ['.s1 .pn', 'Slide down', '위에서 내려오기', 1, .5],
      ['.s2 .pn', 'Slide in from side', '옆에서 들어오기', 1, .5],
      ['.s3 .pn', 'Slide up', '아래에서 올라오기', 1, .5],
    ],
    anat: {
      cols: [['위에서 내려오기', 'Slide down', ['.s1']], ['옆에서 들어오기', 'Slide in', ['.s2']], ['아래에서 올라오기', 'Slide up', ['.s3']]],
      html: ['s1', 's2', 's3'].map(c => '<div class="sp ' + c + '"><div class="fr"><i class="ln2"></i><i class="ln2"></i><i class="ln2"></i><i class="pn"></i></div></div>').join(''),
      css: '$ .sp{height:110px;display:grid;place-items:center}$ .fr{position:relative;width:96px;height:80px;padding-top:12px;border:1px solid #d1d6db;border-radius:8px;background:#fff;overflow:hidden}$ .ln2{margin:0 10px 8px}' +
        '$ .pn{position:absolute;background:#e9ecf0;border:1px solid #9aa4b0}$ .s1 .pn{left:6px;right:6px;top:6px;height:18px;border-radius:5px}$ .s2 .pn{top:0;bottom:0;right:0;width:40px;border-width:0 0 0 1px}$ .s3 .pn{left:0;right:0;bottom:0;height:24px;border-width:1px 0 0}',
      play: async S => {
        const out = ['translateY(-30px)', 'translateX(42px)', 'translateY(26px)'], k = ['.s1 .pn', '.s2 .pn', '.s3 .pn'];
        k.forEach((s, i) => S.css(s, { transform: out[i] }));
        await S.w(400);
        for (let i = 0; i < 3; i++) await S.anim(550, t => S.css(k[i], { transform: out[i].replace(/-?\d+px/, m => parseFloat(m) * (1 - t) + 'px') }), 'out');
        await S.w(1000);
        await S.anim(450, t => k.forEach((s, i) => S.css(s, { transform: out[i].replace(/-?\d+px/, m => parseFloat(m) * t + 'px') })), 'in');
        await S.w(400);
      },
    },
    demo: {
      html: '<div class="phone"><div class="ct"><div class="between"><span class="t3">홈</span><span class="bl2">' + I.bell + '</span></div><div class="mt8">' + H.lines([90, 70, 80, 60, 75]) + '</div></div><div class="sd"><div class="t3">알림</div><div class="mt8">' + H.lines([85, 60, 75]) + '</div></div><div class="tb2">저장했어요</div></div>',
      css: '$ .ct{padding:16px 10px}$ .bl2{display:grid}$ .bl2 .ic{width:14px;height:14px}' +
        '$ .sd{position:absolute;top:0;bottom:0;right:0;width:96px;padding:16px 8px;background:#fff;border-left:1px solid var(--ln);transform:translateX(102%);transition:transform .4s cubic-bezier(.3,.8,.3,1)}$ .sd.on{transform:none}' +
        '$ .tb2{position:absolute;left:8px;right:8px;bottom:8px;padding:7px 9px;border-radius:8px;background:#333d4b;color:#fff;font-size:9.5px;transform:translateY(160%);transition:transform .4s cubic-bezier(.3,.8,.3,1)}$ .tb2.on{transform:none}',
      play: async S => {
        await S.w(300);
        await S.tap('.bl2'); S.on('.sd');
        await S.w(1300);
        await S.tap('.ct', { x: .2, y: .6 }); S.off('.sd');
        await S.w(600); S.on('.tb2');
        await S.w(1400); S.off('.tb2');
        await S.w(500); S.hide();
      },
    },
  });

  const PIC = '<svg viewBox="0 0 120 80" preserveAspectRatio="xMidYMid slice"><rect width="120" height="80" fill="#cfe0f5"/><circle cx="88" cy="22" r="10" fill="#f5c451"/><path d="M0 80 L34 38 L58 62 L78 44 L120 80Z" fill="#7d93ad"/><path d="M0 80 L22 60 L44 80Z" fill="#5f7591"/></svg>';

  T(N, {
    id: 'blur-motion', ko: '블러', en: 'Blur In / Blur-Up',
    ai: 'Blur animation',
    desc: '흐린 상태에서 점점 선명해지며 나타나는 움직임',
    aka: ['블러 인', '블러 업', '흐림 효과', '선명해지는 효과', '프로그레시브 이미지', 'Blur in', 'Blur-up', 'LQIP', 'Progressive image loading'],
    find: '흐렸다가 선명해짐 뿌옇게 보이다가 또렷해짐 사진이 흐리게 먼저 나옴 글자가 흐릿하게 나타남',
    more: '흐림(blur) 정도를 바꿔 요소를 보이게 하는 움직임\n## 사용\n- blur in: 제목 글자나 카드가 등장할 때\n- blur-up: 이미지를 불러올 때. 아주 작은 흐린 이미지(LQIP, low-quality image placeholder)를 먼저 보여 줌\n## 효과\n- 주목도: [[fade|페이드]]보다 부드럽고 눈에 띔\n- 빈자리 없음: blur-up은 이미지가 오기 전에도 대략의 색과 모양을 보여 줌\n## 구현\n- blur in: 흐리고 투명한 상태 → 선명하고 불투명한 상태\n- blur-up: 원래 이미지를 다 받으면 흐린 이미지를 선명한 이미지로 바꿈\n## 대안\n- [[skeleton|스켈레톤]]: 이미지 외의 내용까지 자리를 잡을 때\n- [[blur|글래스모피즘]]은 이름이 비슷하지만 다른 개념(흐린 반투명 배경 스타일)',
    ask: '첫 화면 제목에 blur in 효과를 넣어 줘. blur 8px, 투명도 0에서 0.6초 동안 선명해지게 해 줘. 상품 사진은 blur-up 방식으로 불러와 줘. 작은 흐린 이미지를 먼저 보여 주고, 원래 이미지를 받으면 0.4초 동안 바꿔 줘.',
    rel: ['fade', 'skeleton', 'blur'],
    parts: [
      ['.s1 .bx', 'Blur in', '블러 인', 1, .5],
      ['.s2 .im2', 'Blur-up image', '블러 업 이미지', 1, .5],
    ],
    anat: {
      cols: [['블러 인', 'Blur in', ['.s1']], ['블러 업', 'Blur-up image loading', ['.s2']]],
      html: '<div class="sp s1"><div class="bx"><b>새 소식</b><i class="ln2"></i><i class="ln2" style="width:60%"></i></div></div><div class="sp s2"><div class="im2">' + PIC + '</div></div>',
      css: '$ .sp{height:110px;display:grid;place-items:center}$ .bx{width:120px;padding:12px 0 3px;border:1px solid #d1d6db;border-radius:8px;background:#fff}$ .bx b{display:block;padding:0 12px 8px;font-size:12px}' +
        '$ .im2{width:132px;height:88px;border:1px solid #d1d6db;border-radius:8px;overflow:hidden}$ .im2 svg{display:block;width:100%;height:100%}',
      play: async S => {
        S.css('.s1 .bx', { filter: 'blur(8px)', opacity: 0 }); S.css('.s2 svg', { filter: 'blur(9px)', transform: 'scale(1.15)' });
        await S.w(500);
        await S.anim(900, t => S.css('.s1 .bx', { filter: 'blur(' + 8 * (1 - t) + 'px)', opacity: t }), 'out');
        await S.w(500);
        await S.anim(900, t => S.css('.s2 svg', { filter: 'blur(' + 9 * (1 - t) + 'px)', transform: 'scale(' + (1.15 - .15 * t) + ')' }), 'out');
        await S.w(1300);
      },
    },
    demo: {
      html: '<div class="phone"><div class="ct"><div class="t3 hd">오늘의 여행지</div><div class="im3 mt8">' + PIC + '</div><div class="t3 mt8">강릉 바다</div><div class="mt4">' + H.lines([90, 60]) + '</div></div></div>',
      css: '$ .ct{padding:16px 10px}$ .im3{height:78px;border-radius:8px;overflow:hidden}$ .im3 svg{display:block;width:100%;height:100%}',
      play: async S => {
        S.css('.hd', { filter: 'blur(6px)', opacity: 0 }); S.css('.im3 svg', { filter: 'blur(8px)', transform: 'scale(1.15)' });
        await S.w(300);
        await S.anim(800, t => S.css('.hd', { filter: 'blur(' + 6 * (1 - t) + 'px)', opacity: t }), 'out');
        await S.w(400);
        await S.anim(1200, t => S.css('.im3 svg', { filter: 'blur(' + 8 * (1 - t) + 'px)', transform: 'scale(' + (1.15 - .15 * t) + ')' }), 'out');
        await S.w(1500);
      },
    },
  });
})();
