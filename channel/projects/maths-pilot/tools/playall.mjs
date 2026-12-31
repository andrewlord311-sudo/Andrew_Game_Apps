// playall.mjs [slug ...]   plays every stage of every stop once, silently: skips each show, does the practice, answers
// (one wrong answer a round), and checks that the round ends. One WebKit browser, LANES pages (default 3).
import { silent } from './silent.mjs';
import { createRequire } from 'module';import { homedir } from 'os';
const {webkit}=createRequire(homedir()+'/Projects/family-reel/package.json')('playwright');
const src=await(await fetch('http://localhost:8791/maths/kit/stops.js')).text(),m={};new Function('window','module',src)(m,undefined);
const want=process.argv.slice(2),stops=m.HARBOUR.stops.filter(s=>!want.length||want.includes(s.slug)),b=await webkit.launch(),jobs=[];let ok=0,bad=0;
const open=async u=>{const c=await b.newContext({viewport:{width:1024,height:768}});await silent(c);const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));await p.goto('http://localhost:8791/maths/games/'+u);await p.waitForFunction(()=>window.HARBOUR_TEST);return p;};
for(const s of stops){const p=await open(`${s.slug}/?stop=${s.stop}`);const n=(await p.evaluate(()=>HARBOUR_TEST.state())).stages;for(let g=1;g<=n;g++)jobs.push([s.slug,s.stop,g]);await p.context().close();}
const total=jobs.length;
await Promise.all(Array(+process.env.LANES||3).fill().map(async()=>{while(jobs.length){const [slug,st,sg]=jobs.shift();let why='',p;try{
 p=await open(`${slug}/?stop=${st}&stage=${sg}`);await p.waitForTimeout(300);await p.evaluate(()=>HARBOUR_TEST.start());const t=Date.now();let last=-1,wrong=false,seen=0,idle=0,s;
 for(;;){await p.waitForTimeout(250);s=await p.evaluate(()=>HARBOUR_TEST.state());if(s.stage!==sg||/finish|between|over|done/.test(s.state))break;if(Date.now()-t>110000){why='stuck at '+JSON.stringify(s);break;}
  if(s.state==='watch'){await p.locator('.hb-skip').click({timeout:1500}).catch(()=>{});continue;}
  const ready=await p.evaluate(()=>{const r=HARBOUR_TEST.ready;return typeof r==='function'?r():r});
  if(s.state==='ask'&&ready&&s.serial!==last){last=s.serial;idle=0;seen++;const w=!wrong&&!s.practice&&s.index===2;if(w)wrong=true;await p.evaluate(w=>w?HARBOUR_TEST.answerWrong():HARBOUR_TEST.answerRight(),w);}
  else if(s.state==='ask'&&s.serial===last&&++idle>24){idle=0;await p.evaluate(()=>HARBOUR_TEST.answerRight());}      // a wrong answer of nothing at all: the bell rightly waits
  else if(s.state==='mend')await p.evaluate(()=>HARBOUR_TEST.mend?HARBOUR_TEST.mend():HARBOUR_TEST.answerRight());}
 if(p.errs.length)why+=' '+p.errs[0];if(!why&&seen<6)why='only '+seen+' questions';}catch(e){why=e.message.slice(0,160);}
 if(why){bad++;console.log('FAIL',slug,st+':'+sg,why);}else ok++;if(p)await p.context().close();}}));
console.log(`${ok} of ${total} stages played to the end, ${bad} failed`);await b.close();
