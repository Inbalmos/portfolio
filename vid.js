/* Muted looping prototype clips. Play only while visible, honor reduced motion and the Pause motion button. */
(()=>{const vs=[...document.querySelectorAll('video[data-loop]')];if(!vs.length)return;vs.forEach(v=>{const r=parseFloat(v.dataset.rate);if(r){v.defaultPlaybackRate=r;v.playbackRate=r;v.addEventListener('loadedmetadata',()=>{v.playbackRate=r})}});
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const paused=()=>document.body.classList.contains('paused');
const vis=new WeakMap();
const hidden=v=>{const sv=v.closest('.sv');return !!sv&&document.documentElement.classList.contains('split')&&!sv.classList.contains('on')};
const sync=v=>{if(reduce||paused()||!vis.get(v)||hidden(v)){v.pause();return}const p=v.play();if(p&&p.catch)p.catch(()=>{})};
if(reduce){vs.forEach(v=>{v.removeAttribute('autoplay');v.pause()});return}
const io=new IntersectionObserver(es=>es.forEach(e=>{vis.set(e.target,e.isIntersecting);sync(e.target)}),{threshold:.25});
vs.forEach(v=>{v.muted=true;io.observe(v)});
new MutationObserver(()=>vs.forEach(sync)).observe(document.body,{attributes:true,attributeFilter:['class']});
document.querySelectorAll('.sv').forEach(sv=>new MutationObserver(()=>vs.forEach(sync)).observe(sv,{attributes:true,attributeFilter:['class']}));
document.addEventListener('visibilitychange',()=>vs.forEach(sync));})();
