/* 범주와 용어 등록 */
window.CATS = [
  { id: 'input', name: '입력·폼', desc: '글자를 넣거나 값을 고르는 것' },
  { id: 'buttons', name: '버튼', desc: '누르면 무언가가 실행되는 것' },
  { id: 'menus', name: '메뉴', desc: '누르면 펼쳐지는 항목 목록과 그 버튼' },
  { id: 'nav', name: '내비게이션', desc: '다른 화면으로 옮겨 가고 지금 위치를 보여 주는 것' },
  { id: 'tabs', name: '탭·페이지 이동', desc: '한 화면 안에서 내용을 바꾸거나 다음으로 넘기는 것' },
  { id: 'bars', name: '바', desc: '화면 위나 아래에 붙거나 떠 있는 가로 줄' },
  { id: 'overlay', name: '팝업·오버레이', desc: '지금 화면 위에 겹쳐서 뜨는 것' },
  { id: 'notice', name: '알림', desc: '새 소식과 결과를 알려 주는 것' },
  { id: 'state', name: '상태', desc: '눌림, 꺼짐, 비어 있음처럼 지금 상태를 보여 주는 것' },
  { id: 'loading', name: '로딩', desc: '기다리는 동안 보이는 것' },
  { id: 'emphasis', name: '강조', desc: '글이나 값의 일부를 눈에 띄게 하는 것' },
  { id: 'content', name: '목록·카드', desc: '같은 형식의 내용을 모아 보여 주는 것' },
  { id: 'data', name: '표·차트', desc: '숫자와 구조를 정리해 보여 주는 것' },
  { id: 'layout', name: '레이아웃', desc: '화면을 나누고 배치하는 틀' },
  { id: 'gesture', name: '손동작', desc: '손가락이나 마우스로 하는 동작' },
  { id: 'effect', name: '효과', desc: '화면 전환과 움직이는 꾸밈' },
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
