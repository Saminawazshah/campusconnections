/* Campus Connections — main script */
const D=["Europe","United Kingdom","USA","Australia","Canada","New Zealand","Malaysia","UAE","China"];
const $=id=>document.getElementById(id);
const wa=m=>"https://wa.me/923218401150?text="+encodeURIComponent(m);
const picked=new URLSearchParams(location.search).get("country");
D.forEach(n=>["hero","fc"].forEach(id=>$(id)&&$(id).add(new Option(n,n,false,n===picked))));

/* ---------- forms -> WhatsApp ---------- */
function update(){
  if($("go")&&$("hero")) $("go").href="course-finder?country="+encodeURIComponent($("hero").value);
  if($("find")) $("find").href=wa(`Hello, I want to study ${$("fs").value||"(subject undecided)"} at ${$("fl").value} level in ${$("fc").value}. Budget: ${$("fb").value||"not decided"}.`);
  if($("send")) $("send").href=wa(`Hello, my name is ${$("bn").value||"..."}. ${$("bq").value||"I would like to book a session."}`);
}
document.addEventListener("input",update);document.addEventListener("change",update);update();
if($("csend")){const set=()=>$("csend").href=wa("Feedback: "+$("cm").value);$("cm").oninput=set;set();}

/* ---------- AI assistant (chat bubbles) ---------- */
const answers=[
  [/ielts|pte|english/i,"Not every university requires IELTS. It depends on the university, course and visa route."],
  [/scholar|wazifa/i,"Many universities offer awards or discounts. They are competitive and not guaranteed."],
  [/visa/i,"We help with applications, statements and mock interview training."],
  [/address|office|branch|location/i,"Lahore: 7-B Shami Road, Cantt. We also have offices in Islamabad, Karachi and Lagos."],
  [/fee|cost|budget/i,"Costs vary by country, university and course. Share your budget with a counsellor."]
];
function bubble(cls,text){const p=document.createElement("p");p.className="bub "+cls;p.textContent=text;$("log").append(p);$("log").scrollTop=1e5}
function reply(q){
  if(!q.trim())return;
  const hit=answers.find(a=>a[0].test(q));
  bubble("you",q);
  setTimeout(()=>bubble("bot",hit?hit[1]:"Please tap the WhatsApp button and a counsellor will help you."),450);
  $("q").value="";
}
if($("log")){
  bubble("bot","Hi! I'm the Campus Connections assistant. Ask me about IELTS, scholarships, visas or our office.");
  $("askbtn").onclick=()=>reply($("q").value);
  $("q").onkeydown=e=>{if(e.key==="Enter")reply($("q").value)};
  document.querySelectorAll(".ask").forEach(b=>b.onclick=()=>reply(b.textContent));
}

