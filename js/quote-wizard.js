(function () {
  // 3-step quote form (home page + request-a-quote.html).
  // Front-end only: connect the submit handler to a real endpoint before launch.
  var form = document.getElementById('architectural-quote-wizard');
  if (!form) return;

  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel, root) { return [].slice.call((root || form).querySelectorAll(sel)); };

  var panels = all('.qf-panel');
  var psteps = all('.qf-pstep');
  var plines = all('.qf-pline');
  var section = $('quote-assistant') || form;
  var cur = 1, unit = 'ft', store = [];
  var completed = {}; // steps passed with "Continue" (shown with a tick)
  var CHECK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  function show(n, focus) {
    cur = n;
    panels.forEach(function (p) { p.hidden = String(p.dataset.step) !== String(n); });
    psteps.forEach(function (b, i) {
      var s = i + 1;
      var done = !!completed[s] && s !== n;
      b.classList.toggle('active', s === n);
      b.classList.toggle('done', done);
      if (s === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      b.querySelector('.qf-dot').innerHTML = done ? CHECK : s;
    });
    plines.forEach(function (l, i) { l.classList.toggle('fill', !!completed[i + 1]); });
    var sc = $('qf-stepcount');
    sc.textContent = typeof n === 'number' ? 'Step ' + n + ' of 3' : '';
    sc.style.display = typeof n === 'number' ? '' : 'none';
    if (focus !== false) {
      var h = form.querySelector('.qf-panel:not([hidden]) h3');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
      var top = section.getBoundingClientRect().top + window.scrollY - 90;
      if (window.scrollY > top) window.scrollTo({ top: top, behavior: 'smooth' });
    }
    summary();
  }

  function summary() {
    var prod = (form.querySelector('[name=product]:checked') || {}).value;
    var box = $('qf-summary'), dl = $('qf-sumlist');
    if (!prod) { box.hidden = true; return; }
    var rows = [['Product', prod]];
    if ($('approx-width').value.trim()) rows.push(['Width', $('approx-width').value.trim() + ' ' + unit]);
    if ($('approx-depth').value.trim()) rows.push(['Depth', $('approx-depth').value.trim() + ' ' + unit]);
    if ($('site-city').value.trim()) rows.push(['Location', $('site-city').value.trim()]);
    if (cur !== 1) rows.push(['Timeline', form.querySelector('[name=timeline]:checked').value]);
    if (store.length) rows.push(['Files', store.length + (store.length === 1 ? ' file' : ' files')]);
    dl.innerHTML = rows.map(function () { return '<div><dt></dt><dd></dd></div>'; }).join('');
    all('div', dl).forEach(function (d, i) {
      d.querySelector('dt').textContent = rows[i][0];
      d.querySelector('dd').textContent = rows[i][1];
    });
    box.hidden = false;
  }

  // Step 1: enable "Continue" once a product is picked
  var next1 = form.querySelector('[data-step="1"] [data-next]');
  all('[name=product]').forEach(function (r) {
    r.addEventListener('change', function () { next1.disabled = false; $('qf-n1').textContent = ''; summary(); });
  });

  // Units toggle (ft / m)
  all('[data-unit]').forEach(function (b) {
    b.addEventListener('click', function () {
      unit = b.dataset.unit;
      all('[data-unit]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      $('qf-unit-echo').textContent = unit;
      summary();
    });
  });
  ['approx-width', 'approx-depth', 'site-city'].forEach(function (id) { $(id).addEventListener('input', summary); });

  // Validation
  function setInvalid(id, bad) { $(id).classList.toggle('invalid', bad); return !bad; }
  function validate(n) {
    if (n === 1) return !!form.querySelector('[name=product]:checked');
    if (n === 2) return setInvalid('f-city', !$('site-city').value.trim());
    if (n === 3) {
      var a = setInvalid('f-name', !$('client-name').value.trim());
      var b = setInvalid('f-email', !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test($('client-email').value.trim()));
      var c = setInvalid('f-consent', !$('privacy-agree').checked);
      return a && b && c;
    }
    return true;
  }
  function focusInvalid() {
    var f = form.querySelector('.qf-panel:not([hidden]) .invalid input, .qf-panel:not([hidden]) .invalid textarea');
    if (f) f.focus();
  }
  ['site-city', 'client-name', 'client-email'].forEach(function (id) {
    $(id).addEventListener('input', function () { $(id).closest('.qf-field').classList.remove('invalid'); });
  });
  $('privacy-agree').addEventListener('change', function () { $('f-consent').classList.remove('invalid'); });

  // Navigation (next / back / progress dots)
  form.addEventListener('click', function (e) {
    var t = e.target.closest('[data-next],[data-back],[data-go]');
    if (!t || typeof cur !== 'number') return;
    if (t.hasAttribute('data-next')) {
      if (validate(cur)) { completed[cur] = true; show(cur + 1); } else focusInvalid();
    } else if (t.hasAttribute('data-back')) {
      show(cur - 1);
    } else {
      // Progress steps are free to click, so visitors can preview any step.
      var g = +t.dataset.go;
      if (g !== cur) show(g);
    }
  });

  // On submit, check every step and jump to the first one that is incomplete.
  function validateAll() {
    if (!validate(1)) {
      show(1);
      $('qf-n1').textContent = 'Please select a product first';
      return false;
    }
    if (!validate(2)) { show(2); validate(2); focusInvalid(); return false; }
    if (!validate(3)) { focusInvalid(); return false; }
    return true;
  }

  // Files (drag & drop + list)
  var fileIn = $('project-files'), list = $('qf-files'), drop = $('qf-drop');
  var MAX = 10 * 1048576;
  function render() {
    list.innerHTML = '';
    store.forEach(function (f, i) {
      var li = document.createElement('li');
      var s = document.createElement('span');
      s.textContent = f.name + ' · ' + (f.size / 1048576).toFixed(1) + ' MB';
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Remove ' + f.name);
      b.textContent = '×';
      b.addEventListener('click', function () { store.splice(i, 1); render(); });
      li.appendChild(s); li.appendChild(b); list.appendChild(li);
    });
    summary();
  }
  function add(files) {
    var tooBig = [];
    [].slice.call(files).forEach(function (f) { if (f.size <= MAX) store.push(f); else tooBig.push(f.name); });
    if (tooBig.length) alert(tooBig.join(', ') + ' is larger than 10 MB');
    render();
  }
  fileIn.addEventListener('change', function () { add(fileIn.files); fileIn.value = ''; });
  ['dragover', 'dragenter'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('over'); }); });
  ['dragleave', 'drop'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('over'); }); });
  drop.addEventListener('drop', function (e) { add(e.dataTransfer.files); });

  // Submit
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var trap = $('company-website');
    if (trap && trap.value) return; // honeypot
    if (!validateAll()) return;
    // TODO: send new FormData(form) plus `store` (files) to the form endpoint here.
    form.querySelector('.qf-progress').style.display = 'none';
    show('done');
  });

  // Pre-select a product: request-a-quote.html?product=Winter%20Garden%20Glazing
  var wanted = new URLSearchParams(window.location.search).get('product');
  if (wanted) {
    all('[name=product]').forEach(function (r) {
      if (r.value === wanted) { r.checked = true; r.dispatchEvent(new Event('change')); }
    });
  }

  show(1, false);
})();
