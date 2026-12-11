/* Servo 3D – ein gemeinsamer WebGL-Renderer, der jede .bulle auf der Seite in ihre eigene Leinwand malt.
   Stimmungen: idle, wave, cheer, think, sleep, walk, laugh, tea, rain. Fällt auf die Zeichnung zurück, wenn 3D nicht geht. */
(function(){
"use strict";
const SRC="https://cdn.jsdelivr.net/npm/three@0.150.1/build/three.min.js";
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const RW=440,RH=Math.round(RW*262/240);
function probe(){try{const c=document.createElement("canvas");return !!(c.getContext("webgl2")||c.getContext("webgl"))}catch(e){return false}}
if(!probe())return;
const s=document.createElement("script");s.src=SRC;s.async=true;s.onload=()=>{try{init()}catch(e){console.warn("Servo 3D aus:",e)}};document.head.appendChild(s);

function init(){
const T3=window.THREE;
const r=new T3.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
r.setPixelRatio(1);r.setSize(RW,RH,false);
r.outputEncoding=T3.sRGBEncoding;r.toneMapping=T3.ACESFilmicToneMapping;r.toneMappingExposure=1.05;
r.shadowMap.enabled=true;r.shadowMap.type=T3.PCFSoftShadowMap;
const sc=new T3.Scene();
const cam=new T3.PerspectiveCamera(28,RW/RH,.1,100);cam.position.set(0,1.75,7.7);cam.lookAt(0,1.62,0);
const camH=new T3.PerspectiveCamera(28,RW/RH,.1,100);camH.position.set(0,2.08,4.4);camH.lookAt(0,1.98,0);

/* Studio-Licht als Spiegelung */
const es=new T3.Scene();
es.add(new T3.Mesh(new T3.BoxGeometry(20,20,20),new T3.MeshBasicMaterial({color:0xb8c4d4,side:T3.BackSide})));
const lp=(w,h,c,x,y,z)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshBasicMaterial({color:c,side:T3.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)};
lp(8,6,0xffffff,4,6,7);lp(6,6,0xe8f0ff,-7,3,2);lp(10,3,0xffffff,0,9,-2);lp(5,5,0xfff4e6,6,1,-6);
const pm=new T3.PMREMGenerator(r);sc.environment=pm.fromScene(es,.03).texture;
const key=new T3.DirectionalLight(0xffffff,.9);key.position.set(3,7,5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.radius=8;key.shadow.bias=-.0005;
key.shadow.camera.left=-3;key.shadow.camera.right=3;key.shadow.camera.top=4;key.shadow.camera.bottom=-1;sc.add(key);
sc.add(new T3.AmbientLight(0xffffff,.15));

const vinyl=o=>new T3.MeshPhysicalMaterial(Object.assign({color:0xffffff,roughness:.42,clearcoat:.55,clearcoatRoughness:.35,sheen:.25,sheenRoughness:.6,sheenColor:new T3.Color(0xfff6e8)},o));
const cream=new T3.Color(0xF4EAD5),blush=new T3.Color(0xF2A7A2),shade=new T3.Color(0xE3D3B6);
function paint(g,fn){const p=g.attributes.position,n=p.count,c=new Float32Array(n*3),v=new T3.Vector3(),col=new T3.Color();for(let i=0;i<n;i++){v.fromBufferAttribute(p,i);fn(v,col);c[i*3]=col.r;c[i*3+1]=col.g;c[i*3+2]=col.b}g.setAttribute("color",new T3.BufferAttribute(c,3));return g}
const creamMat=vinyl({vertexColors:true});
const mesh=(g,m)=>{const o=new T3.Mesh(g,m);o.castShadow=true;o.receiveShadow=true;return o};
function lathe(pts,seg){const c=new T3.SplineCurve(pts.map(p=>new T3.Vector2(p[0],p[1])));const g=new T3.LatheGeometry(c.getPoints(40),seg||64);g.computeVertexNormals();return g}

const root=new T3.Group();sc.add(root);const bob=new T3.Group();root.add(bob);
const bg=lathe([[0,0],[.42,.03],[.7,.22],[.8,.52],[.74,.86],[.56,1.14],[.34,1.32],[.001,1.4]]);
paint(bg,(v,c)=>{c.copy(cream).lerp(shade,Math.max(0,.35-v.y)*1.2)});
const body=mesh(bg,creamMat);body.position.y=.12;body.scale.z=.9;bob.add(body);
const belly=mesh(new T3.SphereGeometry(.46,48,32),vinyl({color:0xFBF5E8}));belly.scale.set(1,1.05,.42);belly.position.set(0,.68,.52);bob.add(belly);
const fg=paint(new T3.SphereGeometry(.27,40,24),(v,c)=>c.copy(cream));
const feet=[-1,1].map(s=>{const g=new T3.Group();g.position.set(.34*s,0,.22);bob.add(g);const f=mesh(fg,creamMat);f.scale.set(1.05,.62,1.45);f.position.y=.15;g.add(f);
 const pad=mesh(new T3.CircleGeometry(.12,32),vinyl({color:0xF3C7C0,roughness:.6}));pad.position.set(0,.15,.38);g.add(pad);return g});
const ag=paint(new T3.CapsuleGeometry(.16,.34,12,24),(v,c)=>c.copy(cream));
const arms=[-1,1].map(s=>{const g=new T3.Group();g.position.set(.6*s,1.12,.12);bob.add(g);const a=mesh(ag,creamMat);a.position.y=-.28;g.add(a);return g});
const tail=mesh(new T3.SphereGeometry(.19,32,20),new T3.MeshPhysicalMaterial({color:0xffffff,roughness:.9,sheen:1,sheenRoughness:.3,sheenColor:new T3.Color(0xffffff)}));tail.position.set(0,.5,-.66);bob.add(tail);

const head=new T3.Group();head.position.y=2.02;bob.add(head);
const hg=new T3.SphereGeometry(.84,96,64);
const ck=[new T3.Vector3(-.5,-.2,.6),new T3.Vector3(.5,-.2,.6)];
paint(hg,(v,c)=>{c.copy(cream);let b=0;ck.forEach(k=>{const d=v.distanceTo(k);b=Math.max(b,Math.exp(-d*d/.028))});c.lerp(blush,b*.75);if(v.y<-.55)c.lerp(shade,(-.55-v.y)*.8)});
const hd=mesh(hg,creamMat);hd.scale.set(1.1,.92,.96);head.add(hd);
const muz=mesh(new T3.SphereGeometry(.28,48,32),vinyl({color:0xFAF3E4}));muz.scale.set(1.35,.78,.62);muz.position.set(0,-.24,.68);head.add(muz);
const nose=mesh(new T3.SphereGeometry(.075,32,16),vinyl({color:0xE9928F,roughness:.3,clearcoat:1}));nose.scale.set(1.35,.85,.9);nose.position.set(0,-.12,.86);head.add(nose);
const eyeM=new T3.MeshPhysicalMaterial({color:0x15161f,roughness:.08,clearcoat:1,clearcoatRoughness:.02});
const lineM=new T3.MeshStandardMaterial({color:0x2a2230,roughness:.4});
const eyeO=[],eyeC=[],eyeH=[];
[-1,1].forEach(s=>{
 const g=new T3.Group();g.position.set(.34*s,.02,.74);head.add(g);
 const e=mesh(new T3.SphereGeometry(.12,40,24),eyeM);e.scale.set(.92,1.12,.55);g.add(e);
 const hl=new T3.Mesh(new T3.SphereGeometry(.032,16,12),new T3.MeshBasicMaterial({color:0xffffff}));hl.position.set(.035,.055,.06);g.add(hl);
 eyeO.push(g);
 const cl=new T3.Mesh(new T3.TorusGeometry(.085,.02,10,28,Math.PI),lineM);cl.rotation.z=Math.PI;cl.position.set(.34*s,.04,.79);head.add(cl);eyeC.push(cl);
 const hp=new T3.Mesh(new T3.TorusGeometry(.085,.02,10,28,Math.PI),lineM);hp.position.set(.34*s,-.01,.79);head.add(hp);eyeH.push(hp);
 const brow=mesh(new T3.TorusGeometry(.07,.012,8,20,Math.PI*.7),vinyl({color:0xC9A77B}));brow.rotation.z=Math.PI*.15;brow.position.set(.34*s,.24,.77);head.add(brow);
});
const smile=new T3.Mesh(new T3.TorusGeometry(.055,.014,10,30,Math.PI),lineM);smile.rotation.z=Math.PI;smile.position.set(0,-.27,.875);head.add(smile);
const open=new T3.Group();open.position.set(0,-.3,.86);head.add(open);
{const m=new T3.Mesh(new T3.SphereGeometry(.085,32,16),new T3.MeshStandardMaterial({color:0x5a2630,roughness:.5}));m.scale.set(1.1,.85,.35);open.add(m);
 const tg=new T3.Mesh(new T3.SphereGeometry(.05,24,12),new T3.MeshStandardMaterial({color:0xE58A8A,roughness:.5}));tg.scale.set(1.2,.6,.4);tg.position.set(0,-.035,.02);open.add(tg)}
function earGeo(len,w,dep,inner){const g=lathe([[0,0],[w*.7,.06],[w,len*.35],[w*.85,len*.75],[w*.4,len*.96],[.001,len]],48);const p=g.attributes.position,v=new T3.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);v.z*=dep;v.x+=Math.pow(v.y/len,2)*.28;p.setXYZ(i,v.x,-v.y,v.z)}g.computeVertexNormals();if(!inner)paint(g,(v,c)=>c.copy(cream).lerp(shade,Math.max(0,-v.y-len*.6)*.5));return g}
const eg=earGeo(1.25,.27,.42),ig=earGeo(1.0,.17,.2,true);
const inM=vinyl({color:0xF2C2BC,roughness:.55,clearcoat:.2});
const ears=[-1,1].map(s=>{const p=new T3.Group();p.position.set(.68*s,.38,-.02);head.add(p);const e=mesh(eg,creamMat);if(s<0)e.scale.x=-1;p.add(e);const i=mesh(ig,inM);i.position.set(0,-.12,.09);if(s<0)i.scale.x=-1;p.add(i);return p});

/* Strickschal */
const cv=document.createElement("canvas");cv.width=cv.height=128;const x=cv.getContext("2d");x.fillStyle="#808080";x.fillRect(0,0,128,128);
for(let i=0;i<4;i++)for(let j=0;j<4;j++){const ox=i*32,oy=j*32;[[0,1],[1,-1]].forEach(([o,d])=>{const g=x.createLinearGradient(ox+16*o,oy,ox+16*o+16,oy+32);g.addColorStop(0,"#c8c8c8");g.addColorStop(.5,"#ffffff");g.addColorStop(1,"#606060");x.fillStyle=g;x.beginPath();x.ellipse(ox+8+16*o,oy+16,6.5,15,d*.45,0,Math.PI*2);x.fill()})}
const knit=new T3.CanvasTexture(cv);knit.wrapS=knit.wrapT=T3.RepeatWrapping;
const kn=(rx,ry)=>{const t=knit.clone();t.needsUpdate=true;t.repeat.set(rx,ry);return t};
const scM=(rx,ry)=>new T3.MeshPhysicalMaterial({color:0x3D6FC4,roughness:.92,sheen:1,sheenRoughness:.5,sheenColor:new T3.Color(0x9cc0ff),bumpMap:kn(rx,ry),bumpScale:.035,map:kn(rx,ry)});
const ringC=new T3.CatmullRomCurve3(Array.from({length:12},(_,k)=>{const a=k/12*Math.PI*2;return new T3.Vector3(Math.cos(a)*.6,Math.sin(a*2)*.02,Math.sin(a)*.5)}),true);
const ring=mesh(new T3.TubeGeometry(ringC,96,.19,24,true),scM(18,3));ring.position.y=1.42;bob.add(ring);
const end=new T3.Group();end.position.set(.3,1.36,.5);bob.add(end);
const tgm=new T3.BoxGeometry(.34,.82,.1,6,20,3);{const p=tgm.attributes.position,v=new T3.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const t=(.41-v.y)/.82;v.z+=Math.sin(t*Math.PI)*.08+t*.06;p.setXYZ(i,v.x,v.y,v.z)}tgm.computeVertexNormals()}
const tl=mesh(tgm,scM(2.5,6));tl.position.y=-.4;end.add(tl);
const frM=new T3.MeshPhysicalMaterial({color:0x3466b8,roughness:.95,sheen:1,sheenColor:new T3.Color(0x9cc0ff)});
for(let k=0;k<5;k++){const f=mesh(new T3.CapsuleGeometry(.022,.13,4,8),frM);f.position.set(-.13+k*.065,-.92,.13);f.rotation.z=(k-2)*.06;end.add(f)}

/* Requisiten: Teetasse, Regenschirm */
const cup=new T3.Group();cup.position.set(0,1.02,.82);bob.add(cup);
{const cm=vinyl({color:0xffffff,roughness:.25,clearcoat:.8});
 const c=mesh(new T3.CylinderGeometry(.2,.16,.3,40,1,true),cm);cup.add(c);
 const b=mesh(new T3.CircleGeometry(.16,32),cm);b.rotation.x=Math.PI/2;b.position.y=-.15;cup.add(b);
 const tea=new T3.Mesh(new T3.CircleGeometry(.185,32),new T3.MeshStandardMaterial({color:0xB5774A,roughness:.2}));tea.rotation.x=-Math.PI/2;tea.position.y=.1;cup.add(tea);
 const band=mesh(new T3.CylinderGeometry(.203,.19,.06,40,1,true),vinyl({color:0x7FA6E6}));band.position.y=.04;cup.add(band);
 const h=mesh(new T3.TorusGeometry(.08,.025,10,24),cm);h.position.set(.22,0,0);cup.add(h)}
const umb=new T3.Group();bob.add(umb);
{const st=mesh(new T3.CylinderGeometry(.022,.022,1.9,12),vinyl({color:0x6b7a99}));st.position.y=.95;umb.add(st);
 const hk=mesh(new T3.TorusGeometry(.09,.025,10,24,Math.PI),vinyl({color:0x6b7a99}));hk.rotation.z=Math.PI;hk.position.set(-.09,0,0);umb.add(hk);
 const cg=new T3.ConeGeometry(1,.42,8,1,true);const cn=mesh(cg,vinyl({color:0xA9CBF5,roughness:.35,clearcoat:.8,side:T3.DoubleSide}));cn.position.y=1.9;umb.add(cn);
 const tip=mesh(new T3.SphereGeometry(.04,12,8),vinyl({color:0x6b7a99}));tip.position.y=2.13;umb.add(tip)}

/* Schwebende Zeichen */
function spriteTex(draw){const c=document.createElement("canvas");c.width=c.height=128;draw(c.getContext("2d"));const t=new T3.CanvasTexture(c);t.encoding=T3.sRGBEncoding;return t}
const mkS=(tex,sz)=>{const s=new T3.Sprite(new T3.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));s.scale.set(sz,sz,1);root.add(s);return s};
const font='800 104px Outfit, "Avenir Next", system-ui, sans-serif';
const qT=spriteTex(c=>{c.font=font;c.textAlign="center";c.textBaseline="middle";c.lineWidth=14;c.strokeStyle="#ffffff";c.strokeText("?",64,68);c.fillStyle="#2D5BFF";c.fillText("?",64,68)});
const zT=spriteTex(c=>{c.font=font;c.textAlign="center";c.textBaseline="middle";c.lineWidth=12;c.strokeStyle="#ffffff";c.strokeText("z",64,64);c.fillStyle="#7FA2C8";c.fillText("z",64,64)});
const starT=spriteTex(c=>{c.fillStyle="#FFC94D";c.strokeStyle="#ffffff";c.lineWidth=6;c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,rr=i%2?20:58;c.lineTo(64+Math.cos(a)*rr,64+Math.sin(a)*rr)}c.closePath();c.stroke();c.fill()});
const puffT=spriteTex(c=>{const g=c.createRadialGradient(64,64,0,64,64,60);g.addColorStop(0,"rgba(255,255,255,.95)");g.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=g;c.fillRect(0,0,128,128)});
const dropT=spriteTex(c=>{c.fillStyle="#6E9FE0";c.beginPath();c.moveTo(64,10);c.bezierCurveTo(64,10,100,64,100,82);c.arc(64,82,36,0,Math.PI);c.bezierCurveTo(28,64,64,10,64,10);c.fill();c.fillStyle="rgba(255,255,255,.6)";c.beginPath();c.ellipse(52,82,8,14,-.3,0,Math.PI*2);c.fill()});
const qs=[mkS(qT,.62),mkS(qT,.36)];
const zs=[0,1,2].map(()=>mkS(zT,.4));
const stars=[0,1,2,3].map(()=>mkS(starT,.34));
const puffs=[0,1,2].map(()=>mkS(puffT,.3));
const drops=Array.from({length:10},()=>mkS(dropT,.13));
const allS=[...qs,...zs,...stars,...puffs,...drops];

