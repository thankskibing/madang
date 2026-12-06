/* ===== 마당 탭 (IA: 나의 마당 = 마음 날씨 · 내 마당 · 마을) — 섬 장면은 포근 섬 생활 그림 ===== */
(function(){
const {loadSheet,loadImage,drawCell}=window.ISLE;
const {OPT,randomLook,defLook,drawGirl}=window.ART;
/* 솔리드 아이콘(UI): 사용자 요청 2026-12-06 — 우측 버튼 · 탭바. 토스 DS처럼 둥근 면 아이콘, currentColor 한 색 */
const SI={
drop:'<path d="M12 2.8c3.6 4.4 6.5 8 6.5 11.7a6.5 6.5 0 0 1-13 0c0-3.7 2.9-7.3 6.5-11.7z"/>',
sun:'<circle cx="12" cy="12" r="5"/><path stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M12 2v1.5M12 20.5V22M2 12h1.5M20.5 12H22M4.9 4.9 6 6M18 18l1.1 1.1M4.9 19.1 6 18M18 6l1.1-1.1"/>',
book:'<path d="M11 5.6C9.4 4.5 7.4 4 5 4c-.9 0-1.7.1-2.3.2-.4.1-.7.5-.7.9v12.5c0 .6.5 1 1.1.9.6-.1 1.2-.1 1.9-.1 2.3 0 4.3.6 6 1.8zm2 14.2c1.7-1.2 3.7-1.8 6-1.8.7 0 1.3 0 1.9.1.6.1 1.1-.3 1.1-.9V5.1c0-.4-.3-.8-.7-.9C20.7 4.1 19.9 4 19 4c-2.4 0-4.4.5-6 1.6z"/>',
face:'<path fill-rule="evenodd" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zM8.6 8.8a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm6.8 0a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm-7.2 5.4a.9.9 0 0 0-.4 1.2A4.8 4.8 0 0 0 12 18a4.8 4.8 0 0 0 4.2-2.6.9.9 0 1 0-1.6-.8A3 3 0 0 1 12 16.2a3 3 0 0 1-2.6-1.6.9.9 0 0 0-1.2-.4z"/>',
star:'<path d="M10.9 2.9a1.2 1.2 0 0 1 2.2 0l2.2 4.6 5 .7a1.2 1.2 0 0 1 .7 2.1l-3.7 3.5.9 5a1.2 1.2 0 0 1-1.8 1.3L12 17.7l-4.5 2.4a1.2 1.2 0 0 1-1.8-1.3l.9-5-3.7-3.5a1.2 1.2 0 0 1 .7-2.1l5-.7z"/>',
pad:'<path fill-rule="evenodd" d="M7.5 6h9a5.5 5.5 0 0 1 5.4 6.6l-.9 4.4a2.5 2.5 0 0 1-4.3 1.2L14.6 16H9.4l-2.1 2.2A2.5 2.5 0 0 1 3 17l-.9-4.4A5.5 5.5 0 0 1 7.5 6zM8 9a.9.9 0 0 0-.9.9v1.2H5.9a.9.9 0 0 0 0 1.8h1.2v1.2a.9.9 0 0 0 1.8 0v-1.2h1.2a.9.9 0 0 0 0-1.8H8.9V9.9A.9.9 0 0 0 8 9zm8.6.2a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zm-1.8 2.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2z"/>',
vil:'<path fill-rule="evenodd" d="M7 3h10a2 2 0 0 1 2 2v15a1 1 0 0 1-1 1h-5v-4h-2v4H6a1 1 0 0 1-1-1V5a2 2 0 0 1 2-2zM8.5 6.5h2v2h-2zM13.5 6.5h2v2h-2zM8.5 10.5h2v2h-2zM13.5 10.5h2v2h-2zM8.5 14.5h2v2h-2zM13.5 14.5h2v2h-2z"/>',
town:'<path fill-rule="evenodd" d="M12 2a7.5 7.5 0 0 0-7.5 7.5c0 5.3 6.3 11.7 6.6 12a1.3 1.3 0 0 0 1.8 0c.3-.3 6.6-6.7 6.6-12A7.5 7.5 0 0 0 12 2zm0 10.3a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6z"/>',
paint:'<path fill-rule="evenodd" d="M12 2C6.5 2 2 6.2 2 11.5 2 16.2 5.8 20 10.5 20c1.2 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.2 0-.9.7-1.5 1.5-1.5H15c3.9 0 7-2.9 7-6.5C22 4.8 17.5 2 12 2zM7 10a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm3-4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>',
home:'<path d="M10.6 3.5a2.2 2.2 0 0 1 2.8 0l7 5.9c.4.4.6.9.6 1.4V19a2 2 0 0 1-2 2h-3.5a.5.5 0 0 1-.5-.5V16a2 2 0 0 0-4 0v4.5a.5.5 0 0 1-.5.5H5a2 2 0 0 1-2-2v-8.2c0-.5.2-1 .6-1.4z"/>',
flag:'<path d="M5 3a1 1 0 0 1 1 1v.4c1.3-.6 2.7-.9 4-.6 1.6.4 2.8 1.4 4.6 1.4 1.3 0 2.5-.4 3.5-.9a.9.9 0 0 1 1.3.8v8.6c0 .4-.2.7-.5.9-1.3.8-2.8 1.2-4.3 1.2-2 0-3.3-1-4.8-1.3-1.2-.3-2.6 0-3.8.6V20a1 1 0 1 1-2 0V4a1 1 0 0 1 1-1z"/>',
chart:'<path fill-rule="evenodd" d="M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zm2 9.5a1 1 0 0 0-1 1V17a1 1 0 1 0 2 0v-3.5a1 1 0 0 0-1-1zm4-5a1 1 0 0 0-1 1V17a1 1 0 1 0 2 0V8.5a1 1 0 0 0-1-1zm4 3a1 1 0 0 0-1 1V17a1 1 0 1 0 2 0v-5.5a1 1 0 0 0-1-1z"/>',
tree:'<path d="M12 2a6 6 0 0 1 5.9 7A4.5 4.5 0 0 1 16 17.8h-3V21a1 1 0 1 1-2 0v-3.2H8A4.5 4.5 0 0 1 6.1 9 6 6 0 0 1 12 2z"/>',
flower:'<circle cx="12" cy="6.6" r="3.8"/><circle cx="17.1" cy="10.3" r="3.8"/><circle cx="15.2" cy="16.4" r="3.8"/><circle cx="8.8" cy="16.4" r="3.8"/><circle cx="6.9" cy="10.3" r="3.8"/><circle cx="12" cy="12" r="2.6" style="fill:var(--ic-bg,#fff)"/>',
heart:'<path d="M12 20.6c-.3 0-.6-.1-.8-.3C6.4 16.3 3 13.2 3 9.3 3 6.4 5.2 4.2 8 4.2c1.6 0 3 .7 4 1.9 1-1.2 2.4-1.9 4-1.9 2.8 0 5 2.2 5 5.1 0 3.9-3.4 7-8.2 11-.2.2-.5.3-.8.3z"/>',
me:'<circle cx="12" cy="7.5" r="4.5"/><path d="M3.5 19.5c.8-3.7 4.3-6 8.5-6s7.7 2.3 8.5 6a1.3 1.3 0 0 1-1.3 1.5H4.8a1.3 1.3 0 0 1-1.3-1.5z"/>'};
const si=k=>`<svg class="si" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${SI[k]}</svg>`;
const AI=k=>`<img class="ai" src="${(window.ART.icon||{})[k]||""}" alt="" aria-hidden="true">`;
const wIcon=k=>window.WICON(k);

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
const YIMG={};let NOWATER=false;
/* 마당 배경의 연두(잔디·나무)만 초록 쪽으로 돌린다(사용자 요청). 길·문·집 같은 다른 색은 그대로. 이미지마다 한 번만 */
const GREEN=new WeakMap();
function greenify(img){let o=GREEN.get(img);if(o)return o;o=document.createElement("canvas");o.width=img.naturalWidth;o.height=img.naturalHeight;o.naturalWidth=o.width;o.naturalHeight=o.height;
  const x=o.getContext("2d");x.drawImage(img,0,0);const D=x.getImageData(0,0,o.width,o.height),d=D.data;
  for(let i=0;i<d.length;i+=4){const r=d[i],g=d[i+1],b=d[i+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b),ch=mx-mn;if(ch<25||mx!==g)continue;
    const h=60*((b-r)/ch+2),w=Math.max(0,1-Math.abs(h-85)/35);if(!w)continue;const a=.3*w,c=Math.cos(a),s=Math.sin(a);
    d[i]=r*(.213+.787*c-.213*s)+g*(.715-.715*c-.715*s)+b*(.072-.072*c+.928*s);
    d[i+1]=r*(.213-.213*c+.143*s)+g*(.715+.285*c+.140*s)+b*(.072-.072*c-.283*s);
    d[i+2]=r*(.213-.213*c-.787*s)+g*(.715-.715*c+.715*s)+b*(.072+.928*c+.072*s);
    const L=.3*d[i]+.59*d[i+1]+.11*d[i+2],q=.5*w,m=1-.1*w;for(let j=0;j<3;j++)d[i+j]=(d[i+j]+(L-d[i+j])*q)*m}
  x.putImageData(D,0,0);GREEN.set(img,o);return o}
function yardImg(y){const k=`assets/yard4_${String(HOUSE_IDS[(y&&y.house)|0]|0).padStart(2,"0")}.jpg`;if(!(k in YIMG)){YIMG[k]=null;loadImage(k).then(i=>{YIMG[k]=i},()=>{})}return YIMG[k]}
const myYard=g=>{const y=g.yard||{};return {roof:y.roof|0,water:0,house:Math.min(HOUSES.length-1,y.house|0),cp:Number.isInteger(y.cp)?y.cp:-1,yt:Math.min(6,y.yt|0),wall:Number.isInteger(y.wall)?y.wall:-1,floor:y.floor|0,tree:y.tree|0,dog:y.dog|0,props:Array.isArray(y.props)?y.props.slice():[]}};
/* 마당 꾸미기(임시 코드 그림): 집 모양 · 앞마당 바닥 · 나무 · 반려견 · 소품 */
/* v4 마당: 집과 가운데 장식이 구워진 배경(samples/kit3/compose5.py 가 만듦). 집 번호 = 배경 파일 번호 */
const HOUSE_IDS=[0,1,3,4,6,7,8,10,11,12,17,14,16,18],HOUSES=["마당 기본집","조선 기와집","경성 문화주택","경성 개량한옥","한국 가정집","한국 모던 주택","한국 부잣집","프랑스 샤토","프로방스 돌집","벨에포크 빌라","일본 교외 주택","천국 집","난쟁이 오두막","동화 돌탑 오두막"],FLOORS=["잔디","돌바닥","나무 데크","벽돌"],TREES=["없음","벚나무","소나무","단풍나무"];
/* 마당 소품 고르기(사용자 요청): 가운데 장식 · 나무 · 담장(+어울리는 대문). 그림은 assets/yp/(Higgsfield 시트에서 잘라냄, samples/kit3/yardparts.py).
   -1 = 집에 맞는 기본값. 나무 0(사과나무)과 담장 0(돌담)은 배경에 그려져 있어 따로 그리지 않는다 */
const YCP=["한옥 우물","돌 물확","프랑스 분수","잉어 연못","대리석 분수","소원 우물","3단 분수","꽃 분수","조개 분수"],
  YTREE=["사과나무","벚나무","둥근 나무","단풍나무","천국 나무","요정 나무집","소나무"],YTID=[0,2,3,5,6,7,4],/* 뾰족 나무는 뒤 사과나무가 비쳐서 뺌. 소나무는 사용자 요청으로 다시 넣고 1.3배로 그려 덮음 */
  YWALL=["돌담","한옥 기와담","하얀 울타리","산울타리","프랑스 철책","대나무 울타리","구름 담","넝쿨 울타리"],WGATE=[-1,0,1,5,2,3,4,5],
  CP_OF={1:0,4:0,0:1,3:1,6:1,7:1,8:1,10:2,11:2,12:2,17:3,14:4,16:5,18:5},
  ydef=(k,h)=>k==="cp"?CP_OF[HOUSE_IDS[h]]|0:k==="wall"?([1,4].includes(HOUSE_IDS[h])?1:0):0,
  yval=(y,k)=>y&&y[k]>=0?y[k]:ydef(k,(y&&y.house)|0),YLIST={cp:YCP,yt:YTREE,wall:YWALL},
  YPI={},ypImg=n=>{if(!(n in YPI)){YPI[n]=null;loadImage(`assets/yp/${n}.webp`).then(i=>{YPI[n]=i},()=>{})}return YPI[n]},
  TREEPOS=[[.12,.195,.27],[.06,.305,.23],[.03,.44,.19]];/* 배경 양옆 사과나무 3그루씩을 덮는 자리(밑동 x, 밑동 y, 폭) */
/* 꾸미기 미리보기: 마당 전체에 고른 가운데 장식 · 나무 · 담장을 마당과 같은 자리 · 비율로 얹는다 */
function yardPrev(cv,Y){const L=n=>n?loadImage(n).catch(()=>null):null,cp=yval(Y,"cp"),t=yval(Y,"yt"),wv=yval(Y,"wall");
  Promise.all([L(hImg(Y.house)),L(`assets/yp/cp${cp}.webp`),L(t&&`assets/yp/yt${YTID[t]}.webp`),L(wv&&`assets/yp/wall${wv}.webp`),L(wv&&`assets/yp/gate${WGATE[wv]}.webp`)]).then(([bg,ci,ti,wi,gi])=>{
    if(!bg||!cv.isConnected||cv._k!==JSON.stringify(Y))return;const W=cv.width,H=cv.height,x=cv.getContext("2d"),iw=bg.naturalWidth,ih=bg.naturalHeight;
    const spr=(im,px,yb,w)=>{if(!im)return;const ww=w*W,hh=ww*im.height/im.width;x.drawImage(im,px*W-ww/2,yb*H-hh,ww,hh)};
    x.drawImage(bg,0,0,W,H);if(wv)for(let yy=.795;yy<.951;yy+=.061)x.drawImage(bg,0,.734*ih,iw,.061*ih,0,yy*H,W,.061*H+1);
    if(t)TREEPOS.forEach(([px,yb,w])=>{w*=YTID[t]===4?1.3:1;spr(ti,px,yb,w);spr(ti,1-px,yb,w)});spr(ci,.5,.605,.26);
    if(wi){const h=.111*H,sx=W/2*wi.height/h;x.drawImage(wi,0,0,sx,wi.height,0,.943*H-h,W/2,h);x.drawImage(wi,wi.width-sx,0,sx,wi.height,W/2,.943*H-h,W/2,h)}spr(gi,.5,.947,.46)})}
let OBST=[];
/* 코드로 그린 나무·강아지·소품은 뺌(그림은 Higgsfield 것만). Higgsfield 소품이 생기면 여기에 장애물로 다시 넣기 */
function setObst(Y){OBST=[]}
function loadAll(){if(LOADING)return LOADING;
  LOADING=Promise.all([loadImage("assets/yard4_00.jpg"),loadSheet("assets/isle_props_clean.webp?v=2",3,4,{key:false}),loadSheet("assets/pets.webp",3,4,{auto:true})]).then(([b,p,pt])=>{IMG.bg=b;IMG.props=p;IMG.pets=pt;
    return window.ART.ready.then(A=>{IMG.f=A.fl;IMG.soil=A.soil})});
  return LOADING}

/* ---------- 저장 ---------- */
const NOW=Date.now();
/* 이웃 방명록: 맘카페 커뮤니티 말투 + 2026년 10~11월 유행 밈(사용자 요청 2026-12-06). 이미 저장된 예전 문구도 이걸로 바꿔 보여 준다 */
const GBM={v1:"나 왜 이 순간이 영원할 것 같지?",v2:"마당 꽃 너무 예뻐요ㅎㅎ 따뜻하게 쉬세요~",v3:"안냥~ 이거 제 이모지야🤨",v4:"지나가다 들렀어요~ 요즘 찹쌀떡 대란이라던데 하나 놓고 가요🍡 토닥토닥.."};
function GS(){const s=CS();const g=s.gd=s.gd||{};
  if(!g.v){g.v=1;g.plots={};[["0","i:0"],["1","daisy"],["2","i:2"],["4","tulip"],["5","pansy"],["6","i:1"],["9","poppy"]].forEach(([i,k],n)=>{if(FLOWERS.find(f=>f[0]===k))g.plots[i]={k,d:dk(new Date(NOW-86400000*(n+1)))}});
    g.deco={sign:1,bird:0,tea:0};g.look=null;g.sent={};g.water={};g.crit=["co"];
    g.gb=[{id:"v1",from:"새벽 해바라기 마당",look:randomLook(11),msg:GBM.v1,m:35,read:0},{id:"v2",from:"느린 호야 마당",look:randomLook(23),msg:GBM.v2,m:140,read:0},{id:"v3",from:"봄비 아네모네 마당",look:randomLook(37),msg:GBM.v3,m:400,read:1},{id:"v4",from:"조용한 라벤더 마당",look:randomLook(51),msg:GBM.v4,m:1500,read:1}].map(x=>({...x,t:NOW-x.m*60000}));
    CSsave(s)}
  (g.gb||[]).forEach(v=>{if(GBM[v.id])v.msg=GBM[v.id]});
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
const ASP=1536/2720,WY0=.33,WY1=.785;  // 걸을 수 있는 세로 범위: 집 앞 테라스 ~ 담 위
/* 꽃 자리(사용자 요청 2026-12-06): 길로 나뉜 잔디 네 칸에 똑같이 4줄 × 4칸(분수 쪽 모서리 한 칸 뺀 15칸).
   길이 만나는 가운데 쪽에서 시작해 바깥으로 놓고, 멀수록(위로 갈수록) 작고 촘촘하게(PSC). 좌우·위아래는 거울 대칭 */
const PSC=y=>1+(y-.6)*.8;
const PLOTS=(()=>{const out=[];/* 5줄 × 5칸(사용자 요청 2026-12-06). 예전 4×4 칸을 먼저 넣고 늘어난 칸은 뒤에 붙여, 이미 심은 꽃 자리(번호)가 그대로 */
  for(const old of [1,0])for(const [y0,dir] of [[.478,-1],[.652,1]]){let y=y0;for(let r=0;r<5;r++){const sc=PSC(y);
  for(let c=0;c<5;c++){if(!r&&!c)continue;/* 분수에 가장 가까운 한 칸은 비움 */if((r<4&&c<4)!==!!old)continue;const x=.43-(.06+c*.04)*sc;/* 꽃 사이가 거의 안 보이게: 칸 간격 .04, 줄 간격 .028 */out.push({x:+x.toFixed(4),y:+y.toFixed(4)},{x:+(1-x).toFixed(4),y:+y.toFixed(4)})}y+=dir*.028*sc}}return out})();
const DOOR={x:.5,y:.33},MAIL={x:.62,y:.335},HOST={x:.38,y:.345},START={x:.5,y:.7};
const DECO={bird:{x:.80,y:.66,col:1,h:.085,name:"새집"},tea:{x:.30,y:.80,col:2,h:.06,name:"찻상 그루터기"}};
const VSLOT=[[.3,.57],[.7,.57],[.12,.57],[.88,.57],[.47,.7],[.53,.76]];
const FL_H=.036;
function walkable(x,y){if(y<WY0||y>WY1||x<.02||x>.98)return false;if((x<.16||x>.84)&&y<.43)return false;  // 양옆 사과나무
  // shortcut: 가운데 장식은 배경에 구워져 있어 뒤로 지나가도 가려지지 않음, 받침 둘레만 막음. 장식을 따로 그리게 되면 고칠 것
  if(((x-.5)/.14)**2+((y-.555)/.08)**2<1)return false;/* 우물 · 분수 몸통과 그 뒤(발이 거기 오면 그림 위에 그려짐)까지 */for(const o of OBST)if(Math.hypot((x-o[0])*ASP,y-o[1])<o[2])return false;return true}
/* 이웃이 멈춰 설 자리(사용자 요청 2026-12-06): 되도록 길 위. 잔디라면 몸이 꽃 자리를 가리지 않는 곳만.
   길 = 세로 길 · 가로 길 · 분수 광장 · 집 앞 마당(배경 그림 기준 대략값) */
const onPath=(x,y)=>(Math.abs(x-.5)<.06&&y>.33&&y<.82)||(y>.548&&y<.59)||((x-.5)/.23)**2+((y-.565)/.075)**2<1||(x>.21&&x<.79&&y<.335);
const nbSpot=(x,y)=>onPath(x,y)||(Math.random()<.15&&!PLOTS.some(p=>Math.abs(x-p.x)*ASP<.04&&p.y>y-.1&&p.y<y+.025));
const dist=(a,b)=>Math.hypot((a.x-b.x)*ASP,a.y-b.y);
let SC=null;
/* shortcut: 한마디는 이 기기 마당에서 내 머리 위 말풍선으로만 보임, 실시간 이웃 채팅 서버가 생기면 그쪽으로 보냄 */
let MYSAY=null;
/* 꽃 심을 자리 고르기: 꽃 도감에서 꽃을 고르면 PLANTK에 담고 마당으로. 빈자리에 고리가 보이고, 누른 자리로 걸어가 심는다 */
let PLANTK=null;
function stopScene(){if(SC){SC.stop();SC=null}}

const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const short=t=>{t=t.replace(/\s*(정원|마당)$/,"");return [...t].length>9?[...t].slice(0,8).join("")+"…":t};
function scene(cv,o){
  const c=cv.getContext("2d");/* 색 보정은 캔버스 필터(매 프레임 CPU) 대신 CSS 필터(GPU) 한 번: 걷다가 끊기던 원인 */cv.style.filter="saturate(1.1) contrast(1.03)";let W=0,H=0,K=0,dpr=1,raf=0,alive=true,last=0;
  const me={x:START.x,y:START.y,dir:0,moving:false,target:null,ph:0};
  const drops=Array.from({length:70},(_,i)=>({x:(i*.618)%1,y:(i*.377)%1,s:.6+((i*7)%5)/10}));
  let DW=0,CX=0,CY=0,camInit=false;
  function resize(){const r=cv.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);W=Math.round(r.width*dpr);H=Math.round(r.height*dpr);cv.width=W;cv.height=H;DW=Math.max(W*1.7,H*ASP*1.15);K=DW/ASP;camInit=false}
  function cam(snap){const side=(document.querySelector("#gfull .hud-col.r")&&!document.querySelector("#gfull .hud-col.l")?84:0)*dpr,tx=Math.max(0,Math.min(DW-W,me.x*DW-(W-side)/2)),ty=Math.max(0,Math.min(K-H,me.y*K-H*.56));if(snap||!camInit){CX=tx;CY=ty;camInit=true}else{CX+=(tx-CX)*.12;CY+=(ty-CY)*.12}}
  const P=(x,y)=>[x*DW-CX,y*K-CY];const FY=.582;
  function near(){let best=null,bd=1;for(const t of o.targets()){const d=dist(me,t);if(d<(t.r||.05)&&d<bd){bd=d;best=t}}return best}
  /* 물 주기·심기 동작: 그 자리로 걸어가 2.4초 동안 몸짓을 보여 준 뒤 fn 실행 */
  let ACT=null,nbHide=0;
  let tapKey=null,askedKey=null,moved=false,talkOpen=false,mf=0,lastClk=0,goTalk=null,npc=null;
  function closeTalk(){if(!o.talk)return;talkOpen=false;npc=null;o.talk.hidden=true;o.root&&o.root.classList.remove("talking")}
  function openTalk(t){const T=o.talk;if(!T)return;talkOpen=true;me.target=null;
    T.querySelector(".talk-tag").textContent=t.place;T.querySelector(".talk-q").innerHTML=t.q();
    const ch=T.querySelector(".talk-ch"),box=T.querySelector(".talk-box");const list=t.npc?[]:t.raw?t.ch():t.ch().concat([{t:t.off?"알겠어요":"그만두기",q:1}]);
    ch.hidden=!list.length;box.classList.toggle("tap",!!t.npc);if(t.npc){box.tabIndex=0;box.setAttribute("aria-label",t.place+"의 말, 누르면 "+(t.next?"다음 말":"닫혀요"));const go2=()=>{closeTalk();if(t.next)t.next()};box.onclick=e=>{e.stopPropagation();go2()};box.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go2()}}}else{box.removeAttribute("tabindex");box.removeAttribute("aria-label");box.onclick=null;box.onkeydown=null}
    ch.innerHTML=list.map((x,i)=>`<button data-i="${i}" class="${x.q?"q":x.p?"p":""}">${x.t}</button>`).join("");
    ch.querySelectorAll("button").forEach(b=>b.onclick=e=>{e.stopPropagation();const x=list[+b.dataset.i];closeTalk();if(x.fn)x.fn()});
    T.hidden=false;o.root&&o.root.classList.add("talking");setTimeout(()=>{const b=t.npc?box:ch.querySelector("button");b&&b.focus({preventScroll:true})},30)}
  /* 대화 한 마디: ch 가 있으면 고르기, 없으면 눌러서 다음(next)으로 */
  function say(d){openTalk(d.ch?{place:d.who,q:()=>d.text,ch:()=>d.ch,raw:1}:{place:d.who,q:()=>d.text,ch:()=>[],npc:1,next:d.next});npc=d.key||"_say";askedKey=null;moved=false}
  function talkTo(pp){if(pp.fn){me.dir=me.x<pp.x?2:1;pp.fn();return}me.dir=me.x<pp.x?2:1;openTalk({place:pp.name,q:()=>esc(pp.text),ch:()=>[],npc:1});npc=pp.key;moved=false;askedKey=null;if(pp.v&&o.onRead)o.onRead(pp.v)}
  function refreshAsk(){if(!o.talk||npc)return;const t=near();
    if(!t){askedKey=null;if(talkOpen)closeTalk();return}
    if(me.moving||document.querySelector(".dim"))return;
    if(t.key!==askedKey){askedKey=t.key;/* 꽃밭은 서 있거나 지나가도 묻지 않는다(사용자 요청). 심기·물 주기는 꽃 도감에서 */if(PLANTK&&t.place==="꽃밭"&&t.key===tapKey&&o.plantAt)o.plantAt(t);else if(moved&&t.place!=="꽃밭")openTalk(t);tapKey=null}}
  function drawMini(){const m=o.mini;if(!m||!IMG.bg||(mf++%6))return;const x=m.getContext("2d"),w=m.width,h=m.height;x.drawImage((o.yard&&yardImg(o.yard()))||IMG.bg,0,0,w,h);
    x.strokeStyle="rgba(255,255,255,.9)";x.lineWidth=2;x.strokeRect(CX/DW*w,CY/K*h,W/DW*w,H/K*h);x.fillStyle="#F04452";x.beginPath();x.arc(me.x*w,me.y*h,5,0,7);x.fill();x.strokeStyle="#fff";x.stroke()}
  function tickClock(now){if(!o.clock||now-lastClk<1000)return;lastClk=now;const d=new Date();const h=d.getHours(),m=d.getMinutes();
    const t=`${h<12?"오전":"오후"} ${(h%12)||12}:${String(m).padStart(2,"0")}`;if(o.clock.dataset.t!==t){o.clock.dataset.t=t;o.clock.textContent=t}}
  function shadow(x,y,k){const blob=(rx,ry,a)=>{c.save();c.translate(x+rx*.08,y);c.scale(1,ry/rx);const g=c.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(30,42,24,${a})`);g.addColorStop(.6,`rgba(30,42,24,${a*.55})`);g.addColorStop(1,"rgba(30,42,24,0)");c.fillStyle=g;c.beginPath();c.arc(0,0,rx,0,Math.PI*2);c.fill();c.restore()};
    blob(DW*.032*k,K*.011*k,.38*k);blob(DW*.016,K*.005,.42*k)}
  function light(w){const sunny=w==="sun"||!w,dim=w==="rain"||w==="storm"||w==="gray";
    let g=c.createRadialGradient(W*.15,-H*.1,0,W*.15,-H*.1,H*1.1);g.addColorStop(0,`rgba(255,236,190,${sunny?.16:dim?.04:.09})`);g.addColorStop(1,"rgba(255,236,190,0)");c.fillStyle=g;c.fillRect(0,0,W,H);
    g=c.createRadialGradient(W/2,H*.45,H*.35,W/2,H*.45,H*.85);g.addColorStop(0,"rgba(20,30,20,0)");g.addColorStop(1,"rgba(20,30,20,.14)");c.fillStyle=g;c.fillRect(0,0,W,H)}
  /* ---- 꾸미기 그림 ---- */
  const pet={x:.5,y:.66,tx:.5,ty:.66,f:1,wait:1};
  function blob(x,y,rx,ry,a){c.save();c.translate(x,y);c.scale(1,ry/rx);const g=c.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(30,42,24,${a})`);g.addColorStop(1,"rgba(30,42,24,0)");c.fillStyle=g;c.beginPath();c.arc(0,0,rx,0,Math.PI*2);c.fill();c.restore()}
  function drawFlower(p,f,i,now){const [x,y]=P(p.x,p.y);const h=FL_H*K*PSC(p.y)*(f.sc||(f.small?.62:1));const sway=0;
    if(f.k.startsWith("i:")){const col=+f.k.slice(2);drawCell(c,IMG.props.cells[f.small?1:0][col],x+sway,y+K*.008,{height:h})}
    else{const im=IMG.f[f.k];if(!im)return;const hh=h*1.05,w=hh*im.width/im.height;c.drawImage(im,x-w/2+sway,y+K*.008-hh,w,hh)}}
  /* 이름표: 발밑에 배경 없이 흰 글씨 + 어두운 테두리(재혼황후 픽셀 방명록 방식). 말풍선이 먼저 보이게 작게 */
  function tag(x,foot,t,mine){c.save();const fs=13*dpr;c.font=`600 ${fs}px Pretendard, 'Noto Sans KR', sans-serif`;c.textAlign="center";c.textBaseline="top";const y=foot+6*dpr;
    c.lineJoin="round";c.lineWidth=3*dpr;c.strokeStyle=mine?"rgba(2,120,72,.85)":"rgba(25,31,40,.6)";c.strokeText(t,x,y);c.fillStyle="#fff";c.fillText(t,x,y);c.restore()}
  /* 지금 화면에 보이는 마당 범위(오른쪽 버튼 줄 · 이름표 자리 빼고) */
  function vrect(){const side=(document.querySelector("#gfull .hud-col.r")?84:0)*dpr;return {x0:CX/DW+.03,x1:(CX+W-side)/DW-.03,y0:Math.max(WY0,(CY+.095*K)/K),y1:(CY+H-26*dpr)/K}}
  const inV=(x,y,r)=>x>=r.x0&&x<=r.x1&&y>=r.y0&&y<=r.y1;
  function pickIn(r,near,vis){for(let k=0;k<(vis?80:30);k++){let tx,ty;if(near&&k<15){const a=Math.random()*Math.PI*2,d=.05+Math.random()*.12;tx=near.x+Math.cos(a)*d;ty=near.y+Math.sin(a)*d*.6}else{tx=r.x0+Math.random()*(r.x1-r.x0);ty=r.y0+Math.random()*(r.y1-r.y0)}
      if(inV(tx,ty,r)&&walkable(tx,ty)&&(!vis||nbSpot(tx,ty)&&[...WAN.values()].every(o=>o===near||Math.hypot(((o.t||o).x-tx)*ASP,(o.t||o).y-ty)>.1))&&Math.hypot((tx-me.x)*ASP,ty-me.y)>.04)return {x:tx,y:ty}}return null}
  /* 놀러 온 이웃(o.wander): 지금 보이는 화면 안에서만 천천히 돌아다니다 잠깐 서기를 되풀이. 화면 밖에 있으면 화면 안으로 걸어 들어옴. 말을 걸면 멈춰서 나를 본다 */
  const WAN=new Map();
  /* 한 번 움직이면 길 건너 반대쪽 텃밭까지(사용자 요청 2026-12-06). 화면에 반대쪽이 안 보이면 가까운 데로 */
  /* 좌우로만 걷기(사용자 요청 2026-12-06): 목표는 지금 높이(y) 그대로, 가는 길이 막히지 않은 곳만 */
  const rowPick=(r,w,far)=>{const ok=tx=>{if(!walkable(tx,w.y))return false;for(let j=1;j<12;j++)if(!walkable(w.x+(tx-w.x)*j/12,w.y))return false;return true};
    for(const f of far?[1,0]:[0])for(let k=0;k<40;k++){const tx=r.x0+Math.random()*(r.x1-r.x0);if(f?!((tx-.5)*(w.x-.5)<0&&Math.abs(tx-w.x)>.25):Math.abs(tx-w.x)<.08)continue;if(ok(tx))return {x:tx,y:w.y}}return null};
  /* 한 번 움직이면 길 건너 반대쪽 텃밭까지(사용자 요청 2026-12-06). 막혀 있으면 같은 줄 안에서 */
  const pickFar=(r,w)=>rowPick(r,w,1);
  /* 서로 통과하지 않기: 다른 사람 발밑에 GAP보다 가까워지는 걸음은 막음. 이미 붙어 있으면 멀어지는 걸음은 허용(끼어서 굳지 않게) */
  const GAP=.04;
  /* 마당 동물: 사람과 같은 곳(walkable)을 돌아다니고, 사람·동물 누구와도 통과하지 않음. 걷는 동물만(새 제외) */
  // 진돗개, 말티즈, 포메라니안, 갈색 푸들 / 비숑, 코기, 시바, 치즈냥이 / 러시안블루, 흰 고양이, 토끼, 햄스터 (assets/pets.webp 4x3)
  const PET_KINDS=[0,1,2].flatMap(r=>[0,1,2,3].map(c=>[r,c]));
  const PETS=[];
  function bodies(skip){const a=[];if(skip!=="me")a.push([me.x,me.y]);(o.visitors?o.visitors():[]).forEach(v=>{if("v"+v.id===skip)return;const w=o.wander&&WAN.get(v.id);a.push(w?[w.x,w.y]:[v.x,v.y])});
    if(o.host&&skip!=="host")a.push([HOST.x,HOST.y]);(o.npcs?o.npcs():[]).forEach(n=>{if("n"+n.id!==skip)a.push([n.x,n.y])});PETS.forEach(p=>{if(p.id!==skip)a.push([p.x,p.y])});return a}
  const gap=(x,y,b)=>Math.hypot((x-b[0])*ASP,(y-b[1])*2);
  const bump=(x0,y0,x1,y1,skip)=>bodies(skip).some(b=>{const d=gap(x1,y1,b);return d<GAP&&d<gap(x0,y0,b)});
  /* 방향 바꿈에 여유(1.4배)를 둬서 비스듬히 걸을 때 앞모습·옆모습이 매 프레임 번갈아 깜빡이지 않게 */
  const faceDir=(d,ux,uy)=>{const side=d===1||d===2,ax=Math.abs(ux),ay=Math.abs(uy);const useSide=side?!(ay>ax*1.4):ax>ay*1.4;return useSide?(ux<0?1:2):(uy<0?3:0)};
  function wanderStep(dt){if(!o.wander||!DW)return;const r=vrect();(o.visitors?o.visitors():[]).forEach(v=>{let w=WAN.get(v.id);
    if(!w){const st=inV(v.x,v.y,r)?{x:v.x,y:v.y}:(pickIn(r,null,1)||{x:v.x,y:v.y});w={x:st.x,y:st.y,t:null,wait:2+Math.random()*5,dir:0,moving:false};WAN.set(v.id,w)}
    if(npc==="v"+v.id){w.moving=false;return}
    const out=!inV(w.x,w.y,r);if(out&&(!w.t||!inV(w.t.x,w.t.y,r))){w.t=pickIn(r,null,1);w.wait=0}
    if(w.wait>0){w.wait-=dt;w.moving=false;return}
    if(!w.t||!inV(w.t.x,w.t.y,r)){w.t=pickFar(r,w);if(!w.t){w.wait=1;return}}
    let vx=(w.t.x-w.x)*ASP,vy=w.t.y-w.y;const len=Math.hypot(vx,vy);if(len<.005){w.t=null;w.wait=12+Math.random()*10;/* 이웃이 덜 자주 움직이게(사용자 요청 2026-12-06: 텀을 더 길게) */w.moving=false;w.dir=0;return}
    vx/=len;vy/=len;const sp=out?.16:.07,self="v"+v.id;let ok=false;
    /* 앞이 막히면 비스듬히 비켜 가 보고, 그래도 막히면 잠깐 섰다가 다른 데로 */
    for(const a of [0]){const ux=vx*Math.cos(a)-vy*Math.sin(a),uy=vx*Math.sin(a)+vy*Math.cos(a),nx=w.x+ux*sp*dt/ASP,ny=w.y+uy*sp*dt;
      if(walkable(nx,ny)&&!bump(w.x,w.y,nx,ny,self)){w.x=nx;w.y=ny;w.moving=true;w.dir=faceDir(w.dir,ux,uy);ok=true;break}}
    if(!ok){w.moving=false;w.wait=.4+Math.random()*.6;if(Math.random()<.5)w.t=null}})}
  function petStep(dt){if(!DW||!IMG.pets)return;const r=vrect();
    if(!PETS.length)(GS().g.pets||[5,3]).forEach((k,i)=>{const st=pickIn(r);if(st&&PET_KINDS[k])PETS.push({id:"p"+i,k,x:st.x,y:st.y,t:null,wait:Math.random()*2,face:0,moving:false})});
    PETS.forEach(p=>{if(p.wait>0){p.wait-=dt;p.moving=false;return}
      if(!p.t||!inV(p.t.x,p.t.y,r)){p.t=rowPick(r,p,0);if(!p.t){p.wait=1;return}}
      let vx=(p.t.x-p.x)*ASP,vy=p.t.y-p.y;const len=Math.hypot(vx,vy);if(len<.005){p.t=null;p.wait=1+Math.random()*3;p.moving=false;return}
      vx/=len;vy/=len;let ok=false;
      for(const a of [0]){const ux=vx*Math.cos(a)-vy*Math.sin(a),uy=vx*Math.sin(a)+vy*Math.cos(a),nx=p.x+ux*.09*dt/ASP,ny=p.y+uy*.09*dt;
        if(walkable(nx,ny)&&!bump(p.x,p.y,nx,ny,p.id)){p.x=nx;p.y=ny;p.moving=true;if(Math.abs(ux)>.2)p.face=ux>0?1:0;ok=true;break}}
      if(!ok){p.moving=false;p.wait=.4+Math.random()*.6;if(Math.random()<.5)p.t=null}})}
  function people(){const list=[];
    /* 꽃 심기 · 물 주기 하는 동안(과 끝나고 잠깐)은 이웃을 숨김(사용자 요청 2026-12-06) */
    (ACT||performance.now()<nbHide?[]:o.visitors?o.visitors():[]).forEach(v=>{const w=o.wander&&WAN.get(v.id);const x=w?w.x:v.x,y=w?w.y:v.y;list.push({x,y,look:v.look,dir:npc==="v"+v.id?(me.x<x?1:2):(w?w.dir:(v.dir||0)),walk:w&&w.moving,name:v.name,v})});
    if(o.host)list.push({x:HOST.x,y:HOST.y,look:o.host.look,dir:npc==="host"?(me.x<HOST.x?1:2):me.x<HOST.x-.05?1:me.x>HOST.x+.05?2:0,name:o.host.name,host:1});
    (o.npcs?o.npcs():[]).forEach(n=>list.push({x:n.x,y:n.y,look:n.look,dir:npc==="n"+n.id?(me.x<n.x?1:2):0,name:n.name,npc:n}));
    list.push({x:me.x,y:me.y,look:o.look(),dir:me.dir,me:1});return list}
  function frame(now){if(!alive)return;raf=requestAnimationFrame(frame);if(!IMG.bg)return;const Y=o.yard?o.yard():null;NOWATER=!!(Y&&Y.water===0);const BG=greenify((Y&&yardImg(Y))||IMG.bg);const dt=Math.min(.05,(now-(last||now))/1000);last=now;setObst(Y);step(dt);if(Y&&Y.dog)petStep(dt);
    if(ACT){if(!ACT.t0&&!me.target){ACT.t0=now;if(ACT.dir!=null)me.dir=ACT.dir}else if(ACT.t0&&now-ACT.t0>2400){const f=ACT.fn;ACT=null;nbHide=performance.now()+800;f&&f()}}
    cam();const iw=BG.naturalWidth,ih=BG.naturalHeight;c.drawImage(BG,CX/DW*iw,CY/K*ih,W/DW*iw,H/K*ih,0,0,W,H);
    const wv=yval(Y,"wall"),spr=(im,x,yb,w)=>{if(!im)return;const [px,py]=P(x,yb),ww=w*DW,hh=ww*im.height/im.width;c.drawImage(im,px-ww/2,py-hh,ww,hh)};
    /* 다른 담장을 고르면 배경의 돌담 자리를 바로 위 풀밭 · 길 띠(같은 배경 그림)로 덮는다 */
    if(wv)for(let yy=.795;yy<.951;yy+=.061){const [x0,y0]=P(0,yy);c.drawImage(BG,0,.734*ih,iw,.061*ih,x0,y0,DW,.061*K+1)}
    c.save();c.globalCompositeOperation="soft-light";c.globalAlpha=.2;c.fillStyle="#03B26C";c.fillRect(0,0,W,H);c.restore();
    
    const plots=o.plots();const wat=o.watered&&o.watered();
    /* 풀밭(꽃 자리) 위를 지날 때 고리는 그리지 않는다(사용자 요청). 심을 자리 고를 때만 초록 고리 */
    const items=[];
    items.push({y:.575,d:()=>spr(ypImg("cp"+yval(Y,"cp")),.5,.605,.26)});
    {const t=yval(Y,"yt");if(t)TREEPOS.forEach(([x,y,w])=>{w*=YTID[t]===4?1.3:1;items.push({y,d:()=>spr(ypImg("yt"+YTID[t]),x,y,w)},{y,d:()=>spr(ypImg("yt"+YTID[t]),1-x,y,w)})})}
    if(wv)items.push({y:.94,d:()=>{const wi=ypImg("wall"+wv),gi=ypImg("gate"+WGATE[wv]);
      if(wi){const h=.111*K,sx=DW/2*wi.height/h,[xl,yb]=P(0,.943);c.drawImage(wi,0,0,sx,wi.height,xl,yb-h,DW/2,h);c.drawImage(wi,wi.width-sx,0,sx,wi.height,xl+DW/2,yb-h,DW/2,h)}
      spr(gi,.5,.947,.46)}});
    /* 심을 때·물 줄 때·그 뒤에도 내 캐릭터 가까이 있는 꽃은 캐릭터보다 앞에 그린다(사용자 요청) */
    PLOTS.forEach((p,i)=>{const f=plots[i];if(f)items.push({y:Math.hypot((me.x-p.x)*ASP,me.y-p.y)<.09?Math.max(p.y+.012,me.y+.001):p.y+.012/* 꽃 그림 밑동(p.y+.008)보다 아래를 기준으로: 앞에 있는 꽃은 무조건 캐릭터보다 앞에 */,d:()=>drawFlower(p,f,i,now)});else if(PLANTK){const [px,py]=P(p.x,p.y),ps=PSC(p.y),w=DW*.034*ps,h=K*.022*ps/* 칸 간격(.04, .028)보다 작게: 빈자리 박스끼리 안 겹치게 */;c.save();c.fillStyle="rgba(255,255,255,.45)";c.beginPath();c.roundRect(px-w/2,py-h/2+K*.004,w,h,3*dpr);c.fill();c.restore()}});
    people().forEach(pp=>items.push({y:pp.y,d:()=>{const [x,y]=P(pp.x,pp.y);const moving=pp.me?me.moving:!!pp.walk;
      /* 걸음: 한 걸음마다 살짝 튀었다 내려앉음(발이 땅에 닿을 때 그림자가 가장 진함), 서 있을 땐 숨쉬듯 아주 작게 */
      const ph=moving?Math.abs(Math.sin(now/130)):0,lift=ph*3*dpr,breathe=moving?0:Math.sin(now/700+pp.x*40)*.006;
      shadow(x,y,1-ph*.18);
      const A=pp.me&&ACT&&ACT.t0?ACT:null,at=A?(now-A.t0)/2400:0,h=.082*K,sd=pp.dir===1?-1:pp.dir===2?1:0;
      const sq=A&&A.kind==="plant"?.1+Math.abs(Math.sin(at*Math.PI*4))*.04:0;
      drawGirl(c,x,y-lift*.5,h*(1+breathe-sq),pp.look,pp.dir,0,A?at*14:moving?now/130:null,now/1000+pp.x*13);
      if(A){c.save();if(A.kind==="water"){c.fillStyle="#5AB6F2";const hx=x+(sd||1)*h*.22,hy=y-h*.45;for(let j=0;j<7;j++){const u=(at*3+j/7)%1;c.globalAlpha=1-u*.6;c.beginPath();c.ellipse(hx+(sd||1)*h*.12*u,hy+h*.45*u,3*dpr,4.4*dpr,0,0,Math.PI*2);c.fill()}c.globalAlpha=.5;c.strokeStyle="#5AB6F2";c.lineWidth=1.5*dpr;const r=(at*3%1)*h*.12;c.beginPath();c.ellipse(hx+(sd||1)*h*.12,y,r,r*.35,0,0,Math.PI*2);c.stroke()}
        else{c.fillStyle="#8A5A3B";for(let j=0;j<8;j++){const u=(at*2.5+j/8)%1,a=j*2.4;c.globalAlpha=1-u;c.beginPath();c.arc(x+Math.cos(a)*h*.14*(.4+u),y-Math.sin(u*Math.PI)*h*.12,2.6*dpr,0,Math.PI*2);c.fill()}}c.restore()}
      tag(x,y,pp.me?"나":short(pp.name||(pp.host?"마당 주인":"이웃")),!!pp.me)}}));
    if(IMG.pets)PETS.forEach(p=>items.push({y:p.y,d:()=>{const [x,y]=P(p.x,p.y),ph=p.moving?Math.abs(Math.sin(now/110)):0,[r,col]=PET_KINDS[p.k];
      shadow(x,y,.6);const cell=IMG.pets.cells[r][col];
      /* 코드 리깅(임시): 3/4 옆모습(머리 왼쪽, 엉덩이 오른쪽). 앞다리 묶음 · 뒷다리 묶음을 각각 통째로 번갈아 흔들고,
         꼬리는 움직이지 않음(사용자 요청), 귀(왼쪽 맨 위)는 가끔 쫑긋. 몸은 걸음마다 통통 튄다.
         shortcut: 꼬리 · 귀 위치는 그림 칸 비율로 어림잡음 — Higgsfield 걷기 프레임이 생기면 프레임 교체로 바꿀 것 */
      const s=K*.045/cell.h,mv=p.moving,sw=mv?Math.sin(now/110):0,lg=cell.h*.74,cut=mv?cell.h*.78:cell.h,hop=Math.abs(sw)*cell.h*.05*s,
        seed=(p.k*7.3)%6.28,ear=Math.pow(Math.max(0,Math.sin(now/520+seed)),12)*.22,
        EX1=cell.w*.5,EY1=cell.h*.2,img=(sx,sy,sw2,sh2)=>c.drawImage(cell.canvas,sx,sy,sw2,sh2,sx*s,sy*s,sw2*s,sh2*s);
      c.save();c.translate(Math.round(x),Math.round(y));if(p.face===1)c.scale(-1,1);c.translate(-cell.ox*s,-cell.oy*s);
      /* 다리: 발끝 줄에서 가장 넓은 빈틈으로 앞다리 묶음 · 뒷다리 묶음을 나누고, 묶음마다 통째로 서로 반대로 흔든다 */
      if(cell._sp==null){let sp=cell.w*.5;try{const y=Math.floor(cell.h*.94),D=cell.canvas.getContext("2d").getImageData(0,y,cell.w,1).data,on=[];for(let i=0;i<cell.w;i++)if(D[i*4+3]>100)on.push(i);let best=0;for(let j=1;j<on.length;j++){const gap=on[j]-on[j-1];if(gap>best){best=gap;sp=(on[j]+on[j-1])/2}}}catch(e){}cell._sp=sp}
      /* 다리만 앞뒤로 흔든다(사용자 요청). 귀 · 몸 기울기는 움직이지 않고 몸은 통통 튄다 */
      if(mv)for(const [x0,x1,sg] of [[0,cell._sp,1],[cell._sp,cell.w,-1]]){const px=(x0+x1)/2*s,py=lg*s;c.save();c.translate(px,py-hop*.4);c.rotate(sg*sw*.5);c.translate(-px,-py);
        img(x0,lg,x1-x0,cell.h-lg);c.restore()}
      if(mv)c.translate(0,-hop);
      img(0,0,cell.w,cut);
      c.restore()}}));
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
  function bubText(pp){if(pp.me)return MYSAY&&Date.now()<MYSAY.u?MYSAY.t:"";return pp.v?pp.v.msg:pp.npc?"":(pp.host&&o.hostBub?o.hostBub():"")}
  /* 말풍선 줄바꿈: 낱말(띄어쓰기) 단위. 한 낱말이 한 줄보다 길 때만 글자 단위로 자름. 4줄 넘으면 …*/
  function bubLines(t,maxW){const out=[];let cur="";const push=l=>{out.push(l)};
    for(const w of String(t).replace(/\s+/g," ").trim().split(" ")){const cand=cur?cur+" "+w:w;if(c.measureText(cand).width<=maxW){cur=cand;continue}
      if(cur)push(cur);cur="";if(c.measureText(w).width<=maxW){cur=w;continue}
      let part="";for(const ch of [...w]){if(c.measureText(part+ch).width>maxW){push(part);part=ch}else part+=ch}cur=part}
    if(cur)push(cur);if(out.length>4){out.length=4;let l=out[3];while(l&&c.measureText(l+"…").width>maxW)l=l.slice(0,-1);out[3]=l+"…"}return out}
  function bubbles(now){const drawn=[];const ps=people().filter(pp=>bubText(pp)),key=pp=>pp.me?"me":pp.v?"v"+pp.v.id:pp.npc?"n"+pp.npc.id:"host";
    if(MYSAY&&MYSAY.f){MYSAY.f=0;BUB.set("me",{t0:now})}
    for(const [k,b] of BUB)if(now-b.t0>BUB_T||k===npc||!ps.some(pp=>key(pp)===k))BUB.delete(k);
    if(now>bubNext&&BUB.size<2){const pool=ps.filter(pp=>!BUB.has(key(pp))&&key(pp)!==npc);if(pool.length){const pp=pool[Math.floor(Math.random()*pool.length)];BUB.set(key(pp),{t0:now})}bubNext=now+4500+Math.random()*1500}
    const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
    for(const pp of ps){const b=BUB.get(key(pp));if(!b)continue;const age=now-b.t0,al=reduce?1:Math.max(0,Math.min(1,age/400,(BUB_T-age)/700));if(!al)continue;
      /* 흰색 둥근 말풍선 + 가운데 꼬리, 검은 테두리 대신 부드러운 그림자 */
      const [x,y]=P(pp.x,pp.y);c.save();c.globalAlpha=al;const fs=13*dpr,lh=18*dpr,pad=16*dpr,maxW=196*dpr;c.font=`500 ${fs}px Pretendard, 'Noto Sans KR', sans-serif`;
      const ls=bubLines(bubText(pp),maxW-pad*2),w=Math.min(maxW,Math.max(...ls.map(l=>c.measureText(l).width))+pad*2),h=ls.length*lh+pad*1.1,
        rise=reduce?0:(1-Math.min(1,age/400))*4*dpr,bot=y-.082*K-9*dpr+rise,bx=Math.max(4*dpr,Math.min(W-w-4*dpr,x-w/2)),by=bot-h,
        tx=Math.max(bx+18*dpr,Math.min(bx+w-18*dpr,x));
      /* 말풍선끼리 겹치면 나중 것은 그리지 않는다 */
      /* 상단 칩 줄(위 68px)에 걸리면 그리지 않는다 */
      if(by<68*dpr){c.restore();continue}
      if(drawn.some(d=>bx<d[0]+d[2]&&d[0]<bx+w&&by<d[1]+d[3]&&d[1]<by+h+8*dpr)){c.restore();continue}drawn.push([bx,by,w,h+8*dpr]);
      c.shadowColor="rgba(25,31,40,.18)";c.shadowBlur=10*dpr;c.shadowOffsetY=3*dpr;c.fillStyle="#FFFFFF";
      /* 몸통과 꼬리를 한 선으로 이어 그려 이음매가 없다 */
      const r=Math.min(10*dpr,h/2),tw=7*dpr;c.beginPath();c.moveTo(bx+r,by);c.arcTo(bx+w,by,bx+w,bot,r);c.arcTo(bx+w,bot,bx,bot,r);
      c.lineTo(tx+tw,bot);c.lineTo(tx+1.8*dpr,bot+5.4*dpr);c.quadraticCurveTo(tx,bot+7.2*dpr,tx-1.8*dpr,bot+5.4*dpr);c.lineTo(tx-tw,bot);/* 짧은 삼각 꼬리 + 둥근 끝(토스 툴팁처럼) */
      c.arcTo(bx,bot,bx,by,r);c.arcTo(bx,by,bx+w,by,r);c.closePath();c.fill();
      c.shadowColor="transparent";c.fillStyle="#191F28";c.textAlign="center";c.textBaseline="middle";ls.forEach((l,i)=>c.fillText(l,bx+w/2,by+pad*.55+lh*i+lh/2));c.restore()}}
  const held=new Set();const KD={ArrowUp:3,KeyW:3,ArrowDown:0,KeyS:0,ArrowLeft:1,KeyA:1,ArrowRight:2,KeyD:2};
  function step(dt){wanderStep(dt);petStep(dt);let vx=0,vy=0;if(held.size){for(const k of held){const d=KD[k];if(d===0)vy+=1;else if(d===3)vy-=1;else if(d===1)vx-=1;else vx+=1}me.target=null}
    else if(me.target){vx=(me.target.x-me.x)*ASP;vy=me.target.y-me.y;const dd=Math.hypot(vx,vy);if(dd<.006)me.target=null;
      /* 분수 같은 장애물에 막혀 제자리걸음이면(1.2초 동안 목표에 가까워지지 않으면) 거기서 멈춘다: 물 주기·심기가 멈춰 버리지 않게 */
      else{const T=me.target;if(T._best==null||dd<T._best-.004){T._best=dd;T._t=0}else if((T._t=(T._t||0)+dt)>1.2)me.target=null}}
    if(goTalk&&!me.target&&!held.size){const pp=goTalk;goTalk=null;if(Math.hypot((me.x-pp.x)*ASP,me.y-pp.y)<.12)talkTo(pp)}
    const len=Math.hypot(vx,vy);me.moving=len>1e-4&&(held.size>0||me.target!==null);if(!me.moving)return;vx/=len;vy/=len;
    const nx=me.x+vx*.2*dt/ASP,ny=me.y+vy*.2*dt,ok=(x,y)=>walkable(x,y)&&!bump(me.x,me.y,x,y,"me");if(ok(nx,ny)){me.x=nx;me.y=ny}else if(ok(nx,me.y))me.x=nx;else if(ok(me.x,ny))me.y=ny;else me.target=null;
    me.dir=Math.abs(vx)>Math.abs(vy)?(vx<0?1:2):(vy<0?3:0);moved=true;if(talkOpen)closeTalk();if(o.hint&&!o.hint.hidden)o.hint.hidden=true}
  const kd=e=>{if(document.querySelector(".dim")||/INPUT|TEXTAREA/.test(document.activeElement&&document.activeElement.tagName))return;if(KD[e.code]!==undefined){held.add(e.code);e.preventDefault()}else if(e.code==="Escape"&&talkOpen){closeTalk()}else if(!talkOpen&&(e.code==="Space"||e.code==="Enter")){if(near()){askedKey=null;moved=true;e.preventDefault()}}};
  const ku=e=>held.delete(e.code);
  let drag=false;const toW=e=>{const r=cv.getBoundingClientRect();return [((e.clientX-r.left)*dpr+CX)/DW,((e.clientY-r.top)*dpr+CY)/K]};
  const pm=e=>{if(!drag)return;const [x,y]=toW(e);me.target={x,y:Math.max(WY0,Math.min(WY1,y))}};const pu=()=>{drag=false};
  const pd=e=>{if(talkOpen)closeTalk();drag=true;const [x,y]=toW(e);
    for(const pp of people()){if(pp.me)continue;if(Math.abs(x-pp.x)<.05&&y<pp.y+.01&&y>pp.y-.09){if(pp.v&&o.onVisitor){drag=false;o.onVisitor(pp.v);return}if(pp.npc||(pp.host&&o.hostTalk)||pp.v||(pp.host&&o.hostSay)){drag=false;const side=me.x<pp.x?-1:1;goTalk={key:pp.v?"v"+pp.v.id:pp.npc?"n"+pp.npc.id:"host",x:pp.x,y:pp.y,v:pp.v,name:pp.v?pp.v.from:pp.name,text:pp.v?pp.v.msg:o.hostSay?o.hostSay():"",fn:pp.npc?pp.npc.talk:pp.host&&o.hostTalk?o.hostTalk:null};const others=people().filter(q=>!q.me&&q!==pp),free=(x,y)=>walkable(x,y)&&others.every(q=>Math.abs(q.x-x)>.11||Math.abs(q.y-y)>.045);const spot=[[side*.12,.006],[-side*.12,.006],[0,.06],[side*.12,.05],[-side*.12,.05]].map(([dx,dy])=>({x:pp.x+dx,y:Math.max(WY0,Math.min(WY1,pp.y+dy))})).find(q=>free(q.x,q.y))||{x:pp.x,y:Math.min(WY1,pp.y+.06)};me.target=spot;if(Math.hypot((me.x-spot.x)*ASP,me.y-spot.y)<.01)me.target=null;return}}}
    let tx=x,ty=y;tapKey=null;/* 꽃 칸이 촘촘해서 처음 걸린 칸이 아니라 누른 곳에서 가장 가까운 칸을 고른다 */let bd=1e9;for(const t of o.targets()){const dy=y-(t.ring||t.y);if(t.hit&&Math.abs(x-t.x)<t.hit&&Math.abs(dy)<.025){const d=Math.hypot((x-t.x)*ASP,dy);if(d<bd){bd=d;tx=t.ax!=null?t.ax:t.x;ty=t.ay!=null?t.ay:t.y;askedKey=null;tapKey=t.key}}}
    me.target={x:tx,y:Math.max(WY0,Math.min(WY1,ty))}};
  resize();const ro=new ResizeObserver(resize);ro.observe(cv);
  addEventListener("keydown",kd);addEventListener("keyup",ku);cv.addEventListener("pointerdown",pd);cv.addEventListener("pointermove",pm);addEventListener("pointerup",pu);
  cv.classList.add("skel");loadAll().then(()=>{cv.classList.remove("skel");if(alive)raf=requestAnimationFrame(frame)}).catch(()=>{toast("섬 그림을 불러오지 못했어요. 새로고침해 주세요")});
  return {say,stop(){alive=false;cancelAnimationFrame(raf);ro.disconnect();removeEventListener("keydown",kd);removeEventListener("keyup",ku);removeEventListener("pointerup",pu)},me,act(kind,x,y,fn,dir){if(talkOpen)closeTalk();askedKey=null;tapKey=null;ACT={kind,fn,dir,t0:0};me.target=Math.hypot((me.x-x)*ASP,me.y-y)<.01?null:{x,y}},walkTo(x,y){if(talkOpen)closeTalk();askedKey=null;moved=true;me.target={x,y}}}}

/* ---------- 시트 ---------- */
/* 시트로 만들던 화면을 페이지로 그린다(꽃 도감·미션·날씨·마을): 뒤로가기 + 제목 머리, 회색 바탕 */
let PG=false,GW=null;const asPage=fn=>()=>{PG=true;try{fn()}finally{PG=false}};
function sheet(html,label){if(PG){app.innerHTML=backNav(label)+`<div class="spg">${html.replace(/^\s*<h2 class="h2">[^<]*<\/h2>/,"")}</div>`;return app}document.querySelectorAll(".dim").forEach(d=>d.remove());const d=document.createElement("div");d.className="dim";d.onclick=e=>{if(e.target===d)d.remove()};d.innerHTML=`<div class="sheet" role="dialog" aria-label="${label}">${html}</div>`;document.body.appendChild(d);return d}
const closeSheet=()=>document.querySelectorAll(".dim").forEach(d=>d.remove());

/* 마음 날씨 (G2) */
let WSEL=null;
function weatherSheet(){const r=dayRec(todayKey());WSEL=r.w;
  const d=sheet(`<h2 class="h2">오늘 마음 날씨</h2><p class="cap">지금 마음에 가까운 날씨를 골라요. 짝꿍과 이웃에게는 날씨 그림만 보여요.</p>
  <div class="wea gw6">${WEA.map(([k,n])=>`<button class="${WSEL===k?"on":""}" data-w="${k}" aria-label="${n}">${wIcon(k)}<span>${n}</span></button>`).join("")}</div>
  <div class="btns2"><button class="btn btn-p" id="wMore" ${WSEL?"":"disabled"}>마음도 남기기</button><button class="btn btn-s" id="wOnly" ${WSEL?"":"disabled"}>날씨만 남기고 끝내기</button></div>`,"오늘 마음 날씨");
  d.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{WSEL=b.dataset.w;d.querySelectorAll("[data-w]").forEach(x=>x.classList.toggle("on",x===b));d.querySelector("#wMore").disabled=false;d.querySelector("#wOnly").disabled=false});
  const save=()=>{const s=CS();const k=todayKey();const r=s.days[k]||{t:{},w:null,sym:[]};r.w=WSEL;s.days[k]=r;CSsave(s)};
  /* 날씨만 남기면 지금 화면에 그대로 머문다(이전엔 뒤로 가기라 다른 페이지로 튐) */d.querySelector("#wOnly").onclick=()=>{save();closeSheet();toast("마음 날씨를 남겼어요");typeof route==="function"&&route()};
  d.querySelector("#wMore").onclick=()=>{save();closeSheet();go("mood")}}


