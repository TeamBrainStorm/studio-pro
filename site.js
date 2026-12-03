// Screens tabs, the release version, and which downloads exist (and which is yours).
(function () {
  // Screens: the segmented buttons swap the picture.
  var tabs = document.querySelectorAll('.segmented button');
  var screen = document.getElementById('screen');
  tabs.forEach(function (b) {
    b.addEventListener('click', function () {
      tabs.forEach(function (t) { t.setAttribute('aria-selected', String(t === b)); });
      screen.src = 'img/' + b.dataset.img + '.png';
      screen.alt = b.dataset.alt;
    });
  });

  // Your system's download first, outlined, and the big button points at it.
  var ua = navigator.userAgent;
  var os = /Mac/.test(ua) ? 'mac' : /Win/.test(ua) ? 'win' : /Linux|X11/.test(ua) ? 'linux' : null;
  var names = { mac: 'Mac', win: 'Windows', linux: 'Linux' };
  if (os) {
    var card = document.querySelector('.plugin[data-os="' + os + '"]');
    if (card) {
      card.classList.add('yours');
      card.parentNode.insertBefore(card, card.parentNode.firstChild);
      var primary = document.getElementById('primary-download');
      var main = card.querySelectorAll('.btn.accent');
      primary.textContent = 'Download for ' + names[os];
      // One download goes straight to the file; a Mac has two (Apple silicon, Intel), so the
      // button goes to the Mac panel to choose.
      primary.href = main.length === 1 ? main[0].getAttribute('href') : '#download';
    }
  }

  // The deployed release: its version, and the files it has (version.json is written when the
  // site is published; without it, as when opening the page from disk, nothing changes).
  fetch('downloads/version.json', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (v) {
      if (!v) return;
      if (v.version) {
        document.getElementById('dl-version').textContent = v.version;
        document.getElementById('lcd-version').textContent = v.version;
      }
      var have = v.files || [];
      var missing = false;
      document.querySelectorAll('[data-file]').forEach(function (a) {
        if (have.indexOf(a.dataset.file) < 0) {
          a.classList.add('unavailable');
          a.setAttribute('aria-disabled', 'true');
          a.removeAttribute('href');
          missing = true;
        }
      });
      document.getElementById('dl-missing').hidden = !missing;
    })
    .catch(function () {});
})();
