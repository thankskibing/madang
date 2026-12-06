/* ===== 여정 탭: J1 오늘의 여정 · J3 단계 안내 · JM 일정 관리 · JP1/JP2 약봉투 찍기 · J4 직접 입력 · JN 병원 다녀온 날 · J5 진료 메모 · JQ 질문 카드 ===== */
(function(){
const {esc, I} = FX;
/* 여정 단계(사용자 요청 2026-12-06) — journey.js 의 PROC 와 같은 내용 */
const PROC = [
  {t:"시술 과정 시작",per:"생리 2–3일째",todo:["시술 방법, 일정 상담 (1번 방문)","시술비 지원 신청"]},
  {t:"과배란 주사",per:"약 10–14일",todo:["정해진 시간에 주사 맞기","초음파로 난포 확인 (3번 방문)"]},
  {t:"난자 채취",per:"하루",todo:["병원 안내에 따라 금식 (1번 방문)","같은 날 배우자 정자 채취"]},
  {t:"배아 이식",per:"하루",todo:["수정 결과 안내 받기 (1번 방문)","무리한 활동 피하기"]},
  {t:"임신 확인",per:"하루 (이식 약 2주 뒤)",todo:["피검사 받기 (1번 방문)","결과에 따라 다음 진료 예약"]}];
const STEPS = PROC.map(p => p.t);
const NOW = 3;
FX.STEPS = STEPS; FX.NOW = NOW;
const VERDICT = "2026-11-24";

/* ---------------- J1 오늘의 여정 ---------------- */
function medLine(m){ return `${m.n} ${m.dose} ${m.unit}`; }
function medSub(m, done){
  if(done) return `${FX.t12(done)}에 체크했어요`;
  if(!m.times || !m.times.length) return "시간 지정 안 함";
  return m.times.map(FX.t12).join(" · ");
}
function activeMeds(day){ return FX.S().meds.filter(m => (!m.until || m.until >= day) && (!m.from || m.from <= day) && (!m.only || m.only === day)); }

function journey(){
  const s = FX.S(), k = FX.todayKey, ck = s.checks[k] || {};
  const meds = activeMeds(k);
  const todaySched = s.scheds.filter(x => x.d === k).sort((a,b) => a.time.localeCompare(b.time));
  const openQ = s.qs.filter(q => !q.asked);
  const up = s.scheds.filter(x => x.d >= k).sort((a,b) => (a.d+a.time).localeCompare(b.d+b.time)).slice(0, 3);
  const sym = s.sym[k] || [];
  const vd = FX.parse(VERDICT), dleft = FX.diff(vd, FX.TODAY);
  const w = 100 / STEPS.length;

  const hday = todaySched.length && openQ.length ? (() => { const t = todaySched[0], a = FX.ampm(t.time);
    return `<section class="hday"><span class="bdg g">오늘 ${a.ap} ${a.hm} · ${esc(t.t)}</span>
      <h2>물어볼 것 ${openQ.length}개, 잊지 않게</h2>
      <p>${esc(openQ[0].t)}${openQ.length > 1 ? ` 외 ${openQ.length-1}개` : ""}</p>
      <button class="zb p" onclick="go('qcards')">질문 카드 보기</button>
      <p class="fx-cap" style="margin:10px 0 0">진료가 끝나면 이 카드는 사라져요</p></section>`; })() : "";

  FX.page(`
  <header class="fx-top"><span class="fx-logo">madang</span><button class="fx-pill" onclick="go('manage')">${I.pen}편집</button></header>
  <div class="fx-title"><h1>오늘의 여정</h1><p>${FX.md(FX.TODAY)} · ${todaySched.length ? `오늘 ${FX.ampm(todaySched[0].time).ap} ${FX.ampm(todaySched[0].time).hm}에 진료가 있어요` : "오늘 할 일을 체크하고 몸의 변화를 남겨요"}</p></div>
  ${hday}
  <section class="fx-sec">
    <div class="fx-hd"><h2 class="fx-h">2차 시술 단계</h2><span class="fx-sub">신선 이식 · 10월 27일 시작</span></div>
    <ol class="steps" style="padding:0">
      <span class="tr" style="left:${w/2}%;right:${w/2}%"></span><span class="td" style="left:${w/2}%;width:${w*(NOW-1)+w*0.8}%"></span>
      ${STEPS.map((t,i) => `<li class="${i<NOW?"done":i===NOW?"now":"fut"}"><i>${i<NOW?I.check:""}</i>${t}</li>`).join("")}
    </ol>
    <div class="stage-line"><div><b>이식을 마쳤어요</b><span>판정일은 ${FX.md(vd).replace(" (","(")}이에요${dleft > 0 ? ` · ${dleft}일 남았어요` : ""}</span></div>
      <button class="lnk" onclick="FX.stepSheet()">자세히${I.chev}</button></div>
  </section>
  <div class="fx-gap"></div>
  <section class="fx-sec tight">
    <div class="fx-hd" style="padding-bottom:10px"><h2 class="fx-h">오늘의 주사와 약</h2><button class="zrb" aria-label="약봉투 찍어서 넣기" onclick="go('snap')">${I.cam}</button></div>
    ${meds.length ? meds.map(m => { const done = ck[m.id];
      return `<div class="ztodo ${done?"on":""}"><button class="ck" role="checkbox" aria-checked="${!!done}" aria-label="${esc(medLine(m))} 챙겼어요" onclick="FX.toggleMed('${m.id}')">${I.check}</button>
        <div class="tx"><span class="nm">${esc(medLine(m))}<span class="bdg">${esc(m.kind)}</span></span><span class="zsb">${esc(medSub(m, done))}</span></div>
        <button class="more" aria-label="${esc(m.n)} 더 보기" onclick="FX.medMenu('${m.id}')">${I.more}</button></div>`; }).join("")
      : `<p class="fx-cap" style="padding:8px 0 12px">오늘 챙길 약이 없어요. 위 카메라로 약봉투를 찍으면 바로 들어가요</p>`}
  </section>
  <div class="fx-gap"></div>
  <section class="fx-sec">
    <div class="fx-hd"><h2 class="fx-h">오늘 몸의 변화</h2><button class="zrb" aria-label="보일 항목 고치기" onclick="go('manage');setTimeout(()=>document.getElementById('m-sym')?.scrollIntoView(),60)">${I.pen}</button></div>
    <div class="zchips" style="margin-top:12px">${s.symShow.concat(["없음"]).map(t => `<button class="chip ${sym.includes(t)?"on":""}" aria-pressed="${sym.includes(t)}" onclick="FX.toggleSym('${esc(t)}')">${esc(t)}</button>`).join("")}</div>
    <div class="fx-div" style="margin:16px 0 12px"></div>
    <button class="linkrow" onclick="go('visit')"><span class="tx"><b>병원 다녀온 날 기록하기</b><span>초음파와 피검사에서 들은 숫자를 적어 둬요</span></span>${I.chev}</button>
  </section>
  <div class="fx-gap"></div>
  <section class="fx-sec">
    <div class="fx-hd"><h2 class="fx-h">진료 때 물어볼 것</h2><div class="zrbs"><button class="zrb" aria-label="질문 카드로 보기" onclick="go('qcards')">${I.cards}</button><button class="zrb" aria-label="질문 적기" onclick="go('memo')">${I.plus}</button></div></div>
    <div style="display:flex;flex-direction:column;gap:6px;margin-top:6px">${openQ.slice(0,3).map(q => `<p class="zqrow" style="margin:0">${esc(q.t)}</p>`).join("") || `<p class="fx-cap">아직 없어요. 떠오를 때 + 로 적어 두세요</p>`}</div>
    ${openQ.length ? `<p class="fx-cap" style="margin-top:6px">${openQ.length > 3 ? `외 ${openQ.length-3}개 · ` : ""}진료 날 아침에 다시 알려 드릴게요</p>` : ""}
  </section>
  <div class="fx-gap"></div>
  <section class="fx-sec">
    <div class="fx-hd"><h2 class="fx-h">병원 일정</h2><button class="zrb" aria-label="병원 일정 더하기" onclick="FX.schedSheet()">${I.plus}</button></div>
    <div style="margin-top:6px">${up.map(x => { const d = FX.parse(x.d), a = FX.ampm(x.time);
      return `<div class="ztodo sch"><div class="sd"><b>${FX.mdShort(d)}</b><span>${x.d===k?"오늘":FX.DAYN[d.getDay()]}</span></div>
        <div class="tx"><span class="nm">${esc(x.t)}</span><span class="zsb">${a.ap} ${a.hm}${x.place?" · "+esc(x.place):""}</span></div></div>`; }).join("") || `<p class="fx-cap">다가오는 병원 일정이 없어요</p>`}</div>
  </section>
  <div class="fx-gap"></div>
  <section class="fx-sec">
    <div class="verdict"><span class="zpl">${FX.pxPlant()}</span><div class="tx"><b>${FX.md(vd).replace(/ \(.+/,"")}은 판정일이에요</b><span>그날 아침엔 결과보다 편지가 먼저 도착해요</span></div></div>
    <button class="zb s" style="margin-top:16px" onclick="go('verdict-ok')">판정일 미리 보기</button>
  </section>
  <div style="height:96px"></div>`);
}
FX.toggleMed = id => { const s = FX.S(), k = FX.todayKey; const c = s.checks[k] = s.checks[k] || {}; if(c[id]) delete c[id]; else c[id] = FX.nowHM(); FX.save(); journey(); };
FX.toggleSym = t => { const s = FX.S(), k = FX.todayKey; let a = s.sym[k] || [];
  if(t === "없음") a = a.includes("없음") ? [] : ["없음"];
  else { a = a.filter(x => x !== "없음"); a = a.includes(t) ? a.filter(x => x !== t) : a.concat([t]); }
  s.sym[k] = a; FX.save(); journey(); };
FX.medMenu = id => { const s = FX.S(), m = s.meds.find(x => x.id === id); if(!m) return; const done = (s.checks[FX.todayKey]||{})[id];
  const d = FX.sheet(`<h2>${esc(medLine(m))}</h2><p class="s-sub">${esc(m.kind)} · 하루 ${m.times.length || 1}번${m.until ? ` · ${FX.md(FX.parse(m.until)).replace(/ \(.+/,"")}까지` : ""}</p>
    <div class="menu"><button data-a="ck">${done ? "오늘 체크 취소" : "오늘 챙겼어요"}</button><button data-a="ed">이 약만 고치기</button><button data-a="del" class="del">목록에서 빼기</button></div>
    <button class="zb t" style="margin-top:8px" data-a="x">닫기</button>`, "약 메뉴");
  d.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { const a = b.dataset.a; d.remove();
    if(a === "ck") FX.toggleMed(id);
    if(a === "ed") FX.medSheet(id);
    if(a === "del"){ s.meds = s.meds.filter(x => x.id !== id); FX.save(); FX.toast("목록에서 뺐어요"); FX.rerender(); } }); };
FX.rerender = () => { const y = scrollY; route(); scrollTo(0, y); };

/* ---------------- J3 단계 안내 시트 ---------------- */
FX.stepSheet = () => {
  const d = FX.sheet(`<span class="bdg g">지금 단계</span><h2 style="margin-top:12px">이식 단계</h2>
    <p class="s-sub" style="font-size:17px;line-height:24px;letter-spacing:-0.005em;color:var(--grey700)">배아를 자궁에 넣은 뒤, 자리를 잡을 때까지 기다리는 시기예요. 자궁 내막을 돕는 약(먹는 약, 질정, 주사)을 판정일까지 꾸준히 써요.</p>
    <p class="zlb">시술 과정 5단계</p><ol class="procl">${PROC.map((p,i)=>`<li class="${i<NOW?"done":i===NOW?"now":""}"><b>${i+1}. ${p.t}</b><span>${p.per}</span><ul class="dot">${p.todo.map(t=>`<li>${t}</li>`).join("")}</ul></li>`).join("")}</ol>
    <p class="zlb">몸에 생길 수 있는 변화</p><ul class="dot"><li>아랫배가 살짝 당기거나, 약 때문에 가슴이 부을 수 있어요</li><li>질정 때문에 분비물이 늘 수 있어요</li></ul>
    <p class="zlb">마음에 생길 수 있는 변화</p><ul class="dot"><li>작은 변화에도 신경이 쓰일 수 있어요. 자연스러운 일이에요</li></ul>
    <p class="fx-cap" style="margin:16px 0">걱정되는 증상이 있으면 병원에 먼저 물어보세요</p>
    <button class="zb s" data-a="faq">자주 묻는 질문 보기</button><button class="zb t" data-a="x">닫기</button>`, "이식 단계 안내");
  d.querySelector("[data-a=faq]").onclick = () => { d.remove(); go("memo"); setTimeout(() => document.getElementById("faq")?.scrollIntoView(), 80); };
  d.querySelector("[data-a=x]").onclick = () => d.remove();
};

/* ---------------- JM 일정 관리 ---------------- */
let WEEK = 0;
function manage(){
  const s = FX.S(), base = FX.addD(FX.TODAY, -FX.TODAY.getDay() + WEEK*7), days = [...Array(7)].map((_,i) => FX.addD(base, i));
  const dk = days.map(FX.key), sd = new Set(s.scheds.map(x => x.d));
  const slots = {};
  s.meds.filter(m => !m.until || m.until >= dk[0]).forEach(m => (m.times.length ? m.times : ["--"]).forEach(t => (slots[t] = slots[t] || []).push(m)));
  const ord = Object.keys(slots).sort();
  const label = t => { if(t === "--") return "시간 없음"; const [h] = t.split(":").map(Number); const a = FX.ampm(t); const nm = h < 11 ? "아침" : h < 15 ? "점심" : h < 20 ? "오후" : "저녁"; return `${nm} ${a.hm}`; };
  const meds = s.meds;
  const ends = meds.filter(m => m.until && m.until > dk[6]).map(m => m.until).sort()[0];
  FX.page(`
  ${FX.nav("일정 관리", {right: `<button class="done" onclick="FX.saveManage()">완료</button>`})}
  <button class="snapcta" onclick="go('snap')"><span class="ci">${I.cam}</span><span class="tx"><b>사진 찍어서 복약 내용 넣기</b><span>약봉투나 처방전을 찍으면 약, 양, 횟수, 기간이 자동으로 들어가요</span></span>${I.chev}</button>
  <div class="seg2" role="tablist"><button role="tab" class="${WEEK===0?"on":""}" onclick="FX.week(0)">이번 주</button><button role="tab" class="${WEEK===1?"on":""}" onclick="FX.week(1)">다음 주</button></div>
  <div class="zweek">${days.map((d,i) => `<span class="${dk[i]===FX.todayKey?"today":""} ${sd.has(dk[i])?"dot":""}">${FX.DAYN[i]}<b>${d.getDate()}</b></span>`).join("")}</div>
  <section class="fx-sec" style="padding-top:4px">
    <h2 class="fx-h">복약 · 주사 스케줄</h2>
    <div class="tbox"><h3>하루 시간표</h3>${ord.map(t => `<div class="trow"><span class="tm">${label(t)}</span><span class="zchips">${slots[t].map(m => `<span class="bdg ${m.kind==="주사"?"b":"g"}">${esc(medLine(m))}${m.kind==="주사"?" 주사":""}</span>`).join("")}</span></div>`).join("") || '<p class="fx-cap">아직 넣은 약이 없어요</p>'}</div>
    <div class="tbox"><h3>${WEEK ? "다음 주" : "이번 주"} 기간 <span>${days[0].getDate()} ${FX.DAYN[0]} ~ ${days[6].getDate()} ${FX.DAYN[6]}</span></h3>
      ${meds.map(m => `<div class="pbar"><div class="zph">${esc(medLine(m))}${m.kind==="주사"?" 주사":""}<span>하루 ${m.times.length||1}번${m.until?` · ${FX.md(FX.parse(m.until)).replace(/ \(.+/,"")}까지`:""}</span></div>
        <div class="segs">${dk.map(k => `<i class="${(!m.until||k<=m.until)&&(!m.from||k>=m.from)?(m.kind==="주사"?"b":"g"):""}"></i>`).join("")}</div></div>`).join("")}
      <div class="pbar"><div class="zph">병원<span>${s.scheds.filter(x => dk.includes(x.d)).map(x => `${FX.md(FX.parse(x.d)).replace(/^\d+월 /,"")} ${x.t.replace(/ \(.+/,"")}`).join(" · ") || "이번 주는 없어요"}</span></div>
        <div class="segs">${dk.map(k => `<i class="${sd.has(k)?"b":""}"></i>`).join("")}</div></div>
    </div>
    ${ends && WEEK === 0 ? `<p class="fx-cap" style="margin-top:10px">다음 주를 누르면 ${FX.md(FX.parse(ends)).replace(/ \(.+/,"")}에 끝나는 약이 어디까지인지 보여요</p>` : ""}
  </section>
  <section class="fx-sec" style="padding-top:8px">
    <div class="fx-hd"><h2 class="fx-h">약 · 주사</h2><button class="zrb" aria-label="약봉투 찍기" onclick="go('snap')">${I.cam}</button></div>
    <div style="margin-top:6px">${meds.map(m => `<div class="mrow"><div class="tx"><b>${esc(medLine(m))}</b><span>하루 ${m.times.length||1}번${m.times.length?" · "+m.times.map(label).join(", "):""}${m.until?` · ${FX.md(FX.parse(m.until)).replace(/ \(.+/,"")}까지`:""}</span></div><button class="pen" aria-label="${esc(m.n)} 고치기" onclick="FX.medSheet('${m.id}')">${I.pen}</button></div>`).join("")}</div>
    <button class="lnk" style="margin-top:8px" onclick="FX.medSheet()">${I.plus}직접 더하기</button>
  </section>
  <div class="fx-gap"></div>
  <section class="fx-sec" id="m-sched">
    <div class="fx-hd"><h2 class="fx-h">병원 일정</h2><button class="zrb" aria-label="병원 일정 더하기" onclick="FX.schedSheet()">${I.plus}</button></div>
    <div style="margin-top:6px">${s.scheds.slice().sort((a,b)=>(a.d+a.time).localeCompare(b.d+b.time)).map(x => `<div class="mrow"><div class="tx"><b>${FX.md(FX.parse(x.d))} ${FX.t12(x.time)}</b><span>${esc(x.t)}${x.alarm?` · 알림 ${esc(x.alarm)}`:""}</span></div><button class="pen" aria-label="일정 고치기" onclick="FX.schedSheet('${x.id}')">${I.pen}</button></div>`).join("")}</div>
  </section>
  <div class="fx-gap"></div>
  <section class="fx-sec">
    <div class="fx-hd"><h2 class="fx-h">진료 때 물어볼 것</h2><button class="zrb" aria-label="질문 적기" onclick="go('memo')">${I.plus}</button></div>
    <div style="margin-top:6px">${s.qs.filter(q=>!q.asked).map(q => `<div class="mrow"><div class="tx"><b style="font-size:17px;line-height:24px;letter-spacing:-0.005em">${esc(q.t)}</b><span>${q.day?FX.md(FX.parse(q.day)).replace(/ \(.+/,"")+" 진료 때":""}</span></div><button class="pen" aria-label="질문 고치기" onclick="FX.qSheet('${q.id}')">${I.pen}</button></div>`).join("") || '<p class="fx-cap">아직 없어요</p>'}</div>
  </section>
  <div class="fx-gap"></div>
  <section class="fx-sec" id="m-sym">
    <div class="fx-hd"><h2 class="fx-h">몸의 변화에 보일 항목</h2><button class="zrb" aria-label="항목 더하기" onclick="FX.symAdd()">${I.plus}</button></div>
    <div class="zchips lg" style="margin-top:12px">${s.symOpts.map(t => `<button class="chip ${s.symShow.includes(t)?"on":""}" aria-pressed="${s.symShow.includes(t)}" onclick="FX.symShow('${esc(t)}')">${esc(t)}</button>`).join("")}</div>
    <p class="fx-cap" style="margin-top:10px">초록 테두리 항목이 오늘의 여정에 보여요</p>
    <button class="zb p" style="margin-top:24px" onclick="FX.saveManage()">저장</button>
  </section>
  <div style="height:24px"></div>`);
}
FX.week = n => { WEEK = n; const y = scrollY; manage(); scrollTo(0, y); };
FX.saveManage = () => { FX.save(); FX.toast("일정을 저장했어요"); go("today"); };
FX.symShow = t => { const s = FX.S(); s.symShow = s.symShow.includes(t) ? s.symShow.filter(x => x !== t) : s.symOpts.filter(x => x === t || s.symShow.includes(x)); FX.save(); const y = scrollY; manage(); scrollTo(0, y); };
FX.symAdd = () => { const d = FX.sheet(`<h2>몸의 변화 항목 더하기</h2><p class="s-sub">오늘의 여정에서 바로 누를 수 있게 돼요</p>
  <div class="fi"><input id="sy" maxlength="12" placeholder="예: 허리 통증" autofocus></div><button class="zb p" style="margin-top:16px" id="ok">더하기</button><button class="zb t" id="x">닫기</button>`, "항목 더하기");
  d.querySelector("#x").onclick = () => d.remove();
  d.querySelector("#ok").onclick = () => { const v = d.querySelector("#sy").value.trim(); if(!v) return; const s = FX.S(); if(!s.symOpts.includes(v)) s.symOpts.push(v); if(!s.symShow.includes(v)) s.symShow.push(v); FX.save(); d.remove(); manage(); }; };

/* 병원 일정 시트 */
FX.schedSheet = id => {
  const s = FX.S(), x = s.scheds.find(z => z.id === id) || {d: FX.todayKey, time: "09:00", t: "", place: "○○병원", alarm: "전날 저녁"};
  const d = FX.sheet(`<h2>${id ? "병원 일정 고치기" : "병원 일정 더하기"}</h2><p class="s-sub">전날 저녁에 알려 드리고, 그날 아침엔 질문 카드를 띄워 드려요</p>
    <label class="zlb" for="st">무엇을 하나요</label><div class="fi"><input id="st" value="${esc(x.t)}" placeholder="예: 황체 호르몬 피검사" maxlength="30"></div>
    <div class="fgrid2" style="margin-top:4px"><div><label class="zlb" for="sd">날짜</label><div class="fi"><input id="sd" type="date" value="${x.d}"></div></div><div><label class="zlb" for="sh">시간</label><div class="fi"><input id="sh" type="time" value="${x.time}"></div></div></div>
    <label class="zlb" for="sp">어디서</label><div class="fi"><input id="sp" value="${esc(x.place||"")}" maxlength="30"></div>
    <button class="zb p" style="margin-top:20px" id="ok">${id ? "저장" : "더하기"}</button>${id ? '<button class="zb t" id="del" style="color:var(--red)!important">일정 지우기</button>' : '<button class="zb t" id="x">닫기</button>'}`, "병원 일정");
  const ok = d.querySelector("#ok"), st = d.querySelector("#st");
  ok.onclick = () => { const v = st.value.trim(), dd = d.querySelector("#sd").value; if(!v || !dd){ st.focus(); return; }
    const o = {id: id || FX.uid("s"), d: dd, time: d.querySelector("#sh").value || "09:00", t: v, place: d.querySelector("#sp").value.trim(), alarm: "전날 저녁"};
    s.scheds = s.scheds.filter(z => z.id !== o.id).concat([o]); FX.save(); d.remove(); FX.toast(id ? "일정을 고쳤어요" : "일정을 더했어요"); FX.rerender(); };
  d.querySelector("#x") && (d.querySelector("#x").onclick = () => d.remove());
  d.querySelector("#del") && (d.querySelector("#del").onclick = () => { s.scheds = s.scheds.filter(z => z.id !== id); FX.save(); d.remove(); FX.rerender(); });
};
FX.qSheet = id => { const s = FX.S(), q = s.qs.find(z => z.id === id); if(!q) return;
  const d = FX.sheet(`<h2>질문 고치기</h2><p class="s-sub">${esc(q.src)}</p><textarea class="fx-ta" id="qt" maxlength="120" style="min-height:96px">${esc(q.t)}</textarea>
    <button class="zb p" style="margin-top:16px" id="ok">저장</button><button class="zb t" id="del" style="color:var(--red)!important">질문 지우기</button>`, "질문 고치기");
  d.querySelector("#ok").onclick = () => { const v = d.querySelector("#qt").value.trim(); if(v){ q.t = v; FX.save(); } d.remove(); FX.rerender(); };
  d.querySelector("#del").onclick = () => { s.qs = s.qs.filter(z => z.id !== id); FX.save(); d.remove(); FX.rerender(); }; };

/* ---------------- J4 직접 입력 시트 ---------------- */
const QUICK = ["프로기노바","크리논 질정","프롤루텍스 주사","유트로게스탄 질정","엽산","비타민D"];
const kindOf = n => /주사/.test(n) ? "주사" : /질정|겔/.test(n) ? "질정" : "약";
FX.medSheet = id => {
  const s = FX.S(), m = s.meds.find(x => x.id === id) || {n:"", dose:"", unit:"mg", per:"1", kind:"약", times:["08:00"], rep:"매일", alarm:true};
  let kind = m.kind, rep = m.only ? "오늘만" : "매일", alarm = m.alarm !== false;
  const cnt = m.times.length || 1;
  const d = FX.sheet(`<h2>${id ? "처치 고치기" : "처치 추가"}</h2><p class="s-sub">${id ? "바꾼 내용은 오늘부터 할 일에 반영돼요" : "추가하면 오늘부터 할 일에 보여요"}</p>
    <label class="zlb" for="mn">이름</label><div class="fi"><input id="mn" value="${esc(m.n)}" placeholder="약 이름" maxlength="24"></div>
    <div class="zchips" style="margin-top:12px" id="qk">${QUICK.map(t => `<button class="chip" type="button">${t}</button>`).join("")}</div>
    <label class="zlb">용량 · 횟수</label>
    <div class="fgrid3"><div class="fi"><input id="md" inputmode="decimal" value="${esc(m.dose)}" aria-label="용량" placeholder="2"><em>${esc(m.unit||"mg")}</em></div>
      <div class="fi"><input id="mp" inputmode="numeric" value="${esc(String(m.per||"1").replace(/\D/g,"")||"1")}" aria-label="1회 양"><em>${kind==="주사"?"회":"정"}</em></div>
      <div class="fi"><em style="color:var(--grey900);font-size:17px;line-height:24px;letter-spacing:-0.005em">하루</em><input id="mc" inputmode="numeric" value="${cnt}" aria-label="하루 횟수" style="width:24px;text-align:center"><em>번</em></div></div>
    <label class="zlb">종류</label><div class="zchips" id="mk">${["주사","약","질정"].map(t => `<button type="button" class="chip ${t===kind?"on":""}">${t}</button>`).join("")}</div>
    <div class="fgrid2"><div><label class="zlb" for="mt">시간</label><div class="fi"><input id="mt" type="time" value="${m.times[0]||"08:00"}"></div></div>
      <div><label class="zlb">반복</label><div class="zchips" id="mr">${["매일","오늘만"].map(t => `<button type="button" class="chip ${t===rep?"on":""}">${t}</button>`).join("")}</div></div></div>
    <div class="togrow"><div><b>시간 알림</b><span>정한 시간에 알려 드려요</span></div><button class="tog" role="switch" aria-checked="${alarm}" aria-label="시간 알림" id="ma"></button></div>
    <button class="zb p" style="margin-top:20px" id="ok">${id ? "저장" : "추가"}</button><button class="zb t" id="x">닫기</button>`, "처치 추가");
  const $ = q => d.querySelector(q);
  $("#qk").onclick = e => { const b = e.target.closest("button"); if(!b) return; $("#mn").value = b.textContent.replace(/ 주사$/, ""); kind = kindOf(b.textContent); $("#mk").querySelectorAll("button").forEach(x => x.classList.toggle("on", x.textContent === kind)); };
  $("#mk").onclick = e => { const b = e.target.closest("button"); if(!b) return; kind = b.textContent; $("#mk").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); };
  $("#mr").onclick = e => { const b = e.target.closest("button"); if(!b) return; rep = b.textContent; $("#mr").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); };
  $("#ma").onclick = () => { alarm = !alarm; $("#ma").setAttribute("aria-checked", alarm); };
  $("#x").onclick = () => d.remove();
  $("#ok").onclick = () => {
    const n = $("#mn").value.trim(); if(!n){ $("#mn").focus(); FX.toast("약 이름을 적어 주세요"); return; }
    const c = Math.max(1, Math.min(6, parseInt($("#mc").value) || 1)), t0 = $("#mt").value || "08:00";
    const [h0] = t0.split(":").map(Number), gap = c > 1 ? Math.floor(12 / (c - 1)) : 0;
    const times = c === 1 ? [t0] : (id && m.times.length === c && m.times[0] === t0 ? m.times : [...Array(c)].map((_, i) => `${String(Math.min(23, h0 + gap*i)).padStart(2,"0")}:${t0.split(":")[1]}`));
    const o = Object.assign({}, m, {id: id || FX.uid("m"), n, dose: $("#md").value.trim(), per: ($("#mp").value||"1") + (kind==="주사"?"회":"정"), kind, times, alarm,
      only: rep === "오늘만" ? FX.todayKey : undefined, from: m.from || FX.todayKey});
    s.meds = id ? s.meds.map(x => x.id === id ? o : x) : s.meds.concat([o]);
    FX.save(); d.remove(); FX.toast(id ? "고쳤어요" : "오늘 할 일에 더했어요"); FX.rerender();
  };
};

/* ---------------- JP1 약봉투 · 처방전 찍기 ---------------- */
let DOC = "약봉투";
function snap(){
  FX.page(`<div class="cam" role="dialog" aria-label="약 정보 찍기">
    <div class="ctop"><button aria-label="닫기" onclick="FX.back()">${I.x}</button>약 정보 찍기</div>
    <div class="ctype">${["약봉투","처방전","주사 일정표"].map(t => `<button class="${t===DOC?"on":""}" onclick="FX.doc('${t}')">${t}</button>`).join("")}</div>
    <div class="vf"><div class="env" aria-hidden="true"><h4>${DOC==="약봉투"?"약 봉 투":DOC==="처방전"?"처 방 전":"주사 일정표"}<span>○○약국</span></h4>
      <p>환자 ○○○ (여/37세) · 조제일 2026.11.12 · 교부번호 00123</p>
      <table><thead><tr><th>약 이름</th><th>1회</th><th>1일</th><th>일수</th></tr></thead>
      <tbody><tr><td>프로기노바정 2mg</td><td>1정</td><td>3회</td><td>12일</td></tr><tr><td>유트로게스탄질좌제 200mg</td><td>1개</td><td>3회</td><td>12일</td></tr><tr><td>엽산정 400µg</td><td>1정</td><td>1회</td><td>30일</td></tr></tbody></table>
      <small>복약 안내 식후 30분 · 질좌제는 자기 전 포함 하루 3번 · 임의로 중단하지 마세요</small></div></div>
    <div class="cbot">약 이름과 복용법이 보이게 맞춰 주세요<br>찍으면 AI가 읽어서 일정에 자동으로 넣어요
      <label class="shut" aria-label="찍기"><input type="file" accept="image/*" capture="environment" id="camIn"></label>
      <button class="manual" onclick="FX.medSheet()">약봉투가 없어요 · 직접 입력하기</button></div>
  </div>`);
  tabbar(null);
  const inp = document.getElementById("camIn");
  const run = () => { const c = document.querySelector(".cam"); document.body.insertAdjacentHTML("beforeend", `<div class="skp skp-fix" role="status"><span class="sr">사진에서 약 정보를 읽고 있어요</span><i class="skel sk-t1"></i><i class="skel sk-l s"></i>${'<div class="sk-row"><i class="skel sk-c"></i><span><i class="skel sk-l"></i><i class="skel sk-l s"></i></span></div>'.repeat(3)}</div>`); setTimeout(() => document.querySelector(".skp-fix")?.remove(), 1500); setTimeout(() => go("snap-read"), 1400); };
  inp.onchange = () => { if(inp.files && inp.files[0]) run(); };
  inp.closest("label").addEventListener("click", e => { if(!matchMedia("(pointer:coarse)").matches){ e.preventDefault(); run(); } });
}
FX.doc = t => { DOC = t; snap(); };

/* ---------------- JP2 AI가 읽은 내용 확인 ---------------- */
let READ = null;
const READ0 = () => [
  {n:"프로기노바", dose:"2", unit:"mg", kind:"약", tag:"먹는 약", per:"1정", cnt:"3번", days:"12일", times:["08:00","13:00","20:00"], on:true},
  {n:"유트로게스탄", dose:"200", unit:"mg", kind:"질정", tag:"질정", per:"1개", cnt:"3번", days:"12일", times:["08:00","15:00","22:30"], on:true, warn:"횟수가 흐리게 찍혔어요. 3번이 맞는지 봐 주세요"},
  {n:"엽산", dose:"400", unit:"µg", kind:"약", tag:"먹는 약", per:"1정", cnt:"1번", days:"30일", times:["08:00"], on:true}];
function snapRead(){
  READ = READ || READ0();
  const lbl = t => { const [h] = t.split(":").map(Number); const a = FX.ampm(t); return h >= 22 ? `자기 전 ${a.hm}` : h < 11 ? `아침 ${a.hm}` : h < 14 ? `점심 ${a.hm}` : h >= 19 ? `저녁 ${a.hm}` : `오후 ${a.hm}`; };
  FX.page(`${FX.nav("읽은 내용 확인")}
  <div class="fx-title"><h1>AI가 약 ${READ.length}개를 읽었어요</h1><p>약 이름, 양, 횟수, 기간을 읽어서 시간까지 나눴어요. 틀린 곳만 눌러서 고치면 돼요</p></div>
  ${READ.map((r,i) => `<div class="rcard ${r.warn?"warn":""} ${r.on?"":"off"}">
    <div class="rh"><b>${esc(r.n)} ${esc(r.dose)} ${esc(r.unit)}</b><span class="bdg">${esc(r.tag)}</span><button class="ck ${r.on?"on":""}" role="checkbox" aria-checked="${r.on}" aria-label="${esc(r.n)} 넣기" onclick="FX.readOn(${i})">${I.check}</button></div>
    <div class="rf"><label>1회<input value="${esc(r.per)}" data-i="${i}" data-k="per"></label><label class="${r.warn?"w":""}">하루<input value="${esc(r.cnt)}" data-i="${i}" data-k="cnt"></label><label>기간<input value="${esc(r.days)}" data-i="${i}" data-k="days"></label></div>
    <div class="tms">${r.times.map(t => `<span class="bdg g">${lbl(t)}</span>`).join("")}</div>
    ${r.warn ? `<p class="wmsg">${esc(r.warn)}</p>` : ""}</div>`).join("")}
  <p class="fx-cap" style="display:flex;gap:6px;align-items:center;padding:4px 20px 0">${FX.Ilock}사진은 읽은 뒤 지워요. 약 정보만 남아요</p>
  <div class="fx-bottom"><button class="zb p" onclick="FX.readSave()">이대로 일정에 넣기</button></div>`);
  document.querySelectorAll(".rf input").forEach(inp => inp.oninput = () => { const r = READ[inp.dataset.i]; r[inp.dataset.k] = inp.value; if(inp.dataset.k === "cnt") r.warn = null; });
}
FX.readOn = i => { READ[i].on = !READ[i].on; snapRead(); };
FX.readSave = () => {
  const s = FX.S(); let n = 0;
  READ.filter(r => r.on).forEach(r => {
    const days = parseInt(r.days) || 7, until = FX.key(FX.addD(FX.TODAY, days - 1));
    const ex = s.meds.find(m => m.n === r.n);
    const o = {id: ex ? ex.id : FX.uid("m"), n: r.n, dose: r.dose, unit: r.unit, per: r.per, kind: r.kind, times: r.times.slice(0, parseInt(r.cnt) || r.times.length), until, alarm: true, from: FX.todayKey};
    s.meds = ex ? s.meds.map(m => m.id === ex.id ? o : m) : s.meds.concat([o]); n++;
  });
  FX.save(); READ = null; FX.toast(`약 ${n}개를 오늘의 주사와 약에 넣었어요`); go("today");
};

/* ---------------- JN 병원 다녀온 날 ---------------- */
const VF = [["fol","난포 수","개"],["big","가장 큰 난포","mm"],["endo","자궁내막 두께","mm"],["e2","E2 (피검사)","pg/mL"],["p4","프로게스테론 (P4)","ng/mL"],["lh","LH","mIU/mL"]];
function visit(){
  const s = FX.S(), k = FX.todayKey, today = s.scheds.find(x => x.d === k), prev = s.visits.find(v => v.d === k) || {};
  const nx = FX.nextSched();
  FX.page(`${FX.nav("병원 다녀온 날", {close: true})}
  <div class="fx-title"><p class="k">${FX.md(FX.TODAY)}${today ? ` · ${esc(today.t)}` : " · 초음파, 피검사"}</p><h1>오늘 병원에서 들은 것</h1><p>들은 숫자만 적어 둬요. 모르는 칸은 비워 둬도 돼요</p></div>
  <div class="pxs">${FX.pxVisit()}</div>
  <div style="padding:0 20px">
    <div class="fgrid2">${VF.map(([id, l, u]) => `<div><label class="fl" for="v-${id}">${l}</label><div class="fi"><input id="v-${id}" inputmode="decimal" value="${esc(prev[id]||"")}" placeholder="–"><em>${u}</em></div></div>`).join("")}</div>
    <label class="fl" for="v-next" style="margin-top:16px">다음 일정</label><div class="fi"><input id="v-next" value="${esc(prev.next || (nx && nx.d !== k ? `${FX.md(FX.parse(nx.d))} ${nx.time} ${nx.t}` : ""))}" placeholder="예: 11월 20일 (금) 08:30 피검사"></div>
    <label class="fl" for="v-say" style="margin-top:16px">들은 말 한 줄 (선택)</label><div class="fi"><input id="v-say" value="${esc(prev.say||"")}" placeholder="예: 오늘 밤 9시에 오비드렐 맞기" maxlength="60"></div>
    <button class="lnk" style="margin:16px 0 0" onclick="go('result-docs');setTimeout(FX.importSheet,80)">결과지를 받았다면 사진으로 대신 넣기${I.chev}</button>
  </div>
  <div class="fx-bottom"><button class="zb p" id="vSave">기록하기</button></div>`);
  tabbar(null);
  document.getElementById("vSave").onclick = () => {
    const v = {d: k}; VF.forEach(([id]) => { const x = document.getElementById("v-" + id).value.trim(); if(x) v[id] = x; });
    v.next = document.getElementById("v-next").value.trim(); v.say = document.getElementById("v-say").value.trim();
    s.visits = s.visits.filter(z => z.d !== k).concat([v]); FX.save(); FX.toast("기록했어요. 리포트 시술기록에 쌓였어요"); go("today");
  };
}

/* ---------------- J5 진료 메모 ---------------- */
const FAQ = ["이식 후 일상생활은 어디까지 괜찮나요","출혈이 조금 있으면 약을 계속 써도 되나요","판정일 전에 임신 테스트기를 써도 되나요","질정과 주사를 같이 쓰는 이유가 뭔가요"];
function memo(){
  const s = FX.S(), open = s.qs.filter(q => !q.asked), done = s.qs.filter(q => q.asked);
  FX.page(`${FX.nav("진료 메모")}
  <div class="fx-title" style="padding-top:16px"><h1>다음 진료 때 물어볼 것</h1><p class="fx-cap" style="margin-top:8px;font-size:15px;line-height:22px;letter-spacing:-0.005em">물어본 질문은 체크해 두세요</p></div>
  <div class="fx-gap"></div>
  <section class="fx-sec">
    <div class="zqadd"><div class="fi"><input id="qIn" placeholder="질문을 적어 주세요" maxlength="120" aria-label="질문"></div><button class="zb p" id="qAdd">추가</button></div>
    <button class="lnk" style="margin-top:14px" onclick="go('qcards')">${I.cards}진료실에서 볼 질문 카드로 보기${I.chev}</button>
    <ul class="ql">${open.map(q => `<li><button class="ck" role="checkbox" aria-checked="false" aria-label="물어봤어요" onclick="FX.asked('${q.id}')">${I.check}</button><span class="tx">${esc(q.t)}${q.src!=="여정에서 적음"?`<small>${esc(q.src)}</small>`:""}</span><button class="del" onclick="FX.delQ('${q.id}')">삭제</button></li>`).join("") || '<li><span class="tx fx-cap">물어볼 것이 아직 없어요</span></li>'}</ul>
  </section>
  <p class="fx-lbl" id="faq">이식 단계에서 자주 묻는 질문</p>
  <div class="fx-gap"></div>
  <section class="fx-sec"><div class="faq">${FAQ.map((t,i) => { const on = s.qs.some(q => q.t === t); return `<button class="${on?"on":""}" ${on?'aria-disabled="true"':""} onclick="FX.faq(${i})">${on?"":"+ "}${esc(t)}</button>`; }).join("")}</div></section>
  ${done.length ? `<p class="fx-lbl">물어본 질문</p><div class="fx-gap"></div><section class="fx-sec"><ul class="ql">${done.map(q => `<li class="done"><button class="ck on" role="checkbox" aria-checked="true" aria-label="물어보지 않음으로 되돌리기" onclick="FX.asked('${q.id}')">${I.check}</button><span class="tx">${esc(q.t)}</span><button class="del" onclick="FX.delQ('${q.id}')">삭제</button></li>`).join("")}</ul></section>` : ""}
  <div style="height:96px"></div>`);
  const inp = document.getElementById("qIn"), add = () => { if(FX.addQ(inp.value)) { memo(); FX.toast("물어볼 것에 적었어요"); } };
  document.getElementById("qAdd").onclick = add; inp.onkeydown = e => { if(e.key === "Enter" && !e.isComposing) add(); };
}
FX.asked = id => { const q = FX.S().qs.find(z => z.id === id); if(q){ q.asked = !q.asked; FX.save(); } const y = scrollY; FX.rerender(); scrollTo(0, y); };
FX.delQ = id => { const s = FX.S(); s.qs = s.qs.filter(z => z.id !== id); FX.save(); const y = scrollY; FX.rerender(); scrollTo(0, y); };
FX.faq = i => { if(FX.addQ(FAQ[i])){ const y = scrollY; memo(); scrollTo(0, y); FX.toast("물어볼 것에 더했어요"); } };

/* ---------------- JQ 질문 카드 ---------------- */
function qcards(){
  const s = FX.S(), nx = FX.nextSched();
  const shown = s.qs.filter(q => !q.asked || (FX._seen && FX._seen.has(q.id)));
  FX._seen = new Set(shown.map(q => q.id));
  const askedN = shown.filter(q => q.asked).length;
  FX.page(`${FX.nav("물어볼 것", {close: true})}
  <div class="fx-title"><p class="k">${nx ? `${FX.md(FX.parse(nx.d))} ${FX.t12(nx.time)} 진료` : "다음 진료"}</p><h1>물어볼 것 ${shown.length}개</h1><p>물어본 건 눌러서 표시해요${askedN ? ` · ${askedN}개 물어봤어요` : ""}</p></div>
  ${shown.map((q,i) => `<button class="qc ${q.asked?"on":""}" aria-pressed="${q.asked}" onclick="FX.qcard('${q.id}')"><span class="qh"><b>${i+1}</b>${esc(q.src)}</span><span class="qt">${esc(q.t)}</span><span class="qs"><span class="ck ${q.asked?"on":""}">${I.check}</span>${q.asked?"물어봤어요":"물어봤으면 누르기"}</span></button>`).join("") || '<p class="fx-cap" style="padding:0 20px">물어볼 것이 없어요. 진료 메모에서 적어 보세요</p>'}
  <div class="fx-bottom"><button class="zb p" onclick="go('rec')">진료 녹음도 같이 하기</button><p class="fx-cap" style="text-align:center;margin-top:10px">보는 동안 화면이 꺼지지 않아요</p></div>`);
  tabbar(null); FX.wake();
}
FX.qcard = id => { const q = FX.S().qs.find(z => z.id === id); if(q){ q.asked = !q.asked; FX.save(); } const y = scrollY; qcards(); scrollTo(0, y); };

FX.J = {journey, manage, snap, snapRead, visit, memo, qcards};
})();
