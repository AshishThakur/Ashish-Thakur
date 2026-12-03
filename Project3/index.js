const projects=[
 {t:"TERRAX Offroad",ty:"WordPress",c:"Landing Page",d:"Dark green and lime themed 4x4 offroad website with a gallery and sticky navbar.",u:"https://mynewdesign.42web.io/?i=1",k:["WordPress","Elementor","JavaScript"],h:"#84cc16"},
 {t:"FLORIA",ty:"React",c:"Editorial Design",d:"Black editorial design with a cursor-reveal hero and scroll story animations.",u:"https://hg-design.vercel.app/",k:["React","Vite","JavaScript"],h:"#ec4899"},
 {t:"Manali Taxi Service",ty:"Tailwind CSS",c:"Taxi Service",d:"Responsive taxi booking website for Manali with tour packages and quick enquiry.",u:"https://manali-taxi-service.vercel.app/",k:["Tailwind CSS","HTML","JavaScript"],h:"#22d3ee"},
 {t:"Pro Service",ty:"React",c:"Services Website",d:"Modern services website with a fast, component-based interface.",u:"https://vite-project-tau-ashy.vercel.app/",k:["React","Vite","JavaScript"],h:"#6366f1"},
 {t:"Bhuntar Taxi Service",ty:"HTML/CSS/JS",c:"Taxi Service",d:"Lightweight taxi service website for Bhuntar, built with pure HTML, CSS and JavaScript.",u:"https://ashishthakur.github.io/Bhuntar-taxi/",k:["HTML","CSS","JavaScript"],h:"#f59e0b"},
 {t:"Sysware Infotech",ty:"Node.js",c:"Web App",d:"Node.js and Express company website with multiple pages.",u:"https://syswareinfotechparttw.onrender.com/",k:["Node.js","Express","Vercel"],h:"#10b981"},
 {t:"Jwellery Website",ty:"WordPress",c:"WordPress Website",d:"WordPress website with a clean, modern design and responsive layout.",u:"https://hgdesign.kesug.com/",k:["WordPress","Elementor","JavaScript"],h:"#a855f7"}
];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let af="All";
function cards(){
  const l=projects.filter(p=>af==="All"||p.ty===af);
  $("#pg").innerHTML=l.map((p,n)=>`<a class="card pc tilt" href="${esc(p.u)}" target="_blank" rel="noopener noreferrer">
   <div class="shot" style="background:linear-gradient(135deg,${p.h}44,#0b1020 55%,${p.h}22)"><u><s></s><s></s><s></s></u><i>${esc(p.t.split(" ")[0])}</i></div>
   <div class="pb"><span class="tag">${esc(p.c)} · ${String(n+1).padStart(2,"0")}</span><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p>
   <div class="tg">${p.k.map(k=>`<span>${esc(k)}</span>`).join("")}</div><span class="vl">View live <em>→</em></span></div></a>`).join("");
  if(window.gsap){gsap.from("#pg .card",{y:50,opacity:0,duration:.7,stagger:.09,ease:"power3.out"});bindTilt()}
}
function filters(){
  const t=["All",...new Set(projects.map(p=>p.ty))];
  $("#fl").innerHTML=t.map(x=>`<button class="${x===af?"on":""}" data-f="${esc(x)}">${esc(x)}</button>`).join("");
}
$("#fl").addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(!b)return;af=b.dataset.f;filters();cards()});
filters();cards();
$("#mq1").innerHTML=Array(2).fill(["Tailwind CSS","JavaScript","React","Node.js","WordPress","UI/UX","GSAP"].map(x=>`<span>${x}</span>`).join("")).join("");
$("#mb").onclick=()=>$("#mm").classList.toggle("open");
$$("#mm a").forEach(a=>a.onclick=()=>$("#mm").classList.remove("open"));

function bindTilt(){
  if(!matchMedia("(hover:hover)").matches)return;
  $$(".tilt").forEach(c=>{if(c._b)return;c._b=1;
    c.addEventListener("mousemove",e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
      c.style.setProperty("--x",x+"px");c.style.setProperty("--y",y+"px");
      gsap.to(c,{rotationY:(x/r.width-.5)*8,rotationX:-(y/r.height-.5)*8,transformPerspective:900,duration:.4})});
    c.addEventListener("mouseleave",()=>gsap.to(c,{rotationX:0,rotationY:0,duration:.6}))});
}
function startAnim(){
  gsap.registerPlugin(ScrollTrigger);
  gsap.from(".ln>span",{yPercent:110,duration:1.1,stagger:.15,ease:"power4.out"});
  gsap.from(".hr",{y:30,opacity:0,duration:.9,stagger:.12,delay:.4,ease:"power3.out"});
  gsap.to("#av",{y:-14,duration:2.6,repeat:-1,yoyo:true,ease:"sine.inOut"});
  gsap.to("#mq1",{xPercent:-50,duration:25,ease:"none",repeat:-1});
  $$(".rv").forEach(el=>gsap.from(el,{y:50,opacity:0,duration:.9,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 88%",once:true}}));
  $$(".grid3:not(#pg)").forEach(g=>gsap.from(g.children,{y:60,opacity:0,duration:.8,stagger:.12,ease:"power3.out",scrollTrigger:{trigger:g,start:"top 85%",once:true}}));
  $$("[data-n]").forEach(el=>{const o={v:0},n=+el.dataset.n;
    gsap.to(o,{v:n,duration:2,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 90%",once:true},onUpdate:()=>el.textContent=Math.round(o.v)+el.dataset.s})});
  $$(".orb[data-p]").forEach(o=>gsap.to(o,{y:+o.dataset.p*3,scrollTrigger:{trigger:o.parentElement,scrub:1,start:"top top",end:"bottom top"}}));
  gsap.to("#bar",{width:"100%",ease:"none",scrollTrigger:{scrub:.2,start:0,end:"max"}});
  bindTilt();
  if(matchMedia("(hover:hover)").matches){
    const gl=$("#glow"),qx=gsap.quickTo(gl,"x",{duration:.6}),qy=gsap.quickTo(gl,"y",{duration:.6});
    addEventListener("mousemove",e=>{qx(e.clientX);qy(e.clientY)});
    $$(".mag").forEach(b=>{b.addEventListener("mousemove",e=>{const r=b.getBoundingClientRect();
      gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.3,y:(e.clientY-r.top-r.height/2)*.4,duration:.3})});
      b.addEventListener("mouseleave",()=>gsap.to(b,{x:0,y:0,duration:.6,ease:"elastic.out(1,.4)"}))});
  }
}
addEventListener("scroll",()=>$("#hd").classList.toggle("s",scrollY>30),{passive:true});
function boot(){
  if(!window.gsap){$("#pre").remove();return}
  gsap.timeline().from("#pre b",{yPercent:100,duration:.8,ease:"power4.out"})
    .to("#pre",{yPercent:-100,duration:.8,ease:"power4.inOut",delay:.3,onStart:startAnim})
    .set("#pre",{display:"none"});
}
boot();
