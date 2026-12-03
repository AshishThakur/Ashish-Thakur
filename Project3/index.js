const P=[
 {t:"TERRAX Offroad",ty:"WordPress",c:"Landing Page",d:"Dark green and lime 4x4 offroad website with a gallery and sticky navbar.",u:"https://mynewdesign.42web.io/?i=1",h:"#4d7c0f"},
 {t:"FLORIA",ty:"React",c:"Editorial Design",d:"Black editorial design with a cursor-reveal hero and scroll story animations.",u:"https://hg-design.vercel.app/",h:"#9d174d"},
 {t:"Manali Taxi Service",ty:"Tailwind CSS",c:"Taxi Service",d:"Responsive taxi booking website with tour packages and quick enquiry.",u:"https://manali-taxi-service.vercel.app/",h:"#0e7490"},
 {t:"Pro Service",ty:"React",c:"Services Website",d:"Modern services website with a fast, component-based interface.",u:"https://vite-project-tau-ashy.vercel.app/",h:"#4338ca"},
 {t:"Bhuntar Taxi Service",ty:"HTML/CSS/JS",c:"Taxi Service",d:"Lightweight taxi site built with pure HTML, CSS and JavaScript.",u:"https://ashishthakur.github.io/Bhuntar-taxi/",h:"#b45309"},
 {t:"Sysware Infotech",ty:"Node.js",c:"Web App",d:"Node.js and Express company website with multiple pages.",u:"https://syswareinfotechparttw.onrender.com/",h:"#047857"},
 {t:"Jwellery Website",ty:"WordPress",c:"WordPress Website",d:"WordPress website with a clean, modern design and responsive layout.",u:"https://hgdesign.kesug.com/",h:"#7e22ce"}
];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const hover=matchMedia("(hover:hover)").matches;
let af="All";
function list(){
  const l=P.filter(p=>af==="All"||p.ty===af);
  $("#pl").innerHTML=l.map((p,n)=>`<a class="pr" href="${esc(p.u)}" target="_blank" rel="noopener noreferrer" data-h="${p.h}" data-t="${esc(p.t)}"><span class="n">${String(n+1).padStart(2,"0")}</span><h3>${esc(p.t)}</h3><span class="c">${esc(p.c)} · ${esc(p.ty)}</span><span class="ar">→</span><p class="d">${esc(p.d)}</p></a>`).join("");
  if(window.gsap)gsap.from(".pr",{y:40,opacity:0,duration:.7,stagger:.07,ease:"power3.out"});
}
function filt(){
  $("#fl").innerHTML=["All",...new Set(P.map(p=>p.ty))].map(x=>`<button class="${x===af?"on":""}" data-f="${esc(x)}">${esc(x)}</button>`).join("");
}
$("#fl").addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(!b)return;af=b.dataset.f;filt();list()});
filt();list();
$("#mq").innerHTML=Array(2).fill(["UI/UX Design","Frontend","React","Node.js","WordPress","Motion","Landing Pages"].map(x=>`<span>${x}</span><span>✦</span>`).join("")).join("");
$("#big").innerHTML=$("#big").textContent.split(" ").map(w=>`<span class="w">${esc(w)}</span>`).join("");
const mm=$("#mm");
$("#mb").onclick=()=>{mm.classList.toggle("open");$("#mb").textContent=mm.classList.contains("open")?"Close":"Menu"};
$$("#mm a").forEach(a=>a.onclick=()=>{mm.classList.remove("open");$("#mb").textContent="Menu"});
addEventListener("scroll",()=>$("#hd").classList.toggle("s",scrollY>40),{passive:true});

function run(){
  gsap.registerPlugin(ScrollTrigger);
  gsap.from(".ln>span",{yPercent:115,duration:1.3,stagger:.14,ease:"power4.out"});
  gsap.from(".hi",{y:24,opacity:0,duration:1,stagger:.15,delay:.5,ease:"power3.out"});
  gsap.to("#mq",{xPercent:-50,duration:35,ease:"none",repeat:-1});
  $$(".rv").forEach(e=>gsap.from(e,{y:60,opacity:0,duration:1,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 90%",once:true}}));
  gsap.to(".w",{opacity:1,stagger:.1,ease:"none",scrollTrigger:{trigger:"#big",start:"top 80%",end:"bottom 55%",scrub:true}});
  $$("[data-n]").forEach(el=>{const o={v:0};gsap.to(o,{v:+el.dataset.n,duration:2,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 92%",once:true},onUpdate:()=>el.textContent=Math.round(o.v)+el.dataset.s})});
  gsap.to(".hero h1",{yPercent:-12,ease:"none",scrollTrigger:{trigger:".hero",scrub:true,start:"top top",end:"bottom top"}});
  if(!hover)return;
  const cx=gsap.quickTo("#cur","x",{duration:.2}),cy=gsap.quickTo("#cur","y",{duration:.2});
  const px=gsap.quickTo("#pv","x",{duration:.6,ease:"power3"}),py=gsap.quickTo("#pv","y",{duration:.6,ease:"power3"});
  addEventListener("mousemove",e=>{cx(e.clientX);cy(e.clientY);px(e.clientX+40);py(e.clientY)});
  $$("a,button").forEach(a=>{a.addEventListener("mouseenter",()=>gsap.to("#cur",{scale:3,duration:.3}));a.addEventListener("mouseleave",()=>gsap.to("#cur",{scale:1,duration:.3}))});
  $("#pl").addEventListener("mouseover",e=>{const r=e.target.closest(".pr");if(!r)return;const pv=$("#pv");pv.style.background=`linear-gradient(135deg,${r.dataset.h},#0b0a08)`;pv.textContent=r.dataset.t;gsap.to(pv,{opacity:1,scale:1,duration:.4})});
  $("#pl").addEventListener("mouseleave",()=>gsap.to("#pv",{opacity:0,scale:.6,duration:.3}));
  $$(".mag").forEach(b=>{b.addEventListener("mousemove",e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.3,y:(e.clientY-r.top-r.height/2)*.4,duration:.3})});b.addEventListener("mouseleave",()=>gsap.to(b,{x:0,y:0,duration:.7,ease:"elastic.out(1,.4)"}))});
}
function boot(){
  if(!window.gsap){$("#pre").remove();return}
  const o={v:0};
  gsap.timeline()
   .to(o,{v:100,duration:1.6,ease:"power2.inOut",onUpdate:()=>$("#cnt").textContent=Math.round(o.v)})
   .to("#pre",{yPercent:-100,duration:.9,ease:"power4.inOut",onStart:run})
   .set("#pre",{display:"none"});
}
boot();
