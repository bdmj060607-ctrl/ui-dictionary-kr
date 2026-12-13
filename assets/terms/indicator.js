/* 인디케이터 */
(function () {
  const N = 'indicator';

  const lab = t => '<div class="lb">' + t + '</div>';
  const BASE = '$ .lb{font-size:11px;font-weight:700;color:#4e5968;margin-bottom:5px}$ .msg{font-size:10px;margin-top:5px;min-height:13px;transition:color .2s}';
  T(N, {
    id: 'step-indicator', ko: '스텝 인디케이터', en: 'Stepper / Step Indicator',
    ai: 'Stepper',
    desc: '여러 단계 중 지금 몇 번째 단계인지 보여 주는 표시',
    aka: ['스테퍼', '진행 단계', '프로그레스 스텝', '단계 표시', '위저드 단계'],
    find: '1단계 2단계 3단계 동그라미 숫자 선으로 연결 결제 단계 회원가입 단계',
    more: '여러 단계로 나뉜 과정에서 지금 몇 번째 단계인지 보여 주는 표시\n## 사용\n- 3~7단계로 나뉜 긴 입력 과정(예: 회원가입, 결제, 신청서)\n## 효과\n- 남은 양 예측: 끝까지 몇 단계 남았는지 알아 중간에 그만두는 비율을 줄임\n- 현재 위치 확인: 끝난 단계는 체크, 현재 단계는 강조색으로 구분\n## 구현\n- 단계 표시(번호·체크), 단계 이름, 단계 사이 연결선\n- 끝난 단계를 누르면 그 단계로 돌아가게 하기도 함\n## 대안\n- [[progress-bar|진행 바]]: 단계 이름이 필요 없을 때\n- 숫자를 올리고 내리는 quantity stepper와는 다른 것 → [[slider|스테퍼와 슬라이더]]',
    rel: ['progress-bar', 'slider'],
    parts: [
      ['.st:nth-child(1) i', 'Step marker', '단계 번호', .5, 0],
      ['.st:nth-child(1) span', 'Step label', '단계 이름', .5, 1],
      ['.ln', 'Connector', '연결선', .5, 0],
      ['.st.on i', 'Current step', '지금 단계', .5, 0],
    ],
    anat: {
      html: '<div class="sp"><div class="row3"><div class="st dn"><i>' + I.check + '</i><span>정보 입력</span></div><div class="ln"></div><div class="st on"><i>2</i><span>결제</span></div><div class="ln"></div><div class="st"><i>3</i><span>완료</span></div></div></div>',
      css: '$ .row3{display:flex;align-items:flex-start}$ .st{display:flex;flex-direction:column;align-items:center;gap:6px;width:64px}$ .st i{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:700;border:1.5px solid #c4cad1;color:var(--mut);background:#fff}' +
        '$ .st .ic{width:15px;height:15px}$ .st.dn i{background:var(--b);border-color:var(--b);color:#fff}$ .st.on i{border-color:var(--b);color:var(--b)}$ .st span{font-size:12px;color:var(--mut);white-space:nowrap}$ .st.on span{color:var(--ink);font-weight:700}' +
        '$ .ln{width:40px;height:2px;margin-top:13px;background:#c4cad1}$ .ln:nth-child(2){background:var(--b)}',
    },
    demo: {
      html: '<div class="scr"><div class="sp"><div class="st on"><i>1</i><span>정보 입력</span></div><div class="ln"><b></b></div><div class="st"><i>2</i><span>결제</span></div><div class="ln"><b></b></div><div class="st"><i>3</i><span>완료</span></div></div><div class="bd">' + H.lines([90, 65]) + '</div><button class="btn full nx">다음</button></div>',
      css: '$ .sp{display:flex;align-items:flex-start}$ .st{display:flex;flex-direction:column;align-items:center;gap:4px;width:54px;font-size:10px;font-weight:700;color:var(--mut)}' +
        '$ .st i{font-style:normal;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--bg2);color:var(--mut);transition:all .3s;font-size:11px}' +
        '$ .st.on{color:var(--ink)}$ .st.on i{background:var(--b);color:#fff;box-shadow:0 0 0 4px var(--b2)}$ .st.ok i{background:var(--b);color:#fff;box-shadow:none}$ .st.ok{color:var(--ink)}' +
        '$ .ln{flex:1;height:3px;border-radius:2px;background:var(--ln);margin-top:11px;overflow:hidden}$ .ln b{display:block;height:100%;width:0;background:var(--b);transition:width .4s}$ .ln.on b{width:100%}' +
        '$ .bd{margin:6px 0 12px}',
      play: async S => {
        const st = S.qa('.st'), ln = S.qa('.ln');
        for (let i = 0; i < 2; i++) {
          await S.tap('.nx');
          st[i].classList.remove('on'); st[i].classList.add('ok'); st[i].querySelector('i').innerHTML = I.check;
          ln[i].classList.add('on');
          await S.w(350);
          st[i + 1].classList.add('on');
          if (i === 1) S.txt('.nx', '완료');
          await S.w(700);
        }
        S.hide();
      },
    },
  });


  T(N, {
    id: 'page-indicator', ko: '페이지 인디케이터', en: 'Page Indicator / Pagination Dots',
    ai: 'Page indicator',
    desc: '여러 장 중 지금 몇 번째인지 보여 주는 점이나 숫자',
    aka: ['인디케이터', '도트 인디케이터', '페이지 컨트롤', '페이지 점', '캐러셀 점', 'Pagination dots', 'Page control'],
    find: '점 여러개 슬라이드 위치 동그라미 점 넘기기 몇번째 배너 점 1/5 숫자',
    more: '여러 장을 옆으로 넘기는 화면에서 지금 몇 번째 장인지 알려 주는 점\n## 사용\n- [[carousel|캐러셀]], 온보딩처럼 장을 옆으로 넘기는 화면\n- 장 수가 적을 때(약 2~7장)\n## 효과\n- 전체 분량 암시: 점 개수로 장 수를 알림\n- 넘길 수 있음 암시: 점이 여러 개면 옆으로 [[swipe|스와이프]]할 수 있음을 앎\n## 구현\n- 지금 장의 점만 진하게 칠함\n- expanding dot: 지금 점을 옆으로 길게 늘림\n- 장이 많으면 점 대신 ‘2 / 5’ 숫자 표시\n- iOS 이름은 page control\n## 대안\n- [[story-bar|스토리 바]]: 장이 시간에 따라 저절로 넘어갈 때',
    rel: ['carousel', 'step-indicator', 'swipe'],
    parts: [
      ['.s1 i.on', 'Active dot', '현재 점', .5, 1],
      ['.s1 i:nth-child(3)', 'Inactive dot', '나머지 점', .5, 1],
      ['.s2 i.on', 'Expanding active dot', '늘어난 현재 점', .5, 1],
      ['.s3 .fr', 'Fraction counter', '숫자 표시', 1, .5],
    ],
    anat: {
      cols: [['점', 'Dot indicator', ['.s1']], ['늘어나는 점', 'Expanding dot indicator', ['.s2']], ['숫자', 'Fraction indicator', ['.s3']]],
      html: '<div class="sp s1"><div class="dt"><i class="on"></i><i></i><i></i><i></i></div></div>' +
        '<div class="sp s2"><div class="dt ex"><i class="on"></i><i></i><i></i><i></i></div></div>' +
        '<div class="sp s3"><span class="fr"><b>1</b> / 4</span></div>',
      css: '$ .sp{height:40px;display:grid;place-items:center;min-width:90px}$ .dt{display:flex;gap:7px}$ .dt i{width:8px;height:8px;border-radius:4px;background:#c4cad1;transition:all .3s}$ .dt i.on{background:var(--ink)}$ .ex i.on{width:22px}' +
        '$ .fr{padding:3px 9px;border-radius:11px;background:rgba(25,31,40,.75);color:#fff;font-size:12px;font-variant-numeric:tabular-nums}',
      play: async S => {
        for (const k of [1, 2, 3, 0]) {
          await S.w(900);
          S.qa('.dt').forEach(d => [...d.children].forEach((e, j) => e.classList.toggle('on', j === k)));
          S.q('.fr b').textContent = k + 1;
        }
      },
    },
    demo: {
      html: '<div class="scr wide" style="padding:10px"><div class="vw"><div class="tr"><div class="sl a"><b>겨울 세일</b></div><div class="sl b"><b>신규 회원 쿠폰</b></div><div class="sl c"><b>무료 배송 주간</b></div><div class="sl d"><b>오늘의 특가</b></div></div><span class="fr"><b>1</b> / 4</span></div>' +
        '<div class="ind"><div class="dt"><i class="on"></i><i></i><i></i><i></i></div><div class="dt ex"><i class="on"></i><i></i><i></i><i></i></div></div></div>',
      css: '$ .vw{position:relative;overflow:hidden;border-radius:10px}$ .tr{display:flex;transition:transform .5s cubic-bezier(.3,.8,.3,1)}' +
        '$ .sl{flex:none;width:100%;height:84px;padding:12px;color:#fff;display:flex;align-items:flex-end}$ .sl b{font-size:13px}$ .a{background:#3f63d8}$ .b{background:#2fa27a}$ .c{background:#c46a2b}$ .d{background:#7a5af0}' +
        '$ .fr{position:absolute;right:8px;top:8px;padding:2px 7px;border-radius:9px;background:rgba(25,31,40,.6);color:#fff;font-size:9.5px;font-variant-numeric:tabular-nums}' +
        '$ .ind{display:flex;justify-content:center;gap:28px;margin-top:10px}$ .dt{display:flex;gap:5px;align-items:center}$ .dt i{width:6px;height:6px;border-radius:3px;background:#d1d6db;transition:all .3s}$ .dt i.on{background:var(--ink)}$ .ex i.on{width:16px}',
      play: async S => {
        const go = k => {
          S.css('.tr', { transform: 'translateX(' + (-100 * k) + '%)' });
          S.qa('.dt').forEach(d => [...d.children].forEach((e, j) => e.classList.toggle('on', j === k)));
          S.q('.fr b').textContent = k + 1;
        };
        await S.w(900); go(1);
        await S.w(900);
        await S.to('.vw', { x: .75 });
        await S.drag(-60, 0, 350); go(2);
        await S.w(700); S.hide();
        await S.w(400); go(3);
        await S.w(1000); go(0);
        await S.w(600);
      },
    },
  });


  T(N, {
    id: 'story-bar', ko: '스토리 바', en: 'Story Progress Bar',
    ai: 'Story progress bar',
    desc: '스토리 위쪽에 장 수만큼 나뉜 막대가 차례로 차오르는 표시',
    aka: ['스토리 진행 바', '스토리 인디케이터', '세그먼트 진행 바', 'Segmented progress bar', 'Stories progress'],
    find: '인스타 스토리 위 줄 여러개 차오르는 막대 다음 장 넘어감 시간 지나면',
    more: '스토리 화면 맨 위에서, 지금 장이 몇 초 동안 차오르며 다음 장까지 남은 시간을 보여 주는 칸 나뉜 막대\n## 사용\n- 정해진 시간이 지나면 저절로 다음 장으로 넘어가는 화면(예: 스토리, 짧은 광고)\n## 효과\n- 남은 시간 예측: 지금 장이 언제 넘어갈지 앎\n- 분량 암시: 칸 개수로 전체 장 수를 알림\n## 구현\n- 지난 장은 꽉 찬 흰색, 남은 장은 반투명\n- 오른쪽 누르기 = 다음 장, 왼쪽 누르기 = 이전 장, 누르고 있기 = 멈춤\n## 대안\n- [[page-indicator|페이지 인디케이터]]: 사용자가 직접 넘길 때',
    rel: ['page-indicator', 'progress-bar', 'swipe'],
    parts: [
      ['.sg i:nth-child(1)', 'Completed segment', '본 칸', .5, 0],
      ['.sg i:nth-child(2)', 'Current segment', '지금 칸', .5, 0],
      ['.sg i:nth-child(4)', 'Upcoming segment', '남은 칸', .5, 0],
    ],
    anat: {
      side: { 0: 't', 1: 't', 2: 't' },
      html: '<div class="sp"><div class="st"><div class="sg"><i><b></b></i><i><b></b></i><i><b></b></i><i><b></b></i></div><div class="who"><span class="av"></span>오늘의 날씨</div></div></div>',
      css: '$ .st{width:180px;height:230px;border-radius:12px;background:#4b5563;padding:10px}$ .sg{display:flex;gap:4px}$ .sg i{flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,.4);overflow:hidden}$ .sg b{display:block;height:100%;width:0;background:#fff}' +
        '$ .sg i:nth-child(1) b{width:100%}$ .sg i:nth-child(2) b{width:55%}$ .who{display:flex;align-items:center;gap:6px;margin-top:9px;color:#fff;font-size:12px;font-weight:600}$ .av{width:22px;height:22px;border-radius:50%;background:#f8e3a8}',
      play: async S => {
        const bs = S.qa('.sg b');
        bs.forEach((b, i) => { b.style.width = i === 0 ? '100%' : '0%'; });
        for (let k = 1; k < 4; k++) await S.anim(1100, t => { bs[k].style.width = t * 100 + '%'; }, 'lin');
        await S.w(500);
      },
    },
    demo: {
      html: '<div class="phone st"><div class="sl"></div><div class="sg"><i><b></b></i><i><b></b></i><i><b></b></i></div><div class="who"><span class="av"></span>오늘의 날씨 · 2시간</div></div>',
      css: '$ .st{background:#2b3038}$ .sl{position:absolute;inset:0;background:#8d6cf0;transition:background .3s}$ .sg{position:absolute;left:6px;right:6px;top:8px;display:flex;gap:3px}$ .sg i{flex:1;height:2.5px;border-radius:2px;background:rgba(255,255,255,.4);overflow:hidden}$ .sg b{display:block;height:100%;width:0;background:#fff}' +
        '$ .who{position:absolute;left:8px;top:16px;display:flex;align-items:center;gap:5px;color:#fff;font-size:8.5px;font-weight:600}$ .av{width:15px;height:15px;border-radius:50%;background:#f8e3a8}',
      play: async S => {
        const bs = S.qa('.sg b'), sl = S.q('.sl'), C = ['#8d6cf0', '#2fa27a', '#c46a2b'];
        bs.forEach(b => { b.style.width = '0%'; }); sl.style.background = C[0];
        await S.anim(1600, t => { bs[0].style.width = t * 100 + '%'; }, 'lin');
        sl.style.background = C[1];
        await S.anim(700, t => { bs[1].style.width = t * 60 + '%'; }, 'lin');
        await S.tap('.phone', { x: .85, y: .55 });
        bs[1].style.width = '100%'; sl.style.background = C[2];
        await S.anim(1600, t => { bs[2].style.width = t * 100 + '%'; }, 'lin');
        S.hide(); await S.w(300);
      },
      rest: 300,
    },
  });


  T(N, {
    id: 'scroll-progress', ko: '스크롤 진행 바', en: 'Scroll Progress Bar / Reading Progress',
    ai: 'Scroll progress bar',
    desc: '글을 얼마나 읽었는지 화면 맨 위 얇은 막대로 보여 줌',
    aka: ['스크롤 진행 표시', '읽기 진행률', '리딩 프로그레스', '스크롤 인디케이터', 'Reading progress bar'],
    find: '맨 위 얇은 줄 읽은 만큼 차는 막대 스크롤 위치 표시 블로그 진행률',
    more: '긴 글을 내릴수록 화면 맨 위의 얇은 막대가 채워지는 표시\n## 사용\n- 긴 글(예: 블로그 글, 약관, 기사)\n## 효과\n- 남은 분량 예측: 글이 얼마나 남았는지 알아 끝까지 읽게 도움\n## 구현\n- 스크롤한 거리 ÷ (전체 높이 − 화면 높이)로 막대 너비 계산\n- [[sticky-header|고정 헤더]] 아래에 붙임\n## 대안\n- [[scrollspy|목차 하이라이트]]: 지금 읽는 소제목까지 알려 줄 때',
    rel: ['progress-bar', 'scrollspy', 'sticky-header'],
    parts: [
      ['.pb', 'Progress track', '진행 막대 자리', 1, .5],
      ['.pb i', 'Progress fill', '읽은 만큼 채워진 부분', .5, 0],
    ],
    anat: {
      html: '<div class="sp vp"><div class="pb"><i></i></div><div class="ct"><b>겨울 여행지 5곳</b>' + [95,85,90,70,92,80,88,60].map(w => '<i class="ln2" style="width:' + w + '%"></i>').join('') + '</div></div>',
      css: '$ .pb{position:relative;z-index:2;height:4px;background:var(--ln)}$ .pb i{display:block;width:40%;height:100%;background:var(--b)}$ .ct{padding-top:12px}$ .ct b{display:block;padding:0 12px 10px}',
      // 글을 내려 읽는 만큼 맨 위 막대가 찬다
      init: S => S.css('.pb i', { width: '0%' }),
      play: async S => {
        await S.to('.ct', { y: .6 }); S.down();
        await S.anim(2000, t => { S.css('.ct', { transform: 'translateY(' + (-80 * t) + 'px)' }); S.css('.pb i', { width: t * 100 + '%' }); }, 'lin');
        S.down(false); S.hide(); await S.w(900);
      },
    },
    demo: {
      html: '<div class="phone"><div class="pb"><i></i></div><div class="ct"><div class="t3">겨울 여행지 5곳</div><div class="sm mut">5분 읽기</div><div class="th c3" style="width:100%;height:50px;margin-top:6px"></div>' + H.lines([95, 85, 90, 70, 92, 80, 88, 60, 90, 85, 75, 90, 66]) + '</div></div>',
      css: '$ .pb{position:absolute;top:0;left:0;right:0;height:3px;background:var(--ln);z-index:2}$ .pb i{display:block;height:100%;width:0;background:var(--b)}$ .ct{padding:12px 10px}',
      play: async S => {
        const ct = S.q('.ct');
        await S.to('.phone', { y: .6 });
        for (const [a, b] of [[0, .45], [.45, 1]]) {
          await S.drag(0, -40, 1000, t => { const p = a + (b - a) * t; ct.style.transform = 'translateY(' + (-150 * p) + 'px)'; S.css('.pb i', { width: p * 100 + '%' }); }, 'out');
          await S.w(500);
          if (a === 0) await S.to('.phone', { y: .6, d: 300 });
        }
        S.hide();
      },
    },
  });


  T(N, {
    id: 'progress-ring', ko: '원형 진행률', en: 'Progress Ring / Circular Progress',
    ai: 'Progress ring',
    desc: '원의 테두리가 채워지며 진행률을 보여 주는 표시',
    aka: ['원형 프로그레스', '프로그레스 링', '원형 게이지', '진행 링', '원형 진행 표시', 'Circular progress indicator', 'Activity ring'],
    find: '동그라미 채워짐 원형 진행 퍼센트 원 목표 달성률 링 걸음 수',
    more: '원의 테두리가 채워지는 정도로 진행률을 보여 주는 표시\n## 사용\n- 목표 달성률, 걸음 수, 저장 공간 사용량\n- 좁은 자리, 가운데에 숫자나 아이콘을 넣어야 할 때\n## 효과\n- 한눈에 비율 파악: 꽉 찬 원 = 100%라는 것을 설명 없이 앎\n- 공간 절약: 가운데 빈 곳에 값을 함께 표시\n## 구현\n- 회색 원(track) 위에 색 호(arc)가 시계 방향으로 늘어남\n- 원 여러 개를 겹치면 activity rings\n## 대안\n- [[progress-bar|진행 바]]: 가로 공간이 넉넉할 때\n- [[gauge|게이지]]: 값의 좋고 나쁨 구간을 보여 줄 때',
    rel: ['progress-bar', 'kpi-card', 'count-up'],
    parts: [
      ['.rg .bg', 'Track', '바탕 원', 0, .5],
      ['.rg .fg', 'Progress arc', '진행 호', 1, .3],
      ['.lb2', 'Center label', '가운데 숫자', .5, 1],
    ],
    anat: {
      side: { 0: 'l', 1: 'r', 2: 'b' },
      html: '<div class="sp"><div class="rw"><svg class="rg" viewBox="0 0 80 80"><circle cx="40" cy="40" r="32" class="bg"/><circle cx="40" cy="40" r="32" class="fg"/></svg><span class="lb2"><b>65%</b><small>5,200보</small></span></div></div>',
      css: '$ .rw{position:relative;width:110px;height:110px}$ .rg{width:110px;height:110px;transform:rotate(-90deg)}$ .rg circle{fill:none;stroke-width:8}$ .bg{stroke:#e5e8eb}$ .fg{stroke:var(--b);stroke-linecap:round;stroke-dasharray:201;stroke-dashoffset:70}' +
        '$ .lb2{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;margin:auto;width:60px;height:40px}$ .lb2 b{font-size:20px;font-variant-numeric:tabular-nums}$ .lb2 small{font-size:11px;color:var(--mut)}',
      init: S => { S.css('.fg', { strokeDashoffset: 201 }); S.txt('.lb2 b', '0%'); },
      play: async S => {
        await S.w(300);
        await S.anim(2000, t => { S.css('.fg', { strokeDashoffset: 201 * (1 - .65 * t) }); S.txt('.lb2 b', Math.round(65 * t) + '%'); S.txt('.lb2 small', Math.round(5200 * t).toLocaleString() + '보'); }, 'io');
        await S.w(1200);
      },
    },
    demo: {
      html: '<div class="scr"><div class="t3">오늘 활동</div><div class="hstack mt8 rws"><div class="rw"><svg class="rg" viewBox="0 0 80 80"><circle cx="40" cy="40" r="32" class="bg"/><circle cx="40" cy="40" r="32" class="fg f1"/></svg><b class="n n1">0%</b></div>' +
        '<div class="col"><div class="t2">걸음</div><b class="v1">0보</b><div class="t2 mt4">목표 8,000보</div></div></div></div>',
      css: '$ .rws{gap:14px;align-items:center}$ .rw{position:relative;width:76px;height:76px;flex:none}$ .rg{width:76px;height:76px;transform:rotate(-90deg)}$ .rg circle{fill:none;stroke-width:9}$ .bg{stroke:var(--ln)}' +
        '$ .fg{stroke:var(--b);stroke-linecap:round;stroke-dasharray:201;stroke-dashoffset:201}$ .fg.ok{stroke:var(--grn)}$ .n{position:absolute;inset:0;display:grid;place-items:center;font-size:15px;font-variant-numeric:tabular-nums}$ .v1{font-size:16px;font-variant-numeric:tabular-nums}',
      play: async S => {
        await S.anim(2400, t => { S.css('.f1', { strokeDashoffset: 201 * (1 - t) }); S.txt('.n1', Math.round(t * 100) + '%'); S.txt('.v1', Math.round(t * 8000).toLocaleString() + '보'); }, 'io');
        S.on('.f1', 'ok');
        await S.w(1200);
      },
    },
  });


  T(N, {
    id: 'strength-meter', ko: '강도 표시기', en: 'Password Strength Meter',
    ai: 'Password strength meter',
    desc: '비밀번호를 칠 때마다 얼마나 안전한지 막대와 글자로 보여 주는 표시',
    aka: ['비밀번호 강도', '비밀번호 강도 표시', '보안 강도 막대', 'Strength indicator', 'Password meter'],
    find: '비밀번호 칠 때 약함 보통 강함 막대 색 바뀜 빨강 노랑 초록',
    more: '비밀번호를 칠 때마다 안전한 정도를 다시 계산해 막대와 글자로 보여 주는 표시\n## 사용\n- 회원가입, 비밀번호 변경의 새 비밀번호 칸 아래\n## 효과\n- 즉시 피드백: 제출하기 전에 약한 비밀번호를 고치게 함\n- 행동 유도: 무엇을 더하면 강해지는지 힌트로 알려 줌\n## 구현\n- 막대 칸이 더 차고, 색이 빨강 → 노랑 → 초록으로 바뀜\n- ‘약함·보통·강함’ 글자를 함께 표시. 색만으로 구분하기 어려운 사람이 있음\n## 대안\n- [[validation|인라인 오류]]: 규칙을 지켰는지만 알릴 때',
    rel: ['validation', 'sign-in-form', 'progress-bar'],
    parts: [
      ['.fl', 'Password field', '비밀번호 칸', 1, .5],
      ['.mt i:nth-child(1)', 'Strength bar', '강도 막대', 0, .5],
      ['.lv', 'Strength label', '단계 이름', 1, .5],
      ['.tp', 'Hint text', '도움말', 1, .5],
    ],
    anat: {
      side: { 1: 'l' },
      html: '<div class="sp pw"><span class="lb">비밀번호</span><div class="fl"><span class="dots">••••••••</span></div><div class="row2"><div class="mt"><i class="on"></i><i class="on"></i><i class="on"></i><i></i></div><b class="lv">보통</b></div><p class="tp">특수문자를 넣으면 더 강해져요</p></div>',
      css: '$ .pw{width:220px}$ .dots{letter-spacing:2px}$ .row2{display:flex;align-items:center;gap:8px;margin-top:8px}$ .mt{flex:1;display:flex;gap:4px}$ .mt i{flex:1;height:5px;border-radius:3px;background:#e5e8eb;transition:background .25s}' +
        '$ .lv{font-size:12px;width:30px}$ .tp{margin:4px 0 0;font-size:11.5px;color:var(--mut)}$ .s1 i.on{background:#f04452}$ .s1 .lv{color:#f04452}$ .s2 i.on{background:#e8a200}$ .s2 .lv{color:#c98a00}$ .s3 i.on{background:#12b886}$ .s3 .lv{color:#0c9a6e}',
      init: S => { S.on('.pw', 's2'); },
      play: async S => {
        const L = [[1, 's1', '약함', '••••'], [2, 's2', '보통', '••••••'], [3, 's2', '보통', '••••••••'], [4, 's3', '강함', '••••••••••']];
        for (const [n, c, w, d] of L) {
          S.off('.pw', 's1'); S.off('.pw', 's2'); S.off('.pw', 's3'); S.on('.pw', c);
          S.qa('.mt i').forEach((e, i) => e.classList.toggle('on', i < n)); S.txt('.lv', w); S.txt('.dots', d);
          await S.w(800);
        }
        await S.w(600);
      },
    },
    demo: {
      html: '<div class="scr"><div class="t3">비밀번호</div><div class="fld on mt4"><span class="tx"></span><span class="caret"></span></div><div class="row2"><div class="mt"><i></i><i></i><i></i><i></i></div><b class="lv"></b></div></div>',
      css: '$ .tx{letter-spacing:1.5px}$ .row2{display:flex;align-items:center;gap:6px;margin-top:8px}$ .mt{flex:1;display:flex;gap:3px}$ .mt i{flex:1;height:4px;border-radius:2px;background:var(--ln);transition:background .25s}$ .lv{font-size:10px;width:28px;text-align:right}' +
        '$ .s1 i.on{background:#f04452}$ .s1 .lv{color:#f04452}$ .s2 i.on{background:#e8a200}$ .s2 .lv{color:#c98a00}$ .s3 i.on{background:#12b886}$ .s3 .lv{color:#0c9a6e}',
      play: async S => {
        const box = S.q('.scr'), tx = S.q('.tx');
        const set = (n, c, w) => { box.classList.remove('s1', 's2', 's3'); if (c) box.classList.add(c); S.qa('.mt i').forEach((e, i) => e.classList.toggle('on', i < n)); S.txt('.lv', w); };
        tx.textContent = ''; set(0, '', '');
        const steps = [[3, 1, 's1', '약함'], [6, 2, 's2', '보통'], [9, 3, 's2', '보통'], [12, 4, 's3', '강함']];
        let len = 0;
        for (const [to, n, c, w] of steps) { while (len < to) { tx.textContent += '•'; len++; await S.w(90); } set(n, c, w); await S.w(250); }
        await S.w(1200);
      },
    },
  });


  T(N, {
    id: 'tab-indicator', ko: '탭 인디케이터', en: 'Tab Indicator',
    ai: 'Tab indicator',
    desc: '선택한 탭 아래로 미끄러져 옮겨 가는 밑줄',
    aka: ['탭 밑줄', '액티브 인디케이터', '슬라이딩 밑줄', 'Active indicator', 'Sliding underline', 'Ink bar'],
    find: '탭 아래 파란 줄 밑줄 이동 미끄러지는 밑줄 선택한 메뉴 아래 줄',
    more: '탭 목록에서 지금 선택한 탭을 알려 주는 밑줄 막대\n## 사용\n- [[tabs|상단 탭]]처럼 같은 화면 안에서 내용을 바꾸는 탭\n## 효과\n- 현재 위치 확인: 어느 탭이 열려 있는지 앎\n- 연결감: 밑줄이 새 탭으로 미끄러져 두 내용이 같은 묶음임을 알림\n## 구현\n- 탭 글자 아래 2~3px 밑줄\n- 다른 탭을 누르면 밑줄이 그 자리로 이동하며 길이도 글자에 맞춤\n- 내용을 옆으로 밀면 미는 만큼 밑줄도 따라 움직임\n- Material Design 이름은 active indicator\n## 대안\n- [[tab-bar|탭바]]: 화면 아래, 아이콘 색으로 선택을 표시',
    rel: ['tabs', 'tab-bar', 'page-indicator'],
    parts: [
      ['.tb span.on', 'Selected tab', '선택한 탭', .5, 0],
      ['.ind', 'Tab indicator', '탭 인디케이터', 1, .5],
      ['.tb', 'Tab row', '탭 줄', 0, .5],
    ],
    anat: {
      side: { 0: 't', 2: 'l' },
      html: '<div class="sp"><div class="tb"><span>추천</span><span class="on">인기</span><span>새로운</span><i class="ind"></i></div></div>',
      css: '$ .tb{position:relative;display:flex;gap:18px;padding:0 4px;border-bottom:1px solid #d1d6db;font-size:14px;font-weight:600}$ .tb span{padding:10px 2px;color:var(--mut);transition:color .2s}$ .tb span.on{color:var(--ink)}' +
        '$ .ind{position:absolute;bottom:-1px;height:2px;background:var(--ink);left:62px;width:34px;transition:left .3s cubic-bezier(.3,.8,.3,1),width .3s}',
      init: S => { S.place('.ind', '.tb span.on', { instant: true }); },
      play: async S => {
        const ts = S.qa('.tb span');
        for (const k of [2, 0, 1]) { await S.w(800); ts.forEach((t, i) => t.classList.toggle('on', i === k)); S.place('.ind', ts[k]); }
        await S.w(900);
      },
    },
    demo: {
      html: '<div class="scr"><div class="tb"><span class="on">추천</span><span>인기 상품</span><span>새로운</span><i class="ind"></i></div><div class="ct"><div class="pgs"><div class="pg">' + H.lines([90, 70, 80]) + '</div><div class="pg">' + H.lines([60, 85, 75]) + '</div><div class="pg">' + H.lines([80, 55, 90]) + '</div></div></div></div>',
      css: '$ .tb{position:relative;display:flex;gap:14px;border-bottom:1px solid var(--ln);font-size:11.5px;font-weight:700}$ .tb span{padding:6px 1px;color:var(--mut);transition:color .2s}$ .tb span.on{color:var(--ink)}$ .tb span.pressed{transform:none}' +
        '$ .ind{position:absolute;bottom:-1px;height:2px;background:var(--ink);transition:left .3s cubic-bezier(.3,.8,.3,1),width .3s}$ .ct{overflow:hidden;margin-top:8px}$ .pgs{display:flex;width:300%;transition:transform .35s}$ .pg{width:33.333%}',
      init: S => { S.place('.ind', '.tb span.on', { instant: true }); },
      play: async S => {
        const ts = S.qa('.tb span');
        const go = k => { ts.forEach((t, i) => t.classList.toggle('on', i === k)); S.place('.ind', ts[k]); S.css('.pgs', { transform: 'translateX(' + (-33.333 * k) + '%)' }); };
        await S.tap(ts[1]); go(1); await S.w(900);
        await S.tap(ts[2]); go(2); await S.w(900);
        await S.tap(ts[0]); go(0); await S.w(500); S.hide();
      },
    },
  });


  T(N, {
    id: 'home-indicator', ko: '홈 인디케이터', en: 'Home Indicator',
    ai: 'Home indicator',
    desc: 'iPhone 화면 맨 아래 가운데의 가로 막대. 위로 밀면 홈으로 감',
    aka: ['홈 바', '제스처 바', '하단 바', 'Home bar', 'Gesture bar', 'Gesture navigation handle'],
    find: '아이폰 아래 가로 막대 화면 맨 밑 줄 위로 밀면 홈 제스처 바',
    more: '홈 버튼이 없는 휴대폰 화면 맨 아래 가운데의 가로 막대. 위로 밀면 홈 화면으로 감\n## 사용\n- iOS(홈 버튼 없는 iPhone), Android 제스처 내비게이션\n## 효과\n- 제스처 안내: 버튼이 없어도 어디를 밀면 되는지 알림\n## 구현\n- 앱은 막대와 겹치지 않게 아래쪽 safe area(약 34pt)를 비움\n- [[sticky-cta|하단 고정 버튼]]이나 [[tab-bar|탭바]]를 그 위에 둠\n## 대안\n- 없음. 운영체제가 그리는 요소',
    rel: ['tab-bar', 'sticky-cta', 'swipe'],
    parts: [
      ['.hi', 'Home indicator', '홈 인디케이터', 1, .5],
      ['.sa', 'Bottom safe area', '아래쪽 안전 영역', 0, .5],
      ['.bt2', 'Bottom button', '하단 버튼', 1, .5],
    ],
    anat: {
      side: { 1: 'l' },
      html: '<div class="sp"><div class="vp"><div class="bd"><i class="ln2"></i><i class="ln2"></i><i class="ln2"></i></div><div class="bt2">구매하기</div><div class="sa"><i class="hi"></i></div></div></div>',
      css: '$ .vp{width:150px;height:200px;border-radius:18px}$ .bd{padding-top:14px}$ .bt2{position:absolute;left:10px;right:10px;bottom:30px;height:30px;border-radius:8px;background:var(--b);color:#fff;font-size:12px;font-weight:700;display:grid;place-items:center}' +
        '$ .sa{position:absolute;left:0;right:0;bottom:0;height:24px;border-top:1px dashed #9aa4b0}$ .hi{position:absolute;left:50%;bottom:7px;width:54px;height:4px;margin-left:-27px;border-radius:2px;background:var(--ink)}',
    },
    demo: {
      html: '<div class="phone ph"><div class="home">' + '<i></i>'.repeat(8) + '</div><div class="app"><div class="t3">쇼핑</div>' + H.rows([['겨울 패딩', '89,000원', 'c1'], ['니트 베스트', '32,000원', 'c3']]) + '<div class="bt2">구매하기</div><i class="hi"></i></div></div>',
      css: '$ .ph{background:#3f63d8}$ .home{position:absolute;inset:0;padding:26px 14px;display:grid;grid-template-columns:repeat(4,1fr);gap:12px 8px;align-content:start}$ .home i{height:22px;border-radius:6px;background:rgba(255,255,255,.8)}' +
        '$ .app{position:absolute;inset:0;background:#fff;padding:16px 8px;transform-origin:50% 100%;border-radius:0}$ .row{padding:5px 6px;margin-top:6px}$ .th{width:22px;height:22px}' +
        '$ .bt2{position:absolute;left:8px;right:8px;bottom:16px;height:24px;border-radius:7px;background:var(--b);color:#fff;font-size:9.5px;font-weight:700;display:grid;place-items:center}$ .hi{position:absolute;left:50%;bottom:5px;width:46px;height:3.5px;margin-left:-23px;border-radius:2px;background:var(--ink)}',
      play: async S => {
        const app = S.q('.app');
        await S.w(500);
        await S.to('.hi', { dy: 2 });
        await S.drag(0, -70, 600, t => { app.style.transform = 'translateY(' + (-40 * t) + 'px) scale(' + (1 - .55 * t) + ')'; app.style.borderRadius = 14 * t + 'px'; }, 'out');
        await S.anim(250, t => { app.style.opacity = 1 - t; });
        S.hide(); await S.w(1000);
        app.style.transform = ''; app.style.borderRadius = '';
        await S.anim(300, t => { app.style.opacity = t; });
      },
    },
  });

  T(N, {
    id: 'badge', ko: '뱃지', en: 'Badge',
    ai: 'Notification badge',
    desc: '아이콘이나 항목 옆에 붙어 새 소식을 알리는 작은 숫자나 점',
    aka: ['배지', '카운트 뱃지', '알림 숫자', '닷', '레드닷', 'Notification Badge', 'Count badge', 'Notification dot'],
    find: '숫자 빨간 동그라미 알림 개수 아이콘 위 숫자 안 읽은 개수',
    more: '아이콘 오른쪽 위에 붙어, 확인하지 않은 새 소식이 있음을 알리는 작은 표시\n## 사용\n- notification badge(숫자): 개수가 중요할 때(예: 안 읽은 메시지 3개)\n- notification dot(점): 개수는 중요하지 않을 때. 한국 업계 이름 ‘레드닷’\n- ‘N’ 뱃지: 새로 생긴 항목\n## 효과\n- 확인 유도: 빨간 표시가 눈에 띄어 들어가 보게 함\n- 화면 절약: 숫자 하나로 상태를 알림\n## 구현\n- 숫자가 크면 ‘99+’\n- 사용자가 확인하면 없앰. 계속 남으면 무시하게 됨\n## 대안\n- [[tag|태그]]: 상태나 분류를 글자로 붙일 때',
    rel: ['tag', 'tab-bar'],
    parts: [
      ['.n', 'Notification badge', '숫자 뱃지', .5, 0],
      ['.dot', 'Notification dot', '닷', 1, .5],
      ['.nn', 'New badge (N)', 'N 표시', 1, .5],
    ],
    anat: {
      cols: [['뱃지', 'Notification badge', ['.s1', '.s3']], ['닷', 'Notification dot', ['.s2']]],
      html: '<div class="sp s1"><span class="b1">' + I.bell + '<i class="bdg n">2</i></span></div>' +
        '<div class="sp ls sf s3"><div class="it">' + I.box + '<span class="grow">이벤트</span><i class="nn">N</i></div></div>' +
        '<div class="sp ls sf s2"><div class="it">' + I.bell + '<span class="grow">공지사항</span><i class="dot"></i></div></div>',
      css: '$ .b1{position:relative;display:block}$ .b1 > .ic{width:28px;height:28px}$ .b1 .bdg{position:absolute;right:-6px;top:-4px}' +
        '$ .ls{width:170px;padding:4px 12px}$ .it{display:flex;align-items:center;gap:8px;height:36px}$ .it+.it{border-top:1px solid var(--ln)}$ .it .ic{width:16px;height:16px;color:var(--mut)}' +
        '$ .dot{width:7px;height:7px;border-radius:50%;background:var(--red)}$ .nn{font-style:normal;font-size:10px;font-weight:800;color:#fff;background:var(--red);width:16px;height:16px;border-radius:4px;display:grid;place-items:center}',
    },
    merged: [
      { id: 'dot-badge', ko: '레드닷', part: 'Notification dot', en: 'Dot badge',
        aka: ['닷 뱃지', 'N 표시', '새 소식 점', '빨간 점', '도트 인디케이터'],
        find: '빨간 점 작은 점 새로운 것 있음 표시 N 표시 확인 안 한 것' },
    ],
    demo: {
      html: '<div class="scr"><div class="ics"><span class="b1">' + I.bell + '<i class="bdg n">2</i></span><span>' + I.msg + '<i class="bdg">99+</i></span><span>' + I.cart + '<i class="bdg n2" style="background:var(--b)">1</i></span></div>' +
        '<div class="it mt8">' + I.bell + '<span class="grow">공지사항</span><i class="dot"></i></div><div class="it">' + I.box + '<span class="grow">이벤트</span><i class="nn">N</i></div></div>',
      css: '$ .ics{display:flex;justify-content:space-around}$ .ics span{position:relative;width:34px;height:34px;display:grid;place-items:center;color:#333}$ .ics .ic{width:22px;height:22px}' +
        '$ .ics .bdg{position:absolute;top:0;left:20px;box-shadow:0 0 0 2px #fff}$ .bdg.bump{animation:bp .35s}@keyframes bp{40%{transform:scale(1.4)}}' +
        '$ .it{display:flex;gap:10px;align-items:center;padding:8px 10px;border-radius:10px;font-weight:600;transition:background .15s}$ .it .ic{color:var(--mut);width:16px;height:16px}$ .it.pressed{background:var(--bg2)}' +
        '$ .dot{width:7px;height:7px;border-radius:50%;background:var(--red);transition:transform .2s}$ .nn{width:15px;height:15px;border-radius:50%;background:var(--red);color:#fff;font-style:normal;font-size:8px;font-weight:800;display:grid;place-items:center;transition:transform .2s}' +
        '$ .gone{transform:scale(0)}',
      play: async S => {
        for (const v of ['3', '4', '5']) {
          await S.w(700);
          S.txt('.n', v); S.off('.n', 'bump'); void S.q('.n').offsetWidth; S.on('.n', 'bump');
        }
        await S.w(500);
        await S.tap('.b1');
        S.css('.n', { transform: 'scale(0)', transition: 'transform .2s' });
        await S.w(600);
        await S.tap('.it:nth-child(2)'); S.on('.dot', 'gone'); await S.w(700);
        await S.tap('.it:nth-child(3)'); S.on('.nn', 'gone'); await S.w(800);
        S.hide();
      },
    },
  });
})();
