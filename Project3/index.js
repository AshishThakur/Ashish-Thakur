/* ---------- Right-click / inspect protection ---------- */
document.addEventListener("contextmenu",e=>{
  if(e.target.closest("input,textarea"))return;
  e.preventDefault();
});
document.addEventListener("dragstart",e=>{if(e.target.tagName==="IMG")e.preventDefault()});
document.addEventListener("keydown",e=>{
  const k=e.key.toLowerCase();
  if(e.key==="F12"||(e.ctrlKey&&e.shiftKey&&["i","j","c"].includes(k))||(e.ctrlKey&&["u","s"].includes(k)))e.preventDefault();
});

/* ---------- Projects data ---------- */
const P=[
 {t:"TERRAX Offroad",ty:"WordPress",c:"Landing Page",d:"Dark green and lime 4x4 offroad website with a gallery and sticky navbar.",u:"https://mynewdesign.42web.io/?i=1"},
 {t:"FLORIA",ty:"React",c:"Editorial Design",d:"Black editorial design with a cursor-reveal hero and scroll story animations.",u:"https://hg-design.vercel.app/"},
 {t:"Manali Taxi Service",ty:"Tailwind CSS",c:"Taxi Service",d:"Responsive taxi booking website with tour packages and quick enquiry.",u:"https://manali-taxi-service.vercel.app/"},
 {t:"Pro Service",ty:"React",c:"Services Website",d:"Modern services website with a fast, component-based interface.",u:"https://vite-project-tau-ashy.vercel.app/"},
 {t:"Bhuntar Taxi Service",ty:"HTML/CSS/JS",c:"Taxi Service",d:"Lightweight taxi site built with pure HTML, CSS and JavaScript.",u:"https://ashishthakur.github.io/Bhuntar-taxi/"},
 {t:"Sysware Infotech",ty:"Node.js",c:"Web App",d:"Node.js and Express company website with multiple pages.",u:"https://syswareinfotechparttw.onrender.com/"},
 {t:"Jewellery Website",ty:"WordPress",c:"WordPress Website",d:"WordPress website with a clean, modern design and responsive layout.",u:"https://hgdesign.kesug.com/"}
];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const hover=matchMedia("(hover:hover)").matches;
let af="All";

function tilt(sel,amt){
  if(!hover||!window.gsap)return;
  $$(sel).forEach(c=>{
    c.addEventListener("mousemove",e=>{const r=c.getBoundingClientRect();gsap.to(c,{rotateY:((e.clientX-r.left)/r.width-.5)*amt,rotateX:-((e.clientY-r.top)/r.height-.5)*amt,transformPerspective:1000,duration:.4})});
    c.addEventListener("mouseleave",()=>gsap.to(c,{rotateX:0,rotateY:0,duration:.7,ease:"power3.out"}));
  });
}
function list(){
  const l=P.filter(p=>af==="All"||p.ty===af);
  $("#pl").innerHTML=l.map((p,n)=>{const i=String(n+1).padStart(2,"0");return `<a href="${esc(p.u)}" target="_blank" rel="noopener noreferrer" class="pr spot group relative flex min-h-[260px] flex-col justify-between gap-8 rounded-[1.75rem] border border-white/15 bg-white/[.03] p-6 transition-colors duration-500 hover:border-brand md:min-h-[320px] md:p-7" style="transform-style:preserve-3d">
  <span class="pointer-events-none absolute -bottom-6 right-4 font-display text-[9rem] font-extrabold leading-none text-white/[.04] transition group-hover:text-brand/20">${i}</span>
  <div class="relative flex items-start justify-between"><span class="font-display text-lg font-bold text-brand">${i}</span><span class="grid h-12 w-12 place-items-center rounded-full border border-white/25 text-lg transition duration-300 group-hover:-rotate-45 group-hover:border-brand group-hover:bg-brand">→</span></div>
  <div class="relative"><h3 class="font-display text-[28px] font-extrabold leading-none tracking-tight md:text-4xl">${esc(p.t)}</h3><p class="mt-3 max-w-sm text-sm text-zinc-400">${esc(p.d)}</p><div class="mt-5 flex flex-wrap gap-2"><span class="chip">${esc(p.c)}</span><span class="chip">${esc(p.ty)}</span></div></div></a>`}).join("");
  if(window.gsap)gsap.from(".pr",{y:50,opacity:0,duration:.8,stagger:.08,ease:"power3.out"});
  tilt(".pr",6);
}
function filt(){$("#fl").innerHTML=["All",...new Set(P.map(p=>p.ty))].map(x=>`<button type="button" class="btn sm${x===af?" on":""}" data-f="${esc(x)}">${esc(x)}</button>`).join("")}
$("#fl").addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(!b)return;af=b.dataset.f;filt();list();if(window.ScrollTrigger)ScrollTrigger.refresh()});
filt();list();

