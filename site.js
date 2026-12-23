// Filter the release list by area.
(function () {
  var buttons = document.querySelectorAll('.filters button');
  var items = document.querySelectorAll('.releases li');
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var area = button.getAttribute('data-filter');
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === button); });
      items.forEach(function (item) { item.hidden = area !== 'all' && !item.classList.contains(area); });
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
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = label; }, 1800);
      }, function () { window.location.href = 'mailto:' + email; });
    });
  });
})();
