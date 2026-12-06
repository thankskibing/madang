/* ===== Higgsfield 생성 그림 (gen/) — 꽃 · 아이콘 · 흙밭 · 썸네일 · 캐릭터 조합 ===== */
(function(){
const SRC={fl1:"gen/gd_fl1.webp",fl2:"gen/gd_fl2.webp",fl3:"gen/gd_fl3.webp",icons:"gen/gd_icons.webp",soil:"gen/gd_soil.webp",thumbs:"gen/gd_thumbs.webp"};
const loadImg=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error(src));i.src=src});
const mk=(w,h)=>{const c=document.createElement("canvas");c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};

/* 초록 배경 지우기. strong: 어두운 초록 격자선까지 지운다(캐릭터 · 소품 — 그림에 초록이 없음) */
function keyed(img,strong){const c=mk(img.naturalWidth,img.naturalHeight),x=c.getContext("2d",{willReadFrequently:true});x.drawImage(img,0,0);
  const id=x.getImageData(0,0,c.width,c.height),d=id.data;
  /* 가장자리: 초록이 섞인 픽셀은 초록만큼 투명하게 하고 초록 기운을 뺀다(검푸른 테두리 · 초록 번짐 방지) */
  for(let i=0;i<d.length;i+=4){const r=d[i],g=d[i+1],b=d[i+2],top=Math.max(r,b),gx=g-top;
    if(strong){if(gx>38)d[i+3]=0;else if(gx>6){d[i+3]=Math.round(d[i+3]*(1-(gx-6)/32));d[i+1]=top}}
    else if(g>140&&gx>70)d[i+3]=0;else if(g>140&&gx>46){d[i+3]=Math.round(d[i+3]*(1-(gx-46)/24));d[i+1]=top+6}else if(gx>20)d[i+1]=top+6}
  x.putImageData(id,0,0);return c}
/* 잘라서 보이는 픽셀만 남기기 */
function trim(src,sx,sy,sw,sh){const x=src.getContext("2d",{willReadFrequently:true});const d=x.getImageData(sx,sy,sw,sh).data;let x0=sw,y0=sh,x1=-1,y1=-1;
  for(let y=0;y<sh;y++)for(let i=0;i<sw;i++)if(d[(y*sw+i)*4+3]>40){if(i<x0)x0=i;if(i>x1)x1=i;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)return null;const c=mk(x1-x0+1,y1-y0+1);c._oy=y0;c.getContext("2d").drawImage(src,sx+x0,sy+y0,c.width,c.height,0,0,c.width,c.height);return c}
/* 고른 격자 (안쪽 inset 비율만큼 테두리선 제외) */
function grid(c,rows,cols,inset){const out=[];const cw=c.width/cols,ch=c.height/rows;
  for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){const ix=cw*inset,iy=ch*inset;out.push(trim(c,Math.round(k*cw+ix),Math.round(r*ch+iy),Math.round(cw-2*ix),Math.round(ch-2*iy)))}return out}
/* 흰 바탕 지우기: 테두리에서 이어진 아주 흰 픽셀만 투명하게(그림 안의 흰 부분은 남김) */
function whiteKey(img){const c=mk(img.naturalWidth,img.naturalHeight),x=c.getContext("2d",{willReadFrequently:true});x.drawImage(img,0,0);const W=c.width,H=c.height,id=x.getImageData(0,0,W,H),d=id.data;
  const bg=q=>{const p=q*4;const mn=Math.min(d[p],d[p+1],d[p+2]),mx=Math.max(d[p],d[p+1],d[p+2]);return mn>238&&mx-mn<10};const seen=new Uint8Array(W*H),st=[];
  for(let i=0;i<W;i++){st.push(i,(H-1)*W+i)}for(let j=0;j<H;j++){st.push(j*W,j*W+W-1)}
  while(st.length){const v=st.pop();if(seen[v]||!bg(v))continue;seen[v]=1;d[v*4+3]=0;const xx=v%W,yy=(v-xx)/W;if(xx>0)st.push(v-1);if(xx<W-1)st.push(v+1);if(yy>0)st.push(v-W);if(yy<H-1)st.push(v+W)}
  /* 가장자리 흰 테 부드럽게 */
  for(let v=0;v<W*H;v++){if(!d[v*4+3])continue;const xx=v%W;if((xx>0&&seen[v-1])||(xx<W-1&&seen[v+1])||(v>=W&&seen[v-W])||(v<W*H-W&&seen[v+W])){const p=v*4;if(Math.min(d[p],d[p+1],d[p+2])>215)d[p+3]=90}}
  x.putImageData(id,0,0);return c}
