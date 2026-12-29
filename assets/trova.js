(function(){
const el=id=>document.getElementById(id), K=Object.keys(D).sort((a,b)=>D[a].n.localeCompare(D[b].n,'it')), MAX=3;
const nor=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
let scelti=[], contato=false;
const e=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' e '+l[l.length-1];
function n(t,c,x){const o=document.createElement(t);if(c)o.className=c;if(x!=null)o.textContent=x;return o}
function band(k,w){const i=n('img');i.src=`${P}assets/flags/${k.toLowerCase()}.svg`;i.alt='';i.width=w||24;i.height=(w||24)*2/3;return i}
const comuni=l=>K.filter(k=>l.every(x=>D[k].b.includes(x)));
function sugg(){
  const box=el('tsug'), t=nor(el('tq').value); box.replaceChildren(); if(!t||scelti.length>=MAX) return;
  const r=K.filter(k=>!scelti.includes(k)&&nor(D[k].n).includes(t));
  r.sort((a,b)=>nor(D[b].n).startsWith(t)-nor(D[a].n).startsWith(t));
  if(!r.length){box.append(n('p','muted','Nessun Paese con questo nome.'));return}
  r.slice(0,6).forEach(k=>{const b=n('button','qopt');b.type='button';b.append(band(k),D[k].n);b.onclick=()=>aggiungi(k);box.append(b)});
}
function aggiungi(k){if(scelti.length<MAX&&!scelti.includes(k))scelti.push(k);el('tq').value='';disegna(true);if(scelti.length<2)el('tq').focus()}
function disegna(scrivi){
  const s=el('tscelti'); s.replaceChildren();
  scelti.forEach(k=>{const b=n('button','qopt on');b.type='button';b.setAttribute('aria-label','Togli '+D[k].n);b.append(band(k),D[k].n,n('span','tx','×'));
    b.onclick=()=>{scelti=scelti.filter(x=>x!==k);disegna(true)};s.append(b)});
  el('tlab').textContent=['Scegli il primo Paese','Aggiungi un secondo Paese','Se vuoi, aggiungi un terzo Paese','Hai scelto tre Paesi'][scelti.length];
  el('tq').hidden=scelti.length>=MAX; el('tq').placeholder=scelti.length?'Scrivi un altro Paese':'Scrivi un Paese, per esempio Ghana';
  sugg(); esito();
  if(scrivi) history.replaceState(null,'',scelti.length?'#'+scelti.map(k=>D[k].s).join('+'):location.pathname);
}
function esito(){
  const r=el('tris'); r.replaceChildren(); if(!scelti.length) return;
  const isole=scelti.filter(k=>!D[k].b.length);
  if(isole.length){r.append(n('p','tno',`${e(isole.map((k,i)=>i?D[k].g.replace(/^(Il|Lo|La|L'|I|Gli|Le)(?=[ A-Z])/,x=>x.toLowerCase()):D[k].g))} non ${isole.length>1||D[isole[0]].p?'hanno':'ha'} confini di terra. Prova con un altro Paese.`));return}
  if(scelti.length<2) return;
  const nomi=e(scelti.map(k=>D[k].n)), c=comuni(scelti);
  if(!c.length){
    r.append(n('p','tno',`Nessun Paese confina con ${nomi} insieme.`));
    if(scelti.length===3) [[0,1],[0,2],[1,2]].forEach(([a,b])=>{const x=comuni([scelti[a],scelti[b]]);
      if(x.length) r.append(n('p','muted',`Con ${D[scelti[a]].n} e ${D[scelti[b]].n}: ${e(x.map(k=>D[k].n))}.`))});
  } else {
    r.append(n('p','tsi',c.length===1?`${D[c[0]].g} ${D[c[0]].p?'confinano':'confina'} con ${nomi}.`:`${c.length} Paesi confinano con ${nomi}:`));
    const u=n('ul','nblist'); c.forEach(k=>{const l=n('li'),a=n('a','chip');a.href=`${P}paesi/${D[k].s}/`;const i=band(k,26);i.className='cflag';a.append(i,n('span','',D[k].n));l.append(a);u.append(l)}); r.append(u);
  }
  if(!contato&&window.goatcounter&&goatcounter.count){contato=true;goatcounter.count({path:'trova-paese-usato',title:'Ricerca Quale Paese confina con',event:true})}
}
function daHash(){
  const m=Object.fromEntries(K.map(k=>[D[k].s,k])); let h=''; try{h=decodeURIComponent(location.hash.slice(1))}catch(_){}
  const l=[...new Set(h.split('+').map(x=>m[x]).filter(Boolean))].slice(0,MAX);
  if(l.length){scelti=l;disegna(false)} return l.length;
}
el('trova').hidden=false; el('tq').addEventListener('input',sugg);
el('tq').addEventListener('keydown',ev=>{if(ev.key==='Enter'){ev.preventDefault();const b=el('tsug').querySelector('button');if(b)b.click()}});
document.querySelectorAll('a.es').forEach(a=>a.addEventListener('click',ev=>{ev.preventDefault();history.replaceState(null,'',a.getAttribute('href'));daHash();el('trova').scrollIntoView({block:'center'})}));
addEventListener('hashchange',daHash);
if(!daHash()) disegna(false);
})();
