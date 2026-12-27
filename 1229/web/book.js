/* book.js — 1·2차시 맨 위 띠: 제목, 글자 크기, 어디까지 봤는지 */
(function(){
  var w=document.querySelector('.wrap'),m=document.querySelector('.meta b'),h=document.querySelector('h1');
  var d=document.createElement('div');d.className='lbar';
  d.innerHTML='<b></b><button type="button" aria-label="글자 작게">가 −</button><button type="button" aria-label="글자 크게">가 ＋</button><i></i>';
  d.querySelector('b').textContent='AI 교안 제작 · '+m.textContent+' · '+h.textContent;
  document.body.insertBefore(d,document.body.firstChild);
  var S=[.9,1,1.12,1.25,1.4],n=1,B=d.querySelectorAll('button');
  try{var k=localStorage.getItem('bk-size');if(k!==null&&S[k])n=+k}catch(e){}
  function size(){w.style.zoom=S[n];document.body.style.setProperty('--z',S[n]);B[0].disabled=n==0;B[1].disabled=n==S.length-1;
    try{localStorage.setItem('bk-size',n)}catch(e){} go()}
  function go(){var e=document.documentElement,x=e.scrollHeight-e.clientHeight;d.querySelector('i').style.transform='scaleX('+(x>0?Math.min(1,e.scrollTop/x):0)+')'}
  B[0].onclick=function(){if(n>0){n--;size()}};B[1].onclick=function(){if(n<S.length-1){n++;size()}};
  window.addEventListener('scroll',go,{passive:true});window.addEventListener('resize',go);size();
})();
