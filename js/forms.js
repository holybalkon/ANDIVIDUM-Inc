(function () {
  // Simple forms (contact etc.): front-end confirmation only.
  // Connect to a real endpoint (form backend / CMS plugin) before launch.
  document.querySelectorAll('form[data-simple-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var trap = form.querySelector('[name="website"]');
      if (trap && trap.value) return; // honeypot
      var ok = document.getElementById(form.getAttribute('data-success'));
      form.classList.add('hidden');
      if (ok) { ok.classList.remove('hidden'); ok.focus(); }
    });
  });

  // Pre-select a product on the quote page: request-a-quote.html?product=Winter%20Garden%20Glazing
  var wanted = new URLSearchParams(window.location.search).get('product');
  if (wanted) {
    document.querySelectorAll('input[name="selected-system"]').forEach(function (radio) {
      if (radio.value === wanted) {
        var label = radio.closest('label');
        if (label) label.click(); else radio.checked = true;
      }
    });
  }
})();
