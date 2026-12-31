(()=>{const $=i=>document.getElementById(i),iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),de=k=>new Date(k+'T12:00').toLocaleDateString('de-DE',{day:'numeric',month:'long'});
const heute=iso(new Date());$('von').min=$('bis').min=heute;
$('von').onchange=()=>{if(!$('von').value)return;const n=new Date($('von').value+'T12:00');n.setDate(n.getDate()+1);$('bis').min=iso(n);if($('bis').value&&$('bis').value<$('bis').min)$('bis').value=''};
let weg='booking';document.querySelectorAll('[data-weg]').forEach(b=>b.onclick=()=>weg=b.dataset.weg);
$('f').onsubmit=e=>{e.preventDefault();const a=$('von').value,b=$('bis').value,g=$('g').value,x=H.belegt.find(t=>a<t.e&&b>t.a);
 if(b<=a){$('m').textContent='Die Abreise muss nach der Anreise liegen.';return}
 if(x){$('m').textContent=`Vom ${de(x.a)} bis ${de(x.e)} ist schon belegt. Bitte wähle andere Tage.`;return}
 const u=new URL(H.links[weg]);(weg==='booking'?[['checkin',a],['checkout',b],['group_adults',g],['group_children',0],['no_rooms',1]]:[['check_in',a],['check_out',b],['adults',g]]).forEach(p=>u.searchParams.set(...p));
 $('m').textContent=`${weg==='booking'?'Booking':'Airbnb'} öffnet sich mit deinen Daten in einem neuen Tab.`;open(u.href,'_blank','noopener')}})();
