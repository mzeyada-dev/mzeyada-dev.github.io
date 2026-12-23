document.getElementById('y').textContent = new Date().getFullYear();

(function () {
  var items = document.querySelectorAll('.proj,.statement,.facts,.cv-grid,.note,.sec-head');
  for (var k = 0; k < items.length; k++) items[k].classList.add('fade');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    for (var j = 0; j < items.length; j++) io.observe(items[j]);
  } else {
    for (var m = 0; m < items.length; m++) items[m].classList.add('in');
  }
})();

(function () {
  var slides = document.querySelectorAll('.slide'), i = 0, N = slides.length, T = 6000, t,
      p = document.getElementById('prog'), dots = document.getElementById('dots'), cur = document.getElementById('cur');
  if (!N || !dots) return;
  var ds = [];
  for (var k = 0; k < N; k++) (function (k) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Image ' + (k + 1));
    b.onclick = function () { go(k); };
    dots.appendChild(b); ds.push(b);
  })(k);
  function pad(n) { return ('00' + n).slice(-3); }
  function go(n) {
    slides[i].classList.remove('on'); ds[i].classList.remove('on');
    i = (n + N) % N;
    slides[i].classList.add('on'); ds[i].classList.add('on');
    if (cur) cur.textContent = pad(i + 1);
    bar();
  }
  function bar() {
    if (!p) return;
    clearTimeout(t);
    p.style.transition = 'none'; p.style.width = '0'; void p.offsetWidth;
    p.style.transition = 'width ' + T + 'ms linear'; p.style.width = '100%';
    t = setTimeout(function () { go(i + 1); }, T);
  }
  document.getElementById('next').onclick = function () { go(i + 1); };
  document.getElementById('prev').onclick = function () { go(i - 1); };
  var x0 = null, el = document.querySelector('.slider');
  if (el) {
    el.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var d = e.changedTouches[0].clientX - x0;
      if (Math.abs(d) > 40) go(i + (d < 0 ? 1 : -1));
      x0 = null;
    });
  }
  ds[0].classList.add('on');
  if (cur) cur.textContent = pad(1);
  bar();
})();
