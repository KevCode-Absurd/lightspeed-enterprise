(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let len;const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));

/* light and dark */
const tb=$('.theme'),KEY='km-theme-e4';
const label=()=>{const d=root.dataset.theme==='dark';tb.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode');tb.querySelector('span').textContent=d?'Light':'Dark';
  $('meta[name=theme-color]').content=getComputedStyle(root).getPropertyValue('--bg').trim()};
const flip=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem(KEY,root.dataset.theme)}catch{}label()};
tb.onclick=()=>{if(document.startViewTransition&&!calm){const r=tb.getBoundingClientRect();root.style.setProperty('--vx',r.left+r.width/2+'px');root.style.setProperty('--vy',r.top+r.height/2+'px');root.classList.add('vt');const v=document.startViewTransition(flip);v.ready.catch(()=>{});v.finished.catch(()=>{}).finally(()=>root.classList.remove('vt'))}else{root.classList.add('fade');flip();setTimeout(()=>root.classList.remove('fade'),500)}};label();

/* menu */
const menu=$('.menu'),mb=$('.menu-open'),rest=$$('main,footer');
const setMenu=o=>{menu.classList.toggle('on',o);menu.inert=!o;mb.setAttribute('aria-expanded',o);rest.forEach(e=>e.inert=o);root.classList.toggle('lock',o);len&&(o?len.stop():len.start());o?$('.menu-close').focus():mb.focus({preventScroll:true})};
menu.inert=true;mb.onclick=()=>setMenu(true);$('.menu-close').onclick=()=>setMenu(false);
$$('.menu nav a').forEach(a=>a.onclick=()=>setMenu(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('on'))setMenu(false)});

/* words that darken as you read */
$$('[data-read],[data-door]').forEach(p=>{const w=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim())f.append(t);else{const s=document.createElement('span');s.className='w';s.textContent=t;f.append(s)}});c.replaceWith(f)}else w(c)})};w(p);p._w=$$('.w',p)});

/* sections arrive once */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'100000px 0px -12% 0px'});
$$('.rise,.line').forEach(e=>io.observe(e));

