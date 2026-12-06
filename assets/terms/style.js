/* 디자인 스타일 */
(function () {
  const N = 'style';
  // 같은 작은 화면(집중 모드 카드)을 스타일마다 다르게 칠해 비교한다
  const W = x => '<div class="stage"><div class="st"><div class="hd4"><span class="ico">' + I.bell + '</span><div><b>집중 모드</b><small>25분 동안 알림 끄기</small></div><i class="sw"><i></i></i></div><div class="bt4">시작' + (x || '') + '</div></div></div>';
  const WC = '$ .stage{width:252px;height:172px;border-radius:14px;display:grid;place-items:center;overflow:hidden}$ .st{width:196px;padding:14px;display:grid;gap:12px}$ .hd4{display:flex;align-items:center;gap:10px}$ .hd4 div{flex:1;min-width:0}$ .hd4 b{display:block;font-size:12px}$ .hd4 small{display:block;font-size:9.5px;margin-top:2px;white-space:nowrap}' +
    '$ .ico{width:32px;height:32px;flex:none;display:grid;place-items:center}$ .ico .ic{width:15px;height:15px}$ .sw{position:relative;display:block;width:34px;height:20px;flex:none;transition:background .25s}$ .sw i{position:absolute;top:3px;left:3px;width:14px;height:14px;transition:transform .25s,background .25s}$ .sw.on i{transform:translateX(14px)}' +
    '$ .bt4{position:relative;overflow:hidden;height:32px;display:grid;place-items:center;font-size:11.5px;font-weight:700;transition:transform .1s,box-shadow .1s,background .1s}';
  const WP = async S => { await S.w(400); await S.tap('.sw'); S.on('.sw'); await S.w(600); await S.tap('.bt4', { hold: 260 }); await S.w(1400); S.off('.sw'); await S.w(300); S.hide(); };

  T(N, {
    id: 'skeuomorphism', ko: '스큐어모피즘', en: 'Skeuomorphism',
    ai: 'Skeuomorphism',
    desc: '가죽·나무·금속 같은 실제 물건의 재질과 입체감을 흉내 내는 스타일',
    aka: ['스큐어모픽', '스큐어모픽 디자인', '사실적 디자인', 'Skeuomorphic design', 'Realistic UI'],
    find: '가죽 질감 나무 무늬 반짝이는 버튼 실제 물건처럼 옛날 아이폰 광택 바느질',
    more: '화면 속 요소를 실제 물건처럼 질감, 광택, 그림자로 그리는 디자인 스타일\n## 사용\n- 2007~2012년 무렵 iOS, macOS\n- 지금은 악기, 카메라처럼 실제 기계를 흉내 내는 앱\n## 효과\n- 학습 쉬움: 처음 터치스크린을 쓰는 사람도 무엇을 누르는지 앎\n- 친숙함: 실제 물건과 닮아 쓰는 방법을 짐작함\n## 구현\n- 가죽·나무 질감, 바느질 자국, 광택, 그림자\n- 이미지가 많아 무겁고, 화면 크기가 바뀌면 다시 그려야 함\n## 대안\n- [[flat|플랫 디자인]]: 이 스타일 다음에 주류가 된 단순한 스타일',
    ask: '설정 화면을 skeuomorphism 스타일로 바꿔 줘. 배경은 나무 질감, 카드는 바느질 자국이 있는 종이 질감으로 해 줘. 버튼은 위쪽이 밝은 광택 그라데이션으로 해 줘.',
    rel: ['flat', 'neumorphism', '3d-icon'],
    demo: {
      html: W(),
      css: WC + '$ .stage{background:repeating-linear-gradient(90deg,rgba(0,0,0,.07) 0 2px,transparent 2px 11px),linear-gradient(#7a5434,#5c3d22)}' +
        '$ .st{background:repeating-linear-gradient(0deg,rgba(120,90,40,.05) 0 1px,transparent 1px 3px),#f4ecd8;border-radius:10px;box-shadow:0 3px 8px rgba(0,0,0,.45),inset 0 1px 0 #fff;outline:1px dashed rgba(120,90,40,.55);outline-offset:-6px}' +
        '$ .hd4 b{color:#4a3520;font-family:Georgia,serif;text-shadow:0 1px 0 #fff}$ .hd4 small{color:#8a7355}$ .ico{border-radius:9px;background:linear-gradient(#ff9a76,#d84315);color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 1px 2px rgba(0,0,0,.4)}' +
        '$ .sw{border-radius:10px;background:linear-gradient(#b5b5b5,#e8e8e8);box-shadow:inset 0 1px 3px rgba(0,0,0,.5)}$ .sw.on{background:linear-gradient(#2e7bd6,#6fb1ff)}$ .sw i{border-radius:50%;background:linear-gradient(#fff,#cfcfcf);box-shadow:0 1px 2px rgba(0,0,0,.5)}' +
        '$ .bt4{border-radius:8px;color:#fff;text-shadow:0 -1px 0 rgba(0,0,0,.35);background:linear-gradient(#7db9f5 0,#3d8be0 50%,#2b74c8 51%,#2f7fd6 100%);border:1px solid #1d5aa3;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 1px 2px rgba(0,0,0,.35)}$ .bt4.pressed{background:linear-gradient(#2b74c8,#4a95e6);box-shadow:inset 0 2px 4px rgba(0,0,0,.45)}',
      play: WP,
    },
  });

  T(N, {
    id: 'flat', ko: '플랫 디자인', en: 'Flat Design',
    ai: 'Flat design',
    desc: '그림자와 질감 없이 단색 면과 단순한 모양으로만 그리는 스타일',
    aka: ['플랫', '플랫 UI', 'Flat UI', 'Flat 2.0', '평면 디자인'],
    find: '그림자 없음 단색 납작한 평평한 단순한 아이콘 메트로 iOS 7',
    more: '입체감 없이 단색 면, 단순한 도형, 또렷한 글자로 그리는 디자인 스타일\n## 사용\n- 2010년대 초 Windows Phone(Metro), iOS 7부터 널리 퍼짐\n## 효과\n- 깔끔함: 장식이 없어 내용이 잘 보임\n- 가벼움: 이미지가 적어 빠르게 그려지고 크기 변화에 강함\n## 구현\n- 그림자, 그라데이션, 질감을 쓰지 않음\n- 누를 수 있는 것과 아닌 것의 구분이 약해짐. 그래서 그림자를 살짝 더한 flat 2.0도 많이 씀\n## 대안\n- [[material|머터리얼]]: 그림자로 높이를 나타내는 체계',
    ask: '이 카드를 flat design으로 바꿔 줘. 그림자와 그라데이션을 모두 빼고 단색 면만 써 줘. 버튼은 #3498db 단색, 모서리는 4px로 해 줘.',
    rel: ['material', 'skeuomorphism', 'neo-brutalism'],
    demo: {
      html: W(),
      css: WC + '$ .stage{background:#ecf0f1}$ .st{background:#fff;border-radius:4px}$ .hd4 b{color:#2c3e50}$ .hd4 small{color:#95a5a6}$ .ico{border-radius:4px;background:#e74c3c;color:#fff}' +
        '$ .sw{border-radius:10px;background:#bdc3c7}$ .sw.on{background:#2ecc71}$ .sw i{border-radius:50%;background:#fff}$ .bt4{border-radius:4px;background:#3498db;color:#fff}$ .bt4.pressed{background:#2980b9}',
      play: WP,
    },
  });

  T(N, {
    id: 'material', ko: '머터리얼', en: 'Material Design',
    ai: 'Material Design',
    desc: 'Google이 만든 디자인 체계. 겹친 면의 높이를 그림자로 나타내는 스타일',
    aka: ['머터리얼 디자인', '머티리얼', '머티리얼 디자인', '매터리얼', 'Material UI', 'MUI', 'Material You', 'M3', '엘리베이션'],
    find: '구글 안드로이드 그림자 높이 엘리베이션 물결 효과 보라색 버튼',
    more: 'Google이 2014년에 내놓은 디자인 체계. 화면 요소를 얇은 종이(material)처럼 보고, 겹친 높이(elevation)를 그림자로 나타냄\n## 사용\n- Android 앱, Google 서비스, 이 체계를 따르는 웹(예: Material UI 라이브러리)\n## 효과\n- 깊이 이해: 그림자로 무엇이 위에 있는지 앎\n- 즉시 피드백: 누르면 [[ripple|리플 효과]]가 퍼지고 그림자가 커짐\n## 구현\n- Material 2: 진한 대표색, 작은 모서리(예시)\n- Material 3(Material You): 배경 사진에서 색을 뽑고 모서리가 더 둥긂\n- 요청할 때 버전을 말하면 정확함\n## 대안\n- [[flat|플랫 디자인]]: 그림자 없이 더 단순하게',
    ask: '이 화면을 Material Design 2 스타일로 바꿔 줘. 카드는 elevation 1, 버튼은 contained button으로 해 줘. 누르면 ripple 효과가 나오고 elevation이 8로 올라가게 해 줘.',
    rel: ['ripple', 'flat', 'fab'],
    demo: {
      html: W('<i class="rp"></i>'),
      css: WC + '$ .stage{background:#f5f5f5}$ .st{background:#fff;border-radius:4px;box-shadow:0 2px 1px -1px rgba(0,0,0,.2),0 1px 1px rgba(0,0,0,.14),0 1px 3px rgba(0,0,0,.12)}$ .hd4 b{color:rgba(0,0,0,.87)}$ .hd4 small{color:rgba(0,0,0,.6)}$ .ico{border-radius:50%;background:#6200ee;color:#fff}' +
        '$ .sw{width:34px;height:14px;margin:3px 0;border-radius:7px;background:rgba(0,0,0,.38)}$ .sw i{top:-3px;left:-2px;width:20px;height:20px;border-radius:50%;background:#fafafa;box-shadow:0 1px 3px rgba(0,0,0,.4)}$ .sw.on{background:rgba(98,0,238,.5)}$ .sw.on i{background:#6200ee;transform:translateX(18px)}' +
        '$ .bt4{border-radius:4px;background:#6200ee;color:#fff;letter-spacing:.08em;box-shadow:0 3px 1px -2px rgba(0,0,0,.2),0 2px 2px rgba(0,0,0,.14),0 1px 5px rgba(0,0,0,.12)}$ .bt4.pressed{box-shadow:0 5px 5px -3px rgba(0,0,0,.2),0 8px 10px 1px rgba(0,0,0,.14),0 3px 14px 2px rgba(0,0,0,.12)}' +
        '$ .rp{position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px;border-radius:50%;background:rgba(255,255,255,.4);transform:scale(0)}$ .bt4.pressed .rp{animation:matRp .6s ease-out}@keyframes matRp{from{transform:scale(0);opacity:1}to{transform:scale(10);opacity:0}}',
      play: WP,
    },
  });

  T(N, {
    id: 'neumorphism', ko: '뉴모피즘', en: 'Neumorphism',
    ai: 'Neumorphism',
    desc: '배경과 같은 색의 면을 밝고 어두운 그림자로 튀어나오거나 눌려 보이게 하는 스타일',
    aka: ['뉴모픽', '뉴모픽 디자인', '소프트 UI', 'Soft UI', 'Neomorphism', 'Neumorphic design'],
    find: '배경과 같은 색 볼록 오목 튀어나온 눌린 부드러운 그림자 회색 플라스틱',
    more: '요소를 배경과 같은 색으로 칠하고, 밝은 그림자와 어두운 그림자 두 개로 튀어나온 모양을 만드는 디자인 스타일\n## 사용\n- 2020년 무렵 유행. 계산기, 스마트홈 조절 화면처럼 요소가 적은 화면\n## 효과\n- 부드러운 입체감: 면이 배경에서 부드럽게 솟아 보임\n## 구현\n- 왼쪽 위 밝은 그림자, 오른쪽 아래 어두운 그림자\n- 눌린 상태는 그림자를 안쪽(inset)으로\n- 대비가 낮아 버튼과 글자가 잘 안 보임. 중요한 버튼에는 색을 더함\n## 대안\n- [[claymorphism|클레이모피즘]]: 요소마다 색이 있어 더 떠 보일 때',
    ask: '계산기 버튼을 neumorphism 스타일로 만들어 줘. 배경과 버튼은 #e0e5ec, 그림자는 왼쪽 위 흰색과 오른쪽 아래 #a3b1c6으로 해 줘. 누르면 그림자가 안쪽으로 바뀌게 해 줘.',
    rel: ['skeuomorphism', 'claymorphism', 'blur'],
    demo: {
      html: W(),
      css: WC + '$ .stage{background:#e0e5ec}$ .st{background:#e0e5ec;border-radius:16px;box-shadow:8px 8px 16px #a3b1c6,-8px -8px 16px #fff}$ .hd4 b{color:#4b5567}$ .hd4 small{color:#8a94a6}' +
        '$ .ico{border-radius:50%;background:#e0e5ec;color:#6d7b92;box-shadow:4px 4px 8px #a3b1c6,-4px -4px 8px #fff}$ .sw{border-radius:10px;background:#e0e5ec;box-shadow:inset 3px 3px 6px #a3b1c6,inset -3px -3px 6px #fff}' +
        '$ .sw i{border-radius:50%;background:#e0e5ec;box-shadow:2px 2px 4px #a3b1c6,-2px -2px 4px #fff}$ .sw.on i{background:#7c8cf8}$ .bt4{border-radius:12px;background:#e0e5ec;color:#5b6b8a;box-shadow:5px 5px 10px #a3b1c6,-5px -5px 10px #fff}$ .bt4.pressed{box-shadow:inset 4px 4px 8px #a3b1c6,inset -4px -4px 8px #fff}',
      play: WP,
    },
  });

  T(N, {
    id: 'blur', ko: '글래스모피즘', en: 'Glassmorphism / Background Blur',
    ai: 'Glassmorphism',
    desc: '뒤 배경을 뿌옇게 흐려 반투명 유리처럼 보이게 하는 스타일',
    aka: ['배경 블러', 'Background blur', '반투명 유리 효과', '프로스티드 글라스', '백드롭 블러', '블러 처리'],
    find: '뿌옇게 흐림 반투명 유리 뒤가 비치는 배경 흐리게 블러',
    more: '뒤 배경을 흐리게 비춰 보이는 반투명 면으로 그리는 디자인 스타일\n## 사용\n- 내용 위에 떠 있는 바·패널(예: iOS 상단 바, [[modal|모달]], 알림 센터)\n## 효과\n- 맥락 유지: 뒤 내용이 비쳐 보여 어디 위에 떠 있는지 앎\n- 층 구분: 흐림 정도로 앞뒤 층을 나눔\n## 구현\n- CSS backdrop-filter: blur(), 반투명 배경색, 얇은 밝은 테두리\n- 뒤 배경이 복잡하면 글자가 잘 안 읽힘\n## 대안\n- [[liquid-glass|리퀴드 글래스]]: 흐리지 않고 렌즈처럼 휘어 보일 때',
    ask: '상단 바에 background blur를 넣어 줘. 흰색 70% 반투명 배경에 backdrop-filter blur를 줘서 뒤 내용이 흐리게 비치게 해 줘.',
    rel: ['modal', 'sticky-header'],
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
    id: 'claymorphism', ko: '클레이모피즘', en: 'Claymorphism',
    ai: 'Claymorphism',
    desc: '점토로 빚은 듯 둥글고 통통한 파스텔 면을 쓰는 스타일',
    aka: ['클레이 디자인', '점토 스타일', 'Clay UI', 'Claymorphic design'],
    find: '점토 말랑 통통 둥글둥글 파스텔 장난감 같은 부풀어 오른',
    more: '요소를 점토로 빚은 것처럼 통통하고 부드럽게 그리는 디자인 스타일\n## 사용\n- 어린이·교육·게임형 서비스, 밝고 친근한 느낌이 필요한 화면\n## 효과\n- 친근함: 장난감 같은 모양으로 부담이 적음\n## 구현\n- 아주 둥근 모서리, 파스텔 색\n- 안쪽 그림자 두 개(밝은 것·어두운 것)로 부푼 느낌, 바깥에 크고 부드러운 그림자\n- [[3d-icon|3D 아이콘]]과 잘 어울림\n## 대안\n- [[neumorphism|뉴모피즘]]: 배경과 같은 색으로 더 차분하게',
    ask: '온보딩 카드를 claymorphism 스타일로 바꿔 줘. 모서리는 28px, 색은 연한 보라색으로 해 줘. 안쪽 위에는 흰 그림자, 안쪽 아래에는 진한 보라 그림자를 넣어 통통하게 보이게 해 줘.',
    rel: ['neumorphism', '3d-icon', 'blur'],
    demo: {
      html: W(),
      css: WC + '$ .stage{background:#efe4ff}$ .st{background:#fdf6ff;border-radius:28px;box-shadow:10px 12px 22px rgba(140,90,200,.28),inset -6px -8px 14px rgba(140,90,200,.18),inset 6px 6px 12px rgba(255,255,255,.95)}$ .hd4 b{color:#4a3a6b}$ .hd4 small{color:#8b7aa8}' +
        '$ .ico{border-radius:14px;background:#ffb3c7;color:#fff;box-shadow:inset -3px -4px 6px rgba(200,60,100,.25),inset 3px 3px 6px rgba(255,255,255,.7),3px 5px 10px rgba(200,60,100,.25)}' +
        '$ .sw{border-radius:10px;background:#e6dcf5;box-shadow:inset 2px 2px 4px rgba(140,90,200,.3)}$ .sw.on{background:#b9a4ff}$ .sw i{border-radius:50%;background:#fff;box-shadow:1px 2px 4px rgba(140,90,200,.35)}' +
        '$ .bt4{border-radius:18px;background:#9f7aea;color:#fff;box-shadow:inset -4px -5px 10px rgba(60,20,140,.3),inset 4px 4px 8px rgba(255,255,255,.4),4px 8px 14px rgba(120,80,200,.35)}$ .bt4.pressed{transform:scale(.95)}',
      play: WP,
    },
  });

  T(N, {
    id: 'neo-brutalism', ko: '네오 브루탈리즘', en: 'Neo-brutalism',
    ai: 'Neo-brutalism',
    desc: '굵은 검은 테두리, 흐림 없는 그림자, 강한 원색을 쓰는 투박한 스타일',
    aka: ['네오브루탈리즘', '뉴 브루탈리즘', '브루탈리즘', 'Neubrutalism', 'Neo brutalism', 'Brutalist UI'],
    find: '굵은 검은 테두리 검은 그림자 진한 노랑 분홍 투박한 강렬한 원색',
    more: '2~3px 검은 테두리, 흐림 없는 검은 그림자, 강한 원색으로 일부러 투박하게 그리는 디자인 스타일\n## 사용\n- 브랜드 개성을 강하게 드러낼 곳(예: 랜딩 페이지, 스타트업 서비스)\n## 효과\n- 기억에 남음: 다른 서비스와 확실히 달라 보임\n- 분명한 피드백: 누르면 버튼이 그림자 자리로 내려감\n## 구현\n- 2~3px 검은 테두리, 옆으로 밀린 hard shadow, 노랑·분홍 원색, 굵은 글자\n- 정보가 많은 화면에서는 산만함\n## 대안\n- [[flat|플랫 디자인]]: 장식 없이 조용하게',
    ask: '이 랜딩 페이지를 neo-brutalism 스타일로 바꿔 줘. 카드와 버튼에 2px 검은 테두리와 4px 4px 0 검은 hard shadow를 넣어 줘. 버튼을 누르면 그림자 자리로 4px 내려가게 해 줘.',
    rel: ['flat', 'material', 'claymorphism'],
    demo: {
      html: W(),
      css: WC + '$ .stage{background:#fde68a}$ .st{background:#fff;border:2px solid #000;border-radius:6px;box-shadow:5px 5px 0 #000}$ .hd4 b{color:#000;font-weight:800}$ .hd4 small{color:#000}$ .ico{border:2px solid #000;border-radius:6px;background:#ff6b9a;color:#000}' +
        '$ .sw{border:2px solid #000;border-radius:12px;background:#fff}$ .sw i{top:1px;left:1px;border-radius:50%;background:#000}$ .sw.on{background:#4ade80}' +
        '$ .bt4{border:2px solid #000;border-radius:6px;background:#60a5fa;color:#000;font-weight:800;box-shadow:4px 4px 0 #000}$ .bt4.pressed{transform:translate(4px,4px);box-shadow:0 0 0 #000}',
      play: WP,
    },
  });

  const G3 = '<svg width="0" height="0" style="position:absolute"><defs>' +
    '<linearGradient id="g3a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd37a"/><stop offset="1" stop-color="#f29a2e"/></linearGradient>' +
    '<linearGradient id="g3b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6a8"/><stop offset="1" stop-color="#f7b544"/></linearGradient>' +
    '<linearGradient id="g3c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9fb8"/><stop offset="1" stop-color="#e8496f"/></linearGradient>' +
    '<linearGradient id="g3d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd0dc"/><stop offset="1" stop-color="#ff7d9c"/></linearGradient>' +
    '<linearGradient id="g3e" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9cc8ff"/><stop offset="1" stop-color="#3d7cf0"/></linearGradient>' +
    '<radialGradient id="g3s"><stop offset="0" stop-color="#1d2a44" stop-opacity=".28"/><stop offset="1" stop-color="#1d2a44" stop-opacity="0"/></radialGradient></defs></svg>';
  const IC3 = [
    // 폴더
    '<svg viewBox="0 0 80 80"><ellipse cx="40" cy="70" rx="26" ry="5" fill="url(#g3s)"/><path d="M12 22q0-6 6-6h14l6 6h24q6 0 6 6v30q0 6-6 6H18q-6 0-6-6z" fill="url(#g3a)"/><path d="M10 32q0-5 5-5h50q5 0 5 5l-3 27q-1 6-7 6H20q-6 0-7-6z" fill="url(#g3b)"/><path d="M16 31h48" stroke="#fff" stroke-opacity=".7" stroke-width="2.5" stroke-linecap="round"/></svg>',
    // 선물 상자
    '<svg viewBox="0 0 80 80"><ellipse cx="40" cy="70" rx="24" ry="5" fill="url(#g3s)"/><rect x="16" y="34" width="48" height="31" rx="6" fill="url(#g3c)"/><rect x="12" y="24" width="56" height="14" rx="5" fill="url(#g3d)"/><rect x="35" y="24" width="10" height="41" fill="#ffe08a"/><path d="M40 24q-14-14-18-6t18 6q14-14 18-6t-18 6" fill="none" stroke="#ffd04d" stroke-width="5" stroke-linecap="round"/><path d="M18 28h14" stroke="#fff" stroke-opacity=".75" stroke-width="2.5" stroke-linecap="round"/></svg>',
    // 말풍선
    '<svg viewBox="0 0 80 80"><ellipse cx="40" cy="70" rx="24" ry="5" fill="url(#g3s)"/><path d="M14 22q0-8 8-8h36q8 0 8 8v24q0 8-8 8H34l-12 10v-10q-8 0-8-8z" fill="url(#g3e)"/><circle cx="28" cy="34" r="4" fill="#fff"/><circle cx="40" cy="34" r="4" fill="#fff"/><circle cx="52" cy="34" r="4" fill="#fff"/><path d="M20 22q1-4 6-4h10" stroke="#fff" stroke-opacity=".7" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>',
  ];

  T(N, {
    id: '3d-icon', ko: '3D 아이콘', en: '3D Icons',
    ai: '3D icons',
    desc: '빛과 그림자, 두께를 넣어 실제 물체처럼 보이는 입체 아이콘',
    aka: ['3D 일러스트', '입체 아이콘', '쓰리디 아이콘', '3D 이모지', '3D illustration', '3D emoji', 'Clay icons'],
    find: '입체 아이콘 반짝이는 동글동글 귀여운 물체 같은 아이콘 3D 이모지 광택',
    more: '선이나 단색 면 대신 입체 물체로 그린 아이콘\n## 사용\n- 눈길을 끌어야 하는 큰 자리(예: [[empty-state|빈 상태]], [[onboarding|온보딩]], 이벤트 배너)\n## 효과\n- 주목도: 입체감과 빛으로 시선을 끔\n- 친근함: 장난감 같은 모양\n## 구현\n- 빛이 닿는 면은 밝게, 반대쪽은 어둡게, 바닥에 부드러운 그림자\n- 3D 프로그램으로 그려 이미지로 넣음\n- 메뉴처럼 작고 자주 보는 자리에는 선 아이콘이 더 잘 읽힘\n## 대안\n- [[claymorphism|클레이모피즘]]: 화면 전체를 같은 느낌으로',
    ask: '빈 화면 그림을 3D icon 스타일로 바꿔 줘. 열린 상자 하나를 둥근 모양, 파스텔 색, 왼쪽 위에서 오는 빛으로 그려 줘. 바닥에 부드러운 그림자를 넣어 줘.',
    rel: ['claymorphism', 'skeuomorphism', 'empty-state'],
    demo: {
      html: '<div class="stage">' + G3 + IC3.map((s, k) => '<span class="i3 k' + k + '">' + s + '</span>').join('') + '</div>',
      css: '$ .stage{width:252px;height:150px;border-radius:14px;background:#f2f4f8;display:flex;align-items:center;justify-content:center;gap:10px}$ .i3{width:70px;height:70px;display:block}$ .i3 svg{display:block;width:100%;height:100%}',
      play: async S => {
        await S.anim(2400, t => [0, 1, 2].forEach(k => { const p = Math.sin((t * 2 - k * .25) * Math.PI); S.css('.k' + k, { transform: 'translateY(' + -6 * Math.max(0, p) + 'px) rotate(' + 4 * p + 'deg)' }); }), 'lin');
        await S.w(300);
      },
      rest: 200,
    },
  });

  T(N, {
    id: 'liquid-glass', ko: '리퀴드 글래스', en: 'Liquid Glass',
    ai: 'Liquid Glass',
    desc: '맑은 유리가 뒤 내용을 굴절시키고, 움직이면 액체처럼 모양이 바뀌는 스타일',
    aka: ['리퀴드글래스', '액체 유리', 'Liquid glass UI', 'iOS 26 디자인'],
    find: '애플 iOS 26 맑은 유리 굴절 반짝이는 테두리 떠 있는 탭 바 물방울처럼 늘어남',
    more: 'Apple이 2025년 iOS 26 등에 넣은 디자인 언어. 탭 바와 버튼이 맑은 유리처럼 화면 위에 떠 있음\n## 사용\n- iOS 26 이후의 Apple 앱과 그 스타일을 따르는 앱의 [[tab-bar|탭바]], 버튼, 패널\n## 효과\n- 내용 우선: 뒤 내용을 가리지 않아 화면이 넓어 보임\n- 생동감: 선택 표시가 물방울처럼 늘어났다 돌아옴\n## 구현\n- 뒤 내용을 렌즈처럼 살짝 휘어 보여 줌(굴절)\n- 가장자리에 빛이 반사된 밝은 선\n## 대안\n- [[blur|글래스모피즘]]: 뒤를 뿌옇게 흐릴 때',
    ask: '하단 탭 바를 Liquid Glass 스타일로 바꿔 줘. 화면 아래에 떠 있는 둥근 유리 막대로 만들고, 뒤 내용이 비치게 해 줘. 탭을 바꾸면 선택 표시가 물방울처럼 늘어나며 옮겨 가게 해 줘.',
    rel: ['blur', 'tab-bar', 'bounce'],
    demo: {
      html: '<div class="phone"><div class="ct"><div class="t3">사진</div>' + ['c1', 'c3', 'c4', 'c2', 'c5', 'c1', 'c3', 'c4'].map(c => '<i class="' + c + '"></i>').join('') + '</div><div class="lg"><i class="lns"></i><span class="tb">' + I.image + '</span><span class="tb">' + I.search + '</span><span class="tb">' + I.user + '</span></div></div>',
      css: '$ .ct{padding:16px 8px;display:grid;grid-template-columns:1fr 1fr;gap:5px}$ .ct .t3{grid-column:1/-1}$ .ct i{height:44px;border-radius:6px;filter:saturate(1.8)}' +
        '$ .lg{position:absolute;left:14px;right:14px;bottom:8px;height:34px;border-radius:17px;display:flex;justify-content:space-around;align-items:center;background:rgba(255,255,255,.16);backdrop-filter:blur(1.5px) saturate(1.8);-webkit-backdrop-filter:blur(1.5px) saturate(1.8);border:1px solid rgba(255,255,255,.55);box-shadow:inset 1.5px 1.5px 1px rgba(255,255,255,.9),inset -1px -1px 1px rgba(255,255,255,.45),0 6px 16px rgba(0,0,0,.16)}' +
        '$ .tb{position:relative;z-index:1;display:grid;width:34px;place-items:center;color:#1d2129}$ .tb .ic{width:15px;height:15px}' +
        '$ .lns{position:absolute;left:4px;top:3px;width:30px;height:26px;border-radius:13px;background:rgba(255,255,255,.4);box-shadow:inset 1px 1px 1px rgba(255,255,255,.95),inset -1px -1px 1px rgba(255,255,255,.5),0 2px 6px rgba(0,0,0,.12);transform-origin:50% 50%}',
      play: async S => {
        const ct = S.q('.ct'), tb = S.qa('.tb'), lg = S.q('.lg').getBoundingClientRect();
        const x = k => { const r = tb[k].getBoundingClientRect(); return r.left - lg.left + r.width / 2 - 16; };
        const mv = (a, b) => S.anim(650, t => S.css('.lns', { transform: 'translateX(' + (x(a) + (x(b) - x(a)) * t - 3) + 'px) scale(' + (1 + .45 * Math.sin(Math.PI * t)) + ',' + (1 - .12 * Math.sin(Math.PI * t)) + ')' }), 'io');
        S.css('.lns', { transform: 'translateX(' + (x(0) - 3) + 'px)' });
        await S.anim(1300, t => ct.style.transform = 'translateY(' + -70 * Math.sin(t * Math.PI / 2) + 'px)');
        await S.tap(tb[1], { nopress: true }); await mv(0, 1);
        await S.w(800);
        await S.anim(900, t => ct.style.transform = 'translateY(' + -70 * Math.cos(t * Math.PI / 2) + 'px)');
        await S.tap(tb[0], { nopress: true }); await mv(1, 0);
        await S.w(500); S.hide();
      },
    },
  });
})();
