# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트

한국어 UI 용어 사전. 웹·앱 UI 용어(현재 카드 166개와 견본 24개, 22개 구분)마다 JS로 반복 재생되는 예시가 붙어 있다. 게임 UI는 범위 밖이다. 사이트에서는 범주를 '구분'이라고 부른다. 구분 체계는 사용자가 정한 목록을 따른다(아래 '구분').
사이트는 GitHub Pages(`main` 브랜치 루트)로 배포된다: https://bdmj060607-ctrl.github.io/ui-dictionary-kr/

## 명령

빌드, 패키지, 테스트 도구가 없다. 정적 파일을 그대로 연다.

```sh
python3 -m http.server 8000        # http://localhost:8000 에서 확인
```

용어 데이터 점검 (id 중복, `rel`이 없는 id를 가리키는지, 대표 장면이 빠졌는지, `merged` id가 카드 id와 겹치거나 없는 구성 요소를 가리키는지, 견본 id가 카드·`merged` id와 겹치는지, 없는 범주를 쓰는지). 용어를 추가하거나 고친 뒤 실행한다.

```sh
node -e '
global.window=global; const fs=require("fs");
for (const f of ["icons.js","terms/_base.js","terms/loading.js","terms/indicator.js","terms/feedback.js","terms/overlay.js","terms/gesture.js","terms/motion.js","terms/transition.js","terms/navigation.js","terms/disclosure.js","terms/layout.js","terms/foundation.js","terms/spacing.js","terms/style.js","terms/text.js","terms/chart.js","terms/text-input.js","terms/selection.js","terms/special.js","terms/pattern.js","terms/etc.js","samples.js"]) eval(fs.readFileSync("assets/"+f,"utf8"));
const ids=new Set(), dup=[]; TERMS.forEach(t=>{ if(ids.has(t.id)) dup.push(t.id); ids.add(t.id); });
const bad=TERMS.flatMap(t=>(t.rel||[]).filter(r=>!ids.has(r)).map(r=>t.id+"->"+r));
eval(fs.readFileSync("assets/poses.js","utf8"));
const noPose=TERMS.filter(t=>!POSES[t.id]).map(t=>t.id), stray=Object.keys(POSES).filter(id=>!ids.has(id));
const sub=TERMS.flatMap(t=>(t.merged||[]).map(m=>[t,m])), clash=sub.filter(([t,m])=>ids.has(m.id)).map(([t,m])=>m.id), noPart=sub.filter(([t,m])=>!(t.parts||[]).some(p=>p[1]===m.part)).map(([t,m])=>m.id);
const all=new Set([...ids, ...sub.map(([t,m])=>m.id)]), smpClash=SAMPLES.flatMap(s=>[s.id].concat(s.old||[])).filter(i=>all.has(i)), noCat=TERMS.filter(t=>!CATS.some(c=>c.id===t.cat)).map(t=>t.id);
console.log(TERMS.length,"terms,",SAMPLES.length,"samples; dup:",dup,"; broken rel:",bad,"; no pose:",noPose,"; pose without term:",stray,"; merged id clash:",clash,"; merged without part:",noPart,"; sample id clash:",smpClash,"; no cat:",noCat);'
```

예시 동작은 브라우저(Playwright 등)로 직접 열어 봐야 확인된다.

## 구조

모든 파일은 `index.html`의 `<script>` 순서대로 전역 변수를 공유한다. 모듈 시스템이 없으므로 순서가 중요하다.

