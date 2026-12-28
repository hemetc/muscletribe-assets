/* mt-gender-switch — коллекции MAN / GRL / ВСЕ (дефолт ВСЕ, UNISEX в обеих) */
(function(){
 if(!/^(www.)?muscletribe.ru$/.test(location.hostname))return;
 var KEY='tfc_storepartuid[1780716421]';
 function currentGender(){
  var m=location.search.match(/tfc_storepartuid%5B1780716421%5D=([^&]+)/);
  if(!m){m=location.search.match(/tfc_storepartuid[1780716421]=([^&]+)/);}
  return m?decodeURIComponent(m[1]).toUpperCase():'';
 }
 function setParam(val){
  var u=new URL(location.href);
  if(val){u.searchParams.set(KEY,val);}else{u.searchParams.delete(KEY);}
  u.searchParams.delete('tfc_div');
  location.href=u.toString();
 }
 function nodeLabel(node){
  return (node.textContent||'').trim().replace(/\s+/g,' ').toUpperCase();
 }
 function hideBottomGender(){
  var wrappers=document.querySelectorAll('.t-store__filter-tree-wrapper, .js-store-filter-tree-container, .t-store__parts-switch-wrapper');
  wrappers.forEach(function(wrapper){
   wrapper.querySelectorAll('.t-store__filter-tree-line').forEach(function(line){
    var cb=line.querySelector('input[data-storepart-uid],input[name]');
    if(!cb)return;
    var v=(cb.getAttribute('data-storepart-uid')||cb.getAttribute('name')||'').toUpperCase();
    if(v==='MAN'||v==='GRL'||v==='UNISEX'){line.style.display='none';}
   });
   wrapper.querySelectorAll('.t-store__filter-tree-node, .js-store-parts-switcher, .t-store__parts-switch-btn').forEach(function(node){
    var v=nodeLabel(node);
    if(v==='MAN'||v==='GRL'||v==='UNISEX'){
     var line=node.closest('.t-store__filter-tree-line')||node;
     line.style.display='none';
    }
   });
  });
 }
 function reorderParts(){
  var order=['ФУТБОЛКИ','ХУДИ','ШАПКИ','ШТАНЫ','НОСКИ','АКСЕССУАРЫ','ПОСЛЕДНИЕ РАЗМЕРЫ'];
  function applyOrder(container, selector){
   var nodes=[].slice.call(container.querySelectorAll(selector));
   if(nodes.length<3) return;
   var byName={};
   nodes.forEach(function(n){ var k=nodeLabel(n); if(k) byName[k]=n; });
   var hasAny=order.some(function(name){ return byName[name]; });
   if(!hasAny) return;
   order.forEach(function(name){ if(byName[name]) container.appendChild(byName[name]); });
  }
  document.querySelectorAll('.t-store__filter-tree-wrapper').forEach(function(wrapper){
   applyOrder(wrapper, ':scope > .t-store__filter-tree-node, :scope > .js-store-parts-switcher');
  });
  // horizontal parts switcher tabs (if present)
  document.querySelectorAll('.t-store__parts-switch-wrapper').forEach(function(wrapper){
   applyOrder(wrapper, ':scope .t-store__parts-switch-btn, :scope .js-store-parts-switcher');
  });
 }
 function mount(){
  var wrap=document.querySelector('.js-store-filter-tree-container')||document.querySelector('.t-store__filter-tree-wrapper');
  if(!wrap)return false;
  hideBottomGender();
  reorderParts();
  if(document.getElementById('mt-gender-switch'))return true;
  var g=currentGender();var mode=(g==='MAN'||g==='GRL')?g:'ALL';
  var box=document.createElement('div');box.id='mt-gender-switch';
  box.innerHTML='<div class="mt-gs-title">Коллекция</div>'+
   '<div class="mt-gs-seg">'+
    '<button data-g="ALL">ВСЕ</button>'+
    '<button data-g="MAN">М</button>'+
    '<button data-g="GRL">Ж</button>'+
   '</div>'+
   '';
  wrap.parentNode.insertBefore(box,wrap);
  function paint(){box.querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-g')===mode)});}
  paint();
  box.querySelectorAll('button').forEach(function(b){
   b.addEventListener('click',function(){var v=b.getAttribute('data-g');mode=v;paint();setParam(v==='ALL'?'':v);});
  });
  return true;
 }
 mount();
 var tries=0,t=setInterval(function(){mount();hideBottomGender();reorderParts();if(++tries>80)clearInterval(t);},250);
 window.addEventListener('load',function(){mount();hideBottomGender();reorderParts();});
})();
