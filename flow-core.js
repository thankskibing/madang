/* ===== 여정 + 리포트 공통 (Figma 12/4 · 슬예 · 여정 + 리포트) ===== */
(function(){
const FX = window.FX = {};
const esc = FX.esc = t => String(t == null ? "" : t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const DAYN = "일월화수목금토";
FX.DAYN = DAYN;

/* ---------- 날짜: 시안 속 하루(2026년 11월 17일 화요일)를 오늘로 둔다. ?d=2026-11-20 처럼 바꿔 볼 수 있다 ---------- */
function pickToday(){
  let q = null;
  try{ q = new URLSearchParams(location.search).get("d"); if(q) sessionStorage.setItem("fx-day", q); else q = sessionStorage.getItem("fx-day"); }catch(e){}
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(q || "");
  return m ? new Date(+m[1], +m[2]-1, +m[3]) : new Date(2026, 10, 17);
}
const TODAY = FX.TODAY = pickToday();
const key = FX.key = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const parse = FX.parse = s => { const [y,m,d] = s.split("-").map(Number); return new Date(y, m-1, d); };
const addD = FX.addD = (d, n) => { const x = new Date(d); x.setDate(x.getDate()+n); return x; };
FX.todayKey = key(TODAY);
FX.md = d => `${d.getMonth()+1}월 ${d.getDate()}일 (${DAYN[d.getDay()]})`;
FX.mdShort = d => `${d.getMonth()+1}/${d.getDate()}`;
FX.dot = d => `${d.getMonth()+1}.${d.getDate()}`;
FX.diff = (a, b) => Math.round((parse(key(a)) - parse(key(b))) / 864e5);
FX.ampm = t => { const [h, m] = t.split(":").map(Number); return { ap: h < 12 ? "오전" : "오후", hm: `${h%12||12}:${String(m).padStart(2,"0")}` }; };
FX.t12 = t => { const a = FX.ampm(t); return `${a.ap} ${a.hm}`; };
FX.nowHM = () => { const n = new Date(); return `${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}`; };

/* ---------- 저장 ---------- */
const SKEY = "madang-flow-v1";
function seed(){
  return {
    meds: [
      {id:"m1", n:"프로기노바", dose:"2", unit:"mg", per:"1정", kind:"약", times:["08:00","13:00","20:00"], until:"2026-11-24", alarm:true},
      {id:"m2", n:"프롤루텍스", dose:"25", unit:"mg", per:"1회", kind:"주사", times:["19:30"], until:"2026-11-24", alarm:true},
      {id:"m3", n:"엽산", dose:"400", unit:"µg", per:"1정", kind:"약", times:["08:00"], until:"2026-12-12", alarm:false}
    ],
    checks: {"2026-11-17": {m1: "08:00"}},
    symOpts: ["아랫배 당김","복부 팽만","가슴 통증","출혈","두통","메스꺼움","불면"],
    symShow: ["아랫배 당김","복부 팽만","가슴 통증","출혈","두통"],
    sym: {"2026-11-17": ["아랫배 당김"]},
    qs: [
      {id:"q1", t:"이식 후 두통이 있는데 타이레놀 먹어도 되나요", src:"여정에서 적음", asked:false, day:"2026-11-20"},
      {id:"q2", t:"판정일 피검사 결과는 몇 시쯤 알 수 있나요", src:"여정에서 적음", asked:false, day:"2026-11-24"},
      {id:"q3", t:"황체기 보강이 정확히 무엇인지, 나는 어떻게 하면 되나요?", src:"진료 내용 정리에서 가져왔어요", asked:false, day:"2026-11-20"},
      {id:"q0", t:"채취 뒤 복통이 어느 정도면 연락해야 하나요", src:"여정에서 적음", asked:true, day:"2026-11-07"}
    ],
    scheds: [
      {id:"s1", d:"2026-11-20", time:"08:30", t:"황체 호르몬 피검사", place:"○○병원 2층 채혈실", alarm:"전날 저녁"},
      {id:"s2", d:"2026-11-24", time:"08:30", t:"1차 임신 피검사 (β-hCG)", place:"○○병원 2층 채혈실", alarm:"전날 저녁"}
    ],
    visits: [],
    recaps: [],
    notify: {},
    pdf: {sum:1, med:1, lab:1, us:1, body:1, q:1, mind:0}
  };
}
let S = null;
FX.S = () => {
  if(S) return S;
  try{ S = JSON.parse(localStorage.getItem(SKEY)); }catch(e){ S = null; }
  if(!S || !S.meds) S = seed();
  return S;
};
FX.save = () => { try{ localStorage.setItem(SKEY, JSON.stringify(S)); }catch(e){} };
FX.reset = () => { S = seed(); FX.save(); };
FX.uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2,5);

/* ---------- 아이콘 (24 격자, 1.75 선) ---------- */
const sv = (d, w) => `<svg width="${w||24}" height="${w||24}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
FX.I = {
  back: sv('<path d="M15 19 8 12l7-7"/>'),
  x: sv('<path d="M6 6l12 12M18 6 6 18"/>'),
  chev: sv('<path d="m9 6 6 6-6 6"/>'),
  check: sv('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
  pen: sv('<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"/><path d="m13.5 6.5 4 4"/>'),
  cam: sv('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'),
  more: sv('<circle cx="5" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="19" cy="12" r="1.2" fill="currentColor"/>'),
  cards: sv('<rect x="4" y="7" width="12" height="13" rx="2"/><path d="M8 4h10a2 2 0 0 1 2 2v11"/>'),
  plus: sv('<path d="M12 5v14M5 12h14"/>'),
  doc: sv('<path d="M6 3h8l4 4v14H6z"/><path d="M9 12h6M9 16h6"/>'),
  lock: sv('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
  mic: sv('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
  file: sv('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h4"/>')
};
FX.Ilock = sv('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', 14);

/* ---------- 픽셀 그림 (Figma 픽셀 장면을 같은 결로 다시 그림) ---------- */
const PAL = {K:"#22272E", W:"#FFF6DC", w:"#E9DDBB", G:"#2E8B3E", L:"#7DDB5A", S:"#3DA544", B:"#8A5A2E", b:"#5E3B1C", d:"#A9733F",
  U:"#2F6FD0", u:"#6AAEF5", o:"#FFFFFF", H:"#2B2220", F:"#F5C9A6", R:"#E2475A", E:"#1F9D57", Y:"#FFD43B", y:"#FFA94D", g:"#5DBB46", G2:"#4FA83A", c:"#FFFFFF", C:"#DDE7F0", P:"#9BD0F7"};
function grid(rows, x0, y0){
  let o = "";
  rows.forEach((r, y) => { for(let x = 0; x < r.length; x++){ const c = r[x]; if(c !== "." && PAL[c]) o += `<rect x="${x0+x}" y="${y0+y}" width="1.02" height="1.02" fill="${PAL[c]}"/>`; } });
  return o;
}
const SPR = {
  s1: ["..L..",".LGL.","..S..","..S.."],
  s2: ["LL...LL","GLL.LLG",".GGSGG.","...S...","...S..."],
  s3: ["...L...","..LLL..","..GLG..","...S...","LL.S.LL","GLLSLLG",".GGSGG.","...S...","...S..."],
  s4: ["..LLL..",".LLLLL.",".GLLLG.","..GSG..","...S...","LL.S.LL","GLLSLLG",".GGSGG.","...S...","...S...","...S..."],
  s5: ["...uU...","..UuoU..",".uUuUuU.","..UoUuU.",".UuUuoU.","..uUuU..",".UuoUuU.","..UuUu..","...SS...","LL.S..LL","GLLS.LLG",".GGSSGG.","...S....","...S...."],
  person: ["..HHHH..",".HHHHHH.","HHFFFFHH","HHFKFKHH","HHFFFFHH",".HFFFFH.","..RRRR..",".RRRRRR.","EEEEEEEE",".EEEEEE.",".EEEEEE.",".EEEEEE.","..F..F..","..K..K.."],
  spark: ["..o..","..u..","ouUuo","..u..","..o.."],
  cloud: ["..cccc...",".cccccc..","cccccccc.","CCCCCCCCC"]
};
function fence(w, y){ // 울타리
  let o = `<rect x="0" y="${y+3}" width="${w}" height="1" fill="${PAL.K}"/><rect x="0" y="${y+8}" width="${w}" height="1" fill="${PAL.K}"/>`;
  for(let x = 1; x < w; x += 5){
    o += grid([".KK.","KWWK","KWWK","KWwK","KWWK","KWWK","KWwK","KWWK","KWWK","KWwK","KKKK"], x, y);
  }
  return o;
}
function soil(x, y, w){
  const top = "K".repeat(w), mid = "K" + "b".repeat(w-2) + "K", fill = "K" + "B".repeat(w-2) + "K", dots = "K" + "B".repeat(w-2).split("").map((c,i)=>i%3===1?"d":c).join("") + "K";
  return grid([top, mid, fill, dots, fill, top], x, y);
}
FX.pxField = (labels, now) => { // RB1: 단계별 화분
  const W = 96, H = 44, n = labels.length, cw = W / n;
  let o = `<rect width="${W}" height="${H}" fill="${PAL.P}"/>` + grid(SPR.cloud, 8, 2) + fence(W, 6);
  o += `<rect y="17" width="${W}" height="${H-17}" fill="${PAL.g}"/>`;
  for(let i = 0; i < 18; i++){ const x = (i*13 + 5) % W, y = 19 + (i*7) % 22; o += `<rect x="${x}" y="${y}" width="1" height="1" fill="${PAL.G2}"/>`; }
  const stage = ["s2","s2","s3","s4","s5",null];
  labels.forEach((lb, i) => {
    const bx = Math.round(i*cw + 2), bw = Math.round(cw - 4);
    o += soil(bx, 31, bw);
    const sp = i < now ? stage[Math.min(i, 3)] : i === now ? "s5" : null;
    if(sp){ const s = SPR[sp]; const sx = bx + Math.round((bw - s[0].length)/2); o += grid(s, sx, 31 - s.length); }
    if(i > now){ o += `<rect x="${bx+bw/2-2.5}" y="33" width="5" height="1" fill="${PAL.W}"/><rect x="${bx+bw/2-.5}" y="31" width="1" height="5" fill="${PAL.W}"/>`; }
    o += `<text x="${bx+bw/2}" y="${H-2.2}" text-anchor="middle" font-size="2.6" font-family="Pretendard,sans-serif" fill="${i===now?"#FFFFFF":"#EDE3D0"}" font-weight="${i===now?700:400}">${lb}</text>`;
    if(i === now){ o += `<rect x="${bx+bw-9}" y="7" width="9" height="4.4" rx=".6" fill="#03B26C"/><text x="${bx+bw-4.5}" y="10.2" text-anchor="middle" font-size="2.6" font-weight="700" fill="#fff" font-family="Pretendard,sans-serif">지금</text>`; }
  });
  return `<svg viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges" role="img" aria-label="시술 단계를 화분으로 나타낸 그림. 지금은 ${labels[now]} 단계">${o}</svg>`;
};
FX.pxVisit = () => { // JN
  const W = 84, H = 20;
  let o = `<rect width="${W}" height="${H}" fill="${PAL.P}"/>` + fence(W, 2) + `<rect y="12" width="${W}" height="${H-12}" fill="${PAL.g}"/>`;
  for(let i = 0; i < 9; i++) o += `<rect x="${(i*11+3)%W}" y="${14+(i*5)%5}" width="1" height="1" fill="${PAL.G2}"/>`;
  o += soil(32, 14, 14) + grid(SPR.s3, 36, 5) + grid(SPR.spark, 24, 6) + grid(SPR.person, 52, 4);
  return `<svg viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges" aria-hidden="true">${o}</svg>`;
};
FX.pxSprout = (size) => { const s = ["..LL..",".LLLL.",".GLLG.","..GS..","LL.S.L","GLLSLG",".GGSG.","...S..","bBBBBb","bBdBBb"]; return `<svg viewBox="0 0 6 10" width="${size||52}" height="${(size||52)*10/6}" shape-rendering="crispEdges" aria-hidden="true">${grid(s,0,0)}</svg>`; };
FX.pxPlant = () => { const s = ["...LL...","..LLLL..","..GLLG..","LL.GS.LL","GLL.SLLG",".GGGSGG.","....S...","KKKKKKKK","KddddddK",".KBBBBK.",".KBBBBK.","..KKKK.."]; return `<svg viewBox="0 0 8 12" width="48" height="72" shape-rendering="crispEdges" aria-hidden="true">${grid(s,0,0)}</svg>`; };