/* weicher Bodenschatten */
const sh=document.createElement("canvas");sh.width=sh.height=128;const sx=sh.getContext("2d");const rg=sx.createRadialGradient(64,64,0,64,64,64);rg.addColorStop(0,"rgba(30,45,90,.36)");rg.addColorStop(.5,"rgba(30,45,90,.13)");rg.addColorStop(1,"rgba(30,45,90,0)");sx.fillStyle=rg;sx.fillRect(0,0,128,128);
const blob=new T3.Mesh(new T3.PlaneGeometry(2.4,1.8),new T3.MeshBasicMaterial({map:new T3.CanvasTexture(sh),transparent:true,depthWrite:false}));blob.rotation.x=-Math.PI/2;blob.position.y=.005;sc.add(blob);
const fl=new T3.Mesh(new T3.PlaneGeometry(8,8),new T3.ShadowMaterial({opacity:.1}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;sc.add(fl);

const ease=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
const tri=(t,a,b)=>t<a?0:t>b?0:Math.sin((t-a)/(b-a)*Math.PI);
const UP=new T3.Vector3(0,1,0),tmp=new T3.Vector3();

/* Eine Pose komplett setzen (nichts bleibt von der vorigen Leinwand übrig) */
function pose(m,t,seed,poke){
 const sp=RM?0:1,br=Math.sin(t*2.2)*sp;
 let ry=-.32,hy=0,sq=0,shake=0,roll=0;
 let hx=Math.sin(t*.9)*.03*sp,hz=Math.sin(t*1.1)*.05*sp,hry=0;
 let aR={x:-.15,z:.38+br*.03},aL={x:-.15,z:-.38-br*.03};
 let earZ=.32+Math.sin(t*2.2)*.04*sp,earX=.12;
 let eyes="o",mouth="s",eyeUp=0;
 let blink=((t+seed*7)%4.3)<.13&&!RM;
 let fL=0,fR=0,breathAmp=1;
 cup.visible=false;umb.visible=false;allS.forEach(s=>s.visible=false);
 switch(m){
  case"wave":{const w=(t%3.2)/3.2,on=Math.min(1,w*6,(1-w)*4);aR={x:-.1,z:.38+on*2.25+Math.sin(t*9)*.28*on*sp};earZ+=Math.sin(t*4)*.03*sp;eyes=on>.5&&((t%3.2)>1.9)?"h":"o";break}
  case"cheer":{const c=(t%1.15)/1.15;hy=Math.sin(c*Math.PI)*.42*sp;sq=c<.12?Math.sin(c/.12*Math.PI)*.07:0;
   aR={x:-.2,z:2.55+Math.sin(t*10)*.12*sp};aL={x:-.2,z:-2.55-Math.sin(t*10+1)*.12*sp};eyes="h";mouth="o";earZ=.32+hy*.8;earX=.12+hy*.4;
   stars.forEach((s,i)=>{const a=i*1.57+.4,ph=(t*1.3+i*.37)%1;s.visible=true;s.position.set(Math.cos(a)*1.35,2.15+Math.sin(a)*.95,.3);const k=Math.sin(ph*Math.PI);s.scale.setScalar(.12+.3*k);s.material.opacity=k;s.material.rotation=t*.8+i});break}
  case"think":{hz=.2+Math.sin(t*1.2)*.03*sp;hx=-.06;hry=.08;eyeUp=.035;aR={x:-2.05,z:-.55};aL={x:-.3,z:-.2};mouth="s";
   const f=Math.sin(t*2)*.06*sp;qs[0].visible=true;qs[0].position.set(1.05,3.08+f,.2);qs[0].material.rotation=Math.sin(t*1.5)*.12;
   qs[1].visible=true;qs[1].position.set(.62,3.32-f*.7,.1);qs[1].material.rotation=-.25;qs[1].material.opacity=.75;break}
  case"sleep":{breathAmp=1.8;const b=Math.sin(t*1.3)*sp;hx=.26+b*.03;hz=.16;eyes="c";mouth="s";earZ=.2;earX=.4;aR={x:-.5,z:.15};aL={x:-.5,z:-.15};blink=false;
   zs.forEach((z,i)=>{const ph=((t*.42)+i/3)%1;z.visible=true;z.position.set(.75+ph*.55,2.75+ph*.85,.2);z.scale.setScalar(.2+ph*.32);z.material.opacity=Math.sin(ph*Math.PI);z.material.rotation=-.25+Math.sin(ph*6)*.1});break}
  case"walk":{const w=t*5.2*sp;hy=Math.abs(Math.sin(w))*.07;roll=Math.sin(w)*.05;fL=Math.max(0,Math.sin(w))*.16;fR=Math.max(0,-Math.sin(w))*.16;
   aR={x:Math.sin(w)*.55-.1,z:.4};aL={x:-Math.sin(w)*.55-.1,z:-.4};earZ+=Math.sin(w)*.05;ry=-.55;break}
  case"laugh":{shake=Math.sin(t*22)*.035*sp;hy=Math.abs(Math.sin(t*11))*.04*sp;eyes="h";mouth="o";aR={x:-.9,z:-.25};aL={x:-.9,z:.25};hx=-.08+Math.sin(t*11)*.03*sp;earZ=.42+Math.sin(t*11)*.05*sp;break}
  case"tea":{eyes=((t%5)<3.4)?"h":"o";mouth="s";cup.visible=true;cup.position.y=1.02+br*.01;aR={x:-1.25,z:-.62};aL={x:-1.25,z:.62};hx=.1;
   puffs.forEach((p,i)=>{const ph=((t*.38)+i/3)%1;p.visible=true;p.position.set(Math.sin(ph*6+i)*.08,1.25+ph*.75,.85);p.scale.setScalar(.12+ph*.32);p.material.opacity=Math.sin(ph*Math.PI)*.85});break}
  case"rain":{umb.visible=true;umb.position.set(.42,1.28,.46);tmp.set(-.36,1.75,-.32).normalize();umb.quaternion.setFromUnitVectors(UP,tmp);
   aR={x:-1.75,z:-.25};aL={x:-.25,z:-.25};earZ=.18;earX=.42;hx=.06;mouth="s";
   drops.forEach((d,i)=>{const ph=((t*.9)+i*.137)%1;const side=i%2?1:-1;d.visible=true;d.position.set(side*(1.25+(i%3)*.15),3.4-ph*3.2,(i%4)*.25-.2);d.material.opacity=ph<.85?1:(1-ph)/.15});break}
  default:{}
 }
 if(poke>0){const p=1-poke;const k=Math.sin(p*Math.PI);hy=Math.max(hy,k*.35);sq=p<.15?Math.sin(p/.15*Math.PI)*.09:sq;if(m!=="sleep")eyes="h"}
 root.rotation.set(0,ry,roll);
 bob.position.set(shake,br*.022*breathAmp+hy,0);bob.scale.set(1+sq,1-sq+br*.006*breathAmp,1+sq);
 blob.scale.setScalar(1-hy*.5);blob.material.opacity=1-hy*.9;
 head.rotation.set(hx-hy*.1,hry,hz);
 ears.forEach((p,i)=>{const s=i?1:-1;p.rotation.set(earX,0,(earZ+hy*.6)*s)});
 end.rotation.set(.05,0,.14+Math.sin(t*1.7)*.05*sp+hy*.35);
 arms[1].rotation.set(aR.x,0,aR.z);arms[0].rotation.set(aL.x,0,aL.z);
 feet[0].position.y=fL;feet[1].position.y=fR;
 if(blink&&eyes==="o")eyes="b";
 eyeO.forEach(g=>{g.visible=eyes==="o"||eyes==="b";g.scale.y=eyes==="b"?.12:1;g.position.y=.02+eyeUp});
 eyeC.forEach(g=>g.visible=eyes==="c");eyeH.forEach(g=>g.visible=eyes==="h");
 smile.visible=mouth==="s";open.visible=mouth==="o";
}

/* Plätze auf der Seite */
const slots=[];
const MOODS={idle:1,wave:1,cheer:1,think:1,sleep:1,walk:1,laugh:1,tea:1,rain:1};
function attach(){
 document.querySelectorAll(".bulle[data-m]:not(.d3)").forEach(el=>{
  const m=MOODS[el.dataset.m]?el.dataset.m:"idle";
  const c=document.createElement("canvas");c.className="s3";c.setAttribute("aria-hidden","true");
  el.classList.add("d3");el.prepend(c);
  const sl={el,c,ctx:c.getContext("2d"),m,born:performance.now(),seed:Math.random(),poke:0};
  el.addEventListener("pointerdown",()=>{sl.poke=1});
  slots.push(sl)});
 document.querySelectorAll(".av:not(.d3)").forEach(el=>{if(!avURL)return;el.classList.add("d3");const i=new Image();i.src=avURL;i.alt="";i.className="s3a";el.prepend(i)});
}
let avURL="";
function snapAvatar(){pose("idle",0,.5,0);r.render(sc,camH);const o=document.createElement("canvas");o.width=o.height=160;const g=o.getContext("2d");
 const w=RW*.82;g.drawImage(r.domElement,(RW-w)/2,RH*.06,w,w,0,0,160,160);avURL=o.toDataURL("image/png")}
snapAvatar();
document.documentElement.classList.add("servo3d");
attach();
new MutationObserver(attach).observe(document.body,{childList:true,subtree:true});

let last=performance.now(),acc=0;
function frame(now){
 const dt=Math.min(.1,(now-last)/1000);last=now;
 for(let i=slots.length-1;i>=0;i--)if(!slots[i].el.isConnected)slots.splice(i,1);
 if(!document.hidden){
  const vh=innerHeight,vw=innerWidth;
  for(const sl of slots){
   const b=sl.c.getBoundingClientRect();
   if(b.width<4||b.bottom<0||b.top>vh||b.right<0||b.left>vw)continue;
   const dpr=Math.min(devicePixelRatio||1,3),W=Math.round(b.width*dpr),H=Math.round(b.height*dpr);
   if(sl.c.width!==W||sl.c.height!==H){sl.c.width=W;sl.c.height=H}
   if(sl.poke>0)sl.poke=Math.max(0,sl.poke-dt/.6);
   if(RM&&sl.drawn&&sl.poke<=0)continue;
   pose(sl.m,RM?1.2:(now-sl.born)/1000,sl.seed,sl.poke);
   r.render(sc,cam);
   sl.ctx.clearRect(0,0,W,H);sl.ctx.drawImage(r.domElement,0,0,W,H);sl.drawn=1;
  }
 }
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
}
})();
