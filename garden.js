/* ===== 마당 탭 (IA: 나의 마당 = 마음 날씨 · 내 마당 · 마을) — 섬 장면은 포근 섬 생활 그림 ===== */
(function(){
const {loadSheet,loadImage,drawCell}=window.ISLE;
const {OPT,randomLook,defLook,drawGirl}=window.ART;
const AI=k=>`<img class="ai" src="${(window.ART.icon||{})[k]||""}" alt="" aria-hidden="true">`;
const wIcon=k=>window.ART.icon[k]?AI(k):`<svg viewBox="0 0 40 40" aria-hidden="true">${WSVG[k]("#FFC342")}</svg>`;

/* ---------- 날씨 · 꽃 ---------- */
if(!WEA.find(w=>w[0]==="snow"))WEA.push(["snow","눈","#90C2FF"]);
WSVG.snow=c=>`<path d="M9 22a7 7 0 010-14 9 9 0 0117 2 6 6 0 01-1 12Z" fill="#D1D6DB"/>${[[12,29],[20,33],[28,29]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="#64A8FF"/>`).join("")}`;
const wName=k=>(WEA.find(w=>w[0]===k)||[,""])[1];

// 섬 꽃(입체) 4종 + madang 꽃 그림 30종
const ISLE_F=[["i:0","빨강 아네모네"],["i:1","하양 아네모네"],["i:2","보라 히아신스"],["i:3","하양 히아신스"]];
const SVG_F=[["daisy","데이지"],["golddaisy","금빛 데이지"],["pansy","팬지"],["carnation","카네이션"],["daffodil","수선화"],["poppy","양귀비"],["hydrangea","수국"],["peony","작약"],["iris","보라 붓꽃"],["iris_b","파랑 붓꽃"],["iris_y","노랑 붓꽃"],["iris_w","하양 붓꽃"],["morningglory","나팔꽃"],["geranium","제라늄"],["hy_p","라일락 히아신스"],["hy_b","파랑 히아신스"],["hy_y","노랑 히아신스"],["hy_w","크림 히아신스"],["lotus","연꽃"],["freesia","프리지아"],["lily","백합"],["mimosa","미모사"],["anemone","보라 아네모네"],["dahlia","달리아"],["cornflower","수레국화"],["zinnia","백일홍"],["allium","알리움"],["bellflower","초롱꽃"],["forgetmenot","물망초"],["gerbera","거베라"],["calla","칼라"],["ranunculus","라넌큘러스"],["anthurium","안스리움"],["spathi","스파티필럼"],["kalanchoe","칼랑코에"],["tulip","튤립"]];
const FLOWERS=ISLE_F.concat(SVG_F);
const fName=k=>(FLOWERS.find(f=>f[0]===k)||[,"꽃"])[1];

/* ---------- 그림 불러오기 ---------- */
const IMG={bg:null,props:null,f:{}};let LOADING=null;
/* 마당 생김새(임시): 지붕 색 4가지 × 물가 있음/없음. 같은 그림에서 색과 물만 바꾼 배경을 씀 */
const ROOFS=[["빨강","#E5503C"],["파랑","#4A86D9"],["초록","#6FAE8A"],["노랑","#E8C24A"]];
const YIMG={};let NOWATER=false;
function yardImg(y){const k=`assets/yard_r${(y&&y.roof)|0}_w${y&&y.water===0?0:1}.jpg`;if(!(k in YIMG)){YIMG[k]=null;loadImage(k).then(i=>{YIMG[k]=i},()=>{})}return YIMG[k]}
const myYard=g=>{const y=g.yard||{};return {roof:y.roof|0,water:y.water===0?0:1,house:y.house|0,floor:y.floor|0,tree:y.tree|0,dog:y.dog|0,props:Array.isArray(y.props)?y.props.slice():[]}};
/* 마당 꾸미기(임시 코드 그림): 집 모양 · 앞마당 바닥 · 나무 · 반려견 · 소품 */
const HOUSES=["기본 집","둥근 지붕 집","2층 집","통나무집"],FLOORS=["잔디","돌바닥","나무 데크","벽돌"],TREES=["없음","벚나무","소나무","단풍나무"];
const DOGS=[["없음"],["흰 강아지","#FFFFFF","#E5E8EB"],["갈색 강아지","#D49660","#A86B3C"],["까만 강아지","#4E5968","#333D4B"]];
const PROPS=[["bench","벤치"],["lamp","가로등"],["pot","화분"]];
const HB={x0:.272,x1:.822,y0:.226,y1:.557},TSLOT=[[.15,.725],[.71,.745]],PPOS={bench:[.6,.712],lamp:[.665,.578],pot:[.425,.566]};
const FLOORP=[[.37,.556],[.71,.556],[.725,.646],[.38,.656]];
let OBST=[];
function setObst(Y){OBST=[];if(!Y)return;if(Y.tree)TSLOT.forEach(t=>OBST.push([t[0],t[1],.03]));(Y.props||[]).forEach(k=>{const p=PPOS[k];if(p)OBST.push([p[0],p[1],k==="bench"?.028:.014])})}
function loadAll(){if(LOADING)return LOADING;
  LOADING=Promise.all([loadImage("assets/isle_bg.jpg"),loadSheet("assets/isle_props_clean.png",3,4,{key:false})]).then(([b,p])=>{IMG.bg=b;IMG.props=p;
    return window.ART.ready.then(A=>{IMG.f=A.fl;IMG.soil=A.soil})});
  return LOADING}

/* ---------- 저장 ---------- */
const NOW=Date.now();
function GS(){const s=CS();const g=s.gd=s.gd||{};
  if(!g.v){g.v=1;g.plots={};[["0","i:0"],["1","daisy"],["2","i:2"],["4","tulip"],["5","pansy"],["6","i:1"],["9","poppy"]].forEach(([i,k],n)=>{if(FLOWERS.find(f=>f[0]===k))g.plots[i]={k,d:dk(new Date(NOW-86400000*(n+1)))}});
    g.deco={sign:1,bird:0,tea:0};g.look=null;g.sent={};g.water={};g.crit=["co"];
    g.gb=[{id:"v1",from:"새벽 해바라기 마당",look:randomLook(11),msg:"오늘 하루도 잘 버텼어요. 같이 기다릴게요.",m:35,read:0},{id:"v2",from:"느린 호야 마당",look:randomLook(23),msg:"마당 꽃이 정말 예뻐요. 푹 쉬어요.",m:140,read:0},{id:"v3",from:"봄비 아네모네 마당",look:randomLook(37),msg:"내일 피검사 응원해요.",m:400,read:1},{id:"v4",from:"조용한 라벤더 마당",look:randomLook(51),msg:"따뜻한 차 한잔하고 가요.",m:1500,read:1}].map(x=>({...x,t:NOW-x.m*60000}));
    CSsave(s)}
  return {s,g}}
const gSave=s=>CSsave(s);
const myName=()=>`${myNick()} 마당`;
const myLook=g=>g.look||defLook;

/* ---------- 이웃 (같은 시기 마을) ---------- */
const VNAME=`이식 ${ME.day}일째 마을`;
const NB=[["n1","새벽 해바라기","sun",{co:1,rd:1,st:0,h:1}],["n2","느린 호야","cloud",{co:1,rd:0,st:1,h:0}],["n3","봄비 아네모네","rain",{co:0,rd:1,st:1,h:1}],["n4","조용한 라벤더","gray",{co:1,rd:1,st:1,h:0}],["n5","한낮 미모사","sun",{co:0,rd:0,st:0,h:1}],["n6","포근한 선인장","cloud",{co:1,rd:0,st:0,h:0}],["n7","산책하는 데이지","storm",{co:0,rd:1,st:1,h:0}],["n8","별빛 수국","snow",{co:1,rd:1,st:0,h:1}],["n9","노을 칼라","gray",{co:0,rd:0,st:1,h:1}],["n10","아침 물망초","rain",{co:1,rd:0,st:1,h:0}]].map(([id,n,w,c],i)=>({id,name:n,w,c,look:randomLook(100+i*17),plots:Object.fromEntries([0,1,2,3,5,6,8,13,14,16].filter((_,j)=>(j+i)%3!==0).map((p,j)=>[p,{k:FLOWERS[(i*7+j*5)%FLOWERS.length][0],d:"old"}]))}));
const NBX=[["x1","첫눈 백합"],["x2","바람결 수선화"],["x3","햇살 제라늄"]].map(([id,n],i)=>({id,name:n,w:["sun","cloud","rain"][i],c:{},other:"채취 앞둔 마을",look:randomLook(300+i*7),plots:Object.fromEntries([0,2,5,7,12].map((p,j)=>[p,{k:FLOWERS[(i*11+j*3)%FLOWERS.length][0],d:"old"}]))}));
const nbOf=id=>NB.concat(NBX).find(n=>n.id===id);
/* 이웃 마당 생김새: 이웃마다 지붕 색 · 물가가 다름 */
NB.concat(NBX).forEach((n,i)=>{n.yard={roof:(i+1)%4,water:i%3===1?1:0,house:(i+1)%4,floor:(i*3+1)%4,tree:i%3+1,dog:(i+2)%4,props:[["bench"],["pot","lamp"],[],["lamp"],["pot"]][i%5]}});
const nbByFrom=f=>{const b=String(f).replace(/\s*(정원|마당)$/,"");return NB.concat(NBX).find(n=>n.name===b)};
const CRIT=[["co","같은 동기"],["rd","같은 시술 회차"],["st","비슷한 상태"],["w","오늘 같은 날씨"]];

/* ---------- 섬 장면 ---------- */
const Y0=.27,Y1=.97,ASP=1536/2752;
/* 화단 = 배경 그림에 있는 흙자리 하나뿐(따로 그리지 않음) */
const PATCH={x0:0,x1:.34,y0:.495,y1:.655},PC={tl:[.067,.522],tr:[.308,.544],bl:[.022,.594]};
const BEDS=[{dx:0,dy:0}];
const bedPt=(B,a,b)=>({x:+(PC.tl[0]+a*(PC.tr[0]-PC.tl[0])+b*(PC.bl[0]-PC.tl[0])+B.dx).toFixed(4),y:+(PC.tl[1]+a*(PC.tr[1]-PC.tl[1])+b*(PC.bl[1]-PC.tl[1])+B.dy).toFixed(4)});
const PLOTS=[];for(const B of BEDS)for(const b of [.3,.86])for(const a of [.14,.38,.62,.86])PLOTS.push(bedPt(B,a,b));
const DOOR={x:.495,y:.552},MAIL={x:.337,y:.512},HOST={x:.60,y:.62},START={x:.40,y:.66};
const DECO={bird:{x:.80,y:.66,col:1,h:.085,name:"새집"},tea:{x:.30,y:.80,col:2,h:.06,name:"찻상 그루터기"}};
const VSLOT=[[.27,.63],[.55,.625],[.34,.805],[.53,.81],[.18,.80],[.68,.81]];
const FL_H=.036;
function walkable(x,y){if(y<.535||y>.965||x<.02||x>.98)return false;const bank=.98-(y-.63)*(.47/.37)-.04;if(!NOWATER&&y>.6&&x>bank)return false;if(x<.27&&y>.83)return false;if(Math.hypot((x-.80)*ASP,y-.592)<.022)return false;for(const o of OBST)if(Math.hypot((x-o[0])*ASP,y-o[1])<o[2])return false;return true}
const dist=(a,b)=>Math.hypot((a.x-b.x)*ASP,a.y-b.y);
let SC=null,PIMG=null;
function patchImg(){if(PIMG)return PIMG;const b=IMG.bg;if(!b)return null;const iw=b.naturalWidth,ih=b.naturalHeight;const sx=PATCH.x0*iw,sy=PATCH.y0*ih,w=Math.round((PATCH.x1-PATCH.x0)*iw),h=Math.round((PATCH.y1-PATCH.y0)*ih);
  const cv=document.createElement("canvas");cv.width=w;cv.height=h;const x=cv.getContext("2d");x.drawImage(b,sx,sy,w,h,0,0,w,h);x.globalCompositeOperation="destination-in";
  let g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(.06,"#000");g.addColorStop(.94,"#000");g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.fillRect(0,0,w,h);
  g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(.1,"#000");g.addColorStop(.9,"#000");g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.fillRect(0,0,w,h);return PIMG=cv}
function stopScene(){if(SC){SC.stop();SC=null}}

const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const short=t=>{t=t.replace(/\s*(정원|마당)$/,"");return [...t].length>9?[...t].slice(0,8).join("")+"…":t};
function scene(cv,o){
  const c=cv.getContext("2d");let W=0,H=0,K=0,dpr=1,raf=0,alive=true,last=0;
  const me={x:START.x,y:START.y,dir:0,moving:false,target:null,ph:0};
  const drops=Array.from({length:70},(_,i)=>({x:(i*.618)%1,y:(i*.377)%1,s:.6+((i*7)%5)/10}));
  let DW=0,CX=0,CY=0,camInit=false;
  function resize(){const r=cv.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);W=Math.round(r.width*dpr);H=Math.round(r.height*dpr);cv.width=W;cv.height=H;DW=Math.max(W*1.7,H*ASP*1.15);K=DW/ASP;camInit=false}
  function cam(snap){const side=(document.querySelector("#gfull .hud-col.r")&&!document.querySelector("#gfull .hud-col.l")?84:0)*dpr,tx=Math.max(0,Math.min(DW-W,me.x*DW-(W-side)/2)),ty=Math.max(0,Math.min(K-H,me.y*K-H*.56));if(snap||!camInit){CX=tx;CY=ty;camInit=true}else{CX+=(tx-CX)*.12;CY+=(ty-CY)*.12}}
  const P=(x,y)=>[x*DW-CX,y*K-CY];
  function near(){let best=null,bd=1;for(const t of o.targets()){const d=dist(me,t);if(d<(t.r||.05)&&d<bd){bd=d;best=t}}return best}
  let askedKey=null,moved=false,talkOpen=false,mf=0,lastClk=0,goTalk=null,npc=null;
  function closeTalk(){if(!o.talk)return;talkOpen=false;npc=null;o.talk.hidden=true;o.root&&o.root.classList.remove("talking")}
  function openTalk(t){const T=o.talk;if(!T)return;talkOpen=true;me.target=null;
    T.querySelector(".talk-tag").textContent=t.place;T.querySelector(".talk-q").innerHTML=t.q();
    const ch=T.querySelector(".talk-ch"),box=T.querySelector(".talk-box");const list=t.npc?[]:t.raw?t.ch():t.ch().concat([{t:t.off?"알겠어요":"그만두기",q:1}]);
    ch.hidden=!list.length;box.classList.toggle("tap",!!t.npc);if(t.npc){box.tabIndex=0;box.setAttribute("aria-label",t.place+"의 말, 누르면 "+(t.next?"다음 말":"닫혀요"));const go2=()=>{closeTalk();if(t.next)t.next()};box.onclick=e=>{e.stopPropagation();go2()};box.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go2()}}}else{box.removeAttribute("tabindex");box.removeAttribute("aria-label");box.onclick=null;box.onkeydown=null}
    ch.innerHTML=list.map((x,i)=>`<button data-i="${i}" class="${x.q?"q":""}">${x.t}</button>`).join("");
    ch.querySelectorAll("button").forEach(b=>b.onclick=e=>{e.stopPropagation();const x=list[+b.dataset.i];closeTalk();if(x.fn)x.fn()});
    T.hidden=false;o.root&&o.root.classList.add("talking");setTimeout(()=>{const b=t.npc?box:ch.querySelector("button");b&&b.focus({preventScroll:true})},30)}
  /* 대화 한 마디: ch 가 있으면 고르기, 없으면 눌러서 다음(next)으로 */
  function say(d){openTalk(d.ch?{place:d.who,q:()=>d.text,ch:()=>d.ch,raw:1}:{place:d.who,q:()=>d.text,ch:()=>[],npc:1,next:d.next});npc=d.key||"_say";askedKey=null;moved=false}
  function talkTo(pp){if(pp.fn){me.dir=me.x<pp.x?2:1;pp.fn();return}me.dir=me.x<pp.x?2:1;openTalk({place:pp.name,q:()=>esc(pp.text),ch:()=>[],npc:1});npc=pp.key;moved=false;askedKey=null;if(pp.v&&o.onRead)o.onRead(pp.v)}
  function refreshAsk(){if(!o.talk||npc)return;const t=near();
    if(!t){askedKey=null;if(talkOpen)closeTalk();return}
    if(me.moving||document.querySelector(".dim"))return;
    if(t.key!==askedKey){askedKey=t.key;if(moved)openTalk(t)}}
  function drawMini(){const m=o.mini;if(!m||!IMG.bg||(mf++%6))return;const x=m.getContext("2d"),w=m.width,h=m.height;x.drawImage((o.yard&&yardImg(o.yard()))||IMG.bg,0,0,w,h);
    x.strokeStyle="rgba(255,255,255,.9)";x.lineWidth=2;x.strokeRect(CX/DW*w,CY/K*h,W/DW*w,H/K*h);x.fillStyle="#F04452";x.beginPath();x.arc(me.x*w,me.y*h,5,0,7);x.fill();x.strokeStyle="#fff";x.stroke()}
  function tickClock(now){if(!o.clock||now-lastClk<1000)return;lastClk=now;const d=new Date();const h=d.getHours(),m=d.getMinutes();
    const t=`${h<12?"오전":"오후"} ${(h%12)||12}:${String(m).padStart(2,"0")}`;if(o.clock.dataset.t!==t){o.clock.dataset.t=t;o.clock.textContent=t}}
  function shadow(x,y,k){const blob=(rx,ry,a)=>{c.save();c.translate(x+rx*.08,y);c.scale(1,ry/rx);const g=c.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(30,42,24,${a})`);g.addColorStop(.6,`rgba(30,42,24,${a*.55})`);g.addColorStop(1,"rgba(30,42,24,0)");c.fillStyle=g;c.beginPath();c.arc(0,0,rx,0,Math.PI*2);c.fill();c.restore()};
    blob(DW*.032*k,K*.011*k,.38*k);blob(DW*.016,K*.005,.42*k)}
  function light(w){const sunny=w==="sun"||!w,dim=w==="rain"||w==="storm"||w==="gray";
    let g=c.createRadialGradient(W*.15,-H*.1,0,W*.15,-H*.1,H*1.1);g.addColorStop(0,`rgba(255,236,190,${sunny?.16:dim?.04:.09})`);g.addColorStop(1,"rgba(255,236,190,0)");c.fillStyle=g;c.fillRect(0,0,W,H);
    g=c.createRadialGradient(W/2,H*.45,H*.35,W/2,H*.45,H*.85);g.addColorStop(0,"rgba(20,30,20,0)");g.addColorStop(1,"rgba(20,30,20,.14)");c.fillStyle=g;c.fillRect(0,0,W,H)}
  function drawSoil(){BEDS.forEach(B=>soil(B))}
  /* ---- 꾸미기 그림 ---- */
  const pet={x:.56,y:.64,tx:.56,ty:.64,f:1,wait:1};
  function rr(x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
  function lg(x0,y0,x1,y1,a,b){const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g}
  function tone(hex,k){const n=parseInt(hex.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k)));return `rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`}
  function blob(x,y,rx,ry,a){c.save();c.translate(x,y);c.scale(1,ry/rx);const g=c.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(30,42,24,${a})`);g.addColorStop(1,"rgba(30,42,24,0)");c.fillStyle=g;c.beginPath();c.arc(0,0,rx,0,Math.PI*2);c.fill();c.restore()}
  function drawFloor(t){if(!t)return;const pts=FLOORP.map(p=>P(p[0],p[1]));const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);const X0=Math.min(...xs),X1=Math.max(...xs),Y0=Math.min(...ys),Y1=Math.max(...ys);
    c.save();c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.shadowColor="rgba(30,42,24,.28)";c.shadowBlur=8*dpr;c.shadowOffsetY=2*dpr;
    c.fillStyle=t===1?"#B0B8C1":t===2?"#A86B3C":"#B85B45";c.fill();c.shadowColor="transparent";c.clip();const q=dpr;
    if(t===1){const s=.026*K;let r=0;for(let y=Y0;y<Y1;y+=s*.72,r++)for(let x=X0-(r%2)*s*.5;x<X1;x+=s){const k=(Math.floor((x-X0)/s)*7+r*3)%4;c.fillStyle=lg(0,y,0,y+s*.72,["#F2F4F6","#E5E8EB","#EDEFF2","#DDE1E5"][k],"#C9CED4");rr(x+2*q,y+2*q,s-4*q,s*.72-4*q,s*.25);c.fill()}}
    else if(t===2){const s=.015*K;let i=0;for(let y=Y0;y<Y1;y+=s,i++){c.fillStyle=lg(0,y,0,y+s,i%2?"#E2AA74":"#D99E66","#C98A55");c.fillRect(X0,y,X1-X0,s-1.6*q);c.fillStyle="rgba(110,60,25,.45)";for(let x=X0+((i*3)%5+1)*s*1.3;x<X1;x+=s*7)c.fillRect(x,y,1.4*q,s-1.6*q)}}
    else{const w=.026*K,h=.012*K;let r=0;for(let y=Y0;y<Y1;y+=h,r++)for(let x=X0-(r%2)*w/2;x<X1;x+=w){c.fillStyle=((r*5+Math.round((x-X0)/w))%4)?"#E8826A":"#D9735B";rr(x+1.2*q,y+1.2*q,w-2.4*q,h-2.4*q,1.5*q);c.fill()}}
    c.restore()}
  function drawHouse(Y){const t=Y.house|0;if(!t)return;const [x0,y0]=P(HB.x0,HB.y0),[x1,y1]=P(HB.x1,HB.y1),w=x1-x0,h=y1-y0,L=(u,v)=>[x0+u*w,y0+v*h];const R=ROOFS[Y.roof|0][1],q=dpr;
    blob(x0+w*.5,y1-h*.02,w*.62,h*.09,.35);
    const poly=(pts,fill)=>{c.beginPath();pts.forEach((p,i)=>{const [a,b]=L(p[0],p[1]);i?c.lineTo(a,b):c.moveTo(a,b)});c.closePath();c.fillStyle=fill;c.fill()};
    const box=(u0,v0,u1,v1,fill,r)=>{const [a,b]=L(u0,v0),[e,f]=L(u1,v1);rr(a,b,e-a,f-b,(r||0)*w);c.fillStyle=fill;c.fill()};
    const win=(u,v,ww,hh,round)=>{const [a,b]=L(u,v);const W2=ww*w,H2=round?W2:hh*h;c.save();if(round){c.beginPath();c.arc(a+W2/2,b+H2/2,W2/2,0,Math.PI*2)}else rr(a,b,W2,H2,W2*.18);c.fillStyle="#F2E2C6";c.fill();c.clip();c.fillStyle=lg(a,b,a,b+H2,"#9CC8F2","#5E9AD6");c.fillRect(a+W2*.12,b+H2*.12,W2*.76,H2*.76);c.fillStyle="#F2E2C6";c.fillRect(a+W2*.46,b,W2*.08,H2);c.fillRect(a,b+H2*.46,W2,H2*.08);c.fillStyle="rgba(255,255,255,.45)";c.fillRect(a+W2*.18,b+H2*.16,W2*.18,H2*.2);c.restore()};
    const chim=(u,v0,v1)=>{box(u,v0,u+.09,v1,"#C96650",.01);box(u-.012,v0-.02,u+.102,v0+.025,"#8B95A1",.01)};
    const door=(u0,v0)=>{const [a,b]=L(u0,v0),[e,f]=L(u0+.16,.915);c.beginPath();c.moveTo(a,f);c.lineTo(a,b+(e-a)/2);c.arc((a+e)/2,b+(e-a)/2,(e-a)/2,Math.PI,0);c.lineTo(e,f);c.closePath();c.fillStyle="#8B5A2B";c.fill();c.save();c.clip();c.fillStyle=lg(a,b,a,f,"#F08A4B","#D9733A");c.fillRect(a+3*q,b+3*q,e-a-6*q,f-b);c.restore();c.fillStyle="#FFD158";c.beginPath();c.arc(e-(e-a)*.2,(b+f)/2+(f-b)*.08,2.6*q,0,Math.PI*2);c.fill()};
    if(t===1){chim(.66,.06,.3);
      const [cx,cy]=L(.5,.56);c.save();c.beginPath();c.ellipse(cx,cy,w*.56,h*.56,0,Math.PI,0);c.closePath();c.fillStyle=lg(0,y0,0,cy,tone(R,.25),tone(R,-.12));c.fill();c.clip();c.strokeStyle=tone(R,-.25);c.lineWidth=2*q;for(let k=1;k<5;k++){c.beginPath();c.ellipse(cx,cy+h*.02,w*.56*(1-k*.17),h*.56*(1-k*.17),0,Math.PI,0);c.stroke()}c.restore();
      box(.07,.5,.93,.93,lg(0,y0+h*.5,0,y1,"#FFF8EA","#F0E2C8"),.04);c.fillStyle=tone(R,-.2);c.fillRect(...L(.05,.5),w*.9,h*.035);
      win(.15,.6,.17,0,1);win(.68,.6,.17,0,1);door(.42,.6)}
    else if(t===2){chim(.72,.02,.25);
      box(0,.33,1,.93,lg(0,y0,0,y1,"#FFF3D6","#F2DDB2"),.02);box(-.01,.6,1.01,.635,"#D9B98A",0);
      poly([[-.05,.39],[.5,0],[1.05,.39]],tone(R,-.22));poly([[-.03,.36],[.5,.015],[1.03,.36]],lg(0,y0,0,y0+h*.36,tone(R,.2),R));
      [.12,.42,.72].forEach(u=>win(u,.41,.16,.14));win(.1,.69,.18,.15);win(.72,.69,.18,.15);door(.42,.665)}
    else{chim(.7,.04,.3);
      const [a,b]=L(0,.45),[e,f]=L(1,.93);c.save();rr(a,b,e-a,f-b,w*.02);c.clip();const s=(f-b)/8;for(let i=0;i<8;i++){c.fillStyle=lg(0,b+i*s,0,b+(i+1)*s,"#C98A55","#A86B3C");rr(a-s*.3,b+i*s+q,e-a+s*.6,s-2*q,s*.5);c.fill()}c.restore();
      for(let i=0;i<8;i++)[a,e].forEach(xx=>{c.fillStyle="#E2B07A";c.beginPath();c.arc(xx,b+i*s+s/2,s*.42,0,Math.PI*2);c.fill();c.strokeStyle="#A86B3C";c.lineWidth=1.2*q;c.beginPath();c.arc(xx,b+i*s+s/2,s*.22,0,Math.PI*2);c.stroke()});
      poly([[-.08,.52],[.5,0],[1.08,.52]],tone(R,-.25));poly([[-.06,.49],[.5,.02],[1.06,.49]],lg(0,y0,0,y0+h*.5,tone(R,.15),tone(R,-.05)));
      win(.12,.58,.18,.16);win(.7,.58,.18,.16);door(.42,.6)}
    box(-.01,.9,1.01,1,lg(0,y0+h*.9,0,y1,"#B0B8C1","#8B95A1"),.01);box(.38,.925,.62,1.01,"#C9CED4",.01);
    const [mx,my]=P(MAIL.x,MAIL.y),m=.06*K;blob(mx,my,m*.35,m*.08,.3);c.fillStyle="#A86B3C";c.fillRect(mx-m*.05,my-m*.6,m*.1,m*.6);rr(mx-m*.26,my-m*.92,m*.52,m*.36,m*.12);c.fillStyle=lg(0,my-m*.92,0,my-m*.56,"#E2AA74","#C98A55");c.fill();c.fillStyle="#6B4423";rr(mx-m*.16,my-m*.8,m*.32,m*.06,m*.03);c.fill();c.fillStyle="#F04452";c.fillRect(mx+m*.2,my-m*1.08,m*.05,m*.3);c.fillRect(mx+m*.2,my-m*1.08,m*.14,m*.09)}
  function drawTree(t,x,y){const s=.115*K;blob(x,y,s*.3,s*.07,.38);c.fillStyle=lg(x-s*.06,0,x+s*.06,0,"#B5793F","#8B5A2B");rr(x-s*.055,y-s*.42,s*.11,s*.43,s*.03);c.fill();
    if(t===2){[[.0,.62,.36],[.0,.44,.3],[.0,.26,.24]].forEach(([dx,dy,r],i)=>{c.beginPath();c.moveTo(x-s*r,y-s*(dy-.02));c.lineTo(x,y-s*(dy+r*1.15));c.lineTo(x+s*r,y-s*(dy-.02));c.closePath();c.fillStyle=lg(x-s*r,0,x+s*r,0,["#2F9E6B","#38AE77","#43BE84"][2-i],"#1F7A52");c.fill()});return}
    const cols=t===1?["#FFC9D6","#FFB3C6","#F79AB2","#FFDDE6"]:["#FFB04D","#FF8A3D","#F06A2A","#FFC46B"];
    [[-.2,-.48,.2],[.2,-.5,.2],[0,-.62,.23],[-.12,-.74,.18],[.14,-.74,.18],[0,-.86,.15]].forEach(([dx,dy,r],i)=>{const cx=x+dx*s,cy=y+dy*s,R=r*s;const g=c.createRadialGradient(cx-R*.35,cy-R*.4,R*.1,cx,cy,R);g.addColorStop(0,cols[3]);g.addColorStop(.6,cols[i%2]);g.addColorStop(1,cols[2]);c.fillStyle=g;c.beginPath();c.arc(cx,cy,R,0,Math.PI*2);c.fill()})}
  function drawDog(d,now){const [x,y]=P(pet.x,pet.y),s=.034*K,[,c1,c2]=DOGS[d],mv=pet.wait<=0,ph=mv?Math.sin(now/90):0;blob(x,y,s*.75,s*.16,.35);
    c.save();c.translate(x,y-(mv?Math.abs(ph)*s*.05:0));c.scale(pet.f,1);c.lineWidth=1.2*dpr;c.strokeStyle=d===1?"#C9CED4":"rgba(0,0,0,.12)";
    [[-.38,ph],[-.22,-ph],[.22,ph],[.38,-ph]].forEach(([lx,a])=>{c.fillStyle=c2;rr(s*lx-s*.07+a*s*.06,-s*.42,s*.14,s*.42,s*.06);c.fill()});
    c.fillStyle=c1;c.beginPath();c.ellipse(0,-s*.56,s*.58,s*.3,0,0,Math.PI*2);c.fill();c.stroke();
    c.beginPath();c.moveTo(-s*.52,-s*.66);c.quadraticCurveTo(-s*.85,-s*(1.05+ (mv?ph*.08:Math.sin(now/200)*.1)),-s*.62,-s*1.08);c.lineWidth=s*.12;c.strokeStyle=c2;c.lineCap="round";c.stroke();c.lineWidth=1.2*dpr;c.strokeStyle=d===1?"#C9CED4":"rgba(0,0,0,.12)";
    c.fillStyle=c1;c.beginPath();c.arc(s*.52,-s*.98,s*.34,0,Math.PI*2);c.fill();c.stroke();c.beginPath();c.ellipse(s*.84,-s*.88,s*.16,s*.12,0,0,Math.PI*2);c.fill();
    c.fillStyle=c2;c.beginPath();c.ellipse(s*.34,-s*1.04,s*.11,s*.22,.4,0,Math.PI*2);c.fill();
    c.fillStyle="#191F28";c.beginPath();c.arc(s*.98,-s*.9,s*.055,0,Math.PI*2);c.fill();c.beginPath();c.arc(s*.62,-s*1.04,s*.05,0,Math.PI*2);c.fill();
    c.fillStyle="#F04452";rr(s*.18,-s*.74,s*.08,s*.2,s*.03);c.fill();c.restore()}
  function drawProp(k,x,y,now){const s=.07*K;blob(x,y,s*.45,s*.1,.32);
    if(k==="bench"){c.fillStyle="#6B4423";[-.4,.4].forEach(u=>c.fillRect(x+u*s-s*.04,y-s*.32,s*.08,s*.32));c.fillStyle=lg(0,y-s*.4,0,y-s*.3,"#E2AA74","#C98A55");rr(x-s*.55,y-s*.4,s*1.1,s*.1,s*.03);c.fill();[.58,.74].forEach(v=>{rr(x-s*.55,y-s*v,s*1.1,s*.1,s*.03);c.fill()});c.fillStyle="#6B4423";[-.42,.42].forEach(u=>c.fillRect(x+u*s-s*.03,y-s*.78,s*.06,s*.4))}
    else if(k==="lamp"){c.fillStyle="#4E5968";rr(x-s*.13,y-s*.08,s*.26,s*.08,s*.03);c.fill();c.fillRect(x-s*.035,y-s*1.25,s*.07,s*1.2);const g=c.createRadialGradient(x,y-s*1.38,0,x,y-s*1.38,s*.5);g.addColorStop(0,"rgba(255,209,88,.55)");g.addColorStop(1,"rgba(255,209,88,0)");c.fillStyle=g;c.beginPath();c.arc(x,y-s*1.38,s*.5,0,Math.PI*2);c.fill();c.fillStyle="#FFE08A";rr(x-s*.13,y-s*1.5,s*.26,s*.26,s*.06);c.fill();c.fillStyle="#333D4B";rr(x-s*.17,y-s*1.58,s*.34,s*.09,s*.04);c.fill()}
    else{[["#F04452",-.12,-.62],["#FFD158",.1,-.68],["#F79AB2",0,-.8]].forEach(([col,dx,dy])=>{c.fillStyle="#2F9E6B";c.fillRect(x+dx*s-s*.015,y+dy*s,s*.03,s*.3);c.fillStyle=col;c.beginPath();c.arc(x+dx*s,y+dy*s,s*.09,0,Math.PI*2);c.fill()});c.fillStyle=lg(x-s*.25,0,x+s*.25,0,"#E8826A","#C96650");c.beginPath();c.moveTo(x-s*.25,y-s*.42);c.lineTo(x+s*.25,y-s*.42);c.lineTo(x+s*.19,y);c.lineTo(x-s*.19,y);c.closePath();c.fill();c.fillStyle="#D9735B";rr(x-s*.28,y-s*.48,s*.56,s*.09,s*.03);c.fill()}}
  function petStep(dt){if(pet.wait>0){pet.wait-=dt;return}const dx=pet.tx-pet.x,dy=pet.ty-pet.y,d=Math.hypot(dx*ASP,dy);if(d<.004){pet.wait=1.5+Math.random()*3;for(let i=0;i<12;i++){const x=.38+Math.random()*.34,y=.58+Math.random()*.17;if(walkable(x,y)){pet.tx=x;pet.ty=y;break}}return}
    const v=.05*dt/d;const nx=pet.x+dx*v,ny=pet.y+dy*v;if(!walkable(nx,ny)){pet.tx=pet.x;pet.ty=pet.y;return}pet.x=nx;pet.y=ny;if(Math.abs(dx)>.002)pet.f=dx>0?1:-1}
  function yardItems(Y,now,items){if(Y.tree)TSLOT.forEach(([x,y])=>items.push({y,d:()=>{const [a,b]=P(x,y);drawTree(Y.tree,a,b)}}));
    (Y.props||[]).forEach(k=>{const p=PPOS[k];if(p)items.push({y:p[1],d:()=>{const [a,b]=P(p[0],p[1]);drawProp(k,a,b,now)}})});
    if(Y.dog&&DOGS[Y.dog])items.push({y:pet.y,d:()=>drawDog(Y.dog,now)})}
  function soil(B){if(!B.dx&&!B.dy)return;const pi=patchImg();if(!pi)return;const [x,y]=P(PATCH.x0+B.dx,PATCH.y0+B.dy);c.drawImage(pi,x,y,(PATCH.x1-PATCH.x0)*DW,(PATCH.y1-PATCH.y0)*K)}
  function drawFlower(p,f,i,now){const [x,y]=P(p.x,p.y);const h=FL_H*K*(f.sc||(f.small?.62:1));const sway=0;
    if(f.k.startsWith("i:")){const col=+f.k.slice(2);drawCell(c,IMG.props.cells[f.small?1:0][col],x+sway,y+K*.008,{height:h})}
    else{const im=IMG.f[f.k];if(!im)return;const hh=h*1.05,w=hh*im.width/im.height;c.drawImage(im,x-w/2+sway,y+K*.008-hh,w,hh)}}
  /* 이름표: 발밑에 배경 없이 흰 글씨 + 어두운 테두리(재혼황후 픽셀 방명록 방식). 말풍선이 먼저 보이게 작게 */
  function tag(x,foot,t,mine){c.save();const fs=11*dpr;c.font=`600 ${fs}px Pretendard, 'Noto Sans KR', sans-serif`;c.textAlign="center";c.textBaseline="top";const y=foot+6*dpr;
    c.lineJoin="round";c.lineWidth=3*dpr;c.strokeStyle=mine?"rgba(2,120,72,.85)":"rgba(25,31,40,.6)";c.strokeText(t,x,y);c.fillStyle="#fff";c.fillText(t,x,y);c.restore()}
  /* 지금 화면에 보이는 마당 범위(오른쪽 버튼 줄 · 이름표 자리 빼고) */
  function vrect(){const side=(document.querySelector("#gfull .hud-col.r")?84:0)*dpr;return {x0:CX/DW+.03,x1:(CX+W-side)/DW-.03,y0:Math.max(.55,(CY+.095*K)/K),y1:(CY+H-26*dpr)/K}}
  const inV=(x,y,r)=>x>=r.x0&&x<=r.x1&&y>=r.y0&&y<=r.y1;
  function pickIn(r,near){for(let k=0;k<30;k++){let tx,ty;if(near&&k<15){const a=Math.random()*Math.PI*2,d=.05+Math.random()*.12;tx=near.x+Math.cos(a)*d;ty=near.y+Math.sin(a)*d*.6}else{tx=r.x0+Math.random()*(r.x1-r.x0);ty=r.y0+Math.random()*(r.y1-r.y0)}
      if(inV(tx,ty,r)&&walkable(tx,ty)&&Math.hypot((tx-me.x)*ASP,ty-me.y)>.04)return {x:tx,y:ty}}return null}
  /* 놀러 온 이웃(o.wander): 지금 보이는 화면 안에서만 천천히 돌아다니다 잠깐 서기를 되풀이. 화면 밖에 있으면 화면 안으로 걸어 들어옴. 말을 걸면 멈춰서 나를 본다 */
  const WAN=new Map();
  function wanderStep(dt){if(!o.wander||!DW)return;const r=vrect();(o.visitors?o.visitors():[]).forEach(v=>{let w=WAN.get(v.id);
    if(!w){const st=inV(v.x,v.y,r)?{x:v.x,y:v.y}:(pickIn(r)||{x:v.x,y:v.y});w={x:st.x,y:st.y,t:null,wait:Math.random()*2.5,dir:0,moving:false};WAN.set(v.id,w)}
    if(npc==="v"+v.id){w.moving=false;return}
    const out=!inV(w.x,w.y,r);if(out&&(!w.t||!inV(w.t.x,w.t.y,r))){w.t=pickIn(r);w.wait=0}
    if(w.wait>0){w.wait-=dt;w.moving=false;return}
    if(!w.t||!inV(w.t.x,w.t.y,r)){w.t=pickIn(r,w);if(!w.t){w.wait=1;return}}
    let vx=(w.t.x-w.x)*ASP,vy=w.t.y-w.y;const len=Math.hypot(vx,vy);if(len<.005){w.t=null;w.wait=1.5+Math.random()*3;w.moving=false;w.dir=0;return}
    vx/=len;vy/=len;const sp=out?.16:.07,nx=w.x+vx*sp*dt/ASP,ny=w.y+vy*sp*dt;if(walkable(nx,ny)){w.x=nx;w.y=ny;w.moving=true;w.dir=Math.abs(vx)>Math.abs(vy)?(vx<0?1:2):(vy<0?3:0)}else{w.t=null;w.wait=.3}})}
  function people(){const list=[];
    (o.visitors?o.visitors():[]).forEach(v=>{const w=o.wander&&WAN.get(v.id);const x=w?w.x:v.x,y=w?w.y:v.y;list.push({x,y,look:v.look,dir:npc==="v"+v.id?(me.x<x?1:2):(w?w.dir:(v.dir||0)),walk:w&&w.moving,name:v.name,v})});
    if(o.host)list.push({x:HOST.x,y:HOST.y,look:o.host.look,dir:npc==="host"?(me.x<HOST.x?1:2):me.x<HOST.x-.05?1:me.x>HOST.x+.05?2:0,name:o.host.name,host:1});
    (o.npcs?o.npcs():[]).forEach(n=>list.push({x:n.x,y:n.y,look:n.look,dir:npc==="n"+n.id?(me.x<n.x?1:2):0,name:n.name,npc:n}));
    list.push({x:me.x,y:me.y,look:o.look(),dir:me.dir,me:1});return list}
  function frame(now){if(!alive)return;raf=requestAnimationFrame(frame);if(!IMG.bg)return;const Y=o.yard?o.yard():null;NOWATER=!!(Y&&Y.water===0);const BG=(Y&&yardImg(Y))||IMG.bg;const dt=Math.min(.05,(now-(last||now))/1000);last=now;setObst(Y);step(dt);if(Y&&Y.dog)petStep(dt);
    cam();const iw=BG.naturalWidth,ih=BG.naturalHeight;c.drawImage(BG,CX/DW*iw,CY/K*ih,W/DW*iw,H/K*ih,0,0,W,H);
    if(Y){drawFloor(Y.floor|0);drawHouse(Y)}drawSoil();
    const plots=o.plots();const wat=o.watered&&o.watered();
    if(!o.noPlots)PLOTS.forEach((p,i)=>{const [x,y]=P(p.x,p.y);c.fillStyle=wat?"rgba(40,25,15,.32)":"rgba(40,25,15,.14)";c.beginPath();c.ellipse(x,y+K*.004,DW*.028,K*.0075,0,0,Math.PI*2);c.fill()});
    const t=near();
    if(t&&t.ring){const [x,y]=P(t.x,t.ring);c.save();c.strokeStyle="rgba(255,251,242,.95)";c.lineWidth=2*dpr;c.beginPath();c.ellipse(x,y+K*.004,DW*.034,K*.011,0,0,Math.PI*2);c.stroke();c.restore()}
    const items=[];
    PLOTS.forEach((p,i)=>{const f=plots[i];if(f)items.push({y:p.y,d:()=>drawFlower(p,f,i,now)})});
    people().forEach(pp=>items.push({y:pp.y,d:()=>{const [x,y]=P(pp.x,pp.y);const moving=pp.me?me.moving:!!pp.walk;
      /* 걸음: 한 걸음마다 살짝 튀었다 내려앉음(발이 땅에 닿을 때 그림자가 가장 진함), 서 있을 땐 숨쉬듯 아주 작게 */
      const ph=moving?Math.abs(Math.sin(now/130)):0,lift=ph*3*dpr,breathe=moving?0:Math.sin(now/700+pp.x*40)*.006;
      shadow(x,y,1-ph*.18);
      c.save();if(moving){c.translate(x,y);c.rotate(Math.sin(now/130)*.035);c.translate(-x,-y)}
      drawGirl(c,x,y-lift,.082*K*(1+breathe),pp.look,pp.dir,0);c.restore();
      tag(x,y,pp.me?"나":short(pp.name||(pp.host?"마당 주인":"이웃")),!!pp.me);
      if(pp.v&&!pp.v.read){c.fillStyle="#F04452";c.beginPath();c.arc(x+18*dpr,y-.082*K+2*dpr,5*dpr,0,Math.PI*2);c.fill()}}}));
    if(Y)yardItems(Y,now,items);
    items.sort((a,b)=>a.y-b.y).forEach(i=>i.d());
    if(o.unread&&o.unread()){const n=o.unread();const [x,y]=P(MAIL.x,MAIL.y);const up=Math.abs(Math.sin(now/320))*K*.004;c.fillStyle="#F04452";c.beginPath();c.arc(x,y-K*.042-up,11*dpr,0,Math.PI*2);c.fill();c.fillStyle="#fff";c.font=`700 ${12*dpr}px Pretendard, sans-serif`;c.textAlign="center";c.textBaseline="middle";c.fillText(n,x,y-K*.042-up)}
    // 날씨
    const w=o.weather();light(w);
    if(w==="sun"){c.fillStyle="rgba(255,214,120,.07)";c.fillRect(0,0,W,H)}
    else if(w==="cloud"){c.fillStyle="rgba(90,100,120,.10)";c.fillRect(0,0,W,H)}
    else if(w==="gray"){c.fillStyle="rgba(80,90,110,.22)";c.fillRect(0,0,W,H)}
    else if(w==="rain"||w==="storm"){c.fillStyle=w==="storm"?"rgba(40,50,80,.30)":"rgba(60,80,120,.18)";c.fillRect(0,0,W,H);c.strokeStyle="rgba(220,235,255,.55)";c.lineWidth=1.5*dpr;c.beginPath();for(const d of drops){const yy=((d.y+now*.0006*d.s)%1)*H,xx=((d.x+now*.00008)%1)*W;c.moveTo(xx,yy);c.lineTo(xx-W*.006,yy+H*.03)}c.stroke();
      if(w==="storm"&&now%5200<140){c.fillStyle="rgba(255,255,255,.35)";c.fillRect(0,0,W,H)}}
    else if(w==="snow"){c.fillStyle="rgba(200,220,255,.14)";c.fillRect(0,0,W,H);c.fillStyle="rgba(255,255,255,.9)";for(const d of drops){const yy=((d.y+now*.00008*d.s)%1)*H,xx=((d.x+Math.sin(now/1500+d.y*9)*.01)%1+1)%1*W;c.beginPath();c.arc(xx,yy,(1.5+d.s*1.5)*dpr,0,Math.PI*2);c.fill()}}
    bubbles(now);
    tickClock(now);refreshAsk();drawMini()}
  /* 머리 위 말풍선: 이웃이 남긴 말이 번갈아 떴다 사라짐(재혼황후 방식). 한 번에 둘까지, 대화 중인 이웃은 빼기 */
  const BUB=new Map();let bubNext=0;const BUB_T=6500;
  function bubText(pp){return pp.v?pp.v.msg:pp.npc?"":(pp.host&&o.hostBub?o.hostBub():"")}
  /* 말풍선 줄바꿈: 낱말(띄어쓰기) 단위. 한 낱말이 한 줄보다 길 때만 글자 단위로 자름. 4줄 넘으면 …*/
  function bubLines(t,maxW){const out=[];let cur="";const push=l=>{out.push(l)};
    for(const w of String(t).replace(/\s+/g," ").trim().split(" ")){const cand=cur?cur+" "+w:w;if(c.measureText(cand).width<=maxW){cur=cand;continue}
      if(cur)push(cur);cur="";if(c.measureText(w).width<=maxW){cur=w;continue}
      let part="";for(const ch of [...w]){if(c.measureText(part+ch).width>maxW){push(part);part=ch}else part+=ch}cur=part}
    if(cur)push(cur);if(out.length>4){out.length=4;let l=out[3];while(l&&c.measureText(l+"…").width>maxW)l=l.slice(0,-1);out[3]=l+"…"}return out}
  function bubbles(now){const ps=people().filter(pp=>!pp.me&&bubText(pp)),key=pp=>pp.v?"v"+pp.v.id:pp.npc?"n"+pp.npc.id:"host";
    for(const [k,b] of BUB)if(now-b.t0>BUB_T||k===npc||!ps.some(pp=>key(pp)===k))BUB.delete(k);
    if(now>bubNext&&BUB.size<2){const pool=ps.filter(pp=>!BUB.has(key(pp))&&key(pp)!==npc);if(pool.length){const pp=pool[Math.floor(Math.random()*pool.length)];BUB.set(key(pp),{t0:now})}bubNext=now+4500+Math.random()*1500}
    const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
    for(const pp of ps){const b=BUB.get(key(pp));if(!b)continue;const age=now-b.t0,al=reduce?1:Math.max(0,Math.min(1,age/400,(BUB_T-age)/700));if(!al)continue;
      const [x,y]=P(pp.x,pp.y);c.save();c.globalAlpha=al;const fs=12*dpr,lh=18*dpr,pad=8*dpr,maxW=170*dpr;c.font=`400 ${fs}px Pretendard, 'Noto Sans KR', sans-serif`;
      const ls=bubLines(bubText(pp),maxW-pad*2),w=Math.min(maxW,Math.max(...ls.map(l=>c.measureText(l).width))+pad*2),h=ls.length*lh+pad*1.5,
        rise=reduce?0:(1-Math.min(1,age/400))*4*dpr,bot=y-.082*K-6*dpr+rise,bx=Math.max(4*dpr,Math.min(W-w-4*dpr,x-10*dpr)),by=bot-h;
      c.fillStyle="#fff";c.strokeStyle="#191F28";c.lineWidth=1*dpr;c.beginPath();c.roundRect(bx,by,w,h,4*dpr);c.fill();c.stroke();
      const tx=Math.max(bx+8*dpr,Math.min(bx+w-14*dpr,x-2*dpr));c.beginPath();c.moveTo(tx,bot-1.5*dpr);c.lineTo(tx,bot+6*dpr);c.lineTo(tx+7*dpr,bot-1.5*dpr);c.fill();
      c.beginPath();c.moveTo(tx,bot);c.lineTo(tx,bot+6*dpr);c.lineTo(tx+7*dpr,bot);c.stroke();
      c.fillStyle="#191F28";c.textAlign="left";c.textBaseline="middle";ls.forEach((l,i)=>c.fillText(l,bx+pad,by+pad*.75+lh*i+lh/2));c.restore()}}
  const held=new Set();const KD={ArrowUp:3,KeyW:3,ArrowDown:0,KeyS:0,ArrowLeft:1,KeyA:1,ArrowRight:2,KeyD:2};
  function step(dt){wanderStep(dt);let vx=0,vy=0;if(held.size){for(const k of held){const d=KD[k];if(d===0)vy+=1;else if(d===3)vy-=1;else if(d===1)vx-=1;else vx+=1}me.target=null}
    else if(me.target){vx=(me.target.x-me.x)*ASP;vy=me.target.y-me.y;if(Math.hypot(vx,vy)<.006)me.target=null}
    if(goTalk&&!me.target&&!held.size){const pp=goTalk;goTalk=null;if(Math.hypot((me.x-pp.x)*ASP,me.y-pp.y)<.12)talkTo(pp)}
    const len=Math.hypot(vx,vy);me.moving=len>1e-4&&(held.size>0||me.target!==null);if(!me.moving)return;vx/=len;vy/=len;
    const nx=me.x+vx*.2*dt/ASP,ny=me.y+vy*.2*dt;if(walkable(nx,ny)){me.x=nx;me.y=ny}else if(walkable(nx,me.y))me.x=nx;else if(walkable(me.x,ny))me.y=ny;else me.target=null;
    me.dir=Math.abs(vx)>Math.abs(vy)?(vx<0?1:2):(vy<0?3:0);moved=true;if(talkOpen)closeTalk();if(o.hint&&!o.hint.hidden)o.hint.hidden=true}
  const kd=e=>{if(document.querySelector(".dim")||/INPUT|TEXTAREA/.test(document.activeElement&&document.activeElement.tagName))return;if(KD[e.code]!==undefined){held.add(e.code);e.preventDefault()}else if(e.code==="Escape"&&talkOpen){closeTalk()}else if(!talkOpen&&(e.code==="Space"||e.code==="Enter")){if(near()){askedKey=null;moved=true;e.preventDefault()}}};
  const ku=e=>held.delete(e.code);
  let drag=false;const toW=e=>{const r=cv.getBoundingClientRect();return [((e.clientX-r.left)*dpr+CX)/DW,((e.clientY-r.top)*dpr+CY)/K]};
  const pm=e=>{if(!drag)return;const [x,y]=toW(e);me.target={x,y:Math.max(.54,Math.min(.96,y))}};const pu=()=>{drag=false};
  const pd=e=>{if(talkOpen)closeTalk();drag=true;const [x,y]=toW(e);
    for(const pp of people()){if(pp.me)continue;if(Math.abs(x-pp.x)<.05&&y<pp.y+.01&&y>pp.y-.09){if(pp.v&&o.onVisitor){drag=false;o.onVisitor(pp.v);return}if(pp.npc||(pp.host&&o.hostTalk)||pp.v||(pp.host&&o.hostSay)){drag=false;const side=me.x<pp.x?-1:1;goTalk={key:pp.v?"v"+pp.v.id:pp.npc?"n"+pp.npc.id:"host",x:pp.x,y:pp.y,v:pp.v,name:pp.v?pp.v.from:pp.name,text:pp.v?pp.v.msg:o.hostSay?o.hostSay():"",fn:pp.npc?pp.npc.talk:pp.host&&o.hostTalk?o.hostTalk:null};const others=people().filter(q=>!q.me&&q!==pp),free=(x,y)=>walkable(x,y)&&others.every(q=>Math.abs(q.x-x)>.11||Math.abs(q.y-y)>.045);const spot=[[side*.12,.006],[-side*.12,.006],[0,.06],[side*.12,.05],[-side*.12,.05]].map(([dx,dy])=>({x:pp.x+dx,y:Math.max(.54,Math.min(.96,pp.y+dy))})).find(q=>free(q.x,q.y))||{x:pp.x,y:Math.min(.96,pp.y+.06)};me.target=spot;if(Math.hypot((me.x-spot.x)*ASP,me.y-spot.y)<.01)me.target=null;return}}}
    let tx=x,ty=y;for(const t of o.targets()){if(t.hit&&Math.abs(x-t.x)<t.hit&&Math.abs(y-(t.ring||t.y))<.025){tx=t.ax!=null?t.ax:t.x;ty=t.ay!=null?t.ay:t.y;askedKey=null;break}}
    me.target={x:tx,y:Math.max(.54,Math.min(.96,ty))}};
  resize();const ro=new ResizeObserver(resize);ro.observe(cv);
  addEventListener("keydown",kd);addEventListener("keyup",ku);cv.addEventListener("pointerdown",pd);cv.addEventListener("pointermove",pm);addEventListener("pointerup",pu);
  loadAll().then(()=>{if(alive)raf=requestAnimationFrame(frame)}).catch(()=>{toast("섬 그림을 불러오지 못했어요. 새로고침해 주세요")});
  return {say,stop(){alive=false;cancelAnimationFrame(raf);ro.disconnect();removeEventListener("keydown",kd);removeEventListener("keyup",ku);removeEventListener("pointerup",pu)},me,walkTo(x,y){if(talkOpen)closeTalk();askedKey=null;moved=true;me.target={x,y}}}}

/* ---------- 시트 ---------- */
function sheet(html,label){document.querySelectorAll(".dim").forEach(d=>d.remove());const d=document.createElement("div");d.className="dim";d.onclick=e=>{if(e.target===d)d.remove()};d.innerHTML=`<div class="sheet" role="dialog" aria-label="${label}">${html}</div>`;document.body.appendChild(d);return d}
const closeSheet=()=>document.querySelectorAll(".dim").forEach(d=>d.remove());

/* 마음 날씨 (G2) */
let WSEL=null;
function weatherSheet(){const r=dayRec(todayKey());WSEL=r.w;
  const d=sheet(`<h2 class="h2">오늘 마음 날씨</h2><p class="cap">지금 마음에 가까운 날씨를 골라요. 짝꿍과 이웃에게는 날씨 그림만 보여요.</p>
  <div class="wea gw6">${WEA.map(([k,n])=>`<button class="${WSEL===k?"on":""}" data-w="${k}" aria-label="${n}">${wIcon(k)}<span>${n}</span></button>`).join("")}</div>
  <div class="btns2"><button class="btn btn-p" id="wMore" ${WSEL?"":"disabled"}>마음도 남기기</button><button class="btn btn-s" id="wOnly" ${WSEL?"":"disabled"}>날씨만 남기고 끝내기</button></div>`,"오늘 마음 날씨");
  d.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{WSEL=b.dataset.w;d.querySelectorAll("[data-w]").forEach(x=>x.classList.toggle("on",x===b));d.querySelector("#wMore").disabled=false;d.querySelector("#wOnly").disabled=false});
  const save=()=>{const s=CS();const k=todayKey();const r=s.days[k]||{t:{},w:null,sym:[]};r.w=WSEL;s.days[k]=r;CSsave(s)};
  d.querySelector("#wOnly").onclick=()=>{save();closeSheet();toast("마음 날씨를 남겼어요");route()};
  d.querySelector("#wMore").onclick=()=>{save();closeSheet();go("mood")}}


/* 꽃 심기 */
function fThumb(k){return `<canvas class="fth" data-fk="${k}" width="96" height="96"></canvas>`}
function paintThumbs(root){loadAll().then(()=>{root.querySelectorAll("canvas[data-fk]").forEach(cv=>{const k=cv.dataset.fk;let src,w,h;if(k.startsWith("i:")){const cell=IMG.props.cells[0][+k.slice(2)];src=cell.canvas;w=cell.w;h=cell.h}else{src=IMG.f[k];if(!src)return;w=src.width;h=src.height}const x=cv.getContext("2d");x.clearRect(0,0,96,96);const s=Math.min(88/w,88/h);x.drawImage(src,(96-w*s)/2,(96-h*s)/2,w*s,h*s)})})}
function plantSheet(i,cur){const {g}=GS();const tried=new Set(g.tried||[]);
  const d=sheet(`<h2 class="h2">${cur?"다른 꽃으로 바꾸기":"어떤 꽃을 심을까요"}</h2><p class="cap">꽃 ${FLOWERS.length}종 중 ${tried.size}종을 심어 봤어요.</p>
  <div class="fgrid">${FLOWERS.map(([k,n])=>`<button data-k="${k}" class="${cur===k?"on":""}">${fThumb(k)}<span>${n}</span>${tried.has(k)?"":`<i class="newdot" aria-label="아직 안 심어 봄"></i>`}</button>`).join("")}</div>`,"꽃 고르기");
  paintThumbs(d);
  d.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{closeSheet();doPlant(i,b.dataset.k)})}
function pullPlot(i){const {s,g}=GS();delete g.plots[i];gSave(s);pairPush();toast("꽃을 옮겨 심을 자리를 비웠어요")}

/* 이웃 고르기 (V2) */
function matchNb(crit,exclude){const r=dayRec(todayKey());let pool=NB.filter(n=>n.id!==exclude&&crit.every(k=>k==="w"?n.w===r.w:n.c[k]));let other=false;if(!pool.length){pool=NBX.filter(n=>n.id!==exclude);other=true}return {n:pool[Math.floor(Math.random()*pool.length)],other}}
function critSheet(){const {g}=GS();let sel=new Set(g.crit||[]);
  const d=sheet(`<h2 class="h2">누구네 마당에 놀러 갈까요</h2><p class="cap">여러 기준을 함께 고를 수 있어요. 맞는 마당 중 한 곳으로 가요.</p>
  <div class="chips">${CRIT.map(([k,n])=>`<button class="fchip ${sel.has(k)?"on":""}" data-c="${k}">${n}</button>`).join("")}</div>
  <div class="btns2"><button class="btn btn-p" id="cGo">놀러 가기</button></div>`,"이웃 마당 고르기");
  d.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{const k=b.dataset.c;sel.has(k)?sel.delete(k):sel.add(k);b.classList.toggle("on",sel.has(k))});
  d.querySelector("#cGo").onclick=()=>{const {s,g}=GS();g.crit=[...sel];gSave(s);const m=matchNb(g.crit);closeSheet();if(m.other)toast("기준에 맞는 이웃이 없어 다른 마을에서 찾았어요");go("nbg-"+m.n.id)}}

/* 방명록 쓰기 (참고: 캐릭터 → 방명록 작성) */
const PHRASES=["오늘도 잘 버텼어요","같이 기다릴게요","푹 쉬어요","따뜻한 하루 보내요","응원해요"];
function writeSheet(nid){const {g}=GS();const n=nbOf(nid);
  if(!g.look){const d=sheet(`<h2 class="h2">캐릭터를 먼저 만들어요</h2><p class="cap">방명록에는 내 캐릭터가 함께 남아요.</p><div class="btns2"><button class="btn btn-p" id="mk">캐릭터 만들기</button></div>`,"캐릭터 만들기");d.querySelector("#mk").onclick=()=>{closeSheet();AFTER="nbg-"+nid;go("avatar")};return}
  const prev=(g.sent||{})[nid];
  const d=sheet(`<h2 class="h2">방명록 남기기</h2><p class="cap">${n.name}님에게 남겨요. 남긴 글은 ${n.name}님만 볼 수 있어요.</p>
  <div class="wprev"><canvas id="wpc" width="160" height="160"></canvas></div>
  <div class="chips">${PHRASES.map(p=>`<button class="fchip" data-p="${p}">${p}</button>`).join("")}</div>
  <div class="tawrap"><textarea id="wmsg" class="ta" rows="2" maxlength="40" placeholder="이웃에게 한마디를 남겨요">${prev?prev.msg:""}</textarea><span class="cap cnt" id="wcnt">0/40</span></div>
  <div class="btns2"><button class="btn btn-p" id="wSend">남기기</button></div>`,"방명록 남기기");
  const pc=d.querySelector("#wpc"),x=pc.getContext("2d");x.clearRect(0,0,160,160);drawGirl(x,80,150,140,g.look,0,0);
  const ta=d.querySelector("#wmsg"),cnt=d.querySelector("#wcnt"),btn=d.querySelector("#wSend");const upd=()=>{cnt.textContent=`${[...ta.value].length}/40`;btn.disabled=!ta.value.trim()};upd();ta.oninput=upd;
  d.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{ta.value=b.dataset.p;upd()});
  btn.onclick=()=>{const {s,g}=GS();g.sent=g.sent||{};g.sent[nid]={msg:ta.value.trim(),t:Date.now(),name:n.name};gSave(s);closeSheet();toast("방명록을 남겼어요");route()}}

const HI={chev:"m8.25 4.5 7.5 7.5-7.5 7.5",phone:"M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3",photo:"M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5z",
 mail:"M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75",
 puzzle:"M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 01-.657.643 48.39 48.39 0 01-4.163-.3c.186 1.613.293 3.25.315 4.907a.656.656 0 01-.658.663v0c-.355 0-.676-.186-.959-.401a1.647 1.647 0 00-1.003-.349c-1.036 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401v0c.31 0 .555.26.532.57a48.039 48.039 0 01-.642 5.056c1.518.19 3.058.309 4.616.354a.64.64 0 00.657-.643v0c0-.355-.186-.676-.401-.959a1.647 1.647 0 01-.349-1.003c0-1.035 1.008-1.875 2.25-1.875 1.243 0 2.25.84 2.25 1.875 0 .369-.128.713-.349 1.003-.215.283-.4.604-.4.959v0c0 .333.277.599.61.58a48.1 48.1 0 005.427-.63 48.05 48.05 0 00.582-4.717.532.532 0 00-.533-.57v0c-.355 0-.676.186-.959.401-.29.221-.634.349-1.003.349-1.035 0-1.875-1.007-1.875-2.25s.84-2.25 1.875-2.25c.37 0 .713.128 1.003.349.283.215.604.401.96.401v0a.656.656 0 00.658-.663 48.422 48.422 0 00-.37-5.36c-1.886.342-3.81.574-5.766.689a.578.578 0 01-.61-.58v0z",
 group:"M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z",
 back:"M15.75 19.5L8.25 12l7.5-7.5",
 next:"M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3",
 drop:"M12 3.5c3.2 4.2 6 7.6 6 11a6 6 0 01-12 0c0-3.4 2.8-6.8 6-11z"};
const hi=k=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${HI[k]}"/></svg>`;
const hb=(id,icon,label,on,badge)=>`<button class="hb" id="${id}" onclick="${on}"${label?"":` aria-label="뒤로"`}><i>${icon}${badge?`<b class="hbadge">${badge}</b>`:""}</i>${label?`<span>${label}</span>`:""}</button>`;
function fullShell(inner){app.innerHTML=`<div class="gfull" id="gfull"><canvas id="isle"></canvas>${inner}</div>`;document.body.classList.add("gmode");
  const fit=()=>{const g=$("#gfull");if(!g)return;const tb=document.getElementById("tabbar");const h=tb&&tb.style.display!=="none"?tb.offsetHeight:0;g.style.bottom=h+"px"};fit();requestAnimationFrame(fit)}

/* 마을 · 마음 놀이 시트 */
function villageSheet(){const {g}=GS();
  const d=sheet(`<h2 class="h2">${VNAME}</h2><p class="cap">나처럼 이식 ${ME.day}일째인 이웃 ${NB.length}명이 사는 마을이에요. 다른 마을 이웃은 아래에서 기준을 골라 찾아가요.</p>
  <div class="nbs">${NB.map(x=>`<button onclick="go('nbg-${x.id}')"><canvas data-nb="${x.id}" width="96" height="104"></canvas><span>${x.name}</span></button>`).join("")}</div>
  <div class="btns2"><button class="btn btn-p" onclick="GD.crit()">다른 마을 놀러 가기</button></div>
`,"마을");
  d.querySelectorAll("canvas[data-nb]").forEach(cv=>drawGirl(cv.getContext("2d"),48,100,92,nbOf(cv.dataset.nb).look,0,0))}
function mindSheet(){sheet(`<h2 class="h2">마음 놀이</h2><p class="cap">기다리는 시간에 가볍게 해 봐요.</p>
  <button class="s-item" onclick="go('tests')"><span class="s-ic"><svg viewBox="0 0 40 40">${CICON.star}</svg></span><span class="tx"><span class="h3">마음 테스트</span><span class="cap">스티커 ${tCount()} / 10장</span></span></button>
  <button class="s-item" onclick="go('games')"><span class="s-ic"><svg viewBox="0 0 40 40">${CICON.clover}</svg></span><span class="tx"><span class="h3">놀이하기</span><span class="cap">놀이 ${gCount()} / ${(window.GORDER||[]).length}개</span></span></button>`,"마음 놀이")}

/* ---------- 콩이(마당에서 나와 이야기하는 NPC) · 오늘 할 일 · 선배들이 보낸 편지 ---------- */
const SENIOR={id:"senior",name:"콩이",look:randomLook(777),x:VSLOT[5][0],y:VSLOT[5][1]};
const SAYS=["꽃이 잘 자라고 있네요.","오늘도 여기까지 온 거, 잘한 거예요.","궁금한 게 있으면 저를 눌러 말 걸어요.","물 한 번 주고 가면 꽃이 좋아해요."];
const QUESTS=[["plant","꽃 한 송이 심기",g=>Object.values(g.plots).some(f=>f.d===todayKey())],["read","방명록 읽기",g=>!g.gb.some(v=>!v.read)],["water","이웃 마당에 물 주기",g=>Object.keys(g.water||{}).some(k=>k.startsWith("nb")&&k.endsWith(todayKey()))]];
const qDone=id=>QUESTS.find(q=>q[0]===id)[2](GS().g);
const qNext=()=>{const {g}=GS();return QUESTS.find(q=>!q[2](g))};
/* 할 일을 막 끝냈을 때만 콩이가 다음 할 일을 알려 준다 */
function afterQuest(id,was){if(was||!qDone(id)||!SC)return;const n=qNext();
  SC.say({who:SENIOR.name,key:"n"+SENIOR.id,text:n?`잘했어요. 다음은 <em class="g">${n[1]}</em>예요.`:`오늘 할 일을 다 했어요. 오늘도 정말 수고 많았어요.`})}
function seniorTalk(){const S=SC;if(!S)return;const W=SENIOR.name,K="n"+SENIOR.id;
  const quest=()=>{const n=qNext();S.say({who:W,key:K,text:n?`오늘 해 볼 일은 <em class="g">${n[1]}</em>예요. 같이 해 볼래요?`:`오늘 할 일은 다 했네요. 오늘은 마당에서 천천히 쉬어요.`,
    ch:n?[{t:"좋아요",fn:()=>doQuest(n[0])},{t:"다음에 할게요",q:1}]:[{t:"고마워요",q:1}]})};
  S.say({who:W,key:K,text:"왔어요? 오늘 마음은 좀 어때요?",ch:[
    {t:"조금 불안해요",fn:()=>S.say({who:W,key:K,text:"그 마음, 자연스러운 거예요. 저도 이맘때는 하루가 참 길었어요. 불안한 날엔 작은 일 하나만 해 봐요.",next:quest})},
    {t:"그럭저럭 괜찮아요",fn:()=>S.say({who:W,key:K,text:"다행이에요. 괜찮은 날은 그대로 누려도 돼요.",next:quest})},
    {t:"많이 지쳤어요",fn:()=>S.say({who:W,key:K,text:"여기까지 오느라 정말 애썼어요. 오늘은 쉬어 가도 괜찮아요.",next:quest})}]})}
function doQuest(id){const {g}=GS();
  if(id==="plant"){const i=PLOTS.findIndex((_,k)=>!g.plots[k]);const p=PLOTS[i<0?0:i];if(i<0){SC.say({who:SENIOR.name,key:"n"+SENIOR.id,text:"꽃밭이 가득 찼네요. 꽃 하나를 다른 꽃으로 바꿔 심어 봐요.",next:()=>SC.walkTo(p.x,p.y+.004)})}else SC.walkTo(p.x,p.y+.004)}
  else if(id==="read")SC.walkTo(MAIL.x+.02,.545);
  else{const n=NB.find(x=>!(g.water||{})["nb"+x.id+todayKey()])||NB[0];SC.say({who:SENIOR.name,key:"n"+SENIOR.id,text:`<em class="b">${esc(n.name)}</em>님 마당에 놀러 가 봐요. 꽃밭에서 물을 줄 수 있어요.`,next:()=>go("nbg-"+n.id)})}}
/* 꽃 자라기: 물을 GROW번 주면 다 자란 모습. 물은 하루 한 번(꽃밭 전체) */
const GROW=3,WSC=[.42,.6,.8,1];
const wOf=f=>f.w!=null?Math.min(GROW,f.w):(f.d===todayKey()?0:GROW);
function doPlant(i,k){const was=qDone("plant");const {s,g}=GS();g.plots[i]={k,d:todayKey(),w:0};g.tried=[...new Set([...(g.tried||[]),k])];gSave(s);pairPush();const nm=fName(k);
  if(SC)SC.say({who:"꽃밭",text:`<em class="g">${esc(nm)}</em>${josa(nm,"를","을")} 심었어요. 내일 오면 조금 더 자라 있을 거예요.`,next:()=>afterQuest("plant",was)});else toast(`${nm}${josa(nm,"를","을")} 심었어요`)}
function readGb(){const {g}=GS();const was=qDone("read");const list=g.gb.slice().sort((a,b)=>(a.read?1:0)-(b.read?1:0)).slice(0,5);
  const step=i=>{if(i>=list.length)return SC.say({who:"우편함",text:"방명록을 다 읽었어요. 이웃 이름을 누르면 그 마당에 답방을 갈 수 있어요.",next:()=>afterQuest("read",was)});
    const v=list[i];const {s,g}=GS();const x=g.gb.find(y=>y.id===v.id);if(x&&!x.read){x.read=1;gSave(s);syncBadge()}
    SC.say({who:v.from,text:esc(v.msg),next:()=>step(i+1)})};
  if(!list.length)return SC.say({who:"우편함",text:"아직 도착한 방명록이 없어요."});step(0)}
function syncBadge(){const n=GS().g.gb.filter(v=>!v.read).length;document.querySelectorAll("#hGb .hbadge").forEach(b=>{if(n)b.textContent=n;else b.remove()})}
/* 선배 편지: 실제 선배 한 사람씩, 시험관 과정에서 마음이 흔들리기 쉬운 날에 한 통씩(한 번만) 도착.
   날짜는 여정의 과정과 같은 기준: at = 배아 이식일 기준 며칠(test = 임신 확인 피검사 날 기준). 마당을 처음 연 날 전에 지난 편지는 오지 않음 */
const LETTERS=[
 {id:"l1",at:-17,from:"해솔",when:"과배란 주사 시작하는 날",body:["오늘부터 주사를 시작하죠. 저는 첫 주사를 놓기 전에 한참을 망설였어요. 정해진 시간을 맞추느라 알람을 몇 개씩 맞춰 두기도 했고요.","주사가 무섭거나 귀찮게 느껴지는 건 이상한 게 아니에요. 몸이 붓고 예민해지는 날엔 마음도 같이 흔들려요. 그런 날은 잘 해내고 있다는 증거예요.","힘든 날엔 오늘 맞은 주사 하나만 세어 봐요. 하나씩 지나가면 돼요."]},
 {id:"l2",at:-5,from:"다온",when:"난자 채취하는 날",body:["오늘 채취하는 날이죠. 금식하고 병원에 가는 길이 괜히 길게 느껴졌던 게 생각나요.","몇 개가 나왔는지에 마음이 오래 머물 수 있어요. 숫자는 오늘 하루의 일부일 뿐이에요. 여기까지 몸과 마음을 맞춰 온 것만으로도 큰일을 해냈어요.","오늘은 아무것도 하지 말고 푹 쉬어요. 따뜻한 걸 먹고 일찍 자요."]},
 {id:"l3",at:0,from:"보리",when:"배아 이식하는 날",body:["이식을 마친 날이네요. 저는 집에 오는 내내 조심스럽게 걸었어요. 기침 한 번에도 괜히 마음이 쓰였고요.","오늘부터 기다리는 시간이 시작돼요. 작은 느낌 하나에 기대했다가 실망했다가를 반복하게 될 거예요. 그 마음이 오르내리는 건 너무 자연스러운 일이에요.","무리하지 말고, 할 수 있는 만큼만 평소처럼 지내요. 그거면 충분해요."]},
 {id:"l4",test:-1,from:"연두",when:"1차 임신 피검사 전날",body:["내일이 피검사 날이죠. 저도 그 전날 밤엔 잠이 잘 안 왔어요. 몸에서 느껴지는 작은 변화마다 의미를 붙여 보다가, 아무 의미 없을 거라고 마음을 접었다가를 몇 번이고 되풀이했어요.","지금 드는 마음이 어떤 것이든 다 괜찮아요. 기대해도 되고, 무서워해도 돼요. 내일 결과가 지금까지 당신이 얼마나 애썼는지를 말해 주지는 않아요. 여기까지 온 것만으로 충분히 잘해 왔어요.","오늘 밤은 따뜻한 물 한 잔 마시고 일찍 누워 봐요. 마당에 꽃 한 송이 심어 두고 자도 좋고요."]},
 {id:"l5",test:0,from:"마루",when:"1차 임신 피검사 날",body:["검사실 앞에서 기다리던 시간이 생각나요. 피 뽑는 건 금방인데, 결과 연락을 기다리는 몇 시간은 하루보다 길었어요.","휴대폰을 자꾸 보게 되는 건 당연해요. 할 수 있다면 잠깐 걷거나, 편한 사람에게 아무 이야기나 걸어 봐요.","결과가 어떻든, 오늘 하루를 버틴 당신에게 먼저 수고했다고 말해 주고 싶어요."]},
 {id:"l6",test:3,from:"하람",when:"결과를 듣고 며칠 뒤",body:["결과를 듣고 며칠이 지났을 거예요. 기쁜 마음이든, 아직 실감이 안 나는 마음이든, 많이 아픈 마음이든 지금 그대로 괜찮아요.","저는 결과를 들은 날보다 그다음 며칠이 더 힘들었어요. 괜찮은 척하느라 지쳤거든요. 마음이 무거운 날엔 무거운 대로 하루를 보내도 돼요.","다음 진료 때 궁금한 게 생기면 적어 두세요. 물어보고 싶은 건 다 물어봐도 괜찮아요."]}];
const D0=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const LDATE=L=>{const d=D0();d.setDate(d.getDate()+(L.test!=null?ME.toTest+L.test:-ME.day+L.at));return d};
const lSince=()=>{const {s,g}=GS();if(!g.since){g.since=todayKey();gSave(s)}const [y,m,d]=g.since.split("-").map(Number);return new Date(y,m-1,d)};
const lGot=()=>{const t=D0(),f=lSince();return LETTERS.filter(L=>{const d=LDATE(L);return d<=t&&d>=f})};
const lUnread=()=>{const r=GS().g.lread||{};return lGot().find(L=>!r[L.id])};
function showLetter(id,first){const L=LETTERS.find(x=>x.id===id)||lGot()[0];if(!L)return;document.querySelectorAll(".dim").forEach(d=>d.remove());const d=document.createElement("div");d.className="dim center ldim";
  d.innerHTML=`<div class="gletter" role="dialog" aria-modal="true" aria-labelledby="lTo"><div class="gl-paper"><p class="gl-to" id="lTo">${esc(myNick())}님에게</p>${L.body.map(t=>`<p>${t}</p>`).join("")}<p class="gl-from">먼저 이 길을 걸어 본<br>${L.from} 선배가</p></div><button class="btn btn-p" id="lOk">${first?"마당 둘러보기":"닫기"}</button></div>`;
  document.body.appendChild(d);const close=()=>{d.remove();removeEventListener("keydown",esk);if(first){const {s,g}=GS();const was=Object.keys(g.lread||{}).length;g.lread={...(g.lread||{}),[L.id]:Date.now()};g.letter=1;gSave(s);if(!was&&SC)SC.say({who:SENIOR.name,key:"n"+SENIOR.id,text:"어서 와요. 저는 이 마당에서 같이 지내요. 이야기하고 싶으면 저를 눌러 말 걸어요."})}};
  const esk=e=>{if(e.key==="Escape")close()};addEventListener("keydown",esk);d.querySelector("#lOk").onclick=close;setTimeout(()=>d.querySelector("#lOk").focus({preventScroll:true}),30)}

/* ---------- 화면: 마당 홈 (전체 화면) ---------- */
const TALK=`<div class="talk" id="talk" hidden><div class="talk-ch" role="group" aria-label="고르기"></div><div class="talk-box" role="dialog" aria-live="polite"><span class="talk-tag"></span><p class="talk-q"></p></div></div>`;
const CLOCK=`<span id="clk" aria-label="지금 시각"></span>`;
const near0=(list,from)=>list.slice().sort((a,b)=>dist(from,a)-dist(from,b))[0];
function gardenPage(){seedPast();const {g}=GS();for(const k in g.plots)if(+k>=PLOTS.length)delete g.plots[k];const r=dayRec(todayKey());const unread=g.gb.filter(v=>!v.read).length;
  const empty=PLOTS.map((p,i)=>({...p,i})).filter(p=>!g.plots[p.i]);const done=TASKS.filter(x=>r.t[x[0]]).length;
  fullShell(`<div class="hud-col r one">
    ${hb("hW",r.w?wIcon(r.w):AI("sun"),"마음 날씨","GD.weather()")}
    ${hb("hGb",AI("gbook"),"방명록","go('gbook')",unread||"")}
    ${hb("hAv",`<canvas id="myav" width="88" height="88"></canvas>`,"캐릭터","go('avatar')")}
    ${hb("hTest",AI("star"),"테스트","go('tests')")}
    ${hb("hPlay",AI("mind"),"놀이","go('games')")}
    ${hb("hVil",AI("village"),"마을","GD.village()")}
    ${hb("hDeco",AI("deco"),"꾸미기","GD.yard()")}
  </div>
  ${TALK}`);
  drawGirl($("#myav").getContext("2d"),44,96,92,myLook(g),0,0);paintThumbs(app);
  
  /* 내 꽃밭 물 주기: 하루 한 번, 물 준 날은 흙이 촉촉하게 진해짐 */
  const myWd=()=>!!(GS().g.water||{})["me"+todayKey()];
  const myWater=()=>{const {s,g}=GS();g.water=g.water||{};g.water["me"+todayKey()]=1;let grew=0,full=0;Object.values(g.plots).forEach(f=>{const w=wOf(f);if(w<GROW){f.w=w+1;grew++;if(f.w===GROW)full++}else f.w=GROW});gSave(s);pairPush();
    SC.say({who:"꽃밭",text:full?`물을 주니 꽃이 <em class="g">활짝</em> 피었어요.`:grew?`물을 주니 꽃이 쑥 자랐어요. 내일 또 물을 주면 더 자라요.`:`꽃이 모두 활짝 피어 있어요. 물을 주니 더 싱그러워요.`})};
  const vis=()=>{const {g}=GS();return g.gb.slice(0,VSLOT.length-1).map((v,i)=>{const n=nbByFrom(v.from);return {...v,look:n?n.look:v.look,x:VSLOT[i][0],y:VSLOT[i][1],name:n?n.name:v.from}}).concat(mates())};
  SC=scene($("#isle"),{wander:1,yard:()=>myYard(GS().g),talk:$("#talk"),root:$("#gfull"),clock:$("#clk"),look:()=>myLook(GS().g),weather:()=>dayRec(todayKey()).w,
    plots:()=>{const {g}=GS();const o={};Object.entries(g.plots).forEach(([i,f])=>{const w=wOf(f);o[i]={k:f.k,small:w===0,sc:WSC[w]}});return o},
    watered:()=>!!(GS().g.water||{})["me"+todayKey()],unread:()=>GS().g.gb.filter(v=>!v.read).length,visitors:vis,
    npcs:()=>[{...SENIOR,say:()=>SAYS[Math.floor(Date.now()/9000)%SAYS.length],talk:seniorTalk}],
    onVisitor:v=>{if(v.mate)return;const {s,g}=GS();const x=g.gb.find(y=>y.id===v.id);if(x&&!x.read){x.read=1;gSave(s);syncBadge()}const n=nbByFrom(v.from);visitorSheet(v,n)},
    targets:()=>{const {g}=GS();const t=PLOTS.map((p,i)=>{const f=g.plots[i];const nm=f&&fName(f.k);return {key:"p"+i+(f?f.k:""),place:"꽃밭",x:p.x,y:p.y+.004,ring:p.y,r:.03,hit:.035,
        q:()=>{if(!f)return `<em class="g">빈 자리</em>예요. 어떤 꽃을 심을까요?`;const w=wOf(GS().g.plots[i]||f),st=w>=GROW?`<em>${nm}</em>${josa(nm,"가","이")} 활짝 피었어요.`:`<em>${nm}</em>${josa(nm,"가","이")} 자라고 있어요. 물을 ${GROW-w}번 더 주면 활짝 펴요.`;return st+(myWd()?` 오늘은 <em class="b">물</em>을 줬어요.`:w<GROW?` <em class="b">물</em>을 줄까요?`:"")},
        ch:()=>{if(f)return (myWd()?[]:[{t:"물 주기",fn:myWater}]).concat([{t:"다른 꽃으로 바꾸기",fn:()=>plantSheet(i,f.k)},{t:"꽃 비우기",fn:()=>pullPlot(i)}]);const {g}=GS();const tried=new Set(g.tried||[]);const pick=FLOWERS.filter(x=>!tried.has(x[0])).concat(FLOWERS.filter(x=>tried.has(x[0])));const o=(i*5+new Date().getDate())%Math.max(1,pick.length-3);
          return pick.slice(o,o+3).map(([k,n])=>({t:n,fn:()=>doPlant(i,k)})).concat([{t:"다른 꽃 고르기",fn:()=>plantSheet(i)}])}}});
      t.push({key:"mail",place:"우편함",x:MAIL.x,y:MAIL.y+.02,r:.06,hit:.04,ax:MAIL.x+.02,ay:.545,
        q:()=>{const n=GS().g.gb.filter(v=>!v.read).length;return n?`<em>새 방명록 ${n}개</em>가 와 있어요. 읽어 볼까요?`:`이웃이 남긴 <em class="b">방명록</em>이 들어 있어요.`},ch:()=>[{t:"하나씩 읽기",fn:readGb},{t:"방명록 전체 보기",fn:()=>go("gbook")}]});
      return t}});
  pairSub();const nl=lUnread();if(nl)setTimeout(()=>{if(document.getElementById("hGb")&&!document.querySelector(".dim"))showLetter(nl.id,1)},400)}

/* ---------- 화면: 이웃 마당 (V3, 전체 화면) ---------- */
function nbPage2(id){const n=nbOf(id);if(!n)return go("");const wk="nb"+id+todayKey();
  const wd=()=>!!(GS().g.water||{})[wk];const sent=()=>!!(GS().g.sent||{})[id];
  fullShell(`<div class="hud-top"><div class="hud-row">${hb("nBack",hi("back"),"","history.length>1?history.back():go('')")}<div class="ac-plate"><b>${n.name}</b></div></div>
    <div class="hud-row">${hb("nW",wIcon(n.w),wName(n.w),"")}</div></div>
  <div class="hud-col r">
    ${hb("nWater",AI("water"),wd()?"물 줬어요":"물 주기","")}
    ${hb("nWrite",AI("gbook"),sent()?"방명록 고치기":"방명록","GD.write('"+id+"')")}
    ${hb("nNext",AI("gate"),"다른 마당","GD.next('"+id+"')")}
  </div>
  ${TALK}`);
  const water=()=>{const {s,g}=GS();g.water=g.water||{};if(g.water[wk])return;g.water[wk]=1;gSave(s);toast(`${n.name}님 마당에 물을 줬어요`);const b=$("#nWater");if(b){b.querySelector("span").textContent="물 줬어요";b.disabled=true}};
  const waterTalk=()=>{const was=qDone("water");water();SC.say({who:n.name,key:"host",text:"고마워요. 꽃이 반짝반짝해졌어요.",next:()=>afterQuest("water",was)})};
  const mailTalk=()=>{const {g}=GS();if(!g.look)return writeSheet(id);
    SC.say({who:"우편함",text:`${esc(n.name)}님에게 남길 말을 골라요. 남긴 글은 ${esc(n.name)}님만 볼 수 있어요.`,ch:PHRASES.slice(0,3).map(p=>({t:p,fn:()=>{const {s,g}=GS();g.sent=g.sent||{};g.sent[id]={msg:p,t:Date.now(),name:n.name};gSave(s);const b=$("#nWrite span");if(b)b.textContent="방명록 고치기";
      SC.say({who:n.name,key:"host",text:`'${p}' 고마워요. 덕분에 힘이 나요.`})}})).concat([{t:"직접 쓰기",fn:()=>writeSheet(id)},{t:"그만두기",q:1}])})};
  $("#nWater").onclick=()=>{if(!wd())waterTalk()};if(wd())$("#nWater").disabled=true;
  SC=scene($("#isle"),{yard:()=>n.yard,talk:$("#talk"),root:$("#gfull"),clock:$("#clk"),look:()=>myLook(GS().g),weather:()=>n.w,
    plots:()=>n.plots,watered:wd,host:{look:n.look,name:n.name},hostSay:()=>"놀러 와 줘서 고마워요.",
    hostTalk:()=>SC.say({who:n.name,key:"host",text:"놀러 와 줘서 고마워요. 천천히 둘러보고 가요.",ch:(wd()?[]:[{t:"꽃에 물 줄게요",fn:waterTalk}]).concat([{t:sent()?"방명록 고칠게요":"방명록 남길게요",fn:mailTalk},{t:"잘 있어요",q:1}])}),
    visitors:()=>{const v=(GS().g.sent||{})[id];return v?[{id:"me",from:"내가 남긴 방명록",msg:v.msg,look:myLook(GS().g),x:VSLOT[0][0],y:VSLOT[0][1],read:1}]:[]},
    targets:()=>{const t=PLOTS.map(p=>({key:"nbp",place:"꽃밭",x:p.x,y:p.y+.004,ring:p.y,r:.03,hit:.035,get off(){return wd()},
        q:()=>wd()?`오늘은 이미 <em class="b">물</em>을 줬어요. 내일 또 줄 수 있어요.`:`${n.name}님의 <em class="g">꽃밭</em>이에요. 물을 줄까요?`,
        ch:()=>wd()?[]:[{t:"물 주기",fn:waterTalk}]}));
      t.push({key:"mail",place:"우편함",x:MAIL.x,y:MAIL.y+.02,r:.06,hit:.04,ax:MAIL.x+.02,ay:.545,
        q:()=>sent()?`남긴 <em class="b">방명록</em>을 고칠까요?`:`이웃에게 <em class="b">방명록</em>을 남길까요?`,ch:()=>[{t:sent()?"방명록 고치기":"방명록 남기기",fn:mailTalk}]});return t}})}

/* ---------- 화면: 캐릭터 만들기 ---------- */
let AFTER=null,DRAFT=null,ADIR=0;
const ACAT=[["hair","머리"],["hairC","머리 색"],["outfit","옷"],["outC","옷 색"],["acc","소품"],["accC","소품 색"]];
function avatarPage(){const {g}=GS();if(!DRAFT)DRAFT=window.ART.normLook(g.look);
  const sw=k=>/C$/.test(k);
  app.innerHTML=`${backNav("내 캐릭터")}
  <div class="card avprev"><canvas id="avc" width="320" height="320" aria-label="캐릭터 미리보기"></canvas>
    <div class="avtools"><button class="fchip" id="aTurn">돌려 보기</button><button class="fchip" id="aRand">무작위</button></div></div>
  ${ACAT.map(([k,n])=>`<div class="sec-h px"><h2 class="h2 sm">${n}</h2></div><div class="opts ${sw(k)?"sw":""}">${OPT[k].map(([v,lab],i)=>sw(k)?`<button class="${DRAFT[k]===i?"on":""}" data-a="${k}" data-i="${i}" aria-label="${lab}"><i style="background:${v}"></i></button>`:`<button class="${DRAFT[k]===i?"on":""}" data-a="${k}" data-i="${i}"><canvas width="112" height="112"></canvas><span>${lab}</span></button>`).join("")}</div>`).join("")}
  <div class="btns2 stick"><button class="btn btn-p" id="aSave">${AFTER?"저장하고 방명록 쓰기":"저장하기"}</button></div>`;
  const draw=()=>{const cv=$("#avc"),x=cv.getContext("2d");x.clearRect(0,0,320,320);drawGirl(x,160,300,270,DRAFT,ADIR,0);
    document.querySelectorAll(".opts:not(.sw) button").forEach(b=>{const k=b.dataset.a,i=+b.dataset.i;const L={...DRAFT,[k]:i};const cc=b.querySelector("canvas").getContext("2d");cc.clearRect(0,0,112,112);
      if(k==="outfit")drawGirl(cc,56,108,100,L,0,0);else drawGirl(cc,56,214,200,L,0,0)});
    document.querySelectorAll(".opts button").forEach(b=>b.classList.toggle("on",DRAFT[b.dataset.a]===+b.dataset.i))};
  draw();
  document.querySelectorAll(".opts button").forEach(b=>b.onclick=()=>{DRAFT[b.dataset.a]=+b.dataset.i;draw()});
  $("#aTurn").onclick=()=>{ADIR=[0,1,3,2][([0,1,3,2].indexOf(ADIR)+1)%4];draw()};
  $("#aRand").onclick=()=>{DRAFT=randomLook();draw()};
  $("#aSave").onclick=()=>{const {s,g}=GS();g.look={...DRAFT};gSave(s);DRAFT=null;ADIR=0;toast("캐릭터를 저장했어요");const a=AFTER;AFTER=null;if(a){go(a);setTimeout(()=>writeSheet(a.slice(4)),60)}else go("")}}

/* ---------- 화면: 오늘의 마음 (G3 · G4) ---------- */
const MOODW=["가라앉아 있어요","괜히 눈물이 나요","작은 증상에도 예민해져요","불안해요","기대돼요","무덤덤해요","조금 괜찮아요","지쳤어요","고마운 마음이에요"];
function moodPage(){seedPast();const r=dayRec(todayKey());const done=TASKS.filter(x=>r.t[x[0]]).length;const sel=new Set(r.mw||[]);const SR=null;/* 아티팩트 화면에서는 마이크를 쓸 수 없어 말로 남기기를 두지 않는다 */
  app.innerHTML=`${backNav("오늘의 마음")}<div class="gstrip">${r.w?wIcon(r.w):""}<span>이식 ${ME.day}일째 · 오늘 처치 ${done} / ${TASKS.length}</span></div>
  <div class="sec-h px"><h2 class="h2">지금 마음에 가까운 말</h2></div><p class="cap" style="margin:-4px 4px 0">여러 개 골라도, 안 골라도 괜찮아요.</p>
  <div class="chips" style="margin:12px 0 0">${MOODW.map(w=>`<button class="fchip ${sel.has(w)?"on":""}" data-m="${w}">${w}</button>`).join("")}</div>
  <div class="sec-h px"><h2 class="h2">더 남기고 싶은 말</h2></div>
  <textarea id="mt" class="ta" rows="4" placeholder="오늘 마음을 자유롭게 적어요">${r.mt||""}</textarea>
  ${SR?`<button class="btn btn-s" style="margin-top:8px" id="mVoice">말로 남기기</button>`:""}
  <div class="btns2"><button class="btn btn-p" id="mSave">남기기</button></div>`;
  document.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{const w=b.dataset.m;sel.has(w)?sel.delete(w):sel.add(w);b.classList.toggle("on",sel.has(w))});
  $("#mSave").onclick=()=>{const s=CS();const k=todayKey();const r=s.days[k]||{t:{},w:null,sym:[]};r.mw=[...sel];r.mt=$("#mt").value.trim();s.days[k]=r;CSsave(s);toast("오늘의 마음을 남겼어요");go("")};
  if(SR)$("#mVoice").onclick=()=>voiceSheet(SR)}
