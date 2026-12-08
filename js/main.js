document.getElementById('y').textContent=new Date().getFullYear();
var fl=document.getElementById('flogo'),hl=document.querySelector('.logo img');if(fl&&hl)fl.src=hl.src;
(function(){var h=document.getElementById('tw');if(!h||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var P=[{t:'Votre partenaire pour innover et réussir votre transformation numérique',h:'innover'},{t:'Des logiciels sur mesure pour développer votre activité',h:'sur mesure'},{t:'Des études de faisabilité pour décider en toute confiance',h:'faisabilité'}];
var p=0,i=0,d=false;
function draw(){var c=P[p],s=c.t.slice(0,i),k=c.t.indexOf(c.h),a=s.slice(0,k),b=s.slice(k,k+c.h.length),e=s.slice(k+c.h.length);
h.textContent='';h.appendChild(document.createTextNode(a));var m=document.createElement('span');m.className='hi';m.textContent=b;h.appendChild(m);h.appendChild(document.createTextNode(e));var u=document.createElement('span');u.className='cur';h.appendChild(u);}
function tick(){var c=P[p];draw();
if(!d){if(i<c.t.length){i++;setTimeout(tick,45);}else{d=true;setTimeout(tick,2200);}}
else{if(i>0){i--;setTimeout(tick,22);}else{d=false;p=(p+1)%P.length;setTimeout(tick,350);}}}
i=0;tick();})();
(function(){var v=document.querySelector('.vals');if(!v||!('IntersectionObserver' in window))return;v.classList.add('js');var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){v.classList.add('go');o.disconnect();}})},{threshold:.35});o.observe(v);})();
var m=document.getElementById('menu');
document.getElementById('bg').onclick=function(){m.classList.toggle('open')};
m.addEventListener('click',function(e){if(e.target.tagName==='A')m.classList.remove('open')});
document.getElementById('f').addEventListener('submit',function(ev){
 ev.preventDefault();var d=new FormData(ev.target);
 var body='Nom : '+d.get('n')+'\nE-mail : '+d.get('e')+'\nBesoin : '+d.get('t')+'\n\n'+d.get('m');
 window.location.href='mailto:contact@bamasoft.bj?subject='+encodeURIComponent('Demande de devis – '+d.get('t'))+'&body='+encodeURIComponent(body);
 document.getElementById('msg').textContent='Votre messagerie va s’ouvrir pour finaliser l’envoi.';
});
