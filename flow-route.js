/* ===== 여정 · 리포트 라우터: garden.js 라우터 위에 얹는다 ===== */
(function(){
const _prev = route;
removeEventListener("hashchange", route);
const OWN = {
  "today": ["today", () => FX.J.journey()], "yard": ["today", () => FX.J.journey()],
  "manage": [null, () => FX.J.manage()], "sched": [null, () => FX.J.manage()],
  "snap": [null, () => FX.J.snap()], "snap-read": [null, () => FX.J.snapRead()],
  "visit": [null, () => FX.J.visit()], "memo": [null, () => FX.J.memo()], "qcards": [null, () => FX.J.qcards()],
  "result": ["result", () => FX.R.record()], "reports": ["result", () => FX.R.record()],
  "result-docs": ["result", () => FX.R.docs()], "result-talk": ["result", () => FX.R.talk()],
  "rec": [null, () => FX.R.rec()], "recap": [null, () => FX.R.recap()], "pdf": [null, () => FX.R.pdf()]
};
route = function(){
  const h = decodeURIComponent(location.hash.slice(1));
  const own = OWN[h] || (h.startsWith("rd-") ? ["result", () => FX.R.rd(h.slice(3))] : null);
  document.querySelectorAll(".pdfshow").forEach(d => d.remove());
  if(!own){ document.body.classList.remove("fx-on"); return _prev(); }
  _prev(); // 이전 화면의 애니메이션 · 상태를 정리하게 한 번 거친다
  document.querySelectorAll(".dim").forEach(d => d.remove());
  document.body.classList.remove("gmode");
  document.body.classList.add("pg-new");
  FX.unwake();
  tabbar(own[0]);
  own[1]();
  scrollTo(0, 0);
};
addEventListener("hashchange", route);
route();
})();
