(function () {
  var root = document.documentElement, btn = document.getElementById('theme');
  function dark() { return root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; }
  function label() { btn.textContent = dark() ? 'Light' : 'Dark'; }
  if (btn) { btn.hidden = false; label(); btn.addEventListener('click', function () { root.dataset.theme = dark() ? 'light' : 'dark'; try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {} label(); }); }


  var h = root, pause = document.getElementById('pause'), cards = [].slice.call(document.querySelectorAll('.frame-card'));
  if (pause && !matchMedia('(prefers-reduced-motion: reduce)').matches) { pause.hidden = false; pause.addEventListener('click', function () { var p = h.classList.toggle('paused'); pause.textContent = p ? 'Play' : 'Pause'; }); }
  if (cards.length) {
    if (!('IntersectionObserver' in window)) { cards.forEach(function (c) { c.classList.add('in'); }); }
    else { var io = new IntersectionObserver(function (es) { es.forEach(function (x) { x.target.classList.toggle('in', x.isIntersecting); }); }, { threshold: 0.15 }); cards.forEach(function (c) { io.observe(c); }); }
    var links = [].slice.call(document.querySelectorAll('nav a')), sw = document.querySelector('.switch a:last-child');
    var so = 'IntersectionObserver' in window && new IntersectionObserver(function (es) { es.forEach(function (x) { if (!x.isIntersecting) return; var id = x.target.id; links.forEach(function (a) { if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); sw.href = id + '.html'; }); }, { rootMargin: '-45% 0px -50% 0px' });
    if (so) document.querySelectorAll('.project').forEach(function (s) { so.observe(s); });
  }
})();
