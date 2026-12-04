/* 범주와 용어 등록 */
window.CATS = [
  { id: 'nav', name: '이동·내비게이션', desc: '화면 사이를 오가고 지금 어디에 있는지 알려 주는 UI' },
  { id: 'input', name: '입력·폼', desc: '글자, 선택, 숫자 같은 값을 받는 UI' },
  { id: 'action', name: '버튼·액션', desc: '누르면 무언가가 실행되는 UI' },
  { id: 'feedback', name: '피드백·상태', desc: '진행 상황, 결과, 새 소식을 알려 주는 UI' },
  { id: 'overlay', name: '팝업·오버레이', desc: '지금 화면 위에 겹쳐서 뜨는 UI' },
  { id: 'layout', name: '묶음·레이아웃', desc: '정보를 나누고 배치하는 UI' },
  { id: 'display', name: '정보 표시', desc: '사람, 상태, 글을 보여 주는 작은 요소' },
  { id: 'motion', name: '제스처·움직임', desc: '손동작과 애니메이션을 부르는 이름' },
  { id: 'pattern', name: '화면 패턴', desc: '자주 쓰이는 화면 단위의 구성' },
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
