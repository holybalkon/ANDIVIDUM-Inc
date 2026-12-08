(function () {
  var img = document.getElementById("rf-fin-img");
  var cap = document.getElementById("rf-fin-cap");
  var btns = document.querySelectorAll(".rf-fin-btn");
  if (!img || !btns.length) return;
  function select(b) {
    btns.forEach(function (x) { x.setAttribute("aria-checked", x === b ? "true" : "false"); x.tabIndex = x === b ? 0 : -1; });
    var next = new Image();
    next.onload = function () {
      img.classList.add("is-swap");
      setTimeout(function () {
        img.src = b.dataset.src;
        img.alt = (img.dataset.product || "Sliding glass system") + " in " + b.dataset.name + ", " + b.dataset.ral;
        cap.textContent = b.dataset.ral + " \u00B7 " + b.dataset.name;
        img.classList.remove("is-swap");
      }, 150);
    };
    next.onerror = function () {
      img.alt = (img.dataset.product || "Sliding glass system") + " in " + b.dataset.name + ", " + b.dataset.ral;
      cap.textContent = b.dataset.ral + " \u00B7 " + b.dataset.name;
    };
    next.src = b.dataset.src;
  }
  btns.forEach(function (b, i) {
    b.tabIndex = i === 0 ? 0 : -1;
    b.addEventListener("click", function () { select(b); });
    b.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var n = btns[(i + d + btns.length) % btns.length];
      n.focus(); select(n);
    });
  });
})();