/* ---------- Marquees, about text ---------- */
$("#mq").innerHTML=Array(2).fill(["UI/UX Design","Frontend","React","Shopify","Node.js","WordPress","Tailwind","Motion","Landing Pages"].map(x=>`<span>${x}</span><span class="text-ink">✦</span>`).join("")).join("");
$("#mq2").innerHTML=Array(4).fill(["Design","Develop","Deliver"].map(x=>`<span>${x}</span><span>✦</span>`).join("")).join("");
$("#big").innerHTML=$("#big").textContent.split(" ").map(w=>`<span class="w mr-[.26em] inline-block opacity-20">${esc(w)}</span>`).join("");

/* ---------- Mobile menu (hamburger / cross) ---------- */
const mb=$("#mb"),mm=$("#mm");
function menu(open){
  mm.classList.toggle("open",open);
  mb.classList.toggle("open",open);
  document.body.classList.toggle("lock",open);
  mb.setAttribute("aria-expanded",open);
  mb.setAttribute("aria-label",open?"Close menu":"Open menu");
}
mb.addEventListener("click",()=>menu(!mm.classList.contains("open")));
$$("#mm a, .logo").forEach(a=>a.addEventListener("click",()=>menu(false)));
document.addEventListener("keydown",e=>{if(e.key==="Escape")menu(false)});
matchMedia("(min-width:1024px)").addEventListener("change",e=>{if(e.matches)menu(false)});

/* ---------- Header background + active link ---------- */
const links=$$(".nv, #mm nav a"),secs=$$("main section[id]");
function onScroll(){
  $("#hd").classList.toggle("s",scrollY>40);
  let cur="home";
  secs.forEach(s=>{if(s.getBoundingClientRect().top<=innerHeight*.4)cur=s.id});
  links.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+cur));
}
addEventListener("scroll",onScroll,{passive:true});
onScroll();

/* ---------- Card glow ---------- */
document.addEventListener("mousemove",e=>{const s=e.target.closest&&e.target.closest(".spot");if(!s)return;const r=s.getBoundingClientRect();s.style.setProperty("--x",e.clientX-r.left+"px");s.style.setProperty("--y",e.clientY-r.top+"px")});

