import {advanceStory,storyFrame} from './story-motion';

const track=document.querySelector<HTMLElement>('[data-scroll-story]');
if(track){
 const view=track.querySelector<HTMLElement>('.story-view')!;
 const product=track.querySelector<HTMLElement>('.floating-product')!;
 const image=product.querySelector<HTMLImageElement>('img')!;
 const fallback=product.querySelector<HTMLElement>('.photo-fallback')!;
 const intro=track.querySelector<HTMLElement>('.story-intro')!;
 const reveal=track.querySelector<HTMLElement>('.story-reveal')!;
 const ending=track.querySelector<HTMLElement>('.story-end')!;
 const words=[...track.querySelectorAll<HTMLElement>('.ribbon-word')];
 const fabric=track.querySelector<HTMLElement>('.fabric-swatch')!;
 const progress=track.querySelector<HTMLElement>('.scene-progress i')!;
 const label=track.querySelector<HTMLElement>('[data-scene-label]')!;
 const toggle=track.querySelector<HTMLButtonElement>('.story-motion')!;
 const media=window.matchMedia('(prefers-reduced-motion: reduce)');
 let manualStatic=false,staticMode=false,heroVisible=true,mobile=false;
 let layoutWidth=window.innerWidth;
 let raf=0,lastTime=0,displayed=0,target=0,velocity=0,initialized=false;
 const stop=()=>{if(raf)cancelAnimationFrame(raf);raf=0;lastTime=0;};
 const paint=(p:number)=>{
  const frame=storyFrame(p,mobile);
  product.style.transform=`translate(calc(-50% + ${frame.productX}vw), calc(-50% + ${frame.productY}vh)) rotate(${frame.rotation}deg) scale(${frame.scale})`;
  intro.style.opacity=String(frame.intro);
  reveal.style.opacity=String(frame.reveal);
  reveal.style.transform=`translateY(${(1-frame.reveal)*24}px)`;
  reveal.inert=frame.reveal<.9;
  ending.style.opacity=String(frame.end);
  fabric.style.opacity=String(frame.fabric);
  fabric.style.transform=`rotate(${-9+frame.fabric*4}deg) translateY(${(1-frame.fabric)*30}px)`;
  view.style.setProperty('--scene-blush',String(frame.blush));
  words.forEach((word,i)=>{
   const pose=frame.words[i];
   word.style.opacity=String(pose.opacity);
   word.style.transform=`translate(-50%,-50%) translate(${pose.x}vw,${pose.y}vh) rotateY(${pose.rotate}deg) rotateZ(${pose.tilt}deg) scale(${pose.scale})`;
  });
  progress.style.transform=`scaleX(${p})`;
  label.textContent=`0${frame.scene} / 04`;
 };
 const readTarget=()=>{
  const rect=track.getBoundingClientRect();
  target=Math.min(1,Math.max(0,-rect.top/Math.max(1,track.offsetHeight-view.clientHeight)));
 };
 const tick=(now:number)=>{
  raf=0;
  if(staticMode||document.hidden||!heroVisible){stop();return;}
  const next=advanceStory(displayed,target,velocity,now-lastTime);
  displayed=next.progress;velocity=next.velocity;
  lastTime=now;
  const settled=Math.abs(target-displayed)<.0001;
  if(settled){displayed=target;velocity=0;}
  paint(displayed);
  if(!settled)raf=requestAnimationFrame(tick);
  else lastTime=0;
 };
 const update=(snap=false)=>{
  if(staticMode)return;
  readTarget();
  if(snap||!initialized){
   stop();displayed=target;velocity=0;initialized=true;paint(displayed);return;
  }
  if(!heroVisible||document.hidden){stop();return;}
  if(!raf){lastTime=performance.now();raf=requestAnimationFrame(tick);}
 };
 const configure=()=>{
  stop();
  staticMode=media.matches||manualStatic;
  mobile=window.innerWidth<=700;
  toggle.hidden=media.matches;
  track.classList.toggle('story-static',staticMode);
  track.classList.toggle('story-active',!staticMode);
  track.classList.toggle('story-offscreen',document.hidden||!heroVisible);
  if(staticMode){
   product.style.removeProperty('transform');
   intro.style.removeProperty('opacity');
   reveal.style.removeProperty('opacity');
   reveal.style.removeProperty('transform');
   view.style.removeProperty('--scene-blush');
   reveal.inert=false;intro.inert=false;initialized=false;
  }else update(true);
 };
 const syncVisibility=()=>{
  track.classList.toggle('story-offscreen',document.hidden||!heroVisible);
  if(document.hidden||!heroVisible)stop();
  else update();
 };
 const visibility=new IntersectionObserver(([entry])=>{
  const changed=heroVisible!==entry.isIntersecting;
  heroVisible=entry.isIntersecting;
  if(changed)syncVisibility();
 });
 visibility.observe(view);
 document.addEventListener('visibilitychange',syncVisibility);
 const showFallback=()=>{image.hidden=true;fallback.hidden=false;};
 image.addEventListener('error',showFallback);
 if(image.complete&&!image.naturalWidth)showFallback();
 toggle.addEventListener('click',()=>{
  manualStatic=!manualStatic;
  toggle.setAttribute('aria-pressed',String(manualStatic));
  toggle.textContent=manualStatic?'Aktifkan cerita bergerak':'Kurangi gerakan';
  configure();
 });
 media.addEventListener('change',configure);
 window.addEventListener('scroll',()=>update(),{passive:true});
 window.addEventListener('resize',()=>{
  if(window.innerWidth!==layoutWidth){layoutWidth=window.innerWidth;configure();}
  else update();
 },{passive:true});
 window.addEventListener('pageshow',configure);
 window.addEventListener('pagehide',stop);
 configure();
}