1. `assets/engine.js` → `window.Scene`: 예시 한 개의 재생기. `demo.play(S)`를 무한 반복한다. `S.tap/to/drag/type`(손가락·마우스 포인터), `S.on/off/tg`(클래스 토글, 기본 `on`), `S.w(ms)`, `S.anim`, `S.place`(밑줄·하이라이트 이동). 멈추면 `tok`가 바뀌어 진행 중인 `await`가 `STOP`으로 끊긴다. `S.pose(at, focus)`는 `play`를 시간 없이 빨리 돌려(`S.w`/`S.anim`이 시간만 더함) at ms 순간의 화면에서 멈추고, focus 바깥 요소를 거의 지운다(opacity × .05).
2. `assets/icons.js` → `window.I`: 예시 HTML에 넣는 선 아이콘 문자열 (`I.search` 등).
3. `assets/terms/_base.js` → `window.CATS`(범주 목록·순서), `window.TERMS`, 등록 함수 `T(범주, {...})`, HTML 도우미 `H.rows/H.lines`.
4. `assets/terms/<범주>.js`: 범주별 용어 정의. 필드 설명은 README의 '용어 추가하기'를 따른다. `etc.js`는 '기타'(사용자 구분 목록에 없는 카드).
4-1. `assets/samples.js` → `window.SAMPLES`, `window.SAMPLE_CSS`: 견본. 카드 없이 그림과 이름만 나열하는 구분(아이콘, 버튼)에 쓴다. `cats: [[범주 id, 하위 구분 id]]`로 여러 구분에 넣을 수 있다(예: 로딩 버튼은 로딩과 버튼). 목록 보기로 나열하고, 한국어 이름과 영어 이름(`ai`) 글자를 누르면 각각 복사된다. 상세 화면은 없다. 검색 결과에는 구분 이름을 줄마다 보여 준다. `old`는 옛 카드 주소(`#/menu-icon` 등)로, 들어오면 그 견본으로 스크롤해 강조한다. 범주의 `samples: true`, `subs: [[id, 이름]]`(하위 구분)는 `_base.js`의 `CATS`에 적는다. 목록에서는 멈춰 두고 마우스를 올린 견본만 CSS 애니메이션을 재생한다.
5. `assets/poses.js` → `window.POSES`(id: `[at, focus]`), `window.POSE_CSS`(id: 대표 장면에서만 쓰는 CSS). 목록 카드의 대표 장면. 처음 값은 구성 요소가 가장 많이 보이는 순간을 골라 자동으로 만든 뒤 눈으로 고쳤다. 새 용어를 넣으면 한 줄 더한다(README '대표 장면 정하기'). 범주 파일과 따로 두어 용어를 다른 범주 파일로 옮겨도 그대로 쓴다.
6. `assets/app.js`: 목록·검색·상세 보기 전체.
   - 시작할 때 각 용어의 `demo.css`에서 `$`를 `.d-<id>`로, `anat.css`에서 `$`를 `.ax-<id>`로 바꿔 한 `<style>`로 모은다. 예시 CSS는 반드시 `$`로 시작해 범위를 한정한다.
   - `merged: [{ id, ko, part, aka, find }]`: 다른 카드의 구성 요소로 합쳐진 용어. 검색·자동완성·옛 주소(`#/<id>`)는 부모 카드로 이어지고, 옛 주소는 `part`(부모 `parts`의 영어 이름) 구성 요소를 잠깐 가리킨다. 구성 요소로 충분히 설명되는 용어와, 일반적인 웹 서비스에서 한 번에 함께 경험하는 용어(체크박스·라디오·토글 등)는 새 카드 대신 여기에 둔다. 단, 한 카드에 너무 많이 넣지 않는다(예: 텍스트 필드는 한 줄·여러 줄·플레이스홀더만, 라벨·플로팅 라벨, 유효성 검사·입력 마스크, 로그인 폼·비밀번호 보기 토글로 나눔). 나누고 합치는 기준은 '한 카드 = 한 가지 역할'(같은 역할의 변형은 나란히, 역할이 다르면 나눔, 혼자 의미가 작은 부가 기능은 쓰이는 카드에, 비교 대상 4개 이하). README '다른 카드에 합치기' 참고. `more`는 개조식: 첫 줄 정의, `## 사용/효과/구현/대안` 소제목, `- ` 항목, `[[id|글자]]` 카드 링크(`app.js` `moreHtml`).
   - `ai`가 없으면 `en`을 쓰고, `en`의 `/`로 나뉜 다른 이름은 '다른 이름'에 자동으로 더한다.
   - 카드는 그림 위, 이름·영어 이름·한 줄 설명 아래. 목록은 늘 '전체'이고, 구분을 고르면 그 섹션으로 스크롤한다(사이드바·탭 선택은 IntersectionObserver로 스크롤을 따라감). 예시는 화면 근처에 들어온 카드만 `Scene`을 만들어 대표 장면(`S.pose`)을 그린다. 마우스를 올리거나 키보드 포커스가 간 카드 하나만 처음부터 재생하고, 떠나면 대표 장면으로 돌아간다. 마우스가 없는 기기(`hover: hover`가 아님)는 화면 세로 가운데에 가장 가까운 카드 하나만 재생한다.
   - 대표 장면에서는 CSS 애니메이션을 끝난 모습으로 멈춘다(`style.css`의 `.dm.posed`).
   - 검색: 이름·다른 이름·`find`(생김새 설명)·초성·영어 이름. 한/영 전환을 잊고 친 검색어는 `toKeys`/`toHangul`로 바꿔 다시 찾는다.
   - 상세: `parts`가 있으면 예시 대신 구성 요소 그림(`anat: { html, css, side, init, play, live, tryHtml }`)을 보여 준다. `parts`가 없으면 예시를 자동 재생한다. 그림은 실제 화면이 아니라 구성 요소만 떼어 그린 그림이고, 모든 구성 요소가 한꺼번에 보인다. 표본(`.sp`)으로 나눈다. `parts: [[선택자, 'English name', '한국어', ax, ay]]`의 선택자는 `anat` 안을 가리킨다. 번호는 표본 바깥, 가리킬 점(ax, ay)에서 가장 가까운 변 쪽에 두고 곧은 선으로 잇는다(`anat.side`로 방향 지정). 같은 변·이웃 표본의 번호는 겹치지 않게 비켜 놓는다. 번호나 목록에 마우스를 올리면 그 요소에 파란 점선 테두리. 잘린 영역 밖이나 `visibility:hidden`인 요소의 번호는 숨긴다.
   - `anat.cols`: 묶은 용어를 점선 열로 나누고 열 아래에 이름(누르면 영어 이름 복사)을 단다. `app.js`가 시작할 때 `anat.html`을 열로 다시 짠다. 묶은 카드 이름은 'A·B' 나열 대신 묶음 이름.
   - 그림 방식은 `figMode`가 정한다(사용자가 용어마다 정한 분류표를 따름): `play`만 = 애니메이션(번호에 마우스를 올리면 멈춤), `live`만 = 직접 해 보기, 둘 다 = 넓은 카드(한 상자를 점선으로 나눠 왼쪽 애니메이션, 오른쪽 320px 직접 해 보기, `tryHtml`), 둘 다 없음 = 정적. 숨김 클래스는 `hz`(사이트의 `.x`는 닫기 버튼). 그리는 규칙은 README '구성 요소 그림 그리기'.
   - 라우팅은 `#/<id>` 해시. 1280px 이상은 상세가 오른쪽 분할 보기(660px), 그보다 좁으면 시트(660px).
   - localStorage: `recent`(최근 본 용어 8개, 검색창을 열면 칩으로 보임). try/catch로 감싼다.
