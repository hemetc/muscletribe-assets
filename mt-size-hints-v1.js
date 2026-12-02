// MUSCLE TRIBE — подсказки размеров + скрытая размерная сетка (v2, 01.12.2026)
// ВАЖНО: HEAD не должен расти выше ~46–48 КБ — Tilda обрезает страницы.
setTimeout(function () {
  if (window.MT_SZ) return;
  window.MT_SZ = 1;
  var D = {
    tshirt: {
      XXS: [64, 50, 29, 16], XS: [66, 53, 30, 17], S: [68, 56, 31, 18],
      M: [70, 60, 31, 19], L: [75, 63, 32, 20], XL: [77, 67, 33, 21],
      XXL: [79, 70, 34, 22], XXXL: [81, 73, 35, 23], XXXXL: [83, 76, 36, 24]
    },
    hoodie: {
      XXS: [64, 51, 50], XS: [66, 54, 51], S: [68, 56, 52],
      M: [69, 58, 53], L: [71, 60, 55], XL: [73, 63, 56],
      XXL: [75, 66, 57], XXXL: [77, 69, 58], XXXXL: [79, 72, 59]
    }
  };
  var MAP = { '982801956003': 'tshirt', '116215902803': 'hoodie' };
  var EST = { XXS: 1, XS: 1, XXXL: 1, XXXXL: 1 };
  var m = location.pathname.match(/tproduct\/(\d+)/);
  var cat = m && MAP[m[1]];
  if (!cat) return;
  var old = document.getElementById('mt-size-block');
  if (old) old.parentNode.removeChild(old);
  var first = document.querySelector('.t-product__option-item');
  if (!first || !first.parentNode) return;
  function text(size) {
    var v = D[cat][size];
    return size + ' — длина ' + v[0] + ' / грудь ' + v[1] + ' / рукав ' + v[2] +
      (cat === 'tshirt' ? ' / плечо ' + v[3] : '') + ' см' + (EST[size] ? ' (ориентир)' : '');
  }
  [].slice.call(document.querySelectorAll('.t-product__option-title')).forEach(function (el) {
    var s = (el.textContent || '').trim();
    if (D[cat][s]) el.title = text(s);
  });
  var css = document.createElement('style');
  css.textContent = '.js-product .t-product__option-variants_buttons .t-product__option-item_image:hover .t-product__option-title,' +
    '.js-product .t-product__option-variants_buttons .t-product__option-item_color:hover .t-product__option-title{' +
    'display:inline!important;position:static!important;background:transparent!important;color:#111!important;' +
    'padding:0!important;border-radius:0!important;transform:none!important;text-decoration:none!important;font-weight:400!important}' +
    '.js-product .t-product__option-variants_buttons .t-product__option-item_image:hover .t-product__option-title:after,' +
    '.js-product .t-product__option-variants_buttons .t-product__option-item_color:hover .t-product__option-title:after{display:none!important}' +
    // Специфичность выше, чем у Tilda (.item_image .checkmark и .item_active .checkmark), иначе не перебивает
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
  var cols = cat === 'tshirt' ? ['A: длина', 'B: грудь', 'C: рукав', 'D: плечо'] : ['A: длина', 'B: грудь', 'C: рукав'];
  var rows = Object.keys(D[cat]).map(function (s) {
    var v = D[cat][s], mark = EST[s] ? '*' : '';
    return '<tr><td style="text-align:center">' + s + '</td>' + v.map(function (x) {
      return '<td style="text-align:center">' + x + mark + '</td>';
    }).join('') + '</tr>';
  }).join('');
  var mod = document.createElement('div');
  mod.id = 'mt-size-modal';
  mod.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;display:none;align-items:center;justify-content:center;';
  mod.innerHTML = '<div style="background:#fff;color:#111;padding:24px;max-width:560px;width:90%;max-height:80vh;overflow:auto;position:relative;font:14px/1.5 Arial">' +
    '<button id="mt-size-close" style="position:absolute;right:12px;top:10px;border:0;background:none;font-size:22px;cursor:pointer">&times;</button>' +
    '<h3 style="margin:0 0 12px">Размерная сетка</h3>' +
    '<table style="border-collapse:collapse;width:100%"><tr><th style="text-align:center">Размер</th>' +
    cols.map(function (x) { return '<th style="text-align:center">' + x + '</th>'; }).join('') + '</tr>' + rows + '</table>' +
    '<p style="margin:12px 0 0">* ориентир, уточняем по образцу. A — длина, B — грудь, C — рукав' +
    (cat === 'tshirt' ? ', D — плечо' : '') + '. Сомневаетесь — напишите, подберём.</p></div>';
  document.body.appendChild(mod);
  tile.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); mod.style.display = 'flex'; });
  mod.addEventListener('click', function (e) { if (e.target === mod || e.target.id === 'mt-size-close') mod.style.display = 'none'; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') mod.style.display = 'none'; });
}, 1200);
