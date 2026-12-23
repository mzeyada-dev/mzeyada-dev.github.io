(function () {
  var C = window.CV, host = document.getElementById('cv-body');
  if (!C || !host) return;
  function esc(t) { var d = document.createElement('div'); d.textContent = (t == null ? '' : String(t)); return d.innerHTML; }
  function tag(f) { return f ? '<em class="smp">Sample</em>' : ''; }
  function sec(n, title, html) {
    return '<div class="cv-sec"><div class="cv-h"><span class="n">' + n + '</span><h3>' + title +
      '</h3></div><div class="cv-body">' + html + '</div></div>';
  }

  var out = '';
  out += '<p class="cv-intro">' + esc(C.summary.text) + tag(C.summary.sample) + '</p>';

  out += sec('01', 'Profile', C.profile.map(function (r) {
    return '<div class="cv-row"><span class="k">' + esc(r.label) + '</span><span class="v">' +
      esc(r.value) + tag(r.sample) + '</span></div>';
  }).join(''));

  out += sec('02', 'Experience', C.experience.map(function (e, i) {
    return '<div class="cv-item"><span class="n">0' + (i + 1) + '</span><div>' +
      '<h4>' + esc(e.role) + tag(e.sample) + '</h4>' +
      '<p class="meta">' + (e.org ? esc(e.org) + ' \u00b7 ' : '') + esc(e.dates) + tag(e.datesSample) + '</p>' +
      '<ul>' + e.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' +
      (e.pointsSample ? '<em class="smp">Sample</em>' : '') +
      '</div></div>';
  }).join(''));

  out += sec('03', 'Education', C.education.map(function (e, i) {
    return '<div class="cv-item"><span class="n">0' + (i + 1) + '</span><div>' +
      '<h4>' + esc(e.school) + tag(e.sample) + '</h4>' +
      '<p class="meta">' + esc(e.degree) + tag(e.degreeSample) + ' \u00b7 ' + esc(e.dates) + tag(e.datesSample) + '</p>' +
      '</div></div>';
  }).join(''));

  out += sec('04', 'Skills' + tag(C.skills.sample), '<div class="chips">' +
    C.skills.items.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>');

  out += sec('05', 'Software' + tag(C.software.sample), '<div class="chips">' +
    C.software.items.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>');

  host.innerHTML = out;
})();