/* 덩어리 단위로 나누기: 붙어 있는 그림 덩어리를 찾아 무게중심이 든 칸에 넣는다. 칸 경계를 넘는 꽃잎 · 잎도 잘리지 않는다 */
/* 투명한 칸 둘레에서 이어진 흰 바탕을 투명하게(아이콘 누끼) */
function unwhite(c){const x=c.getContext("2d",{willReadFrequently:true}),W=c.width,H=c.height,id=x.getImageData(0,0,W,H),d=id.data;
  const wh=q=>{const p=q*4;const mn=Math.min(d[p],d[p+1],d[p+2]),mx=Math.max(d[p],d[p+1],d[p+2]);return (mn>232&&mx-mn<14)||(mn>150&&(d[p+1]-Math.max(d[p],d[p+2])>8||d[p+1]===Math.max(d[p],d[p+2])+6))};const seen=new Uint8Array(W*H),st=[];
  for(let q=0;q<W*H;q++)if(!d[q*4+3])st.push(q);
  while(st.length){const v=st.pop();if(seen[v])continue;if(d[v*4+3]&&!wh(v))continue;seen[v]=1;d[v*4+3]=0;const xx=v%W,yy=(v-xx)/W;if(xx>0)st.push(v-1);if(xx<W-1)st.push(v+1);if(yy>0)st.push(v-W);if(yy<H-1)st.push(v+W)}
  for(let v=0;v<W*H;v++){if(!d[v*4+3])continue;const xx=v%W;if((xx>0&&seen[v-1])||(xx<W-1&&seen[v+1])||(v>=W&&seen[v-W])||(v<W*H-W&&seen[v+W])){const p=v*4;if(Math.min(d[p],d[p+1],d[p+2])>210)d[p+3]=80}}
  x.putImageData(id,0,0);return c}
/* 칸 나눔 선 지우기: 격자 선 자리 둘레 band 픽셀을 투명하게 */
function clearGrid(c,rows,cols,band){const x=c.getContext("2d");for(let k=1;k<cols;k++)x.clearRect(Math.round(c.width*k/cols)-band,0,band*2,c.height);for(let k=1;k<rows;k++)x.clearRect(0,Math.round(c.height*k/rows)-band,c.width,band*2);x.clearRect(0,0,c.width,band);x.clearRect(0,c.height-band,c.width,band);x.clearRect(0,0,band,c.height);x.clearRect(c.width-band,0,band,c.height);return c}
/* 그림 안에 갇힌 새하얀 틈 지우기(울타리 판자 사이처럼 뒤가 비어야 하는 아이콘에만) */
function holes(c){const x=c.getContext("2d",{willReadFrequently:true}),W=c.width,H=c.height,id=x.getImageData(0,0,W,H),d=id.data,seen=new Uint8Array(W*H);
  const pw=q=>{const p=q*4;return d[p+3]>200&&Math.min(d[p],d[p+1],d[p+2])>246&&Math.max(d[p],d[p+1],d[p+2])-Math.min(d[p],d[p+1],d[p+2])<6};
  for(let q=0;q<W*H;q++){if(seen[q]||!pw(q))continue;const comp=[q];seen[q]=1;for(let k=0;k<comp.length;k++){const v=comp[k],xx=v%W;for(const u of [xx>0?v-1:-1,xx<W-1?v+1:-1,v>=W?v-W:-1,v<W*H-W?v+W:-1])if(u>=0&&!seen[u]&&pw(u)){seen[u]=1;comp.push(u)}}
    if(comp.length>40)for(const v of comp)d[v*4+3]=0}
  x.putImageData(id,0,0);return c}
