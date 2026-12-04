/* 탭·페이지 이동 */
(function () {
  const N = 'tabs';

  T(N, {
    id: 'tabs', ko: '탭', en: 'Tabs',
    ai: 'Tabs',
    desc: '같은 화면 안에서 콘텐츠 영역을 바꿔 보는 UI',
    aka: ['탭 메뉴', '상단 탭', '탭 바(콘텐츠)'],
    find: '메뉴 위에 밑줄 이동 카테고리 전환 상단 탭 글자 아래 줄',
    more: '나란히 있는 제목을 누르면 아래 내용이 바뀌어요. 선택된 탭 아래에서 밑줄이 따라 움직이는 형태가 흔해요. 화면 맨 아래 고정 메뉴는 bottom tab bar라고 해요.',
    ask: '목록 위에 ‘추천 / 내 주변’ tabs를 넣어 줘. 선택된 탭 아래의 밑줄이 미끄러지며 이동하게 해 줘.',
    rel: ['segmented', 'tab-bar', 'chip'],
    parts: [
      ['.tbs span:nth-child(1)', 'Tab', '탭', 1, 0],
      ['.ind', 'Active indicator', '선택 표시줄', .5, 1],
      ['.ls', 'Tab panel', '탭 내용', 1, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="t1">장소를 둘러보세요</div><div class="tbs"><span class="on">추천</span><span>내 주변</span><i class="ind"></i></div><div class="ls">' + H.rows([['모노 커피', '인기 장소', 'c4'], ['포레스트 스튜디오', '새로 오픈', 'c2']]) + '</div></div>',
      css: '$ .tbs{display:flex;position:relative;margin-top:10px;border-bottom:1px solid var(--ln)}' +
        '$ .tbs span{flex:1;text-align:center;padding:8px 0;font-weight:700;color:var(--mut);transition:color .2s}$ .tbs span.on{color:var(--b)}' +
        '$ .ind{position:absolute;bottom:-1px;height:2.5px;background:var(--b);border-radius:2px;transition:left .3s,width .3s}' +
        '$ .ls{margin-top:8px;transition:opacity .2s,transform .25s}$ .ls.out{opacity:0;transform:translateX(-8px)}',
      init: S => S.place('.ind', '.tbs span:nth-child(1)', { instant: true }),
      play: async S => {
        const sets = { 2: [['동네 빵집', '320m', 'c1'], ['한강 산책로', '1.2km', 'c3']], 1: [['모노 커피', '인기 장소', 'c4'], ['포레스트 스튜디오', '새로 오픈', 'c2']] };
        for (const n of [2, 1]) {
          const s = '.tbs span:nth-child(' + n + ')';
          await S.tap(s);
          S.off('.tbs span'); S.on(s); S.place('.ind', s);
          S.on('.ls', 'out'); await S.w(200);
          S.q('.ls').innerHTML = H.rows(sets[n]); S.off('.ls', 'out');
          await S.w(1000);
        }
        S.hide();
      },
      live: S => {
        const sets = { 2: [['동네 빵집', '320m', 'c1'], ['한강 산책로', '1.2km', 'c3']], 1: [['모노 커피', '인기 장소', 'c4'], ['포레스트 스튜디오', '새로 오픈', 'c2']] };
        S.qa('.tbs span').forEach((b, i) => {
          b.style.cursor = 'pointer';
          b.addEventListener('click', () => {
            if (b.classList.contains('on')) return;
            const s = '.tbs span:nth-child(' + (i + 1) + ')';
            S.off('.tbs span'); S.on(s); S.place('.ind', s);
            S.q('.ls').innerHTML = H.rows(sets[i + 1]);
          });
        });
      },
    },
  });

  T(N, {
    id: 'segmented', ko: '세그먼트 컨트롤', en: 'Segmented Control',
    ai: 'Segmented control',
    desc: '붙어 있는 버튼 묶음에서 보기 옵션 하나를 고르는 UI',
    aka: ['세그먼티드 버튼', '토글 버튼 그룹', '스위치 탭', '알약 탭'],
    find: '알약 모양 선택 일간 주간 월간 붙어있는 버튼 보기 전환',
    more: '붙어 있는 버튼 중 하나를 골라요. 선택 표시가 고른 칸으로 미끄러져요. 같은 데이터를 다른 방식으로 볼 때 써요. 완전히 다른 내용을 오갈 때는 tabs를 써요.',
    ask: '소비 내역 그래프 위에 ‘일간 / 주간 / 월간’ segmented control을 넣어 줘. 선택하면 흰 배경이 그 칸으로 미끄러지게 해 줘.',
    rel: ['tabs', 'toggle', 'radio'],
    parts: [
      ['.sg', 'Segmented control', '묶인 버튼', 0, 0],
      ['.sg span:nth-of-type(1)', 'Segment', '선택지', .5, 0],
      ['.pill', 'Selected segment', '고른 칸', 1, 1],
    ],
    demo: {
      html: '<div class="scr"><div class="t1">소비 내역</div><div class="t2">기간별 소비를 확인해 보세요</div><div class="sg"><i class="pill"></i><span>일간</span><span class="on">주간</span><span>월간</span></div><div class="t2 mt8">선택한 기간의 소비</div><div class="big amt">780,000원</div></div>',
      css: '$ .sg{position:relative;display:flex;background:var(--bg2);border-radius:10px;padding:3px;margin-top:10px}' +
        '$ .sg span{position:relative;flex:1;text-align:center;padding:6px 0;font-weight:700;color:var(--mut);font-size:11px;transition:color .2s;z-index:1}$ .sg span.on{color:var(--ink)}' +
        '$ .pill{position:absolute;top:3px;bottom:3px;border-radius:8px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.1);transition:left .3s cubic-bezier(.3,.8,.3,1),width .3s}' +
        '$ .amt{transition:opacity .15s}',
      init: S => S.place('.pill', '.sg span:nth-of-type(2)', { instant: true }),
      play: async S => {
        for (const [n, v] of [[3, '3,120,000원'], [1, '42,500원'], [2, '780,000원']]) {
          const s = '.sg span:nth-of-type(' + n + ')';
          await S.tap(s);
          S.off('.sg span'); S.on(s); S.place('.pill', s);
          S.css('.amt', { opacity: 0 }); await S.w(150);
          S.txt('.amt', v); S.css('.amt', { opacity: 1 });
          await S.w(750);
        }
        S.hide();
      },
      live: S => {
        const V = ['42,500원', '780,000원', '3,120,000원'];
        S.onTap('.sg span', (s, i) => { S.off('.sg span'); s.classList.add('on'); S.place('.pill', s); S.txt('.amt', V[i]); });
      },
    },
  });

  T(N, {
    id: 'breadcrumb', ko: '브레드크럼', en: 'Breadcrumb',
    ai: 'Breadcrumbs',
    desc: '지금 위치까지 거쳐 온 경로를 보여 주는 링크 줄',
    aka: ['빵 부스러기', '경로 표시', '위치 표시', '로케이션 바'],
    find: '홈 > 카테고리 > 상품 경로 위치 화살표로 이어진 링크 상위 폴더',
    more: '‘홈 › 패션 › 원피스’처럼 지금 위치까지의 경로를 보여 줘요. 앞 단계를 누르면 그 페이지로 돌아가요.',
    ask: '상품 상세 페이지 제목 위에 breadcrumbs를 넣어 줘. 형식은 ‘홈 › 카테고리 › 상품명’이야. 각 단계를 누르면 그 페이지로 이동하게 해 줘.',
    rel: ['lnb', 'app-bar', 'tree'],
    parts: [
      ['.bc span:nth-child(1)', 'Ancestor link', '상위 단계 링크', 0, 0],
      ['.bc span.cur', 'Current page', '현재 페이지', 1, 0],
      ['.bc span:nth-child(2)', 'Separator', '구분 기호', 0, 1],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr wide"><div class="bc"><span class="on">홈</span><span>패션</span><span>여성</span><span>원피스</span></div><div class="t1 mt8 tt">홈</div>' + H.lines([85, 65, 75]) + '</div>',
      css: '$ .bc{display:flex;align-items:center;font-size:11px;font-weight:600;color:var(--mut);height:18px}' +
        '$ .bc span{display:none;align-items:center}$ .bc span.on{display:inline-flex;animation:bcIn .3s}' +
        '$ .bc span+span::before{content:"›";margin:0 6px;color:#c4cad1}' +
        '$ .bc span:last-of-type.on, $ .bc span.cur{color:var(--ink)}' +
        '$ .bc span.hov{color:var(--b);text-decoration:underline}' +
        '@keyframes bcIn{from{opacity:0;transform:translateX(-6px)}}',
      play: async S => {
        const sp = S.qa('.bc span');
        for (let i = 1; i < 4; i++) {
          await S.w(650);
          sp.forEach(e => e.classList.remove('cur'));
          sp[i].classList.add('on', 'cur');
          S.txt('.tt', sp[i].textContent);
        }
        await S.w(700);
        await S.to(sp[1]);
        sp[1].classList.add('hov');
        await S.w(400);
        await S.tap(sp[1]);
        sp[1].classList.remove('hov');
        sp[2].classList.remove('on'); sp[3].classList.remove('on', 'cur'); sp[1].classList.add('cur');
        S.txt('.tt', '패션');
        await S.w(600);
        S.hide();
      },
      live: S => {
        const sp = S.qa('.bc span');
        sp.forEach(e => e.classList.add('on'));
        const cur = i => { sp.forEach((e, j) => { e.classList.toggle('on', j <= i); e.classList.toggle('cur', j === i); }); S.txt('.tt', sp[i].textContent); };
        cur(3);
        S.hoverable('.bc span', 'hov');
        S.onTap('.bc span', (e, i) => { if (i < 3) cur(i); setTimeout(() => cur(3), 1500); });
      },
    },
  });

  T(N, {
    id: 'pagination', ko: '페이지네이션', en: 'Pagination',
    ai: 'Pagination',
    desc: '긴 목록을 여러 쪽으로 나눠 번호로 넘기는 UI',
    aka: ['페이징', '쪽 번호', '페이지 번호'],
    find: '페이지 넘기기 쪽 넘기기 1 2 3 4 5 번호 다음 페이지 이전 페이지 숫자 버튼 게시판 아래',
    more: '긴 목록을 쪽으로 나눠요. 번호를 눌러 쪽을 넘겨요. 게시판과 검색 결과에서 많이 써요. 계속 이어서 불러오는 방식은 infinite scroll이라고 해요.',
    ask: '게시판 목록 아래에 pagination을 넣어 줘. 번호는 한 번에 5개를 보여 줘. 양옆에 이전/다음 화살표를 둬.',
    rel: ['infinite-scroll', 'load-more', 'table'],
    parts: [
      ['.pn span:nth-child(1)', 'Previous button', '이전 버튼', 0, 0],
      ['.pn span.on', 'Current page', '현재 페이지', 1, 0],
      ['.pn span:nth-child(4)', 'Page number', '쪽 번호', .5, 0],
      ['.pn span:last-child', 'Next button', '다음 버튼', 1, 0],
    ],
    demo: {
      mouse: true,
      html: '<div class="scr"><div class="ls">' + H.rows([['공지사항 안내', '2026.12.01', 'c3'], ['배송 일정 변경', '2026.11.28', 'c1'], ['이벤트 당첨자', '2026.11.20', 'c2']]) + '</div><div class="pn"><span>' + I.chevL + '</span><span class="on">1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>' + I.chevR + '</span></div></div>',
      css: '$ .ls{transition:opacity .2s}$ .row{padding:5px 8px}$ .th{width:22px;height:22px}' +
        '$ .pn{display:flex;justify-content:center;gap:3px;margin-top:10px}' +
        '$ .pn span{width:24px;height:24px;border-radius:7px;display:grid;place-items:center;font-size:11px;font-weight:700;color:#4e5968;transition:all .2s}' +
        '$ .pn span .ic{width:13px;height:13px}$ .pn span.on{background:var(--ink);color:#fff}',
      play: async S => {
        const titles = [
          [['주문 취소 방법', '2026.11.18', 'c4'], ['적립금 사용 안내', '2026.11.10', 'c5'], ['교환 신청하기', '2026.11.02', 'c6']],
          [['회원 등급 안내', '2026.10.30', 'c2'], ['쿠폰 사용법', '2026.10.21', 'c1'], ['포장 옵션', '2026.10.15', 'c3']],
        ];
        for (const [n, data] of [[3, titles[0]], [4, titles[1]]]) {
          const s = '.pn span:nth-child(' + n + ')';
          await S.tap(s);
          S.off('.pn span'); S.on(s);
          S.css('.ls', { opacity: 0 }); await S.w(200);
          S.q('.ls').innerHTML = H.rows(data); S.css('.ls', { opacity: 1 });
          await S.w(700);
        }
        S.hide();
      },
      live: S => {
        const sets = [['공지사항 안내', '배송 일정 변경', '이벤트 당첨자'], ['주문 취소 방법', '적립금 사용 안내', '교환 신청하기'], ['회원 등급 안내', '쿠폰 사용법', '포장 옵션'], ['반품 절차', '영수증 발급', '선물 포장'], ['1:1 문의 안내', '앱 업데이트', '이용약관 변경']];
        const nums = S.qa('.pn span').slice(1, 6);
        let cur = 0;
        const go = i => {
          cur = Math.max(0, Math.min(4, i));
          nums.forEach((n, j) => n.classList.toggle('on', j === cur));
          S.q('.ls').innerHTML = H.rows(sets[cur].map((t, k) => [t, '2026.' + (12 - cur) + '.' + (20 - k * 7), 'c' + ((cur + k) % 6 + 1)]));
        };
        S.onTap('.pn span', (e, i) => go(i === 0 ? cur - 1 : i === 6 ? cur + 1 : i - 1));
      },
    },
  });

  T(N, {
    id: 'step-indicator', ko: '스텝 인디케이터', en: 'Stepper / Step Indicator',
    ai: 'Stepper',
    desc: '여러 단계 중 지금 몇 번째 단계인지 보여 주는 표시',
    aka: ['스테퍼', '진행 단계', '프로그레스 스텝', '단계 표시', '위저드 단계'],
    find: '1단계 2단계 3단계 동그라미 숫자 선으로 연결 결제 단계 회원가입 단계',
    more: '여러 단계 중 지금 몇 번째인지 보여 줘요. 끝난 단계는 체크 표시, 현재 단계는 강조색으로 보여 줘요. 회원가입과 결제 과정에서 많이 써요. 숫자를 올리고 내리는 quantity stepper와는 달라요.',
    ask: '결제 화면 위에 3단계 stepper를 넣어 줘. 단계는 ‘정보 입력 → 결제 → 완료’야. 끝난 단계는 체크 표시로 바꿔 줘.',
    rel: ['progress-bar', 'onboarding', 'quantity-stepper'],
    parts: [
      ['.st:nth-child(1) i', 'Step marker', '단계 번호', 0, 0],
      ['.st:nth-child(1) span', 'Step label', '단계 이름', 1, 1],
      ['.ln', 'Connector', '연결선', .5, 0],
      ['.st.on i', 'Current step', '지금 단계', 1, 0],
    ],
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
      live: S => {
        const st = S.qa('.st'), ln = S.qa('.ln');
        let i = 0;
        S.onTap('.nx', () => {
          if (i >= 2) {
            i = 0;
            st.forEach((s, j) => { s.className = 'st' + (j === 0 ? ' on' : ''); s.querySelector('i').textContent = j + 1; });
            ln.forEach(l => l.classList.remove('on')); S.txt('.nx', '다음'); return;
          }
          st[i].classList.remove('on'); st[i].classList.add('ok'); st[i].querySelector('i').innerHTML = I.check;
          ln[i].classList.add('on'); i++;
          st[i].classList.add('on');
          S.txt('.nx', i === 2 ? '처음으로' : '다음');
        });
      },
    },
  });

  T(N, {
    id: 'scrollspy', ko: '목차 하이라이트', en: 'Table of Contents / Scrollspy',
    ai: 'Scrollspy table of contents',
    desc: '스크롤 위치에 맞춰 옆 목차의 현재 항목이 강조됨',
    aka: ['스크롤스파이', '목차', 'TOC', '앵커 메뉴', '플로팅 목차'],
    find: '옆에 목차 읽는 위치 표시 스크롤 따라 목차 강조 문서 목차',
    more: '긴 글 옆에 목차가 고정돼요. 지금 읽는 섹션이 목차에서 자동으로 강조돼요. 목차를 누르면 그 섹션으로 이동해요.',
    ask: '긴 글 오른쪽에 scrollspy table of contents를 고정해 줘. 스크롤하면 지금 읽는 섹션을 목차에서 진하게 표시해 줘.',
    rel: ['sticky-header', 'scroll-progress', 'link'],
    demo: {
      html: '<div class="scr wide" style="padding:0;height:170px;display:flex"><div class="art"><div class="ct"><div class="h">1. 시작하기</div>' + H.lines([95, 80, 90, 60]) + '<div class="h">2. 설치</div>' + H.lines([90, 85, 70, 92]) + '<div class="h">3. 사용법</div>' + H.lines([88, 76, 94, 66, 80]) + '</div></div><div class="toc"><b>목차</b><span class="on">시작하기</span><span>설치</span><span>사용법</span></div></div>',
      css: '$ .art{flex:1;overflow:hidden;padding:12px 12px 0;border-right:1px solid var(--ln)}$ .h{font-weight:800;font-size:12px;margin:12px 0 2px}$ .h:first-child{margin-top:0}' +
        '$ .toc{width:86px;padding:12px 10px;display:flex;flex-direction:column;gap:6px;font-size:10px}$ .toc b{font-size:10px;color:var(--mut)}' +
        '$ .toc span{color:var(--mut);font-weight:600;padding-left:7px;border-left:2px solid transparent;transition:all .2s}$ .toc span.on{color:var(--b);border-color:var(--b)}',
      play: async S => {
        const ct = S.q('.ct'), tocs = S.qa('.toc span'), hs = S.qa('.h');
        const tops = hs.map(h => h.offsetTop - hs[0].offsetTop);
        await S.to('.art', { y: .7 });
        S.down();
        let y = 0;
        const go = async to => {
          const y0 = y;
          await S.anim(1100, t => {
            y = y0 + (to - y0) * t;
            ct.style.transform = 'translateY(' + -y + 'px)';
            let k = 0; tops.forEach((tp, i) => { if (y >= tp - 20) k = i; });
            tocs.forEach((e, i) => e.classList.toggle('on', i === k));
          });
        };
        S.down(false);
        await go(tops[1]); await S.w(500);
        await go(tops[2]); await S.w(700);
        await S.tap(tocs[0]);
        await go(0);
        S.hide();
      },
    },
  });

  T(N, {
    id: 'page-indicator', ko: '페이지 인디케이터', en: 'Page Indicator / Dots',
    ai: 'Page indicator dots',
    desc: '여러 장 중 지금 몇 번째인지 보여 주는 점들',
    aka: ['인디케이터', '도트 인디케이터', '페이지 컨트롤', '페이지 점', '캐러셀 점'],
    find: '점 여러개 슬라이드 위치 동그라미 점 넘기기 몇번째 배너 점',
    more: '옆으로 넘기는 화면에서 지금 몇 번째인지 점으로 보여 줘요. 현재 점을 길쭉한 알약 모양으로 늘리는 형태도 많아요. ‘1/5’처럼 숫자로 보여 주기도 해요.',
    ask: '추천 배너 carousel 아래에 page indicator dots를 넣어 줘. 현재 페이지의 점은 길쭉한 알약 모양으로 해 줘.',
    rel: ['carousel', 'onboarding', 'step-indicator'],
    parts: [
      ['.dts', 'Page indicator', '쪽 표시 점', 1, .5],
      ['.dts i.on', 'Current dot', '지금 쪽', .5, 0],
    ],
    demo: {
      html: '<div class="scr"><div class="t1">추천 콘텐츠</div><div class="t2">당신을 위한 새로운 발견</div><div class="vw"><div class="tr"><div class="pg c3"><b>이달의 추천</b></div><div class="pg c1"><b>겨울 소품</b></div><div class="pg c2"><b>새로 나온 책</b></div><div class="pg c5"><b>주말 클래스</b></div></div></div><div class="dts"><i class="on"></i><i></i><i></i><i></i></div><div class="cnt">1/4</div></div>',
      css: '$ .vw{overflow:hidden;border-radius:12px;margin-top:8px;position:relative}$ .tr{display:flex;transition:transform .45s cubic-bezier(.3,.8,.3,1)}$ .pg{flex:none;width:100%;height:76px;padding:10px;display:flex;align-items:flex-end;color:#1d2129}' +
        '$ .dts{display:flex;justify-content:center;gap:5px;margin-top:8px}$ .dts i{width:6px;height:6px;border-radius:3px;background:#d1d6db;transition:all .3s}$ .dts i.on{width:16px;background:var(--ink)}' +
        '$ .cnt{position:absolute;right:22px;top:66px;background:rgba(0,0,0,.45);color:#fff;font-size:9px;font-weight:700;border-radius:9px;padding:2px 7px}',
      play: async S => {
        for (const i of [1, 2, 3, 0]) {
          await S.w(1000);
          S.css('.tr', { transform: 'translateX(' + (-100 * i) + '%)' });
          S.qa('.dts i').forEach((d, k) => d.classList.toggle('on', k === i));
          S.txt('.cnt', (i + 1) + '/4');
        }
        await S.w(400);
      },
      rest: 0,
      live: S => {
        let i = 0;
        const go = n => { i = (n + 4) % 4; S.css('.tr', { transform: 'translateX(' + (-100 * i) + '%)' }); S.qa('.dts i').forEach((d, k) => d.classList.toggle('on', k === i)); S.txt('.cnt', (i + 1) + '/4'); };
        S.onTap('.dts i', (d, k) => go(k));
        const vw = S.q('.vw'); vw.style.touchAction = 'pan-y'; vw.style.cursor = 'grab';
        let x0 = 0;
        S.grab(vw, (x, y, ph) => { if (ph === 'down') x0 = x; if (ph === 'up' && Math.abs(x - x0) > 30) go(i + (x < x0 ? 1 : -1)); });
      },
    },
  });

  T(N, {
    id: 'infinite-scroll', ko: '무한 스크롤', en: 'Infinite Scroll',
    ai: 'Infinite scroll',
    desc: '끝까지 내리면 다음 내용이 자동으로 이어 붙는 방식',
    aka: ['인피니트 스크롤', '자동 불러오기', '끝없는 스크롤'],
    find: '계속 내려도 끝이 없음 자동으로 더 불러옴 피드 스크롤 로딩',
    more: '목록 끝에 닿으면 다음 내용을 자동으로 불러와 붙여요. SNS 피드에서 흔해요. 버튼을 눌러 더 불러오는 방식은 load more button이라고 해요.',
    ask: '상품 목록을 infinite scroll로 바꿔 줘. 목록 끝에 가까워지면 spinner를 보여 줘. 그다음 상품 20개를 이어서 불러와 줘.',
    rel: ['load-more', 'pagination', 'spinner', 'pull-to-refresh'],
    parts: [
      ['.ls', 'Feed', '목록', 1, 0],
      ['.ld', 'Loading indicator', '불러오는 중 표시', 1, .5, S => { const ct = S.q('.ct'), ph = S.q('.phone'); ct.style.transform = 'translateY(' + -Math.max(0, ct.offsetHeight - ph.clientHeight + 10) + 'px)'; }],
    ],
    demo: {
      html: '<div class="phone"><div class="ct"><div class="ls">' + H.rows([['게시물 1', '', 'c1'], ['게시물 2', '', 'c2'], ['게시물 3', '', 'c3'], ['게시물 4', '', 'c4'], ['게시물 5', '', 'c5']]) + '</div><div class="ld"><div class="spin"></div></div></div></div>',
      css: '$ .ct{padding:14px 8px 8px}$ .row{padding:6px;height:34px}$ .th{width:22px;height:22px}' +
        '$ .ld{display:grid;place-items:center;height:34px}$ .row.nw{animation:isIn .35s}@keyframes isIn{from{opacity:0;transform:translateY(8px)}}',
      play: async S => {
        const ct = S.q('.ct'), ls = S.q('.ls');
        let y = 0, n = 5;
        await S.to('.phone', { y: .7 });
        for (let k = 0; k < 2; k++) {
          const y0 = y, y1 = y + 120;
          await S.drag(0, -40, 800, t => { y = y0 + (y1 - y0) * t; ct.style.transform = 'translateY(' + -y + 'px)'; }, 'out');
          await S.w(800);
          const tmp = document.createElement('div');
          tmp.innerHTML = H.rows([['게시물 ' + (++n), '', 'c6'], ['게시물 ' + (++n), '', 'c' + (k + 1)], ['게시물 ' + (++n), '', 'c4']]);
          Array.from(tmp.children).forEach(r => { r.classList.add('nw'); ls.appendChild(r); });
          await S.w(300);
          await S.toXY(S._px, S._py + 40, 300);
        }
        S.hide();
      },
      live: S => {
        const ct = S.q('.ct'), ls = S.q('.ls'), ph = S.q('.phone');
        let y = 0, n = 5, busy = false;
        S.scrollable('.phone', dy => {
          const max = ct.offsetHeight - ph.clientHeight + 10;
          y = Math.max(0, Math.min(max, y + dy)); ct.style.transform = 'translateY(' + -y + 'px)';
          if (y > max - 20 && !busy && n < 30) {
            busy = true;
            setTimeout(() => {
              const tmp = document.createElement('div');
              tmp.innerHTML = H.rows([1, 2, 3].map(k => ['게시물 ' + (n + k), '', 'c' + ((n + k) % 6 + 1)]));
              Array.from(tmp.children).forEach(r => { r.classList.add('nw'); ls.appendChild(r); });
              n += 3; busy = false;
            }, 700);
          }
        });
      },
    },
  });
})();
