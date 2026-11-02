const clamp=(value:number)=>Math.min(1,Math.max(0,value));
const smooth=(start:number,end:number,p:number)=>{const t=clamp((p-start)/(end-start));return t*t*(3-2*t);};

// Pure scroll mapping keeps every scene reversible, without time-driven drift.
export function storyFrame(progress:number,mobile=false){
 const p=clamp(progress);
 const reveal=smooth(.64,.77,p)*(1-smooth(.86,.92,p));
 const exit=smooth(.90,1,p);
 const shift=smooth(.60,.74,p);
 const count=mobile?2:4;
 const words=Array.from({length:4},(_,i)=>{
  if(i>=count)return {x:0,y:0,rotate:0,tilt:0,scale:1,opacity:0};
  const start=.12+i*(mobile?.23:.125);
  const q=clamp((p-start)/(mobile?.27:.18));
  // Dwell around the middle; entering/exiting edges follow a curved perspective path.
  const travel=q<.35?smooth(0,.35,q)*.45:q<.65?.45+(q-.35)/.3*.1:.55+smooth(.65,1,q)*.45;
  const x=(.5-travel)*230;
  return {x,y:Math.pow(Math.abs(x)/115,2)*-15,rotate:x*.24,tilt:x*-.025,scale:1-Math.abs(x)/500,opacity:smooth(0,.12,q)*(1-smooth(.88,1,q))};
 });
 return {
  productX:(mobile?0:24*(1-smooth(.02,.14,p)))+shift*(mobile?-28:-24),productY:mobile?12+shift*5-exit*6:shift*6-exit*4,
  rotation:7-Math.sin(p*Math.PI*2)*5-shift*9,scale:1+shift*(mobile?-.22:.1)-exit*.05,
  intro:1-smooth(.04,.17,p),reveal,end:smooth(.94,1,p),fabric:smooth(.60,.82,p),blush:smooth(.12,.64,p),
  scene:p<.12?1:p<.64?2:p<.91?3:4,words,
 };
}
