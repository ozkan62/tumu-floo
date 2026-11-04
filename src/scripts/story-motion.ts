const clamp=(value:number)=>Math.min(1,Math.max(0,value));
const smooth=(start:number,end:number,p:number)=>{const t=clamp((p-start)/(end-start));return t*t*t*(t*(t*6-15)+10);};

export const storyPace={maxSpeed:.22,acceleration:.8};

export class StoryExitGate{
 enabled=false;
 completed=false;
 held=false;
 configure(scrollY:number,boundary:number,enabled:boolean){
  // Restored pages and direct links below the hero must remain reachable.
  this.enabled=enabled&&(this.enabled||scrollY<=boundary+1);
  this.held=false;
 }
 constrain(scrollY:number,boundary:number){
  this.held=this.enabled&&!this.completed&&(scrollY>boundary||(this.held&&scrollY>=boundary-1));
  return this.held?boundary:scrollY;
 }
 finish(progress:number){
  if(progress>=1){this.completed=true;this.held=false;}
 }
}

// A flick changes the destination, never the maximum speed of the story.
export function advanceStory(current:number,target:number,velocity:number,elapsed:number){
 let remaining=Math.max(0,Math.min(elapsed,64))/1000;
 target=clamp(target);
 while(remaining>0){
  const dt=Math.min(remaining,1/240);
  const distance=target-current;
  const desired=Math.sign(distance)*Math.min(storyPace.maxSpeed,Math.abs(distance)/.36);
  const change=Math.max(-storyPace.acceleration*dt,Math.min(storyPace.acceleration*dt,desired-velocity));
  velocity+=change;
  const next=current+velocity*dt;
  if((target-current)*(target-next)<=0){current=target;velocity=0;}
  else current=clamp(next);
  remaining-=dt;
 }
 return {progress:current,velocity};
}

// Pure scroll mapping keeps every scene reversible, without time-driven drift.
export function storyFrame(progress:number,mobile=false){
 const p=clamp(progress);
 const reveal=smooth(.62,.77,p)*(1-smooth(.83,.91,p));
 const exit=smooth(.86,1,p);
 const shift=smooth(.56,.76,p);
 const count=mobile?2:4;
 const words=Array.from({length:4},(_,i)=>{
  if(i>=count)return {x:0,y:0,rotate:0,tilt:0,scale:1,opacity:0};
  const start=.12+i*(mobile?.23:.125);
  const q=clamp((p-start)/(mobile?.27:.18));
  // Both arcs arrive at the dwell with zero velocity and acceleration.
  const travel=q<.5?.5*smooth(0,.5,q):.5+.5*smooth(.5,1,q);
  const x=(.5-travel)*230;
  return {x,y:Math.pow(Math.abs(x)/115,2)*-15,rotate:x*.24,tilt:x*-.025,scale:1-Math.abs(x)/500,opacity:smooth(0,.12,q)*(1-smooth(.88,1,q))};
 });
 return {
  productX:(mobile?0:24*(1-smooth(.015,.22,p)))+shift*(mobile?-28:-24),productY:mobile?12+shift*5-exit*6:shift*6-exit*4,
  rotation:7-Math.sin(p*Math.PI*2)*5-shift*9,scale:1+shift*(mobile?-.22:.1)-exit*.05,
  intro:1-smooth(.025,.18,p),reveal,end:smooth(.92,.985,p),fabric:smooth(.56,.80,p)*(1-smooth(.86,1,p)),blush:smooth(.08,.58,p)*(1-smooth(.82,1,p)),
  scene:p<.12?1:p<.64?2:p<.91?3:4,words,
 };
}
