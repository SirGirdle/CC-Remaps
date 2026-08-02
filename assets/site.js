/* CC Remaps — site.js (blueprint §9.1): mobile nav, FAQ accordion, lightbox, form UX */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---- mobile drawer ---- */
  var burger = document.querySelector('.burger');
  var drawer = document.querySelector('.nav-mobile');
  if (burger && drawer) {
    var close = drawer.querySelector('.nm-close');
    burger.addEventListener('click', function () { drawer.classList.add('open'); document.body.style.overflow = 'hidden'; });
    if (close) close.addEventListener('click', function () { drawer.classList.remove('open'); document.body.style.overflow = ''; });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { drawer.classList.remove('open'); document.body.style.overflow = ''; });
    });
  }

  /* ---- FAQ accordion ---- */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var q = item.querySelector('.faq-q');
    var a = item.querySelector('.faq-a');
    if (!q || !a) return;
    q.addEventListener('click', function () {
      var open = item.classList.toggle('open');
      a.style.maxHeight = open ? a.scrollHeight + 'px' : null;
    });
  });

  /* ---- lightbox for before/after slots that carry a real <img> ---- */
  var lb;
  function openLightbox(src, alt) {
    if (!lb) {
      lb = document.createElement('div');
      lb.style.cssText = 'position:fixed;inset:0;z-index:200;background:rgba(4,6,4,.92);display:grid;place-items:center;padding:24px;cursor:zoom-out';
      lb.innerHTML = '<img style="max-width:92vw;max-height:88vh;border-radius:12px;border:1px solid #262E22" alt="">';
      lb.addEventListener('click', function () { lb.style.display = 'none'; });
      document.body.appendChild(lb);
    }
    var img = lb.querySelector('img');
    img.src = src; img.alt = alt || '';
    lb.style.display = 'grid';
  }
  document.querySelectorAll('.ba-slot').forEach(function (slot) {
    var img = slot.querySelector('img');
    if (img) slot.addEventListener('click', function () { openLightbox(img.src, img.alt); });
  });

  /* ---- count-up stats (if present) ---- */
  var stats = document.querySelectorAll('[data-count]');
  if (stats.length && !reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, target = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
        (function frame(now) {
          var p = Math.min((now - t0) / 1400, 1);
          el.textContent = Math.floor(p * target) + (p === 1 ? suf : '');
          if (p < 1) requestAnimationFrame(frame);
        })(t0);
        io.unobserve(el);
      });
    }, { threshold: .4 });
    stats.forEach(function (s) { io.observe(s); });
  }
})();
