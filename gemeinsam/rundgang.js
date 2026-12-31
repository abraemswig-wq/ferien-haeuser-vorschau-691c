/* Film mit Kapiteln: #start (Bühne), #gang (Video), #ort, #ortt, #spur, #schau */
function Rundgang(K){const $=i=>document.getElementById(i),v=$('gang'),held=$('start'),spur=$('spur'),sch=$('schau');
spur.innerHTML=K.map(k=>`<button aria-label="Zu: ${k[1]}"><i></i></button>`).join('');const bal=[...spur.children];
function tick(){const t=v.currentTime;let a=0;K.forEach((k,i)=>{const e=K[i+1]?.[0]??v.duration;bal[i].style.setProperty('--p',Math.min(1,Math.max(0,(t-k[0])/(e-k[0]||1))));if(t>=k[0]-.05)a=i});if(t>0){$('ort').textContent=K[a][1];$('ortt').textContent=K[a][2]}if(!v.paused)requestAnimationFrame(tick)}
v.onplay=tick;v.onseeked=tick;const los=async()=>{await filmLaden(v);await v.play().catch(()=>{})};
function schau(an){held.classList.toggle('schau',an);sch.textContent=an?'Schließen':'Rundgang ansehen'}
sch.onclick=async()=>{const an=!held.classList.contains('schau');schau(an);if(an){await los();v.currentTime=0;held.scrollIntoView({behavior:RUHE?'auto':'smooth'})}};
bal.forEach((b,i)=>b.onclick=async()=>{schau(true);await los();v.currentTime=K[i][0]+.02});v.onclick=()=>v.paused?v.play():v.pause();
addEventListener('keydown',e=>e.key==='Escape'&&schau(false));
new IntersectionObserver(([e])=>{if(e.isIntersecting){if(!RUHE)los()}else{v.pause();schau(false)}},{threshold:.2}).observe(held)}
