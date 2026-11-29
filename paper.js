/* paper.js: synthesised paper-crumple sound (no audio files), mute toggle, nav hook.
   SOUND_DEFAULT: true = on until the visitor mutes it. Flip to false for silent-by-default. */
(()=>{
const SOUND_DEFAULT=true,KEY='inbal-sound';
let on=SOUND_DEFAULT;try{const v=localStorage.getItem(KEY);if(v!==null)on=v==='1'}catch(e){}
let ctx,buf;
function init(){if(ctx)return true;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
 ctx=new AC();buf=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return true}
function burst(t,dur,freq,q,gain,dest){const s=ctx.createBufferSource();s.buffer=buf;
 const f=ctx.createBiquadFilter();f.type='bandpass';f.frequency.value=freq;f.Q.value=q;
 const g=ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(gain,t+.0015);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 s.connect(f);f.connect(g);g.connect(dest);s.start(t,Math.random()*.5,dur+.02)}
function crumple(){if(!on||!init())return;if(ctx.state==='suspended')ctx.resume();
 const t0=ctx.currentTime+.005,out=ctx.createGain();out.gain.value=.9;
 const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=9000;out.connect(lp);lp.connect(ctx.destination);
 /* squeeze: a short low rustle, then a swell of mid noise */
 burst(t0,.16,700,.6,.35,out);
 burst(t0,.42,2600,.5,.22,out);
 /* crackles: many tiny clicks, denser early, each at a different pitch */
 const n=14+Math.floor(Math.random()*8);
 for(let i=0;i<n;i++){const at=t0+Math.pow(Math.random(),1.6)*.42;
  burst(at,.004+Math.random()*.018,1500+Math.random()*5500,.9+Math.random()*1.6,.18+Math.random()*.5,out)}}
window.paperSound={play:crumple,set(v){on=!!v;try{localStorage.setItem(KEY,on?'1':'0')}catch(e){}}};
/* toggle button, placed next to "Pause motion" */
function mount(){const p=document.getElementById('pause');const b=document.createElement('button');b.id='snd';b.className='pause';b.type='button';
 const lab=()=>{b.textContent=on?'Sound on':'Sound off';b.setAttribute('aria-pressed',String(on))};lab();
 b.style.marginRight='10px';
 b.addEventListener('click',()=>{window.paperSound.set(!on);lab()});
 if(p){if(getComputedStyle(p).position==='fixed'){p.style.right='20px';b.style.cssText+=';position:fixed;bottom:20px;z-index:20;right:'+(p.offsetWidth+32)+'px'}p.insertAdjacentElement('beforebegin',b)}
 else{b.style.cssText+=';position:fixed;right:20px;bottom:20px;z-index:30';document.body.appendChild(b)}}
/* only the Resume link crumples, then goes. Page changes wait ~220ms so the sound is not cut off. */
document.addEventListener('click',e=>{
 const a=e.target.closest('a');if(!a||!/(^|\/)resume(\.html)?([?#]|$)/i.test(a.getAttribute('href')||''))return;
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank'||e.button)return;
 crumple();
 const h=a.getAttribute('href')||'';
 if(!on||h===''||h.startsWith('#')||/^(mailto:|tel:)/.test(h))return;
 let u;try{u=new URL(a.href,location.href)}catch(x){return}
 if(u.origin!==location.origin||(u.pathname===location.pathname&&u.hash))return;
 e.preventDefault();setTimeout(()=>{location.href=a.href},220)});
if(document.readyState!=='loading')mount();else addEventListener('DOMContentLoaded',mount);
})();
