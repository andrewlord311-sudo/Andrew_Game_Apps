// sheet.mjs <slug> <w> <h> stop:stages,... -> one shot per stage + a slip per stop
import { silent } from './silent.mjs';
import { createRequire } from 'module';import { homedir } from 'os';import {execSync} from 'child_process';
const {webkit}=createRequire(homedir()+'/Projects/family-reel/package.json')('playwright');
const [slug,w,h,spec,mode]=process.argv.slice(2);const b=await webkit.launch();const jobs=[];
for(const s of spec.split(',')){const [st,n]=s.split(':');for(let i=1;i<=+n;i++)jobs.push([st,i]);}
const D=process.env.SHEET||'/tmp/mathsheet';execSync(`rm -f ${D}/*.png; mkdir -p ${D}`);const files=[];const run=async([st,sg],i)=>{const c=await b.newContext({viewport:{width:+w,height:+h}});const p=(await silent(c),await c.newPage());p.on('pageerror',e=>console.log(st,sg,'ERR',e.message));
await p.goto(`http://localhost:8791/maths/games/${slug}/?stop=${st}&stage=${sg}`);await p.waitForTimeout(700);
try{await p.evaluate(()=>HARBOUR_TEST.start());await p.waitForTimeout(400);await p.evaluate(()=>HARBOUR_TEST.skip());await p.waitForTimeout(600);
await Promise.race([p.evaluate(()=>HARBOUR_TEST.ready()),p.waitForTimeout(6000)]);if(mode=='slip'){p.evaluate(()=>HARBOUR_TEST.answerWrong()).catch(()=>{});await p.waitForTimeout(4500);}else await p.waitForTimeout(900);}catch(e){console.log(st,sg,e.message.slice(0,100))}
const f=`${D}/sh_${String(i).padStart(2,'0')}.png`;await p.screenshot({path:f});files[i]=f;console.log(st,sg,JSON.stringify(await p.evaluate(()=>HARBOUR_TEST.question()).catch(()=>0))?.slice(0,150));await c.close();};
for(let k=0;k<jobs.length;k+=10)await Promise.all(jobs.slice(k,k+10).map((j,x)=>run(j,k+x)));await b.close();
const cols=+w>+h?4:7;execSync(`ffmpeg -v error -y -pattern_type glob -i '${D}/sh_*.png' -vf "scale=${+w>+h?420:220}:-1,tile=${cols}x${Math.ceil(jobs.length/cols)}:padding=6" -frames:v 1 ${D}/sheet.png`);
