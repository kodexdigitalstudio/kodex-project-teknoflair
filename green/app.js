/* TeknoFlair — app.js (vanilla, no dependencies) */
(function () {
  'use strict';
  var ICONS = {"zap":"<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\" />","arrow-right":"<path d=\"M5 12h14\" /><path d=\"m12 5 7 7-7 7\" />","layout-dashboard":"<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\" /><rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\" />","refresh-cw":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\" /><path d=\"M21 3v5h-5\" /><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\" /><path d=\"M8 16H3v5\" />","layers":"<path d=\"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z\" /><path d=\"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65\" /><path d=\"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65\" />","award":"<path d=\"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526\" /><circle cx=\"12\" cy=\"8\" r=\"6\" />","arrow-up-right":"<path d=\"M7 7h10v10\" /><path d=\"M7 17 17 7\" />","database":"<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\" /><path d=\"M3 5V19A9 3 0 0 0 21 19V5\" /><path d=\"M3 12A9 3 0 0 0 21 12\" />","arrow-down":"<path d=\"M12 5v14\" /><path d=\"m19 12-7 7-7-7\" />","shopping-bag":"<path d=\"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z\" /><path d=\"M3 6h18\" /><path d=\"M16 10a4 4 0 0 1-8 0\" />","user-check":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><circle cx=\"9\" cy=\"7\" r=\"4\" /><polyline points=\"16 11 18 13 22 9\" />","check":"<path d=\"M20 6 9 17l-5-5\" />","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><circle cx=\"9\" cy=\"7\" r=\"4\" /><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /><path d=\"M16 3.13a4 4 0 0 1 0 7.75\" />","trending-up":"<polyline points=\"22 7 13.5 15.5 8.5 10.5 2 17\" /><polyline points=\"16 7 22 7 22 13\" />","puzzle":"<path d=\"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z\" />","shopping-cart":"<circle cx=\"8\" cy=\"21\" r=\"1\" /><circle cx=\"19\" cy=\"21\" r=\"1\" /><path d=\"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12\" />","rocket":"<path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z\" /><path d=\"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z\" /><path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0\" /><path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\" />","arrow-up":"<path d=\"m5 12 7-7 7 7\" /><path d=\"M12 19V5\" />","git-branch":"<line x1=\"6\" x2=\"6\" y1=\"3\" y2=\"15\" /><circle cx=\"18\" cy=\"6\" r=\"3\" /><circle cx=\"6\" cy=\"18\" r=\"3\" /><path d=\"M18 9a9 9 0 0 1-9 9\" />","repeat":"<path d=\"m17 2 4 4-4 4\" /><path d=\"M3 11v-1a4 4 0 0 1 4-4h14\" /><path d=\"m7 22-4-4 4-4\" /><path d=\"M21 13v1a4 4 0 0 1-4 4H3\" />","wrench":"<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\" />","x":"<path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" />","graduation-cap":"<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /><path d=\"M22 10v6\" /><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />","shield-check":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /><path d=\"m9 12 2 2 4-4\" />","lock":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /><path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />","menu":"<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\" /><line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\" /><line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\" />"};
  var FEED_TPL = "<div style=\"display:flex;align-items:center;gap:10px;height:50px;padding:0 9px;border-radius:12px;background:#fff;box-shadow:var(--shadow-hairline)\" data-feed-item>\n                      <span style=\"width:32px;height:32px;flex:none;border-radius:10px;background:${bg};color:${fg};display:flex;align-items:center;justify-content:center\">${icon}</span>\n                      <div style=\"flex:1;min-width:0\"><div style=\"font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">${title}</div><div style=\"font-size:11px;color:var(--fg-3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis\">${meta}</div></div>\n                      <span style=\"font-size:10.5px;color:var(--fg-3);white-space:nowrap\">${time}</span>\n                    </div>";
  var svg = function (n, s) { return '<svg class="i" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || '') + '</svg>'; };

  class DCLogic {
    constructor() { this.props = {}; this.state = {}; }
    setState(u) {
      var prev = Object.assign({}, this.state);
      Object.assign(this.state, typeof u === 'function' ? u(this.state) : u);
      this.apply(prev);
      if (this.componentDidUpdate) this.componentDidUpdate(this.props, prev);
    }
  }
  var React = { createRef: function () { return { current: null }; } };

  class Component extends DCLogic {
    state = { wide: true, narrow: false };
    headerRef = React.createRef();
    marqueeRef = React.createRef();
    progRef = React.createRef();
    dashRef = React.createRef();
    lineRef = React.createRef();
    areaRef = React.createRef();
    nowRef = React.createRef();
    feedRef = React.createRef();
    barRef = React.createRef();
    pillRef = React.createRef();
    stdRef = React.createRef();
    wLineRef = React.createRef();
    wAreaRef = React.createRef();
    wPtRef = React.createRef();
    wTipRef = React.createRef();
    wGlowRef = React.createRef();
    stdBgRef = React.createRef();
    footRef = React.createRef();
    footBgRef = React.createRef();
    stdInnerRef = React.createRef();
    stdLineRef = React.createRef();
    stdCountRef = React.createRef();
    navRef = React.createRef();
    ctaRef = React.createRef();
    menuBtnRef = React.createRef();
  
    componentDidMount() {
      this.heroIntro();
      this.inks = [...document.querySelectorAll('[data-ink] path')];
      this.inks.forEach(p => { p.setAttribute('pathLength', '1'); p.style.strokeDasharray = '1'; p.style.strokeDashoffset = '1'; });
      this.inkIO = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return; const p = e.target.querySelector('path');
        if (p) { p.style.transition = 'stroke-dashoffset 1.1s cubic-bezier(.65,0,.35,1) .75s'; p.style.strokeDashoffset = '0'; }
        this.inkIO.unobserve(e.target);
      }), { rootMargin: '0px 0px -10% 0px' });
      document.querySelectorAll('[data-ink]').forEach(s => this.inkIO.observe(s));
      this.inkPrint = () => this.inks.forEach(p => { p.style.transition = 'none'; p.style.strokeDashoffset = '0'; });
      window.addEventListener('beforeprint', this.inkPrint);
      this.onResize = () => {
        const w = window.innerWidth >= 900, n = window.innerWidth < 640, c = window.innerWidth < 1180 || window.innerHeight < 760;
        const d = this.dashRef.current; let px = null;
        if (d && window.innerWidth >= 900) px = Math.round((document.documentElement.clientWidth - d.getBoundingClientRect().left) / 0.68);
        const sp = window.innerWidth >= 1100 && window.innerHeight >= 680; if (sp !== this.state.stdPin) this.setState({ stdPin: sp });
        const vw = window.innerWidth, sn = vw >= 1100, ss = vw >= 1320;
        if (sn !== this.state.showNav || ss !== this.state.showStatus || w !== this.state.wide || n !== this.state.narrow || c !== this.state.compact || (px && Math.abs(px - (this.state.dashPx || 0)) > 2)) this.setState({ wide: w, narrow: n, compact: c, dashPx: px, showNav: sn, showStatus: ss });
      };
      this.onResize();
      window.addEventListener('resize', this.onResize);
      this.ro = new ResizeObserver(() => { this.bumpGeo(); this.onResize(); });
      window.addEventListener('resize', () => this.bumpGeo());
      this.geoT = setInterval(() => this.bumpGeo(), 1500);
      this.bumpGeo();
      this.ro.observe(document.documentElement);
      this.initLenis();
      this.onClick = e => {
        const a = e.target.closest && e.target.closest('a[href^="#"]');
        if (this.state.menuOpen && !(this.headerRef.current && this.headerRef.current.contains(e.target))) this.setState({ menuOpen: false });
        if (a && this.state.menuOpen) this.setState({ menuOpen: false });
        if (!a) return;
        const id = a.getAttribute('href');
        if (id.length < 2 || !document.querySelector(id)) return;
        e.preventDefault(); this.goTo(id);
      };
      document.addEventListener('click', this.onClick);
      this.lastY = window.scrollY; this.mx = 0; this.navIdx = -1; this.liveBars = [];
      this.initSeries();
      this.ft = setInterval(() => { if (!document.hidden) this.setState(s => ({ feedIdx: (s.feedIdx || 0) + 1 })); }, 2600);
      const loop = t => { this.raf = requestAnimationFrame(loop); this.tick(t); };
      this.raf = requestAnimationFrame(loop);
      setTimeout(() => {
        const q = sel => [...document.querySelectorAll(sel)];
        this.floats = q('[data-float]'); this.roams = q('[data-roam]'); this.drifts = q('[data-drift]');
        this.navItems = q('[data-nav]'); this.pulses = q('[data-pulse]');
        this.spins = q('[data-spin]'); this.breaths = q('[data-breath]');
        this.liveEls = q('[data-live]'); this.meters = q('[data-meter]'); this.steps = q('[data-step]'); this.stepLines = q('[data-step-line]'); this.stepLabel = document.querySelector('[data-step-label]'); this.sessEl = document.querySelector('[data-sessions]');
        this.setupReveal(); this.setupCounters(); this.setupGfx();
      }, 60);
    }
  
    componentDidUpdate(prev, prevState) {
      if (prevState && prevState.feedIdx !== this.state.feedIdx && this.feedRef.current) {
        const el = this.feedRef.current, ease = 'cubic-bezier(.22,1,.36,1)';
        el.animate([{ transform: 'translateY(-56px)' }, { transform: 'none' }], { duration: 700, easing: ease });
        if (el.firstElementChild) el.firstElementChild.animate([{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 700, easing: ease });
      }
      if (prevState && (prevState.wide !== this.state.wide || prevState.narrow !== this.state.narrow) || prev.heroLayout !== this.props.heroLayout) requestAnimationFrame(() => this.onResize && this.onResize());
      if (prev.smoothScroll !== this.props.smoothScroll) {
        if (this.props.smoothScroll === false) { this.lenis && this.lenis.destroy(); this.lenis = null; }
        else this.initLenis();
      }
    }
  
    componentWillUnmount() {
      this.inkIO && this.inkIO.disconnect(); window.removeEventListener('beforeprint', this.inkPrint);
      cancelAnimationFrame(this.raf); clearInterval(this.lt); clearInterval(this.ft); clearTimeout(this.rt); this.ro && this.ro.disconnect();
      window.removeEventListener('resize', this.onResize);
      window.removeEventListener('beforeprint', this.showAll);
      document.removeEventListener('click', this.onClick);
      [this.io, this.cio, this.gio, this.wio].forEach(o => o && o.disconnect());
      this.lenis && this.lenis.destroy();
    }
  
    goTo(id) {
      const t = document.querySelector(id);
      if (!t) return;
      const top = id === '#top' ? 0 : t;
      if (this.lenis) this.lenis.scrollTo(top, { offset: -90, duration: 1.4 });
      else window.scrollTo({ top: id === '#top' ? 0 : t.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' });
    }
  
    bumpGeo() { this.geoV = (this.geoV || 0) + 1; this.docH = document.documentElement.scrollHeight; this.mHalf = 0; }

    geoOf(el) {
      if (!this.geo) this.geo = new Map();
      let g = this.geo.get(el);
      if (!g || g.v !== this.geoV) { const r = el.getBoundingClientRect(); g = { v: this.geoV, top: r.top + window.scrollY, h: r.height, w: r.width }; this.geo.set(el, g); }
      const y = this.curY ?? window.scrollY;
      return { top: g.top - y, bottom: g.top + g.h - y, height: g.h, width: g.w };
    }

    isVis(el) { if (!el) return false; const r = this.geoOf(el); return r.bottom > -120 && r.top < window.innerHeight + 120; }

    heroIntro() {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const E = 'cubic-bezier(.65,0,.35,1)', O = 'cubic-bezier(.22,1,.36,1)';
      const big = document.querySelector('.hero-78');
      if (big && big.animate) big.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }], { duration: 1900, delay: 700, easing: E, fill: 'backwards' });
      document.querySelectorAll('.hero-69').forEach((s, i) => s.animate && s.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }], { duration: 1200, delay: 900 + i * 140, easing: E, fill: 'backwards' }));
      const dot = document.querySelector('.hero-79'), tip = document.querySelector('.hero-80');
      if (dot && dot.animate) dot.animate([{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 520, delay: 2450, easing: O, fill: 'backwards' });
      if (tip && tip.animate) tip.animate([{ opacity: 0, transform: 'translateX(-14px)' }, { opacity: 1, transform: 'none' }], { duration: 620, delay: 2550, easing: O, fill: 'backwards' });
    }

    initLenis() {
      if (this.lenis || this.props.smoothScroll === false) return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches || matchMedia('(pointer: coarse)').matches) return;
      const root = document.documentElement;
      root.style.scrollBehavior = 'auto';
      const maxY = () => root.scrollHeight - innerHeight;
      const clamp = v => Math.max(0, Math.min(maxY(), v));
      const L = { cur: scrollY, target: scrollY, anim: null, self: false, smooth: 2.6, wheelMult: 1.15, last: null };
      const canScroll = (el, dy) => {
        for (; el && el !== document.body && el !== root; el = el.parentElement) {
          const cs = getComputedStyle(el);
          if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight) {
            if (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
          }
        }
        return false;
      };
      const onWheel = e => {
        if (e.ctrlKey || canScroll(e.target, e.deltaY)) return;
        e.preventDefault();
        const k = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1;
        L.anim = null;
        let dy = e.deltaY * k * L.wheelMult;
        dy = Math.sign(dy) * Math.min(Math.abs(dy), innerHeight * 0.6);
        L.target = clamp(L.target + dy);
      };
      const onScroll = () => {
        if (L.self) { L.self = false; return; }
        if (!L.anim && Math.abs(L.target - L.cur) < 1) { L.cur = L.target = scrollY; }
      };
      const onKey = () => { L.anim = null; L.cur = L.target = scrollY; };
      addEventListener('wheel', onWheel, { passive: false });
      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('keydown', onKey);
      addEventListener('pointerdown', onKey);
      L.raf = t => {
        const dt = L.last == null ? 1 / 60 : Math.min(0.05, (t - L.last) / 1000);
        L.last = t;
        if (L.anim) {
          const a = L.anim; if (a.t0 == null) a.t0 = t;
          const p = Math.min(1, (t - a.t0) / a.dur), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
          L.target = L.cur = a.from + (a.to - a.from) * e;
          if (p === 1) L.anim = null;
        } else {
          const d = L.target - L.cur;
          if (Math.abs(d) < 0.3) { if (d === 0) return; L.cur = L.target; }
          else L.cur += d * (1 - Math.exp(-L.smooth * dt));
        }
        L.self = true;
        scrollTo(0, L.cur);
      };
      L.scrollTo = (target, o = {}) => {
        let y = typeof target === 'number' ? target : target.getBoundingClientRect().top + scrollY + (o.offset || 0);
        y = clamp(y);
        L.anim = { from: scrollY, to: y, dur: Math.max(1.6, o.duration || 0) * 1000, t0: null };
        L.cur = scrollY;
      };
      L.destroy = () => {
        removeEventListener('wheel', onWheel); removeEventListener('scroll', onScroll);
        removeEventListener('keydown', onKey); removeEventListener('pointerdown', onKey);
      };
      this.lenis = L;
    }
  
    splitWords(el) {
      el.dataset.split = '1';
      const walk = node => [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          if (!n.textContent.trim()) return;
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(p => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            const o = document.createElement('span');
            o.style.cssText = 'display:inline-block; overflow:hidden; vertical-align:top; padding:0 .08em .24em; margin:0 -.08em -.24em';
            const i = document.createElement('span');
            i.style.cssText = 'display:inline-block; transform:translate3d(0,110%,0) rotate(4deg); transform-origin:0 100%';
            i.setAttribute('data-w', ''); i.textContent = p;
            o.appendChild(i); frag.appendChild(o);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR' && !n.hasAttribute('data-w')) walk(n);
      });
      try { walk(el); } catch (e) {}
    }
  
    playWords(el) {
      if (el.dataset.done) return; el.dataset.done = '1';
      const d = +(el.dataset.delay || 0);
      el.querySelectorAll('[data-w]').forEach((w, i) => {
        w.style.transition = 'transform 1.1s cubic-bezier(.22,1,.36,1) ' + (d + i * 70) + 'ms';
        w.style.transform = 'none';
      });
    }
  
    setupReveal() {
      const mode = this.props.revealStyle ?? 'Rise';
      if (mode === 'Off') return;
      const ease = 'cubic-bezier(.22,1,.36,1)';
      const els = [...document.querySelectorAll('[data-reveal]')];
      const words = [...document.querySelectorAll('[data-words]')];
      const show = el => { el.style.opacity = '1'; el.style.transform = 'none'; el.style.filter = 'none'; };
      this.showAll = () => { els.forEach(show); words.forEach(w => this.playWords(w)); };
      els.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = el.dataset.from === 'right' ? 'translate3d(80px,0,0)' : 'translate3d(0,32px,0)';
        if (mode === 'Rise + blur') el.style.filter = 'blur(6px)';
      });
      words.forEach(w => this.splitWords(w));
      this.io = new IntersectionObserver(entries => entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target, d = +(el.dataset.delay || 0);
        el.style.transition = `opacity .9s ${ease} ${d}ms, transform 1.1s ${ease} ${d}ms, filter .9s ${ease} ${d}ms`;
        show(el);
        this.io.unobserve(el);
      }), { rootMargin: '0px 0px -6% 0px', threshold: 0.01 });
      els.forEach(el => this.io.observe(el));
      this.wio = new IntersectionObserver(entries => entries.forEach(en => {
        if (!en.isIntersecting) return;
        this.playWords(en.target); this.wio.unobserve(en.target);
      }), { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
      words.forEach(w => this.wio.observe(w));
      this.rt = setTimeout(() => {
        els.forEach(el => { if (el.style.opacity === '0' && el.getBoundingClientRect().top < window.innerHeight) { el.style.transition = 'opacity .6s, transform .6s, filter .6s'; show(el); } });
        words.forEach(w => { if (w.getBoundingClientRect().top < window.innerHeight) this.playWords(w); });
      }, 2500);
      window.addEventListener('beforeprint', this.showAll);
    }
  
    setupGfx() {
      const roots = [...document.querySelectorAll('[data-gfx]')];
      roots.forEach(root => {
        root.querySelectorAll('[data-draw]').forEach(p => { try { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; } catch (e) {} });
        root.querySelectorAll('[data-fade]').forEach(e => { e.style.opacity = '0'; });
        root.querySelectorAll('[data-bar]').forEach(e => { e.style.height = '0%'; });
        root.querySelectorAll('[data-grow]').forEach(e => { e.dataset.to = e.style.width; e.style.width = '0%'; });
      });
      const ease = 'cubic-bezier(.22,1,.36,1)';
      const play = root => {
        root.querySelectorAll('[data-draw]').forEach(p => { p.style.transition = `stroke-dashoffset 2s ${ease} 500ms`; p.style.strokeDashoffset = '0'; });
        root.querySelectorAll('[data-fade]').forEach(e => { e.style.transition = 'opacity 1s ease 1400ms'; e.style.opacity = '1'; });
        root.querySelectorAll('[data-ring]').forEach((c, i) => { c.style.transition = `stroke-dashoffset 1.8s ${ease} ${600 + i * 200}ms`; c.style.strokeDashoffset = c.dataset.ring; });
        root.querySelectorAll('[data-grow]').forEach((e, i) => { e.style.transitionDelay = (700 + i * 120) + 'ms'; e.style.width = e.dataset.to; });
        const bars = [...root.querySelectorAll('[data-bar]')];
        bars.forEach((e, i) => { e.style.transition = `height 1s ${ease} ${700 + i * 70}ms`; e.style.height = e.dataset.bar + '%'; });
        setTimeout(() => { bars.forEach(e => { e.style.transition = 'none'; }); this.liveBars.push(...bars); }, 700 + bars.length * 70 + 1100);
      };
      this.gio = new IntersectionObserver(entries => entries.forEach(en => {
        if (!en.isIntersecting) return;
        play(en.target); this.gio.unobserve(en.target);
      }), { threshold: 0.2 });
      roots.forEach(r => this.gio.observe(r));
    }
  
    setupCounters() {
      const els = [...document.querySelectorAll('[data-count]')];
      this.cio = new IntersectionObserver(entries => entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target, to = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length;
        const start = performance.now() + 450, dur = 1800;
        const step = now => {
          const p = Math.min(1, Math.max(0, (now - start) / dur));
          const e = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
          el.textContent = (to * e).toFixed(dec);
          if (p < 1) requestAnimationFrame(step);
        };
        el.textContent = (0).toFixed(dec);
        requestAnimationFrame(step);
        this.cio.unobserve(el);
      }), { threshold: 0.5 });
      els.forEach(el => this.cio.observe(el));
    }
  
    tick(t) {
      if (this.lenis) this.lenis.raf(t);
      const y = window.scrollY, s = t / 1000;
      this.curY = y;
      const heroOn = this.isVis(this.heroEl || (this.heroEl = document.getElementById('top')));
      const compact = y > 140, navOn = this.state.showNav ?? true, key = compact + '|' + navOn;
      if (key !== this.hdrKey) {
        this.hdrKey = key;
        const b = this.barRef.current, nv = this.navRef.current, ct = this.ctaRef.current, mb = this.menuBtnRef.current;
        if (b) {
          b.style.maxWidth = '1280px';
          b.style.height = compact ? '66px' : '72px';
          b.style.padding = compact ? '0 10px 0 24px' : '0';
          b.style.transform = compact ? 'translateY(14px)' : 'none';
          b.style.background = compact ? 'rgba(255,255,255,.86)' : 'rgba(255,255,255,0)';
          b.style.backdropFilter = b.style.webkitBackdropFilter = compact ? 'saturate(170%) blur(18px)' : 'none';
          b.style.boxShadow = compact ? '0 18px 40px -18px rgba(0,0,0,0.112), inset 0 0 0 1px rgba(0,0,0,0.024)' : 'none';
        }
        const hide = (el, off) => { if (!el) return; el.style.opacity = off ? '0' : '1'; el.style.pointerEvents = off ? 'none' : ''; el.style.transform = off ? 'translateY(-6px) scale(.96)' : 'none'; };
        hide(nv, compact); hide(ct, compact || !navOn);
        if (mb) { const on = compact || !navOn; mb.style.opacity = on ? '1' : '0'; mb.style.pointerEvents = on ? 'auto' : 'none'; mb.style.transform = on ? 'translateY(-50%) scale(1)' : 'translateY(-50%) scale(.9)'; }
        if (!compact && navOn && this.state.menuOpen) this.setState({ menuOpen: false });
      }
      if (!this.navLinks || !this.navLinks.length || !this.navLinks[0].isConnected) this.navLinks = [...document.querySelectorAll('[data-navlink]')];
      if (this.navLinks.length && y !== this.spyY) {
        this.spyY = y;
        let act = this.navLinks[0].dataset.navlink, best = -Infinity;
        this.navLinks.forEach(l => { const t = document.querySelector(l.dataset.navlink); if (!t) return; const top = this.geoOf(t).top; if (top < window.innerHeight * 0.4 && top > best) { best = top; act = l.dataset.navlink; } });
        if (act !== this.navAct) { this.navAct = act; this.navLinks.forEach(l => { const on = l.dataset.navlink === act; l.style.background = on ? 'var(--forest)' : 'transparent'; l.style.color = on ? '#fff' : 'var(--fg-1)'; }); }
      }
      this.lastY = y;
      const pr = this.progRef.current;
      if (pr) { const max = (this.docH || document.documentElement.scrollHeight) - window.innerHeight; pr.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0).toFixed(4) + ')'; }
      (this.floats || []).forEach((el, i) => {
        const a = parseFloat(el.dataset.float) || 5;
        el.style.transform = `translate3d(0,${(Math.sin(s * 0.9 + i * 1.7) * a).toFixed(2)}px,0)`;
      });
      (this.roams || []).forEach((el, i) => {
        const a = parseFloat(el.dataset.roam) || 12;
        el.style.transform = `translate3d(${(Math.sin(s * 0.55 + i * 2.1) * a).toFixed(2)}px,${(Math.cos(s * 0.8 + i * 1.3) * a * 0.55).toFixed(2)}px,0)`;
      });
      (this.drifts || []).forEach((el, i) => {
        el.style.transform = `translate3d(${(Math.sin(s * 0.18 + i) * 4).toFixed(3)}%,${(Math.cos(s * 0.14 + i) * 2.5).toFixed(3)}%,0) scale(${(1.04 + Math.sin(s * 0.22) * 0.03).toFixed(4)})`;
      });
      if (heroOn) this.liveBars.forEach((el, i) => {
        const b = +el.dataset.bar;
        el.style.height = Math.max(8, Math.min(96, b * (1 + 0.16 * Math.sin(s * 1.6 + i * 0.9)))).toFixed(1) + '%';
      });
      if (heroOn) (this.pulses || []).forEach(el => {
        const p = (t % 1800) / 1800;
        el.style.boxShadow = `0 0 0 ${(p * 12).toFixed(1)}px rgba(47,107,74,${(0.4 * (1 - p)).toFixed(3)})`;
      });
      if (heroOn && this.navItems && this.navItems.length) {
        const idx = Math.floor(t / 2400) % this.navItems.length;
        if (idx !== this.navIdx) {
          this.navIdx = idx;
          this.navItems.forEach((n, i) => {
            const on = i === idx;
            n.style.background = on ? 'rgba(255,255,255,.1)' : 'transparent';
            n.style.color = on ? '#fff' : 'rgba(255,255,255,.6)';
          });
        }
      }
      if (heroOn) this.tickDash(t);
      this.tickStd();
      this.tickFoot();
      (this.spins || []).forEach(el => { el.style.transform = 'rotate(' + (s * (+el.dataset.spin)).toFixed(2) + 'deg)'; });
      (this.breaths || []).forEach((el, i) => { const w = Math.sin(s * 1.2 + i); el.style.transform = 'scale(' + (1 + w * .06).toFixed(4) + ')'; el.style.opacity = (.8 + w * .2).toFixed(3); });
      if (this.isVis(this.workEl || (this.workEl = document.getElementById('work')))) this.tickWork(s);
      const m = this.marqueeRef.current;
      if (m && this.isVis(m)) {
        this.mx -= 0.4;
        const half = this.mHalf || (this.mHalf = m.scrollWidth / 2);
        if (half && -this.mx >= half) this.mx += half;
        m.style.transform = `translate3d(${this.mx.toFixed(2)}px,0,0)`;
      }
    }
  
    initSeries() {
      this.series = []; let v = .45;
      for (let i = 0; i < 36; i++) { v = this.nextVal(v); this.series.push(v); }
      this.lastShift = performance.now();
    }
  
    nextVal(v) {
      let n = v + (Math.random() - .5) * .14 + (.55 - v) * .1;
      if (Math.random() < .06) n += .26;
      return Math.max(.12, Math.min(.9, n));
    }
  
    smooth(pts) {
      let d = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
        d += ' C' + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + ' ' + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) + ' ' + (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + ' ' + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) + ' ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);
      }
      return d;
    }
  
    tickWork(s) {
      const L = this.wLineRef.current, A = this.wAreaRef.current;
      if (!L) return;
      const now = performance.now();
      if (!this.wStart) { if (L.style.strokeDasharray && parseFloat(L.style.strokeDashoffset) === 0) this.wStart = now + 2600; return; }
      if (now < this.wStart) return;
      if (!this.wFree) { this.wFree = true; L.style.transition = 'none'; L.style.strokeDasharray = 'none'; }
      const k = Math.min(1, (now - this.wStart) / 1600), xs = [0, 40, 80, 120, 160, 200, 240, 280, 300], ys = [132, 126, 114, 100, 88, 54, 50, 36, 28];
      const pts = xs.map((x, i) => [x, ys[i] + Math.sin(s * 1.1 + i * .85) * 6 * k]);
      const d = this.smooth(pts);
      L.setAttribute('d', d); if (A) A.setAttribute('d', d + ' L300 160 L0 160 Z');
      const top = (pts[5][1] / 160 * 100).toFixed(2) + '%';
      [this.wPtRef, this.wTipRef, this.wGlowRef].forEach(r => { if (r.current) r.current.style.top = top; });
    }
  
    tickFoot() {
      const ft = this.footRef.current, bg = this.footBgRef.current; if (!ft || !bg) return;
      const r = this.geoOf(ft), vh = window.innerHeight;
      if (r.top > vh * 1.3) return;
      const t = Math.max(0, Math.min(1, (vh - r.top) / (vh * .75)));
      this.fE = this.fE == null ? t : this.fE + (t - this.fE) * .12;
      const o = 1 - Math.pow(1 - this.fE, 3), K = Math.min(r.width * .12, 160);
      const k = ((1 - o) * K).toFixed(1);
      const cp = 'inset(0 round 50% 50% 0 0 / ' + k + 'px ' + k + 'px 0px 0px)';
      if (cp !== this.footCp) { this.footCp = cp; bg.style.clipPath = bg.style.webkitClipPath = cp; }
    }
  
    tickStd() {
      const sec = this.stdRef.current, bg = this.stdBgRef.current;
      if (!sec || !bg) return;
      const r = this.geoOf(sec), vh = window.innerHeight;
      const c = v => Math.max(0, Math.min(1, v));
      const tE = c((vh - r.top) / (vh * .85)), tX = c((vh * .9 - r.bottom) / (vh * .9));
      if (this.sE == null) { this.sE = tE; this.sX = tX; }
      this.sE += (tE - this.sE) * .12; this.sX += (tX - this.sX) * .12;
      if (r.top > vh * 1.2 || r.bottom < -vh * .2) return;
      const K = Math.min(r.width * .16, 240), out = x => 1 - Math.pow(1 - x, 3);
      const kt = ((1 - out(this.sE)) * K).toFixed(1), kb = (out(this.sX) * K).toFixed(1);
      const cp = 'inset(0 round 50% 50% 50% 50% / ' + kt + 'px ' + kt + 'px ' + kb + 'px ' + kb + 'px)';
      if (cp !== this.stdCp) { this.stdCp = cp; bg.style.clipPath = bg.style.webkitClipPath = cp; }
      const rm = this.rm && this.rm.line.isConnected ? this.rm : (this.rm = this.initRm(sec));
      if (!rm) return;
      const rr = this.geoOf(rm.box || (rm.box = rm.line.closest('[data-rm]')));
      const p = c((vh * .85 - rr.top) / (vh * .6));
      if (rm.p == null) rm.p = p;
      rm.p += (p - rm.p) * .1;
      const q = Math.abs(rm.p - p) < .0005 ? p : rm.p;
      const off = (1 - q).toFixed(4);
      if (off !== rm.off) {
        rm.off = off;
        rm.line.style.strokeDashoffset = off;
        rm.steps.forEach((st, i) => st.classList.toggle('on', q >= rm.fr[i] - .008));
      }
    }

    initRm(sec) {
      const line = sec.querySelector('[data-rm-line]');
      if (!line) return null;
      const rm = { line, steps: [...sec.querySelectorAll('[data-rm-step]')], L: 0, fr: [.22, .55, .8] };
      try {
        rm.L = line.getTotalLength();
        rm.fr = [[200, 290], [600, 200], [900, 70]].map(([x, y]) => {
          let best = 0, bd = 1e12;
          for (let s = 0; s <= 600; s++) { const pt = line.getPointAtLength(rm.L * s / 600), d = (pt.x - x) ** 2 + (pt.y - y) ** 2; if (d < bd) { bd = d; best = s / 600; } }
          return best;
        });
      } catch (e) {}
      return rm;
    }
  
    tickDash(t) {
      const s = this.series; if (!s) return;
      const now = performance.now(), IV = 900;
      if (now - this.lastShift >= IV) {
        s.shift(); s.push(this.nextVal(s[s.length - 1])); this.lastShift = now;
        if (this.sessEl) this.sessEl.textContent = Math.round(8200 + s[s.length - 2] * 11000).toLocaleString('en-US');
      }
      const p = Math.min(1, (now - this.lastShift) / IV), N = s.length, step = 400 / (N - 2);
      const pts = s.map((v, i) => [(i - p) * step, 152 - v * 128]);
      const L = this.lineRef.current, A = this.areaRef.current;
      if (L) { const d = this.smooth(pts); L.setAttribute('d', d); if (A) A.setAttribute('d', d + ' L' + pts[N - 1][0].toFixed(1) + ' 160 L' + pts[0][0].toFixed(1) + ' 160 Z'); }
      const D = this.nowRef.current;
      if (D) { const a = pts[N - 2], b = pts[N - 1], f = (400 - a[0]) / (b[0] - a[0]); D.style.top = ((a[1] + (b[1] - a[1]) * f) / 160 * 100).toFixed(2) + '%'; }
      if (!this.lastLive || now - this.lastLive > 1400) {
        this.lastLive = now;
        (this.liveEls || []).forEach(el => { const v = Math.round(+el.dataset.live + (Math.random() * 2 - 1) * (+el.dataset.jit || 0)); el.textContent = v.toLocaleString('en-US'); });
        (this.meters || []).forEach(m => { m.style.width = Math.round(+m.dataset.meter + (Math.random() * 2 - 1) * 12) + '%'; });
      }
      if (this.steps && this.steps.length) {
        const st = Math.min(4, Math.floor(((now / 1000) % 7.2) / 1.2));
        if (st !== this.stage) {
          this.stage = st;
          this.steps.forEach((n, i) => {
            const done = i < st, act = i === st;
            n.style.background = done ? 'var(--orange)' : act ? 'rgba(255,121,81,.22)' : 'rgba(255,255,255,.14)';
            if (!act) n.style.boxShadow = 'none';
            const c = n.querySelector('[data-chk]'); if (c) c.style.opacity = done ? '1' : '0';
          });
          this.stepLines.forEach((l, i) => { l.style.width = i < st ? '100%' : '0%'; });
          if (this.stepLabel) this.stepLabel.textContent = ['Building…', 'Running tests…', 'Code review…', 'Deploying…', 'Live · zero downtime'][st];
        }
        const an = this.steps[this.stage];
        if (an) { const q = (now % 1200) / 1200; an.style.boxShadow = '0 0 0 2px var(--orange), 0 0 0 ' + (2 + q * 7).toFixed(1) + 'px rgba(255,121,81,' + (.45 * (1 - q)).toFixed(3) + ')'; }
      }
    }
  
    renderVals() {
      const { wide, narrow } = this.state;
      const split = wide && (this.props.heroLayout ?? 'Split') === 'Split';
      const line = ['M0 60 C20 56 35 58 50 54 C70 48 85 50 100 44 C120 36 135 38 150 28 C170 20 185 22 200 16', 'M0 52 C25 50 40 40 60 42 C80 44 95 30 115 30 C135 30 150 20 170 22 C185 23 192 14 200 12', 'M0 62 C20 60 30 50 50 52 C70 54 80 40 100 38 C125 36 140 26 160 24 C180 22 190 18 200 10'];
      return {
        wide, notNarrow: !narrow, showNav: this.state.showNav ?? true, showStatus: this.state.showStatus ?? true,
        capCols: wide ? 'repeat(4,minmax(0,1fr))' : (narrow ? '1fr' : 'repeat(2,minmax(0,1fr))'),
        dashCols: narrow ? '1fr' : 'clamp(150px,12vw,184px) minmax(0,1fr)',
        btnSize: this.state.compact ? 'm' : 'l',
        heroCols: split ? 'minmax(0,1.1fr) minmax(0,1fr)' : '1fr',
        dashW: split ? (this.state.dashPx ? this.state.dashPx + 'px' : '150%') : '100%',
        dashRef: this.dashRef, barRef: this.barRef, pillRef: this.pillRef, navRef: this.navRef, ctaRef: this.ctaRef, menuBtnRef: this.menuBtnRef,
        toggleMenu: () => this.setState(s => ({ menuOpen: !s.menuOpen })),
        menuIcon: this.state.menuOpen ? 'x' : 'menu',
        ddOpacity: this.state.menuOpen ? 1 : 0,
        ddTransform: this.state.menuOpen ? 'translateY(0) scale(1)' : 'translateY(-8px) scale(.97)',
        ddPe: this.state.menuOpen ? 'auto' : 'none', lineRef: this.lineRef, areaRef: this.areaRef, nowRef: this.nowRef, feedRef: this.feedRef,
        navItems: [{ icon: 'layout-dashboard', label: 'Overview' }, { icon: 'graduation-cap', label: 'Courses' }, { icon: 'users', label: 'Members' }, { icon: 'shopping-bag', label: 'Orders' }, { icon: 'puzzle', label: 'Plugins' }],
        kpis: [
          { icon: 'graduation-cap', label: 'Active learners', v: 12480, j: 60, txt: '12,480', unit: '', delta: '+18%', spark: 'M0 19 C12 18 22 20 34 15 C46 11 56 14 68 10 C80 7 92 9 104 5 C110 4 115 4 120 3' },
          { icon: 'shopping-bag', label: 'Orders / min', v: 38, j: 6, txt: '38', unit: '', delta: '+11%', spark: 'M0 18 C10 12 20 20 32 14 C44 8 54 16 66 10 C78 6 90 13 102 7 C110 4 116 6 120 4' },
          { icon: 'zap', label: 'Avg TTFB', v: 182, j: 14, txt: '182', unit: 'ms', delta: '−64%', spark: 'M0 4 C14 5 24 4 36 8 C48 12 58 12 70 16 C84 19 98 20 120 21' }
        ],
        feed: (() => {
          const pool = [
            { icon: 'graduation-cap', title: 'New enrollment', meta: 'Advanced PHP Patterns · Priya S.', bg: 'var(--citrus-soft)', fg: 'var(--leaf-dark)' },
            { icon: 'repeat', title: 'Subscription renewed', meta: 'Pro Annual · $59.00 · MemberPress', bg: 'var(--status-available-bg)', fg: 'var(--leaf-dark)' },
            { icon: 'shopping-bag', title: 'Order #48213 paid', meta: '3 items · $129.00 · Stripe', bg: 'var(--forest)', fg: 'var(--lime)' },
            { icon: 'zap', title: 'Object cache warmed', meta: '2,140 keys · 38ms', bg: 'var(--pollen-soft)', fg: 'var(--leaf-dark)' },
            { icon: 'award', title: 'Certificate issued', meta: 'LMS Pro Metrics trigger', bg: 'var(--citrus-soft)', fg: 'var(--leaf-dark)' },
            { icon: 'shield-check', title: 'Access rule applied', meta: 'AccessFlow Pro · Gold tier', bg: 'var(--forest)', fg: 'var(--lime)' },
            { icon: 'rocket', title: 'Deploy v2.4.1 live', meta: 'Zero downtime · 41s', bg: 'var(--status-available-bg)', fg: 'var(--leaf-dark)' }
          ];
          const L = pool.length, k = (this.state.feedIdx || 0) + 3, times = ['now', '3s', '6s', '9s'];
          return times.map((tm, i) => ({ ...pool[(((k - i) % L) + L) % L], time: tm }));
        })(),
        dashMax: split ? 'none' : '1160px',
        dashJustify: split ? 'start' : 'center',
        heroItems: split ? 'flex-start' : 'center',
        heroAlign: split ? 'left' : 'center',
        chipRight: split ? 'auto' : '-6px',
        deployLeft: split ? Math.max(262, Math.round(0.68 * (this.state.dashPx || 960) - 290)) + 'px' : 'auto',
        showDeploy: !split || (this.state.dashPx || 960) >= 860,
        clientRight: split ? '50%' : '12%',
        heroH: split ? '100vh' : 'auto',
        heroMax: split ? '100vh' : 'none',
        dashH: split ? 'clamp(440px,70vh,780px)' : (wide ? '580px' : 'auto'),
        headerRef: this.headerRef, marqueeRef: this.marqueeRef, progRef: this.progRef,
        goContact: () => this.goTo('#contact'),
        goWork: () => this.goTo('#work'),
        caps: [
          { delay: 0, icon: 'graduation-cap', title: 'Learning systems', desc: 'Scalable LearnDash portals and user progression.' },
          { delay: 90, icon: 'user-check', title: 'Membership systems', desc: 'Paid content, automated subscription lifecycles.' },
          { delay: 180, icon: 'shopping-cart', title: 'Commerce engines', desc: 'High-volume checkout workflows on WooCommerce.' },
          { delay: 270, icon: 'wrench', title: 'Custom engineering', desc: 'Custom plugin & API development', badge: 'PHP 8.2' }
        ],
        standards: [
          { delay: 0, icon: 'layers', title: 'Robust Application Architecture', desc: 'Considered architecture for high-concurrency LMS, membership systems and checkout flows.' },
          { delay: 100, icon: 'database', title: 'Data-First Pipeline Validation', desc: 'Performance validated against real application data before anything ships.' },
          { delay: 200, icon: 'shield-check', title: 'Strict WP Code Standards', desc: 'Every build follows WordPress coding standards, reviewed and documented.' }
        ].map((s, i) => ({ ...s, n: '0' + (i + 1) })),
        stdRef: this.stdRef, wLineRef: this.wLineRef, wAreaRef: this.wAreaRef, wPtRef: this.wPtRef, wTipRef: this.wTipRef, wGlowRef: this.wGlowRef, stdBgRef: this.stdBgRef, footRef: this.footRef, footBgRef: this.footBgRef, stdInnerRef: this.stdInnerRef, stdLineRef: this.stdLineRef, stdCountRef: this.stdCountRef,
        stdH: this.state.stdPin ? '280vh' : 'auto', stdPos: this.state.stdPin ? 'sticky' : 'relative', stdInnerH: this.state.stdPin ? '100vh' : 'auto',
        projects: [
          { delay: 0, title: 'Global EdTech Platforms', m1: 'LearnDash', m2: '100,000+ online learners', s1: '158K+', s2: '2,074', s3: '4.8' },
          { delay: 110, title: 'Subscription Infrastructure', m1: '55,000+ active members', m2: 'Zero downtime migration', s1: '89.0K+', s2: '204', s3: '2.3K' },
          { delay: 220, title: 'Bespoke Ecommerce Customizations', m1: '1/3 lead time', m2: '89.9% uptime', s1: '15K', s2: '29.8%', s3: '20.9K' }
        ].map((p, i) => ({ ...p, line: line[i], area: line[i] + ' L200 70 L0 70 Z' })),
        plugins: [
          { delay: 0, icon: 'shield-check', name: 'AccessFlow Pro', tag: 'Membership & access', desc: 'Advanced content restriction and dynamic gateway routing for MemberPress and Paid Memberships Pro access logic built to perform.', features: ['Dynamic logic rules', 'Zero database bloat', 'MemberPress & PMPro ready'], price: 'From $59/year', pre: 'From', amount: '$59', per: '/year', framePad: '0', frameBg: 'transparent', frameRing: 'none', cardShadow: '0 1px 2px rgba(15,59,39,.04), 0 24px 50px -36px rgba(15,59,39,.22), inset 0 0 0 1px rgba(15,59,39,.06)', btnBg: 'var(--citrus-soft)', btnFg: 'var(--forest)', chkRing: 'var(--fg-3)', chkFg: 'var(--fg-3)', featured: false, cta: 'Get plugin' },
          { delay: 110, icon: 'trending-up', name: 'LMS Pro Metrics', tag: 'LearnDash add-on', desc: 'Granular student progress tracking, cohort activity reports, and engagement for LearnDash LMS. Turn data into course optimization.', features: ['Real-time insights', 'Custom certificate triggers', 'Cohort activity reports'], price: 'Starts at $59/yr', pre: 'Starts at', amount: '$59', per: '/year', framePad: '0 6px 6px', frameBg: 'var(--citrus-soft)', frameRing: 'inset 0 0 0 1px rgba(15,59,39,.06)', cardShadow: '0 1px 2px rgba(15,59,39,.05), 0 18px 40px -28px rgba(15,59,39,.28)', btnBg: 'var(--forest)', btnFg: '#fff', chkRing: 'var(--leaf-dark)', chkFg: 'var(--leaf-dark)', featured: true, cta: 'Get plugin' },
          { delay: 220, icon: 'refresh-cw', name: 'WooCommerce Sync', tag: 'Commerce & APIs', desc: 'A high-performance background job runner and custom webhooks system to offload massive API calls and scale high-volume checkouts.', features: ['Lightweight queue runner', 'API event routing', 'Custom webhooks'], price: 'Starts at $89/yr', pre: 'Starts at', amount: '$89', per: '/year', framePad: '0', frameBg: 'transparent', frameRing: 'none', cardShadow: '0 1px 2px rgba(15,59,39,.04), 0 24px 50px -36px rgba(15,59,39,.22), inset 0 0 0 1px rgba(15,59,39,.06)', btnBg: 'var(--citrus-soft)', btnFg: 'var(--forest)', chkRing: 'var(--fg-3)', chkFg: 'var(--fg-3)', featured: false, cta: 'Purchase' }
        ]
      };
    }
  }

  Component.prototype.apply = function (prev) {
    var de = document.documentElement, s = this.state;
    de.classList.toggle('menu-open', !!s.menuOpen);
    if (prev.menuOpen !== s.menuOpen) { var mb = this.menuBtnRef.current, ic = mb && mb.querySelector('svg'); if (ic) ic.innerHTML = ICONS[s.menuOpen ? 'x' : 'menu']; }
    if (s.wide && s.dashPx) { de.style.setProperty('--dash-w', s.dashPx + 'px'); de.style.setProperty('--deploy-left', Math.max(262, Math.round(0.68 * s.dashPx - 290)) + 'px'); }
    else { de.style.removeProperty('--dash-w'); de.style.removeProperty('--deploy-left'); }
    de.classList.toggle('no-deploy', !!(s.wide && s.dashPx && s.dashPx < 860));
    if (prev.feedIdx !== s.feedIdx && this.feedRef.current) {
      this.feedRef.current.innerHTML = this.renderVals().feed.map(function (f) {
        return FEED_TPL.replace('${icon}', svg(f.icon, 14)).replace('${title}', f.title).replace('${meta}', f.meta).replace('${bg}', f.bg).replace('${fg}', f.fg).replace('${time}', f.time);
      }).join('');
    }
  };

  function boot() {
    var app = new Component();
    Object.keys(app).forEach(function (k) { if (/Ref$/.test(k) && app[k] && 'current' in app[k]) app[k].current = document.querySelector('[data-ref="' + k + '"]'); });
    var actions = { toggleMenu: function () { app.setState(function (s) { return { menuOpen: !s.menuOpen }; }); } };
    document.querySelectorAll('[data-action]').forEach(function (el) { var f = actions[el.dataset.action]; if (f) el.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); f(); }); });
    if (window.__tfLoader) window.__tfLoader.then(function () { app.componentDidMount(); }); else app.componentDidMount();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
