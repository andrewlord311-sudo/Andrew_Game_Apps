// The storyboard frames for the first Tenpenny Harbour Short. node storyboard.mjs <output folder>
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url'; import { open, serve } from '../../projects/hello-world/tools/lib.mjs';
const HERE = path.dirname(fileURLToPath(import.meta.url)), out = process.argv[2], { url, close } = await serve(); fs.mkdirSync(out, { recursive: true });
const html = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="${url}/music/fonts.css"><link rel="stylesheet" href="${url}/maths/kit/harbour.css"><style>
@font-face{font-family:F;src:url(${url}/music/fonts/fredoka-one.woff2)}html,body{margin:0;overflow:visible!important;height:auto!important;position:static!important}
.f{position:relative;width:1080px;height:1920px;overflow:hidden;color:#2b2250;font:400 100px/1.12 F;text-align:center;background:linear-gradient(#8fd3f4,#fdeec0 58%)}
.f>*{position:absolute}.sea{left:0;right:0;bottom:0;height:640px;background:#4fb6cf;border-top:9px solid #2b2250}.sea:after{content:"";position:absolute;left:0;right:0;top:90px;height:14px;background:repeating-linear-gradient(90deg,#bfeaf2 0 120px,transparent 120px 260px)}
.t{left:40px;right:40px}.o{color:#b93f04}.q{font-family:Quicksand;font-weight:700}
.boat{left:30px;width:1020px;top:720px}.boat .s{position:absolute}.boat svg{display:block;width:100%;height:auto}.b{position:absolute}
.pill{left:60px;right:60px;border-radius:80px;color:#fff;padding:24px 0}.ring{left:290px;top:400px;width:500px;height:500px;box-sizing:border-box;border-radius:50%;background:#fffdf7;border:16px solid #2b2250;font-size:330px;line-height:460px}.ring:before{content:"";position:absolute;inset:14px;border-radius:50%;background:conic-gradient(transparent 0 35%,#ff9a4d 35%);-webkit-mask:radial-gradient(closest-side,transparent 86%,#000 87%);mask:radial-gradient(closest-side,transparent 86%,#000 87%)}
.b rect[fill="#ffb0c8"]{display:none}.who svg{width:100%;height:100%;overflow:visible}.card{background:#fffdf7;border:9px solid #2b2250;border-radius:46px}</style>
<script src="${url}/music/mascots.js"></script><script src="${url}/maths/kit/characters.js"></script><script src="${url}/maths/kit/scene.js"></script><script src="${url}/maths/kit/props.js"></script><body><script>
const H=HARBOUR,at=(x,y,w,h,s,c='')=>'<div class="who '+c+'" style="left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px">'+s+'</div>',t=(y,z,s,c='')=>'<div class="t '+c+'" style="top:'+y+'px;font-size:'+z+'px">'+s+'</div>';
const boat=(top,looks,quilt,extra='')=>{const a=H.boat({colour:'#e8503f'});return '<div class="boat" style="top:'+top+'px">'+a.svg+looks.map((l,i)=>l?'<div class="s" style="left:'+a.seats[i].x+'%;top:'+a.seats[i].y+'%;width:'+a.seats[i].w+'%;height:'+a.seats[i].h+'%">'+H.bob({look:l})+'</div>':'').join('')+(quilt?'<div class="b" style="left:'+262/6.8+'%;top:'+(quilt===1?204/4.4:-30)+'%;width:'+316/6.8+'%;transform:rotate('+(quilt===1?0:-9)+'deg)">'+H.props.blanket({w:316,h:138,lumps:2,state:'still'})+'</div>':'')+extra+'</div>'};
const rep=(l,n,m,k=10)=>Array.from({length:k},(_,i)=>i<n?l:m),mel=(p,m=.5)=>MASCOTS.melody({pose:p,mouth:m}),bar=(p,m=.5)=>MASCOTS.barnaby({pose:p,mouth:m});
const map='<img src="${url}/maths/pictures/harbour_1200x630.jpg" style="display:block;height:100%;margin-left:';
const F=[
 '<div class="sea"></div>'+t(170,132,'Who’s hiding?','o')+t(350,76,'Ten Bobs are on the boat')+boat(760,rep('happy',10)),
 '<div class="sea"></div>'+t(150,92,'How many are')+t(270,100,'under the blanket?','o')+boat(760,rep('ahead',7,null),1),
 '<div class="sea"></div>'+t(190,120,'Have a guess!')+'<div class="ring">?</div>'+boat(960,rep('right',7,null),1),
 '<div class="sea"></div>'+t(130,190,'THREE!','o')+t(370,96,'7 and 3 make 10')+boat(860,rep('happy',7,'wow'),2),
 t(170,112,'Who will you')+t(300,132,'meet next?','o')+'<div class="card" style="left:50px;width:962px;top:560px;height:700px;overflow:hidden">'+map+'-150px"></div>'+t(1340,88,'12 little maths games')+at(120,1500,250,300,H.who.dollop({pose:'happy'}))+at(415,1500,250,300,H.who.twill({pose:'happy'}))+at(710,1500,250,300,H.who.fettle({pose:'happy'})),
 t(170,104,'Tenpenny Harbour')+t(315,58,'Free to play. No sign-up.','q')+'<div class="card" style="left:90px;width:882px;top:430px;height:480px;overflow:hidden">'+map+'-20px"></div>'+'<div class="pill q" style="top:985px;left:40px;right:40px;background:#2b2250;font-size:58px">melodyandbarnaby.com/maths</div><div class="pill" style="top:1150px;left:130px;right:130px;background:#c8102e;font-size:76px">Subscribe for more</div>'+at(190,1350,330,400,mel('wave'))+at(570,1350,330,400,bar('waveL'))];
document.body.innerHTML=F.map((f,i)=>'<div class="f" id="f'+(i+1)+'">'+f+'</div>').join('');</script>`;
fs.writeFileSync(HERE + '/_f.html', html); const p = await open('chromium', 1080, 1920); await p.page.goto(url + '/channel/shorts/harbour-blanket-short/_f.html'); await p.page.waitForTimeout(1500);
for (let i = 1; i <= 6; i++) await p.page.locator('#f' + i).screenshot({ path: `${out}/${i}.png`, animations: 'disabled' }); console.log(p.faults.join('\n') || 'no faults'); await p.browser.close(); close(); fs.unlinkSync(HERE + '/_f.html');
