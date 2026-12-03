/* ---------- Right-click / inspect protection ---------- */
document.addEventListener("contextmenu",e=>{
  if(e.target.closest("input,textarea"))return; // form fields mein allow
  e.preventDefault();
});
document.addEventListener("dragstart",e=>{if(e.target.tagName==="IMG")e.preventDefault()});
document.addEventListener("keydown",e=>{
  const k=e.key.toLowerCase();
  if(
    e.key==="F12"||
    (e.ctrlKey&&e.shiftKey&&["i","j","c"].includes(k))||
    (e.ctrlKey&&["u","s"].includes(k))
  )e.preventDefault();
});

/* ---------- Projects data ---------- */
const P=[
 {t:"TERRAX Offroad",ty:"WordPress",c:"Landing Page",d:"Dark green and lime 4x4 offroad website with a gallery and sticky navbar.",u:"https://mynewdesign.42web.io/?i=1",h:"#4d7c0f"},
 {t:"FLORIA",ty:"React",c:"Editorial Design",d:"Black editorial design with a cursor-reveal hero and scroll story animations.",u:"https://hg-design.vercel.app/",h:"#be185d"},
 {t:"Manali Taxi Service",ty:"Tailwind CSS",c:"Taxi Service",d:"Responsive taxi booking website with tour packages and quick enquiry.",u:"https://manali-taxi-service.vercel.app/",h:"#0e7490"},
 {t:"Pro Service",ty:"React",c:"Services Website",d:"Modern services website with a fast, component-based interface.",u:"https://vite-project-tau-ashy.vercel.app/",h:"#4338ca"},
 {t:"Bhuntar Taxi Service",ty:"HTML/CSS/JS",c:"Taxi Service",d:"Lightweight taxi site built with pure HTML, CSS and JavaScript.",u:"https://ashishthakur.github.io/Bhuntar-taxi/",h:"#c2410c"},
 {t:"Sysware Infotech",ty:"Node.js",c:"Web App",d:"Node.js and Express company website with multiple pages.",u:"https://syswareinfotechparttw.onrender.com/",h:"#047857"},
 {t:"Jwellery Website",ty:"WordPress",c:"WordPress Website",d:"WordPress website with a clean, modern design and responsive layout.",u:"https://hgdesign.kesug.com/",h:"#7e22ce"}
];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const hover=matchMedia("(hover:hover)").matches;
let af="All";

function list(){
  const l=P.filter(p=>af==="All"||p.ty===af);
  $("#pl").innerHTML=l.map((p,n)=>`<a href="${esc(p.u)}" target="_blank" rel="noopener noreferrer" class="pr spot group block rounded-3xl border border-white/10 bg-zinc-900/50 p-3 transition hover:border-white/25" style="transform-style:preserve-3d">
  <div class="relative h-52 overflow-hidden rounded-2xl" style="background:linear-gradient(135deg,${p.h},#09090b 130%)">
    <div class="flex items-center gap-1.5 border-b border-white/10 bg-black/20 px-4 py-3"><i class="h-2.5 w-2.5 rounded-full bg-white/30"></i><i class="h-2.5 w-2.5 rounded-full bg-white/30"></i><i class="h-2.5 w-2.5 rounded-full bg-white/30"></i><span class="ml-3 truncate rounded-md bg-black/25 px-3 py-0.5 text-[11px] text-white/60">${esc(p.u.replace(/^https?:\/\//,""))}</span></div>
    <div class="absolute inset-x-0 bottom-0 p-5"><span class="font-display text-3xl font-bold text-white/90 transition group-hover:translate-x-1 inline-block">${esc(p.t)}</span></div>
    <span class="absolute right-4 top-16 grid h-10 w-10 place-items-center rounded-full bg-white text-black transition duration-300 group-hover:-rotate-45 group-hover:bg-indigo-300">→</span>
  </div>
  <div class="px-3 pb-3 pt-5">
    <div class="flex items-center justify-between gap-3"><h3 class="font-display text-xl font-semibold">${esc(p.t)}</h3><span class="text-sm text-zinc-600">${String(n+1).padStart(2,"0")}</span></div>
    <p class="mt-2 text-sm text-zinc-400">${esc(p.d)}</p>
    <div class="mt-4 flex gap-2 text-xs"><span class="chip">${esc(p.c)}</span><span class="chip">${esc(p.ty)}</span></div>
  </div></a>`).join("");
  if(window.gsap)gsap.from(".pr",{y:50,opacity:0,duration:.8,stagger:.08,ease:"power3.out"});
  if(hover&&window.gsap)$$(".pr").forEach(c=>{c.addEventListener("mousemove",e=>{const r=c.getBoundingClientRect();gsap.to(c,{rotateY:((e.clientX-r.left)/r.width-.5)*6,rotateX:-((e.clientY-r.top)/r.height-.5)*6,transformPerspective:1000,duration:.4})});c.addEventListener("mouseleave",()=>gsap.to(c,{rotateX:0,rotateY:0,duration:.6,ease:"power3.out"}))});
}
function filt(){
  $("#fl").innerHTML=["All",...new Set(P.map(p=>p.ty))].map(x=>`<button class="btn sm${x===af?" on":""}" data-f="${esc(x)}">${esc(x)}</button>`).join("");
}
$("#fl").addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(!b)return;af=b.dataset.f;filt();list()});
filt();list();

