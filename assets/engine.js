/* 데모 재생 엔진
 * 용어마다 demo = { html, css, play(S), mouse, rest } 를 정의한다.
 * play 는 한 바퀴의 동작을 비동기로 실행하고, 엔진이 그것을 계속 반복한다.
 */
(function () {
  'use strict';
  const STOP = Symbol('stop');

  const EASE = {
    lin: t => t,
    io: t => (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
    out: t => 1 - Math.pow(1 - t, 3),
    in: t => t * t * t,
  };

  class Scene {
    constructor(host, def) {
      this.host = host;
      this.def = def;
      this.tok = 0;
      this.running = false;
    }

    start() {
      if (this.running) return;
      this.running = true;
      const my = ++this.tok;
      this._loop(my);
    }

    stop() {
      this.running = false;
      this.tok++;
      this._ff = null;
      if (this._off) { this._off(); this._off = null; }
    }

    /* 대표 장면: play 를 시간 없이 빨리 돌려 at(ms, play 시작 기준) 순간의 화면에서 멈춘다.
     * focus(선택자)에 맞는 요소만 진하게 두고 나머지는 흐리게 한다. */
    async pose(at, focus) {
      this.stop();
      const my = this.tok;
      this.render();
      const root = this.root;
      root.classList.add('no-tr', 'posed');
      this.hide();
      const ff = this._ff = { t: 0, at: at == null ? Infinity : at, my, log: [] };
      try { await this.def.play(this); } catch (e) { if (e !== STOP) console.error('[pose]', this.def.id, e); }
      if (this.tok !== my || this.root !== root) return false;
      this._ff = null;
      this.tok++; // 빨리 돌리다 남은 await 가 화면을 더 바꾸지 않게
      this.hide();
      if (focus) this.dimExcept(focus);
      this.ffLog = ff.log;
      return true;
    }

    /* focus 요소와 그 조상은 그대로, 나머지는 흐리게 */
    dimExcept(focus) {
      const keep = this.qa(focus);
      if (!keep.length) return;
      const walk = el => {
        for (const c of el.children) {
          if (c === this.p || keep.includes(c)) continue;
          if (keep.some(k => c.contains(k))) walk(c);
          else c.style.opacity = (parseFloat(getComputedStyle(c).opacity) || 0) * .05;
        }
      };
      walk(this.root);
    }

    /* 직접 조작: 반복 재생을 멈추고, 같은 화면에 def.live(S) 가 이벤트를 단다 */
    live() {
      this.stop();
      this.render();
      this.p.remove();
      this.root.classList.add('live');
      if (this.def.live) this._off = this.def.live(this) || null;
    }

    /* 직접 조작용: 누르면 fn(el, i, e) */
    onTap(s, fn) {
      this.qa(s).forEach((el, i) => {
        el.style.cursor = 'pointer';
        el.addEventListener('click', e => { e.stopPropagation(); fn(el, i, e); });
      });
    }
    /* 직접 조작용: 누르는 동안 pressed 클래스 */
    pressable(s) {
      this.qa(s).forEach(el => {
        el.style.cursor = 'pointer';
        el.addEventListener('pointerdown', () => el.classList.add('pressed'));
        ['pointerup', 'pointerleave', 'pointercancel'].forEach(t => el.addEventListener(t, () => el.classList.remove('pressed')));
      });
    }
    /* 직접 조작용: 마우스를 올린 동안 cls 클래스 */
    hoverable(s, cls) {
      this.qa(s).forEach(el => {
        el.addEventListener('pointerenter', () => el.classList.add(cls || 'on'));
        el.addEventListener('pointerleave', () => el.classList.remove(cls || 'on'));
      });
    }
    /* 직접 조작용: 휠이나 끌기로 세로 값 바꾸기. fn(dy) */
    scrollable(s, fn) {
      const el = this.q(s);
      el.style.touchAction = 'none';
      this.wheel(el, e => fn(e.deltaY * .4));
      let last = 0;
      this.grab(el, (x, y, ph) => { if (ph !== 'down') fn(last - y); last = y; });
    }

    /* 직접 조작용: 휠. 예시 화면이 실제로 바뀔 때만 페이지 스크롤을 막는다 (끝에 닿으면 페이지가 스크롤된다) */
    wheel(s, fn) {
      const el = this.q(s);
      el.addEventListener('wheel', e => {
        const before = this.root.innerHTML;
        fn(e);
        if (this.root.innerHTML !== before) e.preventDefault();
      }, { passive: false });
    }

    /* 직접 조작용: 예시 속 가짜 입력칸(box)에 진짜 입력칸을 넣는다. tx 자리를 바꾸고, .ph 는 placeholder 로 옮긴다 */
    input(box, tx, o) {
      o = o || {};
      box = this.q(box);
      const old = tx ? box.querySelector(tx) : null;
      const inp = document.createElement(o.area ? 'textarea' : 'input');
      inp.className = 'lv-in';
      if (o.type) inp.type = o.type;
      inp.value = old ? old.textContent.replace(/●/g, '') : '';
      const ph = box.querySelector('.ph');
      if (ph) { inp.placeholder = ph.textContent; ph.remove(); }
      if (o.ph) inp.placeholder = o.ph;
      if (old) old.replaceWith(inp); else box.insertBefore(inp, box.firstChild && box.firstChild.nodeType === 1 && box.firstChild.matches('.ic') ? box.firstChild.nextSibling : box.firstChild);
      box.style.cursor = 'text';
      box.addEventListener('click', () => inp.focus());
      inp.addEventListener('focus', () => box.classList.add(o.cls || 'on'));
      inp.addEventListener('blur', () => { if (!o.keep) box.classList.remove(o.cls || 'on'); if (o.blur) o.blur(inp.value, inp); });
      if (o.on) inp.addEventListener('input', () => o.on(inp.value, inp));
      if (o.enter) inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); o.enter(inp.value, inp); } });
      return inp;
    }

    /* el 을 누른 채 움직이는 동안 fn(x, y, phase) 를 부른다. x, y 는 root 기준 좌표 */
    grab(el, fn) {
      el = this.q(el);
      const at = e => { const R = this.root.getBoundingClientRect(); return [e.clientX - R.left, e.clientY - R.top]; };
      el.addEventListener('pointerdown', e => {
        if (e.button) return;
        e.preventDefault();
        el.setPointerCapture(e.pointerId);
        fn(...at(e), 'down');
        const mv = ev => fn(...at(ev), 'move');
        const up = ev => {
          el.removeEventListener('pointermove', mv);
          el.removeEventListener('pointerup', up);
          el.removeEventListener('pointercancel', up);
          fn(...at(ev), 'up');
        };
        el.addEventListener('pointermove', mv);
        el.addEventListener('pointerup', up);
        el.addEventListener('pointercancel', up);
      });
    }

    async _loop(my) {
      while (this.tok === my) {
        this.render();
        try {
          await this.w(350);
          await this.def.play(this);
          await this.w(this.def.rest == null ? 1100 : this.def.rest);
        } catch (e) {
          if (e !== STOP) console.error('[demo]', this.def.id, e);
          return;
        }
      }
    }

    render() {
      const d = this.def;
      this.host.innerHTML = '<div class="dm d-' + d.id + (d.cls ? ' ' + d.cls : '') + '">' + d.html + '</div>';
      this.root = this.host.firstChild;
      const p = document.createElement('div');
      p.className = 'ptr ' + (d.mouse ? 'mouse' : 'finger');
      p.innerHTML = d.mouse
        ? '<svg viewBox="0 0 24 24"><path d="M5 3l14 7.5-6.2 1.6L10 18z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>'
        : '';
      this.root.appendChild(p);
      this.p = p;
      const r = this.root.getBoundingClientRect();
      this._px = r.width * .78;
      this._py = r.height + 30;
      this._setPtr(this._px, this._py);
      if (d.init) d.init(this);
    }

    /* ---------- 기본 도구 ---------- */
    /* 빨리 돌리기: 기다림 없이 시간만 더한다. at 을 넘으면 그 자리에서 멈춘다 */
    _ffw(ms) {
      const f = this._ff;
      if (this.tok !== f.my) return Promise.reject(STOP);
      if (f.t + ms > f.at) { f.t = f.at; return Promise.reject(STOP); }
      f.log.push([f.t, ms]);
      f.t += ms;
      return Promise.resolve();
    }
    w(ms) {
      if (this._ff) return this._ffw(ms);
      const my = this.tok;
      return new Promise((res, rej) => setTimeout(() => (this.tok === my ? res() : rej(STOP)), ms));
    }
    q(s) { return typeof s === 'string' ? this.root.querySelector(s) : s; }
    qa(s) { return typeof s === 'string' ? Array.from(this.root.querySelectorAll(s)) : [s]; }
    on(s, c) { this.qa(s).forEach(e => e.classList.add(c || 'on')); }
    off(s, c) { this.qa(s).forEach(e => e.classList.remove(c || 'on')); }
    tg(s, c) { this.qa(s).forEach(e => e.classList.toggle(c || 'on')); }
    txt(s, t) { const e = this.q(s); if (e) e.textContent = t; }
    css(s, o) { this.qa(s).forEach(e => Object.assign(e.style, o)); }
    attr(s, k, v) { this.qa(s).forEach(e => e.setAttribute(k, v)); }

    /* 표시 막대(밑줄, 하이라이트)를 대상 요소 위치로 옮긴다. 둘은 같은 offsetParent 안에 있어야 한다. */
    place(ind, target, o) {
      o = o || {};
      const a = this.q(target), i = this.q(ind);
      if (o.instant) i.style.transition = 'none';
      if (o.v) { i.style.top = a.offsetTop + 'px'; i.style.height = a.offsetHeight + 'px'; }
      if (!o.v || o.both) { i.style.left = a.offsetLeft + 'px'; i.style.width = a.offsetWidth + 'px'; }
      if (o.instant) { void i.offsetWidth; i.style.transition = ''; }
    }

    anim(dur, fn, ease) {
      const f = EASE[ease || 'io'] || ease;
      const my = this.tok;
      const ff = this._ff;
      if (ff) {
        if (this.tok !== ff.my) return Promise.reject(STOP);
        const t = ff.t + dur > ff.at ? (ff.at - ff.t) / dur : 1;
        fn(f(t), t);
        if (t < 1) { ff.t = ff.at; return Promise.reject(STOP); }
        ff.t += dur;
        return Promise.resolve();
      }
      return new Promise((res, rej) => {
        const t0 = performance.now();
        const step = now => {
          if (this.tok !== my) return rej(STOP);
          const t = Math.min(1, (now - t0) / dur);
          fn(f(t), t);
          if (t < 1) requestAnimationFrame(step); else res();
        };
        requestAnimationFrame(step);
      });
    }

    /* ---------- 포인터(손가락/마우스) ---------- */
    pt(s, ax, ay) {
      const e = this.q(s);
      const r = e.getBoundingClientRect();
      const R = this.root.getBoundingClientRect();
      return {
        x: r.left - R.left + r.width * (ax == null ? .5 : ax),
        y: r.top - R.top + r.height * (ay == null ? .5 : ay),
      };
    }
    _setPtr(x, y) {
      this._px = x; this._py = y;
      this.p.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    }
    show() { this.p.classList.add('show'); }
    hide() { this.p.classList.remove('show'); }
    down(on) { this.p.classList.toggle('down', on !== false); }

    async toXY(x, y, d) {
      d = d == null ? 450 : d;
      this.show();
      const x0 = this._px, y0 = this._py;
      await this.anim(d, t => this._setPtr(x0 + (x - x0) * t, y0 + (y - y0) * t));
    }
    async to(s, o) {
      o = o || {};
      const p = this.pt(s, o.x, o.y);
      await this.toXY(p.x + (o.dx || 0), p.y + (o.dy || 0), o.d);
    }
    async tap(s, o) {
      o = o || {};
      if (s) await this.to(s, o);
      this.down();
      const e = s ? this.q(s) : null;
      if (e && !o.nopress) e.classList.add('pressed');
      await this.w(o.hold || 150);
      this.down(false);
      if (e) e.classList.remove('pressed');
      await this.w(90);
    }
    async click(s, o) { return this.tap(s, o); }

    /* 손가락을 누른 채 dx, dy 만큼 이동. fn(t) 로 함께 움직일 것을 처리 */
    async drag(dx, dy, d, fn, ease) {
      this.down();
      const x0 = this._px, y0 = this._py;
      await this.anim(d || 600, t => {
        this._setPtr(x0 + dx * t, y0 + dy * t);
        if (fn) fn(t);
      }, ease);
      await this.w(60);
      this.down(false);
    }

    async type(s, text, ms) {
      const e = this.q(s);
      for (const ch of text) {
        e.textContent += ch;
        await this.w(ms || 90);
      }
    }
  }

  window.Scene = Scene;
  window.DEMO_STOP = STOP;
})();
