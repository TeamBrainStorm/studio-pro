// Key Commands: the search box filters the list as you type, as in the app's Key Commands
// editor. Every word must match a command's name, shortcut or description; Mac key names
// (Cmd, Option and their symbols) find the Ctrl and Alt shortcuts they stand for.
(function () {
  var input = document.getElementById('kc-search');
  var status = document.getElementById('kc-none');
  var rows = Array.prototype.slice.call(document.querySelectorAll('.kc-group tbody tr'));
  var groups = Array.prototype.slice.call(document.querySelectorAll('.kc-group'));
  function norm(s) {
    return s.toLowerCase()
      .replace(/⌘|\bcommand\b|\bcmd\b/g, 'ctrl')
      .replace(/⌥|\boption\b|\bopt\b/g, 'alt')
      .replace(/\s+/g, ' ');
  }
  rows.forEach(function (r) { r.dataset.text = norm(r.textContent); });

  function filter() {
    var words = norm(input.value).trim().split(' ').filter(Boolean);
    var shown = 0;
    rows.forEach(function (r) {
      var show = words.every(function (w) { return r.dataset.text.indexOf(w) >= 0; });
      r.hidden = !show;
      if (show) shown++;
    });
    groups.forEach(function (g) { g.hidden = !g.querySelector('tbody tr:not([hidden])'); });
    status.textContent = !words.length ? '' : shown ? shown + (shown === 1 ? ' command' : ' commands') : 'No command matches.';
  }
  input.addEventListener('input', filter);
  filter();

  // A link to one command (commands.html#cmd-file-save) shows it even while a search hides it.
  window.addEventListener('hashchange', function () {
    var row = location.hash && document.getElementById(location.hash.slice(1));
    if (row && row.hidden) {
      input.value = '';
      filter();
      row.scrollIntoView();
    }
  });
})();
