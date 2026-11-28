(function () {
  var KEY = 'mz_music_override';
  function cfg() {
    var base = (window.SITE_CONFIG && window.SITE_CONFIG.music) || { url: '', volume: 40 };
    try { var o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o) return o; } catch (e) {}
    return base;
  }
  function vid(u) {
    if (!u) return '';
    var m = String(u).trim().match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : (/^[A-Za-z0-9_-]{11}$/.test(u.trim()) ? u.trim() : '');
  }
  var player, ready = false, wantPlay = false, current = '';
  var host = document.createElement('div');
  host.style.cssText = 'position:fixed;width:2px;height:2px;left:-10px;bottom:0;opacity:0;pointer-events:none';
  host.innerHTML = '<div id="yt-music"></div>';
  document.body.appendChild(host);
  var tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(tag);
  window.onYouTubeIframeAPIReady = function () {
    var c = cfg(), id = vid(c.url); current = id;
    player = new YT.Player('yt-music', {
      width: '2', height: '2', videoId: id || undefined,
      playerVars: { loop: 1, playlist: id || undefined, controls: 0, playsinline: 1 },
      events: { onReady: function () { ready = true; player.setVolume(+c.volume || 40); sync(); if (wantPlay) play(); },
                onStateChange: sync }
    });
  };
  function load() {
    var c = cfg(), id = vid(c.url);
    if (!ready) return;
    player.setVolume(+c.volume || 40);
    if (id && id !== current) { current = id; player.loadVideoById({ videoId: id }); if (!wantPlay) player.pauseVideo(); }
  }
  function play() { wantPlay = true; if (!ready) return; load(); if (vid(cfg().url)) player.playVideo(); sync(); }
  function pause() { wantPlay = false; if (ready) player.pauseVideo(); sync(); }
  function isPlaying() { return ready && player.getPlayerState && player.getPlayerState() === 1; }
  var btn;
  function sync() { if (btn) { var p = isPlaying() || (wantPlay && !ready); btn.setAttribute('aria-pressed', p); btn.querySelector('b').textContent = p ? 'إيقاف' : 'موسيقى'; btn.classList.toggle('on', p); } }
  window.MZMusic = { play: play, pause: pause, load: load, vid: vid, cfg: cfg, KEY: KEY, isPlaying: isPlaying,
    setVolume: function (v) { if (ready) player.setVolume(v); } };
  document.addEventListener('DOMContentLoaded', function () {
    btn = document.getElementById('music-btn');
    if (!btn) return;
    if (!vid(cfg().url)) { btn.hidden = true; return; }
    btn.addEventListener('click', function () { isPlaying() || wantPlay ? pause() : play(); });
    var vol = document.getElementById('music-vol');
    if (vol) { vol.value = +cfg().volume || 40; vol.addEventListener('input', function () { MZMusic.setVolume(+vol.value); }); }
    sync();
  });
})();
