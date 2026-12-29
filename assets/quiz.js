/* Quiz sui confini: tre livelli, dieci domande sempre diverse, soluzioni solo alla fine. Nessun dato inviato né salvato. */
(function(){
const el=id=>document.getElementById(id), box=el('quiz'), TOT=10, n=k=>Q[k].b.length;
const NOTI=new Set('IT FR ES PT DE AT CH BE NL LU PL GR IE GB DK NO SE FI HU RO HR SI UA TR RU CN IN EG MA TN DZ LY KE TZ ZA NG ET SN US CA MX BR AR CL PE CO VE UY PY BO EC IR IQ IL SA TH VN PK NP KR KP MN SM VA MC AL BG CZ SK PA CR GT SY JO LB AE QA RS'.split(' '));
const LIV={
  f:{n:'Facile',d:'Paesi noti, da uno a quattro confinanti. Ti diciamo quanti cercarne.',k:k=>NOTI.has(k)&&n(k)>=1&&n(k)<=4},
  e:{n:'Esperto',d:'Da cinque confinanti in su, spesso Paesi meno noti.',k:k=>n(k)>=8||(n(k)>=5&&!NOTI.has(k))},
  m:{n:'Medio',d:'Paesi noti con più confinanti, o meno noti con pochi.',k:k=>n(k)>0&&!LIV.f.k(k)&&!LIV.e.k(k)}};
const codes=Object.keys(Q), POOL=Object.fromEntries('fme'.split('').map(l=>[l,codes.filter(LIV[l].k)])), usati={f:new Set(),m:new Set(),e:new Set()};
let liv='m', dom=[], i=0, sfida=null, badgeQ=null;
const mesc=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const uno=(k,x)=>`${k} ${k===1?x[0]:x[1]}`;
const ev=p=>{if(window.goatcounter&&goatcounter.count)goatcounter.count({path:p,title:p,event:true})};
function E(t,c,x){const o=document.createElement(t);if(c)o.className=c;if(x!=null)o.textContent=x;return o}
function B(x,c,f){const b=E('button','btn'+(c?' '+c:''),x);b.type='button';b.onclick=f;return b}
function band(k,w){const g=E('img');g.src=`${P}assets/flags/${k.toLowerCase()}.svg`;g.alt='';g.width=w||24;g.height=Math.round((w||24)*2/3);return g}
const su=sempre=>{const y=box.getBoundingClientRect().top+scrollY-(document.querySelector('header.site')||box).offsetHeight-12;if(sempre||scrollY>y)scrollTo({top:y})};

function leggiSfida(){const m=/^#sfida=([fme])(10|\d)$/.exec(location.hash);sfida=m?{l:m[1],p:+m[2]}:null}
function inizio(){
  box.replaceChildren();
  if(sfida){
    const d=E('div','qsfida'),t=TITOLI.filter(t=>sfida.p>=t[0]).pop(),g=E('img');g.src=`${P}assets/pallino/${t[1]}.svg`;g.alt='';g.width=g.height=110;
    const x=E('div');x.append(E('h2','','Ti hanno sfidato!'),E('p','',`Punteggio da battere: ${sfida.p} su 10, livello ${LIV[sfida.l].n}. Le tue domande saranno diverse, ma della stessa difficoltà.`),B('Accetta la sfida','',()=>parti(sfida.l)));
    d.append(g,x);box.append(d,E('p','muted','Oppure scegli un altro livello:'));
  } else box.append(E('h2','qtit','Scegli il livello'));
  const u=E('div','qliv');
  'fme'.split('').forEach((l,j)=>{const b=E('button','qlb');b.type='button';const g=E('img');g.src=`${P}assets/pallino/${['turista','esploratore','cartografo'][j]}.svg`;g.alt='';g.width=g.height=84;
    const x=E('span');x.append(E('b','',LIV[l].n),E('small','',LIV[l].d));b.append(g,x);b.onclick=()=>{if(sfida&&l!==sfida.l)sfida=null;parti(l)};u.append(b)});
  box.append(u);
}
function parti(l){
  liv=l; i=0; badgeQ=null;
  let p=POOL[l].filter(k=>!usati[l].has(k));
  if(p.length<TOT){const ultimi=new Set([...usati[l]].slice(-TOT));usati[l]=new Set();p=mesc(p).concat(mesc(POOL[l].filter(k=>!p.includes(k)&&!ultimi.has(k))),mesc([...ultimi])).slice(0,Math.max(TOT,p.length));}
  dom=mesc(p.slice(0,p.length)).slice(0,TOT).map(k=>{usati[l].add(k);return{k,o:opzioni(k,l),s:new Set()}});
  ev('quiz-inizio-'+LIV[l].n.toLowerCase()); domanda(); su(true);
}
function opzioni(k,l){
  const c=Q[k],g=new Set(c.b),vic=new Set();c.b.forEach(a=>Q[a].b.forEach(m=>{if(m!==k&&!g.has(m))vic.add(m)}));
  const lon=mesc(codes.filter(x=>Q[x].c===c.c&&x!==k&&!g.has(x)&&!vic.has(x))), v=mesc([...vic]), quanti=Math.max(8,n(k)+4)-n(k);
  const d=l==='f'?mesc(v.slice(0,Math.ceil(quanti/2))).concat(lon,v.slice(Math.ceil(quanti/2))):v.concat(lon);
  return mesc(c.b.concat(d.slice(0,quanti)));
}
function barra(){
  const d=E('div','qprog'),r=dom.filter(x=>x.s.size).length,t=E('div','qtacche');
  dom.forEach((x,j)=>{const b=E('button',(x.s.size?'fatta':'')+(j===i?' ora':''));b.type='button';b.setAttribute('aria-label',`Domanda ${j+1}${x.s.size?', risposta data':', da fare'}`);if(j===i)b.setAttribute('aria-current','step');b.onclick=()=>{i=j;domanda()};t.append(b)});
  const s=E('div','qconta');s.append(E('span','',`Domanda ${i+1} di ${TOT}`),E('span','',r===TOT?'Hai risposto a tutte':`${uno(r,['risposta','risposte'])}, ${TOT-r} da fare`));
  d.append(t,s);return d;
}
function domanda(){
  const q=dom[i],c=Q[q.k];box.replaceChildren();let bar=barra();
  const h=E('div','qcountry'),g=band(q.k,96);h.append(g,E('h2','',c.q));
  const o=E('div','qopts');
  const sotto=()=>{const nb=barra();bar.replaceWith(nb);bar=nb;av.disabled=!q.s.size&&ultima();av.textContent=testo()};
  q.o.forEach(k=>{const b=E('button','qopt'+(q.s.has(k)?' on':''));b.type='button';b.setAttribute('aria-pressed',q.s.has(k));b.append(band(k),E('span','',Q[k].n));
    b.onclick=()=>{q.s.has(k)?q.s.delete(k):q.s.add(k);b.classList.toggle('on',q.s.has(k));b.setAttribute('aria-pressed',q.s.has(k));sotto()};o.append(b)});
  const mancano=()=>dom.findIndex((x,j)=>j!==i&&!x.s.size), ultima=()=>dom.every((x,j)=>j===i||x.s.size), testo=()=>ultima()?'Vedi il risultato →':i===TOT-1?'Torna a quelle saltate →':q.s.size?'Avanti →':'Salta per ora →';
  const av=B(testo(),'',()=>{if(ultima()){if(q.s.size)fine()}else{i=i===TOT-1?mancano():i+1;domanda();su()}});av.disabled=!q.s.size&&ultima();
  const bt=E('div','qbtns');if(i>0)bt.append(B('← Indietro','ghost',()=>{i--;domanda();su()}));bt.append(av);
  box.append(bar,h,E('p','muted',liv==='f'?`Tocca ${n(q.k)===1?"l'unico Paese confinante":`i ${n(q.k)} Paesi confinanti`}.`:'Tocca tutti i Paesi confinanti, senza aggiungerne altri.'),o,bt);
}
const giusta=q=>q.s.size===n(q.k)&&Q[q.k].b.every(k=>q.s.has(k));
async function fine(){
  const p=dom.filter(giusta).length,t=titolo(p),L=LIV[liv].n,v=sfida;box.replaceChildren();
  ev('quiz-finito-'+L.toLowerCase()); if(p===10)ev('quiz-senza-confini');
  const f=E('div','qfine'),w=E('div','qbadge'); w.setAttribute('role','img');w.setAttribute('aria-label',`${t[2]}: ${p} su 10, livello ${L}`);
  f.append(w);
  if(v&&v.l===liv) f.append(E('p','qesito',p>v.p?`Sfida vinta! Dovevi battere ${v.p}, hai fatto ${p}.`:p===v.p?`Pareggio: ${p} a ${v.p}. Serve la rivincita!`:`Non ancora: dovevi battere ${v.p}, hai fatto ${p}. Riprovaci!`));
  else f.append(E('p','qesito',t[4]+'.'));
  const url=`https://confinidelmondo.it/quiz/#sfida=${liv}${p}`, frase=`Ho fatto ${p} su 10 nel quiz sui confini, livello ${L}: sono ${t[2]}.`;
  const msg=E('p','muted qmsg');msg.setAttribute('aria-live','polite');
  const file=async st=>{const c=await badge(P,p,L,st?'storia':'quadrato');return new Promise(r=>c.toBlob(b=>r(new File([b],`quiz-confini-${p}-su-10${st?'-storia':''}.png`,{type:'image/png'})),'image/png'))};
  const pronti=[file(0),file(1)];
  const manda=async st=>{const a=await pronti[st];try{if(navigator.canShare&&navigator.canShare({files:[a]})){await navigator.share({files:[a],text:`${frase} Tu quanti ne sai? ${url}`});ev('quiz-condiviso');return}}catch(e){if(e.name==='AbortError')return}
    const l=E('a');l.href=URL.createObjectURL(a);l.download=a.name;l.click();ev('quiz-scaricato');msg.textContent='Immagine scaricata: ora puoi condividerla dove vuoi.'};
  const sfid=async()=>{const x=`${frase} Riesci a battermi?`;try{if(navigator.share){await navigator.share({text:x,url});ev('quiz-sfida');return}}catch(e){if(e.name==='AbortError')return}
    try{await navigator.clipboard.writeText(`${x} ${url}`);msg.textContent='Messaggio copiato: incollalo nella chat di chi vuoi sfidare.';ev('quiz-sfida')}catch(_){msg.textContent=url}};
  const b1=E('div','qbtns qcentro');b1.append(B('Sfida un amico','',sfid),B('Condividi il badge','',()=>manda(0)),B('Formato storia','ghost',()=>manda(1)));
  const b2=E('div','qbtns qcentro');b2.append(B('Gioca ancora','ghost',()=>{sfida=null;history.replaceState(null,'',location.pathname);parti(liv)}),B('Cambia livello','ghost',()=>{sfida=null;history.replaceState(null,'',location.pathname);inizio();su()}));
  f.append(b1,msg);
  // riepilogo
  const r=E('div','qriep');r.append(E('h2','','Le tue risposte'),E('p','muted',p===10?'Dieci su dieci. Tocca un Paese per rivederne i confini.':'Tocca un Paese per vedere la soluzione e che cosa hai sbagliato.'));
  dom.forEach(q=>{const ok=giusta(q),c=Q[q.k],d=E('details',ok?'ok':'ko'),s=E('summary');s.append(band(q.k,36),E('b','',c.n),E('span','qsg',ok?'Giusta':'Sbagliata'));d.append(s);
    const manc=c.b.filter(k=>!q.s.has(k)),piu=[...q.s].filter(k=>!c.b.includes(k)),riga=(tt,l,cl)=>{if(!l.length)return;const u=E('div','qopts');l.forEach(k=>{const a=E('a','qopt '+cl);a.href=`${P}paesi/${Q[k].s}/`;a.target='_blank';a.rel='noopener';a.append(band(k),E('span','',Q[k].n));u.append(a)});d.append(E('p','qet',tt),u)};
    riga(ok?'Confini esatti':'Indovinati',c.b.filter(k=>q.s.has(k)),'good');riga('Ti mancavano',manc,'miss');riga('Non confinano',piu,'bad');
    const l=E('p','qlink');[['Apri la scheda',`${P}paesi/${c.s}/`],['Vedi sulla mappa',`${P}#${c.s}`]].forEach(([x,h])=>{const a=E('a','',x);a.href=h;a.target='_blank';a.rel='noopener';l.append(a)});d.append(l);r.append(d)});
  const soc=E('div');soc.innerHTML=`<p class="social qsocial">Ogni giorno raccontiamo un confine in video.<br><a class="i-foto" href="https://www.instagram.com/confinidelmondo.it/" target="_blank" rel="me noopener" data-goatcounter-click="social-instagram-quiz" data-goatcounter-title="Instagram da quiz">Instagram</a><a class="i-note" href="https://www.tiktok.com/@confinidelmondo.it" target="_blank" rel="me noopener" data-goatcounter-click="social-tiktok-quiz" data-goatcounter-title="TikTok da quiz">TikTok</a><a class="i-play" href="https://www.youtube.com/@confinidelmondo" target="_blank" rel="me noopener" data-goatcounter-click="social-youtube-quiz" data-goatcounter-title="YouTube da quiz">YouTube</a></p>`;
  box.append(f,r,b2,soc); su(true); if(window.goatcounter&&goatcounter.bind_events)goatcounter.bind_events();
  const c=await badge(P,p,L,'quadrato',true); if(!w.isConnected)return;
  if(!c.fotogramma){w.append(c);return}
  const fermo=matchMedia('(prefers-reduced-motion: reduce)').matches, vista=document.createElement('canvas');vista.width=vista.height=720;w.append(vista);const y=vista.getContext('2d'),dis=a=>y.drawImage(c.fotogramma(a),0,0,720,720);
  if(fermo){dis(1);return} dis(0); let t0; const passo=t=>{t0=t0||t+250;const a=Math.max(0,Math.min(1,(t-t0)/2600));dis(a);if(a<1&&w.isConnected)requestAnimationFrame(passo)};requestAnimationFrame(passo);
}
leggiSfida(); inizio(); addEventListener('hashchange',()=>{leggiSfida();if(sfida)inizio()});
})();