/* ---------- local file:// links (clean URLs need Apache) ---------- */
if(location.protocol==="file:")document.addEventListener("click",e=>{
  const a=e.target.closest("a[href]");if(!a)return;
  const h=a.getAttribute("href");if(/^(https?:|tel:|mailto:|#)/.test(h))return;
  const [p,q]=h.split("?");e.preventDefault();
  location.href=(p==="./"?"index":p)+".html"+(q?"?"+q:"");
});

/* ---------- image fallback chain + initials avatar ---------- */
function avatar(name){
  const t=name.split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join("").toUpperCase();
  const s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#25a6f0"/><stop offset="1" stop-color="#005a94"/></linearGradient></defs><rect width="200" height="200" fill="url(#g)"/><text x="100" y="124" font-family="Arial,sans-serif" font-size="78" font-weight="700" fill="#fff" text-anchor="middle">${t}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s);
}
document.addEventListener("error",e=>{
  const i=e.target;if(!i||i.tagName!=="IMG")return;
  const list=(i.dataset.fb||"").split("|").filter(Boolean),n=+(i.dataset.n||0);
  if(n<list.length){i.dataset.n=n+1;i.src=list[n];}
  else if(i.dataset.name&&!i.dataset.done){i.dataset.done=1;i.src=avatar(i.dataset.name);}
  else if(i.classList.contains("u-logo")){const c=i.closest(".u-chip");if(c)i.src=avatar(c.textContent.trim());}
},true);

/* ---------- nav: active link, scroll state, progress, to-top ---------- */
(()=>{
  const cur=(location.pathname.replace(/\/index(\.html)?$/,"/").replace(/\.html$/,"").split("/").pop())||"";
  document.querySelectorAll(".navbar .nav-link[href],.navbar .dropdown-item[href]").forEach(a=>{
    const h=a.getAttribute("href").replace(/\.html$/,"").split("?")[0];
    const home=(h==="./"||h==="index")&&cur==="";
    if(home||(h&&h!=="#"&&h!=="./"&&h===cur)){
      a.classList.add("active");
      const d=a.closest(".dropdown");if(d)d.querySelector(".nav-link").classList.add("active");
    }
  });
  const nav=document.querySelector(".navbar"),bar=$("progress"),top=$("totop");
  const on=()=>{
    const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
    nav&&nav.classList.toggle("scrolled",y>30);
    if(bar)bar.style.width=(h>0?y/h*100:0)+"%";
    top&&top.classList.toggle("on",y>600);
  };
  addEventListener("scroll",on,{passive:true});on();
  top&&top.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
})();

/* ---------- button ripple ---------- */
document.addEventListener("pointerdown",e=>{
  const b=e.target.closest(".btn");if(!b)return;
  const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height),sp=document.createElement("span");
  sp.className="ripple";sp.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;
  b.append(sp);setTimeout(()=>sp.remove(),700);
});

/* ---------- scroll reveal (staggered) ---------- */
(()=>{
  const els=[...document.querySelectorAll("main .card,main .dest,main .sec-head,main .stat,main .tag,main .cta,main details.faq,main .map-wrap,main .panel,main h2,main h3,main p,main li,main img,main .btn,footer .row>div,footer .foot-bar>*")].filter(el=>!el.closest(".hero,.marquee,.track,.dropdown-menu")&&!el.matches(".card img"));
  if(!("IntersectionObserver"in window)){return}
  const io=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add("show");io.unobserve(x.target)}}),{threshold:.08,rootMargin:"0px 0px -30px 0px"});
  const seen=new Map();
  els.forEach(el=>{
    const p=el.parentElement,k=seen.get(p)||0;seen.set(p,k+1);
    el.classList.add("reveal");
    if(el.matches(".stat,h2,img,.btn"))el.classList.add("zoom");else if(el.matches("p,li"))el.classList.add(k%2?"right":"left");
    el.style.setProperty("--d",Math.min(k,6)*.09+"s");
    io.observe(el);
  });
})();

/* ---------- animated counters ---------- */
(()=>{
  const nums=document.querySelectorAll("[data-count]");if(!nums.length)return;
  const run=el=>{
    const end=+el.dataset.count,suf=el.dataset.suf||"",t0=performance.now(),dur=1800;
    const f=t=>{const p=Math.min((t-t0)/dur,1),e=1-Math.pow(1-p,4);el.textContent=Math.round(end*e)+suf;if(p<1)requestAnimationFrame(f)};
    requestAnimationFrame(f);
  };
  const io=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){run(x.target);io.unobserve(x.target)}}),{threshold:.4});
  nums.forEach(n=>io.observe(n));
})();

