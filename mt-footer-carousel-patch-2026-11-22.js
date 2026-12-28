/* mt-footer-carousel-patch-2026-11-22 */
(function(){
  var MARK='mt-footer-carousel-patch-2026-11-22';
  function q(id){return document.querySelector('#rec1550521401 .tn-elem[data-elem-id="'+id+'"]');}
  function setText(id,text){var el=q(id);if(!el)return false;var atom=el.querySelector('.tn-atom');if(!atom)return false;var a=atom.querySelector('a');if(a){a.textContent=text;}else{atom.textContent=text;}return true;}
  function setHref(id,href){var el=q(id);if(!el)return false;var a=el.querySelector('a');if(!a)return false;a.setAttribute('href',href);return true;}
  function setLeft(id,px){var el=q(id);if(!el)return false;el.style.left=px+'px';el.setAttribute('data-field-left-value',String(px));return true;}
  function ensureHoodi(){if(true)return true;if(q('mt-hoodi-20261122'))return true;var before=q('176245264015125630');if(!before||!before.parentNode)return false;var clone=before.cloneNode(true);clone.setAttribute('data-elem-id','mt-hoodi-20261122');clone.classList.add('tn-elem__1550521401176245264015125630');clone.classList.add('tn-elem__1550521401mt-hoodi-20261122');/* inherit Zero font styles */clone.style.left='412px';clone.setAttribute('data-field-left-value','412');clone.setAttribute('data-field-width-value','50');var a=clone.querySelector('a');if(a){a.textContent='Худи';a.setAttribute('href','https://muscletribe.ru/catalog?tfc_storepartuid%5B1780716421%5D=%D0%A5%D1%83%D1%8B&tfc_div=:::');}before.parentNode.insertBefore(clone,before);return true;}
  function apply(){var root=document.getElementById('rec1550521401');if(!root)return;/* positions via CSS-normalize; JS sets text only */
    setText('176245261606111350','Шапки');
    setHref('176245261606111350','https://muscletribe.ru/catalog?tfc_storepartuid%5B1780716421%5D=%D0%A8%D0%B0%D0%BF%D0%BA%D0%B8&tfc_div=:::');
    setLeft('176245261606111350',372);
    var ex=q('mt-hoodi-20261122');if(ex){var src=q('176245264015125630');if(src){var sa=src.querySelector('a'),ea=ex.querySelector('a');if(sa&&ea){var cs=window.getComputedStyle(sa);ea.style.fontFamily=cs.fontFamily;ea.style.fontSize=cs.fontSize;ea.style.fontWeight=cs.fontWeight;ea.style.letterSpacing=cs.letterSpacing;ea.style.color=cs.color;}}}/* repair live clone font */
    /* hoodi clone disabled - sections from Store */
    setLeft('176245264015125630',512);
    setLeft('176245266474619360',652);
    setLeft('176245253652297060',792);
    setLeft('176245248769936900',120);
    setLeft('176245256035335360',340);
    setLeft('176245270822186520',620);
    var hours=q('176245270822186520');if(hours){hours.style.top='110px';hours.setAttribute('data-field-top-value','110');}
    setLeft('1762452453898',900);
    /* normalize contact icons: place each icon left of its text */
    (function(){
      var pairs=[['176245248767232070','176245248769936900',120],['176245253649837300','176245256035335360',340],['1762452442490','1762452453898',900]];
      pairs.forEach(function(pr){
        var ic=q(pr[0]),tx=q(pr[1]);if(!ic||!tx)return;
        var tl=pr[2];
        ic.style.left=(tl-30)+'px';ic.setAttribute('data-field-left-value',String(tl-30));
        ic.style.top='59px';ic.setAttribute('data-field-top-value','59');
      });
    })();
    root.querySelectorAll('a[href*="muscle-tribe.tilda.ws"]').forEach(function(a){var h=a.getAttribute('href')||'';a.setAttribute('href',h.replace(/https?:\/\/muscle-tribe.tilda.ws/g,'https://muscletribe.ru'));});
    root.setAttribute('data-mt-patch',MARK);
  }
  apply();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply);
  window.addEventListener('load',apply);
  var t=setInterval(apply,800); /* patched 22.11: keep running */
})();
