import {storyFrame} from './story-motion';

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
 let heroVisible=true;
 const syncVisibility=()=>track.classList.toggle('story-offscreen',document.hidden||!heroVisible);
 const visibility=new IntersectionObserver(([entry])=>{heroVisible=entry.isIntersecting;syncVisibility();});
 visibility.observe(view);
 document.addEventListener('visibilitychange',syncVisibility);
 const media=window.matchMedia('(prefers-reduced-motion: reduce)');
 let manualStatic=false,raf=0;
 const showFallback=()=>{image.hidden=true;fallback.hidden=false;};
 image.addEventListener('error',showFallback);
 if(image.complete && !image.naturalWidth)showFallback();
 const render=()=>{
  raf=0;
  const staticMode=media.matches||manualStatic;
  toggle.hidden=media.matches;
  track.classList.toggle('story-static',staticMode);
  track.classList.toggle('story-active',!staticMode);
  if(staticMode){
   product.style.removeProperty('transform');intro.style.removeProperty('opacity');
   reveal.style.removeProperty('opacity');reveal.style.removeProperty('transform');
   reveal.inert=false;intro.inert=false;
   return;
  }
  const rect=track.getBoundingClientRect();
  const p=Math.min(1,Math.max(0,-rect.top/Math.max(1,track.offsetHeight-view.clientHeight)));
  const mobile=window.innerWidth<=700;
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
 const schedule=()=>{if(!raf)raf=requestAnimationFrame(render);};
 toggle.hidden=false;
 toggle.addEventListener('click',()=>{
  manualStatic=!manualStatic;
  toggle.setAttribute('aria-pressed',String(manualStatic));
  toggle.textContent=manualStatic?'Aktifkan cerita bergerak':'Kurangi gerakan';
  render();
 });
 media.addEventListener('change',render);
 window.addEventListener('scroll',schedule,{passive:true});
 window.addEventListener('resize',schedule,{passive:true});
 window.addEventListener('pageshow',render);
 render();
}
