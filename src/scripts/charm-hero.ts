const stage = document.querySelector<HTMLElement>('[data-charm-stage]');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const marquee = document.querySelector<HTMLElement>('.marquee');
const marqueeToggle = document.querySelector<HTMLButtonElement>('[data-marquee-toggle]');
marqueeToggle?.addEventListener('click', () => {
 const paused = marqueeToggle.getAttribute('aria-pressed') !== 'true';
 marqueeToggle.setAttribute('aria-pressed', String(paused));
 marqueeToggle.textContent = paused ? 'Jalankan teks berjalan' : 'Jeda teks berjalan';
 marquee?.classList.toggle('paused', paused);
});
if (stage) {
 let dispose: (() => void) | undefined;
 let generation = 0;
 const setup = async () => {
  const current = ++generation;
  dispose?.(); dispose = undefined;
  if (reduced.matches) return;
  try {
   // Pinned local UMD build; load only when motion is enabled.
   const Matter = await new Promise<any>((resolve,reject)=>{
    const existing = (window as any).Matter;
    if(existing){resolve(existing);return;}
    const script=document.createElement('script');
    script.src='/vendor/matter-0.20.0.min.js';script.async=true;
    script.onload=()=>resolve((window as any).Matter);
    script.onerror=()=>{script.remove();reject(new Error('Physics unavailable'));};
    document.head.append(script);
   });
   if (current !== generation || reduced.matches) return;
   const {Engine, Bodies, Body, Composite, Constraint, Sleeping} = Matter;
   const engine = Engine.create({enableSleeping:true});
   engine.gravity.y = 1.15;
   const elements = [...stage.querySelectorAll<HTMLButtonElement>('.charm')];
   const tools = stage.querySelector<HTMLElement>('.hero-tools')!;
   const toggle = stage.querySelector<HTMLButtonElement>('[data-motion-toggle]')!;
   let size = elements[0].offsetWidth;
   let width = stage.clientWidth, height = stage.clientHeight;
   const bodies = elements.map((el,i) => {
    const body = Bodies.circle(size/2+(i%5)*(width-size)/4, -size-i*size*.55, size*.42, {restitution:.42,friction:.6,frictionAir:.012});
    Body.setAngle(body,(i%3-1)*.2); el.disabled=false;
    return body;
   });
   let walls: ReturnType<typeof Bodies.rectangle>[] = [];
   const setWalls = () => {
    const nextSize=elements[0].offsetWidth;
    if(nextSize!==size){bodies.forEach(b=>Body.scale(b,nextSize/size,nextSize/size));size=nextSize;}
    walls.forEach(w=>Composite.remove(engine.world,w));
    width=stage.clientWidth; height=stage.clientHeight;
    walls=[Bodies.rectangle(width/2,height+40,width+160,80,{isStatic:true}),Bodies.rectangle(-40,height/2,80,height*5,{isStatic:true}),Bodies.rectangle(width+40,height/2,80,height*5,{isStatic:true})];
    Composite.add(engine.world,walls);
    bodies.forEach(b=> {if(b.position.x>width-size/2) Body.setPosition(b,{x:width-size/2,y:Math.min(b.position.y,height-size/2)}); Sleeping.set(b,false);});
   };
   Composite.add(engine.world,bodies); setWalls();
   stage.classList.add('physics-ready'); tools.hidden=false;
   let paused=false, visible=true, raf=0, last=0;
   let drag: ReturnType<typeof Constraint.create> | null=null;
   const paint = () => bodies.forEach((b,i)=>{
    elements[i].style.transform='translate('+ (b.position.x-size/2)+'px,'+(b.position.y-size/2)+'px) rotate('+b.angle+'rad)';
   });
   const tick = (now:number) => {
    if(!paused && visible && !document.hidden){
     const elapsed=Math.min(now-last || 1000/60,50);
     const steps=Math.max(1,Math.ceil(elapsed/(1000/60)));
     for(let i=0;i<steps;i++)Engine.update(engine,elapsed/steps);
     paint();
    }
    last=now; raf=requestAnimationFrame(tick);
   };
   raf=requestAnimationFrame(tick);
   const onToggle = () => {paused=!paused;toggle.setAttribute('aria-pressed',String(paused));toggle.textContent=paused?'Jalankan animasi':'Jeda animasi';};
   toggle.addEventListener('click',onToggle);
   const point=(e:PointerEvent)=>{const r=stage.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};};
   const handlers=elements.map((el,i)=>{
    const down=(e:PointerEvent)=>{
     if(paused || (e.pointerType==='mouse' && e.button!==0)) return;
     e.preventDefault(); const b=bodies[i]; Sleeping.set(b,false);
     const p=point(e); const dx=p.x-b.position.x,dy=p.y-b.position.y;
     const cos=Math.cos(-b.angle),sin=Math.sin(-b.angle);
     drag=Constraint.create({pointA:p,bodyB:b,pointB:{x:dx*cos-dy*sin,y:dx*sin+dy*cos},length:0,stiffness:.2,damping:.05});
     Composite.add(engine.world,drag); el.setPointerCapture(e.pointerId);el.classList.add('dragging');
    };
    const move=(e:PointerEvent)=>{if(drag && el.hasPointerCapture(e.pointerId)) drag.pointA=point(e);};
    const up=(e:PointerEvent)=>{if(el.hasPointerCapture(e.pointerId)){el.releasePointerCapture(e.pointerId);if(drag)Composite.remove(engine.world,drag);drag=null;el.classList.remove('dragging');}};
    const key=(e:KeyboardEvent)=>{if((e.key==='Enter'||e.key===' ')&&!paused){e.preventDefault();Sleeping.set(bodies[i],false);Body.setVelocity(bodies[i],{x:(i%2?1:-1)*5,y:-13});Body.setAngularVelocity(bodies[i],.15);}};
    el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('keydown',key);
    return ()=>{el.removeEventListener('pointerdown',down);el.removeEventListener('pointermove',move);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);el.removeEventListener('keydown',key);el.disabled=true;el.style.removeProperty('transform');};
   });
   const observer=new ResizeObserver(setWalls);observer.observe(stage);
   const visibility=new IntersectionObserver(([entry])=>visible=entry.isIntersecting);visibility.observe(stage);
   dispose=()=>{cancelAnimationFrame(raf);observer.disconnect();visibility.disconnect();handlers.forEach(fn=>fn());toggle.removeEventListener('click',onToggle);Composite.clear(engine.world,false);Engine.clear(engine);stage.classList.remove('physics-ready');tools.hidden=true;};
  } catch { /* Keep the static composition if the optional physics chunk fails. */ }
 };
 setup(); reduced.addEventListener('change',setup);
 window.addEventListener('pagehide',()=>{generation++;dispose?.();},{once:true});
}