function blobs(c,rows,cols){const W=c.width,H=c.height,d=c.getContext("2d",{willReadFrequently:true}).getImageData(0,0,W,H).data;const cw=W/cols,ch=H/rows;
  const lab=new Int32Array(W*H);const comps=[];const st=[];
  for(let q=0;q<W*H;q++){if(lab[q]||d[q*4+3]<=40)continue;const id=comps.length+1;let n=0,sx=0,sy=0,x0=W,y0=H,x1=0,y1=0;lab[q]=id;st.push(q);
    while(st.length){const v=st.pop();const x=v%W,y=(v-x)/W;n++;sx+=x;sy+=y;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
      for(const u of [x>0?v-1:-1,x<W-1?v+1:-1,y>0?v-W:-1,y<H-1?v+W:-1])if(u>=0&&!lab[u]&&d[u*4+3]>40){lab[u]=id;st.push(u)}}
    comps.push({id,n,cx:sx/n,cy:sy/n,x0,y0,x1,y1})}
  const cells=Array.from({length:rows*cols},()=>[]);
  for(const k of comps){if(k.n<cw*ch*.002)continue;if(k.x1-k.x0>cw*1.3||k.y1-k.y0>ch*1.3)continue;const ci=Math.min(rows-1,Math.floor(k.cy/ch))*cols+Math.min(cols-1,Math.floor(k.cx/cw));cells[ci].push(k)}
  return cells.map(list=>{if(!list.length)return null;const ids=new Set(list.map(k=>k.id));const x0=Math.min(...list.map(k=>k.x0)),y0=Math.min(...list.map(k=>k.y0)),x1=Math.max(...list.map(k=>k.x1)),y1=Math.max(...list.map(k=>k.y1));
    const w=x1-x0+1,h=y1-y0+1,o=mk(w,h),ox=o.getContext("2d"),id=ox.createImageData(w,h);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const q=(y+y0)*W+x+x0;if(ids.has(lab[q])){const p=q*4,r=(y*w+x)*4;id.data[r]=d[p];id.data[r+1]=d[p+1];id.data[r+2]=d[p+2];id.data[r+3]=d[p+3]}}
    ox.putImageData(id,0,0);return o})}
/* 빈 줄 기준으로 인물 나누기: 가로 띠 → 띠 안의 세로 덩어리 */
function figures(c){const x=c.getContext("2d",{willReadFrequently:true}),W=c.width,H=c.height,d=x.getImageData(0,0,W,H).data;const A=(i,j)=>d[(j*W+i)*4+3]>40;
  const rowc=[];for(let j=0;j<H;j++){let n=0;for(let i=0;i<W;i+=2)if(A(i,j))n++;rowc.push(n)}
  const runs=(arr,minGap,minLen)=>{const out=[];let s=-1,gap=0;for(let i=0;i<=arr.length;i++){const on=i<arr.length&&arr[i]>0;if(on){if(s<0)s=i;gap=0}else if(s>=0){gap++;if(gap>=minGap||i===arr.length){const e=i-gap+1;if(e-s>=minLen)out.push([s,e]);s=-1;gap=0}}}return out};
  const bands=runs(rowc,6,40);const res=[];
  for(const [y0,y1] of bands){const colc=[];for(let i=0;i<W;i++){let n=0;for(let j=y0;j<y1;j+=2)if(A(i,j))n++;colc.push(n)}
    const segs=runs(colc,5,20);res.push(segs.map(([a,b])=>trim(c,a,y0,b-a,y1-y0)).filter(Boolean))}
  return res}
const toURL=c=>c.toDataURL("image/png");

const A={ready:null,fl:{},icon:{},soil:[],thumb:[],acc:[],hair:[],out:[]};
/* 꽃: 시트 순서 = 마당 꽃 이름표 순서 */
const FL_ORDER=[["daisy","golddaisy","pansy","carnation","daffodil","poppy","hydrangea","peony","iris","iris_b","iris_y","iris_w"],
  ["morningglory","geranium","hy_p","hy_b","hy_y","hy_w","lotus","freesia","lily","mimosa","anemone","dahlia"],
  ["cornflower","zinnia","allium","bellflower","forgetmenot","gerbera","calla","ranunculus","anthurium","spathi","kalanchoe","tulip"]];
