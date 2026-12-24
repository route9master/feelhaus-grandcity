(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),mob=ios||/Android/.test(ua);
var num=function(){return ['010','4655','8178'].join('')};
var last=null;
function open(d){last=document.activeElement;d.hidden=false;document.documentElement.classList.add('lock');var f=$$('button',d).filter(function(x){return x.offsetParent})[0];if(f)f.focus({preventScroll:true})}
function close(d){d.hidden=true;document.documentElement.classList.remove('lock');if(last&&last.focus)last.focus({preventScroll:true})}
function sms(body){
  if(mob){location.href='sms:'+num()+(ios?'&':'?')+'body='+encodeURIComponent(body);return}
  qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];
  var q=qrcode(0,'M');q.addData('SMSTO:'+num()+':'+body);q.make();
  $('#qrc').innerHTML=q.createSvgTag({cellSize:6,margin:12,scalable:true});open($('#qr'));
}
$$('[data-sms]').forEach(function(b){b.onclick=function(){sms('[그랑시티 필하우스] 분양 상담 문의드립니다.')}});
$$('.form').forEach(function(f){
  f.phone.oninput=function(){var v=f.phone.value.replace(/\D/g,'').slice(0,11);f.phone.value=v.length>10?v.replace(/(\d{3})(\d{4})(\d+)/,'$1-$2-$3'):v.length>6?v.replace(/(\d{3})(\d{3})(\d+)/,'$1-$2-$3'):v};
  if(f.date){var n=new Date();f.date.min=new Date(n-n.getTimezoneOffset()*6e4).toISOString().slice(0,10)}
  f.onsubmit=function(e){e.preventDefault();var er=$('.err',f),bad=function(m,x){er.textContent=m;x.focus()};er.textContent='';
    if(!f.name.value&&!f.elements.name.value.trim())return bad('이름을 입력해 주세요',f.elements.name);
    if(!/^01\d{8,9}$/.test(f.phone.value.replace(/\D/g,'')))return bad('연락처를 확인해 주세요',f.phone);
    if(!f.agree.checked)return bad('개인정보 수집·이용에 동의해 주세요',f.agree);
    var L=['[그랑시티 필하우스 '+(f.date?'방문예약':'관심고객')+']','이름: '+f.elements.name.value.trim(),'연락처: '+f.phone.value];
    if(f.date){if(f.elements.type.value)L.push('관심타입: '+f.elements.type.value);if(f.date.value||f.time.value)L.push('방문희망: '+(f.date.value+' '+f.time.value).trim())}
    sms(L.join('\n'))};
});
$$('[role=tablist]').forEach(function(L){var tabs=$$('[role=tab]',L);tabs.forEach(function(t,i){t.tabIndex=i?-1:0;t.onclick=function(){tabs.forEach(function(o){var on=o===t;o.setAttribute('aria-selected',on);o.tabIndex=on?0:-1;$('#'+o.getAttribute('aria-controls')).hidden=!on})};
  t.onkeydown=function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){var n=tabs[(i+d+tabs.length)%tabs.length];n.click();n.focus()}}})});
var lb=$('#lb');$$('.zoom').forEach(function(b){b.onclick=function(){var i=$('img',lb);i.src=b.dataset.zoom;i.alt=$('img',b).alt;open(lb)}});
$$('.lb').forEach(function(d){d.onclick=function(e){if(e.target===d||e.target.closest('.x')||(d===lb&&e.target.tagName==='DIV'))close(d)}});
var pop=$('#pop'),K='fh3-pop',day=new Date().toDateString(),seen={};try{seen=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
var ps=$$('.pc',pop);
function left(){return ps.filter(function(p){return !p.hidden})}
function shut(p,keep){p.hidden=true;if(keep){seen[p.id]=day;try{localStorage.setItem(K,JSON.stringify(seen))}catch(e){}}var l=left();if(!l.length)close(pop);else $('.px',l[0]).focus({preventScroll:true})}
ps.forEach(function(p){if(seen[p.id]===day)p.hidden=true;$('.px',p).onclick=function(){shut(p)};$('.pt',p).onclick=function(){shut(p,true)}});
pop.onclick=function(e){if(e.target===pop||e.target.closest('.go'))left().forEach(function(p){shut(p)})};
document.addEventListener('keydown',function(e){var d=$('.lb:not([hidden])')||(!pop.hidden?pop:null);if(!d)return;
  if(e.key==='Escape')return d===pop?shut(left()[0]):close(d);
  if(e.key==='Tab'){var f=$$('a[href],button',d).filter(function(x){return x.offsetParent}),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
if(left().length){open(pop);pop.focus({preventScroll:true})}
var nv=$('nav'),mb=$('.mb');mb.onclick=function(){mb.setAttribute('aria-expanded',nv.classList.toggle('open'))};
var na=$$('nav a'),ns=na.map(function(a){return $(a.getAttribute('href'))});
na.forEach(function(a){a.addEventListener('click',function(){nv.classList.remove('open');mb.setAttribute('aria-expanded',false)})});
function spy(){var c=0;ns.forEach(function(s,i){if(s.getBoundingClientRect().top<innerHeight*.35)c=i});na.forEach(function(a,i){a.classList.toggle('on',i===c)});$('.up').classList.toggle('show',scrollY>500)}
addEventListener('scroll',spy,{passive:true});spy();
})();
