/* Rundgang aus Einzelfotos: jedes Bild fährt auf seinen Zielpunkt zu (Tür, Fenster), das nächste öffnet sich von dort. */
function Tour(el,st,o={}){
 const ruhe=matchMedia('(prefers-reduced-motion:reduce)').matches,esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');let i=-1,lauf=false,timer,akt=0,sek=o.sek||5,anim=[],ruf=0,sichtbar=false,wollte=!ruhe;
 el.classList.add('tour');el.classList.toggle('hoch',!!o.hoch);
 el.innerHTML=`<div class="buehne" role="group" aria-label="Rundgang"><img alt="" referrerpolicy="no-referrer"><img alt="" referrerpolicy="no-referrer"><p class="fehlt" hidden>Dieses Foto lädt gerade nicht.</p><div class="schild" aria-live="off"><b></b><span></span></div></div><div class="bed"><button data-z aria-label="Vorheriger Raum">←</button><button data-p></button><button data-v aria-label="Nächster Raum">→</button><span class="zahl"></span></div><div class="orte">${st.map((s,n)=>`<button data-n="${n}">${esc(s.name)}</button>`).join('')}</div>`;
 const $=s=>el.querySelector(s),im=[...el.querySelectorAll('img')],bu=$('.buehne');
 const laden=(m,u)=>new Promise((ja,nein)=>{m.onload=ja;m.onerror=nein;m.src=u;if(m.complete&&m.naturalWidth)ja()});
 function fahrt(m,s,vor){const r=bu.clientWidth/bu.clientHeight,b=m.naturalWidth/m.naturalHeight,d=(sek+1.4)*1000,opt={duration:d,easing:'cubic-bezier(.3,0,.5,1)',fill:'both'};m.style.objectPosition=`${s.x}% ${s.y}%`;m.style.transformOrigin=`${s.x}% ${s.y}%`;if(ruhe)return;
  if(b<r*.72)return m.animate([{objectPosition:`50% ${vor%2?88:12}%`,transform:'scale(1.02)'},{objectPosition:`50% ${vor%2?22:78}%`,transform:'scale(1.06)'}],opt);
  if(b>r*1.45)return m.animate([{objectPosition:`${s.x>50?8:92}% 50%`,transform:'scale(1.02)'},{objectPosition:`${s.x}% 50%`,transform:'scale(1.08)'}],opt);
  return m.animate([{transform:'scale(1.02)'},{transform:'scale(1.2)'}],opt)}
 async function geh(n){n=(n+st.length)%st.length;clearTimeout(timer);const meins=++ruf,s=st[n],alt=im[akt],neu=im[1-akt];i=n;
  $('.zahl').textContent=`${n+1} von ${st.length}`;el.querySelectorAll('[data-n]').forEach((b,k)=>b.setAttribute('aria-current',k===n));
  const c=$(`[data-n="${n}"]`),or=$('.orte');or.scrollTo({left:c.offsetLeft-or.offsetLeft-40,behavior:ruhe?'auto':'smooth'});
  let ok=true;try{await laden(neu,s.foto)}catch{ok=false}if(meins!==ruf)return;$('.fehlt').hidden=ok;$('.schild b').textContent=s.name;$('.schild span').textContent=s.text;
  neu.alt=`${s.name}: ${s.text}`;alt.alt='';neu.getAnimations().forEach(a=>a.cancel());neu.style.zIndex=1;alt.style.zIndex=0;
  if(ok){fahrt(neu,s,n);neu.animate([{opacity:0},{opacity:1}],{duration:ruhe?1:900,fill:'forwards',easing:'ease-out'})}else neu.style.opacity=0;alt.animate([{opacity:getComputedStyle(alt).opacity},{opacity:0}],{duration:ruhe?1:900,delay:ok&&!ruhe?500:0,fill:'both'});
  akt=1-akt;const v=new Image();v.referrerPolicy='no-referrer';v.src=st[(n+1)%st.length].foto;if(lauf)timer=setTimeout(()=>geh(i+1),sek*1000);else im[akt].getAnimations().forEach(a=>{if(a.effect.getTiming().duration>1500)a.pause()})}
 function spiel(an){lauf=an;$('[data-p]').textContent=an?'Pause':'Abspielen';clearTimeout(timer);im[akt].getAnimations().forEach(a=>{if(a.effect.getTiming().duration>1500)an?a.play():a.pause()});if(an)timer=setTimeout(()=>geh(i+1),sek*600)}
 $('[data-z]').onclick=()=>geh(i-1);$('[data-v]').onclick=()=>geh(i+1);$('[data-p]').onclick=()=>{wollte=!lauf;spiel(!lauf)};el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>geh(+b.dataset.n));
 el.onkeydown=e=>{if(e.key==='ArrowRight'){e.preventDefault();geh(i+1)}if(e.key==='ArrowLeft'){e.preventDefault();geh(i-1)}};
 let x0=null;bu.onpointerdown=e=>x0=e.clientX;bu.onpointerup=e=>{if(x0!==null&&Math.abs(e.clientX-x0)>45)geh(i+(e.clientX<x0?1:-1));x0=null};
 const io=new IntersectionObserver(([e])=>{sichtbar=e.isIntersecting;if(sichtbar&&wollte&&!lauf)spiel(true);if(!sichtbar&&lauf)spiel(false)},{threshold:.35});io.observe(bu);
 $('[data-p]').textContent='Abspielen';geh(0);return{ende(){clearTimeout(timer);io.disconnect();ruf++}}}