/* 꽃 심기 */
function fThumb(k){return `<canvas class="fth skel" data-fk="${k}" width="320" height="320"></canvas>`}
function paintThumbs(root){loadAll().then(()=>{root.querySelectorAll("canvas[data-fk]").forEach(cv=>{cv.classList.remove("skel");const k=cv.dataset.fk;let src,w,h;if(k.startsWith("i:")){const cell=IMG.props.cells[0][+k.slice(2)];src=cell.canvas;w=cell.w;h=cell.h}else{src=IMG.f[k];if(!src)return;w=src.width;h=src.height}const x=cv.getContext("2d"),S=cv.width;x.clearRect(0,0,S,S);const [bx,by,bw,bh]=fBox(src,w,h),s=Math.min(S*.875/bw,S*.875/bh);x.drawImage(src,bx,by,bw,bh,(S-bw*s)/2,(S-bh*s)/2,bw*s,bh*s)})})}
/* 꽃 그림의 진한 부분만 잘라 칸 가운데 같은 크기로 그린다. 옅은 그림자(반투명)는 경계에서 빠진다 */
const FBOX=new WeakMap();
function fBox(src,w,h){if(FBOX.has(src))return FBOX.get(src);let r=[0,0,w,h];try{const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");x.drawImage(src,0,0,w,h);const d=x.getImageData(0,0,w,h).data;let x0=w,y0=h,x1=-1,y1=-1;
  for(let y=0;y<h;y++)for(let i=0;i<w;i++)if(d[(y*w+i)*4+3]>170){if(i<x0)x0=i;if(i>x1)x1=i;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1>x0&&y1>y0)r=[x0,y0,x1-x0+1,y1-y0+1]}catch(e){}FBOX.set(src,r);return r}