/* ---------- success stories slider: 1 -> 8 -> back to 1, keeps moving ---------- */
(()=>{
  const root=document.querySelector(".tslider");if(!root)return;
  const track=root.querySelector(".ttrack"),slides=[...track.children],dots=root.querySelector(".dots");
  let pv=3,idx=0,dir=1,timer;
  const per=()=>innerWidth<768?1:innerWidth<1100?2:3;
  const maxIdx=()=>Math.max(slides.length-pv,0);
  const build=()=>{dots.innerHTML="";for(let i=0;i<=maxIdx();i++){const b=document.createElement("button");b.setAttribute("aria-label","Story "+(i+1));b.onclick=()=>{go(i);restart()};dots.append(b)}};
  const go=i=>{idx=Math.max(0,Math.min(i,maxIdx()));track.style.transform=`translateX(${-idx*100/pv}%)`;[...dots.children].forEach((d,k)=>d.classList.toggle("on",k===idx))};
  const step=()=>{ // ping-pong: forward to the last story, then backwards to the first, forever
    if(idx>=maxIdx())dir=-1;else if(idx<=0)dir=1;
    go(idx+dir);
  };
  const restart=()=>{clearInterval(timer);if(!matchMedia("(prefers-reduced-motion:reduce)").matches)timer=setInterval(step,3600)};
  const layout=()=>{pv=per();root.style.setProperty("--pv",pv);build();go(Math.min(idx,maxIdx()))};
  root.querySelector(".prev").onclick=()=>{go(idx>0?idx-1:maxIdx());restart()};
  root.querySelector(".next").onclick=()=>{go(idx<maxIdx()?idx+1:0);restart()};
  root.addEventListener("mouseenter",()=>clearInterval(timer));root.addEventListener("mouseleave",restart);
  let x0=null;
  root.addEventListener("touchstart",e=>{x0=e.touches[0].clientX;clearInterval(timer)},{passive:true});
  root.addEventListener("touchend",e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)go(idx+(dx<0?1:-1));x0=null;restart()});
  addEventListener("resize",layout);layout();restart();
})();

/* ---------- visit counter (needs PHP hosting; hidden if unavailable) ---------- */
(async()=>{
  if(!$("today"))return;
  const hide=()=>{}; /* keep counters visible; they show a dash until counter.php is reachable */
  try{
    let seen=false;try{seen=sessionStorage.getItem("cc-visit")===new Date().toDateString()}catch(e){}
    const r=await fetch("counter.php"+(seen?"":"?hit=1"),{cache:"no-store"});
    const d=await r.json();
    if(typeof d.today==="undefined")return hide();
    $("today").textContent=d.today;$("total").textContent=d.total;
    try{sessionStorage.setItem("cc-visit",new Date().toDateString())}catch(e){}
  }catch(e){hide()}
})();

/* ---------- Ask CC: preset quick answers, hands over to WhatsApp ---------- */
(()=>{
  const answers=[
    [/ielts|pte|english/i,"Not every university requires IELTS. It depends on the university, course and visa route."],
    [/scholar|wazifa/i,"Many universities offer awards or discounts. They are competitive and not guaranteed."],
    [/visa/i,"We help with applications, statements and mock interview training."],
    [/address|office|location|where/i,"Our Lahore office is at 7-B Shami Road, Cantt."],
    [/contact|phone|number|call/i,"Call or WhatsApp us on +92 321 8401150."],
    [/fee|cost|budget/i,"Costs depend on the country, university and course. A counsellor can guide you for your budget."]
  ];
  document.body.insertAdjacentHTML("beforeend",`<button id="ask-btn" type="button" aria-expanded="false"><i class="bi bi-chat-dots-fill"></i> Ask CC</button>
  <div id="ask-box" role="dialog" aria-label="Ask CC" hidden><header>Ask CC<button type="button" aria-label="Close">&times;</button></header>
  <div id="ask-log" aria-live="polite"><p>Hello! Ask me about studying abroad.</p></div>
  <div class="chips">${["IELTS","Visa help","Scholarships","Office address","Fees"].map(t=>`<button type="button">${t}</button>`).join("")}</div>
  <div class="input-group"><input class="form-control" aria-label="Your question" placeholder="Type your question"><button class="btn btn-primary" type="button">Send</button></div></div>`);
  const box=$("ask-box"),open=$("ask-btn"),log=$("ask-log"),input=box.querySelector("input");
  const toggle=()=>{box.hidden=!box.hidden;open.setAttribute("aria-expanded",!box.hidden)};
  const add=(text,cls)=>{const p=document.createElement("p");p.textContent=text;if(cls)p.className=cls;log.append(p);log.scrollTop=log.scrollHeight;return p};
  const ask=q=>{
    if(!q.trim())return;
    add(q,"me");input.value="";
    const hit=answers.find(a=>a[0].test(q));
    if(hit){add(hit[1]);return}
    const a=document.createElement("a");a.href="https://wa.me/923218401150?text="+encodeURIComponent(q);a.target="_blank";a.rel="noopener";a.textContent="Send this question to a counsellor on WhatsApp";
    add("").append(a);
  };
  open.onclick=toggle;
  box.querySelector("header button").onclick=toggle;
  box.querySelector(".input-group button").onclick=()=>ask(input.value);
  input.onkeydown=e=>{if(e.key==="Enter")ask(input.value)};
  box.querySelectorAll(".chips button").forEach(b=>b.onclick=()=>ask(b.textContent));
})();

