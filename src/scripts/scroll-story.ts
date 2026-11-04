import {advanceStory,storyFrame,StoryExitGate} from './story-motion';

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
 const gate=new StoryExitGate();
 const cue=track.querySelector<HTMLAnchorElement>('.story-cue')!;
 const nextSection=document.querySelector<HTMLElement>('#charm-playground');
 const initialAnchor=document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
 const directLinkBelowStory=!!initialAnchor&&!track.contains(initialAnchor)&&initialAnchor!==document.querySelector('#main');
 let continueAfterStory=false,touchY=0;
 let manualStatic=false,staticMode=false,heroVisible=true,mobile=false;
 let layoutWidth=window.innerWidth;
 let raf=0,lastTime=0,displayed=0,target=0,velocity=0,initialized=false;
 const stop=()=>{if(raf)cancelAnimationFrame(raf);raf=0;lastTime=0;};
 const boundary=()=>window.scrollY+track.getBoundingClientRect().top+Math.max(0,track.offsetHeight-view.clientHeight);
 const syncGate=()=>{
  track.classList.toggle('story-held',gate.held);
  document.documentElement.classList.toggle('story-exit-held',gate.held);
 };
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
  target=gate.held?1:Math.min(1,Math.max(0,-rect.top/Math.max(1,track.offsetHeight-view.clientHeight)));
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
  gate.finish(displayed);
  syncGate();
  if(gate.completed&&continueAfterStory){
   continueAfterStory=false;
   nextSection?.scrollIntoView({behavior:'smooth',block:'start'});
  }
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
  gate.configure(window.scrollY,boundary(),!staticMode&&!directLinkBelowStory);
  syncGate();
  if(staticMode){
   continueAfterStory=false;
   product.style.removeProperty('transform');
   intro.style.removeProperty('opacity');
   reveal.style.removeProperty('opacity');
   reveal.style.removeProperty('transform');
   view.style.removeProperty('--scene-blush');
   reveal.inert=false;intro.inert=false;initialized=false;
  }else update();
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
 const onScroll=()=>{
  if(!staticMode){
   const end=boundary();
   const constrained=gate.constrain(window.scrollY,end);
   syncGate();
   if(constrained!==window.scrollY){
    window.scrollTo({top:constrained,behavior:'instant'});
    // A large fling may temporarily report the sticky view as offscreen.
    heroVisible=true;
    track.classList.remove('story-offscreen');
   }
  }
  update();
 };
 window.addEventListener('scroll',onScroll,{passive:true});
 window.addEventListener('wheel',(event)=>{
  if(gate.held&&event.deltaY>0&&!event.ctrlKey)event.preventDefault();
 },{passive:false});
 window.addEventListener('touchstart',(event)=>{touchY=event.touches[0]?.clientY??0;},{passive:true});
 window.addEventListener('touchmove',(event)=>{
  const y=event.touches[0]?.clientY??touchY;
  if(gate.held&&event.touches.length===1&&y<touchY)event.preventDefault();
  touchY=y;
 },{passive:false});
 document.addEventListener('keydown',(event)=>{
  if(!gate.held)return;
  if(event.key==='Escape'){
   manualStatic=true;
   toggle.setAttribute('aria-pressed','true');
   toggle.textContent='Aktifkan cerita bergerak';
   configure();
  }else if(['ArrowDown','PageDown','End',' '].includes(event.key)
   &&!event.shiftKey&&event.target instanceof Element
   &&!event.target.closest('a,button,input,textarea,select,[contenteditable]'))event.preventDefault();
 });
 cue.addEventListener('click',(event)=>{
  if(staticMode||gate.completed)return;
  event.preventDefault();
  continueAfterStory=true;
  const end=boundary();
  window.scrollTo({top:end,behavior:'instant'});
  gate.held=true;syncGate();
  heroVisible=true;update();
 });
 window.addEventListener('resize',()=>{
  if(window.innerWidth!==layoutWidth){layoutWidth=window.innerWidth;configure();onScroll();}
  else onScroll();
 },{passive:true});
 window.addEventListener('pageshow',configure);
 window.addEventListener('pagehide',()=>{stop();document.documentElement.classList.remove('story-exit-held');});
 configure();
}
