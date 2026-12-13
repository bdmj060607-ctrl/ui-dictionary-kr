/* 디자인 기초 */
(function () {
  const N = 'foundation';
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
    id: 'dark-mode', ko: '다크 모드', en: 'Dark Mode',
    ai: 'Dark mode',
    desc: '배경을 어둡게, 글자를 밝게 바꾼 화면 테마',
    aka: ['다크 테마', '어두운 모드', '야간 모드', '테마 전환', '라이트/다크'],
    find: '검은 배경 어두운 화면 밤 모드 테마 바꾸기 달 아이콘',
    more: '어두운 배경에 밝은 글자를 쓰는 테마\n## 사용\n- 어두운 곳에서 오래 보는 앱, 사용자가 선택할 때\n## 효과\n- 눈부심 감소: 밤에 화면이 덜 밝음\n- 배터리 절약: OLED 화면에서\n## 구현\n- 시스템 설정을 따르거나 앱 안의 [[checkbox|토글 스위치]]\n- 배경은 순수한 검정보다 짙은 회색, 글자는 순수한 흰색보다 옅게\n## 대안\n- 없음. 밝은 테마와 짝을 이룸',
    rel: ['checkbox', 'tabs'],
    demo: {
      html: '<div class="phone thm"><div class="hd4"><b>설정</b><span class="mo">' + I.moon + '</span></div><div class="cd3"><div class="th c3"></div><div><b>내 기기</b><div class="sub2">저장 공간 12GB 사용</div></div></div><div class="cd3 r2"><span>알림</span><i class="tg5"></i></div><div class="cd3 r2"><span>다크 모드</span><i class="tg5 dk"></i></div></div>',
      css: '$ .thm{--pb:#f2f4f6;--pc:#fff;--pt:#191f28;--pm:#8b95a1;background:var(--pb);color:var(--pt);transition:background .4s,color .4s}$ .thm.dark{--pb:#121417;--pc:#1f2329;--pt:#eef1f5;--pm:#8d97a5}' +
        '$ .hd4{display:flex;justify-content:space-between;align-items:center;padding:16px 10px 6px;font-size:12px}$ .mo{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--pc);transition:background .4s}$ .mo .ic{width:13px;height:13px}' +
        '$ .cd3{margin:6px 8px 0;padding:8px;border-radius:10px;background:var(--pc);display:flex;align-items:center;gap:8px;font-size:10.5px;transition:background .4s}$ .cd3 .th{width:26px;height:26px;border-radius:50%}$ .sub2{font-size:9px;color:var(--pm)}$ .r2{justify-content:space-between}' +
        '$ .tg5{width:28px;height:16px;border-radius:8px;background:#c4cad1;position:relative;transition:background .3s}$ .tg5::after{content:"";position:absolute;left:2px;top:2px;width:12px;height:12px;border-radius:50%;background:#fff;transition:transform .3s}$ .tg5:not(.dk){background:var(--b)}$ .tg5:not(.dk)::after{transform:translateX(12px)}$ .thm.dark .tg5.dk{background:var(--b)}$ .thm.dark .tg5.dk::after{transform:translateX(12px)}',
      play: async S => {
        await S.tap('.tg5.dk', { nopress: true }); S.on('.thm', 'dark'); S.q('.mo').innerHTML = I.sun;
        await S.w(1500);
        await S.tap('.tg5.dk', { nopress: true }); S.off('.thm', 'dark'); S.q('.mo').innerHTML = I.moon;
        await S.w(600); S.hide();
      },
    },
  });

  T(N, {
    id: 'divider', ko: '구분선', en: 'Hairline Divider / Separator',
    ai: 'Hairline divider',
    desc: '콘텐츠 영역 사이를 나누는 선이나 굵은 띠',
    aka: ['디바이더', 'Divider', 'Hairline', '구분선', '세퍼레이터', '구분 띠', '섹션 구분', 'HR'],
    find: '가로줄 구분 선 회색 줄 영역 나누는 선 굵은 회색 띠',
    more: '내용 사이를 나누는 선\n## 사용\n- 1px 얇은 선(hairline): 같은 그룹 안의 항목 사이(예: [[list|리스트]]의 줄 사이)\n- 8~12px 회색 띠: 큰 섹션 사이\n## 효과\n- 묶음 구분: 무엇이 같은 묶음인지 앎\n## 구현\n- 여백만으로 나뉘면 선을 쓰지 않음. 선이 많으면 화면이 복잡해짐\n## 대안\n- 여백: 묶음 사이를 넓게 띄움\n- [[card|카드]]: 묶음을 상자로 감쌈',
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

  /* 같은 작은 화면에서 값 하나만 바꿔 보여 준다. steps: [[이름표, S => 바꾸기], ...] */
  const FR = '$ .fr{position:relative;width:270px;height:178px;border:1px solid var(--ln);border-radius:10px;background:#fff;overflow:hidden}' +
    '$ .vl{position:absolute;right:8px;bottom:8px;font:600 10px/1 ui-monospace,SFMono-Regular,Menlo,monospace;color:#4e5968;background:#f2f4f6;border-radius:4px;padding:4px 6px}' +
    '$ .ln3{display:block;height:5px;border-radius:3px;background:#d1d6db;margin-top:5px}$ .hl{background:#ffe1c2}';
  const CMP = (o, steps) => {
    const { html, css, ...t } = o;
    T(N, Object.assign({ desc: '' }, t, { demo: {
      html: '<div class="fr">' + html + '<span class="vl"></span></div>',
      css: FR + (css || ''),
      play: async S => { for (const [lb, fn] of steps) { fn(S); S.txt('.vl', lb); await S.w(1300); } },
    } }));
  };
  const each = (S, sel, st) => S.qa(sel).forEach(e => Object.assign(e.style, st));

  CMP({ id: 'border-radius', ko: '모서리 둥글기', en: 'Border Radius', ai: 'Border radius (corner radius)', aka: ['라운드', '코너 라운드', '모서리 반경', 'Corner radius', 'Rounded corners'], find: '둥근 모서리 각진 모서리 라운드 값 알약 모양',
    html: '<div class="bx r"><i class="ln3" style="width:60%"></i><i class="ln3"></i><i class="ln3" style="width:80%"></i></div><span class="bt r">확인</span>',
    css: '$ .bx{position:absolute;left:24px;top:22px;width:150px;height:96px;border:1px solid #b0b8c1;padding:14px;box-sizing:border-box;transition:border-radius .3s}$ .bt{position:absolute;left:24px;top:130px;padding:7px 22px;background:#333d4b;color:#fff;font-size:11px;font-weight:700;transition:border-radius .3s}',
  }, [['radius: 0', S => each(S, '.r', { borderRadius: '0' })], ['radius: 8px', S => each(S, '.r', { borderRadius: '8px' })], ['radius: 16px', S => each(S, '.r', { borderRadius: '16px' })], ['radius: 999px', S => { each(S, '.bx', { borderRadius: '24px' }); each(S, '.bt', { borderRadius: '999px' }); }]]);

  CMP({ id: 'elevation', ko: '그림자 높이', en: 'Elevation', ai: 'Elevation (shadow levels)', aka: ['엘리베이션', '그림자', '드롭 섀도', '깊이', 'Drop shadow', 'Box shadow', 'Z-depth'], find: '그림자 단계 떠 있는 정도 높이 깊이 레벨',
    html: '<div class="bx e"><i class="ln3" style="width:60%"></i><i class="ln3"></i><i class="ln3" style="width:80%"></i></div>',
    css: '$ .fr{background:#f7f8fa}$ .bx{position:absolute;left:50px;top:36px;width:170px;height:96px;border-radius:12px;background:#fff;padding:14px;box-sizing:border-box;transition:box-shadow .3s,transform .3s}',
  }, [['level 0', S => each(S, '.e', { boxShadow: '0 0 0 1px #e5e8eb', transform: 'none' })], ['level 1', S => each(S, '.e', { boxShadow: '0 1px 3px rgba(0,0,0,.14)', transform: 'translateY(-1px)' })], ['level 2', S => each(S, '.e', { boxShadow: '0 4px 12px rgba(0,0,0,.14)', transform: 'translateY(-3px)' })], ['level 3', S => each(S, '.e', { boxShadow: '0 12px 28px rgba(0,0,0,.2)', transform: 'translateY(-6px)' })]]);

  CMP({ id: 'color-contrast', ko: '명도 대비', en: 'Color Contrast', ai: 'Color contrast ratio (WCAG)', aka: ['대비', '색 대비', '글자 대비', '명암비', 'Contrast ratio', 'WCAG contrast'], find: '글자가 흐려서 안 보임 배경과 글자 색 차이 4.5 대 1 접근성',
    html: '<div class="tx c"><b>오늘의 일정</b><p>오후 3시 회의실 B</p></div>',
    css: '$ .tx{position:absolute;left:24px;top:40px;font-size:18px;transition:color .3s}$ .tx p{margin:6px 0 0;font-size:13px}',
  }, [['1.6 : 1', S => each(S, '.c', { color: '#c9cdd2' })], ['2.8 : 1', S => each(S, '.c', { color: '#959ca5' })], ['4.6 : 1 (AA)', S => each(S, '.c', { color: '#6b7684' })], ['16.6 : 1', S => each(S, '.c', { color: '#191f28' })]]);

  const TS = r => S => S.qa('.ts > *').forEach((e, k) => { e.style.fontSize = (12 * Math.pow(r, 3 - k)).toFixed(1) + 'px'; });
  CMP({ id: 'type-scale', ko: '글자 크기 단계', en: 'Type Scale', ai: 'Type scale (modular scale)', aka: ['타입 스케일', '타이포 스케일', '글자 위계', '폰트 크기 체계', 'Modular scale', 'Typographic scale'], find: '제목 부제목 본문 캡션 크기 비율 단계',
    html: '<div class="ts"><b>제목</b><b>부제목</b><span>본문 글자</span><small>캡션</small></div>',
    css: '$ .ts{position:absolute;left:24px;top:18px;display:flex;flex-direction:column;gap:4px;color:#191f28}$ .ts>*{line-height:1.2;transition:font-size .3s}$ .ts small{color:#6b7684}',
  }, [['ratio 1.125', TS(1.125)], ['ratio 1.25', TS(1.25)], ['ratio 1.333', TS(1.333)]]);

  CMP({ id: 'font-weight', ko: '글자 굵기', en: 'Font Weight', ai: 'Font weight', aka: ['폰트 웨이트', '굵기', '볼드', '레귤러', 'Bold', 'Regular', 'Light'], find: '굵은 글씨 얇은 글씨 두께 볼드 라이트',
    html: '<div class="fw w"><span>새 알림 3개</span><p>확인하지 않은 알림이 있습니다</p></div>',
    css: '$ .fw{position:absolute;left:24px;right:24px;top:46px;font-size:20px;color:#191f28}$ .fw span{display:block;white-space:nowrap}$ .fw p{margin:6px 0 0;font-size:12px;font-weight:400;color:#4e5968}',
  }, [['weight: 300', S => each(S, '.w span', { fontWeight: 300 })], ['weight: 400', S => each(S, '.w span', { fontWeight: 400 })], ['weight: 700', S => each(S, '.w span', { fontWeight: 700 })], ['weight: 900', S => each(S, '.w span', { fontWeight: 900 })]]);

  const SC = (c, b, t) => S => { each(S, '.sm2', { borderColor: c, background: b }); each(S, '.sm2 i', { background: c }); S.txt('.sm2 span', t); };
  CMP({ id: 'semantic-color', ko: '의미 색', en: 'Semantic Color', ai: 'Semantic colors (success, warning, error, info)', aka: ['시맨틱 컬러', '상태 색', '기능 색', 'Status colors', 'Success color', 'Error color'], find: '성공 초록 경고 주황 오류 빨강 안내 파랑 상태별 색',
    html: '<div class="sm2"><i></i><span>저장했습니다</span></div>',
    css: '$ .sm2{position:absolute;left:24px;right:24px;top:56px;display:flex;align-items:center;gap:10px;padding:12px;border:1px solid;border-radius:8px;font-size:12px;font-weight:600;color:#191f28;transition:all .3s}$ .sm2 i{width:10px;height:10px;border-radius:50%;flex:none}',
  }, [['success', SC('#1fa45a', '#ebf8f0', '저장했습니다')], ['warning', SC('#e8890c', '#fff5e6', '저장 공간이 거의 찼습니다')], ['error', SC('#e5483d', '#fdeeed', '저장하지 못했습니다')], ['info', SC('#3182f6', '#eef4fe', '새 버전이 있습니다')]]);

  const FC = n => S => { S.qa('.fo > *').forEach((e, k) => e.classList.toggle('fc', k === n)); };
  CMP({ id: 'focus-indicator', ko: '포커스 표시', en: 'Focus Indicator', ai: 'Focus indicator (focus ring)', aka: ['포커스 링', '포커스 테두리', '키보드 포커스', 'Focus ring', 'Focus outline', 'Focus visible'], find: 'Tab 키로 이동할 때 테두리 키보드 사용자 지금 어디 있는지',
    html: '<div class="fo"><span class="ip">검색어</span><span class="b1">검색</span><span class="b2">초기화</span></div>',
    css: '$ .fo{position:absolute;left:24px;top:64px;display:flex;gap:8px;font-size:11px}$ .fo>*{padding:8px 12px;border-radius:6px;transition:box-shadow .15s}$ .ip{width:80px;border:1px solid #c4cad1;color:#8b95a1}$ .b1{background:#333d4b;color:#fff;font-weight:700}$ .b2{border:1px solid #c4cad1;font-weight:600}$ .fc{box-shadow:0 0 0 2px #fff,0 0 0 4px #3182f6}',
  }, [['Tab', FC(0)], ['Tab', FC(1)], ['Tab', FC(2)]]);
})();
