// Script ringan (tanpa library): header pintar, menu mobile, jeda marquee, tahun otomatis.
(function () {
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var lastY = window.scrollY;
  var ticking = false;

  function setMenu(open) {
    document.body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      setMenu(!document.body.classList.contains('nav-open'));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
    document.querySelectorAll('.nav a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
  }

  // Sembunyi saat scroll turun, muncul lagi saat scroll naik.
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY;
      var menuOpen = document.body.classList.contains('nav-open');
      if (y < 80 || menuOpen || y < lastY) header.classList.remove('is-hidden');
      else if (y > lastY + 4) header.classList.add('is-hidden');
      lastY = y;
      ticking = false;
    });
  }, { passive: true });

  // Tombol jeda untuk marquee klien.
  var pause = document.querySelector('.pause');
  if (pause) {
    var box = pause.closest('section');
    pause.addEventListener('click', function () {
      var paused = box.classList.toggle('is-paused');
      pause.querySelector('.label').textContent = paused ? 'Putar' : 'Jeda';
    });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
