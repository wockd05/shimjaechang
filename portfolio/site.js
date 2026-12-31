const vs=[...document.querySelectorAll('video')],on=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&on?e.target.play().catch(()=>{}):e.target.pause()),{threshold:.2});
vs.forEach(v=>io.observe(v));
const back=document.querySelector('.back');
if(back)back.onclick=e=>{if(!e.metaKey&&!e.ctrlKey&&window.navigation?.canGoBack&&navigation.activation?.from&&isHome(navigation.activation.from.url)){e.preventDefault();history.back()}};
const big=[...document.querySelectorAll('.post figure img')];
if(big.length&&window.HTMLDialogElement){
 const d=document.createElement('dialog'),im=new Image(),x=document.createElement('button');x.textContent='닫기';d.append(im,x);document.body.append(d);d.setAttribute('aria-label','크게 보기');
 let src;const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const go=(from,to,fn)=>{if(!document.startViewTransition||calm)return fn();from.style.viewTransitionName='zoom';const v=document.startViewTransition(()=>{from.style.viewTransitionName='';fn();to.style.viewTransitionName='zoom'});v.finished.finally(()=>to.style.viewTransitionName='')};
 const close=()=>go(im,src,()=>d.close());
 big.forEach(g=>{const b=document.createElement('button');b.type='button';b.className='zoom';b.setAttribute('aria-label',(g.alt||'그림')+' 크게 보기');g.replaceWith(b);b.append(g);b.onclick=()=>{src=g;im.src=g.src;im.alt=g.alt;im.decode().catch(()=>{}).then(()=>go(g,im,()=>d.showModal()))}});
 d.onclick=e=>{if(e.target!==im)close()};d.oncancel=e=>{e.preventDefault();close()};
}
if(on&&matchMedia('(hover:hover) and (pointer:fine)').matches)document.querySelectorAll('.now,.t').forEach(c=>{
 let r,f;const off=()=>{cancelAnimationFrame(f);c.classList.remove('on');c.style.removeProperty('--rx');c.style.removeProperty('--ry')};
 const box=()=>{const p=c.offsetParent.getBoundingClientRect();return{x:p.left+c.offsetLeft,y:p.top+c.offsetTop,w:c.offsetWidth,h:c.offsetHeight}};
 const tilt=(n,size)=>Math.max(-1,Math.min(1,n))*Math.min(7,Math.asin(24/(size/2))*57.3);
 c.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const{clientX:x,clientY:y}=e;cancelAnimationFrame(f);f=requestAnimationFrame(()=>{r=box();c.classList.add('on');c.style.setProperty('--ry',tilt((x-r.x)/r.w*2-1,r.w)+'deg');c.style.setProperty('--rx',-tilt((y-r.y)/r.h*2-1,r.h)+'deg')})});
 c.addEventListener('pointerleave',off);addEventListener('pageswap',off);addEventListener('pagehide',off);
});
