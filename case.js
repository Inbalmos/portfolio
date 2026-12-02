(()=>{document.documentElement.classList.add('js');
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
/* waffle: one square per percent, lit one by one like a stop-motion count */
document.querySelectorAll('.waffle').forEach(w=>{const to=+w.dataset.to;w.innerHTML='<i class="on"></i>'+'<i></i>'.repeat(99);const cells=[...w.children];const num=w.parentElement.querySelector('[data-num]');
 const set=n=>{cells.forEach((c,i)=>c.classList.toggle('on',i<n));if(num)num.firstChild.nodeValue=n};
 if(reduce){set(to);return}
 const run=()=>{let n=1;const t=setInterval(()=>{if(document.body.classList.contains('paused'))return;n++;set(n);if(n>=to)clearInterval(t)},70)};
 const sv=w.closest('.sv');let started=false;const go=()=>{if(started)return;started=true;run()};
 if(sv&&document.documentElement.classList.contains('split')){if(sv.classList.contains('on'))go();else sv.addEventListener('svon',go,{once:true})}
 else new IntersectionObserver((es,ob)=>{if(es[0].isIntersecting){ob.disconnect();go()}},{threshold:.5}).observe(w)});
document.querySelectorAll('.waffle').forEach(w=>{const num=w.parentElement.querySelector('[data-num]');if(num&&!reduce)num.firstChild.nodeValue=1});
/* chefee: pot timers tick */
document.querySelectorAll('[data-timer]').forEach(el=>{let s=+el.dataset.timer;const f=()=>{const m=Math.floor(s/60),r=s%60;el.textContent=String(m).padStart(2,'0')+':'+String(r).padStart(2,'0')};f();if(reduce)return;setInterval(()=>{if(document.body.classList.contains('paused'))return;s=s>0?s-1:+el.dataset.timer;f()},1000)});
const pb=document.getElementById('pause');if(pb)pb.onclick=()=>{const p=document.body.classList.toggle('paused');pb.setAttribute('aria-pressed',p);pb.textContent=p?'Play motion':'Pause motion'};
})();

document.querySelectorAll('[data-pick]').forEach(p=>{const im=[...p.querySelectorAll('img')],bs=[...p.querySelectorAll('.pdots button')],lab=p.dataset.labels.split('|'),pl=p.querySelector('.plabel');let i=0,stop=false,hov=false;
 const show=n=>{i=(n+im.length)%im.length;im.forEach((x,k)=>x.classList.toggle('on',k===i));bs.forEach((b,k)=>b.setAttribute('aria-current',String(k===i)));pl.textContent=lab[i]};
 bs.forEach((b,k)=>b.addEventListener('click',()=>{stop=true;show(k)}));
 /* swipe the mockup to move between screens; vertical scrolling is left to the browser */
 const ph=p.querySelector('.ph');if(ph){let sx=0,sy=0,on=false;
  ph.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;on=true});
  ph.addEventListener('pointerup',e=>{if(!on)return;on=false;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.4){stop=true;show(i+(dx<0?1:-1))}});
  ph.addEventListener('pointercancel',()=>{on=false})}
 p.addEventListener('mouseenter',()=>hov=true);p.addEventListener('mouseleave',()=>hov=false);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(stop||hov||document.hidden||document.body.classList.contains('paused'))return;show(i+1)},3200)});

