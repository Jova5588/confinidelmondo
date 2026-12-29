/* Badge del quiz: disegnato nel browser di chi gioca, nessun dato inviato */
const TITOLI=[[0,'turista','Turista','#ff8a73','Hai appena fatto la valigia'],[4,'viaggiatore','Viaggiatore','#63c987','Le strade buone le conosci già'],[6,'esploratore','Esploratore','#f0a34a','Ti orienti anche senza mappa'],[8,'cartografo','Cartografo','#b391f5','Le mappe potresti disegnarle tu'],[10,'signore','Signore dei confini','#ffc94d','Non ne hai sbagliata una']];
const titolo=p=>TITOLI.filter(t=>p>=t[0]).pop();
const carica=u=>new Promise((s,n)=>{const i=new Image();i.onload=()=>s(i);i.onerror=n;i.src=u});
/* Fuochi d'artificio come i rami della mappa: linee luminose curve, nodi e bandiere in punta */
function fuoco(x,cx,cy,r,k,n,fase,ban,rnd){
  x.save(); x.lineCap='round';
  const al=x.createRadialGradient(cx,cy,0,cx,cy,r*1.15); al.addColorStop(0,k+'55'); al.addColorStop(1,k+'00'); x.fillStyle=al; x.beginPath(); x.arc(cx,cy,r*1.15,0,7); x.fill();
  const nodi=[], ramo=(a,b,c,d,w)=>{const mx=(a+c)/2+(d-b)*.13,my=(b+d)/2-(c-a)*.13;
    for(const[q,o]of[[w*5,'30'],[w,'ff']]){x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(mx,my,c,d);x.lineWidth=q;x.strokeStyle=(o==='ff'?'#fff0d2':k)+(o==='ff'?'e6':o);x.stroke()}};
  for(let i=0;i<n;i++){
    const an=fase+i*2*Math.PI/n+(rnd()-.5)*.16, l=r*(i%2?.72:.95), c=cx+Math.cos(an)*l, d=cy+Math.sin(an)*l;
    ramo(cx+Math.cos(an)*r*.1,cy+Math.sin(an)*r*.1,c,d,2.4);
    if(i%2) for(const f of[-.3,.3]){const e=cx+Math.cos(an+f)*r*1.02,h=cy+Math.sin(an+f)*r*1.02;ramo(c,d,e,h,1.7);nodi.push([e,h,0])}
    nodi.push([c,d,i%2?0:1]);
  }
  let b=0; for(const[a,d,g]of nodi){const im=g&&ban.length?ban[b++%ban.length]:null, z=im?r*.135:r*.034;
    x.save();x.shadowColor=k;x.shadowBlur=r*.16;x.beginPath();x.arc(a,d,z,0,7);x.fillStyle=im?'#0c1a3c':'#fff4dc';x.fill();x.restore();
    if(im){x.save();x.beginPath();x.arc(a,d,z,0,7);x.clip();const w=z*3;x.drawImage(im,a-w/2,d-z,w,z*2);x.restore();x.beginPath();x.arc(a,d,z,0,7);x.lineWidth=Math.max(2,z*.13);x.strokeStyle='#ffffffd0';x.stroke()}}
  x.beginPath();x.arc(cx,cy,r*.05,0,7);x.fillStyle='#fff';x.fill(); x.restore();
}
async function badge(base,punti,livello,formato){
  const st=formato==='storia', W=1080, H=st?1920:1080, c=document.createElement('canvas'); c.width=W; c.height=H;
  const x=c.getContext('2d'), t=titolo(punti), col=t[3], F='"Inter","Segoe UI",system-ui,-apple-system,Roboto,"Helvetica Neue",Arial,sans-serif';
  const [pal,logo]=await Promise.all([carica(`${base}assets/pallino/${t[1]}.svg`),carica(`${base}favicon.svg`)]);
  const g=(a,b,r,k)=>{const q=x.createRadialGradient(a,b,0,a,b,r);q.addColorStop(0,k);q.addColorStop(1,k.slice(0,7)+'00');x.fillStyle=q;x.fillRect(0,0,W,H)};
  x.fillStyle='#050a18';x.fillRect(0,0,W,H); g(120,0,W*.9,'#1f3f7aff'); g(W,H,W*.8,'#4a2060cc');
  let s=7; const rnd=()=>(s=s*16807%2147483647)/2147483647; for(let i=0;i<(st?130:80);i++){x.fillStyle=`rgba(255,255,255,${.12+rnd()*.4})`;x.beginPath();x.arc(rnd()*W,rnd()*H,.8+rnd()*1.6,0,7);x.fill()}
  const T=(s,y,z,w,k,m=W-120)=>{x.textAlign='center';x.fillStyle=k;let q=z;do{x.font=`${w} ${q}px ${F}`;q-=2}while(x.measureText(s).width>m);x.fillText(s,W/2,y)};
  const Y=st?250:0;
  if(punti===10){
    const ban=await Promise.all('it br jp ke ca fr in za au mx eg se'.split(' ').map(f=>carica(`${base}assets/flags/${f}.svg`).catch(()=>null))).then(l=>l.filter(Boolean)), gi=i=>ban.slice(i).concat(ban.slice(0,i));
    (st?[[190,560,190,'#ffc670',12,.2,0],[895,500,215,'#8fd0ff',12,.5,4],[160,1010,150,'#8fd0ff',10,0,8],[930,1030,165,'#ffc670',10,.3,2],[540,170,120,'#ff8fb0',10,.1,6],[120,1830,120,'#ffc670',12,.4,5],[960,1835,126,'#8fd0ff',12,0,9]]
       :[[140,262,150,'#ffc670',12,.2,0],[942,240,158,'#8fd0ff',12,.5,4],[108,972,112,'#8fd0ff',10,.1,8],[976,966,116,'#ffc670',10,.3,2]]).forEach(([a,b,r,k,n,f,i])=>fuoco(x,a,b,r,k,n,f,gi(i),rnd));
  }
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
  return c;
}