/* ---------- contact form: emails the office through send.php ---------- */
if($("cform")) $("cform").addEventListener("submit",async e=>{
  e.preventDefault();
  const form=e.target,status=$("cf-status"),button=form.querySelector("button");
  button.disabled=true;status.textContent="Sending…";
  try{
    const r=await fetch("send.php",{method:"POST",body:new FormData(form)});
    const d=await r.json();
    if(!d.ok) throw new Error();
    status.textContent="Thank you. Your message has been sent.";form.reset();
  }catch(err){
    status.textContent="Sorry, the message was not sent. Please email lahore@campusconnections.co.uk or WhatsApp +92 321 8401150.";
  }
  button.disabled=false;
});

/* ---------- Find Scholarship side tab ---------- */
(()=>{
  const list=(label,name,items)=>`<label>${label}<select class="form-select" name="${name}"><option value="">Select ${label.toLowerCase()}</option>${items.map(i=>`<option>${i}</option>`).join("")}</select></label>`;
  document.body.insertAdjacentHTML("beforeend",`<button id="sch-tab" type="button"><i class="bi bi-mortarboard-fill"></i> Find Scholarship</button>
  <aside id="sch-panel" aria-label="Find your scholarship" hidden><div class="d-flex justify-content-between align-items-center"><h3 class="m-0">Find Your Scholarship</h3><button type="button" class="btn-close" aria-label="Close"></button></div>
  <form>${list("Country","Country",["Australia","Canada","China","Europe","Malaysia","New Zealand","UAE","UK","USA"])}
  ${list("Program","Program",["Foundation","Bachelors","Masters","PhD"])}
  ${list("Field of study","Field",["Engineering","Medical","Business","Computer Science/IT"])}
  ${list("Academic criteria type","Criteria",["CGPA","Percentage","A Levels grades"])}
  <label>Your score<input class="form-control" name="Score"></label>
  <label>Email address<input class="form-control" name="Email" type="email"></label>
  <label>Phone number<input class="form-control" name="Phone" type="tel"></label>
  <p class="text-danger small mt-2 mb-0" role="alert"></p>
  <button class="btn btn-danger w-100 mt-2" type="submit">Search Scholarships</button></form></aside>`);
  const panel=document.getElementById("sch-panel"),form=panel.querySelector("form");
  document.getElementById("sch-tab").onclick=()=>panel.hidden=false;
  panel.querySelector(".btn-close").onclick=()=>panel.hidden=true;
  document.addEventListener("keydown",e=>{if(e.key==="Escape")panel.hidden=true});
  form.onsubmit=e=>{
    e.preventDefault();
    const data=new FormData(form),note=form.querySelector("[role=alert]");
    if(!data.get("Email")&&!data.get("Phone")){note.textContent="Please give a phone number or an email address.";return}
    note.textContent="";
    const lines=[...data].filter(([,v])=>v).map(([k,v])=>k+": "+v);
    window.open("https://wa.me/923218401150?text="+encodeURIComponent("Scholarship enquiry\n"+lines.join("\n")),"_blank","noopener");
  };
})();
