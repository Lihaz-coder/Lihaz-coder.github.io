"use strict";
const WEB3FORMS_ACCESS_KEY = "4e269eca-deb8-4c3c-a634-79dcf2dcfbbb"; // Replace with your public Web3Forms Access Key

const services = [
  {icon:"🎬",title:"AI Video Production",desc:"Cinematic and realistic AI videos that tell a story and hold attention.",items:["Storytelling & animal movies","Product & promotional videos","YouTube content"],cta:"Plan a video"},
  {icon:"✂️",title:"Video Editing",desc:"Short-form edits built for retention on every platform.",items:["Shorts, TikTok & Reels","Captions & transitions","Sound design & pacing"],cta:"Start an edit"},
  {icon:"🎨",title:"AI Advertising & Visual Design",desc:"Scroll-stopping ad creatives and visuals matched to your brand.",items:["AI product advertisements","Social media creatives","Thumbnails & posters"],cta:"Request creatives"},
  {icon:"🧠",title:"AI & Machine Learning",desc:"Honest, reproducible ML work — prototypes, analysis and research demos.",items:["ML prototypes in Python","Data analysis","Research demonstrations"],cta:"Discuss a project"},
];
const projects = [
  {cat:"video",label:"Personal · AI Video",title:"Wild Hearts Stories",desc:"English emotional animal-story YouTube channel — original cinematic AI movies with moral storytelling, including The Lost Baby Elephant and the River of Stars and The Mystery of the Crystal Dragon.",tools:"AI video tools · CapCut · YouTube",role:"Creator, writer, editor",link:"https://www.youtube.com/@WildHeartsStoriesOfficial",linkText:"Watch on YouTube"},
  {cat:"research",label:"Research",title:"Healthcare AI Research",desc:"Independent machine-learning research exploring clinical prediction, model calibration, and explainability through reproducible Google Colab experiments.",tools:"Python · scikit-learn · CatBoost · Colab",role:"Researcher"},
  {cat:"web",label:"Personal · Web",title:"lihaz.me Portfolio",desc:"This portfolio — premium 3D design, accessible responsive frontend, and a Node/Express contact backend with rate limiting and spam protection.",tools:"HTML · CSS · JavaScript · Node.js",role:"Designer & developer",link:"https://github.com/Lihaz-coder/Lihaz-coder.github.io",linkText:"View code"},
];
const skills = [
  {title:"Artificial Intelligence",items:["AI fundamentals","Generative AI","Prompt design"]},
  {title:"Machine Learning",items:["scikit-learn","CatBoost","Model calibration","Explainability"]},
  {title:"Python & Data",items:["Python","Data analytics","Business intelligence","Google Colab"]},
  {title:"Web Development",items:["HTML","CSS","JavaScript","Node.js / Express","GitHub"]},
  {title:"Video Production",items:["Short-form editing","CapCut","Storytelling","Sound design"]},
  {title:"AI Creative Tools",items:["AI video generation","AI visuals","Thumbnails","Ad creatives"]},
];
const certificates = [
  {title:"Elements of AI",org:"University of Helsinki / MinnaLearn · Jul 2025",img:"elements-of-ai.png",verify:"https://certificates.mooc.fi/validate/siok39wfafs"},
  {title:"AI for Beginners",org:"HP LIFE / HP Foundation · Aug 2025",img:"ai-for-beginners.jpeg"},
  {title:"Data Analytics and Business Intelligence",org:"DigiSkills.pk · Dec 2025",img:"digiskills-analytics.jpeg",verify:"https://digiskills.pk/verify"},
  {title:"Freelancer",org:"DigiSkills.pk · Dec 2025",img:"digiskills-freelancing.jpeg",verify:"https://digiskills.pk/verify"},
  {title:"Trading",org:"DigiSkills.pk · Dec 2025",img:"trading certificate.jpeg"},
];

const $ = s => document.querySelector(s);
let io;
function card(html){const d=document.createElement("article");d.className="card tilt reveal";d.innerHTML=html;return d;}