function plantSheet(i,cur,pre){const {g}=GS();const tried=new Set(g.tried||[]);
  const d=sheet(`<h2 class="h2">${cur?"다른 꽃으로 바꾸기":"어떤 꽃을 심을까요"}</h2><p class="cap">꽃 ${FLOWERS.length}종 중 ${tried.size}종을 심어 봤어요.</p>
  <div class="fgrid">${FLOWERS.map(([k,n])=>`<button data-k="${k}" class="${cur===k?"on":""}" aria-pressed="${cur===k}">${fThumb(k)}<span>${n}</span>${tried.has(k)?"":`<i class="newdot" aria-label="아직 안 심어 봄"></i>`}</button>`).join("")}</div>
  <div class="btns2"><button class="btn btn-p" id="fOk" disabled>이 꽃 심기</button></div>`,"꽃 고르기");
  paintThumbs(d);let pick=null;
  /* 눌러서 고르고(눌린 표시), 「이 꽃 심기」로 심는다 */
  d.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{pick=b.dataset.k;
    d.querySelectorAll("[data-k]").forEach(x=>{x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b)});d.querySelector("#fOk").disabled=pick===cur});
  d.querySelector("#fOk").onclick=()=>{if(!pick)return;closeSheet();doPlant(i,pick)};if(pre){const b=d.querySelector(`[data-k="${pre}"]`);if(b){b.click();b.scrollIntoView({block:"nearest"})}}}
