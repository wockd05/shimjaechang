const slug=u=>new URL(u,location.href).pathname.split('/').pop(),isHome=u=>/(^|\/)(index\.html)?$/.test(new URL(u,location.href).pathname);
const card=u=>[...document.querySelectorAll('#projects a')].find(a=>slug(a.href)===slug(u));
const pair=u=>{if(isHome(location.href)){const c=card(u);return c?[c.querySelector('.m'),c.querySelector('h3')]:[]}return isHome(u)?[document.getElementById('lead'),document.querySelector('h1')]:[]};
const name=(els,vt)=>{['lead','title'].forEach((n,i)=>els[i]&&(els[i].style.viewTransitionName=n));vt.finished.finally(()=>els.forEach(e=>e&&(e.style.viewTransitionName='')))};
addEventListener('pageswap',e=>{try{const v={};document.querySelectorAll('video').forEach(x=>v[slug(x.currentSrc||x.src)]=x.currentTime);sessionStorage.setItem('t',JSON.stringify(v))}catch(_){}
 if(e.viewTransition&&e.activation?.entry?.url)name(pair(e.activation.entry.url),e.viewTransition)});
addEventListener('pagereveal',e=>{try{const v=JSON.parse(sessionStorage.getItem('t')||'{}');document.querySelectorAll('video').forEach(x=>{const s=v[slug(x.src)];if(s)x.currentTime=s})}catch(_){}
 const from=window.navigation?.activation?.from?.url;if(e.viewTransition&&from)name(pair(from),e.viewTransition)});
