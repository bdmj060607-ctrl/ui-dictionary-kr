/* 여백과 간격 */
(function () {
  const N = 'spacing';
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

  const PX = (sel, prop, v) => S => each(S, sel, { [prop]: v });
  CMP({ id: 'padding', ko: '패딩', en: 'Padding', ai: 'Padding (inner spacing)', aka: ['안쪽 여백', '내부 여백', '인셋', 'Inner spacing', 'Inset'], find: '상자 안쪽 여백 테두리와 내용 사이 간격',
    html: '<div class="bx p"><div class="in"><i class="ln3" style="width:60%;margin:0"></i><i class="ln3"></i><i class="ln3" style="width:80%"></i></div></div>',
    css: '$ .bx{position:absolute;left:40px;top:30px;width:190px;border:1px solid #b0b8c1;border-radius:10px;background:#ffe1c2;transition:padding .3s}$ .in{background:#fff;padding:2px 0}',
  }, [['padding: 4px', PX('.p', 'padding', '4px')], ['padding: 12px', PX('.p', 'padding', '12px')], ['padding: 24px', PX('.p', 'padding', '24px')]]);

  const MG = v => S => each(S, '.m', { margin: v, height: 'calc(100% - 2 * ' + v + ')' });
  CMP({ id: 'margin', ko: '마진', en: 'Margin', ai: 'Margin (outer spacing)', aka: ['바깥 여백', '외부 여백', '좌우 여백', 'Outer spacing', 'Page margin'], find: '화면 가장자리 여백 바깥쪽 간격 양옆 여백',
    html: '<div class="pg"><div class="ct m"><i class="ln3" style="width:60%;margin:0"></i><i class="ln3"></i><i class="ln3"></i><i class="ln3" style="width:80%"></i></div></div>',
    css: '$ .pg{position:absolute;inset:0;background:#ffe1c2}$ .ct{background:#fff;padding:10px;box-shadow:0 0 0 1px #b0b8c1;box-sizing:border-box;transition:margin .3s,height .3s}',
  }, [['margin: 0', MG('0px')], ['margin: 12px', MG('12px')], ['margin: 28px', MG('28px')]]);

  CMP({ id: 'gutter', ko: '거터', en: 'Gutter', ai: 'Gutter (column gap)', aka: ['열 간격', '칼럼 간격', '그리드 간격', 'Column gap', 'Grid gap', 'Gap'], find: '열과 열 사이 간격 카드 사이 틈 그리드 사이',
    html: '<div class="gr g">' + '<div class="cl"><i class="ln3" style="margin:0"></i><i class="ln3"></i></div>'.repeat(3) + '</div>',
    css: '$ .gr{position:absolute;left:20px;right:20px;top:40px;display:grid;grid-template-columns:repeat(3,1fr);background:#ffe1c2;transition:gap .3s}$ .cl{height:90px;background:#fff;box-shadow:0 0 0 1px #b0b8c1;padding:8px;box-sizing:border-box}',
  }, [['gap: 0', PX('.g', 'gap', '0px')], ['gap: 8px', PX('.g', 'gap', '8px')], ['gap: 20px', PX('.g', 'gap', '20px')]]);

  CMP({ id: 'line-height', ko: '줄 간격', en: 'Line Height', ai: 'Line height (leading)', aka: ['행간', '줄 높이', '리딩', 'Leading', 'Line spacing'], find: '글 줄 사이 간격 행간 촘촘 넉넉',
    html: '<p class="pa l">화면을 나누는 선과 여백은 읽는 순서를 정한다. 같은 내용도 간격에 따라 다르게 읽힌다.</p>',
    css: '$ .pa{position:absolute;left:24px;right:24px;top:24px;margin:0;font-size:12px;color:#333d4b;transition:line-height .3s}',
  }, [['line-height: 1.0', PX('.l', 'lineHeight', '1')], ['line-height: 1.5', PX('.l', 'lineHeight', '1.5')], ['line-height: 2.0', PX('.l', 'lineHeight', '2')]]);

  CMP({ id: 'letter-spacing', ko: '자간', en: 'Letter Spacing', ai: 'Letter spacing (tracking)', aka: ['글자 간격', '트래킹', '자간 조절', 'Tracking', 'Kerning'], find: '글자 사이 간격 좁게 넓게',
    html: '<div class="ls k"><b>SUMMER SALE</b><span>여름 시즌 할인</span></div>',
    css: '$ .ls{position:absolute;left:24px;top:52px;display:flex;flex-direction:column;gap:6px;color:#191f28}$ .ls b{font-size:22px}$ .ls span{font-size:14px}$ .ls>*{transition:letter-spacing .3s}',
  }, [['letter-spacing: -0.04em', PX('.k > *', 'letterSpacing', '-0.04em')], ['letter-spacing: 0', PX('.k > *', 'letterSpacing', '0')], ['letter-spacing: 0.12em', PX('.k > *', 'letterSpacing', '0.12em')]]);

  CMP({ id: 'container-width', ko: '콘텐츠 최대 폭', en: 'Container Width', ai: 'Container max-width', aka: ['컨테이너 폭', '최대 너비', '본문 폭', 'Max width', 'Content width', 'Measure'], find: '넓은 화면에서 본문 폭 제한 가운데 정렬 한 줄 길이',
    html: '<div class="cw c"><i class="ln3" style="width:50%;margin:0"></i><i class="ln3"></i><i class="ln3"></i><i class="ln3"></i><i class="ln3" style="width:70%"></i></div>',
    css: '$ .fr{background:#ffe1c2}$ .cw{position:absolute;left:0;right:0;top:0;bottom:0;margin:0 auto;background:#fff;padding:18px 12px;box-sizing:border-box;transition:max-width .35s}',
  }, [['max-width: none', PX('.c', 'maxWidth', '270px')], ['max-width: 200px', PX('.c', 'maxWidth', '200px')], ['max-width: 140px', PX('.c', 'maxWidth', '140px')]]);

  CMP({ id: 'section-spacing', ko: '섹션 간격', en: 'Section Spacing', ai: 'Section spacing (vertical rhythm)', aka: ['섹션 여백', '블록 간격', '수직 간격', 'Vertical spacing', 'Vertical rhythm'], find: '덩어리와 덩어리 사이 위아래 간격 섹션 사이 여백',
    html: '<div class="ss s"><div class="se"><b class="ln3" style="width:40%;margin:0;background:#8b95a1"></b><i class="ln3"></i><i class="ln3" style="width:70%"></i></div><div class="se"><b class="ln3" style="width:40%;margin:0;background:#8b95a1"></b><i class="ln3"></i><i class="ln3" style="width:80%"></i></div><div class="se"><b class="ln3" style="width:40%;margin:0;background:#8b95a1"></b><i class="ln3"></i></div></div>',
    css: '$ .ss{position:absolute;left:24px;right:24px;top:14px;display:flex;flex-direction:column;transition:gap .3s}$ .se{background:#fff;box-shadow:0 0 0 1px #e5e8eb;padding:6px;border-radius:4px}$ .ss{background:linear-gradient(#ffe1c2,#ffe1c2)}',
  }, [['gap: 4px', PX('.s', 'gap', '4px')], ['gap: 12px', PX('.s', 'gap', '12px')], ['gap: 22px', PX('.s', 'gap', '22px')]]);
})();
