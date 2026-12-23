(function () {
  if (location.search.indexOf('flat') > -1) document.documentElement.className += ' flat';

  var y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();

  var els = [].slice.call(document.querySelectorAll('.rv'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  var vp = document.getElementById('vp');
  var track = document.getElementById('track');
  if (!vp || !track) return;

  var slides = [].slice.call(track.querySelectorAll('.slide'));
  var n = slides.length;
  if (!n) return;

  var num = document.getElementById('s-num');
  var cap = document.getElementById('s-cap');
  var prog = document.getElementById('s-prog');
  var i = 0, timer = null, DUR = 7000;
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function pad(v) { return (v < 10 ? '0' : '') + v; }

  function render() {
    track.style.transform = 'translate3d(' + (-i * 100) + '%,0,0)';
    if (num) num.textContent = pad(i + 1);
    if (cap) cap.textContent = slides[i].getAttribute('data-cap') || '';
  }

  function bar(run) {
    if (!prog) return;
    prog.style.transition = 'none';
    prog.style.width = '0%';
    if (!run || reduce) return;
    void prog.offsetWidth;
    prog.style.transition = 'width ' + DUR + 'ms linear';
    prog.style.width = '100%';
  }

  function stop() { if (timer) { clearTimeout(timer); timer = null; } }

  function start() {
    stop();
    if (reduce) return;
    timer = setTimeout(function () { go(i + 1); }, DUR);
  }

  function go(k) {
    i = ((k % n) + n) % n;
    render();
    bar(true);
    start();
  }

  var down = false, startX = 0, dx = 0, w = 0;

  function onDown(e) {
    if (e.target.closest && e.target.closest('.arrow,.swipe')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    down = true; dx = 0; startX = e.clientX; w = vp.clientWidth || 1;
    track.classList.add('drag');
    stop(); bar(false);
    try { vp.setPointerCapture(e.pointerId); } catch (err) {}
  }

  function onMove(e) {
    if (!down) return;
    dx = e.clientX - startX;
    track.style.transform = 'translate3d(' + (-i * w - dx) + 'px,0,0)';
  }

  function onUp() {
    if (!down) return;
    down = false;
    track.classList.remove('drag');
    var th = Math.min(110, w * 0.14);
    if (dx <= -th) go(i + 1);
    else if (dx >= th) go(i - 1);
    else go(i);
    dx = 0;
  }

  vp.addEventListener('pointerdown', onDown);
  vp.addEventListener('pointermove', onMove);
  vp.addEventListener('pointerup', onUp);
  vp.addEventListener('pointercancel', onUp);
  vp.addEventListener('pointerleave', function () { if (down) onUp(); });
  vp.addEventListener('mouseenter', function () { if (!down) { stop(); bar(false); } });
  vp.addEventListener('mouseleave', function () { if (!down) go(i); });
  vp.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
  });

  var prev = document.getElementById('prev');
  var next = document.getElementById('next');
  var sw = document.getElementById('swipe');
  if (prev) prev.addEventListener('click', function () { go(i - 1); });
  if (next) next.addEventListener('click', function () { go(i + 1); });
  if (sw) sw.addEventListener('click', function () { go(i + 1); });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { stop(); bar(false); } else { go(i); }
  });

  render();
  bar(true);
  start();
})();
