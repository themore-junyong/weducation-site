
(function(){
  (function(){var tb=document.querySelectorAll('.ptabs [role=tab]');tb.forEach(function(b,i){b.addEventListener('click',function(){tb.forEach(function(x,k){x.setAttribute('aria-selected',k===i?'true':'false');document.getElementById('pp'+k).hidden=k!==i})})})})();

  function copy(text,el,done){
    var ok=function(){el.textContent=done};
    try{navigator.clipboard.writeText(text).then(ok,function(){sel(el)})}catch(e){sel(el)}
  }
  function sel(el){var t=el.previousElementSibling;if(!t)return;var r=document.createRange();r.selectNodeContents(t);var s=getSelection();s.removeAllRanges();s.addRange(r);el.textContent='선택됨, 직접 복사하세요'}
  var cm=document.getElementById('copyMail');if(cm)cm.addEventListener('click',function(){copy(document.getElementById('mailAddr').textContent,this,'복사됨')});

  (function(){
    var t=document.getElementById('trk'); if(!t)return;
    var sl=t.querySelectorAll('.slide'), dots=document.querySelectorAll('#dotsT button'), cnt=document.getElementById('countT'), cur=0;
    function go(i){cur=(i+sl.length)%sl.length;t.scrollTo({left:sl[cur].offsetLeft-t.offsetLeft,behavior:'smooth'});mark()}
    function mark(){dots.forEach(function(d,k){d.setAttribute('aria-selected',k===cur?'true':'false')});cnt.textContent=(cur+1)+' / '+sl.length}
    document.getElementById('prevT').addEventListener('click',function(){go(cur-1)});
    document.getElementById('nextT').addEventListener('click',function(){go(cur+1)});
    dots.forEach(function(d,k){d.addEventListener('click',function(){go(k)})});
    t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();go(cur+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(cur-1)}});
    var to;t.addEventListener('scroll',function(){clearTimeout(to);to=setTimeout(function(){var i=Math.round(t.scrollLeft/t.clientWidth);if(i!==cur){cur=i;mark()}},80)});
  })();
  var pb=document.getElementById('propBtn');if(pb)pb.addEventListener('click',function(){var t=document.getElementById('topic');if(t&&!t.value)t.value='교육 제안서를 받아 보고 싶습니다. (대상·차시는 아래에 적었습니다)';});
  (function(){var g=document.getElementById('tgal');if(!g)return;function mv(d){g.scrollBy({left:d*(g.querySelector('.tcard').offsetWidth+16),behavior:'smooth'})}
    document.getElementById('prevG').addEventListener('click',function(){mv(-1)});document.getElementById('nextG').addEventListener('click',function(){mv(1)});
    g.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();mv(1)}if(e.key==='ArrowLeft'){e.preventDefault();mv(-1)}})})();
  var form=document.getElementById('askForm'), st=document.getElementById('outStatus'), btn=document.getElementById('sendBtn');
  if(form)form.addEventListener('submit',function(e){
    e.preventDefault();
    if(!form.reportValidity())return;
    if(document.getElementById('hp').value)return;
    var data={}; new FormData(form).forEach(function(v,k){if(k!=='_honey')data[k]=v});
    data._subject='[위듀케이션 교육 문의] '+(data['기관']||'');
    data._template='table'; data._captcha='false';
    btn.disabled=true; btn.textContent='보내는 중…'; st.className='status'; st.textContent='';
    fetch('https://formsubmit.co/ajax/weducation27@gmail.com',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)})
      .then(function(r){return r.json().then(function(j){if(!r.ok||String(j.success)!=='true')throw new Error(j.message||'전송 실패');return j})})
      .then(function(){form.reset();st.textContent='문의가 접수되었습니다. 1~2일 안에 회신 드리겠습니다.';btn.textContent='보냈습니다'})
      .catch(function(){st.className='status err';st.textContent='보내지 못했습니다. 잠시 뒤 다시 누르시거나 weducation27@gmail.com 로 메일 주세요.';btn.disabled=false;btn.textContent='문의 보내기'});
  });
})();
/* 문의하기: 전화·문자 연결 (번호를 넣으면 켜짐) */
(function(){var PHONE='010-2731-7714';var b=document.getElementById('askBtn');if(!b||!PHONE)return;var n=PHONE.replace(/[^0-9]/g,'');
  var sh=document.createElement('div');sh.className='asksheet';sh.hidden=true;
  sh.innerHTML='<div class="askbox" role="dialog" aria-label="문의하기"><b>문의하기</b><span>'+PHONE+'</span><a class="btn pri" href="tel:'+n+'">전화하기</a><a class="btn sec" href="sms:'+n+'">문자 보내기</a><button type="button" class="askx">닫기</button></div>';
  document.body.appendChild(sh);b.addEventListener('click',function(e){e.preventDefault();sh.hidden=false});
  sh.addEventListener('click',function(e){if(e.target===sh||e.target.className==='askx')sh.hidden=true});})();
/* 대표 프로그램에서 넘어오면 주제 칸 채우기 */
(function(){var t=document.getElementById('topic');if(!t)return;var p=new URLSearchParams(location.search).get('p');if(p&&!t.value)t.value='['+p+'] 프로그램을 문의합니다. ';})();
