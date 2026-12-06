/* ===== Higgsfield 생성 그림 (gen/) — 꽃 · 아이콘 · 흙밭 · 썸네일 · 캐릭터 조합 ===== */
(function(){
const SRC={hairA:"gen/gd_hairA.webp",hairB:"gen/gd_hairB.webp",outA:"gen/gd_outA.webp",outB:"gen/gd_outB.webp",acc:"gen/gd_acc.webp",
  fl1:"gen/gd_fl1.webp",fl2:"gen/gd_fl2.webp",fl3:"gen/gd_fl3.webp",icons:"gen/gd_icons.webp",soil:"gen/gd_soil.webp",thumbs:"gen/gd_thumbs.webp"};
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

/* 캐릭터: 머리 6 · 옷 5. 인물 번호 = 시트의 그 줄에서 왼쪽부터 (앞 · 왼쪽을 보는 옆 · 뒤) */
const HAIR=[{n:"긴 생머리",s:"hairA",r:0,f:[0,3,7]},{n:"단발",s:"hairA",r:1,f:[0,2,6]},{n:"포니테일",s:"hairA",r:2,f:[0,3,6]},
  {n:"양갈래 똥머리",s:"hairB",r:0,f:[0,2,3]},{n:"땋은 머리",s:"hairB",r:1,f:[0,2,3]},{n:"웨이브",s:"hairB",r:2,f:[0,2,3]}];
const OUTF=[{n:"원피스",s:"outA",r:0,f:[0,6,3]},{n:"블라우스 · 치마",s:"outA",r:1,f:[0,6,3]},{n:"멜빵 반바지",s:"outA",r:2,f:[0,6,3]},
  {n:"후드티",s:"outB",r:0,f:[0,2,3]},{n:"카디건",s:"outB",r:1,f:[0,2,3]}];
const ACC=["없음","리본","꽃핀","밀짚모자","머리띠"];
const OPT={hair:HAIR.map(h=>[h.n,h.n]),hairC:[["#7A4A33","갈색"],["#2B2422","검정"],["#B07A4A","밝은 갈색"],["#E2BE7A","금발"],["#D88A9A","분홍"],["#9AA3AE","회색"]],
  outfit:OUTF.map(o=>[o.n,o.n]),outC:[["#F2A7B8","분홍"],["#8EC5F2","하늘"],["#F5D46E","노랑"],["#8ED8B8","민트"],["#B9A4EC","보라"],["#F4F1EA","하양"]],
  acc:ACC.map(a=>[a,a]),accC:[["#F2A7B8","분홍"],["#F48A8A","빨강"],["#8EC5F2","하늘"],["#F5D46E","노랑"],["#FFFFFF","하양"]]};
const KEYS=["hair","hairC","outfit","outC","acc","accC"];
const defLook={hair:2,hairC:0,outfit:0,outC:0,acc:1,accC:0};
function randomLook(seed){let s=seed==null?Math.random()*1e9|0:seed;const rnd=()=>(s=(s*1103515245+12345)&0x7fffffff)/0x7fffffff;const L={};KEYS.forEach(k=>L[k]=Math.floor(rnd()*OPT[k].length));return L}

/* 픽셀 판정 */
const isHair=(r,g,b)=>r>g&&g>b&&r-b>35&&r<188&&g<.68*r&&(r+g+b)>90;
const isWhite=(r,g,b)=>Math.min(r,g,b)>205&&Math.max(r,g,b)-Math.min(r,g,b)<30;
const isPink=(r,g,b)=>r>170&&r-g>25&&b>=g-12;
const isSkin=(r,g,b)=>r>200&&g>=.7*r&&g>b;
const realSkin=(r,g,b)=>r>170&&g>=.6*r&&g<.92*r&&r-b>38;
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
function tint(d,i,target,base){const L=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/base;const t=hex(target);d[i]=Math.min(255,t[0]*L);d[i+1]=Math.min(255,t[1]*L);d[i+2]=Math.min(255,t[2]*L)}
/* 옷 · 몸 경계선(옷이 시작하는 줄) */
function dressTop(c,test,strict){const x=c.getContext("2d",{willReadFrequently:true}),W=c.width,H=c.height,d=x.getImageData(0,0,W,H).data;const rows=[];let max=0;
  for(let j=0;j<H;j++){let n=0,sx=0,o=0;for(let i=0;i<W;i++){const p=(j*W+i)*4;if(d[p+3]>60){o++;if(test(d[p],d[p+1],d[p+2])){n++;sx+=i}}}rows.push([n,n?sx/n:W/2,o]);if(j>H*.3&&n>max)max=n}
  for(let j=Math.round(H*.3);j<H;j++)if(strict?(rows[j][0]>max*.25&&rows[j][0]>=rows[j][2]*.6):rows[j][0]>max*.35)return {y:j,cx:rows[Math.min(H-1,j+8)][1]||rows[j][1]};return {y:Math.round(H*.55),cx:W/2}}
const outfitTest=(r,g,b)=>!isSkin(r,g,b)&&!isHair(r,g,b);

const CACHE=new Map(),META=new Map();const MEAS=new Map();const HKF=new Map();let FACEW=196;let REFH=0;
/* 같은 줄 인물은 같은 축척: 앞모습에서 잰 몸 높이로 옆 · 뒤 인물의 목 줄을 정한다 */
function meas(set,fi,kind){const fig=set[fi];if(MEAS.has(fig))return MEAS.get(fig);const test=kind==="hair"?isWhite:outfitTest;const f0=set[0];const m0=dressTop(f0,test,kind!=="hair");const body=f0.height-m0.y;
  let m;if(fi===0)m={y:m0.y,cx:m0.cx,body};else{const y=Math.max(0,fig.height-body);m={y,cx:rowCenter(fig,Math.min(fig.height-1,y+10),test),body}}MEAS.set(fig,m);return m}
function rowCenter(c,y,test){const x=c.getContext("2d",{willReadFrequently:true}),d=x.getImageData(0,y,c.width,1).data;let n=0,s=0,n2=0,s2=0;for(let i=0;i<c.width;i++){const p=i*4;if(d[p+3]>60){n2++;s2+=i;if(test(d[p],d[p+1],d[p+2])){n++;s+=i}}}return n>4?s/n:n2?s2/n2:c.width/2}
/* 머리카락 = 머리카락 색 픽셀 중 큰 덩어리만. 눈동자 · 눈썹 · 입처럼 얼굴 안의 작은 갈색 덩어리는 빼서 머리 색을 바꿔도 얼굴이 지워지지 않게 */
function hairMask(d,W,H){const lab=new Int32Array(W*H),sizes=[0];let n=0,total=0;const st=[];
  for(let q=0;q<W*H;q++){const p=q*4;if(lab[q]||!d[p+3]||!isHair(d[p],d[p+1],d[p+2]))continue;n++;let s=0;st.push(q);lab[q]=n;
    while(st.length){const v=st.pop();s++;const x=v%W,y=(v-x)/W;for(const u of [x>0?v-1:-1,x<W-1?v+1:-1,y>0?v-W:-1,y<H-1?v+W:-1]){if(u<0||lab[u])continue;const pp=u*4;if(d[pp+3]&&isHair(d[pp],d[pp+1],d[pp+2])){lab[u]=n;st.push(u)}}}
    sizes.push(s);total+=s}
  const keep=sizes.map(s=>s>=total*.04?1:0);const m=new Uint8Array(W*H);let hs=0;for(let q=0;q<W*H;q++)if(lab[q]&&keep[lab[q]]){m[q]=1;hs++}
  /* 머리카락 안의 밝은 부분(빛 반사)은 머리카락에 둘러싸인 구멍이라 함께 칠한다. 얼굴은 목으로 이어져 바깥에 닿으므로 구멍이 아니다 */
  const seen=new Uint8Array(W*H);for(let q=0;q<W*H;q++){if(m[q]||seen[q]||!d[q*4+3])continue;const comp=[];let open=false;st.push(q);seen[q]=1;
    while(st.length){const v=st.pop();comp.push(v);const x=v%W,y=(v-x)/W;if(x===0||y===0||x===W-1||y===H-1)open=true;for(const u of [x>0?v-1:-1,x<W-1?v+1:-1,y>0?v-W:-1,y<H-1?v+W:-1]){if(u<0||seen[u]||m[u])continue;if(!d[u*4+3]){open=true;continue}seen[u]=1;st.push(u)}}
    if(!open&&comp.length<hs*.3)comp.forEach(v=>m[v]=1)}
  return m}
/* 얼굴 = 얼굴 가운데에서 머리카락을 넘지 않고 이어지는 부분(눈 · 입 · 볼 · 목 포함). 옷 줄 위에서 얼굴이 아닌 곳은 모두 머리카락(빛 반사 포함) */
function faceMask(d,hair,W,H,cx,cut){const f=new Uint8Array(W*H);let top=0;for(;top<cut;top++){let any=false;for(let i=0;i<W;i++)if(d[(top*W+i)*4+3]>60){any=true;break}if(any)break}
  /* 얼굴 씨앗: 가운데에 가까운 살색 픽셀(옆모습은 얼굴이 한쪽으로 치우쳐 있어 줄 전체를 찾는다) */
  /* 가장 긴 살색 구간의 가운데를 씨앗으로(귀처럼 머리카락에 둘러싸인 작은 살색은 고르지 않음) */
  let seed=-1,bestLen=0;for(const fy of [.5,.56,.62,.68,.74,.8]){const y=Math.round(top+(cut-top)*fy);let run=0;for(let x=0;x<=W;x++){const q=y*W+x,p=q*4;const ok=x<W&&d[p+3]>60&&!hair[q]&&isSkin(d[p],d[p+1],d[p+2]);if(ok)run++;else{if(run>bestLen){bestLen=run;seed=y*W+x-Math.ceil(run/2)}run=0}}}
  if(seed<0)return f;
  /* 머리 가장자리의 가는 틈으로 새지 않게 머리카락을 3px 넓혀 벽으로 쓴다 */
  const R=3,wall=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(hair[y*W+x])for(let dy=-R;dy<=R;dy++)for(let dx=-R;dx<=R;dx++){const yy=y+dy,xx=x+dx;if(yy>=0&&yy<H&&xx>=0&&xx<W)wall[yy*W+xx]=1}
  const st=[seed];f[seed]=1;
  while(st.length){const v=st.pop();const x=v%W,y=(v-x)/W;for(const u of [x>0?v-1:-1,x<W-1?v+1:-1,y>0?v-W:-1,y<H-1?v+W:-1]){if(u<0||f[u]||wall[u]||d[u*4+3]<=60)continue;f[u]=1;st.push(u)}}
  /* 벽에 막혀 못 들어간 얼굴 가장자리는 얼굴 쪽에 붙은 머리카락 아닌 픽셀만 되돌린다 */
  for(let k=0;k<R;k++){const add=[];for(let v=0;v<W*H;v++){if(f[v]||hair[v]||d[v*4+3]<=60)continue;const x=v%W;if((x>0&&f[v-1])||(x<W-1&&f[v+1])||(v>=W&&f[v-W])||(v<W*H-W&&f[v+W]))add.push(v)}add.forEach(v=>f[v]=1)}
  return f}
/* dir: 0 앞 · 1 왼쪽 · 2 오른쪽 · 3 뒤 */
/* 목 줄 = 얼굴 아래 ~ 옷 줄 사이에서 가운데 살색 폭이 가장 좁은 줄. 여기서 머리와 몸을 잇는다 */
function neckRow(d,W,cut,cx,skip){let best=cut,bw=1e9;const x0=Math.max(0,Math.min(W-1,Math.round(cx)));for(let j=Math.round(cut)-1;j>cut*.86;j--){const ok=i=>{const q=j*W+i,p=q*4;return d[p+3]>60&&!(skip&&skip[q])&&isSkin(d[p],d[p+1],d[p+2])};if(!ok(x0))continue;let l=x0,r=x0;while(l>0&&ok(l-1))l--;while(r<W-1&&ok(r+1))r++;const w=r-l+1;if(w<bw){bw=w;best=j}}return best}
/* 턱 = 얼굴 폭이 가장 넓은 줄 아래로 폭이 절반 아래로 줄어드는 첫 줄(목이 시작하는 곳) */
function chin(face,W,H,lim){lim=Math.min(H,Math.round(lim));const w=new Int32Array(H),sx=new Float64Array(H);for(let q=0;q<W*lim;q++)if(face[q]){const y=(q/W)|0;w[y]++;sx[y]+=q%W}let my=0;for(let y=0;y<lim;y++)if(w[y]>w[my])my=y;if(w[my]<6)return null;for(let y=my;y<lim;y++)if(w[y]<w[my]*.55)return {y,x:sx[my]/w[my]};return null}
function compose(look,dir){const key=KEYS.map(k=>look[k]|0).join(".")+"|"+dir;if(CACHE.has(key))return CACHE.get(key);
  const hs=HAIR[look.hair|0]||HAIR[0],os=OUTF[look.outfit|0]||OUTF[0];const fi=dir===3?2:dir===0?0:1;const flip=dir===2;
  const hf=A.hair[look.hair|0][fi],of=A.out[look.outfit|0][fi];if(!hf||!of)return null;
  const hm=meas(A.hair[look.hair|0],fi,"hair"),om=meas(A.out[look.outfit|0],fi,"out");const BODY=150;
  const hi=look.hair|0;if(dir!==0&&!HKF.has(hi))compose(look,0);const hk=BODY/hm.body*(HKF.get(hi)||1),ok=BODY/om.body;
  const headH=hm.y*hk,W=Math.max(hf.width*hk,of.width*ok)*1.5,H=headH+BODY+headH*.25;const top=headH*.25;
  const c=mk(W,H),x=c.getContext("2d",{willReadFrequently:true});const neckY=top+headH,cx=W/2;
  // 1) 몸: 옷 시트 인물의 턱 아래(그 인물의 목 · 깃 · 어깨 그대로) — 목은 몸과 같은 그림에서 와서 끊기지 않는다
  const ob=mk(of.width*ok,of.height*ok),obx=ob.getContext("2d",{willReadFrequently:true});obx.drawImage(of,0,0,ob.width,ob.height);
  let oNeck,oFx;{const OW=ob.width,OH=ob.height,id=obx.getImageData(0,0,OW,OH),d=id.data,big=hairMask(d,OW,OH),face=faceMask(d,big,OW,OH,Math.round(om.cx*ok),Math.round(om.y*ok)),ch=chin(face,OW,OH,om.y*ok);
    oNeck=ch?ch.y:om.y*ok;oFx=ch?ch.x:om.cx*ok;const cut=ch?oNeck-2:oNeck-BODY*.05,hz=om.y*ok+BODY*.3;
    for(let j=0;j<OH;j++)for(let i=0;i<OW;i++){const q=j*OW+i,p=q*4;if(j<cut){d[p+3]=0;continue}if(!d[p+3])continue;const r=d[p],g=d[p+1],b=d[p+2];if(j<om.y*ok&&!(((ch&&realSkin(r,g,b)))||(outfitTest(r,g,b)&&!realSkin(r,g,b)&&Math.max(r,g,b)>=120&&d[p+3]>200)))d[p+3]=0;else if(j<hz&&(big[q]||isHair(r,g,b)))d[p+3]=0;else if(isPink(d[p],d[p+1],d[p+2])&&(look.outC|0))tint(d,p,OPT.outC[look.outC|0][0],205)}obx.putImageData(id,0,0)}
  // 2) 머리: 헤어 시트 인물의 턱 위 + 그 아래로 내려오는 머리카락
  const hb=mk(hf.width*hk,hf.height*hk),hbx=hb.getContext("2d",{willReadFrequently:true});hbx.drawImage(hf,0,0,hb.width,hb.height);
  let hNeck,hFx,hCh;{const id=hbx.getImageData(0,0,hb.width,hb.height),d=id.data,big=hairMask(d,hb.width,hb.height),face=faceMask(d,big,hb.width,hb.height,Math.round(hm.cx*hk),Math.round(hm.y*hk)),ch=chin(face,hb.width,hb.height,hm.y*hk);hCh=ch;
    /* 얼굴 크기 맞추기: 머리 그림마다 얼굴 폭이 달라 머리 크기가 들쭉날쭉 → 앞모습 얼굴 폭을 FACEW로 맞춘다 */
    if(fi===0&&!HKF.has(hi)){let x0=1e9,x1=-1;for(let q=0;q<face.length;q++)if(face[q]){const xx=q%hb.width;if(xx<x0)x0=xx;if(xx>x1)x1=xx}window.__FW=(window.__FW||{});window.__FW[hi]=x1-x0+1;if(FACEW&&x1>x0){HKF.set(hi,FACEW/(x1-x0+1));return compose(look,dir)}else HKF.set(hi,1)}
    hNeck=ch?ch.y:hm.y*hk;hFx=ch?ch.x:hm.cx*hk;const cut=hNeck+2,band=ch?1e9:hNeck-BODY*.14;
    for(let j=0;j<hb.height;j++)for(let i=0;i<hb.width;i++){const q=j*hb.width+i,p=q*4;if(!d[p+3])continue;const hair=j<cut&&j<band?!face[q]:big[q]===1;if(!hair&&!(j<cut&&(face[q]||(!hCh&&realSkin(d[p],d[p+1],d[p+2]))))){d[p+3]=0;continue}if(hair&&(look.hairC|0))tint(d,p,OPT.hairC[look.hairC|0][0],108)}hbx.putImageData(id,0,0)}
  const ox=cx-om.cx*ok,bodyTop=neckY-om.y*ok,hbb=bbox(hbx,hb.width,hb.height),hx=dir===0?ox+oFx-hFx:cx-hm.cx*hk+(fi===1?hbb.w*.14:0),shirtY=bodyTop+om.y*ok,hTop=hbb.y;let headTop=bodyTop+oNeck-hNeck;
  /* 얼굴이 안 보이는 뒷모습은 앞모습에서 잰 「머리 꼭대기 ~ 옷 줄」 거리를 그대로 쓴다 */
  if(dir!==0){const fk=KEYS.map(k=>look[k]|0).join(".")+"|0";if(!META.has(fk))compose(look,0);const fm=META.get(fk);if(fm!=null)headTop=shirtY-hTop-fm-(fi===1?BODY*.03:0)}
  META.set(key,shirtY-(headTop+hTop));
  x.drawImage(ob,ox,bodyTop);
  x.drawImage(hb,hx,headTop);
  // 3) 소품
  const a=look.acc|0;if(a&&A.acc[a-1]){const ac=A.acc[a-1];const t=mk(ac.width,ac.height),tx=t.getContext("2d",{willReadFrequently:true});tx.drawImage(ac,0,0);
    if(look.accC|0){const id=tx.getImageData(0,0,t.width,t.height),d=id.data;for(let p=0;p<d.length;p+=4)if(d[p+3]&&isPink(d[p],d[p+1],d[p+2]))tint(d,p,OPT.accC[look.accC|0][0],205);tx.putImageData(id,0,0)}
    // 머리 상자
    const hbox=bbox(hbx,hb.width,Math.round(hm.y*hk));const hw=hbox.w,hh=hbox.h,hl=hx+hbox.x,ht=headTop+hbox.y;
    let w,h,px,py;
    if(a===1){w=hw*.46;h=w*t.height/t.width;px=hl+hw*(dir===3?.28:.74)-w/2;py=ht-h*.15}
    else if(a===2){w=hw*.3;h=w*t.height/t.width;px=hl+hw*(dir===1?.18:.8)-w/2;py=ht+hh*.16}
    else if(a===3){w=hw*1.3;h=w*t.height/t.width;px=hl+hw/2-w/2;py=ht+hh*.38-h}
    else{w=hw*1.02;h=w*t.height/t.width;px=hl+hw/2-w/2;py=ht-hh*.05}
    x.save();if(a===4){x.beginPath();x.rect(0,0,c.width,ht+hh*.3);x.clip()}x.drawImage(t,px,py,w,h);x.restore()}
  let out=trim(c,0,0,c.width,c.height);const NECK=neckY-(out._oy||0);
  if(flip){const f=mk(out.width,out.height),fx=f.getContext("2d");fx.translate(out.width,0);fx.scale(-1,1);fx.drawImage(out,0,0);out=f}
  out._neck=NECK;CACHE.set(key,out);return out}
function bbox(x,w,h){const d=x.getImageData(0,0,w,Math.max(1,h)).data;let x0=w,y0=h,x1=0,y1=0;for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(d[(j*w+i)*4+3]>40){if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j}return {x:x0,y:y0,w:Math.max(1,x1-x0),h:Math.max(1,y1-y0)}}

/* 그리기: (x, footY)에 발을 두고 height 높이로 */
function normLook(L){L=L||defLook;const o={};KEYS.forEach(k=>{const n=OPT[k].length;const v=L[k];o[k]=Number.isInteger(v)&&v>=0?v%n:defLook[k]});return o}
/* 모든 캐릭터를 같은 비율로: 그림 전체 높이가 아니라 몸(BODY)과 얼굴 폭 기준으로 크기를 정한다. 머리 모양이 높아도 몸 · 얼굴 크기는 같다 */
function drawGirl(ctx,x,footY,height,look,dir,t,ph,idle){if(!A.hair.length)return;const c=compose(normLook(look),dir|0);if(!c)return;if(!REFH){const r=compose(normLook(defLook),0);REFH=r?r.height:c.height}const s=height/REFH,w=c.width*s,h=c.height*s;const bob=t?Math.abs(Math.sin(t))*height*.025:0;if(ph==null&&idle==null){ctx.drawImage(c,x-w/2,footY-h-bob,w,h);return}
  /* 코드 리깅(임시): 다리 · 팔 · 머리를 그림에서 잘라 따로 움직인다. 걸을 땐 다리를 번갈아 들고 팔을 흔들고 머리가 끄덕이고,
     서 있을 땐 머리를 천천히 갸웃하고 팔이 숨 쉬듯 살짝 흔들린다.
     shortcut: 팔이 몸통에 붙은 옷은 실루엣 바깥 24%를 팔로 어림잡는다 — Higgsfield 걷기 프레임이 생기면 프레임 교체로 바꿀 것 */
  const CW=c.width,CH=c.height,hip=CH*.915,cut=CH*.93,mv=ph!=null,sw=mv?Math.sin(ph):0,L0=x-w/2,T0=footY-h,side=(dir|0)===1||(dir|0)===2,NK=c._neck||CH*.42,it=idle||0;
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
A.ready=Promise.all(Object.entries(SRC).map(([k,s])=>loadImg(s).then(i=>[k,i]))).then(list=>{const I=Object.fromEntries(list);
  FL_ORDER.forEach((names,si)=>{const cells=blobs(keyed(I["fl"+(si+1)],false),4,3);names.forEach((n,i)=>{if(cells[i])A.fl[n]=cells[i]})});
  const ic=blobs(unwhite(keyed(I.icons,false)),4,4);
  ICON_ORDER.forEach((n,i)=>{if(ic[i])A.icon[n]=toURL(n==="gate"?holes(ic[i]):ic[i])});
  A.soil=blobs(keyed(I.soil,false),2,3);
  A.thumb=blobs(clearGrid(keyed(I.thumbs,false),4,3,8),4,3);A.thumbURL=Object.fromEntries(THUMB_ORDER.map((n,i)=>[n,A.thumb[i]?toURL(A.thumb[i]):""]));
  A.acc=figures(keyed(I.acc,true)).flat();
  const fh={hairA:figures(keyed(I.hairA,true)),hairB:figures(keyed(I.hairB,true)),outA:figures(keyed(I.outA,true)),outB:figures(keyed(I.outB,true))};
  A.debug=fh;
  A.hair=HAIR.map(h=>h.f.map(i=>(fh[h.s][h.r]||[])[i]));
  A.out=OUTF.map(o=>o.f.map(i=>(fh[o.s][o.r]||[])[i]));
  return A});
Object.assign(A,{normLook,OPT,KEYS,defLook,randomLook,drawGirl,compose,FL_ORDER,toURL});
window.ART=A;
})();