7. `assets/style.css`(사이트, 규칙은 `design.md`), `assets/demos.css`(예시 공통 부품: `.scr`, `.btn`, `.row`, `.t1` 등. 사이트 다크 모드와 상관없이 늘 밝게 유지). `style.css`의 사이트 규칙은 `.search-box .ac`, `header.top`처럼 범위를 좁힌다. 맨 클래스 이름(`.ac`, `.top`, `.sec` 등)만 쓰면 같은 이름을 쓰는 예시까지 깨진다. 반대로 예시·그림 안에서는 사이트가 쓰는 `.dm`, `.sp`, `.col`, `.x` 같은 이름을 다른 뜻으로 쓰지 않는다.

새 범주를 만들면 `_base.js`의 `CATS`, `index.html`의 `<script>` 태그, 위 점검 명령의 파일 목록을 함께 고친다.

## 구분

2026-12-13 사용자가 정한 구분 순서(UI Pattern Atlas 분류 일부 반영): 로딩, 인디케이터, 알림과 피드백, 오버레이, 제스처, 동작, 전환, 이동 구조(옛 '구성', 바·헤더·플로팅 버튼 포함), 콘텐츠 펼침, 레이아웃('화면 배치'로 바꾸지 않음), 디자인 기초, 여백과 간격, 디자인 스타일, 아이콘(메뉴·공유), 텍스트 효과, 버튼, 차트, 텍스트 입력(옛 '폼'), 선택 컨트롤, 특수 입력, UI 패턴(검색창·로그인 폼처럼 완성된 폼), 기타. 아이콘과 버튼은 카드 없이 견본만 둔다. 목록에 없는 카드는 '기타'에 둔다. 가격·결제·다크 패턴 같은 서비스별 화면 카드는 두지 않는다. 디자인 기초·여백과 간격 카드는 같은 화면에서 값 하나만 바꿔 보여 주는 예시(`CMP` 도우미)다.

## 배포와 캐시

- `.nojekyll`을 지우지 말 것. 없으면 Pages가 밑줄로 시작하는 `_base.js`를 배포하지 않는다.
- Pages는 파일을 10분 캐시한다. CSS나 JS를 고치면 `index.html`의 모든 `?v=날짜-번호` 값을 함께 올린다.
- 병합 후 실제 사이트 화면에서 바뀐 것을 확인한 뒤에만 "고쳐졌다"고 보고한다. 배포 성공만으로는 부족하다.
- PR 병합은 저장소 주인이 직접 한다.

## 내용 규칙

- 용어를 듣는 대상은 AI 모델이다. 복사되는 값(`ai`)은 AI가 바로 이해하는 표준 영어 이름을 쓴다. 한국에서만 쓰는 업계 용어(GNB, 딤, 레이어 팝업 등)는 설명에서 소개만 한다.
- 문장은 README '문장 규칙'(ASD-STE100 약 80%)을 따른다: 한 문장에 한 내용, 짧게, 같은 대상은 같은 말로.
- 카드 번호는 보여 주지 않는다.
- 예시에는 사람 이름을 되도록 쓰지 않는다. 꼭 필요하면 '사용자' 또는 'user'로 쓴다. 실제 사람의 이름, 이니셜, 계정은 어디에도 쓰지 않는다.

## 디자인 규칙

사이트 UI의 디자인 기준은 `design.md` 하나뿐이다. 사이트 UI를 고치기 전에 `design.md`를 먼저 읽는다.

- 카드 속 예시와 구성 요소 그림은 `design.md` 범위 밖이다. 예시는 1px 선 위주로 그리고 사이트 다크 모드와 상관없이 늘 밝게 둔다.
- 목록 예시는 대표 장면으로 멈춰 두고 용어에 해당하는 부분만 남긴다. 대표 장면은 채도 20%·진하기 72%로 옅게 둔다(`.card .dm.posed`, 견본은 제외). 재생은 마우스를 올린 카드 하나만 한다(터치 화면은 화면 가운데 카드). 기기의 '동작 줄이기' 설정과 상관없다.