const ICON_ORDER=["char","deco","album","gbook","mind","village","water","gate","sun","cloud","gray","rain","storm","snow","heart","star"];
/* 썸네일 순서: 마음 테스트 10종 + 선물 · 편지 */
const THUMB_ORDER=["habit","garden","love","mbti","teto","color","words","fairy","chat","village","gift","letter"];

/* 캐릭터: Higgsfield 리깅 파츠(gen/rig → assets/rig, 2026-12-06). 머리색 · 옷 색 · 소품 색은 코드로 칠하지 않고 그 색으로 그린 그림을 올린다(사용자 요청) */
const HAIRN=["긴 생머리","단발","포니테일","양갈래 똥머리","땋은 머리","로코코 올림머리","앙투아네트 컬","엠파이어 올림머리","벨에포크 번","1920년대 단발"];
const OUTN=[["퍼프 원피스","분홍","하늘"],["블라우스 · 치마","분홍","민트"],["멜빵 반바지","분홍","하늘"],["후드티","분홍","보라"],["카디건","분홍","노랑"],["로코코 드레스","분홍","하늘"],["엠파이어 드레스","아이보리","민트"],["벨에포크 드레스","보라","분홍"],["반바지 · 조끼","남색","갈색"],["줄무늬 셔츠","남색","빨강"],["플래퍼 드레스","노랑","분홍"],["한복","노랑","민트"],["경성 양장","하늘","분홍"]];
const HATN=[["리본","분홍","하늘"],["꽃핀","분홍","하늘"],["밀짚모자","분홍","하늘"],["머리띠","분홍","하늘"],["베레모","분홍","보라"],["보닛","분홍","보라"],["클로슈","분홍","보라"],["화관","분홍","파랑"],["실크햇","분홍","민트"],["비니","분홍","민트"],["꽃 모자","분홍","민트"],["토끼 머리띠","분홍","민트"]];
const FACEN=["무표정","미소","활짝","울음","시무룩","놀람"],BROW=[0,1,1,2,3,4];
const two=L=>L.flatMap(([n,a,b])=>[[n+" · "+a,n+" · "+a],[n+" · "+b,n+" · "+b]]);
const OPT={hair:HAIRN.map(n=>[n,n]),hairC:[["#7A4A33","갈색"],["#2B2422","검정"],["#B07A4A","밝은 갈색"],["#E2BE7A","금발"],["#D88A9A","분홍"],["#9AA3AE","회색"]],
  face:FACEN.map(n=>[n,n]),outfit:two(OUTN),acc:[["없음","없음"],...two(HATN)]};
const KEYS=["hair","hairC","face","outfit","acc"];
const defLook={hair:2,hairC:0,face:1,outfit:0,acc:1};
function randomLook(seed){let s=seed==null?Math.random()*1e9|0:seed;const rnd=()=>(s=(s*1103515245+12345)&0x7fffffff)/0x7fffffff;const L={};KEYS.forEach(k=>L[k]=Math.floor(rnd()*OPT[k].length));return L}

/* 픽셀 판정 */
const isHair=(r,g,b)=>r>g&&g>b&&r-b>35&&r<188&&g<.68*r&&(r+g+b)>90;
const isWhite=(r,g,b)=>Math.min(r,g,b)>205&&Math.max(r,g,b)-Math.min(r,g,b)<30;
const isPink=(r,g,b)=>r>170&&r-g>25&&b>=g-12;
const isSkin=(r,g,b)=>r>200&&g>=.7*r&&g>b;
const realSkin=(r,g,b)=>r>170&&g>=.6*r&&g<.92*r&&r-b>38;
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
function tint(d,i,target,base){const L=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/base;const t=hex(target);d[i]=Math.min(255,t[0]*L);d[i+1]=Math.min(255,t[1]*L);d[i+2]=Math.min(255,t[2]*L)}
const CACHE=new Map(),PEND=[];
const RIG={m:null,img:{},wait:{}},RV=1;
function rigImg(n){if(RIG.img[n])return RIG.img[n];if(!RIG.wait[n])RIG.wait[n]=loadImg("assets/rig/"+n+".webp?v="+RV).then(i=>{RIG.img[n]=i;CACHE.clear();
  /* 그림이 늦게 와서 못 그린 캐릭터를 다시 그린다(화면에 남아 있는 캔버스만) */
  const p=PEND.splice(0);p.forEach(([ctx,args])=>{if(ctx.canvas.isConnected)drawGirl(ctx,...args)});window.dispatchEvent(new Event("rigload"))},()=>{delete RIG.wait[n]});return null}
