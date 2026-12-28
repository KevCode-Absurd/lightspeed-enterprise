(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));

/* light and dark */
const tb=$('.theme'),KEY='km-theme-e';
const label=()=>{const d=root.dataset.theme==='dark';tb.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode');tb.querySelector('span').textContent=d?'Light':'Dark';
  $('meta[name=theme-color]').content=getComputedStyle(root).getPropertyValue('--bg').trim()};
tb.onclick=()=>{root.classList.add('fade');root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem(KEY,root.dataset.theme)}catch{}label();setTimeout(()=>root.classList.remove('fade'),500)};label();

/* menu */
const menu=$('.menu'),mb=$('.menu-open'),rest=$$('main,footer');
const setMenu=o=>{menu.classList.toggle('on',o);menu.inert=!o;mb.setAttribute('aria-expanded',o);rest.forEach(e=>e.inert=o);root.classList.toggle('lock',o);o?$('.menu-close').focus():mb.focus({preventScroll:true})};
menu.inert=true;mb.onclick=()=>setMenu(true);$('.menu-close').onclick=()=>setMenu(false);
$$('.menu nav a').forEach(a=>a.onclick=()=>setMenu(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('on'))setMenu(false)});

/* words that darken as you read */
$$('[data-read]').forEach(p=>{const w=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim())f.append(t);else{const s=document.createElement('span');s.className='w';s.textContent=t;f.append(s)}});c.replaceWith(f)}else w(c)})};w(p);p._w=$$('.w',p)});

/* sections arrive once */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
$$('.rise,.line,.grow').forEach(e=>io.observe(e));

/* characters answer when pressed */
$$('.who').forEach(b=>{let t;b.onclick=()=>{$$('.who.say').forEach(x=>x!==b&&x.classList.remove('say'));b.classList.toggle('say');b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');clearTimeout(t);t=setTimeout(()=>b.classList.remove('say'),5200)}});

/* accordion rows */
$$('.row>button').forEach(b=>b.onclick=()=>{const r=b.parentElement,o=!r.classList.contains('open');$$('.row.open',r.parentElement).forEach(x=>{x.classList.remove('open');$('button',x).setAttribute('aria-expanded',false);$('.more',x).inert=true});if(o){r.classList.add('open');b.setAttribute('aria-expanded',true);$('.more',r).inert=false}});
$$('.row:not(.open) .more').forEach(m=>m.inert=true);

/* one frame loop: only runs while something moves */
const walks=$$('.line .me').map(el=>({el,sec:el.closest('section'),line:el.parentElement,x:0,k:0,on:false}));
const tiles=$$('.tile').map(el=>({el,d:+el.dataset.d,x:0,y:0}));
let mx=0,my=0,raf=0;const kick=()=>{raf||=requestAnimationFrame(tick)};
function tick(){raf=0;let busy=false;const vh=innerHeight;
  $$('[data-read]').forEach(p=>{const r=p.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;const q=calm?1:clamp((vh*.86-r.top)/(r.height+vh*.34)),n=q*p._w.length;p._w.forEach((s,i)=>s.classList.toggle('lit',i<n))});
  walks.forEach(w=>{const r=w.sec.getBoundingClientRect(),q=(vh*.72-r.top)/r.height,on=q>0&&q<1.04;if(on!==w.on){w.on=on;w.el.classList.toggle('on',on);if(on&&q<.2)w.x=0}
    if(!on)return;const goal=clamp(q)*(w.line.clientWidth-(w.line.querySelector('.who')?118:44)),dx=goal-w.x;
    if(calm)w.x=goal;else w.x+=dx*.09;const mv=!calm&&Math.abs(dx)>.6;if(mv){busy=true;w.k+=clamp(Math.abs(dx)*.02,.12,.3);if(Math.abs(dx)>4)w.f=dx<0?-1:1}
    w.el.style.transform=`translate3d(${w.x.toFixed(1)}px,${mv?(-Math.abs(Math.sin(w.k))*4).toFixed(1):0}px,0) scaleX(${w.f||1})`});
  if(!calm)tiles.forEach(t=>{const r=scrollY;if(r>vh*1.4)return;const gx=mx*t.d*26,gy=my*t.d*18-r*t.d*.34;t.x+=(gx-t.x)*.08;t.y+=(gy-t.y)*.12;if(Math.abs(gx-t.x)+Math.abs(gy-t.y)>.3)busy=true;t.el.style.transform=`translate3d(${t.x.toFixed(1)}px,${t.y.toFixed(1)}px,0)`});
  if(busy)kick()}
addEventListener('scroll',kick,{passive:true});addEventListener('resize',kick);
if(matchMedia('(hover:hover)').matches)addEventListener('mousemove',e=>{if(scrollY>innerHeight)return;mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;kick()},{passive:true});
document.fonts?.ready.then(kick);kick();
window.KM={$,$$,calm,clamp};
})();
