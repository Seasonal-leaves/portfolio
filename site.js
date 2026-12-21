// Fade sections in as they scroll into view. Content stays visible if JS or the observer is unavailable.
(function () {
  var els = document.querySelectorAll('.fade');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(function (el) { io.observe(el); });
})();

// Filter the "Also shipped" grid by area.
(function () {
  var chips = document.querySelectorAll('.filters .chip');
  var tiles = document.querySelectorAll('.impact .tile');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      chips.forEach(function (c) { c.classList.toggle('active', c === chip); c.setAttribute('aria-pressed', c === chip); });
      tiles.forEach(function (t) { t.hidden = !(f === 'all' || t.classList.contains(f)); });
    });
  });
})();

// Copy email to the clipboard; fall back to opening the mail app.
(function () {
  document.querySelectorAll('.copy-email').forEach(function (btn) {
    var label = btn.textContent;
    btn.addEventListener('click', function () {
      var email = btn.getAttribute('data-email');
      if (!navigator.clipboard) { window.location.href = 'mailto:' + email; return; }
      navigator.clipboard.writeText(email).then(function () {
        btn.textContent = 'Copied ✓';
        btn.classList.add('copied');
        setTimeout(function () { btn.textContent = label; btn.classList.remove('copied'); }, 1800);
      }, function () { window.location.href = 'mailto:' + email; });
    });
  });
})();
