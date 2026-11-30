(function () {
  var hero = document.getElementById('hero');
  var winter = document.getElementById('hero-winter-img');
  if (!hero || !winter) return;
  var mobile = window.matchMedia('(max-width: 767px)');
  var btn = document.getElementById('hero-season-toggle'), full = false;
  var R = 380, cur = {x: 0, y: 0, r: 0}, tgt = {x: 0, y: 0, r: 0}, raf = null;
  function render() {
    cur.x += (tgt.x - cur.x) * 0.18;
    cur.y += (tgt.y - cur.y) * 0.18;
    cur.r += (tgt.r - cur.r) * 0.12;
    winter.style.setProperty('--x', cur.x + 'px');
    winter.style.setProperty('--y', cur.y + 'px');
    winter.style.setProperty('--r', cur.r + 'px');
    var moving = Math.abs(tgt.x - cur.x) + Math.abs(tgt.y - cur.y) + Math.abs(tgt.r - cur.r) > 0.5;
    raf = moving ? requestAnimationFrame(render) : null;
  }
  function move(cx, cy) {
    var b = hero.getBoundingClientRect();
    if (tgt.r === 0) { cur.x = cx - b.left; cur.y = cy - b.top; }
    tgt.x = cx - b.left; tgt.y = cy - b.top; tgt.r = R;
    if (!raf) raf = requestAnimationFrame(render);
  }
  function hide() { tgt.r = 0; if (!raf) raf = requestAnimationFrame(render); }
  btn.addEventListener('click', function () {
    full = !full;
    btn.setAttribute('aria-pressed', full);
    btn.textContent = full ? '☀ Show summer' : '❄ Show winter';
    var b = hero.getBoundingClientRect();
    tgt.x = cur.x = b.width / 2; tgt.y = cur.y = b.height / 2;
    tgt.r = full ? Math.hypot(b.width, b.height) : 0;
    if (!raf) raf = requestAnimationFrame(render);
  });
  hero.addEventListener('mousemove', function (e) { if (mobile.matches) return; move(e.clientX, e.clientY); });
  hero.addEventListener('mouseleave', function () { if (!mobile.matches) hide(); });
  hero.addEventListener('touchmove', function (e) { if (mobile.matches) return; var t = e.touches[0]; move(t.clientX, t.clientY); }, {passive: true});
  hero.addEventListener('touchstart', function (e) { if (mobile.matches) return; var t = e.touches[0]; move(t.clientX, t.clientY); }, {passive: true});
  hero.addEventListener('touchend', function () { if (!mobile.matches) hide(); });
})();