function voiceSheet(SR){let rec=null,txt="";
  const d=sheet(`<h2 class="h2">말로 남기기</h2><p class="cap">말한 내용은 글로만 남고, 목소리는 저장하지 않아요.</p><div class="vbox" id="vtx">듣고 있어요…</div>
  <div class="row2"><button class="btn btn-s" id="vAgain">다시 말하기</button><button class="btn btn-p" id="vOk" disabled>이대로 남기기</button></div>`,"말로 남기기");
  const start=()=>{try{rec&&rec.abort()}catch(e){}txt="";d.querySelector("#vtx").textContent="듣고 있어요…";d.querySelector("#vOk").disabled=true;rec=new SR();rec.lang="ko-KR";rec.interimResults=true;
    rec.onresult=e=>{txt=[...e.results].map(r=>r[0].transcript).join("");d.querySelector("#vtx").textContent=txt;d.querySelector("#vOk").disabled=!txt.trim()};
    rec.onerror=()=>{d.querySelector("#vtx").textContent="말을 알아듣지 못했어요. 다시 말해 주세요."};try{rec.start()}catch(e){d.querySelector("#vtx").textContent="마이크를 쓸 수 없어요. 글로 적어 주세요."}};
  start();d.querySelector("#vAgain").onclick=start;
  d.querySelector("#vOk").onclick=()=>{try{rec.stop()}catch(e){}const ta=$("#mt");if(ta)ta.value=(ta.value?ta.value+" ":"")+txt.trim();closeSheet()};
  d.addEventListener("click",e=>{if(e.target===d)try{rec.abort()}catch(_){}})}

