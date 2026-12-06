/* 솔리드 UI 아이콘 하나로(사용자 요청 2026-12-06: 아이콘 자리는 모두 지금 스타일로).
   토스 DS처럼 물건은 둥근 면, 화살표 · 체크 · 닫기 같은 기호는 굵은 둥근 선. currentColor 한 색.
   class="si" 라서 index.html 의 svg 숨김 규칙에서 빠진다. */
(function(){
const L=d=>`<path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const S={
back:L("M15 19 8 12l7-7"),
chev:L("m9 6 6 6-6 6"),
next:L("M5 12h14m-6-6 6 6-6 6"),
x:L("M6 6l12 12M18 6 6 18"),
plus:L("M12 5v14M5 12h14"),
check:L("m5 12.5 4.5 4.5L19 7.5"),
more:'<circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/>',
pen:'<path d="M16.3 3.3a2.4 2.4 0 0 1 3.4 0l1 1a2.4 2.4 0 0 1 0 3.4L9.4 19a2 2 0 0 1-1 .5l-4.2.9a.8.8 0 0 1-1-1l.9-4.2a2 2 0 0 1 .5-1z"/>',
cam:'<path fill-rule="evenodd" d="M9.2 4h5.6a1.5 1.5 0 0 1 1.3.8L17 6.5h2A2.5 2.5 0 0 1 21.5 9v9a2.5 2.5 0 0 1-2.5 2.5H5A2.5 2.5 0 0 1 2.5 18V9A2.5 2.5 0 0 1 5 6.5h2l.9-1.7A1.5 1.5 0 0 1 9.2 4zM12 9.5a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6z"/>',
cards:'<rect x="3.5" y="7" width="13" height="14" rx="2.5"/><path d="M8 3.5h10a2.5 2.5 0 0 1 2.5 2.5v11.5a1 1 0 0 1-2 0V6a.5.5 0 0 0-.5-.5H8a1 1 0 0 1 0-2z"/>',
doc:'<path fill-rule="evenodd" d="M6.5 2.5h7.2c.5 0 1 .2 1.4.6l4.3 4.3c.4.4.6.9.6 1.4V19a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 19V5a2.5 2.5 0 0 1 2.5-2.5zM9 11.5a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2zm0 4a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2z"/>',
file:'<path fill-rule="evenodd" d="M6.5 2.5h7.2c.5 0 1 .2 1.4.6l4.3 4.3c.4.4.6.9.6 1.4V19a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 19V5a2.5 2.5 0 0 1 2.5-2.5zM9 13a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2z"/>',
lock:'<path fill-rule="evenodd" d="M12 2.5A4.5 4.5 0 0 0 7.5 7v2.5H7A2.5 2.5 0 0 0 4.5 12v7A2.5 2.5 0 0 0 7 21.5h10a2.5 2.5 0 0 0 2.5-2.5v-7A2.5 2.5 0 0 0 17 9.5h-.5V7A4.5 4.5 0 0 0 12 2.5zm2.5 7V7a2.5 2.5 0 0 0-5 0v2.5z"/>',
mic:'<rect x="8.5" y="2.5" width="7" height="12" rx="3.5"/><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18.5V21"/>',
person:'<circle cx="12" cy="7.5" r="4.5"/><path d="M3.5 19.5c.8-3.7 4.3-6 8.5-6s7.7 2.3 8.5 6a1.3 1.3 0 0 1-1.3 1.5H4.8a1.3 1.3 0 0 1-1.3-1.5z"/>',
spark:'<path d="M12 2.5c.4 0 .7.3.8.7l1 4.1a3 3 0 0 0 2.2 2.2l4.1 1c.4.1.7.4.7.8s-.3.7-.7.8l-4.1 1a3 3 0 0 0-2.2 2.2l-1 4.1c-.1.4-.4.7-.8.7s-.7-.3-.8-.7l-1-4.1a3 3 0 0 0-2.2-2.2l-4.1-1a.8.8 0 0 1 0-1.6l4.1-1a3 3 0 0 0 2.2-2.2l1-4.1c.1-.4.4-.7.8-.7z"/>',
cloud:'<path d="M7 19.5a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 9.6a5 5 0 0 1-.5 9.9z"/>',
share:'<path d="M12 2.5a1 1 0 0 1 .7.3l3.5 3.5a1 1 0 0 1-1.4 1.4L13 5.9V14a1 1 0 1 1-2 0V5.9L9.2 7.7a1 1 0 0 1-1.4-1.4l3.5-3.5a1 1 0 0 1 .7-.3z"/><path d="M6 10h2v2H6v7h12v-7h-2v-2h2a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z"/>',
link:L("M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"),
quiet:'<path d="M3.3 2.3a1 1 0 0 0-1.4 1.4l18 18a1 1 0 0 0 1.4-1.4l-2.6-2.6c1.5-1.2 2.7-2.7 3.4-4.3a1.1 1.1 0 0 0 0-.8C20.4 8 16.5 5 12 5c-1.5 0-3 .3-4.3.9zm6.9 6.9 4.6 4.6a3.5 3.5 0 0 0-4.6-4.6z"/><path d="M5 7.8 8.6 11.4a3.5 3.5 0 0 0 4 4l2.8 2.8c-1.1.5-2.2.8-3.4.8-4.5 0-8.4-3-10.1-6.6a1.1 1.1 0 0 1 0-.8C2.6 10.2 3.7 8.9 5 7.8z"/>',
phone:'<path fill-rule="evenodd" d="M8 1.5h8A2.5 2.5 0 0 1 18.5 4v16a2.5 2.5 0 0 1-2.5 2.5H8A2.5 2.5 0 0 1 5.5 20V4A2.5 2.5 0 0 1 8 1.5zm2.5 17a1 1 0 1 0 0 2h3a1 1 0 1 0 0-2z"/>',
mail:'<path d="M2.5 7.2V17a2.5 2.5 0 0 0 2.5 2.5h14a2.5 2.5 0 0 0 2.5-2.5V7.2l-8.7 5.6a1.5 1.5 0 0 1-1.6 0z"/><path d="M5 4.5h14a2.5 2.5 0 0 1 2.3 1.5L12 12 2.7 6A2.5 2.5 0 0 1 5 4.5z"/>',
puzzle:'<path d="M10 3a2.5 2.5 0 0 1 2.5 2.5V6H16a2 2 0 0 1 2 2v3.5h.5a2.5 2.5 0 0 1 0 5H18V20a2 2 0 0 1-2 2h-3.5v-.5a2.5 2.5 0 0 0-5 0v.5H5a2 2 0 0 1-2-2v-3.5h.5a2.5 2.5 0 0 0 0-5H3V8a2 2 0 0 1 2-2h2.5v-.5A2.5 2.5 0 0 1 10 3z"/>',
group:'<circle cx="9" cy="8" r="3.8"/><path d="M2 19c.6-3.3 3.5-5.5 7-5.5s6.4 2.2 7 5.5a1.2 1.2 0 0 1-1.2 1.5H3.2A1.2 1.2 0 0 1 2 19z"/><circle cx="17" cy="9" r="3"/><path d="M17.5 13.5c2.4.2 4.2 1.9 4.5 4.3a1.1 1.1 0 0 1-1.1 1.2h-3.1c-.2-2-1-3.9-2.4-5.3.7-.1 1.4-.2 2.1-.2z"/>',
drop:'<path d="M12 2.8c3.6 4.4 6.5 8 6.5 11.7a6.5 6.5 0 0 1-13 0c0-3.7 2.9-7.3 6.5-11.7z"/>'};
window.SOL=S;
/* 날씨 아이콘(사용자 요청 2026-12-06: 날씨는 일러스트 말고 아이콘). 같은 면 스타일, 구름은 회색 · 해·비·번개만 색 */
const CL='M7 19.5a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 9.6a5 5 0 0 1-.5 9.9z',CU='<g transform="translate(1.2 -3) scale(.9)"><path fill="#B0B8C1" d="'+CL+'"/></g>';
const W={sun:'<g fill="#FF9F0A" color="#FF9F0A"><circle cx="12" cy="12" r="5"/><path stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M12 2v1.5M12 20.5V22M2 12h1.5M20.5 12H22M4.9 4.9 6 6M18 18l1.1 1.1M4.9 19.1 6 18M18 6l1.1-1.1"/></g>',
cloud:'<circle cx="8.5" cy="8" r="4.5" fill="#FF9F0A"/><g transform="translate(2 2) scale(.9)"><path fill="#B0B8C1" d="'+CL+'"/></g>',
gray:'<path fill="#8B95A1" d="'+CL+'"/>',
rain:CU+'<path fill="none" stroke="#3182F6" stroke-width="2.2" stroke-linecap="round" d="M8.5 18.5v2.5M12.5 18.5v3.5M16.5 18.5v2.5"/>',
storm:CU+'<path fill="#FFC342" d="M13 15.5 9.6 20.2h2.7l-1 3.3 4.2-5.1h-2.7l1-2.9z"/>',
snow:CU+'<g fill="#74C0FC"><circle cx="8.5" cy="20" r="1.4"/><circle cx="12.5" cy="22" r="1.4"/><circle cx="16.5" cy="20" r="1.4"/></g>'};
window.WICON=k=>W[k]?`<svg class="si wico" viewBox="0 0 24 24" aria-hidden="true">${W[k]}</svg>`:"";

window.sol=(k,w)=>S[k]?`<svg class="si" width="${w||24}" height="${w||24}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${S[k]}</svg>`:"";
})();
