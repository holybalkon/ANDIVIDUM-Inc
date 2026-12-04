(function () {
  // Simple forms (contact etc.): front-end validation + confirmation only.
  // Connect to a real endpoint (form backend / CMS plugin) before launch.
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function errEl(field) {
    return document.getElementById(field.id + '-err');
  }

  function setError(field, msg) {
    var el = errEl(field);
    if (msg) {
      field.setAttribute('aria-invalid', 'true');
      if (el) { el.textContent = msg; el.hidden = false; }
    } else {
      field.removeAttribute('aria-invalid');
      if (el) { el.textContent = ''; el.hidden = true; }
    }
  }

  function fileError(input) {
    var max = parseFloat(input.getAttribute('data-max-mb') || '0');
    var f = input.files && input.files[0];
    if (f && max && f.size > max * 1024 * 1024) return 'This file is larger than ' + max + ' MB. Please choose a smaller file.';
    return '';
  }

  // Returns an error message, or '' when the field is valid.
  function check(field) {
    if (field.type === 'file') return fileError(field);
    if (field.type === 'checkbox') return field.required && !field.checked ? field.getAttribute('data-err') || 'This field is required.' : '';
    var v = field.value.trim();
    if (field.required && !v) return field.getAttribute('data-err') || 'This field is required.';
    if (field.type === 'email' && v && !EMAIL_RE.test(v)) return 'Please enter a valid email address, for example name@example.com.';
    return '';
  }

  function fmtSize(b) {
    return b > 1024 * 1024 ? (b / 1024 / 1024).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB';
  }

  document.querySelectorAll('form[data-simple-form]').forEach(function (form) {
    var fields = Array.prototype.slice.call(form.querySelectorAll('input[id], textarea[id], select[id]')).filter(function (f) {
      return f.required || f.type === 'email' || f.type === 'file';
    });
    var tried = false;

    // Re-check a field live once the user has tried to submit, or once it is already flagged.
    fields.forEach(function (f) {
      var ev = f.type === 'checkbox' || f.type === 'file' ? 'change' : 'input';
      f.addEventListener(ev, function () {
        if (tried || f.getAttribute('aria-invalid') === 'true') setError(f, check(f));
      });
      if (ev === 'input') f.addEventListener('blur', function () { if (f.value.trim()) setError(f, check(f)); });
    });

    // Character counters
    form.querySelectorAll('[data-counter-for]').forEach(function (c) {
      var t = document.getElementById(c.getAttribute('data-counter-for'));
      if (!t) return;
      var max = t.getAttribute('maxlength');
      var upd = function () { c.textContent = t.value.length + (max ? ' / ' + max : ''); };
      t.addEventListener('input', upd);
      upd();
    });

    // File drop zones
    form.querySelectorAll('[data-drop]').forEach(function (zone) {
      var input = zone.querySelector('input[type="file"]');
      var title = zone.querySelector('[data-drop-title]');
      var sub = zone.querySelector('[data-drop-sub]');
      var clear = zone.querySelector('[data-drop-clear]');
      var t0 = title.innerHTML, s0 = sub.textContent;
      var render = function () {
        var f = input.files && input.files[0];
        zone.classList.toggle('has-file', !!f);
        if (clear) clear.hidden = !f;
        if (f) { title.textContent = f.name; sub.textContent = fmtSize(f.size) + ' · click to replace'; }
        else { title.innerHTML = t0; sub.textContent = s0; }
        setError(input, fileError(input));
      };
      input.addEventListener('change', render);
      ['dragenter', 'dragover'].forEach(function (e) { zone.addEventListener(e, function () { zone.classList.add('is-drag'); }); });
      ['dragleave', 'drop'].forEach(function (e) { zone.addEventListener(e, function () { zone.classList.remove('is-drag'); }); });
      if (clear) clear.addEventListener('click', function () { input.value = ''; render(); input.focus(); });
      form.addEventListener('reset', function () { setTimeout(render, 0); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var trap = form.querySelector('[name="website"]');
      if (trap && trap.value) return; // honeypot
      tried = true;
      var first = null;
      fields.forEach(function (f) {
        var msg = check(f);
        setError(f, msg);
        if (msg && !first) first = f;
      });
      if (first) { first.focus(); return; }

      var ok = document.getElementById(form.getAttribute('data-success'));
      form.classList.add('hidden');
      if (ok) { ok.classList.remove('hidden'); ok.focus(); }
    });

    // "Send another message" on the success panel
    var okPanel = document.getElementById(form.getAttribute('data-success'));
    var again = okPanel && okPanel.querySelector('[data-reset-form]');
    if (again) {
      again.addEventListener('click', function () {
        form.reset();
        tried = false;
        fields.forEach(function (f) { setError(f, ''); });
        form.querySelectorAll('[data-counter-for]').forEach(function (c) {
          var t = document.getElementById(c.getAttribute('data-counter-for'));
          if (t) t.dispatchEvent(new Event('input'));
        });
        okPanel.classList.add('hidden');
        form.classList.remove('hidden');
        var f0 = form.querySelector('input:not([type="hidden"]):not([type="radio"]):not([name="website"]), textarea');
        if (f0) f0.focus();
      });
    }
  });
  // Product pre-select for the quote page lives in quote-wizard.js.
})();