/* ---------- 화면: 방명록 ---------- */
function gbookPage(sent){const {s,g}=GS();
  const seg=`<div class="seg"><button class="${sent?"":"on"}" onclick="go('gbook')">내 마당 방명록</button><button class="${sent?"on":""}" onclick="go('gbook-sent')">이웃에 남긴 것</button></div>`;
  const row=(look,name,msg,t,id,nb)=>`<button class="card gbk" ${id!=null?`onclick="GD.gb(${id})"`:nb?`onclick="go('nbg-${nb}')"`:""}><canvas data-look='${JSON.stringify(look)}' width="96" height="96"></canvas><span class="tx"><span class="cap">${name} · ${ago(Math.max(1,Math.round((Date.now()-t)/60000)))}</span><span class="body">${msg}</span></span></button>`;
  let body;
  if(sent){const e=Object.entries(g.sent||{}).sort((a,b)=>b[1].t-a[1].t);body=e.length?e.map(([id,v])=>row(myLook(g),v.name,v.msg,v.t,null,id)).join(""):`<div class="pempty"><p class="cap">아직 남긴 방명록이 없어요.</p></div><div class="btns2"><button class="btn btn-s" onclick="GD.crit()">이웃 마당에 놀러 가기</button></div>`}
  else{body=lGot().slice().reverse().map(L=>`<button class="card gbk" onclick="GD.letter('${L.id}')"><span class="tx"><span class="cap">${L.from} 선배의 편지 · ${L.when}</span><span class="body">${L.body[0].slice(0,40)}…</span></span></button>`).join("")+g.gb.map((v,i)=>{const n=nbByFrom(v.from);return row(n?n.look:v.look,n?n.name:v.from,v.msg,v.t,i,n&&n.id)}).join("");g.gb.forEach(v=>v.read=1);gSave(s)}
  app.innerHTML=`${backNav("방명록")}${seg}${body}`;
  document.querySelectorAll("canvas[data-look]").forEach(cv=>drawGirl(cv.getContext("2d"),48,94,86,JSON.parse(cv.dataset.look),0,0))}

