// MUSCLE TRIBE — подсказки размеров + размерная сетка со схемой замеров (v2, 26.12.2026; джоггеры 27.12.2026)
// Картинки схем: hemetc/muscletribe-assets/size-schemes/ (через jsDelivr @main).
// Таблица A/B — только для категорий с подтверждёнными значениями.
setTimeout(function () {
  if (window.MT_SZ) return;
  window.MT_SZ = 1;

  var IMG_BASE = 'https://cdn.jsdelivr.net/gh/hemetc/muscletribe-assets@main/size-schemes/';
  var IMG = {
    tshirt: IMG_BASE + 'scheme-oversize-tee.webp',
    womens_tshirt: IMG_BASE + 'scheme-fitted-tee-v2.webp',
    hoodie: IMG_BASE + 'scheme-hoodie-v2.webp',
    joggers: IMG_BASE + 'scheme-affine-3.webp'
  };

  var D = {
    tshirt: {
      XXS: [64, 50], XS: [67, 51], S: [68, 53],
      M: [70, 57], L: [74, 60], XL: [76, 64],
      XXL: [78, 67], XXXL: [80, 70], XXXXL: [82, 73]
    },
    hoodie: {
      XXS: [64, 51, 50], XS: [66, 54, 51], S: [68, 56, 52],
      M: [69, 58, 53], L: [71, 60, 55], XL: [73, 63, 56],
      XXL: [75, 66, 57], XXXL: [77, 69, 58], XXXXL: [79, 72, 59]
    },
    womens_tshirt: {
      XXS: [51, 41], XS: [53, 43], S: [55, 45],
      M: [55, 47], L: [58, 49], XL: [60, 51]
    },
    joggers: {
      // Штаны-Джоггеры Tribal (карточка 657867329573, 27.12.2026): A — длина по спине, B — ширина по груди
      S: [61, 53], M: [63, 55], L: [65, 57],
      XL: [65, 59], XXL: [67, 62], XXXL: [67, 65]
    }
  };
  var MAP = {
    '116215902803': 'hoodie',
    '613092022273': 'hoodie',
    '982801956003': 'womens_tshirt',
    '657867329573': 'joggers',
    '452086662663': 'tshirt',
    '517767141653': 'tshirt',
    '262652844513': 'tshirt',
    '965087148033': 'tshirt',
    '895046640583': 'tshirt',
    '409101202933': 'tshirt',
    '679168400673': 'tshirt',
    '321984862943': 'tshirt',
    '628965365953': 'tshirt',
    '582486843052': 'tshirt',
    '692269322743': 'tshirt',
    '427357416573': 'tshirt',
    '791359473273': 'tshirt',
    '495778536453': 'tshirt',
    '809134885162': 'tshirt',
    '904709462272': 'tshirt'
  };
  var EST = { XXS: 1, XS: 1, XXXL: 1, XXXXL: 1 };

  var m = location.pathname.match(/tproduct\/(\d+)/);
  var cat = m && MAP[m[1]];
  if (!cat) return;

  var old = document.getElementById('mt-size-block');
  if (old) old.parentNode.removeChild(old);

  var first = document.querySelector('.t-product__option-item');
  if (!first || !first.parentNode) return;

  function hasData(size) {
    var v = D[cat] && D[cat][size];
    return v && v[0] != null && v[1] != null;
  }
  function text(size) {
    var v = D[cat][size];
    var base = cat === 'joggers'
      ? size + ' — длина по спине ' + v[0] + ' / ширина по груди ' + v[1]
      : size + ' — длина ' + v[0] + ' / грудь ' + v[1];
    if (cat === 'hoodie') base += ' / рукав ' + v[2];
    return base + ' см' + ((cat !== 'joggers' && EST[size]) ? ' (ориентир)' : '');
  }

  [].slice.call(document.querySelectorAll('.t-product__option-title')).forEach(function (el) {
    var k = normSize((el.textContent || '').trim());
    if (hasData(k)) el.title = text(k);
  });

  var css = document.createElement('style');
  css.textContent = '.js-product .t-product__option-variants_buttons .t-product__option-item_image:hover .t-product__option-title,' +
    '.js-product .t-product__option-variants_buttons .t-product__option-item_color:hover .t-product__option-title{' +
    'display:inline!important;position:static!important;background:transparent!important;color:#111!important;' +
    'padding:0!important;border-radius:0!important;transform:none!important;text-decoration:none!important;font-weight:400!important}' +
    '.js-product .t-product__option-variants_buttons .t-product__option-item_image:hover .t-product__option-title:after,' +
    '.js-product .t-product__option-variants_buttons .t-product__option-item_color:hover .t-product__option-title:after{display:none!important}' +
    '.js-product .t-product__option-variants_buttons .t-product__option-item_image .t-product__option-checkmark,' +
    '.js-product .t-product__option-variants_buttons .t-product__option-item_color .t-product__option-checkmark,' +
    '.js-product .t-product__option-variants_buttons .t-product__option-item_image .t-product__option-checkmark::before,' +
    '.js-product .t-product__option-variants_buttons .t-product__option-item_image .t-product__option-checkmark::after{' +
    'border:0!important;outline:0!important;box-shadow:none!important}';
  document.head.appendChild(css);
  [].slice.call(document.querySelectorAll('.t-product__option-title_image')).forEach(function (el) {
    el.style.setProperty('padding', '0', 'important');
    el.style.setProperty('background', 'transparent', 'important');
    el.style.setProperty('color', '#111', 'important');
    el.style.setProperty('text-decoration', 'none', 'important');
    el.style.setProperty('font-weight', '400', 'important');
    el.style.setProperty('white-space', 'nowrap', 'important');
  });

  [].slice.call(document.querySelectorAll('.t-product__option-item')).forEach(function (el) {
    if (el.id === 'mt-size-link') return;
    el.style.setProperty('border', '0', 'important');
    el.style.setProperty('background', 'transparent', 'important');
    el.style.setProperty('padding', '0', 'important');
  });

  var tile = first.cloneNode(false);
  tile.id = 'mt-size-link';
  tile.removeAttribute('for');
  tile.className = String(first.className).replace(/_active/g, '');
  tile.style.cssText += ';cursor:pointer;white-space:nowrap;margin-left:auto;background:#fff;color:#111;font:600 13px Unbounded,Arial,sans-serif;display:inline-flex;align-items:center;justify-content:center;min-height:32px;padding:0 10px;box-sizing:border-box;';
  tile.style.setProperty('border', '1px solid rgba(0,0,0,.25)', 'important');
  tile.innerHTML = '<span style="font:600 13px Unbounded,Arial,sans-serif;letter-spacing:.01em">Размерная сетка</span>';
  first.parentNode.appendChild(tile);

  var parent = first.parentNode;
  var topRow = first.offsetTop;
  var lastTop = null;
  [].slice.call(parent.children).forEach(function (el) {
    if (el.id !== 'mt-size-link' && el.offsetTop === topRow) lastTop = el;
  });
  if (lastTop) {
    var gap = parent.getBoundingClientRect().right - lastTop.getBoundingClientRect().right;
    if (gap > 0.5) tile.style.setProperty('margin-right', Math.round(gap) + 'px', 'important');
  }

  var cols = cat === 'hoodie'
    ? ['A: длина', 'B: грудь', 'C: рукав']
    : cat === 'joggers'
      ? ['A: длина по спине', 'B: ширина по груди']
      : ['A: длина', 'B: грудь'];
  var note = cat === 'hoodie'
    ? 'A — длина, B — грудь, C — рукав'
    : cat === 'joggers'
      ? 'A — длина по спине, B — ширина по груди'
      : 'A — длина, B — грудь';
  function normSize(x) {
    var s = String(x || '').trim().toUpperCase().split(/[-\s]/)[0];
    if (s === '2XL') return 'XXL';
    if (s === '3XL') return 'XXXL';
    if (s === '4XL') return 'XXXXL';
    return s;
  }
  var pageSizes = {}, pageLabel = {};
  function addPageSize(raw) {
    var rawS = String(raw || '').trim();
    var k = normSize(rawS);
    if (D[cat][k]) {
      pageSizes[k] = 1;
      if (!pageLabel[k] && rawS) pageLabel[k] = rawS;
    }
  }
  [].slice.call(document.querySelectorAll('select option')).forEach(function (o) {
    var t = String(o.textContent || '').trim();
    addPageSize(t || o.value);
    if (o.value && normSize(o.value) !== normSize(t)) addPageSize(o.value);
  });
  [].slice.call(document.querySelectorAll('.t-product__option-title')).forEach(function (e) {
    addPageSize(e.textContent);
  });
  [].slice.call(document.querySelectorAll('.t-product__option-item')).forEach(function (e) {
    if (e.id === 'mt-size-link') return;
    addPageSize(e.textContent);
  });
  var hasPageSizes = Object.keys(pageSizes).length > 0;

  var rows = Object.keys(D[cat]).filter(function (s) {
    return hasData(s) && (!hasPageSizes || pageSizes[s]);
  }).map(function (s) {
    var v = D[cat][s], mark = (cat !== 'joggers' && EST[s]) ? '*' : '';
    var lbl = (cat === 'joggers' && pageLabel[s]) ? pageLabel[s] : s;
    return '<tr><td style="text-align:center;padding:6px 4px;border-bottom:1px solid rgba(0,0,0,.08)">' + lbl + '</td>' + v.map(function (x) {
      return '<td style="text-align:center;padding:6px 4px;border-bottom:1px solid rgba(0,0,0,.08)">' + x + mark + '</td>';
    }).join('') + '</tr>';
  }).join('');

  var mod = document.createElement('div');
  mod.id = 'mt-size-modal';
  mod.style.cssText = 'position:fixed;left:0;top:0;width:min(760px,calc(100vw - 24px));background:#fff;color:#111;border:1px solid rgba(0,0,0,.12);box-shadow:0 10px 30px rgba(0,0,0,.12);z-index:9999;display:none;overflow:hidden;opacity:0;transform:translateY(-8px);transition:opacity .18s ease,transform .18s ease;max-height:calc(100vh - 24px);';
  mod.innerHTML = '<div id="mt-size-panel" style="padding:16px 18px 14px;overflow:auto;max-height:calc(100vh - 24px);font:13px/1.45 Arial;position:relative">' +
    '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin:0 0 10px">' +
      '<div style="font:600 14px/1.2 Unbounded,Arial,sans-serif">Размерная сетка</div>' +
      '<button id="mt-size-close" type="button" aria-label="Закрыть" style="border:0;background:none;font-size:22px;line-height:1;cursor:pointer;color:#111;padding:0;margin:-2px 0 0">×</button>' +
    '</div>' +
    '<div id="mt-size-body" style="display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap">' +
      (IMG[cat] ? '<img src="' + IMG[cat] + '" alt="Схема замеров" style="display:block;width:220px;max-width:100%;height:auto;flex:0 0 220px">' : '') +
      '<div style="flex:1 1 280px;min-width:240px">' +
        '<table style="border-collapse:collapse;width:100%"><tr><th style="text-align:center;padding:6px 4px;border-bottom:1px solid rgba(0,0,0,.15)">Размер</th>' +
        cols.map(function (x) { return '<th style="text-align:center;padding:6px 4px;border-bottom:1px solid rgba(0,0,0,.15)">' + x + '</th>'; }).join('') + '</tr>' + rows + '</table>' +
        '<p style="margin:10px 0 0;color:#333">* ориентир, уточняем по образцу. ' + note + '. Сомневаетесь — напишите, подберём.</p>' +
      '</div>' +
    '</div>' +
  '</div>';
  document.body.appendChild(mod);

  function placeModal() {
    var r = tile.getBoundingClientRect();
    var w = Math.min(760, window.innerWidth - 24);
    var left = Math.min(Math.max(12, r.left), Math.max(12, window.innerWidth - w - 12));
    var top = r.bottom + 8;
    var h = mod.offsetHeight || 320;
    if (top + h > window.innerHeight - 12 && r.top - 8 - h > 12) top = Math.max(12, r.top - 8 - h);
    mod.style.width = w + 'px';
    mod.style.left = left + 'px';
    mod.style.top = top + 'px';
  }
  function openModal() {
    placeModal();
    mod.style.display = 'block';
    mod.style.opacity = '0';
    mod.style.transform = 'translateY(-8px)';
    requestAnimationFrame(function () {
      placeModal();
      mod.style.opacity = '1';
      mod.style.transform = 'translateY(0)';
    });
  }
  function closeModal() {
    mod.style.opacity = '0';
    mod.style.transform = 'translateY(-8px)';
    setTimeout(function () { if (mod.style.opacity === '0') mod.style.display = 'none'; }, 180);
  }

  tile.addEventListener('click', function (e) {
    e.preventDefault(); e.stopPropagation();
    if (mod.style.display === 'block' && mod.style.opacity === '1') closeModal(); else openModal();
  });
  mod.addEventListener('click', function (e) {
    if (e.target.id === 'mt-size-close') closeModal();
  });
  document.addEventListener('click', function (e) {
    if (mod.style.display !== 'block') return;
    if (mod.contains(e.target) || tile.contains(e.target)) return;
    closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });
  window.addEventListener('resize', function () { if (mod.style.display === 'block') placeModal(); });
  window.addEventListener('scroll', function () { if (mod.style.display === 'block') placeModal(); }, true);
}, 1200);
