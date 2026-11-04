import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {transformSync}=require('esbuild');
const source=await fs.readFile(new URL('../src/scripts/story-motion.ts',import.meta.url),'utf8');
const code=transformSync(source,{loader:'ts',format:'esm'}).code;
const {storyFrame,advanceStory,storyPace,StoryExitGate}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
for(const mobile of [false,true]){
 let previous=storyFrame(0,mobile);
 for(let step=0;step<=1000;step++){
  const p=step/1000,frame=storyFrame(p,mobile);
  assert.deepEqual(frame,storyFrame(p,mobile),'Mapping must not depend on scroll history');
  for(const key of ['productX','productY','rotation','scale','intro','reveal','end','fabric','blush'])assert(Number.isFinite(frame[key]));
  assert(Math.abs(frame.productX-previous.productX)<2);
  assert(frame.reveal===0||frame.end===0,'Brand and collection headings must never overlap');
  for(const word of frame.words){assert(word.opacity>=0&&word.opacity<=1);assert(Number.isFinite(word.x));}
  if(mobile)assert(frame.words.slice(2).every(w=>w.opacity===0));
  previous=frame;
 }
 assert.equal(storyFrame(0,mobile).intro,1);
 assert.equal(storyFrame(1,mobile).end,1);
 assert.equal(storyFrame(1,mobile).reveal,0);
 assert.equal(storyFrame(1,mobile).blush,0,'Hero must meet the paper collection background');
 assert.equal(storyFrame(1,mobile).fabric,0);
 const dwell=.12+(mobile?.27:.18)*.5;
 const epsilon=1e-5;
 const speed=(storyFrame(dwell+epsilon,mobile).words[0].x-storyFrame(dwell-epsilon,mobile).words[0].x)/(2*epsilon);
 assert(Math.abs(speed)<.01,'Words must ease into and out of the center dwell');
 assert.deepEqual(storyFrame(-1,mobile),storyFrame(0,mobile));
 assert.deepEqual(storyFrame(2,mobile),storyFrame(1,mobile));
}
for(const hz of [30,60,120]){
 let state={progress:0,velocity:0};
 for(let i=0;i<hz*10;i++){
  const next=advanceStory(state.progress,1,state.velocity,1000/hz);
  assert(next.progress>=state.progress&&next.progress<=1,'A fast flick must not overshoot');
  assert((next.progress-state.progress)/(1/hz)<=storyPace.maxSpeed+1e-9,'Flick speed must be capped');
  assert(Math.abs(next.velocity)<=storyPace.maxSpeed+1e-9);
  if(i<hz)assert(Math.abs(next.velocity-state.velocity)<=storyPace.acceleration/hz+1e-9,'Acceleration must ease in');
  state=next;
 }
 assert(Math.abs(state.progress-1)<.0001,'Story must finish after input stops');
 let reversed=advanceStory(.5,0,.2,1000/hz);
 for(let i=0;i<hz*8;i++)reversed=advanceStory(reversed.progress,0,reversed.velocity,1000/hz);
 assert(reversed.progress<.0001,'Direction changes must settle');
}
const runPace=(hz)=>{let s={progress:0,velocity:0};for(let i=0;i<hz*2;i++)s=advanceStory(s.progress,.9,s.velocity,1000/hz);return s.progress;};
assert(Math.abs(runPace(30)-runPace(120))<.002,'Pacing must match across refresh rates');
const stalled=advanceStory(0,1,0,5000);
assert(stalled.progress<.01,'Returning from a stalled frame must not teleport the story');
const gate=new StoryExitGate();
gate.configure(0,2400,true);
assert.equal(gate.constrain(9000,2400),2400,'A fling past the hero must stop at the story boundary');
assert(gate.held);
assert.equal(gate.constrain(2400,2400),2400);
assert(gate.held,'The corrective scroll event must keep the gate held');
gate.constrain(2399.35,2400);
assert(gate.held,'Subpixel rounding at the boundary must keep the completion target active');
gate.finish(.999);
assert.equal(gate.constrain(10000,2400),2400,'Partial progress cannot unlock the next hero');
assert.equal(gate.constrain(1900,2400),1900,'Reverse scroll remains available');
assert(!gate.held);
gate.finish(1);
assert.equal(gate.constrain(9000,2400),9000,'A finished story releases native scrolling');
const staticGate=new StoryExitGate();
staticGate.configure(0,2400,false);
assert.equal(staticGate.constrain(9000,2400),9000,'Reduced motion cannot trap the page');
const restoredGate=new StoryExitGate();
restoredGate.configure(4000,2400,true);
assert.equal(restoredGate.constrain(4100,2400),4100,'Restored pages below the hero must not jump backwards');
const lum=h=>{const c=h.match(/[a-f\d]{2}/gi).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return c[0]*.2126+c[1]*.7152+c[2]*.0722;};
const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
for(const [fg,bg] of [['#314465','#FFFAF2'],['#314465','#F7DFE0'],['#314465','#A5C7E0'],['#314465','#F9E8A7'],['#FFFAF2','#BE444B']]){
 const ratio=contrast(fg,bg);assert(ratio>=4.5);console.log(fg,bg,ratio.toFixed(2)+':1');
}
console.log('PASS: 2002 scroll samples; capped speed and acceleration at 30/60/120 Hz; flicks, reversals, stalled frames, smooth center dwell, handoff and AA palette.');
