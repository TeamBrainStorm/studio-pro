// Report an Issue: turns the form into a new GitHub issue on Studio Pro's public repository.
// Nothing is sent from here: the report goes into the link of GitHub's "new issue" page, which
// opens in a new tab for the person to check and submit with their own GitHub account.
(function () {
  var REPO = 'https://github.com/TeamBrainStorm/studio-pro';
  // Longer links can be refused, so a long report is copied for pasting instead.
  var MAX_URL = 7000;
  var form = document.getElementById('report');
  var f = form.elements;
  var status = document.getElementById('report-status');
  var whatLabel = document.getElementById('what-label');
  var existing = document.getElementById('existing');
  var names = { bug: 'Bug', idea: 'Idea', question: 'Question' };
  var labels = { bug: 'bug', idea: 'enhancement', question: 'question' };
  var headings = { bug: 'What happened', idea: 'The idea', question: 'The question' };

  function kind() { return f.kind.value || 'bug'; }

  // Steps and "expected" are only asked for a bug; the first box's question follows the kind.
  function showKind() {
    var k = kind();
    whatLabel.textContent = whatLabel.dataset[k];
    form.querySelectorAll('[data-only]').forEach(function (el) {
      var on = el.dataset.only === k;
      el.hidden = !on;
      el.querySelectorAll('input, textarea').forEach(function (x) { x.disabled = !on; });
    });
  }
  form.querySelectorAll('input[name="kind"]').forEach(function (r) {
    r.addEventListener('change', showKind);
  });
  showKind();

  // The computer, where the browser says (a Mac's doesn't say which chip it has).
  var ua = navigator.userAgent;
  if (/Windows/.test(ua)) f.system.value = 'Windows';
  else if (/Linux|X11/.test(ua) && !/Android/.test(ua)) f.system.value = 'Linux';

  // The newest version as the example, from the file the download page reads.
  fetch('downloads/version.json', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (v) {
      if (v && v.version) f.version.placeholder = 'e.g. ' + v.version.replace(/^v/, '');
    })
    .catch(function () {});

  // "See what's already been reported" searches for the title as it's typed.
  f.title.addEventListener('input', function () {
    var t = f.title.value.trim();
    existing.href = REPO + '/issues' + (t ? '?q=' + encodeURIComponent('is:issue ' + t) : '');
  });

  function section(title, text) {
    text = text.trim();
    return text ? '### ' + title + '\n\n' + text + '\n\n' : '';
  }

  function body() {
    var k = kind();
    return section(headings[k], f.what.value) +
      (k === 'bug' ? section('Steps to make it happen', f.steps.value) +
        section('What I expected', f.expected.value) : '') +
      section('Anything else', f.more.value) +
      '### Details\n\n' +
      '- Kind: ' + names[k] + '\n' +
      '- Studio Pro: ' + (f.version.value.trim() || 'not given') + '\n' +
      '- Computer: ' + (f.system.value || 'not given') + '\n\n' +
      "<sub>Sent from the issue form on Studio Pro's website.</sub>\n";
  }

  function link(text) {
    return REPO + '/issues/new?title=' + encodeURIComponent(f.title.value.trim()) +
      '&labels=' + labels[kind()] + '&body=' + encodeURIComponent(text);
  }

  function say(text, url) {
    status.textContent = text;
    if (url) {
      var a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = 'Open it again';
      status.appendChild(document.createTextNode(' '));
      status.appendChild(a);
      status.appendChild(document.createTextNode('.'));
    }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var missing = [f.title, f.what].filter(function (x) { return !x.value.trim(); });
    [f.title, f.what].forEach(function (x) {
      x.setAttribute('aria-invalid', String(missing.indexOf(x) >= 0));
    });
    if (missing.length) {
      var name = missing[0] === f.title ? 'Title' : whatLabel.textContent;
      say('Please fill in “' + name + '”.');
      missing[0].focus();
      return;
    }
    var full = body();
    var url = link(full);
    var copied = false;
    if (url.length > MAX_URL) {
      url = link('_The report was too long for a link: paste it here from the clipboard._\n');
      copied = true;
      if (navigator.clipboard) navigator.clipboard.writeText(full).catch(function () {
        say('Your browser wouldn’t copy the report. Select the text of each box and paste it on GitHub instead.');
      });
    }
    window.open(url, '_blank', 'noopener');
    say((copied
      ? 'Your report is long, so it was copied: paste it into the description on GitHub.'
      : 'GitHub opened in a new tab with your report.') +
      ' Check it there and submit it. Didn’t open?', url);
  });
})();
