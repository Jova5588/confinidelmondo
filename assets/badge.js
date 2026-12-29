/* Badge del quiz: disegnato nel browser di chi gioca, nessun dato inviato */
const TITOLI=[[0,'turista','Turista','#ff8a73','Hai appena fatto la valigia'],[4,'viaggiatore','Viaggiatore','#63c987','Le strade buone le conosci già'],[6,'esploratore','Esploratore','#f0a34a','Ti orienti anche senza mappa'],[8,'cartografo','Cartografo','#b391f5','Le mappe potresti disegnarle tu'],[10,'astronauta','Senza Confini','#ffc94d','Non ne hai sbagliata una']];
const titolo=p=>TITOLI.filter(t=>p>=t[0]).pop();
const carica=u=>new Promise((s,n)=>{const i=new Image();i.onload=()=>s(i);i.onerror=n;i.src=u});
/* La salita: quattro scie affiancate dal bordo in basso fino a dietro Pallino, tenui dove ci sono le scritte */
function salita(x,cx,basso,alto,z,rnd){
  x.save(); x.lineCap='round';
  const al=x.createRadialGradient(cx,basso,0,cx,basso,z*150); al.addColorStop(0,'#ffc67088'); al.addColorStop(1,'#ffc67000'); x.fillStyle=al; x.fillRect(cx-z*150,basso-z*150,z*300,z*150);
  [[-1.6,'#ffc670'],[-.55,'#8fd0ff'],[.55,'#ffc670'],[1.6,'#8fd0ff']].forEach(([o,k])=>{
    const g=x.createLinearGradient(0,basso,0,alto); g.addColorStop(0,'#fff4dc'); g.addColorStop(.1,k+'dd'); g.addColorStop(.3,k+'70'); g.addColorStop(1,k+'c0');
    for(const[w,a]of[[z*8,.2],[z*2.6,1]]){x.globalAlpha=a;x.beginPath();x.moveTo(cx+o*z*3,basso);x.bezierCurveTo(cx+o*z*5,basso-(basso-alto)*.3,cx+o*z*10,basso-(basso-alto)*.65,cx+o*z*26,alto);x.lineWidth=w;x.strokeStyle=g;x.stroke()}});
  x.globalAlpha=1; for(let i=0;i<46;i++){const t=rnd()**1.7;x.beginPath();x.arc(cx+(rnd()-.5)*z*(26+t*60),basso-(basso-alto)*t,z*(.7+rnd()*1.5),0,7);x.fillStyle=(i%2?'#ffe6b8':'#d5ecff')+(t<.12?'e0':'70');x.fill()}
  x.restore();
}
/* Fuochi d'artificio come i rami della mappa: le scie partono dal basso, salgono al centro dietro Pallino e si aprono due a sinistra e due a destra, i rami si aprono e ricadono, in punta nodi e bandiere */
function fuoco(x,bx,by,mx,my,cx,cy,r,k,n,tilt,ban,rnd){
  x.save(); x.lineCap='round';
  const al=x.createRadialGradient(cx,cy,0,cx,cy,r*1.25); al.addColorStop(0,k+'66'); al.addColorStop(1,k+'00'); x.fillStyle=al; x.fillRect(cx-r*1.3,cy-r*1.3,r*2.6,r*2.6);
  // scia
  const sc=x.createLinearGradient(bx,by,cx,cy); sc.addColorStop(0,k+'00'); sc.addColorStop(.45,k+'aa'); sc.addColorStop(1,'#fff4dcff');
  for(const[w,o]of[[r*.075,.28],[r*.026,1]]){x.globalAlpha=o;x.beginPath();x.moveTo(bx,by);x.quadraticCurveTo(mx,my,cx,cy);x.lineWidth=w;x.strokeStyle=sc;x.stroke()} x.globalAlpha=1;
  for(let i=0;i<16;i++){const t=.5+.47*rnd(),u=1-t,px=u*u*bx+2*u*t*mx+t*t*cx+(rnd()-.5)*r*.16,py=u*u*by+2*u*t*my+t*t*cy;x.beginPath();x.arc(px,py,r*(.008+rnd()*.012),0,7);x.fillStyle='#fff0d2'+['55','99','dd'][i%3];x.fill()}
  // rami
  const nodi=[], q=(a,b,m,z,c,d,w)=>{for(const[g,o]of[[w*4.5,k+'33'],[w,'#fff0d2e8']]){x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(m,z,c,d);x.lineWidth=g;x.strokeStyle=o;x.stroke()}};
  for(let i=0;i<n;i++){
    const u=i/(n-1)*2-1; if(-u*Math.sign(tilt)>.9) continue; // il ramo piu' interno finirebbe dietro Pallino
    const an=-Math.PI/2+tilt+u*1.75+(rnd()-.5)*.08, l=r*(i%2?.86:1.02), ox=Math.cos(an),oy=Math.sin(an), giu=r*(.16+.34*Math.abs(ox));
    const mx2=cx+ox*l*.72,my2=cy+oy*l*.95-r*.06, c=cx+ox*l,d=cy+oy*l+giu; q(cx,cy,mx2,my2,c,d,r*.017);
    if(i%2){ const t=.62,v=1-t,fx=v*v*cx+2*v*t*mx2+t*t*c,fy=v*v*cy+2*v*t*my2+t*t*d, e=fx+ox*r*.36,h=fy+oy*r*.3+r*.02; q(fx,fy,fx+ox*r*.2,fy+oy*r*.24-r*.05,e,h,r*.012); nodi.push([fx,fy,0],[e,h,0]) }
    nodi.push([c,d,i%2?0:1]);
  }
  let b=0; for(const[a,d,g]of nodi){const im=g&&ban.length?ban[b++%ban.length]:null, z=im?r*.13:r*.03;
    x.save();x.shadowColor=k;x.shadowBlur=r*.16;x.beginPath();x.arc(a,d,z,0,7);x.fillStyle=im?'#0c1a3c':'#fff4dc';x.fill();x.restore();
    if(im){x.save();x.beginPath();x.arc(a,d,z,0,7);x.clip();const w=z*3;x.drawImage(im,a-w/2,d-z,w,z*2);x.restore();x.beginPath();x.arc(a,d,z,0,7);x.lineWidth=Math.max(2,z*.13);x.strokeStyle='#ffffffd0';x.stroke()}}
  x.save();x.shadowColor='#fff';x.shadowBlur=r*.2;x.beginPath();x.arc(cx,cy,r*.05,0,7);x.fillStyle='#fff';x.fill();x.restore(); x.restore();
}
async function badge(base,punti,livello,formato,figura){
  const st=formato==='storia', W=1080, H=st?1920:1080, c=document.createElement('canvas'); c.width=W; c.height=H;
  const x=c.getContext('2d'), t=titolo(punti), col=t[3], F='"Inter","Segoe UI",system-ui,-apple-system,Roboto,"Helvetica Neue",Arial,sans-serif';
  const [pal,logo]=await Promise.all([carica(`${base}assets/pallino/${figura||t[1]}.svg`),carica(`${base}favicon.svg`)]);
  const g=(a,b,r,k)=>{const q=x.createRadialGradient(a,b,0,a,b,r);q.addColorStop(0,k);q.addColorStop(1,k.slice(0,7)+'00');x.fillStyle=q;x.fillRect(0,0,W,H)};
  x.fillStyle='#050a18';x.fillRect(0,0,W,H); g(120,0,W*.9,'#1f3f7aff'); g(W,H,W*.8,'#4a2060cc');
  let s=7; const rnd=()=>(s=s*16807%2147483647)/2147483647; for(let i=0;i<(st?130:80);i++){x.fillStyle=`rgba(255,255,255,${.12+rnd()*.4})`;x.beginPath();x.arc(rnd()*W,rnd()*H,.8+rnd()*1.6,0,7);x.fill()}
  const T=(s,y,z,w,k,m=W-120)=>{x.textAlign='center';x.fillStyle=k;let q=z;do{x.font=`${w} ${q}px ${F}`;q-=2}while(x.measureText(s).width>m);if(k!=='#0b1131'){x.save();x.shadowColor='#050a18';x.shadowBlur=14;x.fillText(s,W/2,y);x.fillText(s,W/2,y);x.restore()} x.fillText(s,W/2,y)};
  const Y=st?250:0;
  const cy0=st?770:356;
  if(punti===10){
    const ban=await Promise.all('it br jp ke ca fr in za au mx eg se'.split(' ').map(f=>carica(`${base}assets/flags/${f}.svg`).catch(()=>null))).then(l=>l.filter(Boolean)), gi=i=>ban.slice(i).concat(ban.slice(0,i));
    salita(x,W/2,H,cy0+(st?300:236)*.8,st?1.35:1,rnd);
    const S=(l)=>l.concat(l.map(([mx,my,cx,cy,r,k,n,t,i])=>[W-mx,my,W-cx,cy,r,k==='#ffc670'?'#8fd0ff':'#ffc670',n,-t,i+4]));
    S(st?[[330,470,168,535,190,'#ffc670',11,-.5,0],[250,830,105,1000,130,'#8fd0ff',9,-.75,8]]
        :[[330,130,158,215,165,'#ffc670',11,-.5,0],[270,360,112,520,118,'#8fd0ff',9,-.75,8]]).forEach(([mx,my,a,b,r,k,n,t,i])=>fuoco(x,W/2,cy0,mx,my,a,b,r,k,n,t,gi(i%12),rnd));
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
