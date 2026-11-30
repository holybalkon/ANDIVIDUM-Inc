    const siteHeader = document.getElementById('site-header');

    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        siteHeader.classList.add('shadow-luxury');
      } else {
        siteHeader.classList.remove('shadow-luxury');
      }
    });
  
