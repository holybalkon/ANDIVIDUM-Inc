    const faqToggles = document.querySelectorAll('.faq-toggle');

    faqToggles.forEach(toggle => {
      toggle.addEventListener('click', () => {
        const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
        const content = toggle.nextElementSibling;
        const icon = toggle.querySelector('.faq-icon');

        // Close all others
        faqToggles.forEach(otherToggle => {
          if (otherToggle !== toggle) {
            otherToggle.setAttribute('aria-expanded', 'false');
            otherToggle.nextElementSibling.style.maxHeight = null;
            otherToggle.querySelector('.faq-icon').classList.remove('rotate-180');
          }
        });

        // Toggle current
        if (!isExpanded) {
          toggle.setAttribute('aria-expanded', 'true');
          content.style.maxHeight = content.scrollHeight + 'px';
          icon.classList.add('rotate-180');
        } else {
          toggle.setAttribute('aria-expanded', 'false');
          content.style.maxHeight = null;
          icon.classList.remove('rotate-180');
        }
      });
    });
  
