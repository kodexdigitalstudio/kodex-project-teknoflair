(function () {
  var items = [].slice.call(document.querySelectorAll('[data-faq]')), timer = null;
  var setOpen = function (it, on) { it.classList.toggle('open', on); it.querySelector('.faq-q').setAttribute('aria-expanded', on ? 'true' : 'false'); };
  items.forEach(function (it) {
    var t = document.createElement('div');
    t.className = 'faq-t'; t.setAttribute('aria-hidden', 'true');
    t.innerHTML = '<div class="faq-ti"><span class="faq-dots"><i></i><i></i><i></i></span></div>';
    it.insertBefore(t, it.querySelector('.faq-a'));
    it.querySelector('.faq-q').addEventListener('click', function () {
      var wasOn = it.classList.contains('open') || it.classList.contains('typing');
      clearTimeout(timer);
      items.forEach(function (o) { o.classList.remove('typing'); setOpen(o, false); });
      if (wasOn) return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setOpen(it, true); return; }
      it.classList.add('typing');
      timer = setTimeout(function () { it.classList.remove('typing'); setOpen(it, true); }, 1400);
    });
  });
})();
