/* mt-footer-domain-fix */
(function(){
function fixMtFooterLinks(){
var list=document.querySelectorAll('a[href*="muscle-tribe.tilda.ws"]');
for(var i=0;i<list.length;i++){
var h=list[i].getAttribute('href');
if(h){list[i].setAttribute('href',h.split('https://muscle-tribe.tilda.ws').join('https://muscletribe.ru').split('http://muscle-tribe.tilda.ws').join('https://muscletribe.ru'));}
}
}
fixMtFooterLinks();
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',fixMtFooterLinks);}
window.addEventListener('load',fixMtFooterLinks);
var mtFooterTimer=setInterval(fixMtFooterLinks,500);
setTimeout(function(){clearInterval(mtFooterTimer);},15000);
})();
