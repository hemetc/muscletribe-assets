/**
 * MT — доступность v3 (29.11.2026).
 * v3: убираем зарезервированную высоту скрытой плашки mt-work-notice.
 * В HEAD есть html.mt-notice-off{--mt-notice-h:0px!important},
 * body{padding-top:var(--mt-notice-h)} и .t-menu-base_positionfixed{top:...}.
 * НЕ ДЕПЛОИТЬ без команды «публикуй».
 */
(function () {
  if (document.getElementById('mt-a11y-fix-v3')) return;
  document.documentElement.classList.add('mt-notice-off');

  var c = document.createElement('style');
  c.id = 'mt-a11y-fix-v3';
  c.textContent =
    '#mt-work-notice{display:none!important}' +
    'body{padding-top:0!important}' +
    '.t-menu-base_positionfixed{top:0!important}' +
    '.t-menu__link-item{color:#a6a6a6!important}' +
    '.t-menu__link-item:hover,.t-menu__link-item:focus-visible{color:#fff!important}' +
    'a[href="/privacy"],a[href="/agreement"],a[href="/cookie"]{min-height:24px!important;display:inline-flex!important;align-items:center!important}';
  (document.head || document.documentElement).appendChild(c);

  function apply() {
    document.documentElement.setAttribute('lang', 'ru');
    var main = document.getElementById('allrecords');
    if (main && !main.hasAttribute('role')) main.setAttribute('role', 'main');
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var txt = (a.textContent || '').trim();
      var label = a.getAttribute('aria-label') || a.getAttribute('title') || '';
      if (txt || label) continue;
      var img = a.querySelector('img');
      var alt = img ? (img.getAttribute('alt') || '').trim() : '';
      if (alt) { a.setAttribute('aria-label', alt); continue; }
      var href = a.getAttribute('href') || '';
      var m = href.match(/\/([^/?#]+)(?:[/?#]|$)/);
      a.setAttribute('aria-label', m ? 'Открыть: ' + m[1] : 'Перейти по ссылке');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
  setInterval(apply, 2000);
})();
