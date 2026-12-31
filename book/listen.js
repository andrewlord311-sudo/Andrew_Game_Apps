(()=>{const T=window.TUNE,$=s=>document.querySelector(s),all=[...T.notes[""],...T.notes["-duet"]],C=getComputedStyle(document.body).getPropertyValue("--c").trim();
const black=m=>[1,3,6,8,10].includes(m%12);let lo=Math.min(...all.map(n=>n[2])),hi=Math.max(...all.map(n=>n[2]));lo-=lo%12;hi+=11-hi%12;
const W=30;let x=0,white="",top="";for(let m=lo;m<=hi;m++){if(black(m))top+=`<rect data-m="${m}" data-f="#1d1a17" x="${x-9}" y="1" width="18" height="78" rx="3" fill="#1d1a17"/>`;else{white+=`<rect data-m="${m}" data-f="#fff" x="${x}" y="1" width="${W}" height="126" rx="4" fill="#fff" stroke="#1d1a17" stroke-width="1.5"/>`;x+=W}}
$("#keys").innerHTML=`<svg viewBox="-1 0 ${x+2} 128" role="img" aria-label="Piano keys, lighting up as the tune plays">${white}${top}</svg>`;
const pal=pose=>{$("#pal").innerHTML=MASCOTS[T.who]({pose})};pal("wave");
const keys=[...document.querySelectorAll("[data-m]")],audio=new Audio(),btns=[...document.querySelectorAll(".big")],label=btns.map(b=>b.innerHTML);let cur=null;
function reset(){cur=null;audio.pause();btns.forEach((b,i)=>b.innerHTML=label[i]);keys.forEach(k=>k.setAttribute("fill",k.dataset.f));pal("wave")}
function tick(){if(cur===null)return;const t=audio.currentTime,on={};for(const[a,z,m,g]of T.notes[cur])if(t>=a&&t<z&&!on[m])on[m]=g?"#b9b2a7":C;
 keys.forEach(k=>k.setAttribute("fill",on[k.dataset.m]||k.dataset.f));requestAnimationFrame(tick)}
btns.forEach(b=>b.onclick=()=>{const v=b.dataset.v,stop=cur===v;reset();if(stop)return;cur=v;audio.src=`/book/audio/${T.slug}${v}.mp3`;audio.playbackRate=audio.defaultPlaybackRate=$("#slow").checked?.7:1;
 audio.play().then(()=>{b.innerHTML="&#9632; Stop";pal("cheer");tick()}).catch(reset)});
$("#slow").onchange=e=>{audio.playbackRate=audio.defaultPlaybackRate=e.target.checked?.7:1};audio.onended=reset})();
