(function () {
  var root = document.getElementById('tf-loader');
  if (!root) return;
  var de = document.documentElement, resolved = false, done;
  window.__tfLoader = new Promise(function (r) { done = function () { if (!resolved) { resolved = true; r(); } }; });
  de.classList.add('ld-lock');
  if (!location.hash) { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; window.scrollTo(0, 0); }
  var finish = function () { done(); de.classList.remove('ld-lock'); if (root.parentNode) root.parentNode.removeChild(root); };
  setTimeout(finish, 9000);
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setTimeout(function () { done(); root.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' }).onfinish = finish; }, 300);
    return;
  }
  var stage = root.querySelector('.ld-stage'), a = root.querySelector('.ld-a'), b = root.querySelector('.ld-b'),
      mark = root.querySelector('.ld-mark'), cur = root.querySelector('.ld-cur'),
      letters = [].slice.call(root.querySelectorAll('.ld-l'));
  var E = 'cubic-bezier(.16,1,.3,1)', IO = 'cubic-bezier(.76,0,.24,1)';
  var fonts = document.fonts ? Promise.race([document.fonts.ready, wait(900)]) : wait(0);
  fonts.then(function () {
    var ws = letters.map(function (l) { return l.getBoundingClientRect().width; });
    letters.forEach(function (l) { l.style.width = '0px'; });
    mark.animate([{ transform: 'scale(30)' }, { transform: 'scale(1)' }], { duration: 1000, easing: E, fill: 'forwards' });
    var D0 = 820, ST = 62, LD = 640;
    letters.forEach(function (l, i) {
      l.animate([{ width: '0px', opacity: 0, filter: 'blur(10px)' }, { width: ws[i] + 'px', opacity: 1, filter: 'blur(0px)' }], { duration: LD, delay: D0 + i * ST, easing: E, fill: 'forwards' });
    });
    return wait(D0 + letters.length * ST + LD + 380);
  }).then(function () {
    var st = stage.getBoundingClientRect(), ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
    var aL = ra.left - st.left, aR = ra.right - st.left, bL = rb.left - st.left, bR = rb.right - st.left;
    var x0 = Math.min(aL, bL), x1 = Math.max(aR, bR), dur = 1150, t0 = null;
    cur.style.opacity = '1';
    return new Promise(function (res) {
      var f = function (now) {
        if (t0 == null) t0 = now;
        var p = Math.min(1, (now - t0) / dur), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2, x = x0 + (x1 - x0) * e;
        cur.style.transform = 'translate3d(' + x.toFixed(1) + 'px,-50%,0)';
        var ca = 'inset(0 0 0 ' + Math.max(0, x - aL).toFixed(1) + 'px)', cb = 'inset(0 ' + Math.max(0, bR - x).toFixed(1) + 'px 0 0)';
        a.style.clipPath = a.style.webkitClipPath = ca; b.style.clipPath = b.style.webkitClipPath = cb;
        if (p < 1) requestAnimationFrame(f); else res(x);
      };
      requestAnimationFrame(f);
    });
  }).then(function (x) {
    var tr = 'translate3d(' + x.toFixed(1) + 'px,-50%,0)';
    cur.animate([{ transform: tr + ' scaleY(1)', opacity: 1 }, { transform: tr + ' scaleY(0)', opacity: 0 }], { duration: 420, easing: E, fill: 'forwards' });
    return wait(820);
  }).then(function () {
    done();
    root.animate([{ clipPath: 'circle(75% at 50% 50%)' }, { clipPath: 'circle(0% at 50% 50%)' }], { duration: 1050, easing: IO, fill: 'forwards' });
    stage.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.9)', opacity: .6 }], { duration: 1050, easing: IO, fill: 'forwards' });
    return wait(1080);
  }).then(finish, finish);
})();