/* ---------- 여정: 마음 날씨는 마당과 같은 시트로 ---------- */
function journeyPatch(){const h=document.querySelector("#app .hero .h1");if(h)h.textContent="여정";
  const wea=document.querySelector("#app .wea");if(wea){const h3=wea.previousElementSibling;const r=dayRec(todayKey());const b=document.createElement("button");b.className="gw-row jw";b.innerHTML=`<span class="wi">${r.w?wIcon(r.w):`<span class="wq">?</span>`}</span><span class="t"><b class="h3">${r.w?`오늘 마음 날씨 · ${wName(r.w)}`:"오늘 마음 날씨 남기기"}</b><span class="cap">마당과 함께 바뀌어요</span></span>`;b.onclick=weatherSheet;if(h3&&h3.tagName==="H3")h3.remove();wea.replaceWith(b)}}

/* ---------- 탭 · 라우터 ---------- */
const TABS2=[["garden","마당",'<path d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"/>'],["today","여정",'<path d="M3 3v1.5M3 21v-6m0 0 2.77-.693a9 9 0 0 1 6.208.682l.108.054a9 9 0 0 0 6.086.71l3.114-.732a48.524 48.524 0 0 1-.005-10.499l-3.11.732a9 9 0 0 1-6.085-.711l-.108-.054a9 9 0 0 0-6.208-.682L3 4.5M3 15V4.5"/>'],["result","리포트",'<path d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"/>'],["my","마이",'<path d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"/>']];
tabbar=function(cur){if(cur==="village"||cur==="tests")cur="garden";let t=document.getElementById("tabbar");if(!t){t=document.createElement("nav");t.id="tabbar";t.className="tabbar";document.body.appendChild(t)}
  t.style.display=cur?"":"none";if(!cur)return;
  t.innerHTML=`<div class="tb-in">${TABS2.map(([k,n,ic])=>`<button class="${cur===k?"on":""}" onclick="go('${k==="garden"?"":k}')" aria-label="${n}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic}</svg><span>${n}</span></button>`).join("")}</div>`};
head=function(){return `<header class="nav"><div class="brand"><span class="wm">${BR.cap?"Madang":"madang"}</span></div></header>`};
const _r0=route;removeEventListener("hashchange",route);let GLAST=null;
route=function(){const h=decodeURIComponent(location.hash.slice(1));const same=h===GLAST;const y=scrollY;GLAST=h;stopScene();document.body.classList.remove("gmode");
  const own=(tab,fn)=>{if(window.Games)Games.stop();document.querySelectorAll(".dim").forEach(d=>d.remove());document.body.classList.add("pg-new");tabbar(tab);fn();scrollTo(0,same?y:0)};
  if(h===""||h==="garden")return own("garden",gardenPage);
  if(h==="mood")return own(null,moodPage);
  if(h==="avatar")return own(null,avatarPage);
  if(h==="gbook"||h==="gbook-sent")return own(null,()=>gbookPage(h==="gbook-sent"));
  if(h.startsWith("nbg-"))return own(null,()=>nbPage2(h.slice(4)));
  if(h==="today"||h==="yard")return own("today",()=>JR.journey());
  if(h==="memo")return own(null,()=>JR.memo());
  if(h==="sched")return own(null,()=>JR.sched());
  if(h==="recap")return own(null,()=>JR.recap());
  _r0();
  if(h==="result")JR.patchResult()};
addEventListener("hashchange",route);
window.GDX={sheet,wIcon,wName,AI};
/* ---------- 테스트 · 놀이: 마당과 같은 3D 그림 ---------- */
const GFL={catch:"poppy",water:"lotus",merge:"kalanchoe",three:"daisy",stack:"lily",simon:"hy_p",drop:"cornflower",match:"tulip",bugs:"anemone",sudoku:"hydrangea"};
const FLURL={};const flURL=k=>{if(FLURL[k])return FLURL[k];const c=window.ART.fl&&window.ART.fl[k];return c?(FLURL[k]=window.ART.toURL(c)):""};
const img3=u=>`<img class="art3d" src="${u}" alt="" aria-hidden="true">`;
let TID=null;
window.tart=(spec)=>{try{if(!TID){TID=new Map();for(const id in ART.t)TID.set(ART.t[id],id)}const id=TID.get(spec);const u=id&&(window.ART.thumbURL||{})[id];return u?img3(u):null}catch(e){return null}};
window.gart3d=(spec)=>{const g=(window.__GAMES||[]).find(x=>x.art===spec);const u=g&&GFL[g.id]&&flURL(GFL[g.id]);return u?img3(u):null};
const D3={star:()=>window.ART.icon.star,heart:()=>window.ART.icon.heart,cloud:()=>window.ART.icon.cloud,sun:()=>window.ART.icon.sun,daisy:()=>flURL("daisy")};
window.dart=(kind,x,y,size,r)=>{const f=D3[kind];const u=f&&f();return u?`<span class="deco d3" aria-hidden="true" style="left:${x};top:${y};width:${size}px;height:${size}px;--r:${r}deg">${img3(u)}</span>`:""};
window.mindBack=t=>{const n=document.querySelector("#app .nav");if(n)n.outerHTML=backNav(t)};

/* 이웃을 누르면: 그 이웃이 남긴 방명록을 먼저 보여 주고, 버튼으로 그 이웃 마당에 놀러 감 */
function visitorSheet(v,n){const name=n?n.name:String(v.from||"이웃").replace(/\s*(정원|마당)$/,"");const t=v.t?ago(Math.max(1,Math.round((Date.now()-v.t)/60000))):"";
  const d=sheet(`<div class="wprev"><canvas id="vpc" width="160" height="160"></canvas></div><h2 class="h2 vnm"></h2><p class="cap vtm"></p>
  <div class="card" style="margin-top:12px;padding:16px"><p class="cap" style="margin:0 0 4px">내 마당에 남긴 방명록</p><p class="body vmsg" style="margin:0"></p></div>
  <div class="btns2 col">${n?`<button class="btn btn-p" id="vGo"></button>`:""}<button class="btn btn-s" id="vX">닫기</button></div>`,name+" 방명록");
  d.querySelector(".vnm").textContent=name;d.querySelector(".vtm").textContent=t?t+" 남겼어요":"";d.querySelector(".vmsg").textContent=v.msg||"";
  drawGirl(d.querySelector("#vpc").getContext("2d"),80,150,140,v.look,0,0);
  const go_=d.querySelector("#vGo");if(go_){go_.textContent=`${name}님 마당에 놀러 가기`;go_.onclick=()=>{closeSheet();go("nbg-"+n.id)}}
  d.querySelector("#vX").onclick=()=>closeSheet()}
function yardSheet(){const {g}=GS();const cur=myYard(g);const lab=t=>`<p class="cap" style="margin:16px 0 6px;font-weight:600">${t}</p>`,row=(k,list,cur)=>`<div class="chips" style="margin-top:0">${list.map((n,i)=>`<button class="fchip ${cur===i?"on":""}" data-k="${k}" data-v="${i}">${n}</button>`).join("")}</div>`;
  const d=sheet(`<h2 class="h2">마당 꾸미기</h2><p class="cap">고르면 바로 마당에 보여요. 이웃이 놀러 오면 이 모습으로 보여요.</p>
  ${lab("집 모양")}${row("house",HOUSES,cur.house)}
  ${lab("지붕 색")}<div class="chips" style="margin-top:0">${ROOFS.map(([n,c],i)=>`<button class="fchip ${cur.roof===i?"on":""}" data-k="roof" data-v="${i}"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${c};margin-right:6px;vertical-align:0"></span>${n}</button>`).join("")}</div>
  ${lab("앞마당 바닥")}${row("floor",FLOORS,cur.floor)}
  ${lab("나무")}${row("tree",TREES,cur.tree)}
  ${lab("반려견")}${row("dog",DOGS.map(x=>x[0]),cur.dog)}
  ${lab("소품 · 여러 개 고를 수 있어요")}<div class="chips" style="margin-top:0">${PROPS.map(([k,n])=>`<button class="fchip ${cur.props.includes(k)?"on":""}" data-p="${k}" aria-pressed="${cur.props.includes(k)}">${n}</button>`).join("")}</div>
  ${lab("물가")}<div class="chips" style="margin-top:0">${[["있음",1],["없음",0]].map(([n,v])=>`<button class="fchip ${cur.water===v?"on":""}" data-k="water" data-v="${v}">${n}</button>`).join("")}</div>
  <p class="cap" style="margin:20px 0 6px;font-weight:600">배우자와 함께 키우기</p><div id="pairBox"><p class="cap">확인하는 중이에요</p></div>
  <div class="btns2"><button class="btn btn-p" id="yOk">다 꾸몄어요</button></div>`,"마당 꾸미기");
  pairInit().then(ok=>{const b=d.querySelector("#pairBox");if(!b)return;const {g}=GS();
    if(!ok){b.innerHTML=`<p class="cap">지금은 함께 키우기를 쓸 수 없어요. 로그인한 상태에서 열어 주세요.</p>`;return}
    if(g.garden){const code=(SNAP&&SNAP.code)||g.pcode||"";const names=mateIds().map(id=>MNAME[id]).filter(Boolean);b.innerHTML=`<p class="cap">같은 꽃밭을 함께 키우고 있어요.${mateIds().length?` 함께하는 사람: <b class="pn"></b>`:` 아직 배우자가 들어오지 않았어요.`}</p>${code?`<p class="cap" style="margin-top:6px">초대 코드 <b style="font-size:18px;letter-spacing:.12em;color:var(--grey900)" class="pc"></b></p>`:""}<div class="btns2"><button class="btn btn-s" onclick="GD.pairStop()">함께 키우기 그만두기</button></div>`;
      const pn=b.querySelector(".pn");if(pn)pn.textContent=names.join(", ")||"배우자";const pc=b.querySelector(".pc");if(pc)pc.textContent=code;return}
    b.innerHTML=`<p class="cap">초대 코드를 배우자에게 보내면, 배우자가 이 앱에서 코드를 넣어 같은 꽃밭에 물을 주고 꽃을 심을 수 있어요.</p><div class="btns2"><button class="btn btn-s" onclick="GD.pairStart()">초대 코드 만들기</button></div>
      <p class="cap" style="margin-top:12px">받은 코드가 있나요? 넣으면 지금 내 꽃밭 대신 함께 키우는 꽃밭이 보여요.</p><div style="display:flex;gap:8px;margin-top:6px"><input id="pairIn" class="inp" maxlength="6" placeholder="코드 6자리" autocomplete="off" style="flex:1;text-transform:uppercase"><button class="btn btn-p" style="width:auto;padding:0 16px" id="pairGo">함께하기</button></div>`;
    b.querySelector("#pairGo").onclick=()=>GD.pairJoin(b.querySelector("#pairIn").value)});
  d.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const k=b.dataset.k,v=+b.dataset.v;const {s,g}=GS();g.yard={...myYard(g),[k]:v};gSave(s);d.querySelectorAll(`[data-k="${k}"]`).forEach(x=>x.classList.toggle("on",x===b))});
  d.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{const k=b.dataset.p;const {s,g}=GS();const y=myYard(g);const on=!y.props.includes(k);y.props=on?y.props.concat(k):y.props.filter(x=>x!==k);g.yard=y;gSave(s);b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
  d.querySelector("#yOk").onclick=()=>{closeSheet();toast("마당을 꾸몄어요")}}
/* ---------- 배우자와 함께 키우기: gardens/<마당 id> 문서 하나를 두 사람이 같이 읽고 씀(꽃밭 · 물 준 날 · 서로의 캐릭터) ---------- */
let PDB=null,PUID=null,PUSER=null,PREADY=null,SNAP=null,PUNSUB=null,PSUBID=null,PCH=Promise.resolve();const MNAME={};
function pairInit(){if(PREADY)return PREADY;PREADY=(async()=>{try{if(!window.claude||!window.claude.use)return false;const db=await window.claude.use("db");const u=await window.claude.use("user");if(!db||!u)return false;const id=await u.id();if(!id)return false;PDB=db;PUSER=u;PUID=id;return true}catch(e){return false}})();return PREADY}
function pairCode(){const A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let t="";for(let i=0;i<6;i++)t+=A[Math.floor(Math.random()*A.length)];return t}
function pairDoc(g){const t=todayKey(),w={};Object.entries((SNAP&&SNAP.water)||{}).sort((a,b)=>a[0]<b[0]?1:-1).slice(0,6).forEach(([k,v])=>w[k]=v);if((g.water||{})["me"+t])w[t]=w[t]||PUID;
  return {code:(SNAP&&SNAP.code)||g.pcode||"",owner:(SNAP&&SNAP.owner)||PUID,members:[...new Set([...(((SNAP&&SNAP.members)||[])),PUID])],plots:g.plots,water:w,looks:{...((SNAP&&SNAP.looks)||{}),[PUID]:myLook(g)},ts:Date.now()}}
function pairPush(){const {g}=GS();if(!g.garden||!PDB||!PUID)return;const d=pairDoc(g);SNAP=d;const id=g.garden;PCH=PCH.then(()=>PDB.doc("gardens/"+id).set(d)).catch(()=>toast("함께 키우는 꽃밭에 저장하지 못했어요. 잠시 뒤 다시 해 봐요"))}
function pairSub(){pairInit().then(ok=>{const {g}=GS();if(!ok||!g.garden||PSUBID===g.garden)return;if(PUNSUB)PUNSUB();PSUBID=g.garden;
  PUNSUB=PDB.doc("gardens/"+g.garden).onSnapshot(sn=>{if(!sn.exists)return;const d=sn.data();if(d===SNAP)return;SNAP=JSON.parse(JSON.stringify(d));const {s,g}=GS();g.plots=JSON.parse(JSON.stringify(d.plots||{}));g.water=g.water||{};if(d.water&&d.water[todayKey()])g.water["me"+todayKey()]=1;gSave(s);mateNames()},()=>{})})}
function mateIds(){return ((SNAP&&SNAP.members)||[]).filter(id=>id!==PUID)}
function mateNames(){const ids=mateIds().filter(id=>!(id in MNAME));if(!ids.length||!PUSER)return;PUSER.profiles(ids).then(ps=>{ids.forEach(id=>{MNAME[id]=(ps&&ps[id]&&ps[id].name)||""})}).catch(()=>{})}
function mates(){const {g}=GS();if(!g.garden||!SNAP)return [];return mateIds().map((id,i)=>({id:"m"+id,mate:1,read:1,msg:"",from:"",look:(SNAP.looks||{})[id]||randomLook(5),name:MNAME[id]||"함께 키우는 사람",x:.44+i*.06,y:.72}))}
async function pairStart(){if(!await pairInit())return toast("지금은 함께 키우기를 쓸 수 없어요");const {s,g}=GS();g.pcode=g.pcode||pairCode();g.garden=PUID;gSave(s);SNAP=null;pairPush();pairSub();yardSheet()}
async function pairJoin(code){code=String(code||"").trim().toUpperCase();if(code.length!==6)return toast("코드 6자리를 넣어 주세요");if(!await pairInit())return toast("지금은 함께 키우기를 쓸 수 없어요");
  try{const q=await PDB.collection("gardens").where("code","==",code).limit(1).get();if(q.empty)return toast("맞는 마당을 찾지 못했어요. 코드를 다시 확인해 주세요");const doc=q.docs[0],d=JSON.parse(JSON.stringify(doc.data()));if(doc.id===PUID)return toast("내 코드예요. 배우자가 이 코드를 넣으면 돼요");
    const {s,g}=GS();g.garden=doc.id;g.plots=d.plots||{};gSave(s);SNAP=d;pairPush();pairSub();toast("이제 같은 꽃밭을 함께 키워요");yardSheet()}catch(e){toast("마당을 찾지 못했어요. 잠시 뒤 다시 해 봐요")}}
function pairStop(){const {s,g}=GS();g.garden=null;gSave(s);if(PUNSUB)PUNSUB();PUNSUB=null;PSUBID=null;SNAP=null;toast("함께 키우기를 멈췄어요. 지금 꽃밭은 내 마당에 그대로 남아요");yardSheet()}
window.GD={yard:yardSheet,gb:i=>{const v=GS().g.gb[i];if(!v)return;const n=nbByFrom(v.from);visitorSheet(n?{...v,look:n.look}:v,n)},pairStart,pairJoin,pairStop,letter:id=>showLetter(id),phone:on=>{const o=document.getElementById("phone");if(!o)return;o.hidden=!on;if(on){o.onclick=e=>{if(e.target===o)GD.phone(false)};const f=o.querySelector(".hb");f&&f.focus({preventScroll:true})}else{const b=document.getElementById("hPh");b&&b.focus({preventScroll:true})}},village:villageSheet,mind:mindSheet,weather:weatherSheet,crit:critSheet,write:writeSheet,next:id=>{const {g}=GS();const m=matchNb(g.crit||[],id);if(m.other)toast("기준에 맞는 이웃이 없어 다른 마을에서 찾았어요");go("nbg-"+m.n.id)}};
app.innerHTML=`<div class="gload" role="status">마당을 불러오는 중이에요</div>`;
window.ART.ready.then(()=>route(),()=>route());
})();
addEventListener("keydown",e=>{if(e.key==="Escape"){const o=document.getElementById("phone");if(o&&!o.hidden)GD.phone(false)}});