/* characters answer when pressed */
$$('.who').forEach(b=>{let t;b.onclick=()=>{$$('.who.say').forEach(x=>x!==b&&x.classList.remove('say'));b.classList.toggle('say');b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');clearTimeout(t);t=setTimeout(()=>b.classList.remove('say'),5200)}});

/* accordion rows */
$$('.row>button').forEach(b=>b.onclick=()=>{const r=b.parentElement,o=!r.classList.contains('open');$$('.row.open',r.parentElement).forEach(x=>{x.classList.remove('open');$('button',x).setAttribute('aria-expanded',false);$('.more',x).inert=true});if(o){r.classList.add('open');b.setAttribute('aria-expanded',true);$('.more',r).inert=false}});
$$('.row:not(.open) .more').forEach(m=>m.inert=true);

const roll=$('.roll');if(roll)$('button',roll).onclick=e=>{const s=roll.classList.toggle('stop');e.currentTarget.setAttribute('aria-pressed',s)};
const io3=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,lp=(a,b,t)=>a+(b-a)*t;

/* the door: the middle tile opens to fill the screen, and I walk along while you read */
const open=$('.open');let door=null;if(open&&!calm){const D=$('.door',open),now=$('.now',open),spr=$('.sp',now),W=$('.walkme',open),pin=$('.pin',open),ws=$('[data-door]',open)._w;let p=-1,k=0,wx=0,f=1,B=null;
  $$('.fact',open).forEach((e,i)=>e.style.setProperty('--s',i<2?-1:1));
  const fits=()=>$('.hero',open).scrollHeight<=innerHeight+2&&$$('.fact',open).every(f=>f.scrollHeight<=f.clientHeight+1);
  const arm=()=>{const next=open.nextElementSibling,was=open.classList.contains('live'),y=next.getBoundingClientRect().top;let ok=false;open.classList.add('live');
    if(innerWidth>820)for(const z of[1,.95,.9]){open.style.setProperty('--z',z);if(fits()){ok=true;break}}
    B=null;if(!ok){open.classList.remove('live','on');open.style.removeProperty('--z');root.classList.remove('hp','dr');D.style.clipPath='';W.style.transform=''}
    if(ok!==was){p=-1;const d=next.getBoundingClientRect().top-y;if(y<=0&&Math.abs(d)>1){const to=scrollY+d;len?len.scrollTo(to,{immediate:true,force:true}):scrollTo({top:to,behavior:'instant'})}}
    kick()};
  let at=0;const later=()=>{clearTimeout(at);at=setTimeout(arm,120)};addEventListener('resize',later);document.addEventListener('visibilitychange',later);addEventListener('pageshow',later);document.fonts?.ready.then(arm);queueMicrotask(arm);
  door=()=>{if(!open.classList.contains('live'))return false;const r=open.getBoundingClientRect(),vw=root.clientWidth,vh=pin.clientHeight;root.classList.toggle('hp',r.bottom>34);if(r.bottom<0){root.classList.remove('dr');return false}
    if(!B){const q=pin.getBoundingClientRect(),n=now.getBoundingClientRect(),s=spr.getBoundingClientRect();B={l:n.left-q.left,t:n.top-q.top,w:n.width,h:n.height,sx:s.left-q.left+s.width/2,sy:s.bottom-q.top,sh:s.height}}
    const goal=clamp(-r.top/(r.height-vh));if(p<0)p=goal;p+=(goal-p)*.14;const o=io3(clamp(p/.42)),rd=clamp((p-.36)/.5),on=p>.004;open.classList.toggle('on',on);
    if(on)D.style.clipPath=`inset(${lp(B.t,0,o).toFixed(1)}px ${lp(vw-B.l-B.w,0,o).toFixed(1)}px ${lp(vh-B.t-B.h,0,o).toFixed(1)}px ${lp(B.l,0,o).toFixed(1)}px)`;
    D.style.setProperty('--t',clamp((o-.8)/.2).toFixed(3));root.classList.toggle('dr',lp(B.t,0,o)<30&&r.bottom>34);open.style.setProperty('--o',clamp(1-o*3).toFixed(3));open.style.setProperty('--e',o.toFixed(3));
    const g=parseFloat(getComputedStyle(D).paddingLeft),gx=rd*(vw-g*2-60),dx=gx-wx;wx+=dx*.12;const mv=o>.98&&Math.abs(dx)>.8;if(mv){k+=.22;if(Math.abs(dx)>4)f=dx<0?-1:1}
    const s=lp(B.sh/54,Math.max(1.3,vh*.0021),o),x=lp(B.sx,g+30+wx,o)-17.5,y=lp(B.sy,vh*.8+2,o)-54;W.style.transform=`translate3d(${x.toFixed(1)}px,${(y-(mv?Math.abs(Math.sin(k))*5:0)).toFixed(1)}px,0) scale(${(s*f).toFixed(3)},${s.toFixed(3)})`;
    const n=rd*ws.length*1.12;ws.forEach((e,i)=>e.classList.toggle('lit',i<n));return Math.abs(goal-p)>.0006||Math.abs(dx)>.5}}

/* scenes that move one stop at a time: the road and the building */
const scene=(el,arts,bt,draw)=>{el.classList.add('live');const n=arts.length;let p=-1,cur=-1;
  bt.forEach((b,i)=>b.onclick=()=>{const y=el.offsetTop+(el.offsetHeight-innerHeight)*i/(n-1);len?len.scrollTo(y,{duration:1.2}):scrollTo({top:y,behavior:'smooth'})});
  return()=>{const r=el.getBoundingClientRect(),vh=innerHeight;if(r.top>vh||r.bottom<0)return false;const raw=clamp(-r.top/(r.height-vh))*(n-1),f=Math.floor(raw),e=f+io3(clamp((raw-f-.12)/.76));if(p<0)p=e;const d=e-p;p+=d*.13;const i=Math.round(p);
    if(i!==cur){cur=i;arts.forEach((a,k)=>a.classList.toggle('on',k===i));bt.forEach((b,k)=>{k===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current');b.classList.toggle('got',k<=i)})}
    return draw(p,d,i,r)||Math.abs(d)>.002}};

/* the road: I stay in view and the years go past */
const rd0=$('.road');let road=null;if(rd0&&!calm){const strip=$('.strip',rd0),props=$$('.prop',rd0),me=$('.walker',rd0),bt=$$('.asks button',rd0),al=$('.askline',rd0);let k=0,f=1,last=-1;
  props.forEach((e,i)=>e.style.marginLeft=i*100/6+'%');
  road=scene(rd0,$$('.stops article',rd0),bt,(p,d,i)=>{strip.style.transform=`translate3d(${(-p*root.clientWidth).toFixed(1)}px,0,0)`;const mv=Math.abs(d)>.004;if(mv){k+=.24;f=d<0?-1:1}me.style.transform=`translate3d(0,${mv?(-Math.abs(Math.sin(k))*6).toFixed(1):0}px,0) scaleX(${f})`;
    props.forEach((e,j)=>{const a=clamp(1-Math.abs(p-j)*1.9);e.style.setProperty('--a',a.toFixed(3));e.style.visibility=a?'visible':'hidden'});bt.forEach((b,j)=>b.style.setProperty('--f',clamp(p-j+1).toFixed(3)));if(i!==last){last=i;al.textContent=bt[i].textContent}return mv})}

/* the building: the light goes on at the floor I reach */
const deep=$('.deep');let lift=null;if(deep&&!calm){const world=$('.world',deep),rooms=$$('.room',deep),st=$('.stage',deep);let step=0,cy=0;const run=scene(deep,$$('article',deep),$$('.floors button',deep),(p,d,i)=>{world.style.transform=`translate3d(0,${(cy-p*step).toFixed(1)}px,0)`;$('.lift',deep).style.setProperty('--sw',(d*9).toFixed(2)+'deg');rooms.forEach((m,k)=>m.classList.toggle('on',k===i))});
  const size=()=>{step=rooms[1].offsetTop-rooms[0].offsetTop;cy=(innerWidth<821?st.clientHeight*.32:st.clientHeight*.52)-rooms[0].offsetHeight/2};size();addEventListener('resize',size);
  lift=()=>{const r=deep.getBoundingClientRect();root.classList.toggle('sea',r.top<34&&r.bottom>34);return run()}}

/* one frame loop: it only runs while something moves */
let raf=0;const kick=()=>{raf||=requestAnimationFrame(tick)};
function tick(){raf=0;let busy=false;const vh=innerHeight;
  $$('[data-read],.open:not(.live) [data-door]').forEach(p=>{const r=p.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;const q=calm?1:clamp((vh*.86-r.top)/(r.height+vh*.34)),n=q*p._w.length;p._w.forEach((s,i)=>s.classList.toggle('lit',i<n))});
  for(const f of[door,road,lift])if(f&&f())busy=true;if(busy)kick()}
addEventListener('scroll',kick,{passive:true});addEventListener('resize',kick);document.fonts?.ready.then(kick);kick();setTimeout(kick,1900);

/* the app: press a name to see that screen */
const sh=$('.shots');if(sh){const im=$('img',sh),so=$('source',sh),cp=$('figcaption',sh),bs=$$('button',sh),D=()=>root.dataset.theme==='dark'?'-d':'';let seq=0;
  const show=(b,soft)=>{const n=b.dataset.n,d=D(),k=++seq,l=new Image,go=()=>{if(k!==seq)return;so.srcset=`a/app-${n}-m${d}.webp`;im.src=`a/app-${n}${d}.webp`;im.alt=`The app's ${b.textContent.toLowerCase()} screen`;cp.textContent=b.dataset.c;sh.classList.remove('sw3')};if(soft)sh.classList.add('sw3');l.onload=l.onerror=()=>setTimeout(go,soft&&!calm?180:0);l.src=`a/app-${n}${matchMedia('(max-width:700px)').matches?'-m':''}${d}.webp`};
  const cur=()=>bs.find(b=>b.getAttribute('aria-pressed')==='true')||bs[0];
  bs.forEach(b=>b.onclick=()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));show(b,true)});
  if(im.getAttribute('src')!==`a/app-over${D()}.webp`)show(cur());new MutationObserver(()=>show(cur())).observe(root,{attributes:true,attributeFilter:['data-theme']})}
/* tabs */
const ts=$$('[role=tab]'),ps=$$('[role=tabpanel]');if(ts.length){const show=i=>{ts.forEach((t,k)=>{t.setAttribute('aria-selected',k===i);t.tabIndex=k===i?0:-1});ps.forEach((p,k)=>{p.hidden=k!==i;p.classList.remove('on')});const t=ts[i],bx=t.parentElement;bx.scrollTo({left:t.offsetLeft-bx.offsetLeft-40,behavior:calm?'auto':'smooth'});requestAnimationFrame(()=>requestAnimationFrame(()=>ps[i].classList.add('on')))};
  ts.forEach((t,i)=>{t.onclick=()=>show(i);t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=(i+d+ts.length)%ts.length;show(n);ts[n].focus({preventScroll:true})}}});new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){ps[0].classList.add('on');o.disconnect()}},{threshold:.3}).observe(ps[0])}