const packs=look=>{const m=RIG.m;if(!m)return null;const L=normLook(look);return ["base",m.hair[L.hair].p,m.outfit[Math.min(L.outfit>>1,m.outfit.length-1)].p].concat(L.acc?[m.hats]:[])};
function need(look){const p=packs(look);if(!p)return A.ready.then(()=>need(look));p.forEach(rigImg);return Promise.all(p.map(n=>RIG.wait[n]||Promise.resolve()))}
/* parts: 그릴 층만 고른다(꾸미기 칸은 머리만 · 옷만 · 소품만) */
function compose(look,dir,parts){const L=normLook(look);const key=KEYS.map(k=>L[k]).join(".")+"|"+dir+"|"+(parts||"");if(CACHE.has(key))return CACHE.get(key);
  const m=RIG.m;if(!m)return null;const P=packs(L).map(rigImg);if(P.some(i=>!i))return null;
  const view=dir===3?"back":dir===0?"front":"side",V=m.views[view],flip=dir===2,on=k=>!parts||parts===k;
  const [B,HI,OI,TI]=P;const HR=m.hair[L.hair].c[L.hairC][view],OUT=m.outfit[Math.min(L.outfit>>1,m.outfit.length-1)].c[L.outfit&1][view];
  const padX=V.W*.45,padT=V.H*.62,W=Math.ceil(V.W+padX*2),H=Math.ceil(V.H+padT),c=mk(W,H),x=c.getContext("2d");const ox=W/2-V.hx,oy=padT;
  const put=(img,e,dy)=>{if(e)x.drawImage(img,e[0],e[1],e[2],e[3],ox+e[4],oy+e[5]+(dy||0),e[2],e[3])};
  const hat=L.acc?m.hat[(L.acc-1)>>1]:null,he=hat&&hat.c[(L.acc-1)&1][view],ht=HR.top;
  if(view==="back"){on("body")&&!m.dressed&&put(B,V.body);on("outfit")&&OUT.forEach(e=>put(OI,e));on("hair")&&put(HI,HR.bk);on("acc")&&he&&put(TI,he,ht)}
  else{on("hair")&&put(HI,HR.bk);if(on("acc")&&hat&&hat.k==="b")put(TI,he,ht);on("body")&&!m.dressed&&put(B,V.body);on("outfit")&&OUT.forEach(e=>put(OI,e));
    if(on("face")){put(B,m.head[view][L.face]);if(view==="side")put(B,m.brow.side[L.hairC])}
    on("hair")&&put(HI,HR.fr);
    if(on("face")&&view==="front")m.brow.front[L.hairC][BROW[L.face]].forEach(e=>put(B,e));
    if(on("acc")&&hat&&hat.k!=="b")put(TI,he,ht)}
  let out=c;if(flip){const f=mk(W,H),fx=f.getContext("2d");fx.translate(W,0);fx.scale(-1,1);fx.drawImage(c,0,0);out=f}
  out._neck=oy+V.neck;out._hip=oy+V.H*.86;out._cut=oy+V.H*.88;out._fh=m.views.front.H;CACHE.set(key,out);return out}
