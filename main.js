// ── CURSOR ──────────────────────────────────
const dot  = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
const grav = document.getElementById('cursorGravity');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX; my=e.clientY;
  dot.style.left=mx+'px'; dot.style.top=my+'px';
  grav.style.left=mx+'px'; grav.style.top=my+'px';
});
(function animRing(){
  rx+=(mx-rx)*.12; ry+=(my-ry)*.12;
  ring.style.left=rx+'px'; ring.style.top=ry+'px';
  requestAnimationFrame(animRing);
})();
document.querySelectorAll('a,button,.project-glass,.achieve-card').forEach(el=>{
  el.addEventListener('mouseenter',()=>{ring.style.transform='translate(-50%,-50%) scale(1.8)';dot.style.transform='translate(-50%,-50%) scale(0)';});
  el.addEventListener('mouseleave',()=>{ring.style.transform='translate(-50%,-50%) scale(1)';dot.style.transform='translate(-50%,-50%) scale(1)';});
});

// ── HERO STARS ──────────────────────────────
const hc=document.getElementById('heroCanvas');
const hx=hc.getContext('2d');
function resizeHero(){hc.width=hc.offsetWidth;hc.height=hc.offsetHeight;}
resizeHero();
window.addEventListener('resize',resizeHero);
const stars=Array.from({length:120},()=>({
  x:Math.random()*2000,y:Math.random()*1000,
  r:Math.random()*1.2+.2,alpha:Math.random()*.4+.1,
  speed:Math.random()*.15+.05,tw:Math.random()*Math.PI*2
}));
const orbs=[
  {x:.15,y:.3,r:180,c:'rgba(107,26,42,.2)'},
  {x:.85,y:.7,r:220,c:'rgba(201,149,108,.07)'},
  {x:.55,y:.15,r:140,c:'rgba(107,26,42,.13)'},
];
(function drawHero(){
  hx.clearRect(0,0,hc.width,hc.height);
  orbs.forEach(o=>{
    const g=hx.createRadialGradient(o.x*hc.width,o.y*hc.height,0,o.x*hc.width,o.y*hc.height,o.r);
    g.addColorStop(0,o.c);g.addColorStop(1,'transparent');
    hx.fillStyle=g;hx.beginPath();hx.arc(o.x*hc.width,o.y*hc.height,o.r,0,Math.PI*2);hx.fill();
  });
  stars.forEach(s=>{
    s.tw+=.02;
    const a=s.alpha*(.7+.3*Math.sin(s.tw));
    hx.beginPath();hx.arc(s.x%hc.width,s.y%hc.height,s.r,0,Math.PI*2);
    hx.fillStyle=`rgba(240,200,180,${a})`;hx.fill();
    s.x-=s.speed; if(s.x<0)s.x=hc.width;
  });
  requestAnimationFrame(drawHero);
})();

// ── CONSTELLATION — fixed sizing ────────────
const cc=document.getElementById('constellationCanvas');
const cx=cc.getContext('2d');

function initConstellation(){
  // Set canvas size from its CSS-rendered size
  cc.width=cc.clientWidth||cc.offsetWidth||window.innerWidth-128;
  cc.height=360;
  buildNodes();
}

const skillDefs=[
  {label:'C',         cat:'lang', rx:.1, ry:.35},
  {label:'C++',       cat:'lang', rx:.18,ry:.6},
  {label:'Python',    cat:'lang', rx:.08,ry:.75},
  {label:'JavaScript',cat:'lang', rx:.28,ry:.8},
  {label:'HTML5',     cat:'web',  rx:.4, ry:.2},
  {label:'CSS3',      cat:'web',  rx:.5, ry:.45},
  {label:'Node.js',   cat:'web',  rx:.42,ry:.7},
  {label:'React',     cat:'web',  rx:.58,ry:.85},
  {label:'Git',       cat:'tool', rx:.68,ry:.25},
  {label:'GitHub',    cat:'tool', rx:.78,ry:.5},
  {label:'VS Code',   cat:'tool', rx:.7, ry:.72},
  {label:'Node.express',cat:'tool', rx:.7, ry:.72},

  {label:'DSA',       cat:'core', rx:.88,ry:.2},
  {label:'OOP',       cat:'core', rx:.93,ry:.48},
  {label:'DBMS',      cat:'core', rx:.87,ry:.7},
  {label:'Digital Logic',cat:'core',rx:.76,ry:.88},
];
const catColor={lang:'#c9956c',web:'#c9956c',tool:'#e8b49a',core:'#8b2635'};
let nodes=[];

function buildNodes(){
  const W=cc.width, H=cc.height;
  nodes=skillDefs.map(s=>({
    ...s,
    px:s.rx*W, py:s.ry*H,
    vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,
    pulse:Math.random()*Math.PI*2,
    hovered:false
  }));
}

cc.addEventListener('mousemove',e=>{
  const r=cc.getBoundingClientRect();
  const mx=e.clientX-r.left,my=e.clientY-r.top;
  nodes.forEach(n=>{n.hovered=Math.hypot(n.px-mx,n.py-my)<45;});
});
cc.addEventListener('mouseleave',()=>nodes.forEach(n=>n.hovered=false));

