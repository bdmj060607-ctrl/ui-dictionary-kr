/* 범주와 용어 등록 */
window.CATS = [
  { id: 'loading', name: '로딩', desc: '기다리는 동안 보이는 것' },
  { id: 'indicator', name: '인디케이터', desc: '지금 위치와 진행 정도를 보여 주는 작은 표시' },
  { id: 'feedback', name: '알림과 피드백', desc: '결과를 알려 주고 안내하는 것' },
  { id: 'gesture', name: '제스처', desc: '손가락이나 마우스로 하는 동작' },
  { id: 'motion', name: '동작', desc: '요소 하나가 움직이는 방식' },
  { id: 'transition', name: '전환', desc: '화면이나 요소가 다른 상태로 바뀌는 방식' },
  { id: 'structure', name: '구성', desc: '화면 위·아래에 붙어 이동을 돕는 틀' },
  { id: 'style', name: '디자인 스타일', desc: '화면 전체의 생김새를 정하는 방식' },
  { id: 'icons', name: '아이콘', desc: '누르면 메뉴나 공유 창이 열리는 작은 그림', samples: true, subs: [['menu', '메뉴'], ['share', '공유']] },
  { id: 'text', name: '텍스트 효과', desc: '글자가 나타나거나 바뀌는 움직임' },
  { id: 'buttons', name: '버튼', desc: '버튼이 상태에 따라 바뀌는 모습', samples: true },
  { id: 'layout', name: '레이아웃', desc: '화면을 나누고 배치하는 틀' },
  { id: 'chart', name: '차트', desc: '숫자를 그림으로 보여 주는 것' },
  { id: 'form', name: '폼', desc: '값을 입력하고 고르는 칸과 컨트롤' },
  { id: 'etc', name: '기타', desc: '위 구분에 넣지 않은 용어' },
];
window.TERMS = [];
/* T(범주, 용어 정의) */
window.T = function (cat, o) { o.cat = cat; window.TERMS.push(o); };

/* 데모 HTML 도우미 */
window.H = {
  rows(items) {
    return items.map(([a, b, c]) =>
      '<div class="row"><div class="th ' + (c || '') + '"></div><div class="grow"><div class="t3">' + a +
      '</div>' + (b ? '<div class="sm mut">' + b + '</div>' : '') + '</div></div>').join('');
  },
  lines(ws) {
    return ws.map(w => '<div class="bar" style="width:' + w + '%;margin-top:7px"></div>').join('');
  },
};
