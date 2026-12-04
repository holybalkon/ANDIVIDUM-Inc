/* ANDIVIDUM INC. cookie banner.
   Stores the visitor's choice in localStorage ("accepted" | "declined").
   Optional scripts (e.g. analytics) should only load after the
   "andividum:consent" event reports detail.analytics === true. */
(function () {
  var KEY = 'andividum-cookie-consent';
  var banner = null;

  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(v) {
    try { localStorage.setItem(KEY, v); } catch (e) { /* storage blocked */ }
  }
  function announce(v) {
    window.andividumConsent = { analytics: v === 'accepted' };
    document.dispatchEvent(new CustomEvent('andividum:consent', { detail: window.andividumConsent }));
  }
  function hide() {
    if (!banner) return;
    banner.classList.remove('is-open');
    var b = banner;
    setTimeout(function () { b.hidden = true; }, 300);
  }
  function choose(v) {
    save(v); announce(v); hide();
  }
  function build() {
    var el = document.createElement('div');
    el.className = 'ck-banner';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-labelledby', 'ck-title');
    el.setAttribute('aria-describedby', 'ck-text');
    el.hidden = true;
    var root = /\/products\//.test(location.pathname) ? '../' : '';
    el.innerHTML =
      '<div class="ck-body">' +
      '<h2 id="ck-title">Cookies</h2>' +
      '<p id="ck-text">We use essential cookies to run this website and, with your consent, analytics cookies to understand how it is used. Read our <a href="' + root + 'privacy.html">Privacy Policy</a>.</p>' +
      '</div>' +
      '<div class="ck-actions">' +
      '<button type="button" class="ck-btn ck-ghost" data-ck="declined">Essential only</button>' +
      '<button type="button" class="ck-btn ck-solid" data-ck="accepted">Accept all</button>' +
      '</div>';
    el.addEventListener('click', function (e) {
      var t = e.target.closest('[data-ck]');
      if (t) choose(t.getAttribute('data-ck'));
    });
    document.body.appendChild(el);
    return el;
  }
  function open() {
    if (!banner) banner = build();
    banner.hidden = false;
    requestAnimationFrame(function () { banner.classList.add('is-open'); });
  }

  var saved = read();
  if (saved) announce(saved); else window.andividumConsent = { analytics: false };

  function init() {
    if (!saved) setTimeout(open, 600);
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-cookie-settings]')) { e.preventDefault(); open(); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
