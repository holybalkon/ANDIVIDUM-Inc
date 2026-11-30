(function () {
  const items = document.querySelectorAll('.gallery-item');
  if (!items.length) return;

  const overlay = document.createElement('div');
  overlay.className = 'fixed inset-0 z-[100] hidden items-center justify-center bg-ink/95 p-4';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Project image viewer');
  overlay.innerHTML =
    '<button type="button" aria-label="Close image" class="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white text-2xl leading-none">&times;</button>' +
    '<figure class="max-w-5xl w-full"><img alt="" class="w-full max-h-[78vh] object-contain rounded-xl"/>' +
    '<figcaption class="mt-4 text-center text-white/85 text-sm"></figcaption></figure>';
  document.body.appendChild(overlay);

  const img = overlay.querySelector('img');
  const cap = overlay.querySelector('figcaption');
  const closeBtn = overlay.querySelector('button');
  let lastFocus = null;

  function open(item) {
    const src = item.querySelector('img');
    const title = item.querySelector('h4');
    lastFocus = document.activeElement;
    img.src = src.currentSrc || src.src;
    img.alt = src.alt;
    cap.textContent = title ? title.textContent : src.alt;
    overlay.classList.remove('hidden');
    overlay.classList.add('flex');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function close() {
    overlay.classList.add('hidden');
    overlay.classList.remove('flex');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  items.forEach(function (item) {
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.style.cursor = 'zoom-in';
    item.addEventListener('click', function () { open(item); });
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(item); }
    });
  });

  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !overlay.classList.contains('hidden')) close();
  });
})();