/* six disciplines */
const desk=$('.desk');if(desk){const co=JSON.parse(desk.dataset.co),pp=$('.paper',desk),dd=$$('dd',desk),pn=$('.p-name',desk),own=$('.own span',desk),bs=$$('.picks button',desk);bs.forEach((b,i)=>b.onclick=()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));pp.classList.add('sw2');setTimeout(()=>{pn.textContent=co[i][0];dd.forEach((d,k)=>d.textContent=co[i][k+1]);own.textContent=co[i][dd.length+1];pp.classList.remove('sw2')},calm?0:260)})}

/* one dot for each fund: press a measure and I walk to where I stand */
const fu=$('.funds');if(fu){const box=$('.fdots',fu),me=$('.fme',fu),out=$('output',fu),N=100,R=5,ds=[];for(let i=0;i<N;i++){const d=document.createElement('i');d.style.transitionDelay=(i/R|0)*22+'ms';box.append(d);ds.push(d)}
  let now=0,fr=0;const show=b=>{const p=+b.dataset.p,n=Math.round(N*p/100);$$('.fpick button',fu).forEach(x=>x.setAttribute('aria-pressed',x===b));$('.fn',fu).textContent=b.dataset.n;$('.ft',fu).textContent=b.dataset.t;$('.fy',fu).textContent=b.dataset.you;$('.fm',fu).textContent=b.dataset.mid;
    ds.forEach((d,i)=>d.classList.toggle('on',i<n));me.style.left=((n-1)/R|0)/20*100+'%';cancelAnimationFrame(fr);const a=now,t0=performance.now();const f=t=>{const q=calm?1:clamp((t-t0)/900),v=a+(p-a)*(1-(1-q)**3);out.textContent=Math.round(v)+'%';if(q<1)fr=requestAnimationFrame(f);else now=p};fr=requestAnimationFrame(f)};
  const bs=$$('.fpick button',fu);bs.forEach(b=>b.onclick=()=>{if(b.getAttribute('aria-pressed')==='true'){ds.forEach(d=>d.classList.remove('on'));me.style.left='0%';now=0;setTimeout(()=>show(b),calm?0:420)}else show(b)});
  if(calm)show(bs[0]);else{out.textContent='0%';new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();show(bs[0])}},{threshold:.1}).observe($('.fplot',fu))}}

