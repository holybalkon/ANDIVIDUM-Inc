(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Split headlines into masked words ---- */
  document.querySelectorAll('[data-split]').forEach(function (el) {
    el.classList.add('rf-split');
    var n = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'sw';
            var i = document.createElement('span'); i.textContent = part; i.style.setProperty('--n', n++);
            w.appendChild(i); frag.appendChild(w);
          });
          c.parentNode.replaceChild(frag, c);
        } else if (c.nodeType === 1) { walk(c); }
      });
    })(el);
  });

  /* ---- Scroll-linked word highlight ---- */
  var fills = [];
  document.querySelectorAll('[data-scrollfill]').forEach(function (el) {
    var words = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent.trim());
    el.innerHTML = words.map(function (w) { return '<span class="w" aria-hidden="true">' + w + '</span>'; }).join(' ');
    fills.push({ el: el, w: el.querySelectorAll('.w') });
  });
  function updateFill() {
    var vh = window.innerHeight;
    fills.forEach(function (f) {
      var r = f.el.getBoundingClientRect();
      var p = (vh * 0.85 - r.top) / (r.height + vh * 0.35);
      p = Math.max(0, Math.min(1, p));
      var lit = Math.round(p * f.w.length);
      f.w.forEach(function (w, i) { w.classList.toggle('is-lit', i < lit); });
    });
  }

  /* ---- Reveal on scroll ---- */
  var targets = document.querySelectorAll('[data-reveal], .rf-split');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (t) { io.observe(t); });
  } else {
    targets.forEach(function (t) { t.classList.add('is-in'); });
  }

  /* ---- Counters ---- */
  var counters = document.querySelectorAll('[data-count]');
  function runCounter(el) {
    var target = parseFloat(el.getAttribute('data-count')), suffix = el.getAttribute('data-suffix') || '';
    if (reduce) { el.textContent = target + suffix; return; }
    var start = null, dur = 1400;
    function tick(t) {
      if (start === null) start = t;
      var p = Math.min(1, (t - start) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * e) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { runCounter(e.target); co.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { co.observe(c); });
  }

  /* ---- Expertise accordion ---- */
  var exp = document.querySelectorAll('.rf-exp-item');
  function openExp(item) {
    exp.forEach(function (i) {
      var on = i === item;
      i.classList.toggle('is-open', on);
      i.setAttribute('aria-expanded', on);
    });
  }
  exp.forEach(function (item) {
    item.setAttribute('tabindex', '0'); item.setAttribute('role', 'button');
    item.addEventListener('click', function () { openExp(item); });
    item.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openExp(item); } });
    if (window.matchMedia('(hover:hover)').matches) item.addEventListener('mouseenter', function () { openExp(item); });
  });
  if (exp[0]) openExp(exp[0]);

  /* ---- Hero slide card ---- */
  var card = document.querySelector('.rf-slide-card');
  if (card) {
    var imgs = card.querySelectorAll('.rf-slide-media img'), dots = card.querySelectorAll('.rf-slide-dots i');
    var title = card.querySelector('[data-slide-title]'), text = card.querySelector('[data-slide-text]'), link = card.querySelector('[data-slide-link]');
    var slides = JSON.parse(card.getAttribute('data-slides')), idx = 0, timer;
    function show(n) {
      idx = (n + slides.length) % slides.length;
      imgs.forEach(function (im, i) { im.classList.toggle('is-on', i === idx); });
      dots.forEach(function (d, i) { d.classList.remove('is-on'); if (i === idx) { void d.offsetWidth; d.classList.add('is-on'); } });
      title.textContent = slides[idx].t; text.textContent = slides[idx].d; link.setAttribute('href', slides[idx].h);
    }
    function loop() { clearInterval(timer); if (!reduce) timer = setInterval(function () { show(idx + 1); }, 5000); }
    dots.forEach(function (d, i) { d.addEventListener('click', function () { show(i); loop(); }); });
    show(0); loop();
  }

  /* ---- Header state ---- */
  var header = document.getElementById('site-header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
    updateFill();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', updateFill);
  onScroll();
})();

/* ---- Image cache (service worker) ---- */
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('/sw.js').catch(function () {});
  });
}