/* ---------- Marquee, about text, menu, card glow ---------- */
$("#mq").innerHTML=Array(2).fill(["UI/UX Design","Frontend","React","Shopify","Node.js","WordPress","Tailwind","Motion","Landing Pages"].map(x=>`<span>${x}</span><span class="text-indigo-400">✦</span>`).join("")).join("");
$("#big").innerHTML=$("#big").textContent.split(" ").map(w=>`<span class="w inline-block mr-[.26em] opacity-20">${esc(w)}</span>`).join("");
$("#mb").onclick=()=>{const m=$("#mm");m.classList.toggle("hidden");$("#mb").textContent=m.classList.contains("hidden")?"Menu":"Close"};
$$("#mm a").forEach(a=>a.onclick=()=>{$("#mm").classList.add("hidden");$("#mb").textContent="Menu"});
document.addEventListener("mousemove",e=>{const s=e.target.closest&&e.target.closest(".spot");if(!s)return;const r=s.getBoundingClientRect();s.style.setProperty("--x",e.clientX-r.left+"px");s.style.setProperty("--y",e.clientY-r.top+"px")});

/* ---------- GSAP animations ---------- */
function run(){
  gsap.registerPlugin(ScrollTrigger);
  gsap.from(".hl",{yPercent:110,duration:1.1,stagger:.14,ease:"power4.out"});
  gsap.from(".hi",{y:30,opacity:0,duration:.9,stagger:.12,delay:.4,ease:"power3.out"});
  gsap.from("header>div",{y:-60,opacity:0,duration:.9,delay:.2,ease:"power3.out"});
  gsap.to(".aur",{y:50,x:-60,duration:8,yoyo:true,repeat:-1,ease:"sine.inOut"});
  gsap.to(".aur2",{y:-60,x:40,duration:10,yoyo:true,repeat:-1,ease:"sine.inOut"});
  gsap.to(".aur,.aur2",{yPercent:-25,ease:"none",scrollTrigger:{trigger:"#home",scrub:true,start:"top top",end:"bottom top"}});
  gsap.to("#pg",{scaleX:1,ease:"none",scrollTrigger:{scrub:.3,start:0,end:"max"}});
  const mq=gsap.to("#mq",{xPercent:-50,duration:30,ease:"none",repeat:-1});
  ScrollTrigger.create({trigger:".mq",start:"top bottom",end:"bottom top",onUpdate:s=>{const v=s.getVelocity();gsap.to(".mq",{skewX:gsap.utils.clamp(-5,5,v/-300),duration:.4,overwrite:true});mq.timeScale(1+Math.abs(v)/400)}});
  $$(".rv").forEach(e=>gsap.from(e,{y:60,opacity:0,duration:.9,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 90%",once:true}}));
  $$(".chip").forEach((c,i)=>gsap.from(c,{scale:.6,opacity:0,duration:.5,ease:"back.out(2.4)",scrollTrigger:{trigger:c,start:"top 95%",once:true},delay:(i%4)*.07}));
  gsap.to(".w",{opacity:1,stagger:.1,ease:"none",scrollTrigger:{trigger:"#big",start:"top 80%",end:"bottom 55%",scrub:true}});
  $$("[data-n]").forEach(el=>{const o={v:0};gsap.to(o,{v:+el.dataset.n,duration:2,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 92%",once:true},onUpdate:()=>el.textContent=Math.round(o.v)+el.dataset.s})});
  if(!hover)return;
  const cx=gsap.quickTo("#cur","x",{duration:.2}),cy=gsap.quickTo("#cur","y",{duration:.2});
  addEventListener("mousemove",e=>{cx(e.clientX);cy(e.clientY)});
  document.addEventListener("mouseover",e=>{gsap.to("#cur",{scale:e.target.closest("a,button")?3:1,duration:.3})});
  $$(".mag").forEach(b=>{b.addEventListener("mousemove",e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.3,y:(e.clientY-r.top-r.height/2)*.4,duration:.3})});b.addEventListener("mouseleave",()=>gsap.to(b,{x:0,y:0,duration:.7,ease:"elastic.out(1,.4)"}))});
}
function boot(){
  if(!window.gsap){$("#pre").remove();return}
  const o={v:0};
  gsap.timeline()
   .to(o,{v:100,duration:1.3,ease:"power2.inOut",onUpdate:()=>{$("#cnt").textContent=Math.round(o.v);$("#bar").style.width=o.v+"%"}})
   .to("#pre",{opacity:0,duration:.6,onStart:run})
   .set("#pre",{display:"none"});
}
boot();