/* ---------- GSAP animations ---------- */
function run(){
  gsap.registerPlugin(ScrollTrigger);

  // Hero intro
  gsap.from(".sp",{yPercent:115,rotate:3,duration:1.2,stagger:.15,ease:"power4.out"});
  gsap.from(".hi",{y:36,opacity:0,duration:1,stagger:.12,delay:.45,ease:"power3.out"});
  gsap.from("#hd .logo",{y:-30,opacity:0,duration:.8,delay:.3,ease:"power3.out"});
  gsap.to("#bd",{rotation:360,duration:14,repeat:-1,ease:"none"});
  gsap.to(".orb",{x:120,y:60,duration:8,yoyo:true,repeat:-1,ease:"sine.inOut"});
  gsap.to("#ph img",{yPercent:8,ease:"none",scrollTrigger:{trigger:"#home",scrub:true,start:"top top",end:"bottom top"}});
  gsap.to("#pg",{scaleX:1,ease:"none",scrollTrigger:{scrub:.3,start:0,end:"max"}});

  // Marquees
  const mq=gsap.to("#mq",{xPercent:-50,duration:28,ease:"none",repeat:-1});
  const mq2=gsap.fromTo("#mq2",{xPercent:-50},{xPercent:0,duration:40,ease:"none",repeat:-1});
  ScrollTrigger.create({start:0,end:"max",onUpdate:s=>{const v=s.getVelocity();gsap.to(".mq",{skewX:gsap.utils.clamp(-5,5,v/-300),duration:.4,overwrite:true});mq.timeScale(1+Math.abs(v)/400);mq2.timeScale(1+Math.abs(v)/500)}});

  // Reveals
  $$(".rv").forEach(e=>gsap.from(e,{y:50,opacity:0,duration:1,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 90%",once:true}}));
  gsap.from(".rvimg",{clipPath:"inset(0 0 100% 0)",duration:1.4,ease:"power4.out",scrollTrigger:{trigger:".rvimg",start:"top 85%",once:true}});
  gsap.from(".rvimg img",{scale:1.35,duration:1.8,ease:"power3.out",scrollTrigger:{trigger:".rvimg",start:"top 85%",once:true}});

  // Services
  $$(".svc").forEach(c=>gsap.from(c,{y:70,opacity:0,duration:1,ease:"power3.out",scrollTrigger:{trigger:c,start:"top 90%",once:true}}));
  tilt(".svc",8);

  // Skills
  gsap.from(".sk",{y:40,opacity:0,duration:.6,stagger:.08,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:"#skg",start:"top 85%",once:true}});

  // About words + counters
  gsap.to(".w",{opacity:1,stagger:.1,ease:"none",scrollTrigger:{trigger:"#big",start:"top 80%",end:"bottom 55%",scrub:true}});
  $$("[data-n]").forEach(el=>{const o={v:0};gsap.to(o,{v:+el.dataset.n,duration:2,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 92%",once:true},onUpdate:()=>el.textContent=Math.round(o.v)+el.dataset.s})});

  if(!hover)return;

  // Custom cursor + magnetic buttons
  const cx=gsap.quickTo("#cur","x",{duration:.2}),cy=gsap.quickTo("#cur","y",{duration:.2});
  addEventListener("mousemove",e=>{cx(e.clientX);cy(e.clientY)});
  document.addEventListener("mouseover",e=>{gsap.to("#cur",{scale:e.target.closest("a,button")?3:1,duration:.3})});
  $$(".mag").forEach(b=>{b.addEventListener("mousemove",e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.3,y:(e.clientY-r.top-r.height/2)*.4,duration:.3})});b.addEventListener("mouseleave",()=>gsap.to(b,{x:0,y:0,duration:.7,ease:"elastic.out(1,.4)"}))});

  // Hero photo follows the mouse
  $("#home").addEventListener("mousemove",e=>{
    const nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;
    gsap.to("#ph",{x:nx*18,y:ny*18,rotateY:nx*8,rotateX:-ny*8,transformPerspective:900,duration:.7,ease:"power2.out"});
    gsap.to("#bdg",{x:-nx*30,y:-ny*30,duration:.8,ease:"power2.out"});
  });
}
function boot(){
  if(!window.gsap){$("#pre").remove();$$(".w").forEach(w=>w.style.opacity=1);$$("[data-n]").forEach(el=>el.textContent=el.dataset.n+el.dataset.s);return}
  const o={v:0};
  gsap.timeline()
   .to(o,{v:100,duration:1.5,ease:"power2.inOut",onUpdate:()=>$("#cnt").textContent=Math.round(o.v)})
   .to("#pre",{yPercent:-100,duration:.9,ease:"power4.inOut",onStart:run})
   .set("#pre",{display:"none"});
}
boot();
