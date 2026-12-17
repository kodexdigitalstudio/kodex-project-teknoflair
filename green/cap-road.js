(function () {
  var svg = document.querySelector('[data-road]');
  if (!svg) return;
  var grid = svg.parentElement, mp = svg.querySelector('.road-mp'), tp = svg.querySelector('textPath'), txt = svg.querySelector('.road-t');
  var rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var p = 0, off = 0, last = null, cycle = 0, vis = false, absTop = 0, shown = true, lastOff = '';
  var measure = function () { var r = grid.getBoundingClientRect(); absTop = r.top + window.scrollY; shown = svg.getBoundingClientRect().width > 0; };
  new IntersectionObserver(function (e) { vis = e[0].isIntersecting; if (vis) measure(); }, { rootMargin: '200px 0px' }).observe(grid);
  window.addEventListener('resize', measure);
  setInterval(function () { if (vis) measure(); }, 1500);
  function f(t) {
    requestAnimationFrame(f);
    if (!vis || !shown) { last = null; return; }
    var dt = last == null ? 0 : Math.min(0.05, (t - last) / 1000); last = t;
    var vh = window.innerHeight, top = absTop - window.scrollY;
    var target = Math.max(0, Math.min(1, (vh * 0.95 - top) / (vh * 0.8)));
    p += (target - p) * (rm ? 1 : Math.min(1, dt * 4));
    if (Math.abs(target - p) < 0.0005) p = target;
    var o = (1 - p).toFixed(4);
    if (o !== lastOff) { lastOff = o; mp.style.strokeDashoffset = o; }
    if (!cycle) { try { cycle = txt.getComputedTextLength() / 3; } catch (e) {} }
    if (cycle && !rm && p > 0.02) { off -= dt * 42; if (off <= -cycle) off += cycle; tp.setAttribute('startOffset', off.toFixed(1)); }
  }
  requestAnimationFrame(f);
})();
