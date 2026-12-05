/* Chế độ thử: chơi được trên máy tính/điện thoại mà KHÔNG cần khối thật.
   Bật bằng ?demo trên địa chỉ trang, hoặc đặt window.DEMO=true trước khi nạp script. Dùng đúng bộ nhận diện thật:
   mỗi "khối ảo" tạo ra 3 điểm chạm giả có đúng chữ ký của khối, kéo khối ảo = di chuyển 3 điểm đó. */
if(window.DEMO||/[?&]demo\b/.test(location.search)){
 const SIG={circle:[50,90,120],square:[100,105,140],star:[70,75,95],triangle:[60,110,140]};
 samples={};for(const t in SIG)samples[t]=[{n:3,d:SIG[t]}];
 save=()=>{};                                                   /* không ghi dữ liệu thử đè lên dữ liệu học khối thật */
 const tri=t=>{const [a,b,c]=SIG[t],x=(b*b+c*c-a*a)/(2*c),y=Math.sqrt(Math.max(0,b*b-x*x)),mx=(c+x)/3,my=y/3;return [[0,0],[c,0],[x,y]].map(([px,py])=>[px-mx,py-my])};
 const dock=document.createElement("div");dock.id="vdock";
 dock.innerHTML=Object.keys(SHAPES).map(t=>`<button data-t="${t}" aria-label="Khối ${SHAPES[t].name}">${svg(t)}</button>`).join("");
 document.body.appendChild(dock);
 const pucks=new Map();let nid=9000;
 const put=p=>{p.el.style.left=p.x+"px";p.el.style.top=p.y+"px"};
 const sync=p=>{p.ids.forEach((id,i)=>pts.set(id,{x:p.x+p.off[i][0],y:p.y+p.off[i][1]}));sched()};
 function drop(t){const p=pucks.get(t);if(!p)return;p.ids.forEach(id=>pts.delete(id));p.el.remove();pucks.delete(t);dock.querySelector(`[data-t="${t}"]`).classList.remove("on");sched()}
 function toggle(t){
  if(pucks.has(t)){drop(t);return}
  const r=board.getBoundingClientRect(),i=Object.keys(SHAPES).indexOf(t),el=document.createElement("div");
  el.className="vpuck";el.innerHTML=svg(t);document.body.appendChild(el);
  const p={el,x:r.left+r.width*(.25+.17*i),y:r.top+r.height*.5,off:tri(t),ids:[nid++,nid++,nid++]};
  pucks.set(t,p);put(p);sync(p);
  el.addEventListener("pointerdown",e=>{
   e.stopPropagation();el.setPointerCapture(e.pointerId);const ox=p.x-e.clientX,oy=p.y-e.clientY;
   el.onpointermove=m=>{p.x=m.clientX+ox;p.y=m.clientY+oy;put(p);sync(p)};
   el.onpointerup=el.onpointercancel=()=>{el.onpointermove=el.onpointerup=el.onpointercancel=null};
  });
 }
 dock.addEventListener("pointerdown",e=>{e.stopPropagation();const b=e.target.closest("[data-t]");if(!b)return;toggle(b.dataset.t);b.classList.toggle("on",pucks.has(b.dataset.t))});
 const setMode0=setMode;setMode=function(m){[...pucks.keys()].forEach(drop);setMode0(m)};   /* đổi trò thì thu hết khối ảo */
}
