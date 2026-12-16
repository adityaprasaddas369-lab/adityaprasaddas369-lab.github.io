'use strict';
const navLinks = [...document.querySelectorAll('#navlinks a')];
const progress = document.querySelector('.reading-progress');
const sections = [...document.querySelectorAll('main section[id]')].filter(s => ['home','about','skills','work','roadmap','activity','contact'].includes(s.id));
let scrollFrame = 0;
function updateNav() {
  const offset = document.querySelector('header').offsetHeight + 55;
  let current = 'home';
  for (const sec of sections) if (sec.getBoundingClientRect().top <= offset) current = sec.id;
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) current = 'contact';
  if (current === 'roadmap' || current === 'activity') current = 'work';
  for (const link of navLinks) {
    const active = link.hash === '#' + current;
    link.classList.toggle('active',active);
    if(active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (max > 0 ? Math.min(100, scrollY / max * 100) : 0) + '%';
  scrollFrame = 0;
}
function queueNav(){if(!scrollFrame) scrollFrame=requestAnimationFrame(updateNav)}
addEventListener('scroll',queueNav,{passive:true});
addEventListener('resize',queueNav);updateNav();
document.querySelectorAll('.project-art i').forEach((el,i)=>el.style.setProperty('--i',i%7));
const canvas = document.getElementById('hero-canvas');
if(canvas && canvas.getContext('2d')){
 const ctx=canvas.getContext('2d');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let w=0,h=0,visible=true,frame=0;
 const dots=Array.from({length:130},(_,i)=>({u:((i*73)%137)/137-.5,v:((i*41)%139)/139-.5,phase:i*.47,size:1+(i%4)*.55}));
 function resizeCanvas(){const r=canvas.getBoundingClientRect();w=r.width;h=r.height;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);draw(0)}
 function draw(t){
  ctx.clearRect(0,0,w,h);
  const a=Math.min(w,h)*.84;
  for(const p of dots){
    const u=p.u, v=p.v, time=t*.00035;
    const x=w/2+u*a*1.2+Math.sin(v*8+time+p.phase)*a*.045;
    const y=h/2+v*a+Math.cos(u*9+time+p.phase)*a*.07;
    const fade=Math.max(0,1-Math.hypot(u,v)*1.24);
    ctx.fillStyle='rgba(102,190,255,'+(fade*(.25+.32*(1+Math.sin(time+p.phase))/2))+')';
    ctx.beginPath();ctx.arc(x,y,p.size,0,Math.PI*2);ctx.fill();
  }
  for(let line=0;line<3;line++){
    ctx.beginPath();
    for(let i=0;i<=80;i++){const x=w*i/80,y=h*.51+Math.sin(i/80*8+line*.7+t*.0006)*h*.12+(line-1)*h*.12; i===0?ctx.moveTo(x,y):ctx.lineTo(x,y)}
    ctx.strokeStyle='rgba(86,162,247,.10)';ctx.lineWidth=1;ctx.stroke();
  }
 }
 function tick(t){frame=0;draw(t);if(visible&&!motion.matches&&!document.hidden)frame=requestAnimationFrame(tick)}
 function sync(){if(frame)cancelAnimationFrame(frame);frame=0;if(visible&&!motion.matches&&!document.hidden)frame=requestAnimationFrame(tick);else draw(0)}
 new ResizeObserver(resizeCanvas).observe(canvas);
 if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()}).observe(canvas);
 motion.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);resizeCanvas();sync();
}
