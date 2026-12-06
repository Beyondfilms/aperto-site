(function(){
  /* language menu: tap to open on touch screens */
  var l=document.querySelector('.ap-lang'),b=document.querySelector('.ap-lang-btn');
  if(l&&b){b.addEventListener('click',function(e){e.stopPropagation();l.classList.toggle('open')});document.addEventListener('click',function(){l.classList.remove('open')})}
  /* referral: remember ?ref=NAME and add it to every Lemon Squeezy checkout link */
  try{var p=new URLSearchParams(location.search).get('ref');if(p)localStorage.setItem('aperto_ref',p.toLowerCase().replace(/[^a-z0-9-]/g,''))}catch(e){}
  var r='';try{r=localStorage.getItem('aperto_ref')||''}catch(e){}
  if(r){document.querySelectorAll('a[href*="lemonsqueezy.com"]').forEach(function(a){a.href+=(a.href.indexOf('?')>-1?'&':'?')+'checkout[custom][ref]='+encodeURIComponent(r)})}
  /* contact form */
  var f=document.getElementById('ap-contact');
  if(f){f.addEventListener('submit',function(e){e.preventDefault();
    var d={name:f.name.value.trim(),email:f.email.value.trim(),message:f.message.value.trim()};
    var ep=f.getAttribute('data-endpoint'),ok=document.getElementById('ap-form-ok');
    function done(){ok.style.display='block';f.reset()}
    if(ep){fetch(ep,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)}).then(function(x){if(x.ok)done();else location.href='mailto:'+f.getAttribute('data-mail')}).catch(function(){location.href='mailto:'+f.getAttribute('data-mail')})}
    else{location.href='mailto:'+f.getAttribute('data-mail')+'?subject='+encodeURIComponent('Aperto website message from '+d.name)+'&body='+encodeURIComponent(d.message+'\n\n'+d.name+' <'+d.email+'>');done()}
  })}
})();

document.addEventListener('DOMContentLoaded',function(){var KEY='aperto_consent',b=document.getElementById('ap-cookie');if(!b)return;
function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
function set(v){try{localStorage.setItem(KEY,v)}catch(e){}b.hidden=true;if(v==='all'&&window.apLoadGTM)window.apLoadGTM();if(v!=='all'&&window.__gtm){location.reload()}}
if(!get())b.hidden=false;
document.getElementById('ap-ck-yes').onclick=function(){set('all')};
document.getElementById('ap-ck-no').onclick=function(){set('necessary')};
var o=document.getElementById('ap-ck-open');if(o)o.onclick=function(e){e.preventDefault();b.hidden=false};});
