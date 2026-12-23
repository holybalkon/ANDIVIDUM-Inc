// Click-to-load YouTube embeds (privacy-friendly: nothing loads from YouTube until the visitor presses play).
(function () {
  document.querySelectorAll('[data-yt]').forEach(function (btn) {
    var id = encodeURIComponent(btn.getAttribute('data-yt'));
    btn.style.background = 'linear-gradient(to top, rgba(0,0,0,.75), rgba(0,0,0,.1)), url(https://i.ytimg.com/vi/' + id + '/hqdefault.jpg) center/cover no-repeat';
    btn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(btn.getAttribute('data-yt')) + '?autoplay=1&rel=0';
      f.title = btn.getAttribute('data-title') || 'Video';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.allowFullscreen = true;
      f.className = 'rf-video-frame';
      btn.replaceWith(f);
    });
  });
})();
