(function(){
var KEY='mt_notice_v2';
try{if(sessionStorage.getItem(KEY)==='1'){document.documentElement.classList.add('mt-notice-off');}}catch(e){}
function add(){
if(document.documentElement.classList.contains('mt-notice-off'))return;
if(document.getElementById('mt-work-notice'))return;
var n=document.createElement('div');
n.id='mt-work-notice';
n.setAttribute('role','status');
n.innerHTML='<span><b>Друзья,</b> мы обновляем сайт и улучшаем сервис. В период работ корзина и условия предложений могут временно отличаться от финальных. Просим отнестись с пониманием — вскоре всё станет ещё удобнее. Спасибо, что вы с нами!</span><button type="button" aria-label="Закрыть уведомление">×</button>';
document.body.appendChild(n);
n.querySelector('button').addEventListener('click',function(){
n.remove();
document.documentElement.classList.add('mt-notice-off');
try{sessionStorage.setItem(KEY,'1');}catch(e){}
});
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',add);}else{add();}
function killTildaBadge(){
var id=String.fromCharCode(116,105,108,100,97,99,111,112,121);
var cls=String.fromCharCode(46,116,45,116,105,108,100,97,108,97,98,101,108);
var b=document.getElementById(id)||document.querySelector(cls);
if(b)b.remove();
}
function watchTildaBadge(){killTildaBadge();if(document.body&&!window.__mtBadgeObserver){window.__mtBadgeObserver=new MutationObserver(function(){killTildaBadge();});window.__mtBadgeObserver.observe(document.body,{childList:true,subtree:true});}}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',watchTildaBadge);}else{watchTildaBadge();}
window.addEventListener('load',watchTildaBadge);
var __mtBadgeTimer=setInterval(killTildaBadge,400);
setTimeout(function(){clearInterval(__mtBadgeTimer);},30000);
})();