/* ---- story: text scrolls on the left, the visual on the right changes ---- */
(()=>{const st=[...document.querySelectorAll('.st')],stage=document.getElementById('stagebox');if(!st.length||!stage)return;
const root=document.documentElement,mq=matchMedia('(min-width:960px)');
const its=[...document.querySelectorAll('.it')],U=its.length?its:st;
const own=st.map(s=>s.querySelector('.sv'));
const visFor=i=>{for(let k=i;k>=0;k--)if(own[k])return own[k];return own.find(Boolean)};
const links=[...document.querySelectorAll('.snav a')];
let cur=-1;
function activate(i){if(i===cur)return;cur=i;const si=Math.max(0,st.indexOf(U[i].closest('.st')));st.forEach((s,k)=>s.classList.toggle('act',k===si));
 const v=visFor(si);own.forEach(x=>{if(!x)return;const on=x===v;if(on&&!x.classList.contains('on'))x.dispatchEvent(new Event('svon'));x.classList.toggle('on',on)});
 pin(i);stackUpdate(i);const g=U[i].dataset.g;links.forEach(a=>a.toggleAttribute('aria-current',a.dataset.g===g));
 if(!root.classList.contains('split')){}}
const pinEl=document.querySelector('.pins'),pt=pinEl&&pinEl.querySelector('.pt'),ps=pinEl&&pinEl.querySelector('.ps');let lastT='';
function pin(i){if(!pinEl)return;const d=U[i].dataset;if(d.t!==lastT){lastT=d.t;pt.textContent=d.t;pt.classList.remove('sw');void pt.offsetWidth;pt.classList.add('sw')}
 if(ps.dataset.k!==d.sub){ps.dataset.k=d.sub;ps.innerHTML=d.sub;ps.hidden=!d.sub;ps.classList.remove('sw');void ps.offsetWidth;ps.classList.add('sw')}}
const tst=document.querySelector('.tstack ol');let lis=[];
if(tst){U.forEach((s,k)=>{const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.textContent=s.dataset.title;b.addEventListener('click',()=>scrollTo({top:s.getBoundingClientRect().top+scrollY-innerHeight*.2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));li.appendChild(b);tst.appendChild(li);lis.push(li)})}
function stackUpdate(i){if(!tst)return;tst.style.transform='translateY('+((1-i)*32)+'px)';lis.forEach((li,k)=>li.dataset.d=Math.max(-9,Math.min(9,k-i)))}
function layout(){if(mq.matches){root.classList.add('split');own.forEach(v=>v&&stage.appendChild(v))}else{root.classList.remove('split');own.forEach((v,i)=>v&&st[i].appendChild(v));own.forEach(v=>v&&v.classList.remove('on'))}cur=-1;activate(Math.max(0,idx))}
let idx=0;
const line=()=>innerHeight*(document.body.classList.contains('v6')?.42:.5);
function pickActive(){if(!root.classList.contains('split'))return;const L=line();let a=0;for(let k=0;k<U.length;k++){if(U[k].getBoundingClientRect().top<=L)a=k;else break}idx=a;activate(a)}
let pk=0;const reqPick=()=>{if(!pk)pk=requestAnimationFrame(()=>{pk=0;pickActive()})};addEventListener('scroll',reqPick,{passive:true});addEventListener('resize',reqPick);
links.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const t=st.find(s=>s.dataset.g===a.dataset.g);if(t)t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'})}));
mq.addEventListener('change',()=>{layout();pickActive()});layout();pickActive();
/* fade follows the reading line: full strength while a step crosses mid-screen, dim as it moves away */
let tk=0;function fade(){tk=0;if(document.body.classList.contains('v6'))return;const sp=root.classList.contains('split'),vh=innerHeight,m=vh/2;st.forEach(s=>{if(!sp){s.style.removeProperty('--o');s.style.removeProperty('--b');return}const r=s.getBoundingClientRect(),d=r.top>m?r.top-m:r.bottom<m?m-r.bottom:0,k=Math.min(1,d/(vh*.22)),o=1-k*.74;s.style.setProperty('--o',o.toFixed(3));if(pinEl){const sx=s.querySelector('.stx'),bx={top:sx.getBoundingClientRect().top+parseFloat(getComputedStyle(sx).paddingTop)},pr=pinEl.querySelector('.pin-in').getBoundingClientRect(),pb=pr.bottom+14,m=Math.max(0,Math.min(1,(bx.top-(pb-10))/70)),m2=Math.max(0,Math.min(1,(vh*.97-bx.top)/(vh*.1)));s.style.setProperty('--m',Math.min(m,m2).toFixed(3))}s.style.setProperty('--b',(k*1.1).toFixed(2)+'px')})}
const req=()=>{if(!tk)tk=requestAnimationFrame(fade)};addEventListener('scroll',req,{passive:true});addEventListener('resize',req);fade();
/* hint for screens that scroll sideways */
function hints(){own.forEach(v=>{if(!v)return;const t=v.querySelector('.tile.cmp');if(!t||v.querySelector('.hint'))return;const h=document.createElement('span');h.className='hint';h.textContent='Scroll sideways for the next screen \u2192';h.hidden=true;v.appendChild(h);const chk=()=>{const more=t.scrollWidth>t.clientWidth+40&&t.scrollLeft<60;h.hidden=!more;t.classList.toggle('more',t.scrollWidth>t.clientWidth+40&&t.scrollLeft+t.clientWidth<t.scrollWidth-8)};t.addEventListener('scroll',chk,{passive:true});addEventListener('resize',chk);setTimeout(chk,300);setInterval(chk,700);new ResizeObserver(chk).observe(t)})}
/* hints() is no longer called: the screens no longer scroll sideways */
})();

/* End of the story: fade out the bottom title stack and gradient as soon as the Previous / Next links come into view, so they are never dimmed. */
(()=>{const pn=document.querySelector('.pn');if(!pn||!document.body.classList.contains('v6'))return;
const root=document.documentElement,upd=()=>{root.classList.toggle('endzone',pn.getBoundingClientRect().top<innerHeight-40)};
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd()})();
