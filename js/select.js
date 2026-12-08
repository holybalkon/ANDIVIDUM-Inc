/* Custom dropdown that replaces the native <select class="qf-input"> UI.
   The native <select> stays in the DOM (hidden) so form values keep working. */
(function () {
  'use strict';
  var uid = 0;

  function enhance(sel) {
    if (sel.dataset.enhanced) return;
    sel.dataset.enhanced = '1';
    var id = 'qs' + (++uid);
    var opts = [].slice.call(sel.options);

    var wrap = document.createElement('div');
    wrap.className = 'qs';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'qf-input qs-btn';
    btn.setAttribute('role', 'combobox');
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', id);
    var lab = sel.id && document.querySelector('label[for="' + sel.id + '"]');
    if (lab) { if (!lab.id) lab.id = id + '-l'; btn.setAttribute('aria-labelledby', lab.id); }
    var txt = document.createElement('span');
    txt.className = 'qs-val';
    btn.appendChild(txt);
    btn.insertAdjacentHTML('beforeend', '<svg class="qs-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>');

    var list = document.createElement('ul');
    list.className = 'qs-list';
    list.id = id;
    list.setAttribute('role', 'listbox');
    list.hidden = true;
    var items = opts.map(function (o, i) {
      var li = document.createElement('li');
      li.className = 'qs-opt';
      li.setAttribute('role', 'option');
      li.dataset.i = i;
      li.innerHTML = '<span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
      li.firstChild.textContent = o.text;
      list.appendChild(li);
      return li;
    });

    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(sel);
    wrap.appendChild(btn);
    wrap.appendChild(list);
    sel.classList.add('qs-native');
    sel.tabIndex = -1;
    sel.setAttribute('aria-hidden', 'true');

    var active = sel.selectedIndex;

    function sync() {
      txt.textContent = sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : '';
      items.forEach(function (li, i) { li.setAttribute('aria-selected', i === sel.selectedIndex ? 'true' : 'false'); });
    }
    function setActive(i) {
      active = Math.max(0, Math.min(items.length - 1, i));
      items.forEach(function (li, k) { li.classList.toggle('is-active', k === active); });
      btn.setAttribute('aria-activedescendant', id + '-o' + active);
      items[active].scrollIntoView({ block: 'nearest' });
    }
    function open() {
      if (!list.hidden) return;
      list.hidden = false;
      wrap.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      setActive(sel.selectedIndex);
    }
    function close() {
      list.hidden = true;
      wrap.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      btn.removeAttribute('aria-activedescendant');
    }
    function choose(i) {
      sel.selectedIndex = i;
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      sync();
      close();
      btn.focus();
    }

    items.forEach(function (li, i) {
      li.id = id + '-o' + i;
      li.addEventListener('mousedown', function (e) { e.preventDefault(); });
      li.addEventListener('click', function () { choose(i); });
      li.addEventListener('mousemove', function () { if (active !== i) setActive(i); });
    });
    btn.addEventListener('click', function () { list.hidden ? open() : close(); });
    btn.addEventListener('blur', close);
    btn.addEventListener('keydown', function (e) {
      var isOpen = !list.hidden;
      switch (e.key) {
        case 'ArrowDown': e.preventDefault(); isOpen ? setActive(active + 1) : open(); break;
        case 'ArrowUp': e.preventDefault(); isOpen ? setActive(active - 1) : open(); break;
        case 'Home': if (isOpen) { e.preventDefault(); setActive(0); } break;
        case 'End': if (isOpen) { e.preventDefault(); setActive(items.length - 1); } break;
        case 'Enter':
        case ' ': e.preventDefault(); isOpen ? choose(active) : open(); break;
        case 'Escape': if (isOpen) { e.preventDefault(); close(); } break;
        case 'Tab': if (isOpen) close(); break;
      }
    });
    if (sel.form) sel.form.addEventListener('reset', function () { setTimeout(sync, 0); });
    sel.addEventListener('change', sync);
    sync();
  }

  [].slice.call(document.querySelectorAll('select.qf-input')).forEach(enhance);
})();