services.forEach(s=>{
  const c=card(`<div class="icon" aria-hidden="true">${s.icon}</div><h3>${s.title}</h3><p>${s.desc}</p><ul>${s.items.map(i=>`<li>${i}</li>`).join("")}</ul><a class="btn btn-outline" href="#contact" data-service="${s.title}">${s.cta} →</a>`);
  $("#serviceGrid").appendChild(c);
});
function renderProjects(filter="all"){
  const grid=$("#projectGrid");grid.innerHTML="";
  const list=projects.filter(p=>filter==="all"||p.cat===filter);
  $("#projectEmpty").hidden=list.length>0;
  list.forEach(p=>{
    grid.appendChild(card(`<p class="meta">${p.label}</p><h3>${p.title}</h3><p>${p.desc}</p><ul><li><strong>Tools:</strong> ${p.tools}</li><li><strong>My role:</strong> ${p.role}</li></ul>${p.link?`<a class="btn btn-outline" href="${p.link}" target="_blank" rel="noopener">${p.linkText} →</a>`:""}`));
  });
  observeReveals();bindTilt();
}
renderProjects();
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));
  b.classList.add("active");renderProjects(b.dataset.filter);
}));
skills.forEach(s=>$("#skillGrid").appendChild(card(`<h3>${s.title}</h3><ul>${s.items.map(i=>`<li>${i}</li>`).join("")}</ul>`)));
let certList=certificates,certIndex=0;
function renderCerts(q=""){
  certList=certificates.filter(c=>(c.title+" "+c.org).toLowerCase().includes(q.toLowerCase()));
  const g=$("#certGrid");g.innerHTML=certList.length?"":"<p>No certificates match your search.</p>";
  certList.forEach((c,i)=>{
    const el=card(`<img src="${c.img}" alt="${c.title} certificate" loading="lazy" width="640" height="360"><h3>${c.title}</h3><p>${c.org}</p><p style="margin-top:14px"><button class="btn btn-outline" data-cert="${i}">View Certificate</button>${c.verify?` <a href="${c.verify}" target="_blank" rel="noopener">Verify →</a>`:""}</p>`);
    g.appendChild(el);
  });
  observeReveals();bindTilt();
}
renderCerts();
$("#certSearch").addEventListener("input",e=>renderCerts(e.target.value));
function showCert(i){
  certIndex=(i+certList.length)%certList.length;const c=certList[certIndex];
  $("#certImg").src=c.img;$("#certImg").alt=c.title+" certificate";
  $("#certCaption").textContent=c.title+" — "+c.org;
  $("#certModal").hidden=false;document.body.style.overflow="hidden";$("#certClose").focus();
}
function closeCert(){$("#certModal").hidden=true;document.body.style.overflow="";}
document.addEventListener("click",e=>{const b=e.target.closest("[data-cert]");if(b)showCert(+b.dataset.cert);});
$("#certClose").addEventListener("click",closeCert);
$("#certPrev").addEventListener("click",()=>showCert(certIndex-1));
$("#certNext").addEventListener("click",()=>showCert(certIndex+1));
addEventListener("keydown",e=>{
  if($("#certModal").hidden)return;
  if(e.key==="Escape")closeCert();
  if(e.key==="ArrowLeft")showCert(certIndex-1);
  if(e.key==="ArrowRight")showCert(certIndex+1);
});
/* scrollspy */
(function(){
  const links=[...document.querySelectorAll(".nav a")];
  const map=new Map(links.map(a=>[a.getAttribute("href").slice(1),a]));
  const spy=new IntersectionObserver(es=>{
    es.forEach(e=>{
      if(e.isIntersecting&&map.has(e.target.id)){
        links.forEach(a=>a.classList.remove("active"));
        map.get(e.target.id).classList.add("active");
      }
    });
  },{rootMargin:"-40% 0px -55% 0px"});
  map.forEach((a,id)=>{const s=document.getElementById(id);if(s)spy.observe(s);});
})();

/* service preselect */
document.addEventListener("click",e=>{
  const a=e.target.closest("[data-service]");
  if(a) $("#serviceSelect").value=a.dataset.service;
});

/* header, progress, back-to-top, active nav */
const header=$("#header"),progress=$("#progress"),backTop=$("#backTop");
addEventListener("scroll",()=>{
  const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
  header.classList.toggle("scrolled",y>30);
  progress.style.width=(h?y/h*100:0)+"%";
  backTop.style.display=y>600?"block":"none";
},{passive:true});
backTop.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));

/* mobile menu */
const menu=$("#mobileMenu"),burger=$("#burger");
function setMenu(open){
  menu.hidden=!open;burger.setAttribute("aria-expanded",open);
  document.body.style.overflow=open?"hidden":"";
  if(open)$("#menuClose").focus();
}
burger.addEventListener("click",()=>setMenu(true));
$("#menuClose").addEventListener("click",()=>setMenu(false));
menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
addEventListener("keydown",e=>{if(e.key==="Escape"&&!menu.hidden)setMenu(false);});

