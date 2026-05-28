// Discover Charlotte — small client-side helpers.
// Mobile nav, today's-hours helper, simple category filter, newsletter affordance.
(function () {
  'use strict';

  // --- Mobile nav -----------------------------------------------------------
  var toggle = document.querySelector('.nav__toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? 'Close' : 'Menu';
    });
  }

  // --- Today's hours --------------------------------------------------------
  // Reads JSON from [data-hours] and writes natural-language phrase into [data-hours-today].
  document.querySelectorAll('[data-hours]').forEach(function (src) {
    var key = src.getAttribute('data-hours-for');
    var target = key
      ? document.querySelector('[data-hours-today="' + key + '"]')
      : document.querySelector('[data-hours-today]');
    if (!target) return;
    try {
      var data = JSON.parse(src.textContent);
      var days = ['sun','mon','tue','wed','thu','fri','sat'];
      var today = days[new Date().getDay()];
      var line = data[today];
      if (!line || /closed/i.test(line)) {
        target.textContent = 'Closed today';
      } else {
        target.textContent = 'Open today, ' + line;
      }
    } catch (e) {
      // fall back to whatever is statically in the markup
    }
  });

  // --- Things-to-do category filter ----------------------------------------
  var filterBar = document.querySelector('[data-filter-bar]');
  var filterGrid = document.querySelector('[data-filter-grid]');
  if (filterBar && filterGrid) {
    var buttons = filterBar.querySelectorAll('button[data-filter]');
    var items = filterGrid.querySelectorAll('[data-category]');

    function apply(cat) {
      items.forEach(function (el) {
        if (cat === 'all') {
          el.style.display = '';
          return;
        }
        var cats = (el.getAttribute('data-category') || '').split(/\s+/);
        el.style.display = cats.indexOf(cat) !== -1 ? '' : 'none';
      });
    }

    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        buttons.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        apply(b.getAttribute('data-filter'));
      });
    });
  }

  // --- Newsletter confirmation (no backend) --------------------------------
  var nl = document.querySelector('.newsletter');
  if (nl) {
    nl.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = nl.querySelector('input');
      var btn = nl.querySelector('button');
      if (input && input.value) {
        btn.textContent = 'Thank you';
        input.value = '';
        input.placeholder = 'Subscribed';
      }
    });
  }
})();
