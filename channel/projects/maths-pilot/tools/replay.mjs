import { silent } from './silent.mjs';
import {createRequire} from 'module';const q=createRequire(process.env.HOME+'/Projects/family-reel/package.json');const {webkit,chromium}=q('playwright');
const [slug,...sts]=process.argv.slice(2);
for(const [n,b] of [['webkit',await webkit.launch()],['chrome',await chromium.launch({channel:'chrome',args:['--mute-audio']})]])for(const st of sts){const [a,c]=st.split(':');const p=await b.newPage({viewport:{width:1024,height:768}});await silent(p);let e=[];p.on('pageerror',x=>e.push(x.message));await p.goto(`http://localhost:8791/maths/games/${slug}/?stop=${a}&stage=${c}`);await p.waitForTimeout(700);await p.evaluate(()=>{HARBOUR_TEST.start&&HARBOUR_TEST.start();HARBOUR_TEST.skip&&HARBOUR_TEST.skip()});let k=0,t=Date.now(),last=-1,m=0;
const get=k=>p.evaluate(k=>{const v=HARBOUR_TEST[k];return typeof v==='function'?v():v},k);
while(k<4&&Date.now()-t<60000){const s=await get('state');if(s.state==='ask'&&await get('ready')===true&&s.serial!==last){last=s.serial;k++;await p.waitForTimeout(400);await p.evaluate(w=>w?HARBOUR_TEST.answerWrong():HARBOUR_TEST.answerRight(),k===2)}else if(s.state==='mend'){m++;await p.evaluate(()=>HARBOUR_TEST.mend());await p.waitForTimeout(1500)}await p.waitForTimeout(300)}
console.log(n,st,'asked',k,'mends',m,'err',e.length,e[0]||'');await p.close()}
process.exit()