/* reveals */
function observeReveals(){
  io=io||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("show");io.unobserve(e.target);}}),{threshold:.12});
  document.querySelectorAll(".reveal:not(.show)").forEach(el=>io.observe(el));
}
document.querySelectorAll("section h2,section .kicker,.wideCard,.timeline li").forEach(el=>el.classList.add("reveal"));
observeReveals();

/* 3D tilt + light reflection (pointer devices, motion-safe) */
function bindTilt(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches||!matchMedia("(pointer:fine)").matches)return;
  document.querySelectorAll(".tilt:not([data-tilt])").forEach(el=>{
    el.dataset.tilt="1";
    el.addEventListener("pointermove",e=>{
      const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      el.style.transform=`perspective(1000px) rotateX(${(0.5-y)*8}deg) rotateY(${(x-0.5)*8}deg) translateY(-4px)`;
      el.style.setProperty("--mx",x*100+"%");el.style.setProperty("--my",y*100+"%");
    });
    el.addEventListener("pointerleave",()=>el.style.transform="");
  });
}
bindTilt();

/* neural constellation hero canvas */
(function(){
  const cv=$("#neural");if(!cv)return;
  const ctx=cv.getContext("2d");if(!ctx)return;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w,h,pts=[],raf,mouse={x:-999,y:-999};
  function size(){
    const dpr=Math.min(devicePixelRatio||1,1.6);
    w=cv.clientWidth;h=cv.clientHeight;cv.width=w*dpr;cv.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    const n=Math.min(90,Math.floor(w*h/16000));
    pts=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.8+.7}));
  }
  function draw(){
    ctx.clearRect(0,0,w,h);
    for(const p of pts){
      p.x+=p.vx;p.y+=p.vy;
      if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
      const dx=p.x-mouse.x,dy=p.y-mouse.y,d=Math.hypot(dx,dy);
      if(d<130&&d>0){p.x+=dx/d*.7;p.y+=dy/d*.7;}
    }
    for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
      const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);
      if(d<130){ctx.strokeStyle=`rgba(53,200,245,${(1-d/130)*.28})`;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
    }
    for(const p of pts){ctx.fillStyle="rgba(46,230,166,.85)";ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill();}
    if(!reduced&&!document.hidden)raf=requestAnimationFrame(draw);
  }
  size();draw();
  addEventListener("resize",()=>{size();if(reduced)draw();});
  cv.parentElement.addEventListener("pointermove",e=>{const r=cv.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top};});
  document.addEventListener("visibilitychange",()=>{if(!document.hidden&&!reduced){cancelAnimationFrame(raf);draw();}});
})();

/* copy email */
$("#copyEmail").addEventListener("click",async e=>{
  try{await navigator.clipboard.writeText("jsbbzbnx@gmail.com");e.target.textContent="Copied ✓";}
  catch{e.target.textContent="jsbbzbnx@gmail.com";}
  setTimeout(()=>e.target.textContent="Copy Email",2500);
});

/* contact form */
$("#contactForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const form=e.target,status=$("#formStatus"),btn=$("#submitBtn");
  const data=Object.fromEntries(new FormData(form));
  const fail=m=>{status.textContent=m;status.className="formStatus error";};
  if(!data.name.trim()||!data.subject.trim()||!data.message.trim())return fail("Please complete all fields.");
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))return fail("Please enter a valid email address.");
  btn.disabled=true;btn.textContent="Sending…";
  status.className="formStatus";status.textContent="";
  const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),75000);
  try{
    if(WEB3FORMS_ACCESS_KEY==="4e269eca-deb8-4c3c-a634-79dcf2dcfbbb")throw new Error("Contact form is being set up.");
    const res=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},signal:ctrl.signal,
      body:JSON.stringify({access_key:WEB3FORMS_ACCESS_KEY,name:data.name,email:data.email,subject:`[${data.service}] ${data.subject}`,message:data.message,botcheck:data.company?"spam":""})});
    const body=await res.json().catch(()=>({}));
    if(!res.ok||!body.success)throw new Error(body.message||"Sending failed.");
    status.textContent="Message sent successfully. Thank you — I will reply soon.";
    form.reset();
  }catch(err){
    fail((err.name==="AbortError"?"The server took too long to respond.":err.message)+" Your message is kept here — please retry, or reach me on WhatsApp/email.");
  }finally{clearTimeout(timer);btn.disabled=false;btn.textContent="Send Message";}
});
$("#year").textContent=new Date().getFullYear();
