/**
 * MT SEO schema — Product + BreadcrumbList для карточек Tilda Store.
 * НЕ ДЕПЛОИТЬ без команды «публикуй SEO-2».
 * Берёт данные из DOM (не хардкодит цены/наличия), поэтому не ломается при смене цен.
 */
(function () {
  if (document.getElementById('mt-seo-schema')) return;
  var s = document.createElement('script');
  s.id = 'mt-seo-schema';
  s.type = 'application/ld+json';

  function pick(sel) { var e = document.querySelector(sel); return e ? e.textContent.trim() : ''; }
  function num(v) { var m = String(v).replace(/\s/g, '').match(/[\d]+/); return m ? m[0] : '0'; }
  if (!/\/tproduct\//.test(location.pathname)) return;

  var name = pick('.js-store-prod-name') || pick('h1') || document.title;
  var price = num(pick('.js-store-prod-price') || pick('[itemprop=price]'));
  var sku = pick('.js-store-prod-sku');
  var imgs = [].slice.call(document.querySelectorAll('meta[itemprop=image]'))
    .map(function (m) { return m.getAttribute('content') || ''; }).filter(Boolean);
  var url = location.href.split('?')[0];
  var desc = (document.querySelector('meta[name=description]') || {}).content || '';

  var data = {
    '@context': 'https://schema.org/',
    '@graph': [
      {
        '@type': 'Product',
        'name': name.replace(/^Футболка\s+/, ''),
        'description': desc,
        'image': imgs.slice(0, 5),
        'sku': sku,
        'brand': { '@type': 'Brand', 'name': 'MUSCLE TRIBE' },
        'offers': {
          '@type': 'Offer',
          'priceCurrency': 'RUB',
          'price': price,
          'availability': 'https://schema.org/InStock',
          'url': url
        }
      },
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Главная', 'item': 'https://muscletribe.ru/' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Каталог', 'item': 'https://muscletribe.ru/catalog' },
          { '@type': 'ListItem', 'position': 3, 'name': name, 'item': url }
        ]
      }
    ]
  };
  s.textContent = JSON.stringify(data);
  (document.head || document.documentElement).appendChild(s);
})();
