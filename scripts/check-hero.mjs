import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {transformSync}=require('esbuild');
const source=await fs.readFile(new URL('../src/scripts/charm-hero.ts',import.meta.url),'utf8');
const js=transformSync(source,{loader:'ts',target:'es2022'}).code;
const vendor=await fs.readFile(new URL('../public/vendor/matter-0.20.0.min.js',import.meta.url),'utf8');
const vendorContext={module:{exports:{}},exports:{},console};
vm.runInNewContext(vendor,vendorContext);
const Matter=vendorContext.module.exports;
function element(){
 const listeners=new Map(),classes=new Set(),attrs=new Map();
 return {listeners,classes,disabled:true,offsetWidth:86,textContent:'',hidden:true,
 style:{transform:'',removeProperty(name){this[name]='';}},
 classList:{add:n=>classes.add(n),remove:n=>classes.delete(n),toggle(n,on){on?classes.add(n):classes.delete(n);}},
 setAttribute:(n,v)=>attrs.set(n,v),getAttribute:n=>attrs.get(n)??null,
 addEventListener:(n,fn)=>listeners.set(n,fn),removeEventListener:n=>listeners.delete(n),
 setPointerCapture(){this.captured=true;},hasPointerCapture(){return this.captured;},releasePointerCapture(){this.captured=false;},
 getBoundingClientRect:()=>({left:0,top:0}),remove(){}};
}
async function run(reduce){
 const stage=element(),marquee=element(),marqueeToggle=element(),toggle=element(),tools=element();
 const objects=Array.from({length:10},element);
 stage.clientWidth=375;stage.clientHeight=420;
 stage.querySelectorAll=()=>objects;
 stage.querySelector=s=>s==='.hero-tools'?tools:toggle;
 let frame,requests=0; const media={matches:reduce,addEventListener(n,fn){this.changed=fn;}};
 const context={console,Math,Error,Promise,
 window:{matchMedia:()=>media,Matter,addEventListener(){}},
 document:{hidden:false,querySelector:s=>s==='[data-charm-stage]'?stage:s==='.marquee'?marquee:marqueeToggle,
 createElement:()=>element(),head:{append(){requests++;}}},
 requestAnimationFrame:fn=>(frame=fn,1),cancelAnimationFrame:()=>frame=undefined,
 ResizeObserver:class{observe(){}disconnect(){}},
 IntersectionObserver:class{observe(){}disconnect(){}}};
 vm.runInNewContext(js,context);await new Promise(resolve=>setImmediate(resolve));
 if(reduce){assert.equal(frame,undefined);assert(objects.every(e=>e.disabled));assert(!stage.classes.has('physics-ready'));assert.equal(requests,0);return;}
 assert(stage.classes.has('physics-ready'));assert(objects.every(e=>!e.disabled));
 for(let i=1;i<=300;i++)frame(i*1000/60);
 const settled=objects.map(e=>e.style.transform);
 assert(settled.every(v=>v.includes('translate(')&&!v.includes('NaN')));
 assert(settled.every(v=>{const [x,y]=v.match(/translate\(([-.\d]+)px,([-.\d]+)px/).slice(1).map(Number);return x>-30&&x<375&&y>-40&&y<420;}));
 toggle.listeners.get('click')();frame(301*1000/60);
 assert.deepEqual(objects.map(e=>e.style.transform),settled);
 toggle.listeners.get('click')();
 objects[0].listeners.get('keydown')({key:'Enter',preventDefault(){}});
 frame(302*1000/60);assert.notEqual(objects[0].style.transform,settled[0]);
 objects[0].listeners.get('pointerdown')({pointerType:'touch',pointerId:1,clientX:120,clientY:250,preventDefault(){}});
 assert(objects[0].captured);objects[0].listeners.get('pointerup')({pointerId:1});assert(!objects[0].captured);
 marqueeToggle.listeners.get('click')();assert(marquee.classes.has('paused'));
 media.matches=true;await media.changed();assert(!stage.classes.has('physics-ready'));assert(objects.every(e=>e.disabled));assert.equal(frame,undefined);
}
await run(true);await run(false);
function luminance(hex){const c=hex.match(/[a-f\d]{2}/gi).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return c[0]*.2126+c[1]*.7152+c[2]*.0722;}
const contrast=(a,b)=>(Math.max(luminance(a),luminance(b))+.05)/(Math.min(luminance(a),luminance(b))+.05);
for(const [a,b] of [['#FFFFFF','#2B3BFF'],['#111111','#FF3B30'],['#111111','#FFD93D'],['#111111','#FFFFFF']]){const ratio=contrast(a,b);assert(ratio>=4.5);console.log(a,b,ratio.toFixed(2)+':1');}
console.log('PASS: real Matter simulation, pause/resume, keyboard throw, touch pointer lifecycle, reduced-motion initial and live changes, marquee pause, palette contrast.');