/* 꾸미기 칸: 그 항목만 칸에 꽉 차게(배경 없이). 그림이 아직 없으면 오면 다시 그린다 */
function partThumb(cc,k,look,pad){const part=k==="hair"||k==="hairC"?"hair":k==="outfit"?"outfit":k==="acc"?"acc":"face";
  const c=compose(look,0,part);const x=cc.getContext("2d");
  if(!c){need(look).then(()=>cc.isConnected&&partThumb(cc,k,look,pad));return}
  x.clearRect(0,0,cc.width,cc.height);const t=trim(c,0,0,c.width,c.height);if(!t)return;const p=cc.width*(pad==null?.1:pad),sc=Math.min((cc.width-2*p)/t.width,(cc.height-2*p)/t.height);
  x.drawImage(t,(cc.width-t.width*sc)/2,(cc.height-t.height*sc)/2,t.width*sc,t.height*sc)}
function bbox(x,w,h){const d=x.getImageData(0,0,w,Math.max(1,h)).data;let x0=w,y0=h,x1=0,y1=0;for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(d[(j*w+i)*4+3]>40){if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j}return {x:x0,y:y0,w:Math.max(1,x1-x0),h:Math.max(1,y1-y0)}}

/* 그리기: (x, footY)에 발을 두고 height 높이로 */
function normLook(L){L=L||defLook;const o={};KEYS.forEach(k=>{const n=OPT[k].length;const v=L[k];o[k]=Number.isInteger(v)&&v>=0?v%n:defLook[k]});return o}
/* 모든 캐릭터를 같은 비율로: 그림 전체 높이가 아니라 몸(BODY)과 얼굴 폭 기준으로 크기를 정한다. 머리 모양이 높아도 몸 · 얼굴 크기는 같다 */
function drawGirl(ctx,x,footY,height,look,dir,t,ph,idle){const c=compose(normLook(look),dir|0);if(!c){PEND.push([ctx,[x,footY,height,look,dir,t,ph,idle]]);return}const s=height/c._fh,w=c.width*s,h=c.height*s;const bob=t?Math.abs(Math.sin(t))*height*.025:0;if(ph==null&&idle==null){ctx.drawImage(c,x-w/2,footY-h-bob,w,h);return}
  /* 코드 리깅(임시): 다리 · 팔 · 머리를 그림에서 잘라 따로 움직인다. 걸을 땐 다리를 번갈아 들고 팔을 흔들고 머리가 끄덕이고,
     서 있을 땐 머리를 천천히 갸웃하고 팔이 숨 쉬듯 살짝 흔들린다.
     shortcut: 팔이 몸통에 붙은 옷은 실루엣 바깥 24%를 팔로 어림잡는다 — Higgsfield 걷기 프레임이 생기면 프레임 교체로 바꿀 것 */
  const CW=c.width,CH=c.height,hip=c._hip||CH*.915,cut=c._cut||CH*.93,mv=ph!=null,sw=mv?Math.sin(ph):0,L0=x-w/2,T0=footY-h,side=(dir|0)===1||(dir|0)===2,NK=c._neck||CH*.42,it=idle||0;
  if(mv){if(c._lx==null){const D=c.getContext("2d").getImageData(0,Math.floor(CH*.95),CW,1).data;let a=-1,b=0;for(let i=0;i<CW;i++)if(D[i*4+3]>128){if(a<0)a=i;b=i}c._lx=a<0?CW/2:(a+b)/2}/* 다리 가운데(옆모습 회전축) */
    const px=L0+c._lx*s;
    for(const k of [0,1]){const sgn=k?-1:1,sx=side?0:k*CW/2,sw2=side?CW:CW/2;ctx.save();
      if(side){ctx.translate(px,T0+hip*s);ctx.rotate(sgn*sw*.6);ctx.translate(-px,-(T0+hip*s))}/* 옆: 다리 띠를 두 번, 가위처럼 */
      else ctx.translate(0,-Math.max(0,sgn*sw)*CH*.1*s);
      ctx.drawImage(c,sx,hip,sw2,CH-hip,L0+sx*s,T0+hip*s,sw2*s,(CH-hip)*s);ctx.restore()}}
  if(c._arm===undefined)c._arm=armOf(c,NK,hip);
  const AR=side?null:c._arm,sh=NK+(hip-NK)*.12,UH=mv?cut:CH,rot=(ang,px,py)=>{ctx.translate(px,py);ctx.rotate(ang);ctx.translate(-px,-py)};
  ctx.save();
  /* 몸통(머리 포함, 움직이지 않음 — 사용자 요청): 팔 띠를 뺀 나머지 */
  ctx.save();ctx.beginPath();ctx.rect(L0,T0,w,UH*s);if(AR){ctx.rect(L0,T0+sh*s,AR.l*s,(UH-sh)*s);ctx.rect(L0+AR.r*s,T0+sh*s,(CW-AR.r)*s,(UH-sh)*s)}ctx.clip("evenodd");ctx.drawImage(c,0,0,CW,UH,L0,T0,w,UH*s);ctx.restore();
  /* 팔: 어깨를 축으로 흔든다(걸을 땐 크게, 서 있을 땐 아주 작게) */
  if(AR){const a=mv?sw*.55:Math.sin(it*1.6)*.12;for(const [sx,ex,sg] of [[0,AR.l,1],[AR.r,CW,-1]]){ctx.save();rot(a*sg,L0+(sg>0?AR.l:AR.r)*s,T0+sh*s);ctx.beginPath();ctx.rect(L0+sx*s,T0+sh*s,(ex-sx)*s,(UH-sh)*s);ctx.clip();ctx.drawImage(c,0,0,CW,UH,L0,T0,w,UH*s);ctx.restore()}}
  /* 머리: 목을 축으로 끄덕 · 갸웃 */
  ctx.restore()}
