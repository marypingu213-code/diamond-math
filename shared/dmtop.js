/* 右上角「學生掃碼」。頁面可設定 window.DMQR_OPTION={label:()=>文字, checked:()=>布林, url:(勾選)=>網址} 加一個勾選項目 */
(function(){
 var BASE='https://marypingu213-code.github.io/';
 function pageUrl(){
  if(/^https?:$/.test(location.protocol)&&/github\.io$/.test(location.hostname))return location.origin+location.pathname.replace(/index\.html?$/,'');
  var p=location.pathname.split('/').filter(Boolean);var i=p.lastIndexOf('diamond-math');
  if(i>=0){var rest=p.slice(i+1).filter(function(x){return !/\.html?$/.test(x)});return BASE+'diamond-math/'+(rest.length?rest.join('/')+'/':'')}
  return location.href}
 function lib(cb){if(typeof qrcode==='function')return cb();var s=document.createElement('script');
  var me=document.querySelector('script[src*="dmtop.js"]');s.src=(me?me.src.replace(/dmtop\.js.*$/,''):BASE+'diamond-math/shared/')+'qrcode.js';s.onload=cb;s.onerror=cb;document.head.appendChild(s)}
 function modal(){var m=document.getElementById('dmqr-modal');if(m)return m;
  m=document.createElement('div');m.id='dmqr-modal';
  m.setAttribute('style','position:fixed;inset:0;z-index:10000;background:rgba(20,20,30,.55);display:flex;align-items:center;justify-content:center;padding:16px');
  m.innerHTML='<div role="dialog" aria-modal="true" aria-label="學生掃碼進入" style="background:#fff;border-radius:20px;padding:22px 24px;max-width:380px;width:100%;text-align:center;font-family:\'Noto Sans TC\',\'Microsoft JhengHei\',sans-serif;color:#1b2830;box-shadow:0 10px 40px rgba(0,0,0,.3)">'+
   '<div style="font-weight:900;font-size:22px;line-height:1.3;color:#ad1457;margin-bottom:4px">📱 學生掃碼進入</div>'+
   '<div style="font-size:15px;color:#555;margin-bottom:12px">用手機或平板的相機掃描，就能打開這個活動。</div>'+
   '<div id="dmqr-img" style="width:260px;max-width:100%;margin:0 auto"></div>'+
   '<label id="dmqr-opt" style="display:none;align-items:center;justify-content:center;gap:8px;margin-top:10px;font-weight:700;font-size:16px;cursor:pointer"><input type="checkbox" id="dmqr-chk" style="width:20px;height:20px;accent-color:#ad1457"><span id="dmqr-optt"></span></label>'+
   '<div id="dmqr-url" style="font-size:12px;color:#777;word-break:break-all;margin:10px 0 14px"></div>'+
   '<div style="display:flex;gap:10px;justify-content:center"><button type="button" id="dmqr-copy" style="font-weight:700;font-size:17px;line-height:1;font-family:inherit;padding:11px 22px;border-radius:999px;border:2px solid #ad1457;background:#fff;color:#ad1457;cursor:pointer">複製網址</button>'+
   '<button type="button" id="dmqr-close" style="font-weight:700;font-size:17px;line-height:1;font-family:inherit;padding:11px 28px;border-radius:999px;border:2px solid #ad1457;background:#ad1457;color:#fff;cursor:pointer">關閉</button></div></div>';
  document.body.appendChild(m);
  var close=function(){m.style.display='none'};
  m.addEventListener('click',function(e){if(e.target===m)close()});
  m.querySelector('#dmqr-close').onclick=close;
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.style.display!=='none')close()});
  return m}
 function draw(m,url){m.querySelector('#dmqr-url').textContent=url;var box=m.querySelector('#dmqr-img');box.innerHTML='產生中…';
  lib(function(){if(typeof qrcode!=='function'){box.textContent='QR Code 載入失敗，請直接使用下面的網址。';return}
   var q=qrcode(0,'M');q.addData(url);q.make();box.innerHTML=q.createSvgTag({cellSize:6,margin:2,scalable:true})})}
 window.DMQR=function(){
  if(typeof window.DMQR_PAGE==='function')return window.DMQR_PAGE();
  var m=modal(),O=window.DMQR_OPTION,opt=m.querySelector('#dmqr-opt'),chk=m.querySelector('#dmqr-chk');
  var cur=function(){return O?O.url(chk.checked):pageUrl()};
  if(O){opt.style.display='flex';m.querySelector('#dmqr-optt').textContent=O.label();chk.checked=!!(O.checked&&O.checked());chk.onchange=function(){draw(m,cur())}}else opt.style.display='none';
  m.querySelector('#dmqr-copy').onclick=function(){var u=cur(),b=this;var ok=function(){b.textContent='已複製 ✓';setTimeout(function(){b.textContent='複製網址'},1500)};
   if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(ok,function(){prompt('請複製網址',u)});else prompt('請複製網址',u)};
  m.style.display='flex';draw(m,cur());m.querySelector('#dmqr-close').focus()};
 window.DMQR_URL=pageUrl;
})();
