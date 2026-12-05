/* Danh sách trò chơi (MODES) và chuyển chế độ */
/* mỗi trò chơi nạp lỗi thì chỉ mất riêng trò đó, màn hình chính vẫn hiện (typeof không báo lỗi khi biến chưa tồn tại) */
const MODES={};
[["free","Chơi tự do",typeof gFree!=="undefined"?gFree:null],["find","Tìm hình",typeof gFind!=="undefined"?gFind:null],["pic","Ghép tranh",typeof gPic!=="undefined"?gPic:null],
 ["mem","Nhớ chuỗi",typeof gMem!=="undefined"?gMem:null],["saf","Tiggly Safari",typeof gSaf!=="undefined"?gSaf:null],["count","Đếm số",typeof gCount!=="undefined"?gCount:null],
 ["pat","Tìm quy luật",typeof gPat!=="undefined"?gPat:null],["riddle","Câu đố hình",typeof gRiddle!=="undefined"?gRiddle:null],["bal","Bóng bay",typeof gBalloon!=="undefined"?gBalloon:null],
 ["draw","Tạo nhân vật",typeof gDraw!=="undefined"?gDraw:null]
].forEach(([k,n,g])=>{if(g)MODES[k]=[n,g];else (window._missing=window._missing||[]).push(n)});
if(window._missing)showErr("Không nạp được trò: "+window._missing.join(", ")+"\nFile JS của trò đó bị lỗi cú pháp hoặc thiếu. Mở Console (F12) để xem dòng lỗi.");
function setMode(m){
 clearAllTimers();
 tipEl.hidden=true;galEl.hidden=true;mode=m;G=MODES[m][1];board.dataset.mode=m;setScene(SCENE_OF[m]||"meadow");calib=null;buildCals();clearTg();
 board.querySelectorAll(".s").forEach(e=>e.remove());announced.clear();pending.clear();gone.clear();liveEls.clear();
 keepEl.checked=m==="free";hudSet("");hint.style.display=m==="free"&&!pts.size?"grid":"none";
 document.querySelectorAll("#games button").forEach(b=>b.classList.toggle("on",b.dataset.m===m));
 if(G.start)G.start();
}
for(const m in MODES){const b=document.createElement("button");b.textContent=MODES[m][0];b.dataset.m=m;b.onclick=()=>setMode(m);document.getElementById("games").appendChild(b)}
if(MODES.free)setMode("free");

