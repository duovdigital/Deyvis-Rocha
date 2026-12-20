(function(){
 var d=document,$=function(s){return d.querySelector(s)};
 // menu no celular
 var b=$('.abrir'),m=$('.menu');$('.topo').classList.remove('sem-js');
 function menu(v){m.classList.toggle('aberto',v);b.setAttribute('aria-expanded',v);b.setAttribute('aria-label',v?'Fechar menu':'Abrir menu')}
 b.addEventListener('click',function(){menu(!m.classList.contains('aberto'))});
 m.addEventListener('click',function(e){if(e.target.closest('a'))menu(false)});
 d.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('aberto')){menu(false);b.focus()}});
 // cabeçalho: o fundo aparece aos poucos nos primeiros 220 px de rolagem
 if(d.body.classList.contains('inicial')){var t=$('.topo'),fundo=function(){t.style.setProperty('--f',Math.min(1,Math.max(0,scrollY/220)).toFixed(3));t.classList.toggle('rolou',scrollY>90)};
  addEventListener('scroll',fundo,{passive:true});fundo();}
 // menu: marca a seção em que a pessoa está
 var it=[].slice.call(d.querySelectorAll('.menu a[href^="#"]')).map(function(l){return{l:l,s:$(l.getAttribute('href'))}}).filter(function(x){return x.s});
 if(it.length){var atual=function(){var y=innerHeight*.35,k=0;it.forEach(function(x,i){if(x.s.getBoundingClientRect().top<=y)k=i});
   if(scrollY+innerHeight>=d.documentElement.scrollHeight-4)k=it.length-1;
   it.forEach(function(x,i){if(i===k)x.l.setAttribute('aria-current','true');else x.l.removeAttribute('aria-current')})};
  addEventListener('scroll',atual,{passive:true});addEventListener('resize',atual);atual();}
 // contato flutuante: aparece depois da abertura e some no contato e no rodapé
 var f=$('.flutua'),ab=$('.abertura');
 if(f&&ab&&'IntersectionObserver' in window){var fora={};
  var io=new IntersectionObserver(function(es){es.forEach(function(e){fora[e.target.className]=e.isIntersecting});
   f.classList.toggle('ver',!Object.keys(fora).some(function(k){return fora[k]}))});
  [ab,$('.contato'),$('.rodape')].forEach(function(x){if(x)io.observe(x)});}
 // aviso de cookies: vale 12 meses
 var a=$('.aviso'),K='via-cookies',s=null;try{s=JSON.parse(localStorage.getItem(K))}catch(e){}
 function medir(){d.documentElement.style.setProperty('--aviso',a.hidden?'0px':(a.offsetHeight+12)+'px')}
 a.hidden=!!(s&&Date.now()-s.em<31536e6);medir();addEventListener('resize',medir);
 a.addEventListener('click',function(e){var x=e.target.closest('[data-escolha]');if(!x)return;try{localStorage.setItem(K,JSON.stringify({escolha:x.dataset.escolha,em:Date.now()}))}catch(e){}a.hidden=true;medir()});
 $('[data-cookies]').addEventListener('click',function(){a.hidden=false;medir();a.querySelector('button').focus()});
})();