/* smooth wheel scrolling; touch keeps the phone's own */
if(!calm&&window.Lenis){root.style.scrollBehavior='auto';len=new Lenis({autoRaf:true,lerp:.11,allowNestedScroll:true,anchors:{offset:-76}})}

/* the video: opens over the page. A link that ends in #video opens it too */
const fd=$('.film');if(fd&&fd.showModal){const v=$('video',fd),HV='#video';
  const watch=from=>{if(fd.open)return;const a=from&&from.getBoundingClientRect();menu.classList.contains('on')&&setMenu(false);fd.showModal();root.classList.add('lock');len&&len.stop();const p=v.play();p&&p.catch(()=>{});v.focus({preventScroll:true});
    if(a&&a.width&&!calm){const b=v.getBoundingClientRect();v.animate([{transformOrigin:'0 0',transform:`translate(${a.left-b.left}px,${a.top-b.top}px) scale(${a.width/b.width},${a.height/b.height})`},{transformOrigin:'0 0',transform:'none'}],{duration:620,easing:'cubic-bezier(.6,0,.15,1)'})}};
  $$('[data-film]').forEach(a=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();e.stopPropagation();watch(a===W&&W.matches(':hover')?$('.peek',a):$('.still,.dv',a));roll(pk,W,false);dq()}));
  $('.film-x',fd).onclick=()=>fd.close();fd.addEventListener('close',()=>{v.pause();root.classList.remove('lock');len&&len.start();if(location.hash===HV)history.replaceState(null,'',location.pathname+location.search)});
  const W=$('.links .watch'),pk=$('.peek video',W),roll=(v,b,o)=>{if(o){const q=v.play();q&&q.then(()=>b.classList.add('play')).catch(()=>{})}else{v.pause();b.classList.remove('play')}};
  /* pointing at it at the top of the page opens it up without sound */
  if(!calm&&matchMedia('(hover:hover) and (pointer:fine)').matches){const early=()=>setTimeout(()=>{if(!navigator.connection?.saveData)pk.preload='auto'},900);document.readyState==='complete'?early():addEventListener('load',early);W.addEventListener('pointerenter',()=>roll(pk,W,true));W.addEventListener('pointerleave',()=>roll(pk,W,false));W.addEventListener('focus',()=>W.matches(':focus-visible')&&roll(pk,W,true));W.addEventListener('blur',()=>roll(pk,W,false))}
  /* once you scroll it shrinks into the bottom right, and steps aside when the footer is in view */
  const dk=$('.dock'),dvv=$('video',dk),ft=$('footer'),scenes=$$('.road,.deep');let gone=false,was='top',dr=0;try{gone=sessionStorage.getItem('km-dock')==='off'}catch{}
  const dock=()=>{dr=0;const vh=innerHeight,st=scrollY<vh*.3?'top':ft.getBoundingClientRect().top<vh-30?'end':'on',o=st==='on'&&!gone&&!fd.open,had=dk.classList.contains('on');
    dk.classList.toggle('sm',scenes.some(e=>{const r=e.getBoundingClientRect();return e.classList.contains('live')&&r.top<vh*.5&&r.bottom>vh*.6}));
    if(o&&!had){dk.classList.add('on');root.classList.add('docked');const e=dk.firstElementChild;
      if(!calm){const a=$('.still',W).getBoundingClientRect(),d=e.getBoundingClientRect(),q=was==='top'&&a.bottom>0;e.animate(q?[{transformOrigin:'0 0',transform:`translate(${a.left-d.left}px,${a.top-d.top}px) scale(${a.width/d.width})`},{transformOrigin:'0 0',transform:'none'}]:[{transform:'translateY(40px)'},{transform:'none'}],{duration:q?800:420,easing:'cubic-bezier(.5,0,.1,1)'});roll(dvv,dk,true)}}
    else if(!o&&had){dk.classList.remove('on');root.classList.remove('docked');roll(dvv,dk,false)}was=st};
  const dq=()=>{dr||=requestAnimationFrame(dock)};addEventListener('scroll',dq,{passive:true});addEventListener('resize',dq);fd.addEventListener('close',dq);dq();
  $('.dx',dk).onclick=()=>{gone=true;try{sessionStorage.setItem('km-dock','off')}catch{}dock()};
  if(location.hash===HV)watch();addEventListener('hashchange',()=>location.hash===HV&&watch())}
window.KM={$,$$,calm,clamp};
})();