/* 마음 날씨 작은 아이콘 */
FX.wx = k => ({
  s: `<svg viewBox="0 0 18 18" aria-label="맑음"><circle cx="9" cy="9" r="3.6" fill="#FFC93C"/><g stroke="#FFC93C" stroke-width="1.4" stroke-linecap="round"><path d="M9 1.5v2M9 14.5v2M1.5 9h2M14.5 9h2M3.7 3.7l1.4 1.4M12.9 12.9l1.4 1.4M3.7 14.3l1.4-1.4M12.9 5.1l1.4-1.4"/></g></svg>`,
  sc: `<svg viewBox="0 0 18 18" aria-label="구름 조금"><circle cx="7" cy="7" r="3.2" fill="#FFC93C"/><path d="M6 14.5h8a2.6 2.6 0 0 0-.4-5.2A3.6 3.6 0 0 0 6.8 10 2.3 2.3 0 0 0 6 14.5z" fill="#C9D2DC"/></svg>`,
  c: `<svg viewBox="0 0 18 18" aria-label="흐림"><path d="M4.5 14h9a3 3 0 0 0-.5-6 4.2 4.2 0 0 0-8 1A2.5 2.5 0 0 0 4.5 14z" fill="#B0BAC5"/></svg>`,
  r: `<svg viewBox="0 0 18 18" aria-label="비"><path d="M4.5 11h9a3 3 0 0 0-.5-6 4.2 4.2 0 0 0-8 1A2.5 2.5 0 0 0 4.5 11z" fill="#9AA6B2"/><path d="M6 13l-1 2.5M9.5 13l-1 2.5M13 13l-1 2.5" stroke="#5B9BF0" stroke-width="1.4" stroke-linecap="round"/></svg>`
}[k] || "");

