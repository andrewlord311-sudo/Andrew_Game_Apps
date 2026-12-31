// blind.mjs <outdir> <letter>=<slug>:<stop>:<stage>,<stop>:<stage>.. ... -> numbered screenshots for a blind reviewer.
// First pair: a new child's way in (cover, then whatever plays by itself, a shot every 2.5 s until the first
// question is the child's own, then the question). The rest: the first screen of each later task, with its watch-me.
import { silent } from './silent.mjs';
import { createRequire } from 'module';import { homedir } from 'os';import { mkdirSync,rmSync } from 'fs';
const {webkit}=createRequire(homedir()+'/Projects/family-reel/package.json')('playwright');
const [out,...sets]=process.argv.slice(2);const b=await webkit.launch();
const STEP=+process.env.STEP||2500, MAX=+process.env.MAX||12;
async function set(spec){const [letter,rest]=spec.split('=');const slug=rest.split(':')[0];const pairs=rest.slice(slug.length+1).split(',');
 const dir=`${out}/${letter}`;rmSync(dir,{recursive:true,force:true});mkdirSync(dir,{recursive:true});
 await Promise.all(pairs.map(async(pr,i)=>{const [st,sg]=pr.split(':');const c=await b.newContext({viewport:{width:1024,height:768},deviceScaleFactor:.75});const p=(await silent(c),await c.newPage());
  p.on('pageerror',e=>console.log(letter,pr,'ERR',e.message));
  const t=String.fromCharCode(97+i);let n=0;const shot=k=>p.screenshot({path:`${dir}/${t}${String(++n).padStart(2,'0')}-${k}.png`});
  await p.goto(`http://localhost:8791/maths/games/${slug}/?stop=${st}&stage=${sg}`);await p.waitForTimeout(1500);
  if(i===0)await shot('first-screen');
  await p.evaluate(()=>HARBOUR_TEST.start());
  const state=()=>p.evaluate(()=>HARBOUR_TEST.state().state);
  if(i>0&&await state()==='story')await p.evaluate(()=>HARBOUR_TEST.skip());
  let k=0;await p.waitForTimeout(STEP*.6);while(await state()!=='ask'&&k++<MAX){await shot('plays-by-itself');await p.waitForTimeout(STEP);}
  let g=0;while(await state()!=='ask'&&g++<40)await p.waitForTimeout(500);
  await p.waitForTimeout(500);await shot('your-go');await p.waitForTimeout(1600);await shot('your-go-hand');
  console.log(letter,pr,n,JSON.stringify(await p.evaluate(()=>HARBOUR_TEST.question())).slice(0,110));await c.close();}));}
// Four games at a time.
const q=[...sets];await Promise.all([1,2,3,4].map(async()=>{while(q.length)await set(q.shift())}));await b.close();
