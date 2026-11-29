(()=>{document.documentElement.classList.add('js');
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
/* waffle: one square per percent, lit one by one like a stop-motion count */
document.querySelectorAll('.waffle').forEach(w=>{const to=+w.dataset.to;w.innerHTML='<i class="on"></i>'+'<i></i>'.repeat(99);const cells=[...w.children];const num=w.parentElement.querySelector('[data-num]');
 const set=n=>{cells.forEach((c,i)=>c.classList.toggle('on',i<n));if(num)num.firstChild.nodeValue=n};
 if(reduce){set(to);return}
 new IntersectionObserver((es,ob)=>{if(es[0].isIntersecting){ob.disconnect();let n=1;const t=setInterval(()=>{if(document.body.classList.contains('paused'))return;n++;set(n);if(n>=to)clearInterval(t)},70)}},{threshold:.5}).observe(w)});
document.querySelectorAll('.waffle').forEach(w=>{const num=w.parentElement.querySelector('[data-num]');if(num&&!reduce)num.firstChild.nodeValue=1});
/* chefee: pot timers tick */
document.querySelectorAll('[data-timer]').forEach(el=>{let s=+el.dataset.timer;const f=()=>{const m=Math.floor(s/60),r=s%60;el.textContent=String(m).padStart(2,'0')+':'+String(r).padStart(2,'0')};f();if(reduce)return;setInterval(()=>{if(document.body.classList.contains('paused'))return;s=s>0?s-1:+el.dataset.timer;f()},1000)});
const pb=document.getElementById('pause');if(pb)pb.onclick=()=>{const p=document.body.classList.toggle('paused');pb.setAttribute('aria-pressed',p);pb.textContent=p?'Play motion':'Pause motion'};
})();

document.querySelectorAll('[data-pick]').forEach(p=>{const im=[...p.querySelectorAll('img')],bs=[...p.querySelectorAll('.pdots button')],lab=p.dataset.labels.split('|'),pl=p.querySelector('.plabel');let i=0,stop=false,hov=false;
 const show=n=>{i=(n+im.length)%im.length;im.forEach((x,k)=>x.classList.toggle('on',k===i));bs.forEach((b,k)=>b.setAttribute('aria-current',String(k===i)));pl.textContent=lab[i]};
 bs.forEach((b,k)=>b.addEventListener('click',()=>{stop=true;show(k)}));
 p.addEventListener('mouseenter',()=>hov=true);p.addEventListener('mouseleave',()=>hov=false);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(stop||hov||document.hidden||document.body.classList.contains('paused'))return;show(i+1)},3200)});
