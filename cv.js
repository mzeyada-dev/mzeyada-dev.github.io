(function () {
  var C = window.CV, g = document.getElementById('cv-grid'), sum = document.getElementById('cv-sum');
  if (!C || !g) return;
  function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }
  function tag(f) { return f ? ' <em class="smp">Sample</em>' : ''; }
  if (sum) sum.innerHTML = esc(C.summary.text) + tag(C.summary.sample);
  var col = function (title, html) { return '<div class="cv-col"><h3>' + title + '</h3>' + html + '</div>'; };
  var out = '';
  out += col('Profile', C.profile.map(function (r) {
    return '<div class="cv-row"><b>' + esc(r.label) + '</b><span>' + esc(r.value) + tag(r.sample) + '</span></div>'; }).join(''));
  out += col('Experience', C.experience.map(function (e, i) {
    return '<div class="cv-item"><span class="cv-n">0' + (i + 1) + '</span><div><h4>' + esc(e.role) + tag(e.sample) + '</h4><p>' + (e.org ? esc(e.org) + ' · ' : '') +
      esc(e.dates) + tag(e.datesSample) + '</p><ul>' + e.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') +
      '</ul>' + (e.pointsSample ? '<em class="smp">Sample</em>' : '') + '</div></div>'; }).join(''));
  out += col('Education', C.education.map(function (e, i) {
    return '<div class="cv-item"><span class="cv-n">0' + (i + 1) + '</span><div><h4>' + esc(e.school) + tag(e.sample) + '</h4><p>' + esc(e.degree) + tag(e.degreeSample) +
      ' · ' + esc(e.dates) + tag(e.datesSample) + '</p></div></div>'; }).join(''));
  out += col('Skills' + tag(C.skills.sample), '<div class="chips">' + C.skills.items.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>');
  out += col('Software' + tag(C.software.sample), '<div class="chips">' + C.software.items.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>');
  g.innerHTML = out;
})();