/* 팔 경계: 팔이 몸통과 떨어져 있으면 그 경계, 붙어 있으면 실루엣 바깥 24%.
   팔이 몸통과 떨어져 있는지: 가슴 아래 한 줄에서 가운데 덩어리(몸통) 좌우에 다른 덩어리(팔)가 있으면 그 경계를 돌려준다 */
function armOf(c,NK,hip){try{const y=Math.round(NK+(hip-NK)*.38),W=c.width,D=c.getContext("2d").getImageData(0,y,W,1).data,runs=[];let a=-1;
  for(let i=0;i<=W;i++){const on=i<W&&D[i*4+3]>128;if(on&&a<0)a=i;if(!on&&a>=0){runs.push([a,i]);a=-1}}
  const mid=W/2,core=runs.find(([p,q])=>p<=mid&&q>=mid)||runs.sort((u,v)=>Math.abs((u[0]+u[1])/2-mid)-Math.abs((v[0]+v[1])/2-mid))[0];if(!core)return null;
  const left=runs.some(([p,q])=>q<core[0]&&q-p>W*.03),right=runs.some(([p,q])=>p>core[1]&&q-p>W*.03);
  if(left&&right)return {l:core[0]-1,r:core[1]+1};const x0=runs.reduce((m,[p])=>Math.min(m,p),W),x1=runs.reduce((m,[,q])=>Math.max(m,q),0),aw=(x1-x0)*.24;return x1-x0>W*.2?{l:x0+aw,r:x1-aw}:null}catch(e){return null}}
A.ready=Promise.all([fetch("assets/rig/rig.json?v="+RV).then(r=>r.json()).then(m=>{RIG.m=m;return need(defLook)}),...Object.entries(SRC).map(([k,s])=>loadImg(s).then(i=>[k,i]))]).then(([,...list])=>{const I=Object.fromEntries(list);
  FL_ORDER.forEach((names,si)=>{const cells=blobs(keyed(I["fl"+(si+1)],false),4,3);names.forEach((n,i)=>{if(cells[i])A.fl[n]=cells[i]})});
  const ic=blobs(unwhite(keyed(I.icons,false)),4,4);
  ICON_ORDER.forEach((n,i)=>{if(ic[i])A.icon[n]=toURL(n==="gate"?holes(ic[i]):ic[i])});
  A.soil=blobs(keyed(I.soil,false),2,3);
  A.thumb=blobs(clearGrid(keyed(I.thumbs,false),4,3,8),4,3);A.thumbURL=Object.fromEntries(THUMB_ORDER.map((n,i)=>[n,A.thumb[i]?toURL(A.thumb[i]):""]));
  return A});
Object.assign(A,{normLook,OPT,KEYS,defLook,randomLook,drawGirl,compose,partThumb,need,FL_ORDER,toURL});
window.ART=A;
})();