function pullPlot(i){const {s,g}=GS();delete g.plots[i];gSave(s);pairPush();toast("꽃을 옮겨 심을 자리를 비웠어요")}

/* 이웃 고르기 (V2) */
function matchNb(crit,exclude){const r=dayRec(todayKey());let pool=NB.filter(n=>n.id!==exclude&&crit.every(k=>k==="w"?n.w===r.w:n.c[k]));let other=false;if(!pool.length){pool=NBX.filter(n=>n.id!==exclude);other=true}return {n:pool[Math.floor(Math.random()*pool.length)],other}}
function critSheet(){const {g}=GS();let sel=new Set(g.crit||[]);
  const d=sheet(`<h2 class="h2">누구네 마당에 놀러 갈까요</h2><p class="cap">여러 기준을 함께 고를 수 있어요. 맞는 마당 중 한 곳으로 가요.</p>
  <div class="chips">${CRIT.map(([k,n])=>`<button class="fchip ck ${sel.has(k)?"on":""}" data-c="${k}">${n}</button>`).join("")}</div>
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
const hi=k=>sol(k);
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
  SC.say({who:"마당",text:n?`잘했어요. 다음은 <em class="g">${n[1]}</em>예요.`:`오늘 할 일을 다 했어요. 오늘도 정말 수고 많았어요.`})}
function seniorTalk(){const S=SC;if(!S)return;const W=SENIOR.name,K="n"+SENIOR.id;
  const quest=()=>{const n=qNext();S.say({who:W,key:K,text:n?`오늘 해 볼 일은 <em class="g">${n[1]}</em>예요. 같이 해 볼래요?`:`오늘 할 일은 다 했네요. 오늘은 마당에서 천천히 쉬어요.`,
    ch:n?[{t:"좋아요",fn:()=>doQuest(n[0])},{t:"다음에 할게요",q:1}]:[{t:"고마워요",q:1}]})};
  S.say({who:W,key:K,text:"왔어요? 오늘 마음은 좀 어때요?",ch:[
    {t:"조금 불안해요",fn:()=>S.say({who:W,key:K,text:"그 마음, 자연스러운 거예요. 저도 이맘때는 하루가 참 길었어요. 불안한 날엔 작은 일 하나만 해 봐요.",next:quest})},
    {t:"그럭저럭 괜찮아요",fn:()=>S.say({who:W,key:K,text:"다행이에요. 괜찮은 날은 그대로 누려도 돼요.",next:quest})},
    {t:"많이 지쳤어요",fn:()=>S.say({who:W,key:K,text:"여기까지 오느라 정말 애썼어요. 오늘은 쉬어 가도 괜찮아요.",next:quest})}]})}
function doQuest(id){const {g}=GS();
  if(id==="plant"){const i=PLOTS.findIndex((_,k)=>!g.plots[k]);const p=PLOTS[i<0?0:i];if(i<0){SC.say({who:"마당",text:"꽃밭이 가득 찼네요. 꽃 하나를 다른 꽃으로 바꿔 심어 봐요.",next:()=>SC.walkTo(p.x,p.y+.004)})}else SC.walkTo(p.x,p.y+.004)}
  else if(id==="read")SC.walkTo(MAIL.x+.02,MAIL.y+.02);
  else{const n=NB.find(x=>!(g.water||{})["nb"+x.id+todayKey()])||NB[0];SC.say({who:"마당",text:`<em class="b">${esc(n.name)}</em>님 마당에 놀러 가 봐요. 꽃밭에서 물을 줄 수 있어요.`,next:()=>go("nbg-"+n.id)})}}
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
 {id:"l1",at:-17,from:"해솔",who:"2차 시험관 졸업 · 주사 공포 극복",when:"과배란 주사 시작하는 날",body:["오늘부터 주사 시작이죠. 저는 첫 주사 앞에서 바늘만 한참을 쳐다봤어요. 알람은 세 개나 맞춰 놓고, 그래도 못 미더워서 시계를 또 봤고요.", "무서운 게 당연해요. 귀찮은 것도 당연하고요. 몸이 붓고 마음이 콕콕 예민해지는 날엔, 그게 다 몸이 제 일을 하느라 그런 거더라고요.", "너무 멀리까지 세지 말아요. 오늘 하나, 그것만 세면 돼요. 하루가 모이면 그게 길이 되더라고요."]},
 {id:"l2",at:-5,from:"다온",who:"채취 세 번 · 지금 임신 20주",when:"난자 채취하는 날",body:["오늘 채취하는 날이네요. 빈속으로 병원 가던 그 길이 어찌나 길던지요. 늘 다니던 길인데, 그날은 두 배는 더 걸은 것 같았어요.", "몇 개가 나왔는지, 그 숫자가 귓가에 오래 남을 수 있어요. 그래도 숫자는 오늘의 한 장면일 뿐이에요. 여기까지 몸을 데리고 온 당신이 오늘의 주인공이에요.", "오늘은 아무것도 하지 마요. 뜨끈한 거 한 그릇 먹고, 이불 끝까지 덮고 일찍 자요. 그게 오늘 할 일의 전부예요."]},
 {id:"l3",at:0,from:"보리",who:"두 번째 이식에 임신 · 세 살 아들 엄마",when:"배아 이식하는 날",body:["이식 끝난 날이네요. 저는 집에 오는 내내 달걀 품은 사람처럼 걸었어요. 재채기 한 번에 혼자 화들짝 놀라고요.", "이제 기다리는 시간이에요. 배가 콕 하면 설렜다가, 아무렇지 않으면 철렁했다가. 하루에도 몇 번씩 마음이 물처럼 들고 나요. 원래 그래요. 이상한 거 하나도 아니에요.", "조심은 하되, 너무 숨죽이진 말아요. 밥 먹고, 볕 쬐고, 평소처럼. 그거면 돼요."]},
 {id:"l4",test:-1,from:"연두",who:"1차 시험관 졸업 · 두 살 딸 엄마",when:"1차 임신 피검사 전날",body:["내일이 피검사네요. 저도 그 전날 밤엔 천장만 봤어요. 몸이 조금만 달라도 무슨 뜻일까 붙잡았다가, 아니야 아무것도 아니야 하고 놓았다가. 밤새 그것만 했지 뭐예요.", "지금 무슨 마음이 들어도 다 괜찮아요. 기대해도 되고, 무서워도 돼요. 내일 나올 숫자가 당신이 버텨 온 날들을 다 말해 주진 못해요. 여기까지 온 걸음은 그 숫자보다 훨씬 커요.", "오늘 밤은 따뜻한 물 한 잔 마시고 일찍 누워요. 마당에 꽃 한 송이 심어 두고 자도 좋고요. 꽃은 밤새 혼자서도 잘 크거든요."]},
 {id:"l5",test:0,from:"마루",who:"피검사만 세 번 · 지금 임신 12주",when:"1차 임신 피검사 날",body:["검사실 앞 의자가 생각나요. 피 뽑는 건 눈 깜짝할 새인데, 연락 기다리는 몇 시간은 꼭 한 계절 같았어요.", "휴대폰을 백 번 들여다보는 거, 당연해요. 그래도 할 수 있으면 잠깐 동네 한 바퀴 걸어요. 아니면 편한 사람한테 실없는 얘기라도 걸어 보고요.", "결과가 어떻든, 오늘을 건너온 당신한테 먼저 말해 주고 싶어요. 참 애썼다고요."]},
 {id:"l6",test:3,from:"하람",who:"한 번 쉬고 다시 도전 · 4차 시험관 졸업",when:"결과를 듣고 며칠 뒤",body:["결과 듣고 며칠 지났죠. 웃음이 나는 날이든, 아직 남 얘기 같은 날이든, 가슴이 쿵 내려앉은 날이든. 지금 그대로 괜찮아요.", "저는 결과 들은 날보다 그다음 며칠이 더 힘들었어요. 괜찮은 얼굴 하느라 진이 다 빠졌거든요. 무거운 날엔 무거운 채로 하루를 보내도 돼요. 젖은 마음도 마를 시간이 필요하니까요.", "다음 진료 때 묻고 싶은 게 생기면 적어 두세요. 사소한 거라도요. 궁금한 건 다 물어봐도 되는 거예요."]}];
const D0=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const LDATE=L=>{const d=D0();d.setDate(d.getDate()+(L.test!=null?ME.toTest+L.test:-ME.day+L.at));return d};
const lSince=()=>{const {s,g}=GS();if(!g.since){g.since=todayKey();gSave(s)}const [y,m,d]=g.since.split("-").map(Number);return new Date(y,m-1,d)};
const lGot=()=>{const t=D0(),f=lSince();return LETTERS.filter(L=>{const d=LDATE(L);return d<=t&&d>=f})};
const lUnread=()=>{const r=GS().g.lread||{};return lGot().find(L=>!r[L.id])};
function showLetter(id,first){const L=LETTERS.find(x=>x.id===id)||lGot()[0];if(!L)return;document.querySelectorAll(".dim").forEach(d=>d.remove());const d=document.createElement("div");d.className="dim center ldim";
  d.innerHTML=`<div class="gletter" role="dialog" aria-modal="true" aria-labelledby="lTo" tabindex="-1"><div class="gl-env" aria-hidden="true"><i class="gl-back"></i><i class="gl-front"></i><i class="gl-flap"></i></div><div class="gl-paper"><p class="gl-to" id="lTo">${esc(myNick())}님에게</p>${L.body.map(t=>`<p>${t}</p>`).join("")}<p class="gl-from">먼저 이 길을 걸어 본<br>${L.from} 선배가</p><p class="gl-who">${L.who}</p></div><button class="btn btn-p" id="lOk">${first?"마당 둘러보기":"닫기"}</button></div>`;
  document.body.appendChild(d);const close=()=>{d.remove();removeEventListener("keydown",esk);if(first){const {s,g}=GS();const was=Object.keys(g.lread||{}).length;g.lread={...(g.lread||{}),[L.id]:Date.now()};g.letter=1;gSave(s);}};
  const esk=e=>{if(e.key==="Escape")close()};addEventListener("keydown",esk);d.querySelector("#lOk").onclick=close;setTimeout(()=>d.querySelector(".gletter").focus({preventScroll:true}),30)}

/* ---------- 화면: 마당 홈 (전체 화면) ---------- */
const TALK=`<div class="talk" id="talk" hidden><div class="talk-ch" role="group" aria-label="고르기"></div><div class="talk-box" role="dialog" aria-live="polite"><span class="talk-tag"></span><p class="talk-q"></p></div></div>`;
const CLOCK=`<span id="clk" aria-label="지금 시각"></span>`;
const near0=(list,from)=>list.slice().sort((a,b)=>dist(from,a)-dist(from,b))[0];
function gardenPage(){seedPast();const {g}=GS();for(const k in g.plots)if(+k>=PLOTS.length)delete g.plots[k];const r=dayRec(todayKey());const unread=g.gb.filter(v=>!v.read).length;
  const empty=PLOTS.map((p,i)=>({...p,i})).filter(p=>!g.plots[p.i]);const done=TASKS.filter(x=>r.t[x[0]]).length;
  const pct=dayPct();
  const ms=missions(),mdone=ms.filter(x=>x.done).length,kinds=FLOWERS.filter(([k])=>bagOf(g)[k]).length;
  /* 상단: 당근이네처럼 오른쪽 위에 재화 칩 줄(꽃 송이 · 꽃 종류) + 레벨형 칩(오늘 미션 %) */
  fullShell(`${PLANTK?`<div class="plant-bn" id="plantBn" role="status"><span>${fName(PLANTK)}${(fName(PLANTK).charCodeAt(fName(PLANTK).length-1)-44032)%28?"을":"를"} 심을 빈자리를 눌러 주세요</span><button onclick="GD.plantX()">취소</button></div>`:""}<div class="dg-top">${(()=>{const wn=(WEA.find(x=>x[0]===r.w)||[])[1];return `<button class="dchip wx" onclick="GD.weather()" aria-label="오늘 마음 날씨 ${wn||"고르기"}"><span class="dcic">${r.w?wIcon(r.w):si("sun")}</span><b>${wn||"날씨"}</b></button>`})()}<button class="dchip" onclick="GD.dex()" aria-label="모은 꽃 ${bagN(g)}송이"><span class="dcic f">${si("flower")}</span><b>${bagN(g).toLocaleString()}</b></button><button class="dlv" onclick="GD.mission()" aria-label="오늘 미션 ${pct}% 완료"><span class="dcic j">${si("flag")}</span><i style="--p:${pct}%"><b class="${pct>=60?"w":""}">${pct}%</b></i></button></div>
  <!-- 오른쪽 버튼 한 줄, 같은 간격. 꾸미기만 전체 페이지, 나머지는 아래에서 올라오는 시트 (사용자 요청 2026-12-06) -->
  <div class="yd-tr">
    <button class="yd-ib" id="hTest" onclick="GD.book()" data-t="활동" aria-label="활동">${si("pad")}</button>
    <button class="yd-ib" id="hDeco" onclick="GD.deco()" data-t="꾸미기" aria-label="꾸미기">${si("paint")}</button>
    <button class="yd-ib" id="hGb" onclick="GD.gbook()" data-t="방명록" aria-label="방명록">${si("book")}${unread?`<b class="hbadge">${unread}</b>`:""}</button>
    <button class="yd-ib" id="hVil" onclick="GD.village()" data-t="마을" aria-label="마을">${si("vil")}</button>
  </div>
  ${TALK}`);
  paintThumbs(app);
  
  /* 내 꽃밭 물 주기: 하루 한 번, 물 준 날은 흙이 촉촉하게 진해짐 */
  const myWd=()=>!!(GS().g.water||{})["me"+todayKey()];
  const myWater=GW=()=>{const m=SC.me,pi=Object.keys(GS().g.plots).map(Number).filter(i=>PLOTS[i]&&GS().g.plots[i]).sort((a,b)=>Math.hypot(PLOTS[a].x-m.x,PLOTS[a].y-m.y)-Math.hypot(PLOTS[b].x-m.x,PLOTS[b].y-m.y))[0],p=PLOTS[pi>=0?pi:0];SC.act("water",p.x-.05,p.y+.004,waterNow,2)};
  const waterNow=()=>{const {s,g}=GS();g.water=g.water||{};g.water["me"+todayKey()]=1;let grew=0,full=0;Object.values(g.plots).forEach(f=>{const w=wOf(f);if(w<GROW){f.w=w+1;grew++;if(f.w===GROW)full++}else f.w=GROW});gSave(s);pairPush();
    SC.say({who:"꽃밭",text:full?`물을 주니 꽃이 <em class="g">활짝</em> 피었어요.`:grew?`물을 주니 꽃이 쑥 자랐어요. 내일 또 물을 주면 더 자라요.`:`꽃이 모두 활짝 피어 있어요. 물을 주니 더 싱그러워요.`})};
  const vis=()=>{const {g}=GS();return g.gb.slice(0,VSLOT.length-1).map((v,i)=>{const n=nbByFrom(v.from);return {...v,look:n?n.look:v.look,x:VSLOT[i][0],y:VSLOT[i][1],name:n?n.name:v.from}}).concat(mates())};
  SC=scene($("#isle"),{wander:1,plantAt:t=>{const i=+(t.key.match(/^p(\d+)/)||[])[1];if(GS().g.plots[i]){toast("이미 꽃이 있는 자리예요. 빈자리를 눌러 주세요");return}const k=PLANTK;PLANTK=null;const bn=$("#plantBn");bn&&bn.remove();SC.act("plant",SC.me.x,SC.me.y,()=>doPlant(i,k),0)},yard:()=>myYard(GS().g),talk:$("#talk"),root:$("#gfull"),clock:$("#clk"),look:()=>myLook(GS().g),weather:()=>dayRec(todayKey()).w,
    plots:()=>{const {g}=GS();const o={};Object.entries(g.plots).forEach(([i,f])=>{const w=wOf(f);o[i]={k:f.k,small:w===0,sc:WSC[w]}});return o},
    watered:()=>!!(GS().g.water||{})["me"+todayKey()],unread:()=>GS().g.gb.filter(v=>!v.read).length,visitors:vis,
    npcs:()=>[],
    onVisitor:v=>{if(v.mate)return;const {s,g}=GS();const x=g.gb.find(y=>y.id===v.id);if(x&&!x.read){x.read=1;gSave(s);syncBadge()}const n=nbByFrom(v.from);visitorSheet(v,n)},
    targets:()=>{const {g}=GS();const t=PLOTS.map((p,i)=>{const f=g.plots[i];const nm=f&&fName(f.k);return {key:"p"+i+(f?f.k:""),place:"꽃밭",x:p.x,y:p.y+.004,ring:p.y,r:.03,hit:.035,
        q:()=>{if(!f)return `<em class="g">빈 자리</em>예요. 어떤 꽃을 심을까요?`;const w=wOf(GS().g.plots[i]||f),st=w>=GROW?`<em>${nm}</em>${josa(nm,"가","이")} 활짝 피었어요.`:`<em>${nm}</em>${josa(nm,"가","이")} 자라고 있어요. 물을 ${GROW-w}번 더 주면 활짝 펴요.`;return st+(myWd()?` 오늘은 <em class="b">물</em>을 줬어요.`:w<GROW?` <em class="b">물</em>을 줄까요?`:"")},
        ch:()=>{if(f)return (myWd()?[]:[{t:"물 주기",fn:myWater,p:1}]).concat([{t:"다른 꽃으로 바꾸기",fn:()=>plantSheet(i,f.k)},{t:"꽃 비우기",fn:()=>pullPlot(i)}]);const {g}=GS();const tried=new Set(g.tried||[]);const pick=FLOWERS.filter(x=>!tried.has(x[0])).concat(FLOWERS.filter(x=>tried.has(x[0])));const o=(i*5+new Date().getDate())%Math.max(1,pick.length-3);
          return pick.slice(o,o+3).map(([k,n])=>({t:n,fn:()=>plantSheet(i,null,k)})).concat([{t:"다른 꽃 고르기",fn:()=>plantSheet(i)}])}}});
      /* 방명록은 집 근처(우편함)에서 열지 않고 오른쪽 방명록 버튼에서만 본다(사용자 요청) */
      return t}});
  pairSub();const nl=lUnread();if(nl)setTimeout(()=>{if(document.getElementById("hGb")&&!document.querySelector(".dim"))showLetter(nl.id,1)},400)}

/* ---------- 화면: 이웃 마당 (V3, 전체 화면) ---------- */
function nbPage2(id){const n=nbOf(id);if(!n)return go("");const wk="nb"+id+todayKey();
  const wd=()=>!!(GS().g.water||{})[wk];const sent=()=>!!(GS().g.sent||{})[id];
  fullShell(`<div class="hud-top"><div class="hud-row">${hb("nBack",hi("back"),"","history.length>1?history.back():go('')")}<div class="ac-plate"><b>${n.name}</b></div><span class="dchip wx" aria-label="${n.name}님 마음 날씨 ${wName(n.w)}"><span class="dcic">${wIcon(n.w)}</span><b>${wName(n.w)}</b></span></div></div>
  <!-- 내 마당과 같은 오른쪽 버튼 줄(사용자 요청: 버튼 스타일 통일) -->
  <div class="yd-tr">
    <button class="yd-ib" id="nWater" data-t="${wd()?"물 줬어요":"물 주기"}" aria-label="물 주기">${si("drop")}</button>
    <button class="yd-ib" id="nWrite" onclick="GD.write('${id}')" data-t="${sent()?"방명록 고치기":"방명록"}" aria-label="방명록">${si("book")}</button>
    <button class="yd-ib" id="nNext" onclick="GD.next('${id}')" data-t="다른 마당" aria-label="다른 마당">${si("home")}</button>
  </div>
  ${TALK}`);
  const water=()=>{const {s,g}=GS();g.water=g.water||{};if(g.water[wk])return;g.water[wk]=1;gSave(s);toast(`${n.name}님 마당에 물을 줬어요`);const b=$("#nWater");if(b){b.dataset.t="물 줬어요";b.disabled=true}};
  const waterTalk=()=>{const was=qDone("water");water();SC.say({who:n.name,key:"host",text:"고마워요. 꽃이 반짝반짝해졌어요.",next:()=>afterQuest("water",was)})};
  const mailTalk=()=>{const {g}=GS();if(!g.look)return writeSheet(id);
    SC.say({who:"우편함",text:`${esc(n.name)}님에게 남길 말을 골라요. 남긴 글은 ${esc(n.name)}님만 볼 수 있어요.`,ch:PHRASES.slice(0,3).map(p=>({t:p,fn:()=>{const {s,g}=GS();g.sent=g.sent||{};g.sent[id]={msg:p,t:Date.now(),name:n.name};gSave(s);const b=$("#nWrite");if(b)b.dataset.t="방명록 고치기";
      SC.say({who:n.name,key:"host",text:`'${p}' 고마워요. 덕분에 힘이 나요.`})}})).concat([{t:"직접 쓰기",fn:()=>writeSheet(id)},{t:"그만두기",q:1}])})};
  $("#nWater").onclick=()=>{if(!wd())waterTalk()};if(wd())$("#nWater").disabled=true;
  SC=scene($("#isle"),{yard:()=>n.yard,talk:$("#talk"),root:$("#gfull"),clock:$("#clk"),look:()=>myLook(GS().g),weather:()=>n.w,
    plots:()=>n.plots,watered:wd,host:{look:n.look,name:n.name},hostSay:()=>"놀러 와 줘서 고마워요.",
    hostTalk:()=>SC.say({who:n.name,key:"host",text:"놀러 와 줘서 고마워요. 천천히 둘러보고 가요.",ch:(wd()?[]:[{t:"꽃에 물 줄게요",fn:waterTalk}]).concat([{t:sent()?"방명록 고칠게요":"방명록 남길게요",fn:mailTalk},{t:"잘 있어요",q:1}])}),
    /* 내가 남긴 방명록은 캐릭터로 세우지 않는다: 이미 '나'가 서 있어 같은 캐릭터가 둘로 보이던 문제(사용자 요청). 고치기는 오른쪽 방명록 버튼 */
    visitors:()=>[],
    targets:()=>{const t=PLOTS.map(p=>({key:"nbp",place:"꽃밭",x:p.x,y:p.y+.004,ring:p.y,r:.03,hit:.035,get off(){return wd()},
        q:()=>wd()&&!TESTALL?`오늘은 이미 <em class="b">물</em>을 줬어요. 내일 또 줄 수 있어요.`:`${n.name}님의 <em class="g">꽃밭</em>이에요. 물을 줄까요?`,
        ch:()=>wd()?[]:[{t:"물 주기",fn:waterTalk,p:1}]}));
      t.push({key:"mail",place:"우편함",x:MAIL.x,y:MAIL.y+.02,r:.06,hit:.04,ax:MAIL.x+.02,ay:MAIL.y+.02,
        q:()=>sent()?`남긴 <em class="b">방명록</em>을 고칠까요?`:`이웃에게 <em class="b">방명록</em>을 남길까요?`,ch:()=>[{t:sent()?"방명록 고치기":"방명록 남기기",fn:mailTalk}]});return t}})}

/* ---------- 화면: 캐릭터 만들기 ---------- */
let AFTER=null,DRAFT=null,ADIR=0;
const ACAT=[["hair","머리"],["hairC","머리 색"],["outfit","옷"],["outC","옷 색"],["acc","소품"],["accC","소품 색"]];
function avatarPage(){const {g}=GS();if(!DRAFT)DRAFT=window.ART.normLook(g.look);
  const sw=k=>/C$/.test(k);
  app.innerHTML=`${backNav("내 캐릭터")}
  <div class="card avprev"><canvas id="avc" width="320" height="320" aria-label="캐릭터 미리보기"></canvas>
    <div class="avtools"><button class="fchip" id="aTurn">돌려 보기</button><button class="fchip" id="aRand">무작위</button></div></div>
  ${ACAT.map(([k,n])=>`<div class="sec-h px"><h2 class="h2 sm">${n}</h2></div><div class="aopts ${sw(k)?"sw":""}">${OPT[k].map(([v,lab],i)=>sw(k)?`<button class="${DRAFT[k]===i?"on":""}" data-a="${k}" data-i="${i}" aria-label="${lab}"><i style="background:${v}"></i></button>`:`<button class="${DRAFT[k]===i?"on":""}" data-a="${k}" data-i="${i}"><canvas width="112" height="112"></canvas><span>${lab}</span></button>`).join("")}</div>`).join("")}
  <div class="btns2 stick"><button class="btn btn-p" id="aSave">${AFTER?"저장하고 방명록 쓰기":"저장하기"}</button></div>`;
  const draw=()=>{const cv=$("#avc"),x=cv.getContext("2d");x.clearRect(0,0,320,320);drawGirl(x,160,300,270,DRAFT,ADIR,0);
    document.querySelectorAll(".aopts:not(.sw) button").forEach(b=>{const k=b.dataset.a,i=+b.dataset.i;const L={...DRAFT,[k]:i};const cc=b.querySelector("canvas").getContext("2d");cc.clearRect(0,0,112,112);
      if(k==="outfit")drawGirl(cc,56,108,100,L,0,0);else drawGirl(cc,56,214,200,L,0,0)});
    document.querySelectorAll(".aopts button").forEach(b=>b.classList.toggle("on",DRAFT[b.dataset.a]===+b.dataset.i))};
  draw();
  document.querySelectorAll(".aopts button").forEach(b=>b.onclick=()=>{DRAFT[b.dataset.a]=+b.dataset.i;draw()});
  $("#aTurn").onclick=()=>{ADIR=[0,1,3,2][([0,1,3,2].indexOf(ADIR)+1)%4];draw()};
  $("#aRand").onclick=()=>{DRAFT=randomLook();draw()};
  $("#aSave").onclick=()=>{const {s,g}=GS();g.look={...DRAFT};gSave(s);DRAFT=null;ADIR=0;toast("캐릭터를 저장했어요");const a=AFTER;AFTER=null;if(a){go(a);setTimeout(()=>writeSheet(a.slice(4)),60)}else go("")}}

/* ---------- 화면: 오늘의 마음 (G3 · G4) ---------- */
const MOODW=["가라앉아 있어요","괜히 눈물이 나요","작은 증상에도 예민해져요","불안해요","기대돼요","무덤덤해요","조금 괜찮아요","지쳤어요","고마운 마음이에요"];
function moodPage(){seedPast();const r=dayRec(todayKey());const done=TASKS.filter(x=>r.t[x[0]]).length;const sel=new Set(r.mw||[]);const SR=null;/* 아티팩트 화면에서는 마이크를 쓸 수 없어 말로 남기기를 두지 않는다 */
  app.innerHTML=`${backNav("오늘의 마음")}<div class="gstrip">${r.w?wIcon(r.w):""}<span>이식 ${ME.day}일째 · 오늘 처치 ${done} / ${TASKS.length}</span></div>
  <div class="sec-h px"><h2 class="h2">지금 마음에 가까운 말</h2></div><p class="cap" style="margin:-4px 4px 0">여러 개 골라도, 안 골라도 괜찮아요.</p>
  <div class="chips" style="margin:12px 0 0">${MOODW.map(w=>`<button class="fchip ck ${sel.has(w)?"on":""}" data-m="${w}">${w}</button>`).join("")}</div>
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
function gbookPage(sent,asSheet){const {s,g}=GS();
  const seg=`<div class="seg"><button class="${sent?"":"on"}" onclick="${asSheet?"GD.gbook()":"go('gbook')"}">내 마당 방명록</button><button class="${sent?"on":""}" onclick="${asSheet?"GD.gbook(1)":"go('gbook-sent')"}">이웃에게 남긴 방명록</button></div>`;
  const row=(look,name,msg,t,id,nb)=>`<button class="card gbk" ${id!=null?`onclick="GD.gb(${id})"`:nb?`onclick="go('nbg-${nb}')"`:""}><canvas data-look='${JSON.stringify(look)}' width="96" height="96"></canvas><span class="tx"><span class="cap">${name} · ${ago(Math.max(1,Math.round((Date.now()-t)/60000)))}</span><span class="body">${msg}</span></span></button>`;
  let body;
  if(sent){const e=Object.entries(g.sent||{}).sort((a,b)=>b[1].t-a[1].t);body=e.length?e.map(([id,v])=>row(myLook(g),v.name,v.msg,v.t,null,id)).join(""):`<div class="pempty"><p class="cap">아직 남긴 방명록이 없어요.</p></div><div class="btns2"><button class="btn btn-s" onclick="GD.crit()">이웃 마당에 놀러 가기</button></div>`}
  else{body=lGot().slice().reverse().map(L=>`<button class="card gbk" onclick="GD.gbL('${L.id}')"><canvas data-look='${JSON.stringify(SENIOR.look)}' width="96" height="96"></canvas><span class="tx"><span class="cap">${L.from} 선배 · ${L.who.split(" · ")[0]}</span><span class="body">${L.body[0]}</span></span></button>`).join("")+g.gb.map((v,i)=>{const n=nbByFrom(v.from);return row(n?n.look:v.look,n?n.name:v.from,v.msg,v.t,i,n&&n.id)}).join("");g.gb.forEach(v=>v.read=1);gSave(s)}
  if(asSheet)sheet(`<h2 class="h2">방명록</h2>${seg}${body}`,"방명록");else app.innerHTML=`${backNav("방명록")}${seg}${body}`;
  document.querySelectorAll("canvas[data-look]").forEach(cv=>drawGirl(cv.getContext("2d"),48,86,76,JSON.parse(cv.dataset.look),0,0))}

/* ---------- 여정: 마음 날씨는 마당과 같은 시트로 ---------- */
function journeyPatch(){const h=document.querySelector("#app .hero .h1");if(h)h.textContent="여정";
  const wea=document.querySelector("#app .wea");if(wea){const h3=wea.previousElementSibling;const r=dayRec(todayKey());const b=document.createElement("button");b.className="gw-row jw";b.innerHTML=`<span class="wi">${r.w?wIcon(r.w):`<span class="wq">?</span>`}</span><span class="t"><b class="h3">${r.w?`오늘 마음 날씨 · ${wName(r.w)}`:"오늘 마음 날씨 남기기"}</b><span class="cap">마당과 함께 바뀌어요</span></span>`;b.onclick=weatherSheet;if(h3&&h3.tagName==="H3")h3.remove();wea.replaceWith(b)}}

/* ---------- 탭 · 라우터 ---------- */
const TABS2=[["garden","마당","home"],["today","여정","flag"],["result","리포트","chart"],["my","마이","me"]];
/* 하단 탭은 어느 화면에서나 늘 떠 있다(사용자 요청 2026-12-06). 탭이 없는 화면은 마지막 탭을 켜 둔다 */
let TBLAST="garden";
tabbar=function(cur){if(cur==="village"||cur==="tests")cur="garden";document.body.classList.toggle("pg-my",location.hash==="#my");document.body.classList.toggle("pg-jr",location.hash==="#journey");document.body.classList.toggle("pg-plans",location.hash==="#plans");/* 닫기(X)로 나가는 전체 화면 흐름(녹음·사진 찍기)에선 하단 탭을 숨김 */document.body.classList.toggle("pg-full",/^#(rec|snap|g-)/.test(location.hash));document.body.classList.toggle("pg-play",/^#(tests|games)$/.test(location.hash));document.body.classList.toggle("pg-t",/^#[trgc]-/.test(location.hash));cur=cur||TBLAST;TBLAST=cur;let t=document.getElementById("tabbar");if(!t){t=document.createElement("nav");t.id="tabbar";t.className="tabbar";document.body.appendChild(t)}
  t.style.display="";requestAnimationFrame(()=>document.documentElement.style.setProperty("--tbh",t.offsetHeight+"px"));
  t.innerHTML=`<div class="tb-in">${TABS2.map(([k,n,ic])=>`<button class="${cur===k?"on":""}" onclick="go('${k==="garden"?"":k}')" aria-label="${n}">${si(ic)}<span>${n}</span></button>`).join("")}</div>`};
head=function(){return `<header class="nav"><div class="brand"><span class="wm">${BR.cap?"Madang":"madang"}</span></div></header>`};
const _r0=route;removeEventListener("hashchange",route);let GLAST=null;
route=function(){const h=decodeURIComponent(location.hash.slice(1));const same=h===GLAST;const y=scrollY;GLAST=h;stopScene();document.body.classList.remove("gmode");
  const own=(tab,fn)=>{if(window.Games)Games.stop();document.querySelectorAll(".dim").forEach(d=>d.remove());document.body.classList.add("pg-new");tabbar(tab);fn();scrollTo(0,same?y:0)};
  if(h===""||h==="garden")return own("garden",gardenPage);
  if(h==="mood")return own(null,moodPage);
  if(h==="avatar")return own(null,avatarPage);
  if(h==="deco")return own("garden",()=>{gardenPage();DS=null;decoPage()});
  if(h==="dex")return own(null,asPage(dexSheet));
  if(h==="mission")return own(null,asPage(missionSheet));
  if(h==="weather")return own(null,asPage(weatherSheet));
  if(h==="vlist")return own(null,asPage(villageList));
  if(h.startsWith("vl-"))return own(null,asPage(()=>villageIn(h.slice(3))));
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
window.gart3d=(spec)=>{const g=(window.__GAMES||[]).find(x=>x.art===spec);const u=g&&GFL[g.id]&&flURL(GFL[g.id]);if(u)return img3(u);/* 꽃 이름이면 그 꽃 그림(짝 카드 앞면 등이 비던 문제) */const f=spec&&spec[0],v=typeof f==="string"&&flURL(f);return v?img3(v):null};
const D3={star:()=>window.ART.icon.star,heart:()=>window.ART.icon.heart,cloud:()=>window.ART.icon.cloud,sun:()=>window.ART.icon.sun,daisy:()=>flURL("daisy")};
window.dart=(kind,x,y,size,r)=>{const f=D3[kind];const u=f&&f();return u?`<span class="deco d3" aria-hidden="true" style="left:${x};top:${y};width:${size}px;height:${size}px;--r:${r}deg">${img3(u)}</span>`:""};
window.mindBack=t=>{const n=document.querySelector("#app .nav");if(n)n.outerHTML=backNav(t)};

/* 이웃을 누르면: 그 이웃이 남긴 방명록을 먼저 보여 주고, 버튼으로 그 이웃 마당에 놀러 감 */
function visitorSheet(v,n){const name=n?n.name:String(v.from||"이웃").replace(/\s*(정원|마당)$/,"");const t=v.t?ago(Math.max(1,Math.round((Date.now()-v.t)/60000))):(v.when||"");
  const d=sheet(`<div class="wprev"><canvas id="vpc" width="160" height="160"></canvas></div><h2 class="h2 vnm"></h2><p class="cap vtm"></p>
  <div class="card" style="margin-top:12px;padding:16px"><p class="cap" style="margin:0 0 4px">내 마당에 남긴 방명록</p><p class="body vmsg" style="margin:0"></p></div>
  <div class="btns2 col">${n?`<button class="btn btn-p" id="vGo"></button>`:""}<button class="btn btn-s" id="vX">닫기</button></div>`,name+" 방명록");
  d.querySelector(".vnm").textContent=name;d.querySelector(".vtm").textContent=v.who||(t?t+" 남겼어요":"");d.querySelector(".vmsg").textContent=v.msg||"";
  drawGirl(d.querySelector("#vpc").getContext("2d"),80,150,140,v.look,0,0);
  const go_=d.querySelector("#vGo");if(go_){go_.textContent=`${name}님 마당에 놀러 가기`;go_.onclick=()=>{closeSheet();go("nbg-"+n.id)}}
  d.querySelector("#vX").onclick=()=>closeSheet()}
function yardSheet(){const {g}=GS();const cur=myYard(g);const lab=t=>`<p class="cap" style="margin:16px 0 6px;font-weight:600">${t}</p>`,row=(k,list,cur)=>`<div class="chips" style="margin-top:0">${list.map((n,i)=>`<button class="fchip ${cur===i?"on":""}" data-k="${k}" data-v="${i}">${n}</button>`).join("")}</div>`;
  const d=sheet(`<h2 class="h2">마당 꾸미기</h2><p class="cap">집을 고르고 「다 꾸몄어요」를 누르면 마당이 바뀌어요. 이웃이 놀러 오면 이 모습으로 보여요.</p>
  ${lab("집 모양")}<div class="hgrid">${HOUSES.map((n,i)=>`<button class="${cur.house===i?"on":""}" data-h="${i}" aria-pressed="${cur.house===i}"><i style="background-image:url(${hThumb(i)})"></i><span>${n}</span></button>`).join("")}</div>

  <div class="btns2"><button class="btn btn-p" id="yOk">다 꾸몄어요</button></div>`,"마당 꾸미기");yardSheetRest(d,cur);
  }
function pairFill(b){pairInit().then(ok=>{if(!b.isConnected)return;const {g}=GS();
    /* shortcut: 로그인 없이 볼 때는 로그인한 것처럼 화면만 보여 준다(연결은 안 됨). 실제 계정 연동 때 지운다 */
    if(!ok){b.innerHTML=PAIR2;b.querySelector("#pdCode").hidden=true;
      b.querySelector("#pdMake").onclick=()=>{const c=b.querySelector("#pdCode");c.hidden=false;c.innerHTML=`<p class="cap" style="margin-top:10px">초대 코드 <b style="font-size:17px;line-height:24px;letter-spacing:-0.005em;color:var(--grey900)">MD7K2Q</b></p>`;toast("초대 코드를 만들었어요")};
      b.querySelector("#pdJoin").onclick=()=>codeSheet(()=>toast("배우자와 연결했어요"));return}
    if(g.garden){const code=(SNAP&&SNAP.code)||g.pcode||"";const names=mateIds().map(id=>MNAME[id]).filter(Boolean);b.innerHTML=`<p class="cap">같은 꽃밭을 함께 키우고 있어요.${mateIds().length?` 함께하는 사람: <b class="pn"></b>`:` 아직 배우자가 들어오지 않았어요.`}</p>${code?`<p class="cap" style="margin-top:6px">초대 코드 <b style="font-size:17px;line-height:24px;letter-spacing:-0.005em;color:var(--grey900)" class="pc"></b></p>`:""}<div class="btns2"><button class="btn btn-s" onclick="GD.pairStop()">함께 키우기 그만두기</button></div>`;
      const pn=b.querySelector(".pn");if(pn)pn.textContent=names.join(", ")||"배우자";const pc=b.querySelector(".pc");if(pc)pc.textContent=code;return}
    b.innerHTML=PAIR2;b.querySelector("#pdCode").hidden=true;b.querySelector("#pdMake").onclick=()=>GD.pairStart();
    b.querySelector("#pdJoin").onclick=()=>codeSheet(v=>GD.pairJoin(v))})}
/* 함께 키우기: 만드는 사람은 왼쪽, 받은 사람은 오른쪽 버튼 하나만 누르면 된다. 코드 입력은 누를 때 시트로 */
const PAIR2=`<p class="cap">한 사람이 코드를 만들고, 다른 사람이 그 코드를 넣으면 같은 꽃밭을 함께 키워요.</p><div id="pdCode"></div><div class="btns2"><button class="btn btn-s" id="pdMake">초대 코드 만들기</button><button class="btn btn-s" id="pdJoin">받은 코드 넣기</button></div>`;
function codeSheet(go){const d=sheet(`<h2 class="h2">받은 코드 넣기</h2><div class="nk-f"><input id="pairIn" class="inp" maxlength="6" placeholder="코드 6자리" autocomplete="off" style="text-transform:uppercase" aria-label="받은 초대 코드"></div><div class="sh-foot"><button class="btn btn-p" id="pairGo">함께하기</button></div>`,"받은 코드 넣기");
  const i=d.querySelector("#pairIn");d.querySelector("#pairGo").onclick=()=>{closeSheet();go(i.value)};setTimeout(()=>i.focus(),250)}
function yardSheetRest(d,cur){
  d.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const k=b.dataset.k,v=+b.dataset.v;const {s,g}=GS();g.yard={...myYard(g),[k]:v};gSave(s);d.querySelectorAll(`[data-k="${k}"]`).forEach(x=>x.classList.toggle("on",x===b))});
  d.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{const k=b.dataset.p;const {s,g}=GS();const y=myYard(g);const on=!y.props.includes(k);y.props=on?y.props.concat(k):y.props.filter(x=>x!==k);g.yard=y;gSave(s);b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
  /* 집: 눌러서 고르고(눌린 표시), 「다 꾸몄어요」를 눌러야 마당에 바뀐다 */
  let hp=cur.house;d.querySelectorAll("[data-h]").forEach(b=>b.onclick=()=>{hp=+b.dataset.h;d.querySelectorAll("[data-h]").forEach(x=>{x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b)})});
  d.querySelector("#yOk").onclick=()=>{if(hp!==cur.house){const {s,g}=GS();g.yard={...myYard(g),house:hp};gSave(s)}closeSheet();toast("마당을 꾸몄어요")}}
const hImg=i=>`assets/yard4_${String(HOUSE_IDS[i]|0).padStart(2,"0")}.jpg`;
/* 고르기 칸은 마당 캡처 대신 배경 없는 집 그림만(사용자 요청 2026-12-06) */
const hThumb=i=>`assets/house/house_${String(HOUSE_IDS[i]|0).padStart(2,"0")}.webp`;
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

/* ---------- 당근이네식 흐름(사용자 요청 2026-12-06): 꽃 포인트 · 오늘 미션 % · 다 하면 큰 보상 · 꽃 도감 ---------- */
// 사용자 요청(2026-12-06): 지금 모은 꽃을 23송이로 한 번 맞춰 둠
const bagOf=g=>{const b=g.bag||(g.bag={});if(!g.bag23){g.bag23=1;const n=Object.values(b).reduce((x,y)=>x+y,0);if(n<23)b.daisy=(b.daisy|0)+23-n}return b};
const bagN=g=>Object.values(bagOf(g)).reduce((a,b)=>a+b,0);
function missions(){const k=todayKey(),r=dayRec(k),{g}=GS(),F=window.FX,out=[];
  if(F&&F.S){const S=F.S(),fk=F.todayKey,ck=(S.checks||{})[fk]||{};
    S.meds.filter(m=>(!m.until||m.until>=fk)&&(!m.from||m.from<=fk)&&(!m.only||m.only===fk)).forEach(m=>out.push({id:"m"+m.id,t:`${m.n} 챙기기`,done:!!ck[m.id],go:"go('today')"}));
    out.push({id:"sym",t:"오늘 몸의 변화 남기기",done:!!((S.sym||{})[fk]||[]).length,go:"go('today')"})}
  out.push({id:"w",t:"오늘 마음 날씨 남기기",done:!!r.w,go:"GD.weather()"});
  out.push({id:"water",t:"꽃밭에 물 주기",done:!!(g.water||{})["me"+k],go:"GD.water()"});
  return out}
const dayPct=()=>{const m=missions();return Math.round(m.filter(x=>x.done).length/m.length*100)};
const claims=g=>{const k=todayKey();g.claim=g.claim&&g.claim.k===k?g.claim:{k,ids:{}};return g.claim.ids};
const BIG="golddaisy";
function missionSheet(){const {g}=GS(),m=missions(),c=claims(g),done=m.filter(x=>x.done).length,pct=Math.round(done/m.length*100),allDone=done===m.length;
  const row=x=>`<div class="ms-row ${x.done?"on":""}"><span class="ms-ck">${x.done?sol("check",16):""}</span><span class="ms-t">${x.t}</span></div>`;
  const d=sheet(`<h2 class="h2">오늘 미션</h2><p class="cap">오늘 미션을 모두 하면 꽃 한 송이를 받아요.</p>
  <div class="ms-pct"><b>${pct}%</b><i><s style="width:${pct}%"></s></i><span>${done} / ${m.length}</span></div>
  <div class="ms-list">${m.map(row).join("")}</div>
  <div class="ms-big ${allDone?"on":""}">${fThumb(BIG)}<span class="tx"><b>보상 · ${fName(BIG)}</b><span class="cap">${allDone?"오늘 미션을 모두 마쳤어요":`미션 ${m.length-done}개 남았어요`}</span></span>${c.all?`<button class="ms-b" disabled>받았어요</button>`:`<button class="ms-b p" data-claim="all" ${allDone?"":"disabled"}>받기</button>`}</div>
  <button class="zb p" style="margin-top:16px" onclick="GD.close();go('today')">여정에서 기록하기</button>`,"오늘 미션");
  paintThumbs(d);
  d.querySelectorAll("[data-claim]").forEach(b=>b.onclick=()=>{const {s,g}=GS(),c=claims(g),id=b.dataset.claim;if(c[id])return;c[id]=1;
    const k=id==="all"?BIG:FLOWERS[Math.floor(Math.random()*FLOWERS.length)][0];bagOf(g)[k]=(bagOf(g)[k]||0)+1;gSave(s);toast(`${fName(k)} 한 송이를 받았어요`);if(d===app)route();else missionSheet()})}
function dexSheet(){const {g}=GS(),b=bagOf(g),kinds=FLOWERS.filter(([k])=>b[k]).length;
  const d=sheet(`<h2 class="h2">꽃 도감</h2><p class="cap">오늘 미션과 테스트로 받은 꽃을 모아요.</p>
  <div class="dx-sum"><b>모은 꽃</b><span>${kinds}종 · ${bagN(g)}송이</span></div>
<p class="cap dx-h">모은 꽃을 누른 뒤 마당에서 심을 자리를 골라요.</p><div class="dx-grid">${FLOWERS.map(([k,n])=>b[k]?`<button class="dx" onclick="GD.plant('${k}')" aria-label="${n} 심기">${fThumb(k)}<em>x${b[k]}</em><span>${n}</span></button>`:`<div class="dx off">${fThumb(k)}<span>${n}</span></div>`).join("")}</div><div class="dx-act sh-foot"><button class="btn btn-p" onclick="GD.water()">꽃밭에 물 주기</button></div>`,"꽃 도감");
  paintThumbs(d)}
/* ---------- 마을: 병원별 · 지역별 마을 목록 → 마을 안 이웃 → 이웃 마당 ---------- */
const ALLNB=()=>NB.concat(NBX);
const VILLS=[{id:"h1",kind:"병원",name:"봄빛 여성병원 마을",mine:1,m:["n1","n2","n4","n8","n10"]},{id:"h2",kind:"병원",name:"새싹 난임센터 마을",m:["n3","n5","n7","x1"]},{id:"h3",kind:"병원",name:"햇살 산부인과 마을",m:["n6","n9","x2","x3"]},
  {id:"r1",kind:"지역",name:"서울 마을",mine:1,m:["n1","n3","n6","n9","x2"]},{id:"r2",kind:"지역",name:"경기 마을",m:["n2","n4","n7","x1"]},{id:"r3",kind:"지역",name:"부산 마을",m:["n5","n8","n10","x3"]}];
function villageList(){const card=v=>`<button class="vl" data-v="${v.id}"><span class="vl-ic vl-four" aria-hidden="true">${v.m.slice(0,4).map(n=>`<canvas data-vnb="${n}" width="48" height="48"></canvas>`).join("")}</span><span class="tx"><b>${v.name}${v.mine?`<em>내 마을</em>`:""}</b><span class="cap">이웃 ${v.m.length}명</span></span>${sol("chev",20)}</button>`;
  const d=sheet(`<h2 class="h2">마을</h2><p class="cap">같은 병원, 같은 지역 이웃이 모여 사는 마을이에요. 마을을 골라 들어가 보세요.</p>
  <div class="seg vl-seg" role="tablist">${["병원","지역"].map(k=>`<button role="tab" data-k="${k}" class="${VLK===k?"on":""}" aria-selected="${VLK===k}">${k}별 마을</button>`).join("")}</div><div class="vl-list"></div>`,"마을");
  /* 병원별 · 지역별을 탭으로 나눔(사용자 요청) */
  const list=d.querySelector(".vl-list"),show=()=>{list.innerHTML=VILLS.filter(v=>v.kind===VLK).map(card).join("");d.querySelectorAll(".vl-seg [data-k]").forEach(t=>{const on=t.dataset.k===VLK;t.classList.toggle("on",on);t.setAttribute("aria-selected",on)});
    /* 마을 표시: 이웃 4명을 Z 순서(위 왼쪽 → 위 오른쪽 → 아래 왼쪽 → 아래 오른쪽)로 */list.querySelectorAll("canvas[data-vnb]").forEach(cv=>{const n=nbOf(cv.dataset.vnb);n&&drawGirl(cv.getContext("2d"),24,47,44,n.look,0,0)});
    list.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>d===app?go("vl-"+b.dataset.v):villageIn(b.dataset.v))};
  d.querySelectorAll(".vl-seg [data-k]").forEach(t=>t.onclick=()=>{VLK=t.dataset.k;show()});show()}
let VLK="병원";
function villageIn(id){const v=VILLS.find(x=>x.id===id);
  const d=sheet(`<h2 class="h2">${v.name}</h2><p class="cap">${v.kind==="병원"?"같은 병원에 다니는":"같은 지역에 사는"} 이웃 ${v.m.length}명이에요. 이웃을 골라 마당에 놀러 가요.</p>
  <div class="nbs">${v.m.map(nid=>{const x=nbOf(nid);return `<button onclick="go('nbg-${x.id}')"><canvas data-nb="${x.id}" width="96" height="104"></canvas><span>${x.name}</span></button>`}).join("")}</div>`,v.name);
  d.querySelectorAll("canvas[data-nb]").forEach(cv=>drawGirl(cv.getContext("2d"),48,100,92,nbOf(cv.dataset.nb).look,0,0))}
function decoPick(){const d=sheet(`<h2 class="h2">꾸미기</h2><p class="cap">무엇을 꾸밀까요?</p><div class="btns2"><button class="btn btn-s" data-k="av">캐릭터</button><button class="btn btn-p" data-k="yd">마당</button></div>`,"꾸미기");d.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{closeSheet();b.dataset.k==="av"?go('avatar'):yardSheet()})}
/* 테스트·놀이 시트: 기존 화면 함수가 그린 스티커북을 그대로 빌려 와서(마당 노드는 잠깐 빼 두었다 되돌림) 시트에 담는다 */
/* 테스트·놀이를 한 시트에 탭으로(마을 목록과 같은 줄 스타일, 사용자 요청 2026-12-06) */
function bookRows(kind){const keep=[...app.childNodes],cls=document.body.className,h=location.href;const tmp=document.createElement("div");
  try{history.replaceState(null,"","#"+kind);kind==="tests"?testRoute():Games.route();tmp.innerHTML=app.querySelector(":scope>.book")?.innerHTML||"";var cnt=app.querySelector(":scope>.book-h .badge")?.textContent||""}catch(e){}
  history.replaceState(null,"",h);app.replaceChildren(...keep);document.body.className=cls;
  const rows=[...tmp.querySelectorAll(".slot")].map(sl=>{const oc=sl.getAttribute("onclick")||"",id=(oc.match(/go\('([^']+)'\)/)||[])[1]||"",done=!sl.classList.contains("empty"),
    fk=sl.querySelector("[data-fk]")?.dataset.fk||(id.startsWith("g-")?GFL[id.slice(2)]:""),t=(sl.getAttribute("aria-label")||sl.querySelector(".q")?.textContent||"").replace(/ ?(결과 보기|테스트 하러 가기|시작하기|하기)$/,"");
    return `<button class="vl bk-row${done?" got":""}" onclick="${oc.replace(/"/g,"&quot;")}"><span class="vl-ic">${fk?fThumb(fk):""}</span><span class="tx"><b>${t}</b><span class="cap">${fk?`<em class="bk-f">${fName(fk)}</em> · `:""}${esc0(id.startsWith("g-")?BKD[id.slice(2)]:(typeof TESTS==="object"&&TESTS[id.replace(/^[tr]-/,"").split("-")[0]]||{}).sub||"")}</span></span>${sol("chev",20)}</button>`}).join("");
  return {rows,cnt}}
let BKK="tests";

/* 활동 시트 한 줄 설명. 놀이 소개 문구(sub)에는 바뀌기 전 꽃 이름이 들어 있어 따로 둔다 */
const BKD={catch:"떨어지는 꽃을 바구니로 받아요",water:"타이밍을 맞춰 물을 주고 씨앗을 키워요",three:"같은 꽃을 세 개씩 줄 세워 모아요",stack:"움직이는 화단을 딱 맞춰 높이 쌓아요",simon:"반짝인 순서대로 꽃을 눌러요",drop:"씨앗을 떨어뜨려 합치며 크게 키워요",match:"뒤집힌 꽃 카드의 짝을 찾아요",bugs:"화분에 올라온 벌레를 톡톡 쫓아요",sudoku:"식물을 겹치지 않게 줄 세워요"},esc0=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
function bookSheet(kind){BKK=kind||BKK;
  const d=sheet(`<h2 class="h2">활동</h2><p class="cap bk-cnt"></p><div class="seg vl-seg" role="tablist">${[["tests","테스트"],["games","놀이"]].map(([k,n])=>`<button role="tab" data-k="${k}" class="${BKK===k?"on":""}" aria-selected="${BKK===k}">${n}</button>`).join("")}</div><div class="vl-list bk-list"></div>`,"활동");
  const list=d.querySelector(".bk-list"),show=()=>{const r=bookRows(BKK);list.innerHTML=r.rows;d.querySelector(".bk-cnt").textContent=r.cnt?`모은 스티커 ${r.cnt}. 하나씩 해 보면 꽃을 한 송이씩 받아요.`:"";paintThumbs(list);
    d.querySelectorAll(".vl-seg [data-k]").forEach(t=>{const on=t.dataset.k===BKK;t.classList.toggle("on",on);t.setAttribute("aria-selected",on)})};
  d.querySelectorAll(".vl-seg [data-k]").forEach(t=>t.onclick=()=>{BKK=t.dataset.k;show()});show();
  d.addEventListener("click",e=>{if(e.target.closest(".bk-row")){BKFROM=BKK;closeSheet()}},true)}
/* 시트에서 고른 테스트·놀이 소개에서 뒤로 오면 그 시트를 다시 연다 */
let BKFROM=null;addEventListener("hashchange",e=>{const o=(e.oldURL.split("#")[1]||"");if(!BKFROM||location.hash.replace("#",""))return;const k=BKFROM;BKFROM=null;if(/^[tg]-/.test(o))setTimeout(()=>bookSheet(k),450)});
window.GD={deco:()=>{DS=null;decoPage()},book:k=>bookSheet(k),gbL:id=>{const L=LETTERS.find(x=>x.id===id);if(!L)return;const {s,g}=GS();g.lread={...(g.lread||{}),[id]:Date.now()};gSave(s);visitorSheet({from:L.from+" 선배",look:SENIOR.look,msg:L.body.join("\n\n"),when:L.when,who:L.who},null)},say:inp=>{const t=inp.value.trim();if(!t)return;MYSAY={t,u:Date.now()+6500,f:1};inp.value="";inp.blur()},deco:()=>go('deco'),yard:yardSheet,mission:()=>missionSheet(),close:()=>closeSheet(),gbook:sent=>gbookPage(!!sent,1),water:()=>{closeSheet();if(location.hash.replace("#","")===""&&GW)GW();else{go("");setTimeout(()=>GW&&GW(),700)}},plant:k=>{const {g}=GS();if(PLOTS.every((_,j)=>g.plots[j]))return toast("꽃밭이 가득 찼어요. 마당에서 꽃을 비우면 새로 심을 수 있어요");PLANTK=k;closeSheet();if(location.hash.replace("#","")==="")route();else go("")},plantX:()=>{PLANTK=null;const bn=$("#plantBn");bn&&bn.remove()},dex:()=>dexSheet(),gb:i=>{const v=GS().g.gb[i];if(!v)return;const n=nbByFrom(v.from);visitorSheet(n?{...v,look:n.look}:v,n)},pairStart,pairJoin,pairStop,letter:id=>showLetter(id||(lGot()[0]||{}).id),phone:on=>{const o=document.getElementById("phone");if(!o)return;o.hidden=!on;if(on){o.onclick=e=>{if(e.target===o)GD.phone(false)};const f=o.querySelector(".hb");f&&f.focus({preventScroll:true})}else{const b=document.getElementById("hPh");b&&b.focus({preventScroll:true})}},village:()=>villageList(),mind:mindSheet,weather:()=>weatherSheet(),crit:critSheet,write:writeSheet,next:id=>{const {g}=GS();const m=matchNb(g.crit||[],id);if(m.other)toast("기준에 맞는 이웃이 없어 다른 마을에서 찾았어요");go("nbg-"+m.n.id)}};
document.body.insertAdjacentHTML("beforeend",`<div class="gload" role="status"><span class="sr">마당을 불러오는 중이에요</span><span class="fx-logo">madang</span></div>`);
window.ART.ready.then(()=>route(),()=>route());
/* 첫 진입: 마당 그림까지 다 받을 때까지 흰 화면 + 로고를 덮어 둔다 */
Promise.allSettled([window.ART.ready,loadAll()]).then(()=>document.querySelector(".gload")?.remove());


/* 꾸미기 한 화면(사용자 요청 2026-12-06): 위 캐릭터 미리보기 + 왼쪽 갈래(캐릭터·마당),
   아래 작은 탭과 아이템 칸. 모양 아이템은 모은 꽃으로 사고, 색은 무료. 처음 두 개는 무료. */
const DCAT=[["char","캐릭터","person",[["hair","머리"],["hairC","머리 색"],["outfit","옷"],["outC","옷 색"],["acc","소품"],["accC","소품 색"]]],["house","마당","home",[["house","집 모양"],["cp","가운데 장식"],["yt","나무"],["wall","담장"],["pet","동물"]]]];
const PETN=["진돗개","말티즈","포메라니안","갈색 푸들","비숑","코기","시바","치즈냥이","러시안블루","흰 고양이","토끼","햄스터"],PETMAX=2;
/* 테스트 기간(사용자 요청 2026-12-06): 꾸미기 항목은 모두 무료. 꽃 값으로 되돌리려면 TESTALL을 0으로 */
const TESTALL=1;
const dCost=(k,i)=>TESTALL||/C$/.test(k)||i<2?0:Math.min(30,3*(i-1));
let DS=null;
function lookThumb(cc,L,band,pd){const T=document.createElement("canvas");T.width=260;T.height=420;const t=T.getContext("2d");drawGirl(t,130,410,400,L,0,0);
  const D=t.getImageData(0,0,T.width,T.height).data,A=(x,y)=>D[(y*T.width+x)*4+3]>24;let y0=-1,y1=0;for(let y=0;y<T.height;y++)for(let x=0;x<T.width;x+=2)if(A(x,y)){if(y0<0)y0=y;y1=y;break}
  if(y0<0)return;const ya=Math.round(y0+(y1-y0)*band[0]),yb=Math.round(y0+(y1-y0)*band[1]);let x0=T.width,x1=0;for(let y=ya;y<=yb;y++)for(let x=0;x<T.width;x++)if(A(x,y)){if(x<x0)x0=x;if(x>x1)x1=x}
  const w=x1-x0+1,h=yb-ya+1,pad=cc.width*(pd||.06),sc=Math.min((cc.width-pad*2)/w,(cc.height-pad*2)/h),c2=cc.getContext("2d");c2.clearRect(0,0,cc.width,cc.height);
  c2.drawImage(T,x0,ya,w,h,(cc.width-w*sc)/2,(cc.height-h*sc)/2,w*sc,h*sc)}
function decoPage(){const {g}=GS();
  if(!DS){const y=myYard(g);DS={cat:0,tab:0,look:window.ART.normLook(g.look),house:y.house,cp:y.cp,yt:y.yt,wall:y.wall,pets:[...(g.pets||[5,3])]}}
  const own=g.own||{},cat=DCAT[DS.cat],[k]=cat[3][DS.tab]||cat[3][0],isH=k==="house",isP=k==="pet",isY=k in YLIST;
  const cur=isH?DS.house:isY?yval(DS,k):isP?-1:DS.look[k],list=isH?HOUSES.map(n=>[null,n]):isY?YLIST[k].map(n=>[null,n]):isP?PETN.map(n=>[null,n]):OPT[k],on=i=>isP?DS.pets.includes(i):i===cur;
  const L0=window.ART.normLook(g.look),owned=(kk,i)=>!dCost(kk,i)||own[kk+":"+i]||(kk==="house"?myYard(g).house:L0[kk])===i;
  const need=()=>{const g0=GS().g,L0=window.ART.normLook(g0.look);let n=0;for(const [kk] of ACAT){const i=DS.look[kk];if(i!==L0[kk]&&!owned(kk,i))n+=dCost(kk,i)}if(DS.house!==myYard(g0).house&&!owned("house",DS.house))n+=dCost("house",DS.house);return n};
  const n=need();
  const html=`<h2 class="h2">꾸미기</h2><div class="dc dc-sh">
  <div class="dc-seg" role="tablist">${DCAT.map((c,i)=>`<button role="tab" aria-selected="${i===DS.cat}" data-c="${i}">${c[1]}</button>`).join("")}</div>
  <div class="dc-stage${isH||isY?" yd":""}">
    ${isH||isY?`<canvas id="dcy" width="340" height="602" style="display:block;width:170px;height:301px;margin:0 auto;border-radius:16px" role="img" aria-label="${HOUSES[DS.house]} 마당 미리보기"></canvas>`:isP?`<div class="dc-house" style="background-image:url(${hImg(DS.house)})" role="img" aria-label="${HOUSES[DS.house]}"></div>`:`<canvas id="dcv" width="320" height="320" aria-label="캐릭터 미리보기"></canvas>`}
  </div>
  <div class="dc-tabs" role="tablist">${cat[3].map(([kk,lab],i)=>`<button role="tab" aria-selected="${i===DS.tab}" data-t="${i}">${lab}</button>`).join("")}</div>${isP?`<p class="cap dc-note">마당에서 함께 지낼 동물을 ${PETMAX}마리까지 골라요</p>`:""}
  <div class="dc-grid ${isH||isY?"hs":""}">${list.map(([v,lab],i)=>{const c=dCost(k,i),have=owned(k,i);
    return `<button class="${on(i)?"on":""}" data-i="${i}" aria-pressed="${on(i)}" aria-label="${lab}${have?(c?" 보유":""):` 꽃 ${c}송이`}">${isH||isY?`<i style="background-image:url(${isH?hThumb(i):`assets/yp/${k==="wall"?"wallt"+i:k==="yt"?"yt"+YTID[i]:k+i}.webp`})"></i>`:`<canvas width="176" height="176"${isP?` data-pet="${i}"`:""}></canvas>`}<em>${lab}</em>${have?"":`<b class="dc-pr" aria-hidden="true">${si("flower")}${c}</b>`}</button>`}).join("")}</div>
  <div class="dc-foot"><button class="dc-buy" id="dcBuy">${n?`꽃 ${n}송이로 완료`:"완료"}</button></div>
  </div>`;
  /* 꾸미기는 하단 시트(사용자 요청 2026-12-06). 고를 때마다 다시 그릴 땐 열린 시트 안만 바꿔서 시트가 다시 올라오지 않게 */
  let root=document.querySelector(".dim .sheet.dc-sheet");
  if(root){const st=root.scrollTop;root.innerHTML=html;root.scrollTop=st}else{const d=sheet(html,"꾸미기");root=d===app?app:d.querySelector(".sheet");root.classList.add("dc-sheet")}
  paintThumbs(root);
  {const cv=root.querySelector("#dcy");if(cv){const Y={house:DS.house,cp:DS.cp,yt:DS.yt,wall:DS.wall};cv._k=JSON.stringify(Y);yardPrev(cv,Y)}}
  if(isP)loadAll().then(()=>root.querySelectorAll("canvas[data-pet]").forEach(cc=>{const [r,c]=[Math.floor(cc.dataset.pet/4),cc.dataset.pet%4],cell=IMG.pets&&IMG.pets.cells[r][c];if(!cell)return;const x=cc.getContext("2d"),sc=Math.min(150/cell.w,150/cell.h);x.clearRect(0,0,176,176);x.drawImage(cell.canvas,(176-cell.w*sc)/2,(176-cell.h*sc)/2,cell.w*sc,cell.h*sc)}));
  if(!isH&&!isP&&!isY){const cv=$("#dcv"),x=cv.getContext("2d");drawGirl(x,160,300,270,DS.look,0,0);
    /* 미리보기: 지금 모습에 그 항목만 바꿔 그린 뒤, 머리·소품은 머리 부분을, 옷은 몸 부분만 잘라 칸에 꽉 차게 */
    const band=/^out/.test(k)?[.54,1]:/^acc/.test(k)?[0,.5]:[0,.78];
    document.querySelectorAll(".dc-grid canvas").forEach((cc,i)=>lookThumb(cc,{...DS.look,[k]:i},band))}
  root.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{DS.cat=+b.dataset.c;DS.tab=0;decoPage()});
  root.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{DS.tab=+b.dataset.t;decoPage()});
  root.querySelectorAll(".dc-grid [data-i]").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(isP){const a=DS.pets.filter(x=>x!==i);DS.pets=a.length<DS.pets.length?a:[...DS.pets,i].slice(-PETMAX);return decoPage()}if(i===cur)return;if(isH)DS.house=i;else if(isY)DS[k]=i;else DS.look={...DS.look,[k]:i};decoPage()});
  $("#dcBuy").onclick=()=>{const {s,g}=GS(),cost=need();
    if(cost>bagN(g))return toast(`꽃이 ${cost-bagN(g)}송이 모자라요. 오늘 할 일을 하면 꽃을 받아요.`);
    let left=cost;const b=bagOf(g);for(const kk of Object.keys(b).sort((a,c)=>b[c]-b[a])){const t=Math.min(b[kk],left);b[kk]-=t;left-=t;if(!b[kk])delete b[kk];if(!left)break}
    g.own=g.own||{};for(const [kk] of ACAT)g.own[kk+":"+DS.look[kk]]=1;g.own["house:"+DS.house]=1;
    g.look={...DS.look};g.yard={...myYard(g),house:DS.house,cp:DS.cp,yt:DS.yt,wall:DS.wall};g.pets=[...DS.pets];gSave(s);DS=null;closeSheet();toast(cost?`꽃 ${cost}송이로 꾸몄어요`:"다 꾸몄어요");go("")};
}

