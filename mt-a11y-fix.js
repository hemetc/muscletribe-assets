/**
 * MT — точечный доступность-фикс по Lighthouse (28.11.2026).
 * НЕ ДЕПЛОИТЬ без команды «публикуй».
 *
 * Lighthouse: accessibility 0.83, best-practices 1, seo 1.
 * Провалы:
 *   1) <html> без lang;
 *   2) menu links #757575 на #191919 → контраст 3.81 (нужно 4.5);
 *   3) ссылки без доступного имени (aria-label/title);
 *   4) плашка #mt-work-notice «мы обновляем сайт» — скрываем.
 */
(function () {
  if (document.getElementById('mt-a11y-fix')) return;
  var c = document.createElement('style');
  c.id = 'mt-a11y-fix';
  c.textContent =
    '#mt-work-notice{display:none!important}' +
    '.t-menu__link-item{color:#a6a6a6!important}' +
    '.t-menu__link-item:hover,.t-menu__link-item:focus-visible{color:#fff!important}';
  (document.head || document.documentElement).appendChild(c);

  function apply() {
    document.documentElement.setAttribute('lang', 'ru');
    var links = document.querySelectorAll('a');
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
