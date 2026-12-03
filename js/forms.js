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
  // Product pre-select for the quote page lives in quote-wizard.js.
})();
