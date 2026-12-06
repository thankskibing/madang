/* ===== 여정 탭 (Figma 261126 최종 시안 J1 · J3 · J4 · J5 · J6) + 리포트 진료 내용 정리 (R4) ===== */
(function(){
const X=()=>window.GDX;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const DAYN="일월화수목금토";
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const md=d=>`${d.getMonth()+1}월 ${d.getDate()}일 (${DAYN[d.getDay()]})`;
const TODAY=new Date();TODAY.setHours(0,0,0,0);
const TEST_DAY=addD(TODAY,ME.toTest);

/* 시술 과정 (일반적인 시험관 과정 5단계) */
const PROC=[
  {t:"시술 과정 시작",per:"생리 2–3일째",todo:["시술 방법, 일정 상담 (1번 방문)","시술비 지원 신청"]},
  {t:"과배란 주사",per:"약 10–14일",todo:["정해진 시간에 주사 맞기","초음파로 난포 확인 (3번 방문)"]},
  {t:"난자 채취",per:"하루",todo:["병원 안내에 따라 금식 (1번 방문)","같은 날 배우자 정자 채취"]},
  {t:"배아 이식",per:"하루",todo:["수정 결과 안내 받기 (1번 방문)","무리한 활동 피하기"]},
  {t:"임신 확인",per:"하루 (이식 약 2주 뒤)",todo:["피검사 받기 (1번 방문)","결과에 따라 다음 진료 예약"]}];
const JCUR=3;
/* 과정 날짜: 이식일 기준 */
const TDAY=addD(TODAY,-ME.day);
const STEP_INFO={
  t:"이식",d:"키운 배아를 자궁 안으로 옮겼어요. 지금은 배아가 자리를 잡는 시간이에요.",
  body:["아랫배가 살짝 당기거나 묵직할 수 있어요","질정 때문에 분비물이 늘 수 있어요","가슴이 붓거나 예민해질 수 있어요"],
  mind:["작은 느낌에도 신경이 쓰일 수 있어요","결과를 기다리며 불안한 마음은 자연스러워요"],
  note:"사람마다 달라요. 피가 많이 나거나 배가 많이 아프면 바로 병원에 연락해요."};
const FAQ=["이식 후 샤워는 언제부터 해도 되나요?","질정이 흘러나오면 다시 넣어야 하나요?","피검사 전에 임신 테스트기를 써도 되나요?","출혈이 조금 있으면 연락해야 하나요?","운동은 언제부터 해도 되나요?"];

/* 처치 (J4) */
const MEDS=["프로기노바","크리논 겔","프롤루텍스 주사","유트로게스탄 질정","엽산","비타민D"];
const KIND=["주사","약","질정"];
const kindOf=n=>/주사/.test(n)?"주사":/질정|겔/.test(n)?"질정":"약";
function tasksToday(){const s=CS();const k=todayKey();
  const base=TASKS.map(([id,n,w])=>({id,n,w,kind:kindOf(n)}));
  const add=(s.ctasks||[]).filter(t=>t.rep==="daily"||t.day===k).map(t=>({id:t.id,n:t.n,w:t.time?`${t.time}${t.alarm?" · 알림":""}`:(t.rep==="daily"?"매일":"오늘만"),kind:t.kind,mine:1}));
  return base.concat(add)}
function toggle(id){const s=CS();const k=todayKey();const r=s.days[k]=s.days[k]||{t:{},w:null,sym:[]};r.t=r.t||{};r.t[id]=r.t[id]?0:1;CSsave(s);journey()}

/* 병원 일정 (J6) */
function scheds(){const s=CS();const H="다니는 병원";const base=[
  {id:"b0",d:dk(addD(TDAY,-19)),t:"시술 방법 · 일정 상담",p:H},
  {id:"b1",d:dk(addD(TDAY,-13)),t:"초음파로 난포 확인",p:H},
  {id:"b2",d:dk(addD(TDAY,-10)),t:"초음파로 난포 확인",p:H},
  {id:"b3",d:dk(addD(TDAY,-7)),t:"초음파로 난포 확인",p:H},
  {id:"b4",d:dk(addD(TDAY,-5)),t:"난자 채취 · 정자 채취",p:H},
  {id:"b5",d:dk(TDAY),t:"배아 이식",p:H},
  {id:"b6",d:dk(TEST_DAY),time:"08:00",t:"1차 임신 피검사",p:H}];
  return base.concat(s.sched||[]).sort((a,b)=>new Date(a.d.replace(/-/g,"/")+" "+(a.time||"00:00"))-new Date(b.d.replace(/-/g,"/")+" "+(b.time||"00:00")))}
const kd=k=>{const [y,m,d]=k.split("-").map(Number);return new Date(y,m-1,d)};
const dLabel=k=>{const n=Math.round((kd(k)-TODAY)/86400000);return n===0?"오늘":n===1?"내일":n>0?`D-${n}`:""};

/* ---------- J1 여정 ---------- */
function journey(){seedPast();const s=CS();const r=dayRec(todayKey());const list=tasksToday();const done=list.filter(t=>r.t&&r.t[t.id]).length;
  const up=scheds().filter(x=>kd(x.d)>=TODAY).slice(0,3);const q=s.q||[];
  app.innerHTML=`${head()}
  <section class="hero"><span class="badge">${ME.cycle}</span><h1 class="h1 jt">여정</h1><p class="body">지금 어디쯤인지, 오늘 챙길 것과 진료 준비를 한곳에서 봐요.</p></section>
  <div class="card"><div class="yp-h"><h2 class="h3">시술 과정</h2><button class="tlink" onclick="JR.step()">지금 단계 자세히</button></div>
    <p class="body jnow"><b>배아 이식을 마쳤어요</b><span class="cap">1차 임신 피검사는 ${md(TEST_DAY)}이에요</span></p>
    <ol class="jproc">${PROC.map((x,i)=>`<li class="${i<JCUR?"done":i===JCUR?"now":""}" ${i===JCUR?'aria-current="step"':""}><span class="n">${i+1}</span><div><b>${x.t}</b><span class="per">${x.per}</span><ul>${x.todo.map(t=>`<li>${t}</li>`).join("")}</ul></div></li>`).join("")}</ol></div>
  <div class="card"><div class="yp-h"><h2 class="h3">오늘의 주사와 약</h2><span class="cap">${done} / ${list.length}</span></div>
    <div class="jtasks">${list.map(t=>`<button class="jtask ${r.t&&r.t[t.id]?"on":""}" onclick="JR.toggle('${t.id}')" aria-pressed="${!!(r.t&&r.t[t.id])}"><span class="ck" aria-hidden="true">${r.t&&r.t[t.id]?IC.check:""}</span><span class="tx"><b>${esc(t.n)}</b><span class="cap">${esc(t.w)}</span></span><span class="tag">${t.kind}</span></button>`).join("")}</div>
    <button class="tlink add" onclick="JR.addTask()">+ 처치 추가</button>
    <button class="jrow" onclick="GD.weather()"><span class="wi">${r.w?X().wIcon(r.w):`<span class="wq">?</span>`}</span><span class="tx"><b>${r.w?`오늘 마음 날씨 · ${X().wName(r.w)}`:"오늘 마음 날씨 남기기"}</b><span class="cap">마당과 함께 바뀌어요</span></span><span class="chev" aria-hidden="true">›</span></button></div>
  <div class="card"><div class="yp-h"><h2 class="h3">진료 때 물어볼 것</h2><button class="tlink" onclick="go('memo')">모두 보기</button></div>
    ${q.length?`<ul class="jq">${q.slice(0,3).map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:`<p class="cap">아직 적어 둔 질문이 없어요.</p>`}
    <button class="tlink add" onclick="go('memo')">+ 질문 적기</button></div>
  <div class="card"><div class="yp-h"><h2 class="h3">병원 일정</h2><button class="tlink" onclick="go('sched')">주간 보기</button></div>
    ${weekStrip(TODAY,null)}
    <div class="jsch">${up.map(x=>schRow(x)).join("")}</div></div>`}
function weekStrip(sel,onPick){const st=addD(TODAY,-TODAY.getDay());const has=new Set(scheds().map(x=>x.d));
  return `<div class="jweek" role="${onPick?"tablist":"presentation"}">${[0,1,2,3,4,5,6].map(i=>{const d=addD(st,i);const k=dk(d);const on=sel&&dk(sel)===k;
    return `<${onPick?"button":"div"} class="${on?"on":""} ${k===dk(TODAY)?"today":""}" ${onPick?`role="tab" aria-selected="${on}" onclick="JR.pick('${k}')"`:""}><span>${DAYN[i]}</span><b>${d.getDate()}</b>${has.has(k)?'<i aria-label="일정 있음"></i>':"<i class=\"no\"></i>"}</${onPick?"button":"div"}>`}).join("")}</div>`}
function schRow(x){return `<div class="jsrow"><div class="dt"><b>${kd(x.d).getMonth()+1}.${kd(x.d).getDate()}</b><span class="cap">${DAYN[kd(x.d).getDay()]}</span></div><div class="tx"><b>${esc(x.t)}</b><span class="cap">${x.time?x.time+" · ":""}${esc(x.p||"")}</span></div>${dLabel(x.d)?`<span class="tag">${dLabel(x.d)}</span>`:""}</div>`}

/* ---------- J3 단계 자세히 ---------- */
function step(){const I=STEP_INFO;const d=X().sheet(`<span class="badge on">지금 단계</span><h2 class="h2" style="margin-top:8px">${I.t} 단계</h2><p class="body" style="margin-top:4px">${I.d}</p>
  <div class="jinfo"><h3 class="h3">몸에서 일어나는 일</h3><ul>${I.body.map(x=>`<li>${x}</li>`).join("")}</ul></div>
  <div class="jinfo"><h3 class="h3">마음에서 일어나는 일</h3><ul>${I.mind.map(x=>`<li>${x}</li>`).join("")}</ul></div>
  <p class="cap" style="margin-top:12px">${I.note}</p>
  <div class="btns2 col"><button class="btn btn-p" id="jFaq">자주 묻는 질문 보기</button><button class="btn btn-s" id="jClose">닫기</button></div>`,"이식 단계 자세히");
  d.querySelector("#jFaq").onclick=()=>{d.remove();go("memo")};d.querySelector("#jClose").onclick=()=>d.remove()}

/* ---------- J4 처치 추가 ---------- */
function addTask(){let st={n:"",kind:"약",time:"",rep:"daily",alarm:true};
  const d=X().sheet(`<h2 class="h2">처치 추가</h2>
  <label class="fld"><span class="lb">이름</span><input class="inp" id="tN" maxlength="20" placeholder="약이나 주사 이름을 적어요"></label>
  <div class="chips" style="margin-top:8px">${MEDS.map(m=>`<button class="fchip" data-m="${m}">${m}</button>`).join("")}</div>
  <div class="fld"><span class="lb">종류</span><div class="seg" style="--n:3" role="radiogroup">${KIND.map(k=>`<button role="radio" data-k="${k}">${k}</button>`).join("")}</div></div>
  <label class="fld"><span class="lb">시간</span><input class="inp" id="tT" type="time"></label>
  <div class="fld"><span class="lb">반복</span><div class="seg" role="radiogroup"><button role="radio" data-r="daily">매일</button><button role="radio" data-r="once">오늘만</button></div></div>
  <button class="tg" id="tA"><span>시간 알림</span><i></i></button>
  <div class="btns2 col"><button class="btn btn-p" id="tAdd">추가</button><button class="btn btn-s" id="tX">닫기</button></div>`,"처치 추가");
  const n=d.querySelector("#tN"),add=d.querySelector("#tAdd");
  const paint=()=>{d.querySelectorAll("[data-k]").forEach(b=>{const on=b.dataset.k===st.kind;b.classList.toggle("on",on);b.setAttribute("aria-checked",on)});
    d.querySelectorAll("[data-r]").forEach(b=>{const on=b.dataset.r===st.rep;b.classList.toggle("on",on);b.setAttribute("aria-checked",on)});
    d.querySelectorAll("[data-m]").forEach(b=>b.classList.toggle("on",b.dataset.m===n.value));
    d.querySelector("#tA i").classList.toggle("on",st.alarm);add.disabled=!n.value.trim()};
  n.oninput=paint;d.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{n.value=b.dataset.m;st.kind=kindOf(b.dataset.m);paint()});
  d.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{st.kind=b.dataset.k;paint()});
  d.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{st.rep=b.dataset.r;paint()});
  d.querySelector("#tA").onclick=()=>{st.alarm=!st.alarm;paint()};
  d.querySelector("#tX").onclick=()=>d.remove();
  add.onclick=()=>{const s=CS();s.ctasks=s.ctasks||[];s.ctasks.push({id:"c"+Date.now(),n:n.value.trim(),kind:st.kind,time:d.querySelector("#tT").value,rep:st.rep,alarm:st.alarm&&!!d.querySelector("#tT").value,day:todayKey()});CSsave(s);d.remove();toast("처치를 추가했어요");journey()};
  paint()}

/* ---------- J5 진료 메모 ---------- */
function memo(){const s=CS();const q=s.q||[];const done=s.qdone||[];
  app.innerHTML=`${backNav("진료 메모")}
  <section class="hero"><h1 class="h1">다음 진료 때 물어볼 것</h1><p class="body">생각날 때 적어 두면 진료실에서 잊지 않아요.</p></section>
  <div class="card"><form class="jadd" id="qF"><label class="sr" for="qI">질문</label><input class="inp" id="qI" maxlength="60" placeholder="물어볼 것을 적어요"><button class="btn btn-p sm" id="qB" disabled>추가</button></form>
    ${q.length?`<ul class="jql">${q.map((x,i)=>`<li><button class="ck0" aria-label="물어봤어요" onclick="JR.asked(${i})"></button><span>${esc(x)}</span><button class="tlink del" onclick="JR.delQ(${i})">삭제</button></li>`).join("")}</ul>`:`<p class="cap" style="margin-top:12px">아직 적어 둔 질문이 없어요.</p>`}</div>
  <div class="card"><h2 class="h3">이식 단계에서 자주 묻는 질문</h2><p class="cap" style="margin-top:4px">누르면 위 목록에 들어가요.</p>
    <div class="chips" style="margin-top:12px">${FAQ.map(f=>`<button class="fchip ck ${q.includes(f)?"on":""}" data-f="${esc(f)}">${f}</button>`).join("")}</div></div>
  ${done.length?`<div class="card"><h2 class="h3">물어본 질문</h2><ul class="jql done">${done.map((x,i)=>`<li><span class="ck1" aria-hidden="true">${IC.check}</span><span>${esc(x)}</span><button class="tlink del" onclick="JR.undo(${i})">되돌리기</button></li>`).join("")}</ul></div>`:""}`;
  const I=$("#qI"),B=$("#qB");I.oninput=()=>B.disabled=!I.value.trim();
  $("#qF").onsubmit=e=>{e.preventDefault();const v=I.value.trim();if(!v)return;const s=CS();if(!s.q.includes(v))s.q.push(v);CSsave(s);toast("질문을 적었어요");memo()};
  document.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{const s=CS();const f=b.dataset.f;if(s.q.includes(f)){s.q=s.q.filter(x=>x!==f)}else s.q.push(f);CSsave(s);memo()})}
function delQ(i){const s=CS();s.q.splice(i,1);CSsave(s);memo()}
function asked(i){const s=CS();const [x]=s.q.splice(i,1);s.qdone=s.qdone||[];s.qdone.unshift(x);CSsave(s);toast("물어본 질문으로 옮겼어요");memo()}
function undo(i){const s=CS();const [x]=s.qdone.splice(i,1);s.q.push(x);CSsave(s);memo()}

/* ---------- J6 병원 일정 ---------- */
let SEL=null;
function sched(){if(!SEL)SEL=new Date(TODAY);const k=dk(SEL);const day=scheds().filter(x=>x.d===k);const up=scheds().filter(x=>kd(x.d)>=TODAY);
  app.innerHTML=`${backNav("병원 일정")}
  <section class="hero"><h1 class="h1">${TODAY.getMonth()+1}월 이번 주</h1></section>
  <div class="card">${weekStrip(SEL,true)}
    <h2 class="h3" style="margin-top:16px">${md(SEL)}</h2>
    ${day.length?`<div class="jsch">${day.map(schRow).join("")}</div>`:`<p class="cap" style="margin-top:8px">이날은 일정이 없어요.</p>`}</div>
  <div class="card"><h2 class="h3">다가오는 일정</h2><div class="jsch">${up.map(schRow).join("")}</div></div>
  <div class="btns2 stick"><button class="btn btn-p" onclick="JR.addSched()">일정 추가</button></div>`}
function pick(k){SEL=kd(k);sched()}
function addSched(){const d=X().sheet(`<h2 class="h2">일정 추가</h2>
  <label class="fld"><span class="lb">무슨 일정인가요</span><input class="inp" id="sT" maxlength="20" placeholder="예: 초음파 검사"></label>
  <label class="fld"><span class="lb">날짜</span><input class="inp" id="sD" type="date" value="${(SEL||TODAY).toISOString().slice(0,10)}"></label>
  <label class="fld"><span class="lb">시간</span><input class="inp" id="sH" type="time"></label>
  <div class="btns2 col"><button class="btn btn-p" id="sAdd" disabled>추가</button><button class="btn btn-s" id="sX">닫기</button></div>`,"일정 추가");
  const t=d.querySelector("#sT"),a=d.querySelector("#sAdd"),dd=d.querySelector("#sD");const upd=()=>a.disabled=!t.value.trim()||!dd.value;t.oninput=upd;dd.oninput=upd;
  d.querySelector("#sX").onclick=()=>d.remove();
  a.onclick=()=>{const [y,m,da]=dd.value.split("-").map(Number);const s=CS();s.sched=s.sched||[];s.sched.push({id:"s"+Date.now(),d:`${y}-${m}-${da}`,time:d.querySelector("#sH").value,t:t.value.trim(),p:"직접 적은 일정"});CSsave(s);d.remove();SEL=new Date(y,m-1,da);toast("일정을 추가했어요");sched()}}

/* ---------- R4 진료 내용 정리 ---------- */
const TERMS={"hCG":"임신하면 나오는 호르몬이에요. 피검사로 이 숫자를 재서 임신인지 봐요.","베타":"hCG 피검사를 줄여 부르는 말이에요.","프로게스테론":"자궁 안쪽을 두껍고 폭신하게 유지해 주는 호르몬이에요.","황체호르몬":"프로게스테론과 같은 말이에요.","에스트라디올":"자궁 안쪽을 자라게 하는 여성 호르몬이에요.","질정":"질 안에 넣는 약이에요.","착상":"배아가 자궁 벽에 자리를 잡는 일이에요.","배반포":"수정 뒤 5~6일쯤 자란 배아예요.","내막":"자궁 안쪽 벽이에요. 배아가 붙는 자리예요.","동결":"남은 배아를 얼려 두는 일이에요.","FET":"얼려 둔 배아를 녹여 이식하는 시술이에요."};
const SAMPLE="이식은 잘 됐어요. 배반포 1개 넣었고 등급 좋습니다. 질정은 아침 저녁 계속 넣으시고 에스트라디올도 그대로 드세요. 금요일 아침에 피검사로 hCG 확인할게요. 출혈이 조금 있는 건 괜찮은데 생리처럼 많으면 바로 연락 주세요. 무리한 운동은 피검사 전까지 쉬세요.";
function summarize(t){const ss=t.replace(/\s+/g," ").split(/(?<=[.?!요다])\s+/).map(x=>x.trim()).filter(Boolean);
  const todo=[],when=[],info=[];ss.forEach(x=>{if(/(월|화|수|목|금|토|일)요일|\d+일|내일|다음 주|아침에|오전|오후/.test(x)&&/검사|진료|오세요|확인/.test(x))when.push(x);else if(/(하세요|드세요|넣으세요|주세요|쉬세요|마세요|피하세요|계속)/.test(x))todo.push(x);else info.push(x)});
  const terms=Object.keys(TERMS).filter(k=>t.includes(k));return {todo,when,info,terms}}
function recap(res){const s=CS();const last=(s.recaps||[])[0];
  app.innerHTML=`${backNav("진료 내용 정리")}
  <section class="hero"><h1 class="h1">진료 때 들은 말을 정리해요</h1><p class="body">기억나는 대로 적으면 할 일 · 일정 · 설명으로 나누고 어려운 말을 풀어 드려요.</p></section>
  <div class="card"><label class="lb" for="rT">들은 말</label><textarea class="ta" id="rT" rows="6" maxlength="600" placeholder="선생님이 한 말을 적어요">${res?esc(res.src):""}</textarea>
    <div class="btns2 row"><button class="btn btn-s" id="rEx">예시로 채우기</button><button class="btn btn-p" id="rGo" disabled>정리하기</button></div></div>
  ${res?resultHTML(res):last&&!res?`<button class="card jrow" onclick="JR.recapLast()"><span class="tx"><b>지난 정리 보기</b><span class="cap">${esc(last.src.slice(0,30))}…</span></span><span class="chev" aria-hidden="true">›</span></button>`:""}`;
  const T=$("#rT"),G=$("#rGo");const upd=()=>G.disabled=!T.value.trim();T.oninput=upd;upd();
  $("#rEx").onclick=()=>{T.value=SAMPLE;upd()};
  G.onclick=()=>{const src=T.value.trim();const r={src,...summarize(src),at:Date.now()};const s=CS();s.recaps=[r].concat(s.recaps||[]).slice(0,5);CSsave(s);recap(r);setTimeout(()=>document.getElementById("rRes")?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}),30)}}
function resultHTML(r){const sec=(t,a)=>a.length?`<div class="jinfo"><h3 class="h3">${t}</h3><ul>${a.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:"";
  return `<div class="card" id="rRes"><h2 class="h3">내가 적은 말</h2><p class="body jsrc">${esc(r.src)}</p></div>
  <div class="card"><h2 class="h3">정리한 내용</h2>${sec("해야 할 일",r.todo)}${sec("다음 일정",r.when)}${sec("들은 설명",r.info)}
    ${r.todo.length?`<button class="btn btn-s" style="margin-top:16px" onclick="JR.toQ()">궁금한 점을 진료 메모에 적기</button>`:""}</div>
  ${r.terms.length?`<div class="card"><h2 class="h3">어려운 용어</h2><dl class="jterm">${r.terms.map(k=>`<dt>${k}</dt><dd>${TERMS[k]}</dd>`).join("")}</dl></div>`:""}`}
function patchResult(){const hero=document.querySelector("#app .hero");if(!hero||document.querySelector(".jrecap"))return;
  hero.querySelector(".badges")?.remove();
  hero.insertAdjacentHTML("afterend",`<button class="card jrow jrecap" onclick="go('recap')"><span class="tx"><b>진료 내용 정리하기</b><span class="cap">들은 말을 적으면 쉬운 말로 나눠 드려요</span></span><span class="chev" aria-hidden="true">›</span></button>`)}

window.JR={journey,toggle,step,addTask,memo,delQ,asked,undo,sched,pick,addSched,recap,patchResult,recapLast:()=>recap(CS().recaps[0]),toQ:()=>go("memo")};
})();
