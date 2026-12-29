/* Badge del quiz: disegnato nel browser di chi gioca, nessun dato inviato */
const TITOLI=[[0,'turista','Turista','#ff8a73','Hai appena fatto la valigia'],[4,'viaggiatore','Viaggiatore','#63c987','Le strade buone le conosci già'],[6,'esploratore','Esploratore','#f0a34a','Ti orienti anche senza mappa'],[8,'cartografo','Cartografo','#b391f5','Le mappe potresti disegnarle tu'],[10,'astronauta','Senza Confini','#ffc94d','Non ne hai sbagliata una']];
const titolo=p=>TITOLI.filter(t=>p>=t[0]).pop();
const carica=u=>new Promise((s,n)=>{const i=new Image();i.onload=()=>s(i);i.onerror=n;i.src=u});
/* Fuochi d'artificio: scie ad arco dal centro in basso, sottili all'inizio e piu' larghe in cima; esplosione a raggiera, con nodi e bandiere in punta come nella mappa */
function fuoco(x,P0,P1,P2,r,k,spezza,ban,rnd,av=1){
  const sale=Math.min(1,av/.5), apre=1-(1-Math.max(0,Math.min(1,(av-.5)/.5)))**3; if(av<=0) return;
  const [cx,cy]=P2, B=t=>{const u=1-t;return[u*u*P0[0]+2*u*t*P1[0]+t*t*P2[0],u*u*P0[1]+2*u*t*P1[1]+t*t*P2[1]]};
  x.save(); x.lineCap='round';
  const al=x.createRadialGradient(cx,cy,0,cx,cy,r*1.3); al.addColorStop(0,k+'66'); al.addColorStop(1,k+'00'); x.globalAlpha=apre; x.fillStyle=al; x.fillRect(cx-r*1.3,cy-r*1.3,r*2.6,r*2.6); x.globalAlpha=1;
  // scia: tratti affusolati
  const tratto=(t0,t1,w0,w1,a0,a1)=>{const N=60,su=[],giu=[];for(let i=0;i<=N;i++){const q=i/N,t=t0+(t1-t0)*q,[a,b]=B(t),[c,d]=B(Math.min(1,t+.004)),[e,f]=B(t-.004),l=Math.hypot(c-e,d-f)||1,w=(w0+(w1-w0)*q)/2,nx=-(d-f)/l*w,ny=(c-e)/l*w;su.push([a+nx,b+ny]);giu.push([a-nx,b-ny])}
    const e=B(t1),i0=B(t0),h=n=>Math.round(n*255).toString(16).padStart(2,'0'),g=x.createLinearGradient(...i0,...e);g.addColorStop(0,k+h(a0));g.addColorStop(.6,k+h((a0+a1)/2));g.addColorStop(1,'#fff4dc'+h(a1));
    x.beginPath();su.concat(giu.reverse()).forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fillStyle=g;x.shadowColor=k;x.shadowBlur=r*.12;x.fill();x.beginPath();x.arc(...e,w1/2,0,7);x.fillStyle='#fff4dc'+h(a1);x.fill();x.shadowBlur=0};
  const L=r*.062; if(spezza&&sale===1){tratto(0,.5,L*.1,L*.8,.35,.75);tratto(.57,1,L*.1,L,.7,1)} else tratto(0,sale,L*.1,L*(.3+.7*sale),.35,1);
  if(!apre){x.restore();return}
  // raggi affusolati
  const raggio=(an,a,b,w)=>{a*=.3+.7*apre;b*=.12+.88*apre;const c=Math.cos(an),d=Math.sin(an),g=x.createLinearGradient(cx+c*a,cy+d*a,cx+c*b,cy+d*b);g.addColorStop(0,k+'55');g.addColorStop(.6,k);g.addColorStop(1,'#fff4dc');
    x.beginPath();x.moveTo(cx+c*a,cy+d*a);x.lineTo(cx+c*b-d*w,cy+d*b+c*w);x.arc(cx+c*b,cy+d*b,w,an+Math.PI/2,an-Math.PI/2,true);x.closePath();x.fillStyle=g;x.shadowColor=k;x.shadowBlur=r*.09;x.fill();x.shadowBlur=0};
  const n=16, fase=rnd()*.4, punte=[];
  for(let i=0;i<n;i++){const an=fase+i*2*Math.PI/n, tipo=i%4;
    if(tipo===0){raggio(an,r*.24,r*.8,r*.017);punte.push([cx+Math.cos(an)*r*.94*apre,cy+Math.sin(an)*r*.94*apre,i/4])}
    else if(tipo===2){raggio(an,r*.24,r*.62,r*.028);raggio(an,r*.76,r*1.04,r*.028)}
    else raggio(an,r*.24,r*(.86+rnd()*.1),r*.028)}
  punte.forEach(([a,d,i])=>{const im=ban[i%ban.length],z=r*.145*Math.max(.01,apre);x.save();x.shadowColor=k;x.shadowBlur=r*.2;x.beginPath();x.arc(a,d,z,0,7);x.fillStyle='#0c1a3c';x.fill();x.restore();
    if(im){x.save();x.beginPath();x.arc(a,d,z,0,7);x.clip();x.drawImage(im,a-z*1.5,d-z,z*3,z*2);x.restore()}x.beginPath();x.arc(a,d,z,0,7);x.lineWidth=Math.max(2,z*.13);x.strokeStyle='#ffffffd0';x.stroke()});
  x.save();x.shadowColor='#fff';x.shadowBlur=r*.2;x.beginPath();x.arc(cx,cy,L*.62,0,7);x.fillStyle='#fff';x.fill();x.restore(); x.restore();
}
async function badge(base,punti,livello,formato,animato){
  const st=formato==='storia', W=1080, H=st?1920:1080, tela=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c}, c=tela(); let x=c.getContext('2d'); const t=titolo(punti), col=t[3], F='"Inter","Segoe UI",system-ui,-apple-system,Roboto,"Helvetica Neue",Arial,sans-serif';
  const [pal,logo]=await Promise.all([carica(`${base}assets/pallino/${t[1]}.svg`),carica(`${base}favicon.svg`)]);
  const g=(a,b,r,k)=>{const q=x.createRadialGradient(a,b,0,a,b,r);q.addColorStop(0,k);q.addColorStop(1,k.slice(0,7)+'00');x.fillStyle=q;x.fillRect(0,0,W,H)};
  x.fillStyle='#050a18';x.fillRect(0,0,W,H); g(120,0,W*.9,'#1f3f7aff'); g(W,H,W*.8,'#4a2060cc');
  let s=7; const rnd=()=>(s=s*16807%2147483647)/2147483647; for(let i=0;i<(st?130:80);i++){x.fillStyle=`rgba(255,255,255,${.12+rnd()*.4})`;x.beginPath();x.arc(rnd()*W,rnd()*H,.8+rnd()*1.6,0,7);x.fill()}
  const T=(s,y,z,w,k,m=W-120)=>{x.textAlign='center';x.fillStyle=k;let q=z;do{x.font=`${w} ${q}px ${F}`;q-=2}while(x.measureText(s).width>m);if(k!=='#0b1131'){x.save();x.shadowColor='#050a18';x.shadowBlur=14;x.fillText(s,W/2,y);x.fillText(s,W/2,y);x.restore()} x.fillText(s,W/2,y)};
  const Y=st?250:0;
  let fuochi=null;
  if(punti===10){
    const ban=await Promise.all('it br jp ke ca fr in za au mx eg se'.split(' ').map(f=>carica(`${base}assets/flags/${f}.svg`).catch(()=>null))).then(l=>l.filter(Boolean)), gi=i=>ban.slice(i).concat(ban.slice(0,i));
    const O='#ffc670',A='#8fd0ff', F4=(st?[[[552,1920],[560,560],[190,470],190,O,0,0],[[530,1920],[470,1010],[128,1010],150,A,0,4],[[566,1920],[590,600],[932,392],160,A,1,8],[[548,1920],[620,1060],[958,985],165,O,0,2]]
       :[[[552,1080],[520,330],[160,205],150,O,0,0],[[528,1080],[440,520],[112,545],112,A,0,4],[[566,1080],[600,340],[925,190],140,A,1,8],[[550,1080],[650,540],[966,520],122,O,0,2]]);
    // av: avanzamento complessivo; ogni fuoco parte poco dopo il precedente
    fuochi=(x,av)=>{let s2=11;const r2=()=>(s2=s2*16807%2147483647)/2147483647;[0,3,2,1].forEach((q,o)=>{const[a,b,c,r,k,z,i]=F4[q];s2=11+q*97;fuoco(x,a,b,c,r,k,z,gi(i),r2,av>=1?1:(av*1.6-o*.2))})};
  }
  const fondo=c; if(animato&&fuochi){const c2=tela();x=c2.getContext('2d');c.sopra=c2;c.fuochi=fuochi} else if(fuochi) fuochi(x,1);
  // marchio
  x.font=`600 32px ${F}`; x.textAlign='left'; try{x.letterSpacing='2px'}catch(_){}
  const a='CONFINI ',b='DEL MONDO',la=x.measureText(a).width,lb=x.measureText(b).width,x0=(W-la-lb-62)/2;
  x.drawImage(logo,x0,(st?50:34)+Y,46,46); x.fillStyle='#e3ebf7';x.fillText(a,x0+62,(st?84:68)+Y); x.fillStyle='#8fd0ff';x.fillText(b,x0+62+la,(st?84:68)+Y); try{x.letterSpacing='0px'}catch(_){}
  // medaglione
  const R=st?300:236, cy=st?Y+520:356; x.save(); x.shadowColor=col; x.shadowBlur=70; x.beginPath();x.arc(W/2,cy,R,0,7);x.fillStyle='#0c1a3c';x.fill();x.lineWidth=13;x.strokeStyle=col;x.stroke();x.restore();
  x.beginPath();x.arc(W/2,cy,R-20,0,7);x.lineWidth=2.5;x.strokeStyle=col+'88';x.stroke();
  const P=R*1.86; x.drawImage(pal,W/2-P/2,cy-P/2-(st?4:2),P,P);
  // nastro
  const ny=cy+R-26, z=st?66:58; x.font=`800 ${z}px ${F}`; const nw=Math.max(400,x.measureText(t[2]).width+110), nh=z*1.55;
  x.fillStyle='#00000055'; for(const q of[-1,1]){x.beginPath();x.moveTo(W/2+q*(nw/2-30),ny+18);x.lineTo(W/2+q*(nw/2+52),ny+18);x.lineTo(W/2+q*(nw/2+24),ny+18+nh/2);x.lineTo(W/2+q*(nw/2+52),ny+18+nh);x.lineTo(W/2+q*(nw/2-30),ny+18+nh);x.closePath();x.fillStyle=col;x.fill();x.fillStyle='#00000055';x.fill()}
  x.beginPath();x.rect(W/2-nw/2,ny,nw,nh);x.fillStyle=col;x.fill(); T(t[2],ny+nh*.7,z,800,'#0b1131');
  // punteggio
  let y=ny+nh+(st?190:128); x.textAlign='left'; x.font=`800 ${st?170:120}px ${F}`; const w1=x.measureText(punti).width; x.font=`700 ${st?84:60}px ${F}`; const w2=x.measureText(' su 10').width, sx=(W-w1-w2)/2;
  x.fillStyle='#fff';x.font=`800 ${st?170:120}px ${F}`;x.fillText(punti,sx,y); x.fillStyle='#9fb0cc';x.font=`700 ${st?84:60}px ${F}`;x.fillText(' su 10',sx+w1,y);
  y+=st?64:36; const lw=st?72:62,lg=14,tx=(W-10*lw-9*lg)/2; for(let i=0;i<10;i++){x.beginPath();x.roundRect?x.roundRect(tx+i*(lw+lg),y,lw,16,8):x.rect(tx+i*(lw+lg),y,lw,16);x.fillStyle=i<punti?col:'#ffffff24';x.fill()}
  y+=st?86:62; T('Livello '+livello,y,st?40:32,600,'#9fb0cc');
  // sfida
  T(punti===10?'Riesci a fare lo stesso?':'Tu quanti ne sai?',y+(st?150:82),st?72:52,800,'#e3ebf7'); T('confinidelmondo.it/quiz',y+(st?222:134),st?46:36,600,'#8fd0ff');
  if(c.sopra){const u=tela(),y2=u.getContext('2d');c.fotogramma=av=>{y2.drawImage(fondo,0,0);fuochi(y2,av);y2.drawImage(c.sopra,0,0);return u}}
  return c;
}