/* 배우자 초대는 마이에서(사용자 요청 2026-12-06) */
{const _mp=myPage2;myPage2=function(){_mp();
  /* 내 프로필을 맨 위에 크게: 캐릭터 · 별명(여기서 바꾼다) · 시술 단계 · 나이 · 병원 */
  {const nk=app.querySelector("#nk"),nc=nk&&nk.closest(".card");if(nc){const h=nc.previousElementSibling;if(h&&/별명/.test(h.textContent))h.remove();nc.remove()}
   const hb=app.querySelector(".hero .body");if(hb)hb.textContent="내 정보와 함께 키우는 사람을 관리해요";
   const {g}=GS(),pc=document.createElement("div");pc.className="card my-prof";
   pc.innerHTML=`<canvas width="240" height="240" aria-label="내 캐릭터"></canvas><div class="mp-tx"><div class="mp-nmrow"><p class="mp-nm"></p><button class="mp-pen" aria-label="별명 바꾸기">${sol("pen",16)}</button></div><p class="cap">${ME.cycle} · ${ME.age}세</p><p class="cap">${ME.hosp} · 이식 ${ME.day}일째</p></div>`;
   pc.querySelector(".mp-nm").textContent=myNick();
   /* 별명은 토스식 하단 시트에서 바꾼다: 제목 · 설명 · 입력 칸 하나 · 큰 버튼 */
   pc.querySelector(".mp-pen").onclick=()=>{const d=sheet(`<h2 class="h2">별명 바꾸기</h2><p class="cap" style="margin-top:4px">마을에서는 이 별명과 시술 단계만 보여요.</p><div class="nk-f"><input id="nk" class="inp" type="text" maxlength="10" aria-label="별명" autocomplete="off" onkeydown="if(event.key==='Enter')setNick()"><span class="nk-n" aria-hidden="true"></span></div><div class="btns2"><button class="btn btn-p" onclick="setNick()">저장하기</button></div>`,"별명 바꾸기");
     const i=d.querySelector("#nk"),cnt=d.querySelector(".nk-n"),up=()=>cnt.textContent=`${i.value.length}/10`;i.value=myNick();up();i.oninput=up;setTimeout(()=>{i.focus();i.select()},250)};
   const hero=app.querySelector(".hero");hero?hero.after(pc):app.prepend(pc);
   lookThumb(pc.querySelector("canvas"),myLook(g),[0,.6],.16);/* 프로필은 얼굴만 */paintThumbs(pc)}
const c=document.createElement("div");c.className="card pair-card";c.innerHTML=`<h3 class="h3" style="margin-bottom:4px!important">배우자와 함께 키우기</h3><div id="pairBox"><p class="cap">확인하는 중이에요</p></div>`;const prof=app.querySelector(".my-prof");prof?prof.after(c):app.appendChild(c);pairFill(c.querySelector("#pairBox"))}}

