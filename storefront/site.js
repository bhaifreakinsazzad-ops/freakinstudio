const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.card,.offer,.step,.work-item,.stat,.strip').forEach(el=>{el.classList.add('reveal');io.observe(el)});

// Preloader
window.addEventListener('load',()=>setTimeout(()=>document.getElementById('preloader')?.classList.add('done'),450));
setTimeout(()=>document.getElementById('preloader')?.classList.add('done'),2600);
// Cursor glow (desktop)
const glow=document.getElementById('cursorGlow');
if(glow&&matchMedia('(pointer:fine)').matches){addEventListener('mousemove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'})}
// 3D card tilt
document.querySelectorAll('.card').forEach(card=>{
  card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    card.style.transform=`perspective(900px) rotateY(${x*7}deg) rotateX(${-y*7}deg) translateY(-6px)`});
  card.addEventListener('mouseleave',()=>card.style.transform='');
});
// Count-up stats
document.querySelectorAll('.stat b').forEach(el=>{
  const m=el.textContent.match(/^(\d+)(.*)$/); if(!m) return;
  const target=+m[1], suffix=m[2]; let n=0;
  const tick=()=>{n+=Math.max(1,Math.ceil(target/24)); if(n>=target){el.textContent=target+suffix}else{el.textContent=n+suffix;requestAnimationFrame(tick)}};
  new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){tick();o.disconnect()}}).observe(el);
});

// Gold dust particles
const cv=document.getElementById('particles');
if(cv){const ctx=cv.getContext('2d');let W,H,ps=[];
const resize=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};
resize();addEventListener('resize',resize);
for(let i=0;i<55;i++)ps.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.8+.4,s:Math.random()*.35+.08,o:Math.random()*.5+.15});
(function draw(){ctx.clearRect(0,0,W,H);ps.forEach(p=>{p.y-=p.s;if(p.y<-4){p.y=H+4;p.x=Math.random()*W}
ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fillStyle=`rgba(217,189,129,${p.o})`;ctx.fill()});requestAnimationFrame(draw)})();}
// Hero parallax
const panel=document.querySelector('.hero-panel');
if(panel&&matchMedia('(pointer:fine)').matches){panel.addEventListener('mousemove',e=>{
const r=panel.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
panel.querySelector('.inner').style.transform=`translate(${x*10}px,${y*8}px)`;});
panel.addEventListener('mouseleave',()=>panel.querySelector('.inner').style.transform='');}

// FAQ accordion
document.querySelectorAll('.faq-item button').forEach(b=>b.addEventListener('click',()=>{
  const item=b.parentElement, ans=item.querySelector('.ans'), open=item.classList.toggle('open');
  ans.style.maxHeight=open?ans.scrollHeight+'px':'0';
}));
// Magnetic buttons (desktop)
if(matchMedia('(pointer:fine)').matches)document.querySelectorAll('a.btn').forEach(btn=>{
  btn.addEventListener('mousemove',e=>{const r=btn.getBoundingClientRect();
    btn.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.14}px,${(e.clientY-r.top-r.height/2)*.22-2}px)`});
  btn.addEventListener('mouseleave',()=>btn.style.transform='');
});
// Back to top
const toTop=document.getElementById('toTop');
if(toTop){addEventListener('scroll',()=>toTop.classList.toggle('show',scrollY>600));
toTop.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));}

// Headline word reveal
const h1=document.querySelector('.hero-panel h1');
if(h1){const walk=node=>{[...node.childNodes].forEach(n=>{
  if(n.nodeType===3){const frag=document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach(part=>{if(part.trim()){const s=document.createElement('span');s.className='w';s.textContent=part;frag.appendChild(s)}else frag.appendChild(document.createTextNode(part))});
    node.replaceChild(frag,n);}
  else if(n.nodeType===1) walk(n);})};
  walk(h1);
  h1.querySelectorAll('.w').forEach((w,i)=>w.style.animationDelay=(i*.09)+'s');
}
// Currency toggle (home offer cards)
const toggle=document.querySelector('.cur-toggle');
if(toggle){toggle.addEventListener('click',e=>{
  const btn=e.target.closest('button'); if(!btn) return;
  toggle.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===btn));
  const cur=btn.dataset.cur;
  document.querySelectorAll('.price[data-bdt]').forEach(p=>{
    p.innerHTML=cur==='usd'?p.dataset.usd:p.dataset.bdt;
  });
});}
