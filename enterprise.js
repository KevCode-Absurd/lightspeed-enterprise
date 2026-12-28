(()=>{const {$,$$,calm,clamp}=KM,root=document.documentElement;
/* the crew walks along the line */
const crew=$('.crew'),W=()=>crew.clientWidth-44,m=$$('.who',crew).map((el,i,a)=>({el,img:$('img',el),x:0,to:0,rest:i*500,k:i,f:1,i,n:a.length}));
const few=()=>innerWidth<700;let seen=true,last=0,run=0;
const home=c=>{const n=few()?5:c.n;c.el.hidden=c.i>=n;c.lane=W()/(n-1);c.mid=c.lane*c.i};
const place=c=>{c.el.style.transform=`translate3d(${c.x.toFixed(1)}px,0,0)`;c.img.style.transform=`translateY(${c.up||0}px) scaleX(${c.f})`;c.el.style.setProperty('--sh',clamp(125-c.x-22+2,0,130)-clamp(c.x+22+125-crew.clientWidth,0,130)+'px')};
const reset=()=>m.forEach(c=>{home(c);c.x=c.to=c.mid;place(c)});reset();let ow=innerWidth;addEventListener('resize',()=>{if(innerWidth!==ow){ow=innerWidth;reset()}});
function step(t){run=0;const dt=Math.min(50,t-last);last=t;m.forEach(c=>{if(c.el.hidden)return;const hold=c.el.classList.contains('say')||c.el.matches(':hover,:focus-visible');if(hold){if(c.up){c.up=0;place(c)}return}
 if(c.rest>0){c.rest-=dt;return}const d=c.to-c.x;if(Math.abs(d)<1){c.rest=1400+Math.random()*4200;c.to=clamp(c.mid+(Math.random()-.5)*c.lane*.62,0,W());c.up=0;place(c);return}
 c.f=d<0?-1:1;c.x+=c.f*dt*.034;c.k+=dt*.013;c.up=-Math.abs(Math.sin(c.k))*3;place(c)});if(seen&&!document.hidden)run=requestAnimationFrame(step)}
const go=()=>{if(!calm&&!run&&seen&&!document.hidden){last=performance.now();run=requestAnimationFrame(step)}};
new IntersectionObserver(e=>{seen=e[0].isIntersecting;go()}).observe(crew);document.addEventListener('visibilitychange',go);go();
/* the switch that taught me something */
const sw=$('.sw'),tx=$('#autot'),b=$('b',sw);let iv;
sw.onclick=()=>{const on=sw.getAttribute('aria-checked')!=='true';sw.setAttribute('aria-checked',on);clearInterval(iv);if(on){let s=600;const d=()=>b.textContent=`Starts in ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;d();iv=setInterval(()=>{s--;d();if(s<=0){clearInterval(iv);b.textContent='Auto is on'}},1000);tx.textContent='In the pilot there was no wait. Auto was on for two seconds and cut two live ad budgets. Now it waits ten minutes, and you can still change your mind.'}else{b.textContent='Turn on Auto';tx.textContent='Nothing was changed. By default the system asks before it acts, which means someone has to open it each morning. I think that is the right price.'}};
/* tabs */
const ts=$$('[role=tab]'),ps=$$('[role=tabpanel]'),show=i=>{ts.forEach((t,k)=>{t.setAttribute('aria-selected',k===i);t.tabIndex=k===i?0:-1});ps.forEach((p,k)=>{p.hidden=k!==i;p.classList.remove('on')});ts[i].scrollIntoView({block:'nearest',inline:'center',behavior:calm?'auto':'smooth'});requestAnimationFrame(()=>requestAnimationFrame(()=>ps[i].classList.add('on')))};
ts.forEach((t,i)=>{t.onclick=()=>show(i);t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=(i+d+ts.length)%ts.length;show(n);ts[n].focus({preventScroll:true})}}});
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){ps[0].classList.add('on');o.disconnect()}},{threshold:.3}).observe(ps[0]);
/* text version */
const ag=$('.agent'),op=$('.agent-open'),pre=$('pre',ag),rest=$$('main,footer');ag.inert=true;let got;
const set=o=>{ag.classList.toggle('on',o);ag.inert=!o;rest.forEach(e=>e.inert=o);root.classList.toggle('lock',o);if(o){$('.agent-close').focus();got||=fetch('agent.md').then(r=>r.text()).then(t=>pre.textContent=t).catch(()=>{pre.textContent='The text version did not load. Open agent.md directly.'})}else op.focus()};
op.onclick=()=>set(true);$('.agent-close').onclick=()=>set(false);addEventListener('keydown',e=>{if(e.key==='Escape'&&ag.classList.contains('on'))set(false)});
$('.copy').onclick=async e=>{const c=e.currentTarget;try{await navigator.clipboard.writeText(pre.textContent);c.textContent='Copied'}catch{c.textContent='Select and copy'}setTimeout(()=>c.textContent='Copy text',1800)};
})();