/* 테스트 결과마다 받는 꽃(사용자 요청 2026-12-06): 테스트 소개에 그림으로 보여 주고, 마치면 그 꽃을 한 송이 준다 */
const tfHash=id=>[...id].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7);
/* 테스트마다 꽃 하나, 놀이 꽃(GFL)과도 겹치지 않게(사용자 요청 2026-12-06) */
const tfMap=()=>{const used=new Set(Object.values(GFL).concat(typeof GPL==="object"?Object.values(GPL).map(v=>v[0]):[])),pool=FLOWERS.map(f=>f[0]).filter(k=>!used.has(k)&&!k.startsWith("i:")).sort((x,y)=>(/_|gold/.test(x))-(/_|gold/.test(y))),m={};const pick=["bellflower","carnation","daffodil","geranium","freesia","allium","mimosa","calla","gerbera"].filter(k=>pool.includes(k)),rest=pool.filter(k=>!pick.includes(k)),ord=(typeof ORDER==="object"?ORDER:[]).concat(typeof TESTS==="object"?Object.keys(TESTS):[]).filter((x,i,a)=>a.indexOf(x)===i),seq=pick.concat(rest);ord.forEach((id,n)=>m[id]=seq[n%seq.length]);return m};let TFM=null;
/* 결과 화면에 보여 주는 꽃: 결과마다 어울리는 꽃(사용자 요청 2026-12-06). 실제로 받는 꽃은 테스트 썸네일 꽃(TF.of) */
const RESF={habit:{search:"spathi",cal:"morningglory",okay:"kalanchoe",jinx:"golddaisy",shop:"anemone"},garden:{c:"kalanchoe",s:"gerbera",f:"spathi",d:"mimosa"},love:{w:"forgetmenot",t:"zinnia",s:"cornflower",g:"ranunculus",h:"peony"},teto:{tt:"dahlia",t:"tulip",g:"morningglory",gg:"hy_b"},color:{sp:"zinnia",su:"hy_p",au:"dahlia",wi:"iris_b"},words:{rest:"lotus",link:"hydrangea",grow:"tulip",joy:"daisy"},fairy:{jack:"morningglory",mary:"lily",heung:"pansy",alice:"poppy"},chat:{e:"daisy",s:"iris",h:"gerbera",q:"forgetmenot"},village:{seed:"cornflower",herb:"allium",well:"lotus",drum:"poppy",scholar:"iris"}};
window.TF={of:(id,i)=>{TFM=TFM||tfMap();return TFM[id]||FLOWERS[(tfHash(id)+i*7)%FLOWERS.length][0]},res:(id,k)=>(RESF[id]||{})[k]||window.TF.of(id,0),name:fName,thumb:fThumb,paint:paintThumbs,
  give:k=>{const {s,g}=GS();bagOf(g)[k]=(bagOf(g)[k]|0)+1;gSave(s)}};
})();
addEventListener("keydown",e=>{if(e.key==="Escape"){const o=document.getElementById("phone");if(o&&!o.hidden)GD.phone(false)}});

