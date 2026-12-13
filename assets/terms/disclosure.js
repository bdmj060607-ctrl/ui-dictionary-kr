/* 콘텐츠 펼침 */
(function () {
  const N = 'disclosure';
  const lab = t => '<div class="lb">' + t + '</div>';
  const BASE = '$ .lb{font-size:11px;font-weight:700;color:#4e5968;margin-bottom:5px}$ .msg{font-size:10px;margin-top:5px;min-height:13px;transition:color .2s}';
  /* 캐스케이더 데이터와 열 그리기: 고른 경로(path)에 따라 열을 다시 만든다 */
  const CC = { 서울: { 강남구: ['역삼동', '삼성동', '대치동'], 서초구: ['반포동', '방배동', '서초동'], 송파구: ['잠실동', '문정동', '가락동'] }, 부산: { 해운대구: ['우동', '중동', '좌동'], 수영구: ['광안동', '남천동', '민락동'], 부산진구: ['부전동', '전포동', '양정동'] }, 대구: { 중구: ['동인동', '삼덕동', '대봉동'], 수성구: ['범어동', '만촌동', '수성동'], 달서구: ['감삼동', '두류동', '본리동'] } };
  const ccDraw = (cc, path) => {
    const lists = [Object.keys(CC)];
    if (path[0]) lists.push(Object.keys(CC[path[0]]));
    if (path[1]) lists.push(CC[path[0]][path[1]]);
    cc.innerHTML = lists.map((c, k) => '<div class="col">' + c.map(v => '<span' + (v === path[k] ? ' class="sel"' : '') + '>' + v + (k < 2 ? '<em>›</em>' : '') + '</span>').join('') + '</div>').join('') + '<div class="col"></div>'.repeat(3 - lists.length);
  };

  T(N, {
    id: 'accordion', ko: '접고 펼치기', en: 'Accordion / Read More',
    ai: 'Expand and collapse',
    desc: '접어 둔 내용을 눌러서 펼치고 다시 접는 UI',
    aka: ['아코디언·더보기', '아코디언', '접이식 메뉴', '펼침 메뉴', '익스팬더', 'Collapse', '토글 목록', 'FAQ 목록'],
    find: '누르면 펼쳐짐 접었다 폈다 자주 묻는 질문 FAQ 화살표 눌러서 내용 보기 글 더보기 긴 글 접힘',
    more: '긴 내용을 접어 두고, 사용자가 누를 때만 펼쳐 보게 하는 방식\n## 사용\n- accordion: 제목을 누르면 아래 내용이 펼쳐짐. FAQ, 설정 묶음처럼 항목이 많을 때\n- read more toggle: 긴 글을 몇 줄만 보여 주고 ‘더보기’. 리뷰, 소개 글\n## 효과\n- 화면 정리: 제목만 훑고 필요한 것만 엶\n- 찾기 쉬움: 질문 목록이 한 화면에 들어옴\n## 구현\n- 오른쪽 ▾ 아이콘이 열리면 뒤집힘\n- 하나만 펼치는 방식과 여러 개를 함께 펼치는 방식\n- 더보기를 누르면 ‘접기’로 바뀜\n## 대안\n- [[truncate|말줄임]]: 펼칠 필요 없이 잘라서 보여 줄 때\n- [[pagination|페이지네이션]](load more): 항목을 더 불러올 때\n- [[tree|트리 뷰]]: 여러 단계 계층',
    rel: ['truncate', 'tree', 'pagination'],
    parts: [
      ['.ac:nth-child(1) .q', 'Accordion header', '질문 줄', 0, .5],
      ['.ac:nth-child(1) .q .ic', 'Chevron', '펼침 화살표', 1, .5],
      ['.ac:nth-child(1) .a', 'Panel', '펼쳐지는 내용', 0, .5],
      ['.rv', 'Truncated text', '잘린 글', 0, .5],
      ['.mr2', 'Read more toggle', '더보기 버튼', 1, .5],
    ],
    anat: {
      cols: [['아코디언', 'Accordion', ['.s1']], ['더보기', 'Read more toggle', ['.s3']]],
      html: '<div class="sp s1"><div class="ac op"><div class="q">배송은 얼마나 걸리나요?' + I.chevD + '</div><div class="a">보통 2~3일 안에 도착해요.</div></div><div class="ac"><div class="q">주문을 취소할 수 있나요?' + I.chevD + '</div><div class="a">결제 후 1시간 안에는 바로 취소돼요.</div></div></div>' +
        '<div class="sp s3"><p class="rv">두께감이 적당해서 한겨울에도 충분히 따뜻해요. 소매 기장도 딱 맞고 색감이 사진보다 더 예뻐요. 세탁 후에도 보풀이 거의 안 생겨요.</p><span class="mr2">더보기</span></div>',
      css: '$ .s1{width:250px}$ .ac{border-bottom:1px solid #d1d6db}$ .ac:first-child{border-top:1px solid #d1d6db}$ .q{display:flex;align-items:center;justify-content:space-between;height:44px;font-weight:700}$ .q .ic{width:16px;height:16px;color:var(--mut)}' +
        '$ .op .q .ic{transform:rotate(180deg)}$ .a{padding:0 0 12px;color:#4e5968;font-size:12.5px}$ .ac:not(.op) .a{display:none}$ .q .ic{transition:transform .2s}$ .q,$ .mr2{cursor:pointer}$ .rv.ex{-webkit-line-clamp:unset}' +
        '$ .nm3{display:block;width:220px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}$ .s3{width:220px}$ .rv{margin:0;color:#4e5968;font-size:12.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}$ .mr2{display:inline-block;margin-top:4px;font-weight:700;color:var(--mut);font-size:12px}',
      live: root => {
        root.addEventListener('click', e => {
          const q = e.target.closest('.q');
          if (q) { const ac = q.parentNode, was = ac.classList.contains('op'); root.querySelectorAll('.ac').forEach(a => a.classList.remove('op')); ac.classList.toggle('op', !was); }
          const m = e.target.closest('.mr2');
          if (m) { const ex = root.querySelector('.rv').classList.toggle('ex'); m.textContent = ex ? '접기' : '더보기'; }
        });
      },
    },
    merged: [
      { id: 'read-more', ko: '더보기 (글 펼치기)', part: 'Read more toggle', en: 'Read more toggle',
        aka: ['더보기', '펼치기', '접기', '전체 보기', 'See More', 'Show More', 'Expandable Text'],
        find: '글 더보기 눌러서 펼치기 긴 글 접힘 ...더보기 접기' },
    ],
    demo: {
      html: '<div class="scr"><p class="rv">두께감이 적당해서 한겨울에도 충분히 따뜻해요. 소매 기장도 딱 맞고 색감이 사진보다 더 예뻐요. 세탁 후에도 보풀이 거의 안 생겨서 만족합니다.</p><span class="mr2">더보기</span>' +
        '<div class="fq"><div class="ac"><div class="q">배송은 얼마나 걸리나요?' + I.chevD + '</div><div class="a"><p>보통 2~3일 안에 도착해요.</p></div></div><div class="ac"><div class="q">주문을 취소할 수 있나요?' + I.chevD + '</div><div class="a"><p>배송 시작 전까지 취소할 수 있어요.</p></div></div></div></div>',
      css: '$ .nm3{display:block;font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}$ .rv{margin:6px 0 2px;font-size:11px;line-height:1.5;color:#333;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}$ .rv.on{-webkit-line-clamp:6}' +
        '$ .mr2{font-size:10.5px;font-weight:700;color:var(--mut);border-radius:5px;padding:2px 3px;transition:background .15s}' +
        '$ .fq{margin-top:6px;border-top:1px solid var(--ln)}$ .ac{border-bottom:1px solid var(--ln)}$ .ac:last-child{border:0}$ .q{display:flex;justify-content:space-between;align-items:center;padding:8px 0;font-weight:700;font-size:11.5px;transition:transform .12s}$ .q .ic{width:14px;height:14px;color:var(--mut);transition:transform .3s}' +
        '$ .a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s}$ .a p{overflow:hidden;margin:0;font-size:11px;color:#4e5968}$ .ac.on .a{grid-template-rows:1fr}$ .ac.on .a p{padding-bottom:8px}$ .ac.on .q .ic{transform:rotate(180deg)}',
      play: async S => {
        await S.w(600);
        await S.tap('.mr2'); S.on('.rv'); S.txt('.mr2', '접기'); await S.w(1400);
        await S.tap('.mr2'); S.off('.rv'); S.txt('.mr2', '더보기'); await S.w(500);
        await S.tap('.ac:nth-child(1) .q'); S.on('.ac:nth-child(1)'); await S.w(1000);
        await S.tap('.ac:nth-child(2) .q'); S.off('.ac'); S.on('.ac:nth-child(2)'); await S.w(1100);
        await S.tap('.ac:nth-child(2) .q'); S.off('.ac'); await S.w(500);
        S.hide();
      },
    },
  });

  T(N, {
    id: 'truncate', ko: '말줄임', en: 'Text Truncation / Ellipsis',
    ai: 'Text truncation with ellipsis',
    desc: '칸보다 긴 글자를 자르고 끝에 ‘…’을 붙임',
    aka: ['말줄임표', '엘립시스', '텍스트 자르기', '줄임표 처리', '...처리', 'Line Clamp', 'Truncation'],
    find: '글자 잘림 점점점 ... 처리 한줄로 자르기 제목 길면 잘림 두줄 말줄임',
    more: '정해진 칸보다 긴 글자를 잘라 내고, 잘린 자리에 ‘…’(ellipsis)을 붙이는 처리\n## 사용\n- 칸 크기가 정해진 곳의 긴 글자(예: 상품명, 파일 이름, 알림 미리보기)\n- 한 줄로 자름: 제목, 표의 칸\n- 여러 줄까지 보여 주고 자름(line clamp): 카드 요약, 리뷰 미리보기\n## 효과\n- 배치 유지: 글자 길이와 상관없이 카드와 줄 높이가 같음\n- 잘림 표시: ‘…’로 글이 더 있다는 것을 알림\n## 구현\n- 한 줄: white-space: nowrap; overflow: hidden; text-overflow: ellipsis\n- 여러 줄: -webkit-line-clamp\n- 잘린 전체 글은 [[tooltip|툴팁]]이나 상세 화면에서 보여 줌\n- 파일 이름은 확장자가 보이게 가운데를 자르기도 함(middle truncation)\n## 대안\n- [[accordion|접고 펼치기]](read more): 그 자리에서 전체를 펼쳐 볼 때',
    rel: ['accordion', 'card', 'tooltip'],
    parts: [
      ['.nm3', 'Single-line truncation', '한 줄 말줄임', 1, .5],
      ['.ds3', 'Multi-line clamp', '여러 줄 말줄임', 1, .5],
    ],
    anat: {
      html: '<div class="sp"><b class="nm3">[단독 특가] 프리미엄 구스다운 롱패딩 오버핏 후드 탈부착 겨울 아우터</b><p class="ds3">두께감이 적당해서 한겨울에도 충분히 따뜻해요. 소매 기장도 딱 맞고 색감이 사진보다 더 예뻐요. 세탁 후에도 보풀이 거의 안 생겨요.</p></div>',
      css: '$ .sp{width:220px}$ .nm3{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}$ .ds3{margin:8px 0 0;color:#4e5968;font-size:12.5px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
    },
    demo: {
      html: '<div class="scr"><div class="pc"><div class="th c4"></div><div class="tx3"><b class="nm3">[단독 특가] 프리미엄 구스다운 롱패딩 오버핏 후드 탈부착 겨울 아우터 5컬러</b><p class="ds3">두께감이 적당해서 한겨울에도 충분히 따뜻해요. 소매 기장도 딱 맞고 색감이 사진보다 더 예뻐요.</p></div></div></div>',
      css: '$ .pc{display:flex;gap:10px;align-items:flex-start;transition:width .8s;width:100%}$ .pc .th{width:54px;height:54px;flex:none}$ .tx3{min-width:0;flex:1}' +
        '$ .nm3{display:block;font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}$ .ds3{margin:4px 0 0;font-size:10.5px;color:#4e5968;line-height:1.5;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}',
      play: async S => {
        await S.w(1000);
        await S.anim(900, t => { S.q('.pc').style.width = (100 - 35 * t) + '%'; });
        await S.w(1200);
        await S.anim(900, t => { S.q('.pc').style.width = (65 + 35 * t) + '%'; });
        await S.w(800);
      },
    },
  });

  T(N, {
    id: 'tree', ko: '트리 뷰', en: 'Tree View',
    ai: 'Tree view',
    desc: '폴더처럼 상위·하위 항목을 들여쓰기로 펼쳐 보는 구조',
    aka: ['트리', '계층 목록', '폴더 트리', '트리 메뉴', 'Nested List'],
    find: '폴더 안에 폴더 들여쓰기 펼치기 화살표 계층 구조 파일 탐색기',
    more: '폴더처럼 상위와 하위 항목을 들여쓰기로 보여 주는 목록\n## 사용\n- 파일 탐색기, 문서 목차, 조직도\n## 효과\n- 구조 파악: 무엇이 무엇 안에 있는지 앎\n- 필요한 만큼만: 원하는 단계만 펼침\n## 구현\n- ▸를 누르면 하위 항목이 펼쳐지고 ▾로 바뀜\n## 대안\n- [[accordion|접고 펼치기]]: 한 단계뿐일 때\n- [[breadcrumb|브레드크럼]]: 지금 경로만',
    rel: ['accordion', 'breadcrumb', 'lnb'],
    parts: [
      ['.f1 em', 'Expand toggle', '펼침 화살표', 0, .5],
      ['.f1', 'Parent node', '상위 항목', 1, .5],
      ['.l2', 'Child node', '하위 항목', 1, .5],
    ],
    anat: {
      html: '<div class="sp"><div class="nd f1"><em class="op">' + I.chevR + '</em>' + I.folder + '디자인</div><div class="nd l2"><em></em>' + I.file + '로고.png</div><div class="nd l2"><em>' + I.chevR + '</em>' + I.folder + '화면 시안</div><div class="nd"><em>' + I.chevR + '</em>' + I.folder + '개발</div></div>',
      css: '$ .sp{width:200px}$ .nd{display:flex;align-items:center;gap:6px;height:32px;padding-right:8px}$ .nd .ic{width:16px;height:16px;color:#4e5968}$ .nd em{width:16px;display:grid;place-items:center}$ .nd em .ic{width:13px;height:13px;color:var(--mut)}$ .op .ic{transform:rotate(90deg)}' +
        '$ .l2{padding-left:22px}$ .f1{background:var(--b2);border-radius:6px}',
    },
    demo: {
      mouse: true,
      html: '<div class="scr"><div class="nd f1"><em>' + I.chevR + '</em>' + I.folder + '디자인</div><div class="ch c1x"><div class="nd l2"><em></em>' + I.file + '로고.png</div><div class="nd l2 f2"><em>' + I.chevR + '</em>' + I.folder + '화면 시안</div><div class="ch c2x"><div class="nd l3"><em></em>' + I.file + '홈.fig</div><div class="nd l3"><em></em>' + I.file + '상세.fig</div></div></div><div class="nd"><em>' + I.chevR + '</em>' + I.folder + '개발</div></div>',
      css: '$ .nd{display:flex;align-items:center;gap:4px;padding:4px 4px;border-radius:6px;font-size:11.5px;font-weight:600}$ .nd .ic{width:14px;height:14px}$ .nd>.ic{color:var(--b)}$ em{width:14px;display:grid;place-items:center;transition:transform .2s}$ em .ic{width:11px;height:11px;color:var(--mut)}' +
        '$ .nd.open>em{transform:rotate(90deg)}$ .l2{padding-left:20px}$ .l3{padding-left:38px}$ .ch{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s}$ .ch>*{overflow:hidden}$ .ch{overflow:hidden}$ .ch.on{grid-template-rows:1fr}' +
        '$ .ch{display:block;max-height:0;transition:max-height .35s}$ .ch.on{max-height:120px}$ .nd.hv{background:var(--bg2)}',
      play: async S => {
        await S.tap('.f1 em'); S.on('.f1', 'open'); S.on('.c1x'); await S.w(700);
        await S.tap('.f2 em'); S.on('.f2', 'open'); S.on('.c2x'); await S.w(1100);
        await S.tap('.f1 em'); S.off('.f1', 'open'); S.off('.c1x'); S.off('.f2', 'open'); S.off('.c2x');
        await S.w(500); S.hide();
      },
    },
  });

  T(N, {
    id: 'scrollable-tabs', ko: '스크롤 탭', en: 'Scrollable Tabs', ai: 'Scrollable tabs', desc: '',
    aka: ['가로 스크롤 탭', '넘치는 탭', '오버플로 탭', 'Overflow tabs', 'Scrolling tab bar'], find: '탭이 많아서 옆으로 밀어서 보는 탭 끝이 잘린 탭 화살표',
    rel: ['tabs', 'carousel'],
    demo: {
      html: '<div class="scr"><div class="stw"><div class="st2">' + ['전체', '패션', '뷰티', '식품', '가전', '스포츠', '도서', '여행'].map((v, k) => '<span' + (k ? '' : ' class="on"') + '>' + v + '</span>').join('') + '</div><i class="fd"></i><i class="ul"></i></div>' + H.lines([90, 70, 80, 50]) + '</div>',
      css: '$ .stw{position:relative;overflow:hidden;border-bottom:1px solid var(--ln);margin:-4px -16px 8px}$ .st2{display:flex;white-space:nowrap;padding:0 16px;transition:transform .45s}$ .st2 span{padding:9px 10px;font-size:12px;font-weight:600;color:var(--mut);flex:none}$ .st2 span.on{color:var(--ink)}' +
        '$ .fd{position:absolute;right:0;top:0;bottom:0;width:36px;background:linear-gradient(90deg,rgba(255,255,255,0),#fff);pointer-events:none}$ .ul{position:absolute;bottom:0;left:0;height:2px;background:var(--ink);transition:transform .3s,width .3s}',
      init: S => {
        S.mark = n => { const t = S.q('.st2 span:nth-child(' + n + ')'), x = S.q('.st2').style.transform.match(/-?\d+/); S.qa('.st2 span').forEach(e => e.classList.toggle('on', e === t)); S.css('.ul', { width: t.offsetWidth + 'px', transform: 'translateX(' + (t.offsetLeft + (x ? +x[0] : 0)) + 'px)' }); };
      },
      play: async S => {
        S.css('.st2', { transform: 'translateX(0px)' }); S.mark(1);
        await S.w(500); await S.to('.stw', { x: .8 });
        await S.drag(-120, 0, 700, t => { S.css('.st2', { transform: 'translateX(' + Math.round(-110 * t) + 'px)' }); S.mark([...S.qa('.st2 span')].findIndex(e => e.classList.contains('on')) + 1); });
        await S.w(300); await S.tap('.st2 span:nth-child(6)'); S.mark(6);
        await S.w(1200); S.hide();
      },
    },
  });
})();