(function drawConstellation(){
  const W=cc.width,H=cc.height;
  cx.clearRect(0,0,W,H);
  // subtle grid
  for(let x=0;x<W;x+=40)for(let y=0;y<H;y+=40){
    cx.beginPath();cx.arc(x,y,.8,0,Math.PI*2);
    cx.fillStyle='rgba(201,149,108,.04)';cx.fill();
  }
  // edges
  nodes.forEach((a,i)=>{
    nodes.slice(i+1).forEach(b=>{
      const d=Math.hypot(a.px-b.px,a.py-b.py);
      const maxD=W*.22;
      if(d<maxD){
        const alpha=.15*(1-d/maxD);
        const hi=a.hovered||b.hovered;
        cx.beginPath();cx.moveTo(a.px,a.py);cx.lineTo(b.px,b.py);
        cx.strokeStyle=hi?`rgba(201,149,108,${alpha*6})`:`rgba(107,26,42,${alpha})`;
        cx.lineWidth=hi?1.5:.5;cx.stroke();
      }
    });
  });
  // nodes
  nodes.forEach(n=>{
    n.pulse+=.025;
    const pulse=1+.12*Math.sin(n.pulse);
    const r=n.hovered?18:6*pulse;
    if(n.hovered){
      const g=cx.createRadialGradient(n.px,n.py,0,n.px,n.py,40);
      g.addColorStop(0,'rgba(201,149,108,.5)');g.addColorStop(1,'transparent');
      cx.fillStyle=g;cx.beginPath();cx.arc(n.px,n.py,40,0,Math.PI*2);cx.fill();
    }
    cx.beginPath();cx.arc(n.px,n.py,r*.4,0,Math.PI*2);
    cx.fillStyle=n.hovered?catColor[n.cat]:'rgba(201,149,108,.7)';cx.fill();
    cx.beginPath();cx.arc(n.px,n.py,r*.9,0,Math.PI*2);
    cx.strokeStyle=catColor[n.cat];cx.lineWidth=n.hovered?1.5:.6;cx.stroke();
    cx.font=n.hovered?'600 13px Space Grotesk':'11px Space Grotesk';
    cx.fillStyle=n.hovered?catColor[n.cat]:'rgba(240,208,192,.65)';
    cx.textAlign='center';cx.fillText(n.label,n.px,n.py-r*1.5);
    // drift
    if(!n.hovered){
      n.px+=n.vx;n.py+=n.vy;
      if(n.px<50||n.px>W-50)n.vx*=-1;
      if(n.py<25||n.py>H-25)n.vy*=-1;
    }
  });
  requestAnimationFrame(drawConstellation);
})();

// ── TYPING ──────────────────────────────────
const phrases=[
  'developing things that actually work.',
  'sharpening DSA on CodeChef daily.',
  'building full-stack web apps.',
  'competing in hackathons.',
  'learning in public. 🔥',
  'open to internships.',
];
let pi=0,ci=0,deleting=false,waiting=false;
const typedEl=document.getElementById('typed');
(function type(){
  if(waiting)return;
  const p=phrases[pi];
  if(!deleting){
    typedEl.textContent=p.slice(0,++ci);
    if(ci===p.length){waiting=true;setTimeout(()=>{waiting=false;deleting=true;type();},2000);return;}
  } else {
    typedEl.textContent=p.slice(0,--ci);
    if(ci===0){deleting=false;pi=(pi+1)%phrases.length;}
  }
  setTimeout(type,deleting?35:75);
})();

// ── SCROLL REVEAL — only non-hero elements ──
const reveals=document.querySelectorAll('.reveal-up');
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const sibs=[...e.target.parentElement.children].filter(c=>c.classList.contains('reveal-up'));
      const idx=sibs.indexOf(e.target);
      setTimeout(()=>e.target.classList.add('visible'),idx*120);
    }
  });
},{threshold:.1});
reveals.forEach(el=>obs.observe(el));

// ── NAV ─────────────────────────────────────
window.addEventListener('scroll',()=>{
  document.getElementById('navbar').classList.toggle('scrolled',window.scrollY>60);
});

// ── 3D TILT ─────────────────────────────────
document.querySelectorAll('.project-glass').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5;
    const y=(e.clientY-r.top)/r.height-.5;
    card.style.transform=`translateY(-8px) rotateX(${-y*8}deg) rotateY(${x*8}deg)`;
  });
  card.addEventListener('mouseleave',()=>{card.style.transform='';});
});

// ── TERMINAL REVEAL ──────────────────────────
const termObs=new IntersectionObserver(entries=>{
  if(entries[0].isIntersecting){
    document.querySelectorAll('.t-line,.t-output').forEach((l,i)=>{
      l.style.opacity='0';
      setTimeout(()=>{l.style.opacity='1';l.style.transition='opacity .3s';},i*180);
    });
    termObs.disconnect();
  }
},{threshold:.3});
termObs.observe(document.getElementById('contact'));

// ── HAMBURGER ────────────────────────────────
document.getElementById('hamburger').addEventListener('click',()=>{
  const nl=document.querySelector('.nav-links');
  const open=nl.style.display==='flex';
  nl.style.cssText=open?'':
    'display:flex;flex-direction:column;position:fixed;top:70px;left:0;width:100%;background:rgba(5,5,8,.97);padding:24px;border-bottom:1px solid rgba(201,149,108,.15);z-index:999;gap:20px;';
});

// ── SMOOTH SCROLL ────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const t=document.querySelector(a.getAttribute('href'));
    if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'});}
    document.querySelector('.nav-links').style.display='';
  });
});

// ── INIT after fonts/layout settle ───────────
window.addEventListener('load',()=>{
  setTimeout(initConstellation,200);
});
window.addEventListener('resize',()=>initConstellation());