/* 미니게임 화면 틀(사용자 요청 2026-12-06): 토스 DS 베이스 + 퍼즐 게임 레이아웃.
   위: 점수 카드(목표까지 진행 막대) · 오른쪽 남은 횟수/시간 상자 / 가운데: 판 / 아래: 동그란 나가기 · 다시 하기 버튼.
   열 개 게임이 모두 같은 .game .mtop 을 쓰므로 그려진 뒤 한 번만 덧붙인다. */
(function(){
  const app=document.getElementById("app");if(!app)return;
  const dress=()=>{const top=app.querySelector(".game .mtop:not([data-hud])");if(!top)return;top.dataset.hud=1;
    const id=location.hash.slice(3),m=window.GMETA&&GMETA(id);if(!m)return;
    app.classList.add("ghud");const sec=top.closest(".game");
    const t=document.createElement("p");t.className="gh-title";t.textContent=m.title;top.prepend(t);
    const first=top.querySelector(":scope>div"),val=first&&first.querySelector(".h2");
    if(val&&m.best==="max"&&m.pass){const bar=document.createElement("div");bar.className="gh-bar";bar.innerHTML=`<i><s></s></i><span>목표 ${m.pass.toLocaleString()}${m.unit}</span>`;first.appendChild(bar);
      const s=bar.querySelector("s"),up=()=>{const n=parseFloat(val.textContent.replace(/[^\d.]/g,""))||0;s.style.width=Math.min(100,n/m.pass*100)+"%";bar.classList.toggle("ok",n>=m.pass)};
      up();new MutationObserver(up).observe(val,{childList:true,characterData:true,subtree:true})}
    const bot=document.createElement("div");bot.className="gh-bot";
    bot.innerHTML=`<button class="gh-rb" aria-label="놀이 그만하기">${sol("x",26)}</button><button class="gh-again">다시 하기</button>`;
    bot.children[0].onclick=()=>{window.stopAll&&stopAll();go("")};
    bot.children[1].onclick=()=>{window.stopAll&&stopAll();window.RUN&&RUN[id]&&RUN[id]()};
    sec.appendChild(bot)};
  new MutationObserver(()=>{if(!app.querySelector(".game"))app.classList.remove("ghud");dress()}).observe(app,{childList:true,subtree:true});
})();
/* 상단 madang 로고를 누르면 마당으로(사용자 요청 2026-12-06). 첫 진입 로고 화면은 제외 */
document.addEventListener("click",e=>{const l=e.target.closest(".fx-logo,.nav .wm");if(l&&!l.closest(".gload"))go("")});

