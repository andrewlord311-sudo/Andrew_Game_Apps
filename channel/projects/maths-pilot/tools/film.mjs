// film.mjs <slug> <stop:stage[:task][@WxH]> ...   films WATCH ME for each task (all at once, one browser), then plays the
// practice turn and checks that the round follows. One sheet per task: /tmp/film/<slug>-<stop>-<stage>[-<task>]-<w>.png
// <slug> all: every task of the game (LIST=1 only names them). NEXT is the question in the sheet's last picture.
// FAIL lines: page errors, a show that got stuck, a practice that did not lead to the round.
import { silent } from './silent.mjs';
import { createRequire } from 'module';import { homedir } from 'os';import { execSync } from 'child_process';
const {webkit}=createRequire(homedir()+'/Projects/family-reel/package.json')('playwright');
const [slug,...specs]=process.argv.slice(2);const STEP=+process.env.STEP||1400,b=await webkit.launch();
async function one(spec){const [task,size='1024x768']=spec.split('@'),[st,sg,name='']=task.split(':'),[w,h]=size.split('x').map(Number);
 const D=`/tmp/film/${slug}-${st}-${sg}${name&&'-'+name}-${w}`;execSync(`rm -rf ${D};mkdir -p ${D}`);const bad=[];
 const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:w>h?.8:1}),p=(await silent(c),await c.newPage());
 p.on('pageerror',e=>bad.push(e.message));p.on('console',m=>m.type()==='error'&&!/Failed to load/.test(m.text())&&bad.push(m.text().slice(0,160)));
 const st8=()=>p.evaluate(()=>HARBOUR_TEST.state());let i=0;const shot=n=>p.screenshot({path:`${D}/${n||String(i++).padStart(2,'0')}.png`});
 await p.goto(`http://localhost:8791/maths/games/${slug}/?stop=${st}&stage=${sg}${name&&'&task='+encodeURIComponent(name)}`);await p.waitForTimeout(700);await p.evaluate(()=>HARBOUR_TEST.start());const t=Date.now();let s;
 do{await p.waitForTimeout(STEP);await shot();s=await st8();}while(s.state==='watch'&&Date.now()-t<60000);
 const secs=((Date.now()-t)/1000).toFixed(0),q=await p.evaluate(()=>JSON.stringify(HARBOUR_TEST.question()));
 if(!s.practice)bad.push('no practice after the show: '+s.state);
 else{await p.waitForTimeout(2600);await shot('98');await p.evaluate(()=>HARBOUR_TEST.answerRight());const u=Date.now();
  do{await p.waitForTimeout(400);s=await st8();}while((s.practice||s.state!=='ask')&&s.state!=='watch'&&Date.now()-u<16000);
  if(s.practice)bad.push('practice did not lead on: '+s.state);await p.waitForTimeout(1800);for(let k=0;k<9;k++){const f=p.locator('[data-k^="fish"]:not([disabled])');if(!await f.count())break;await shot('99');await f.first().click().catch(()=>{});await p.waitForTimeout(k?250:400);}await p.waitForTimeout(900);await shot('99');execSync(`cp ${D}/99.png ${D}-last.png`);if(s.state==='watch'&&await p.evaluate(()=>JSON.stringify(HARBOUR_TEST.question()))===q)bad.push('the same show again');}
 const n=execSync(`ls ${D}|wc -l`).toString().trim(),cols=w>h?5:8;
 execSync(`ffmpeg -v error -y -pattern_type glob -i '${D}/*.png' -vf "scale=${w>h?400:210}:-1,tile=${cols}x${Math.ceil(n/cols)}:padding=4" -frames:v 1 ${D}.png`,{stdio:'ignore'});
 const next=await p.evaluate(()=>JSON.stringify(HARBOUR_TEST.question()));console.log(bad.length?'FAIL':'ok  ',spec,secs+'s',q.slice(0,120),'NEXT',next.slice(0,230),bad.join(' | '));await c.close();}
// "all": every task of the game once, at the first stage that has it.
if(specs[0]==='all'){specs.shift();const c=await b.newContext(),p=(await silent(c),await c.newPage()),seen={};const src=await(await fetch('http://localhost:8791/maths/kit/stops.js')).text();
 const m={};new Function('window','module',src)(m,undefined);for(const s of m.HARBOUR.stops.filter(s=>s.slug===slug)){await p.goto(`http://localhost:8791/maths/games/${slug}/?stop=${s.stop}`);await p.waitForTimeout(500);
 const n=(await p.evaluate(()=>HARBOUR_TEST.state())).stages;for(let g=1;g<=n;g++)for(const t of await p.evaluate(g=>HARBOUR_TEST.tasks(g),g))if(!seen[t]){seen[t]=1;specs.push(`${s.stop}:${g}:${t}`);}}await c.close();if(process.env.LIST){console.log(slug,specs.join(' '));process.exit();}}
const list=[...specs];await Promise.all(Array(+process.env.LANES||3).fill().map(async()=>{while(list.length){const s=list.shift();await one(s).catch(e=>console.log('FAIL',s,e.message.slice(0,200)))}}));await b.close();
