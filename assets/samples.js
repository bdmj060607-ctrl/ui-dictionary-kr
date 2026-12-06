/* 견본: 카드 없이 그림·이름만 나열하는 구분 (아이콘, 버튼)
 * { id, cats: [[범주 id, 하위 구분 id]...], ko, ai(복사되는 영어 이름), desc, aka, find, svg 또는 html, css, old(옛 주소 id) }
 * css 의 $ 는 .s-<id> 로 바뀐다. 목록에서는 멈춰 두고, 마우스를 올리거나 포커스가 가면 움직인다.
 */
(function () {
  const sv = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
  const dot = (x, y, r) => '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 1.7) + '" fill="currentColor" stroke="none"/>';
  const M = [['icons', 'menu']], SH = [['icons', 'share']], B = [['buttons']];
  const btn = (cls, inner) => '<span class="sb ' + cls + '">' + (inner || '저장') + '</span>';
  const MOUSE = '<svg class="mz" viewBox="0 0 24 24"><path d="M5 3l14 7.5-6.2 1.6L10 18z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  window.SAMPLES = [
    /* 아이콘 > 메뉴 */
    { id: 'hamburger', cats: M, ko: '햄버거', ai: 'Hamburger menu icon', desc: '가로줄 세 개. 누르면 내비게이션 드로어가 열림',
      aka: ['햄버거 메뉴', '햄버거 버튼', '삼선 메뉴', 'Hamburger'], find: '가로줄 세 개 줄 세개 ≡ 메뉴 버튼', old: ['menu-icon'],
      svg: sv('<path d="M4 7h16M4 12h16M4 17h16"/>') },
    { id: 'kebab', cats: M, ko: '케밥', ai: 'Kebab menu icon', desc: '세로 점 세 개. 누르면 추가 옵션 메뉴가 열림',
      aka: ['케밥 메뉴', '세로 점 세 개', '더보기 버튼', 'Overflow menu', 'Kebab'], find: '세로 점 세 개 ⋮ 더보기 점점점',
      svg: sv(dot(12, 5) + dot(12, 12) + dot(12, 19)) },
    { id: 'meatball', cats: M, ko: '미트볼', ai: 'Meatball menu icon', desc: '가로 점 세 개. 케밥과 역할이 같음',
      aka: ['미트볼 메뉴', '가로 점 세 개', '더보기', 'Meatballs'], find: '가로 점 세 개 ⋯ 점점점 더보기',
      svg: sv(dot(5, 12) + dot(12, 12) + dot(19, 12)) },
    { id: 'waffle-menu', cats: M, ko: '와플', ai: 'Waffle menu icon', desc: '점 9개 격자. 누르면 같은 회사의 다른 서비스 목록이 열림',
      aka: ['와플 메뉴', '앱 런처', '점 9개', 'App launcher', 'Waffle'], find: '점 아홉 개 9개 격자 3x3 앱 목록 구글 앱',
      svg: sv([5, 12, 19].map(y => [5, 12, 19].map(x => dot(x, y, 1.9)).join('')).join('')) },
    { id: 'bento-menu', cats: M, ko: '벤토', ai: 'Bento menu icon', desc: '작은 네모 9개 격자. 와플과 비슷하게 앱이나 메뉴 목록을 엶',
      aka: ['벤토 메뉴', '네모 9개', 'Bento'], find: '네모 아홉 개 격자 사각형 9개 도시락',
      svg: sv([4, 10.5, 17].map(y => [4, 10.5, 17].map(x => '<rect x="' + x + '" y="' + y + '" width="3.5" height="3.5" rx=".6" fill="currentColor" stroke="none"/>').join('')).join('')) },
    { id: 'doner', cats: M, ko: '도너', ai: 'Döner menu icon', desc: '가운데로 모인 세 줄. 위에서 아래로 짧아짐. 주로 필터·정렬',
      aka: ['도너 메뉴', '도너 케밥', 'Doner', 'Döner'], find: '줄 세 개 점점 짧아지는 가운데 정렬 깔때기 필터 정렬',
      svg: sv('<path d="M4 7h16M7 12h10M10 17h4"/>') },
    { id: 'veggie-burger', cats: M, ko: '베지 버거', ai: 'Veggie burger menu icon', desc: '가로줄 두 개. 햄버거보다 단순한 메뉴 아이콘',
      aka: ['베지 버거 메뉴', '두 줄 메뉴', 'Veggie burger'], find: '가로줄 두 개 줄 두개 이선 메뉴',
      svg: sv('<path d="M5 9h14M5 15h14" stroke-width="2.8"/>') },
    { id: 'stairs', cats: M, ko: '계단', ai: 'Stairs menu icon', desc: '오른쪽으로 비켜 내려가는 짧은 줄 세 개',
      aka: ['계단 메뉴', 'Stairs'], find: '줄 세 개 계단 모양 비스듬히 엇갈린 줄',
      svg: sv('<path d="M4 7h9M7 12h9M10 17h10"/>') },
    { id: 'sliders', cats: M, ko: '슬라이더', ai: 'Sliders menu icon', desc: '손잡이가 달린 가로줄 세 개. 누르면 필터·설정이 열림',
      aka: ['슬라이더 아이콘', '필터 아이콘', '설정 조절', 'Adjustments icon', 'Filter icon'], find: '줄 세 개 동그라미 손잡이 필터 조절 이퀄라이저 설정',
      svg: sv('<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2.3" fill="#fff"/><circle cx="16" cy="12" r="2.3" fill="#fff"/><circle cx="7" cy="18" r="2.3" fill="#fff"/>') },

    /* 아이콘 > 공유 */
    { id: 'share-ios', cats: SH, ko: 'iOS 공유', ai: 'iOS share icon', desc: '네모 위로 화살표가 나가는 모양. iPhone 공유 시트를 엶',
      aka: ['애플 공유', '아이폰 공유', '공유 시트', 'Share sheet'], find: '네모 위 화살표 위로 나가는 화살표 박스 공유',
      svg: sv('<path d="M12 3v12M8 7l4-4 4 4M8 10H6v10h12V10h-2"/>') },
    { id: 'share-android', cats: SH, ko: '안드로이드 공유', ai: 'Android share icon', desc: '점 세 개를 선 두 개로 이은 모양',
      aka: ['안드로이드 공유', '머티리얼 공유', '공유 아이콘', 'Share'], find: '점 세 개 연결 선 꺾인 동그라미 세 개 공유',
      svg: sv('<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8l7.4-4.4M8.3 13.2l7.4 4.4"/>') },
    { id: 'forward', cats: SH, ko: '전달', ai: 'Forward icon', desc: '오른쪽으로 휘어 나가는 화살표. 메일·메시지를 다른 사람에게 보냄',
      aka: ['전달하기', '포워드', '메일 전달', 'Forward'], find: '오른쪽 휜 화살표 꺾인 화살표 메일 전달',
      svg: sv('<path d="M14 5l6 6-6 6"/><path d="M20 11H10a6 6 0 0 0-6 6v2"/>') },
    { id: 'send', cats: SH, ko: '보내기', ai: 'Send icon (paper plane)', desc: '종이비행기 모양. 메시지나 게시물을 바로 보냄',
      aka: ['종이비행기', 'DM 보내기', '전송', 'Paper plane', 'Send'], find: '종이비행기 비행기 전송 DM 인스타 보내기',
      svg: sv('<path d="M21 3 10 14"/><path d="M21 3l-6.5 18-4.5-7-7-4.5z"/>') },
    { id: 'copy-link', cats: SH, ko: '링크 복사', ai: 'Copy link icon', desc: '고리 두 개가 이어진 사슬 모양. 누르면 주소가 복사됨',
      aka: ['링크', 'URL 복사', '주소 복사', 'Link icon'], find: '사슬 고리 체인 링크 주소 복사',
      svg: sv('<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>') },
    { id: 'repost', cats: SH, ko: '리포스트', ai: 'Repost icon', desc: '두 화살표가 네모로 도는 모양. 남의 글을 내 피드에 다시 올림',
      aka: ['리트윗', '재게시', '퍼가기', 'Retweet', 'Reshare'], find: '화살표 두 개 도는 네모 리트윗 재게시',
      svg: sv('<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>') },
    { id: 'qr', cats: SH, ko: 'QR', ai: 'QR code icon', desc: '모서리 세 곳에 네모가 있는 격자. 누르면 QR 코드를 보여 주거나 읽음',
      aka: ['QR 코드', '큐알', 'QR Code'], find: '큐알 코드 네모 세 개 격자 바코드 스캔',
      svg: sv('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v.01M14 21h.01M17 21h4v-4"/>' + dot(6.5, 6.5, 1.2) + dot(17.5, 6.5, 1.2) + dot(6.5, 17.5, 1.2)) },
    { id: 'nearby-share', cats: SH, ko: '근처 공유', ai: 'Nearby Share icon', desc: '점 양쪽으로 전파가 퍼지는 모양. 가까운 기기로 바로 보냄',
      aka: ['니어바이 쉐어', '에어드롭', '퀵 쉐어', 'AirDrop', 'Quick Share'], find: '전파 동그라미 퍼지는 가까운 기기 에어드롭',
      svg: sv(dot(12, 12, 2) + '<path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>') },

    /* 버튼 */
    { id: 'btn-default', cats: B, ko: '기본', ai: 'Default state', desc: '아무 동작도 받지 않은 처음 모습',
      aka: ['기본 상태', '디폴트', 'Enabled state', 'Rest state'], find: '보통 버튼 처음 상태 평소', old: ['press-state'],
      html: btn('') },
    { id: 'btn-hover', cats: B, ko: '호버', ai: 'Hover state', desc: '마우스를 올렸을 때. 한 단계 진해짐',
      aka: ['호버 효과', '마우스 오버', 'Hover effect'], find: '마우스 올렸을 때 진해짐 색 변화', old: ['hover'],
      html: btn('hv') + MOUSE },
    { id: 'btn-pressed', cats: B, ko: '눌림', ai: 'Pressed state', desc: '누르고 있는 동안. 더 진하고 조금 작아짐',
      aka: ['눌림 상태', '액티브 상태', '프레스', 'Active state'], find: '눌렀을 때 꾹 누름 작아짐 진해짐',
      html: btn('pr') },
    { id: 'btn-focus', cats: B, ko: '포커스', ai: 'Focus state (focus ring)', desc: 'Tab 키로 왔을 때. 바깥에 테두리가 생김',
      aka: ['포커스 링', '포커스 상태', 'Focus ring', 'Focus visible'], find: '탭 키 키보드 테두리 외곽선 파란 테두리', old: ['focus-ring'],
      html: btn('fc') },
    { id: 'btn-disabled', cats: B, ko: '비활성', ai: 'Disabled state', desc: '지금은 누를 수 없음. 회색으로 흐림',
      aka: ['비활성 상태', '디스에이블', '흐린 버튼', 'Disabled'], find: '회색 버튼 못 누름 흐린 버튼 꺼진 버튼', old: ['disabled'],
      html: btn('ds') },
    { id: 'loading-button', cats: [['loading'], ['buttons']], ko: '로딩 버튼', ai: 'Loading button', desc: '누른 뒤 처리 중. 글자 대신 스피너가 돌고 다시 누를 수 없음',
      aka: ['버튼 로딩 상태', '처리 중 버튼', '스피너 버튼', 'Busy button'], find: '버튼 누르면 빙글빙글 처리중 버튼 안에 로딩 결제 중 두번 클릭 방지', old: ['disabled-loading'],
      html: btn('ld', '<i class="sp"></i>저장 중') },
    { id: 'button-morph', cats: B, ko: '버튼 모핑', ai: 'Button morphing', desc: '버튼 모양이 다른 모양으로 이어서 바뀜. 예: 버튼 → 스피너 → 체크',
      aka: ['모핑 버튼', '형태 변환 버튼', 'Morphing button'], find: '버튼이 동그라미로 줄어듦 버튼 모양 변신 체크로 바뀜',
      html: '<span class="mo"><b>보내기</b><i class="sp"></i><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>' },
  ];

  /* 견본 공통 모양 */
  window.SAMPLE_CSS = '.smp-fig .sb{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 16px;border-radius:8px;background:#3182f6;color:#fff;font-size:13px;font-weight:700;white-space:nowrap}' +
    '.smp-fig .sb.hv{background:#1b6ee6}.smp-fig .sb.pr{background:#1559bd;transform:scale(.95)}.smp-fig .sb.fc{outline:2px solid #3182f6;outline-offset:2px}.smp-fig .sb.ds{background:#e5e8eb;color:#b0b8c1}' +
    '.smp-fig .sb.ld{background:#5b9cf8}.smp-fig .mz{position:absolute;width:18px;height:18px;transform:translate(28px,14px)}' +
    '.smp-fig .sp{width:13px;height:13px;border-radius:50%;border:2px solid rgba(255,255,255,.45);border-top-color:#fff;animation:smpSpin .8s linear infinite paused}' +
    '@keyframes smpSpin{to{transform:rotate(360deg)}}' +
    '.smp-fig .mo{position:relative;display:grid;place-items:center;height:34px;width:96px;border-radius:8px;background:#3182f6;color:#fff;font-size:13px;font-weight:700;animation:smpMo 3.2s -1.4s infinite paused}' +
    '.smp-fig .mo>*{grid-area:1/1}.smp-fig .mo b{animation:smpMoB 3.2s -1.4s infinite paused}.smp-fig .mo .sp{opacity:0;animation:smpSpin .8s linear infinite paused,smpMoS 3.2s -1.4s infinite paused}.smp-fig .mo svg{width:18px;height:18px;opacity:0;animation:smpMoC 3.2s -1.4s infinite paused}' +
    '@keyframes smpMo{0%,12%{width:96px;border-radius:8px;background:#3182f6}24%,62%{width:34px;border-radius:17px;background:#3182f6}70%,86%{width:34px;border-radius:17px;background:#12b886}100%{width:96px;border-radius:8px;background:#3182f6}}' +
    '@keyframes smpMoB{0%,10%{opacity:1}16%,92%{opacity:0}100%{opacity:1}}@keyframes smpMoS{0%,22%{opacity:0}26%,60%{opacity:1}64%,100%{opacity:0}}@keyframes smpMoC{0%,66%{opacity:0}72%,86%{opacity:1}92%,100%{opacity:0}}' +
    '.smp:hover .smp-fig *,.smp:focus-visible .smp-fig *{animation-play-state:running!important}';
})();