/* 간격 5단계로 맞추기(사용자 요청 2026-12-06): 4 · 12 · 16 · 20 · 24 밖의 안쪽 여백 · 바깥 여백 · gap 값을
   그려질 때 가장 가까운 단계로 바꾼다(같은 거리면 큰 쪽). 음수 여백, 26 넘는 값(탭바 자리, 아이콘 자리 등)과 진료용 리포트 문서(.pg), 입력칸은 그대로.
   shortcut: CSS 원본 값은 그대로 두고 화면에서만 맞춤, 디자인 토큰을 CSS에 넣을 때 이 블록을 지우고 원본 값을 고칠 것 */
(()=>{const ST=[4,12,16,20,24],near=v=>{/* 음수 바깥 여백은 글자 위치를 눈으로 맞춘 값이라 그대로 */if(v<0)return null;const a=Math.abs(v);if(a<1||a>26)return null;let b=ST[0];for(const t of ST)if(Math.abs(t-a)<=Math.abs(b-a))b=t;return b===Math.round(a)?null:Math.sign(v)*b};
  const P=["padding-top","padding-right","padding-bottom","padding-left","margin-top","margin-bottom","row-gap","column-gap"];
  const fix=()=>{q=0;/* CSS(ds.css는 body 끝)가 다 붙기 전에 맞추면 옛 값이 인라인으로 굳는다 */if(document.readyState!=="complete")return;document.querySelectorAll("#app,#app *,.dim .sheet,.dim .sheet *,.tabbar,.tabbar *,.bar,.bar *").forEach(el=>{if(el.closest("svg,canvas,.pg,.gload")||/^(INPUT|TEXTAREA|SELECT|CANVAS|svg)$/.test(el.tagName))return;
    const cs=getComputedStyle(el);if(cs.display==="none"||cs.display==="inline")return;
    for(const p of P){const raw=cs.getPropertyValue(p);if(!raw||raw==="normal"||raw.indexOf("px")<0)continue;const n=near(parseFloat(raw));if(n!=null)el.style.setProperty(p,n+"px","important")}
    /* 좌우 바깥 여백은 같은 값이면 가운데 맞춤(auto)일 수 있어 건드리지 않음 */
    const ml=parseFloat(cs.marginLeft),mr=parseFloat(cs.marginRight);if(ml!==mr){const a=near(ml),b=near(mr);if(a!=null)el.style.setProperty("margin-left",a+"px","important");if(b!=null)el.style.setProperty("margin-right",b+"px","important")}})};
  let q=0;const later=()=>{if(!q)q=requestAnimationFrame(fix)};new MutationObserver(later).observe(document.body,{childList:true,subtree:true});addEventListener("load",later);later()})();

