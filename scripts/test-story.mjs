import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {transformSync}=require('esbuild');
const source=await fs.readFile(new URL('../src/scripts/story-motion.ts',import.meta.url),'utf8');
const code=transformSync(source,{loader:'ts',format:'esm'}).code;
const {storyFrame}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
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
 assert.deepEqual(storyFrame(-1,mobile),storyFrame(0,mobile));
 assert.deepEqual(storyFrame(2,mobile),storyFrame(1,mobile));
}
const lum=h=>{const c=h.match(/[a-f\d]{2}/gi).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return c[0]*.2126+c[1]*.7152+c[2]*.0722;};
const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
for(const [fg,bg] of [['#314465','#FFFAF2'],['#314465','#F7DFE0'],['#314465','#A5C7E0'],['#314465','#F9E8A7'],['#FFFAF2','#BE444B']]){
 const ratio=contrast(fg,bg);assert(ratio>=4.5);console.log(fg,bg,ratio.toFixed(2)+':1');
}
console.log('PASS: 2002 desktop/mobile scroll samples, deterministic reverse mapping, continuity, non-overlapping headings, mobile complexity cap and AA palette.');
