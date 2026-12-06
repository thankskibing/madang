/* ===== 리포트 탭: RB1 나의 시술기록 · RB2 병원 결과지 · R2 가져오기 · R3/R3b/R4 결과지 풀이 · R5 잠긴 결과지 · RB3 상담 내용 · RB3-0 녹음 · RB3-1 정리 · R7 진료용 PDF ===== */
(function(){
const {esc, I} = FX;

/* ---------------- 공통 머리 ---------------- */
function head(mode){
  return `<header class="fx-top"><span class="fx-logo">madang</span><button class="fx-pill g" onclick="go('pdf')">${I.file}진료용 리포트</button></header>
  <div class="fx-title"><h1>리포트</h1><p>여정에서 남긴 기록과 병원 결과지를 한곳에 모아요</p></div>
  <div class="mtabs" role="tablist">${[["result","나의 시술기록"],["result-docs","병원 결과지"],["result-talk","상담 내용"]].map(([h,t]) => `<button role="tab" aria-selected="${h===mode}" class="${h===mode?"on":""}" onclick="go('${h}')">${t}</button>`).join("")}</div>`;
}

/* ---------------- RB1 나의 시술기록 ---------------- */
const W = (s) => s.split(" ").map(FX.wx).join("");
const CYCLE2 = [
  {t:"과배란 유도", d:"10.27 – 11.5", rows:[
    ["med","주사","고날에프 225 IU · 매일 저녁 (9일)<br>세트로타이드 0.25 mg · 11.1부터 (4일)<br>오비드렐 250 µg · 11.5 21:00"],
    ["test","초음파","11.1 난포 9개 · 최대 13 mm<br>11.3 난포 11개 · 최대 16 mm<br>11.5 난포 12개 · 최대 19 mm"],
    ["test","피검사","11.5 E2 1,840 pg/mL"], ["med","처치","14 / 14 챙김"], ["mind","마음", "s sc s c sc s s r c s"]]},
  {t:"난자 채취", d:"11.7", rows:[["test","결과","난자 12개 · 수면 마취"],["body","몸","아랫배 당김 (11.8) · 복부 팽만 (11.9)"]]},
  {t:"수정 · 배양", d:"11.7 – 11.12", rows:[["test","결과","ICSI · 수정 9개 · 5일 배반포 3개"]]},
  {t:"배아 이식", d:"11.12", rows:[["test","결과","5일 배반포 4AA 1개 (신선)"],["test","동결","2개 (4AB · 3BB)"]]},
  {t:"황체기 보강", d:"11.12 – 진행 중", now:true, rows:[
    ["med","약","프로게스테론 질정 200 mg · 하루 3번<br>프롤루텍스 25 mg · 하루 1번<br>프로기노바 2 mg · 하루 3번"],
    ["test","피검사","11.14 프로게스테론(P4) 28 ng/mL"], ["med","처치","58 / 63 챙김"], ["body","몸","소량 출혈 (11.15) · 가슴 통증 (11.19)"], ["mind","마음","sc c r r r sc c r r"]]},
  {t:"판정", d:"11.24 예정", next:true, rows:[["test","일정","1차 임신 피검사 (β-hCG) · 08:30"]]}
];
const CYCLE1 = [
  {t:"과배란 유도", d:"9.1 – 9.11", rows:[["med","주사","고날에프 150 IU · 매일 저녁 (10일)"],["med","처치","10 / 10 챙김"]]},
  {t:"난자 채취", d:"9.13", rows:[["test","결과","난자 8개 · 수면 마취"]]},
  {t:"수정 · 배양", d:"9.13 – 9.18", rows:[["test","결과","수정 5개 · 5일 배반포 1개"]]},
  {t:"배아 이식", d:"9.18", rows:[["test","결과","5일 배반포 1개 (신선)"]]},
  {t:"판정", d:"9.28", rows:[["test","결과","1차 판정 마침 · 2차를 준비했어요"]]}
];
let CYC = 2, FIL = "all";
const FILS = [["all","전체"],["med","주사·약"],["test","검사·병원"],["body","몸·마음"]];
function record(){
  const s = FX.S(), data = JSON.parse(JSON.stringify(CYC === 2 ? CYCLE2 : CYCLE1));
  if(CYC === 2){ // 여정에서 남긴 것 쌓기
    const cur = data.find(x => x.now);
    s.visits.forEach(v => { const bits = []; if(v.fol) bits.push(`난포 ${v.fol}개`); if(v.big) bits.push(`최대 ${v.big} mm`); if(v.endo) bits.push(`내막 ${v.endo} mm`); if(v.e2) bits.push(`E2 ${v.e2}`); if(v.p4) bits.push(`P4 ${v.p4}`); if(v.lh) bits.push(`LH ${v.lh}`);
      if(bits.length || v.say) cur.rows.splice(2, 0, ["test","병원", `${FX.dot(FX.parse(v.d))} ${esc(bits.join(" · "))}${v.say ? `<br>“${esc(v.say)}”` : ""}`]); });
    const syms = Object.entries(s.sym).filter(([d, a]) => d >= "2026-11-12" && a.length && !a.includes("없음")).map(([d, a]) => `${a.join(" · ")} (${FX.dot(FX.parse(d))})`);
    const body = cur.rows.find(r => r[0] === "body"); if(body && syms.length) body[2] += " · " + esc(syms.join(" · "));
    const ck = Object.entries(s.checks).filter(([d]) => d >= "2026-11-17").reduce((n, [, o]) => n + Object.keys(o).length, 0);
    const pr = cur.rows.find(r => r[1] === "처치"); if(pr) pr[2] = `${58 + Math.max(0, ck - 1)} / ${63 + Math.max(0, ck - 1)} 챙김`;
  }
  FX.page(`${head("result")}
  <div class="rp-chips" role="group" aria-label="회차와 기록 종류">${[[1,"1차 · 9월"],[2,"2차 · 진행 중"]].map(([n,t]) => `<button class="fchip ${CYC===n?"on":""}" aria-pressed="${CYC===n}" onclick="FX.cyc(${n})">${t}</button>`).join("")}<i class="rp-div" aria-hidden="true"></i>${FILS.map(([k,t]) => `<button class="fchip ${k===FIL?"on":""}" aria-pressed="${k===FIL}" onclick="FX.fil('${k}')">${t}</button>`).join("")}</div>
  <div class="meta"><b>${CYC===2 ? "2026.10.27 – 진행 중 · 신선 이식" : "2026.9.1 – 9.28 · 신선 이식"}</b><span>여정에서 체크하고 적은 것이 자동으로 쌓여요</span></div>
  ${CYC===2 ? `<div class="pxs" style="margin:4px 24px 0">${FX.pxField(FX.STEPS, FX.NOW)}</div>` : ""}
  <div class="ztl">${data.map((st, i) => { const rows = st.rows.filter(r => FIL === "all" || r[0] === FIL || (FIL === "body" && r[0] === "mind"));
    return `<div class="ztls ${st.fut?"fut":""}"><div class="th"><span class="n">${i+1}</span><b>${st.t}</b><span>${st.d}</span></div>
      ${rows.length ? `<div class="box"><dl>${rows.map(r => `<dt>${r[1]}</dt><dd>${r[0]==="mind" ? `<span class="wx">${W(r[2])}</span>` : r[2]}</dd>`).join("")}</dl></div>` : ""}</div>`; }).join("")}</div>
  <div class="fx-bottom"><button class="zb p" onclick="go('pdf')">시술 기록지로 내보내기</button></div>
  <div style="height:80px"></div>`);
}
FX.cyc = n => { CYC = n; record(); };
FX.fil = k => { FIL = k; const y = scrollY; record(); scrollTo(0, y); };

/* ---------------- RB2 병원 결과지 ---------------- */
const DOCS = [
  {id:"p4", t:"프로게스테론 (P4) 검사", d:"11월 14일", src:"병원에서 받아옴", open:true},
  {id:"egg", t:"채취·배양 결과", d:"11월 12일", src:"스캔해서 올림", open:true},
  {id:"hormone", t:"난소 기능·호르몬 검사", d:"10월 6일", src:"스캔해서 올림", open:true},
  {id:"hcg", t:"임신 피검사 (β-hCG)", d:"11월 24일 예정", open:false},
  {id:"semen", t:"정액 검사", d:"10월 6일", src:"스캔해서 올림", open:false},
  {id:"us", t:"초음파·난관조영술", d:"10월 13일", src:"스캔해서 올림", open:false}];
function docs(){
  const s = FX.S(), nx = s.scheds.filter(x => x.d >= FX.todayKey && /피검사|검사/.test(x.t)).sort((a,b)=>(a.d+a.time).localeCompare(b.d+b.time));
  const big = nx.find(x => /hCG/.test(x.t)) || nx[0];
  const extra = (s.uploads || []).map(u => ({id:"up-"+u.id, t:u.t, d:u.d, src:"스캔해서 올림", open:false, up:true}));
  const list = extra.concat(DOCS);
  FX.page(`${head("result-docs")}
  ${big ? `<div class="nexam"><span class="k">다음 검사 · ${FX.md(FX.parse(big.d))} ${big.time}</span><b>${esc(big.t)}</b><span>결과지가 나오면 이 탭에 모여요</span></div>` : ""}
  <div class="fx-sec" style="padding-bottom:8px"><div class="fx-hd"><h2 class="fx-h">받은 결과지</h2><span class="fx-sub">${list.length}건</span></div></div>
  <div class="dlist">${list.map(d => `<button class="zdrow ${d.open?"":"lock"}" onclick="go('rd-${d.id}')"><span class="ic">${d.open ? I.doc : I.lock}</span><span class="tx"><b>${esc(d.t)}</b><span>${esc(d.d)}${d.src ? " · " + d.src : ""}</span></span><span class="bdg ${d.open?"g":""}">${d.open ? "풀이 보기" : "준비 중"}</span>${I.chev}</button>`).join("")}</div>
  <p class="fx-cap" style="padding:12px 20px 0">풀이는 지금 세 가지만 열려 있어요. 나머지는 준비되는 대로 열려요</p>
  <div class="fx-bottom fbs" style="padding-top:16px"><button class="zb p" onclick="FX.importSheet(0)">스캔해서 올리기</button><button class="zb s" onclick="FX.importSheet(1)">병원에서 받아오기</button></div>
  <div style="height:80px"></div>`);
}

/* ---------------- R2 결과지 가져오기 시트 ---------------- */
FX.importSheet = (hl) => {
  const d = FX.sheet(`<h2>결과지 가져오기</h2><p class="s-sub">가져오면 수치를 읽어서 바로 풀이를 보여 드려요</p>
    <label class="zopt ${hl===1?"":"hl"}"><span class="tx"><b>스캔해서 올리기</b><span>종이 결과지를 찍거나 사진·PDF를 골라요</span></span>${I.chev}<input type="file" accept="image/*,application/pdf" id="upIn" hidden></label>
    <button class="zopt ${hl===1?"hl":""}" data-a="hosp"><span class="tx"><b>병원에서 받아오기</b><span>연결한 병원에서 새 결과지를 가져와요</span></span>${I.chev}</button>
    <button class="zopt" data-a="hand"><span class="tx"><b>직접 입력하기</b><span>수치를 손으로 적어요</span></span>${I.chev}</button>
    <p class="fx-cap" style="display:flex;gap:6px;align-items:center;margin:14px 0 4px">${FX.Ilock}가져온 결과지와 풀이는 나만 볼 수 있어요</p>
    <button class="zb t" data-a="x">닫기</button>`, "결과지 가져오기");
  const up = d.querySelector("#upIn");
  up.onchange = () => { const f = up.files && up.files[0]; if(!f) return; const s = FX.S(); s.uploads = s.uploads || [];
    s.uploads.unshift({id: FX.uid("u"), t: f.name.replace(/\.[^.]+$/, "").slice(0, 24) || "올린 결과지", d: FX.md(FX.TODAY).replace(/ \(.+/, "")}); FX.save();
    d.remove(); FX.toast("결과지를 올렸어요. 이 검사의 풀이는 준비 중이에요"); go("result-docs"); };
  d.querySelector("[data-a=hosp]").onclick = () => { d.remove(); FX.toast("마이에서 다니는 병원을 연결하면 쓸 수 있어요"); };
  d.querySelector("[data-a=hand]").onclick = () => { d.remove(); go("visit"); };
  d.querySelector("[data-a=x]").onclick = () => d.remove();
};

/* ---------------- 결과지 풀이 ---------------- */
function saveQ(t, btn){ if(FX.addQ(t, "결과지 풀이에서 저장")){ FX.toast("진료 때 물어볼 것에 저장했어요"); if(btn){ btn.textContent = "저장했어요"; btn.disabled = true; } } }
FX.saveQ = (btn) => { const t = (document.getElementById("rq") || {}).textContent || ""; saveQ(t.trim(), btn); };
const qBlock = (q, foot) => `<section class="fx-sec"><h2 class="fx-h">진료 때 물어볼 질문</h2><div class="zqbox" id="rq" contenteditable="true" role="textbox" aria-label="질문 고치기">${esc(q)}</div>
  <button class="zb s sm" onclick="FX.saveQ(this)">질문으로 저장</button><p class="fx-cap" style="margin-top:16px">${foot}</p></section>`;
const LABS = [
  ["AMH","난소에 남은 난자의 양을 짐작해요",2.1,"ng/mL",1,4,"난소에 남아 있는 난자의 양을 짐작하는 숫자예요. 범위 안이라 과배란 주사에 반응할 난자가 적당히 있다는 뜻이에요. 임신 가능성을 직접 말해 주는 숫자는 아니에요"],
  ["FSH","난포를 키우는 호르몬 (생리 3일째)",7.2,"mIU/mL",3,10,"생리 초기에 재는 호르몬이에요. 높으면 난소가 힘들게 일하고 있다는 뜻인데, 범위 안이에요"],
  ["LH","배란을 일으키는 호르몬",5.1,"mIU/mL",2,12,"배란 신호를 보내는 호르몬이에요. 생리 초기에 재서 FSH와 균형이 맞는지 봐요. 범위 안이에요"],
  ["E2","난포에서 나오는 여성호르몬",38,"pg/mL",20,80,"자라는 난포에서 나오는 호르몬이에요. 생리 초기에는 낮은 게 보통이고, 범위 안이에요"],
  ["TSH","갑상선 기능",1.8,"µIU/mL",0.4,4.5,"갑상선이 제 일을 하는지 보는 숫자예요. 임신 준비에도 영향을 줘서 같이 확인해요. 범위 안이에요"],
  ["프로락틴","젖분비 호르몬",12,"ng/mL",4,25,"젖이 나오게 하는 호르몬이에요. 너무 높으면 배란을 방해할 수 있어 확인해요. 범위 안이에요"]];
let MORE = false;
function rHormone(){
  const pos = (v, lo, hi) => Math.max(3, Math.min(97, 25 + 50 * (v - lo) / (hi - lo)));
  const ex = MORE ? LABS : LABS.slice(0, 2);
  FX.page(`${FX.nav("결과지 풀이")}
  <div class="fx-title"><p class="k">10월 6일 검사 · 병원에서 받은 결과지</p><h1>난소 기능·호르몬 검사</h1></div>
  <div class="oneline"><span class="k">한 줄로 보면</span><p>여섯 항목 모두 참고 범위 안이에요. 시술을 시작하는 데 걸리는 수치는 없었어요</p></div>
  <section class="fx-sec"><div class="fx-hd"><h2 class="fx-h">결과지 수치</h2><button class="lnk" style="color:var(--grey800)!important;font-weight:600" onclick="FX.orig()">원본 사진${I.chev}</button></div>
    <div style="margin-top:6px">${LABS.map(([n,d,v,u,lo,hi]) => { const inr = v >= lo && v <= hi;
      return `<div class="lab"><div class="lh"><div><b>${n}</b><small>${d}</small></div><span class="v">${v}<em>${u}</em></span></div>
      <div class="zbar" role="img" aria-label="참고 범위 ${lo}에서 ${hi} 사이 중 ${v}"><span class="rg" style="left:25%;right:25%"></span><span class="zpt" style="left:${pos(v,lo,hi)}%"></span></div>
      <div class="lf"><span>참고 범위 ${lo} – ${hi}</span><b class="${inr?"":"o"}">${inr ? "범위 안" : v < lo ? "범위보다 낮음" : "범위보다 높음"}</b></div></div>`; }).join("")}</div></section>
  <div class="fx-gap"></div>
  <section class="fx-sec expl"><h2 class="fx-h">항목 풀이</h2>${ex.map(([n,,v,,,,t]) => `<h4>${n} ${v}</h4><p>${t}</p>`).join("")}
    ${MORE ? "" : `<button class="lnk" style="margin-top:14px" onclick="FX.more()">LH · E2 · TSH · 프로락틴 풀이 더 보기${I.chev}</button>`}</section>
  <div class="fx-gap"></div>
  ${qBlock("AMH와 FSH로 보면 주사 용량은 어떻게 정해지나요?", "진단이나 예측이 아니에요. 참고 범위는 검사 기관마다 달라요")}
  <div style="height:80px"></div>`);
}
FX.more = () => { MORE = true; const y = scrollY; rHormone(); scrollTo(0, y); };
FX.orig = () => FX.toast("원본 사진은 이 기기에만 보관돼요");
function rEgg(){
  const F = [["채취한 난자",12],["성숙 난자 (MII)",10],["수정 (2PN)",9],["3일 배아",8],["5일 배반포",3]];
  FX.page(`${FX.nav("결과지 풀이")}
  <div class="fx-title"><p class="k">11월 7일 – 12일 · 병원에서 받은 결과지</p><h1>채취·배양 결과</h1></div>
  <div class="oneline"><span class="k">한 줄로 보면</span><p>난자 12개를 모아 5일 배반포 3개가 됐어요. 1개를 이식했고 2개를 얼려 두었어요</p></div>
  <section class="fx-sec"><div class="fx-hd"><h2 class="fx-h">단계별 개수</h2><button class="lnk" style="color:var(--grey800)!important;font-weight:600" onclick="FX.orig()">원본 사진${I.chev}</button></div>
    <div class="fun" style="margin-top:14px" role="list">${F.map(([t,n],i) => `<span role="listitem">${t}</span><i style="width:${n/12*100}%;opacity:${1-i*0.13}"></i><b>${n}개</b>`).join("")}</div>
    <div class="bx2"><div><span>이식</span><b>1개</b><small>4AA · 신선 · 11월 12일</small></div><div><span>동결</span><b>2개</b><small>4AB · 3BB</small></div></div>
    <p class="fx-cap" style="margin-top:12px">단계마다 개수가 줄어드는 건 누구에게나 있는 과정이에요</p></section>
  <div class="fx-gap"></div>
  <section class="fx-sec"><h2 class="fx-h" style="margin-bottom:8px">결과지 원문</h2><dl class="kv"><dt>수정 방법</dt><dd>ICSI (미세수정)</dd><dt>배반포 등급</dt><dd>4AA · 4AB · 3BB</dd><dt>이식</dt><dd>5일 배반포 1개 (신선)</dd><dt>동결</dt><dd>5일 배반포 2개</dd></dl></section>
  <div class="fx-gap"></div>
  <section class="fx-sec expl"><h2 class="fx-h">용어 풀이</h2><h4>ICSI</h4><p>정자를 난자 안에 직접 넣어 수정시키는 방법이에요</p><h4>배반포 등급 4AA</h4><p>앞 숫자는 배아가 자란 정도, 뒤 글자 둘은 안쪽 세포와 바깥 세포의 모양이에요. 등급은 참고일 뿐 결과를 정하지 않아요</p></section>
  <div class="fx-gap"></div>
  ${qBlock("얼려 둔 2개는 언제, 어떤 순서로 쓰게 되나요?", "진단이나 예측이 아니에요. 등급 기준은 병원마다 조금씩 달라요")}
  <div style="height:80px"></div>`);
}
function rP4(){
  FX.page(`${FX.nav("검사 결과")}
  <div class="fx-title" style="padding-top:20px"><h1>프로게스테론 (P4) 검사</h1><p class="fx-cap" style="font-size:15px;line-height:22px;letter-spacing:-0.005em;margin-top:8px">11월 14일 검사, 28 ng/mL</p></div>
  <div class="icard">수치가 높은지 낮은지는 판단하지 않아요.<br>어떤 검사인지만 알려 드려요</div>
  <div class="icard"><span class="k">어떤 검사인가요?</span>프로게스테론은 자궁 내막이 배아를 맞을 준비를 하도록 돕는 호르몬이에요.</div>
  <div class="icard"><span class="k">왜 이 시기에 하나요?</span>이식 전후에 질정이나 주사 같은 약이 충분한지 볼 때 참고해요</div>
  <div class="icard"><span class="k">참고하세요</span>주사인지 질정인지에 따라 피검사 수치가 다르게 나올 수 있어요</div>
  <div class="icard g">내 수치가 어떤 의미인지는 담당 의사에게 확인해 보세요</div>
  <div class="fx-bottom" style="padding-top:40px"><button class="zb p" onclick="FX.saveQ2(this)">질문으로 저장</button><button class="zb t" onclick="FX.back('result-docs')">닫기</button></div>
  <div style="height:80px"></div>`);
}
FX.saveQ2 = b => saveQ("프로게스테론 28 ng/mL이면 지금 약을 그대로 써도 되나요?", b);
function rLock(d){
  const s = FX.S(), on = s.notify[d.id];
  FX.page(`${FX.nav("결과지 풀이")}
  <div class="fx-title"><p class="k">${esc(d.d)}</p><h1>${esc(d.t)}</h1></div>
  <div class="lockart" aria-hidden="true">${FX.pxSprout(40)}<i style="width:100%"></i><i style="width:75%"></i><i style="width:90%"></i><i style="width:55%"></i></div>
  <section class="fx-sec"><h2 style="font-size:22px;line-height:30px;letter-spacing:-0.01em;font-weight:600;margin:0;color:var(--grey800)">이 결과지 풀이는 아직 자라는 중이에요</h2><p class="fx-cap" style="font-size:15px;line-height:22px;letter-spacing:-0.005em;margin-top:6px">열리면 이런 내용을 쉬운 말로 정리해 드려요</p>
    <ul class="ckl"><li>수치가 뜻하는 것</li><li>다음 검사까지 지켜볼 것</li><li>진료 때 물어볼 질문</li></ul></section>
  <div class="fx-bottom" style="padding-top:32px"><p class="fx-cap" style="text-align:center;margin-bottom:12px">알림을 신청한 분이 많은 결과지부터 열어요</p>
    <button class="zb ${on?"s":"p"}" onclick="FX.notify('${d.id}')">${on ? "알림 신청했어요 · 취소하기" : "열리면 알림 받기"}</button>
    <button class="zb t" onclick="FX.toast('원본 사진을 보관해 두었어요');FX.back('result-docs')">원본 사진만 보관하기</button></div>
  <div style="height:80px"></div>`);
}
FX.notify = id => { const s = FX.S(); s.notify[id] = !s.notify[id]; FX.save(); FX.toast(s.notify[id] ? "풀이가 열리면 알려 드릴게요" : "알림 신청을 취소했어요"); route(); };
function rd(id){
  if(id === "hormone") return rHormone();
  if(id === "egg") return rEgg();
  if(id === "p4") return rP4();
  const s = FX.S(); const d = DOCS.find(x => x.id === id) || (s.uploads || []).map(u => ({id:"up-"+u.id, t:u.t, d:u.d})).find(x => x.id === id);
  if(!d) return go("result-docs");
  rLock(d);
}

/* ---------------- RB3 상담 내용 ---------------- */
const TALKS = [
  {t:"이식 날 진료", d:"11월 12일", s:"프로기노바와 질정은 판정일(11월 24일)까지 그대로 써요. 출혈이 있어도 약은 멈추지 말고 병원에 먼저 연락해요", tags:["황체기 보강","hCG","녹음 정리"]},
  {t:"초음파 진료", d:"11월 5일", s:"난포 12개, 가장 큰 것 19 mm. 오늘 밤 9시에 오비드렐을 맞고 11월 7일 오전에 채취해요", tags:["트리거","채취 일정"]},
  {t:"첫 상담", d:"10월 13일", s:"길항제법으로 진행하고, 수정은 ICSI로 하기로 했어요", tags:["시술 계획","직접 적음"]}];
function talk(){
  const s = FX.S(), mine = (s.recaps || []).map((r, i) => ({t: r.title || "진료 내용 정리", d: FX.md(FX.parse(r.d)).replace(/ \(.+/,""), s: r.items.join(" "), tags: r.terms.slice(0,2).concat([r.rec ? "녹음 정리" : "직접 적음"]), i}));
  const all = mine.concat(TALKS), open = s.qs.filter(q => !q.asked).length;
  FX.page(`${head("result-talk")}
  <button class="reccta" onclick="go('rec')"><span class="mic">${I.mic}</span><span class="tx"><b>진료 녹음해서 정리하기</b><span>화면을 잠가도 계속 녹음돼요. 끝나면 쉬운 말로 정리해요</span></span>${I.chev}</button>
  <div class="fx-sec" style="padding-bottom:4px"><div class="fx-hd"><h2 class="fx-h">지난 상담</h2><span class="fx-sub">${all.length}건</span></div></div>
  <div style="padding:0 20px">${all.map(x => { const tag = x.i != null ? `button class="ztalk" onclick="FX.openRecap(${x.i})"` : `div class="ztalk"`; /* 예시 상담은 더 볼 내용이 없어 누르지 않게(사용자 요청 2026-12-06), 내 녹음만 정리 화면으로 */ return `<${tag}><span class="t1"><b>${esc(x.t)}</b><span>${esc(x.d)}</span></span><p>${esc(x.s)}</p><span class="zchips">${x.tags.map(t => `<span class="bdg">${esc(t)}</span>`).join("")}</span></${tag.split(" ")[0]}>`; }).join("")}</div>
  <div class="fx-gap" style="margin-top:16px"></div>
  <section class="fx-sec"><button class="linkrow" onclick="go('memo')"><span class="tx"><b style="font-size:17px;line-height:24px;letter-spacing:-0.005em">다음 진료 때 물어볼 것 ${open}개</b><span>여정 탭에서 적어 둔 질문이에요</span></span>${I.chev}</button></section>
  <div style="height:80px"></div>`);
}
FX.talkSheet = k => { const x = TALKS[k]; const d = FX.sheet(`<h2>${esc(x.t)}</h2><p class="s-sub">${esc(x.d)}</p><ul class="dot">${x.s.split(/(?<=[.요])\s+/).map(t => `<li>${esc(t)}</li>`).join("")}</ul>
  <div class="zchips" style="margin-top:16px">${x.tags.map(t => `<span class="bdg">${esc(t)}</span>`).join("")}</div><button class="zb t" style="margin-top:12px">닫기</button>`, x.t); d.querySelector(".zb").onclick = () => d.remove(); };

/* ---------------- RB3-0 진료 녹음 ---------------- */
const SCRIPT = [["선생님","프로기노바와 질정은 판정일까지 그대로 쓰세요."],["선생님","출혈이 조금 있어도 약은 멈추지 말고요."],["나","출혈이 있으면 바로 연락드리면 될까요?"],["선생님","네, 생리처럼 많으면 바로 연락 주세요. 24일에 피검사로 hCG 볼게요."],["나","운동은 언제부터 해도 되나요?"],["선생님","피검사 전까지는 가벼운 산책 정도만 하세요."]];
let REC = null;
function rec(){
  if(REC) clearInterval(REC.t);
  REC = {sec: 0, lines: [], paused: false, keep: true, t: null};
  const draw = () => {
    FX.page(`${FX.nav("진료 녹음", {close: true})}
    <div style="text-align:center;padding:8px 20px 0"><span class="recpill ${REC.paused?"pa":""}" id="rp">${REC.paused ? "일시정지" : "녹음 중"}</span>
      <p class="timer" id="tm" aria-live="off">00:00</p><p class="fx-cap" style="font-size:15px;line-height:22px;letter-spacing:-0.005em">${FX.md(FX.TODAY)} 진료</p></div>
    <div class="wave" id="wv" aria-hidden="true">${[...Array(44)].map((_,i) => `<i class="${i>34?"f":""}" style="height:6px"></i>`).join("")}</div>
    <div class="live" aria-live="polite"><p class="k">받아 적는 중</p><dl id="lv"><dt>&nbsp;</dt><dd class="fx-cap">말소리를 기다리고 있어요</dd></dl></div>
    <div class="togrow" style="padding:0 20px;margin-top:20px"><div><b>녹음 파일도 함께 보관</b><span>끄면 정리한 글만 남아요</span></div><button class="tog" role="switch" aria-checked="${REC.keep}" aria-label="녹음 파일도 함께 보관" id="kp"></button></div>
    <div style="height:180px"></div>
    <div class="fx-fix"><p class="fx-cap" style="display:flex;gap:6px;align-items:center;justify-content:center">${FX.Ilock}화면을 잠가도 계속 녹음돼요</p>
      <div class="fbs"><button class="zb n" id="pz">${REC.paused ? "다시 녹음" : "일시정지"}</button><button class="zb p" id="end">끝내고 정리하기</button></div></div>`);
    tabbar(null);
    document.getElementById("kp").onclick = e => { REC.keep = !REC.keep; e.currentTarget.setAttribute("aria-checked", REC.keep); };
    document.getElementById("pz").onclick = () => { REC.paused = !REC.paused; draw(); tick(true); };
    document.getElementById("end").onclick = () => { clearInterval(REC.t); FX.unwake();
      FX._fromRec = REC.lines.length ? REC.lines.filter(l => l[0] === "선생님").map(l => l[1]).join(" ") : SCRIPT.filter(l => l[0] === "선생님").map(l => l[1]).join(" ");
      FX._recKeep = REC.keep; REC = null; go("recap"); };
  };
  const tick = (once) => {
    if(!REC) return; const tm = document.getElementById("tm"); if(!tm){ clearInterval(REC.t); REC = null; FX.unwake(); return; }
    if(!REC.paused && !once){ REC.sec++; if(REC.sec % 3 === 0 && REC.lines.length < SCRIPT.length) REC.lines.push(SCRIPT[REC.lines.length]); }
    tm.textContent = `${String(Math.floor(REC.sec/60)).padStart(2,"0")}:${String(REC.sec%60).padStart(2,"0")}`;
    document.querySelectorAll("#wv i").forEach((b, i) => { b.style.height = REC.paused || i > 34 ? "6px" : `${8 + Math.round(Math.abs(Math.sin(REC.sec*1.7 + i*0.9)) * 56 * (0.5 + Math.random()*0.5))}px`; });
    if(REC.lines.length) document.getElementById("lv").innerHTML = REC.lines.slice(-3).map(([w, t]) => `<dt class="${w==="나"?"me":""}">${w}</dt><dd>${esc(t)}</dd>`).join("");
  };
  draw(); FX.wake(); tick(true);
  REC.t = setInterval(() => tick(), 1000);
}

/* ---------------- RB3-1 진료 내용 정리 ---------------- */
const TERMS = {"황체기 보강":"이식 뒤 자궁 내막이 배아를 잘 맞이하도록 호르몬 약(먹는 약, 질정, 주사)을 더 쓰는 걸 말해요","hCG":"임신하면 나오는 호르몬이에요. 피검사로 이 숫자를 재서 임신인지 봐요","질정":"질 안에 넣는 약이에요","프로기노바":"자궁 내막을 두껍게 해 주는 여성호르몬(에스트라디올) 먹는 약이에요","프로게스테론":"자궁 내막을 폭신하게 유지해 주는 호르몬이에요","배반포":"수정 뒤 5~6일쯤 자란 배아예요","착상":"배아가 자궁 벽에 자리를 잡는 일이에요","에스트라디올":"자궁 안쪽을 자라게 하는 여성호르몬이에요","ICSI":"정자를 난자 안에 직접 넣어 수정시키는 방법이에요","트리거":"난자를 마지막으로 성숙시키는 주사예요. 맞은 뒤 약 36시간 뒤에 채취해요","동결":"남은 배아를 얼려 두는 일이에요","내막":"자궁 안쪽 벽이에요. 배아가 붙는 자리예요","피검사":"피를 뽑아 호르몬 수치를 재는 검사예요"};
const SAMPLE = "이식 후 황체기 보강으로 프로기노바랑 질정은 판정일까지 계속 쓰시고요,\n24일에 피검사로 hCG 볼게요.\n출혈이 조금 있어도 약은 바로 끊지\n마시고 병원에 먼저 연락 주세요.";
const SAMPLE_OUT = ["프로기노바와 질정은 판정일(11월 24일)까지 그대로 써요","11월 24일에 피검사로 결과를 확인해요","출혈이 있어도 약은 멈추지 말고, 병원에 먼저 연락해요"];
function summarize(src){
  const flat = src.replace(/\s+/g, " ").trim();
  if(flat === SAMPLE.replace(/\s+/g, " ").trim()) return SAMPLE_OUT.slice();
  return flat.split(/(?<=[.?!])\s+|(?<=(?:요|다|고요|세요))[,.]?\s+(?=[가-힣A-Za-z0-9])/).map(x => x.replace(/[,.\s]+$/, "").replace(/^(그리고|그럼|네|음|아)\s*/, "").trim()).filter(x => x.length > 3)
    .map(x => x.replace(/쓰시고요$|쓰세요$/, "써요").replace(/드세요$/, "먹어요").replace(/주세요$/, "해요").replace(/하세요$/, "해요").replace(/볼게요$/, "봐요")).slice(0, 8);
}
let RC = null, TERM = null;
function recap(){
  const s = FX.S(), pre = FX._fromRec; FX._fromRec = null;
  if(pre){ RC = make(pre, true); }
  const r = RC;
  FX.page(`${FX.nav("진료 내용 정리")}
  <div class="fx-title" style="padding-top:16px"><h1>진료에서 들은 말을 적어요</h1><p class="fx-cap" style="font-size:15px;line-height:22px;letter-spacing:-0.005em;margin-top:8px">기억나는 대로 적으면 쉬운 말로 정리해 드려요</p></div>
  <div class="fx-gap"></div>
  <section class="fx-sec"><textarea class="fx-ta" id="rT" maxlength="800" placeholder="선생님이 한 말을 적어요" aria-label="들은 말">${esc(r ? r.src : "")}</textarea>
    <button class="lnk" style="margin-top:12px" id="rEx">예시로 채우기${I.chev}</button>
    <button class="zb p" style="margin-top:24px" id="rGo">정리하기</button></section>
  ${r ? `<div class="fx-gap"></div><section class="fx-sec" id="rRes">
    <p class="fx-cap" style="font-size:15px;line-height:22px;letter-spacing:-0.005em">내가 적은 말</p><div class="quote">“${esc(r.src.replace(/\s+/g, " "))}”</div>
    <p class="fx-cap" style="font-size:15px;line-height:22px;letter-spacing:-0.005em;margin:24px 0 12px">정리한 내용</p><ul class="dot">${r.items.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
    ${r.terms.length ? `<p class="fx-cap" style="font-size:15px;line-height:22px;letter-spacing:-0.005em;margin:24px 0 12px">어려운 용어</p><div class="zchips">${r.terms.map(t => `<button class="chip ${t===TERM?"on":""}" onclick="FX.term('${esc(t)}')">${esc(t)}</button>`).join("")}</div>
      <div class="term"><b>${esc(TERM)}</b><p>${esc(TERMS[TERM])}</p><button class="lnk" onclick="FX.termQ()">질문으로 저장${I.chev}</button></div>` : ""}
    <p class="fx-cap" style="margin-top:20px">들은 내용과 다르면 병원에 다시 확인해 주세요</p></section>` : ""}
  <div style="height:96px"></div>`);
  const T = document.getElementById("rT"), G = document.getElementById("rGo");
  const upd = () => G.disabled = !T.value.trim(); T.oninput = upd; upd();
  document.getElementById("rEx").onclick = () => { T.value = SAMPLE; upd(); };
  G.onclick = () => { RC = make(T.value, false); recap(); setTimeout(() => document.getElementById("rRes")?.scrollIntoView({behavior: "smooth"}), 40); };
}
function make(src, fromRec){
  const s = FX.S(), items = summarize(src), terms = Object.keys(TERMS).filter(k => src.includes(k));
  TERM = terms[0] || null;
  const r = {src: src.trim(), items, terms, d: FX.todayKey, rec: !!fromRec, title: fromRec ? "녹음한 진료" : "직접 적은 진료"};
  s.recaps = [r].concat((s.recaps || []).filter(x => x.src !== r.src)).slice(0, 10); FX.save();
  return r;
}
FX.term = t => { TERM = t; const y = scrollY; recap(); scrollTo(0, y); };
FX.termQ = () => { if(TERM && FX.addQ(`${TERM}이 정확히 무엇인지, 나는 어떻게 하면 되나요?`, "진료 내용 정리에서 가져왔어요")) FX.toast("진료 때 물어볼 것에 저장했어요"); };
FX.openRecap = i => { RC = FX.S().recaps[i]; TERM = RC.terms[0] || null; go("recap"); };

/* ---------------- R7 진료용 PDF ---------------- */
const SECS = [["sum","시술 요약"],["med","투약 기록"],["lab","검사 수치"],["us","초음파"],["body","몸의 변화"],["q","물어볼 질문"],["mind","마음 날씨"]];
function pages(){
  const s = FX.S(), on = s.pdf, t = FX.TODAY, since = FX.diff(t, FX.parse("2026-11-12"));
  const no = `<p class="ex">환자가 이 항목을 넣지 않기로 했습니다.</p>`;
  const tb = (h, rows, cls) => `<table class="${cls||""}">${h ? `<thead><tr>${h.map(x => `<th>${x}</th>`).join("")}</tr></thead>` : ""}<tbody>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  const ph = (n) => `<div class="zph"><div><div class="lg">madang</div><h1>시험관 시술 기록 요약</h1></div><div class="r">작성일 ${t.getFullYear()}.${t.getMonth()+1}.${t.getDate()}<br>${n} / 2 쪽</div></div>
    <p class="zwho">환자 본인 기록 · 만 34세 · 2차 시술 (신선 이식) · 2026.10.27 시작</p><hr>`;
  const ft = `<p class="ft">이 문서는 환자가 madang 앱에 직접 기록한 내용을 정리한 것입니다. 진단서나 의무기록이 아닙니다.</p>`;
  const syms = [["11.8","아랫배 당김","보통 · 채취 다음 날"],["11.9","복부 팽만","약함"],["11.15","소량 출혈 (갈색)","1회 · 반나절"]].concat(
    Object.entries(s.sym).filter(([d,a]) => a.length && !a.includes("없음")).map(([d,a]) => [FX.dot(FX.parse(d)), a.join(", "), "여정에서 체크"]));
  const qs = s.qs.filter(q => !q.asked).slice(0, 6);
  const visits = s.visits.filter(v => v.fol || v.big || v.endo).map(v => [FX.dot(FX.parse(v.d)), v.fol ? v.fol+"개" : "–", v.big ? v.big+" mm" : "–", v.endo ? v.endo+" mm" : "–"]);
  const p1 = `<div class="pg">${ph(1)}
    <div class="sec"><h2>1. 시술 요약</h2>${on.sum ? tb(null, [["기간",`2026.10.27 – 진행 중 (${t.getMonth()+1}.${t.getDate()} 기준 이식 후 ${since}일째)`],["방법","과배란 유도 (길항제법) · ICSI"],["채취 · 배양","채취 12 · 성숙(MII) 10 · 수정(2PN) 9 · 3일 배아 8 · 5일 배반포 3"],["이식 · 동결","11.12 5일 배반포 4AA 1개 신선 이식 · 2개 동결 (4AB, 3BB)"],["판정 예정","11.24 08:30 1차 임신 피검사 (β-hCG)"]], "kv2") : no}</div>
    <div class="sec"><h2>2. 투약 기록</h2>${on.med ? tb(["약","용량 · 방법","기간","챙긴 횟수"], [["고날에프","225 IU 피하주사 · 매일 저녁","10.27 – 11.4","9 / 9"],["세트로타이드","0.25 mg 피하주사 · 매일","11.1 – 11.4","4 / 4"],["오비드렐","250 µg 피하주사","11.5 21:00","1 / 1"],["프로게스테론 질정","200 mg · 하루 3번","11.12 – 진행 중","14 / 15"],["프롤루텍스","25 mg 피하주사 · 하루 1번","11.12 – 진행 중","5 / 5"],["프로기노바","2 mg 경구 · 하루 3번","11.12 – 진행 중","14 / 15"]]) + `<p class="nt">빠진 날: 11.16 저녁 질정 · 11.14 프로기노바 1회</p>` : no}</div>
    <div class="sec"><h2>3. 검사 수치</h2>${on.lab ? tb(["검사일","항목","결과","참고 범위"], [["10.6","AMH","2.1 ng/mL","1.0 – 4.0"],["10.6","FSH (생리 3일째)","7.2 mIU/mL","3.0 – 10.0"],["10.6","LH","5.1 mIU/mL","2.0 – 12.0"],["10.6","TSH","1.8 µIU/mL","0.4 – 4.5"],["11.5","E2 (트리거 당일)","1,840 pg/mL","–"],["11.14","프로게스테론 (P4)","28 ng/mL","–"]]) + `<p class="nt">수치는 환자가 병원 결과지를 보고 옮긴 값입니다. 참고 범위는 결과지에 적힌 값입니다.</p>` : no}</div>
    ${ft}</div>`;
  const p2 = `<div class="pg">${ph(2)}
    <div class="sec"><h2>4. 초음파 기록</h2>${on.us ? tb(["날짜","난포 수","가장 큰 난포","자궁내막"], [["11.1","9개","13 mm","7.2 mm"],["11.3","11개","16 mm","8.5 mm"],["11.5","12개","19 mm","9.8 mm"]].concat(visits)) : no}</div>
    <div class="sec"><h2>5. 몸의 변화</h2>${on.body ? tb(["날짜","증상","정도 · 메모"], syms) : no}</div>
    <div class="sec"><h2>6. 진료 때 물어볼 것</h2>${on.q ? (qs.length ? `<ol>${qs.map((q,i) => `<li>${i+1}. ${esc(q.t)}</li>`).join("")}</ol>` : `<p class="ex">적어 둔 질문이 없습니다.</p>`) : no}</div>
    <div class="sec"><h2>7. 마음 날씨</h2>${on.mind ? tb(["기간","기록"], [["과배란 유도","맑음 6일 · 흐림 3일 · 비 1일"],["황체기 보강","맑음 1일 · 흐림 3일 · 비 5일"]]) : no}</div>
    ${ft}</div>`;
  return [p1, p2];
}
function pdf(){
  const s = FX.S(), [p1, p2] = pages();
  FX.page(`${FX.nav("진료용 PDF")}
  <div class="fx-title"><h1>PDF에 넣을 기록</h1><p>누르면 빼거나 넣을 수 있어요</p></div>
  <div class="zchips lg" style="padding:0 20px 20px">${SECS.map(([k,t]) => `<button class="chip ${s.pdf[k]?"on":""}" aria-pressed="${!!s.pdf[k]}" onclick="FX.sec('${k}')">${t}</button>`).join("")}</div>
  <div class="pdfwrap"><div class="pdfscroll" id="pdfs" aria-label="미리보기">${[p1,p2].map(p => `<div class="pdfslot"><div class="zsc">${p}</div></div>`).join("")}</div>
    <p class="fx-cap" id="pgn">1 / 2 쪽 · 옆으로 넘겨 봐요</p></div>
  <div class="fx-bottom" style="padding-top:20px;display:flex;flex-direction:column;gap:10px"><button class="zb p" onclick="FX.print()">PDF 저장</button><button class="zb s" onclick="FX.show()">진료실에서 보여주기</button>
    <p class="fx-cap" style="display:flex;gap:6px;align-items:flex-start;margin-top:6px;font-size:15px;line-height:22px;letter-spacing:-0.005em"><span style="margin-top:2px">${FX.Ilock}</span>병원에 자동으로 보내지 않아요. 내가 저장하거나 보여줄 때만 나가요</p></div>`);
  tabbar(null);
  const sc = document.getElementById("pdfs"); sc.onscroll = () => { const n = Math.round(sc.scrollLeft / sc.clientWidth) + 1; document.getElementById("pgn").textContent = `${n} / 2 쪽 · 옆으로 넘겨 봐요`; };
}
FX.sec = k => { const s = FX.S(); s.pdf[k] = s.pdf[k] ? 0 : 1; FX.save(); const y = scrollY, x = document.getElementById("pdfs")?.scrollLeft || 0; pdf(); scrollTo(0, y); document.getElementById("pdfs").scrollLeft = x; };
FX.print = () => {
  let p = document.getElementById("fx-print"); if(!p){ p = document.createElement("div"); p.id = "fx-print"; document.body.appendChild(p); }
  p.innerHTML = pages().join(""); const t = document.title; document.title = "madang 시술 기록 요약"; window.print(); document.title = t;
};
FX.show = () => {
  const z = Math.min(1.6, (innerWidth - 16) / 595);
  const d = document.createElement("div"); d.className = "pdfshow"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "진료실에서 보여주기");
  d.innerHTML = `<button class="x" aria-label="닫기">${I.x}</button>${pages().map(p => `<div class="pgw" style="zoom:${z}">${p}</div>`).join("")}`;
  d.querySelector(".x").onclick = () => { d.remove(); FX.unwake(); };
  document.body.appendChild(d); FX.wake();
};

FX.R = {record, docs, rd, talk, rec, recap, pdf};
})();
