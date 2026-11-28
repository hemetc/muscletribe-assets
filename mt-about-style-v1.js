/**
 * MT — только стили блока «О нас» (без подмены текста).
 * Текст теперь нативный в Tilda: «сила в статике».
 */
(function () {
  if (document.getElementById('mt-about-style')) return;
  var c = document.createElement('style');
  c.id = 'mt-about-style';
  c.textContent =
    '#rec1520244201{background:#fff!important}' +
    '#rec1520244201 .t396__artboard,#rec1520244201 .t396__carrier,#rec1520244201 .t396__filter{background-color:#fff!important}' +
    '#rec1520244201 .tn-elem__15202442011762333325430{top:56px!important}' +
    '#rec1520244201 .tn-elem__15202442011762333325430 .tn-atom{color:#757575!important}' +
    '#rec1520244201 .tn-elem__15202442011762333325430 .tn-atom span{color:#191919!important}' +
    '#rec1520244201 .tn-elem__15202442011762333325430 .tn-atom span[style*="226, 96, 47"]{color:#fff!important}' +
    '#rec1520244201 .tn-elem__15202442011762333764950,#rec1520422041{display:none!important}' +
    '@media(max-width:640px){' +
    '#rec1520244201 .tn-elem__15202442011762333325430{left:23px!important;width:calc(100% - 46px)!important;top:20px!important}' +
    '#rec1520244201 .tn-atom{font-size:14px!important;line-height:1.4!important}}';
  (document.head || document.documentElement).appendChild(c);
})();
