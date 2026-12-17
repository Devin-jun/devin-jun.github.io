(function () {
  'use strict';

  var bar = document.querySelector('[data-tag-filter]');
  if (!bar) return;

  var rows = Array.prototype.slice.call(document.querySelectorAll('[data-post-tags]'));
  var groups = Array.prototype.slice.call(document.querySelectorAll('[data-year-group]'));
  var buttons = Array.prototype.slice.call(bar.querySelectorAll('[data-tag]'));
  var status = bar.querySelector('[data-filter-status]');
  var known = buttons.map(function (b) { return b.getAttribute('data-tag'); });

  function labelFor(tag) {
    for (var i = 0; i < buttons.length; i++) {
      if (buttons[i].getAttribute('data-tag') === tag) return buttons[i].firstChild.textContent.trim();
    }
    return tag;
  }

  function apply(tag, updateUrl) {
    var shown = 0;
    rows.forEach(function (row) {
      var tags = row.getAttribute('data-post-tags').split(/\s+/);
      var match = !tag || tags.indexOf(tag) !== -1;
      row.hidden = !match;
      if (match) shown++;
    });
    groups.forEach(function (group) {
      group.hidden = !group.querySelector('[data-post-tags]:not([hidden])');
    });
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-tag') === tag ? 'true' : 'false');
    });
    if (status) {
      status.textContent = tag
        ? shown + (shown === 1 ? ' post' : ' posts') + ' tagged \u201C' + labelFor(tag) + '\u201D'
        : '';
    }
    if (updateUrl && window.history && window.history.replaceState) {
      var url = window.location.pathname + (tag ? '?tag=' + encodeURIComponent(tag) : '') + window.location.hash;
      window.history.replaceState(null, '', url);
    }
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { apply(b.getAttribute('data-tag'), true); });
  });

  var initial = '';
  if ('URLSearchParams' in window) {
    initial = new URLSearchParams(window.location.search).get('tag') || '';
  }
  if (known.indexOf(initial) === -1) initial = '';

  bar.hidden = false;
  apply(initial, false);
})();
