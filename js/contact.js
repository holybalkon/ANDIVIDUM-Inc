(function () {
  // Contact page helpers: live "open now" status, today's hours row, copy address.
  var OPEN = 8 * 60 + 30, CLOSE = 18 * 60; // Mon-Fri, studio time (America/Toronto)
  var DAYS = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

  function studioNow() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Toronto', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false,
      }).formatToParts(new Date());
      var get = function (t) { for (var i = 0; i < parts.length; i++) if (parts[i].type === t) return parts[i].value; };
      return { day: DAYS[get('weekday')], mins: (parseInt(get('hour'), 10) % 24) * 60 + parseInt(get('minute'), 10) };
    } catch (e) {
      return null;
    }
  }

  function status(now) {
    var weekday = now.day >= 1 && now.day <= 5;
    if (weekday && now.mins >= OPEN && now.mins < CLOSE) return { open: true, text: 'Open now · until 6:00 PM' };
    if (weekday && now.mins < OPEN) return { open: false, text: 'Closed · opens today at 8:30 AM' };
    if (now.day === 6) return { open: false, text: 'Closed · Saturday by appointment' };
    var nextMonday = now.day === 5 || now.day === 0;
    return { open: false, text: 'Closed · opens ' + (nextMonday ? 'Monday' : 'tomorrow') + ' at 8:30 AM' };
  }

  function render() {
    var now = studioNow();
    if (!now || now.day === undefined) return;
    var s = status(now);
    document.querySelectorAll('[data-open-status]').forEach(function (el) {
      el.textContent = s.text;
      el.classList.toggle('is-open', s.open);
      el.hidden = false;
    });
    document.querySelectorAll('[data-hours] [data-days]').forEach(function (row) {
      var today = row.getAttribute('data-days').split(',').indexOf(String(now.day)) !== -1;
      row.classList.toggle('is-today', today);
      if (today) row.setAttribute('aria-current', 'date'); else row.removeAttribute('aria-current');
    });
  }

  render();
  setInterval(render, 60000);

  // Copy address
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    var label = btn.querySelector('[data-copy-label]') || btn;
    var original = label.textContent;
    var timer;
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function (ok) {
        label.textContent = ok ? 'Address copied' : 'Copy failed';
        btn.classList.toggle('is-done', ok);
        clearTimeout(timer);
        timer = setTimeout(function () { label.textContent = original; btn.classList.remove('is-done'); }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      } else {
        done(false);
      }
    });
    label.setAttribute('aria-live', 'polite');
  });
})();