/* ---------- 화면 틀 ---------- */
FX.page = html => {
  document.body.classList.add("fx-on");
  app.innerHTML = `<div class="fx">${html}</div>`;
};
FX.nav = (title, opt) => {
  opt = opt || {};
  const ic = opt.close ? FX.I.x : FX.I.back;
  const back = opt.to != null ? `go('${opt.to}')` : `FX.back()`;
  return `<header class="fx-nav"><button class="ib" aria-label="${opt.close ? "닫기" : "뒤로"}" onclick="${back}">${ic}</button><span class="t">${esc(title)}</span>${opt.right || ""}</header>`;
};
FX.back = (fallback) => { if(history.length > 1) history.back(); else go(fallback || "today"); };
FX.sheet = (html, label) => {
  document.querySelectorAll(".dim").forEach(d => d.remove());
  const d = document.createElement("div");
  d.className = "dim";
  d.onclick = e => { if(e.target === d) d.remove(); };
  d.innerHTML = `<div class="sheet fxs" role="dialog" aria-modal="true" aria-label="${esc(label||"")}">${html}</div>`;
  document.body.appendChild(d);
  const f = d.querySelector("[autofocus]"); if(f) setTimeout(() => f.focus(), 60);
  return d;
};
FX.toast = m => (window.toast ? toast(m) : alert(m));
FX.wake = async () => { try{ if(navigator.wakeLock) FX._wl = await navigator.wakeLock.request("screen"); }catch(e){} };
FX.unwake = () => { try{ FX._wl && FX._wl.release(); }catch(e){} FX._wl = null; };

/* 질문 더하기 (여정 · 리포트 어디서든) */
FX.addQ = (t, src) => {
  const s = FX.S(); t = String(t || "").trim(); if(!t) return false;
  if(s.qs.some(q => q.t === t && !q.asked)){ FX.toast("이미 물어볼 것에 있어요"); return false; }
  const next = FX.nextSched();
  s.qs.unshift({id: FX.uid("q"), t, src: src || "여정에서 적음", asked: false, day: next ? next.d : FX.todayKey});
  FX.save(); return true;
};
FX.nextSched = () => FX.S().scheds.filter(x => x.d >= FX.todayKey).sort((a,b) => (a.d+a.time).localeCompare(b.d+b.time))[0];
})();
