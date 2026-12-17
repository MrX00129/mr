"use strict";
const roles=[
["Developer","6+ years of practical WordPress work, supporting custom web and app development and technology integrations.",["WordPress","Elementor","WooCommerce","PHP","JavaScript","Flutter"]],
["AI & Automation","Hands-on AI workflows, API integration, AI-assisted coding and product concepts.",["AI APIs","Automation","Prompting","RAG concepts"]],
["AI Data Evaluation","Project-based multilingual speech comparison, transcription and annotation-oriented quality tasks.",["Bengali","Hindi","English","OCR","S2S"]],
["App Development","Flutter projects for retail, education and mobile video editing in development or prototype stage.",["Flutter","Dart","Android","UI","APIs"]],
["Digital Marketing","SEO, search visibility, digital advertising, content creation and online business support.",["SEO","GSC","Google Ads","Meta Ads"]],
["Technical Support","Practical website and hosting maintenance alongside computer and industrial systems experience.",["Linux","VPS","DNS","WordPress","Troubleshooting"]]];
const projects=[
{n:"WebFix Expert",s:"WF",c:"Web & Business",t:"Live",d:"Digital agency focused on websites, apps, automation, marketing and ongoing support.",tags:["Digital services","WordPress","SEO"],u:"https://webfix.expert/",col:"green"},
{n:"WebFix AI",s:"AI",c:"AI & Automation",t:"Product concept",d:"WordPress engineering automation concept involving AI agents, knowledge bases and integrations.",tags:["AI","WordPress","RAG concepts"],col:"violet"},
{n:"BusinessPro",s:"BP",c:"Mobile Apps",t:"In development",d:"Offline-first retail POS and inventory application with billing, product management and staff workflows.",tags:["Flutter","POS","Inventory"],col:"blue"},
{n:"Didu Learning",s:"DL",c:"Mobile Apps",t:"In development",d:"Multilingual education app concept; portions of the interface and features have been built.",tags:["Flutter","Education","AI tutoring concept"],col:"orange"},
{n:"MR MASTAR",s:"MM",c:"Mobile Apps",t:"Working prototype",d:"Mobile video editor prototype with playback, preview, media import, timeline and ratio controls.",tags:["Flutter","Video editing"],col:"violet"},
{n:"HyperFrames",s:"HF",c:"AI & Automation",t:"Experiment",d:"Local video workflow experiments using FFmpeg and text-to-speech for Bengali and Hindi content.",tags:["Python","FFmpeg","TTS"],col:"green"},
{n:"GK Arena",s:"GK",c:"Mobile Apps",t:"Project concept",d:"Gamified learning platform concept for quizzes, rankings and engaging educational experiences.",tags:["Gamification","Flutter"],col:"blue"},
{n:"Knowledgic",s:"K",c:"Web & Business",t:"Previous project",d:"Digital publishing and business platform previously listed in my portfolio.",tags:["WordPress","Digital publishing"],col:"orange"},
{n:"Dishari",s:"D",c:"Web & Business",t:"Previous project",d:"Bengali education and career information website project.",tags:["Education","Publishing"],col:"green"},
{n:"Remote Work All",s:"RW",c:"Content & Education",t:"Blog project",d:"Blog covering remote work, online earning, career skills and AI tools.",tags:["Blog","Career","SEO"],u:"https://remoteworkall.blogspot.com/",col:"blue"},
{n:"AI Learnings",s:"AL",c:"Content & Education",t:"Creator project",d:"Technology explainers and short-form educational content, with AI-assisted production experiments.",tags:["Technology","Video","AI"],col:"violet"},
{n:"Jagaran",s:"J",c:"Content & Education",t:"Creator project",d:"Bengali-language learning, business and awareness content.",tags:["Bengali","Education","Video"],col:"orange"}
];
const skills=[
["W","WordPress Development","Core experience","6+ years of practical website work.",["WordPress","Elementor","WooCommerce","Customization","Troubleshooting","Maintenance"],"green"],
["{}","Development","Hands-on / supporting knowledge","Custom website work and broader programming projects.",["HTML","CSS","JavaScript","PHP","jQuery","AJAX","MySQL","React","Node.js","Next.js","APIs","Git"],"blue"],
["APP","Mobile Applications","Hands-on projects","Flutter prototypes and application concepts.",["Flutter","Dart","Android Studio","Kotlin basics","UI","API integration"],"violet"],
["AI","AI & Automation","Hands-on / experimental","Practical AI-enabled workflows and product planning.",["AI-assisted coding","Prompt engineering","LLM APIs","Automation","RAG concepts","Python basics"],"green"],
["QA","AI Data Evaluation","Project-based experience","Multilingual evaluation, annotation and quality tasks.",["S2S","OCR","Transcription","Audio quality","AI output comparison"],"orange"],
["SYS","Cloud & Systems","Supporting knowledge","Website infrastructure and system troubleshooting.",["Linux","Ubuntu","Kali Linux","VPS","DNS","SSL","GitHub Pages","AWS basics","GCP basics"],"violet"],
["SEO","Digital Marketing","Practical experience","Search visibility, advertising and content operations.",["SEO","Search Console","Google Ads","Meta Ads","Content marketing","Keyword research"],"green"],
["DES","Design & Branding","Creative workflows","Design for digital content and business presence.",["Social graphics","Thumbnails","Logos","Banners","AI imagery","UI design"],"orange"],
["VID","Video Production","Hands-on / experimental","Educational video creation and automation.",["FFmpeg","TTS","Captions","Motion workflows","Editing","Reels"],"violet"],
["BIZ","Digital Business","Practical experience","Planning and operating digital products and services.",["eCommerce","Digital agency","Client support","Product planning","Publishing"],"green"],
["EDU","Computer Education","Previous teaching experience","Computer fundamentals and practical student instruction.",["Computer training","Technology education","Bengali content","Hindi content"],"blue"],
["ENG","Mechanical & Industrial","Education / work history","Mechanical diploma, production and industrial software coordination.",["Mechanical Engineering","CNC training","Production","System work"],"orange"]];
function tagList(items){return '<div class="tags">'+items.map(x=>'<span class="tag">'+x+'</span>').join("")+'</div>'}
function renderRoles(active){const options=document.getElementById("role-options");options.innerHTML=roles.map((r,i)=>'<button type="button" class="pill" data-role="'+i+'" aria-pressed="'+(i===active)+'">'+r[0]+'</button>').join("");const r=roles[active];document.getElementById("role-detail").innerHTML='<h4>'+r[0]+'</h4><p>'+r[1]+'</p>'+tagList(r[2]);}
renderRoles(0);
document.getElementById("role-options").addEventListener("click",e=>{const b=e.target.closest("button[data-role]");if(b){renderRoles(Number(b.dataset.role));document.querySelector('[data-role="'+b.dataset.role+'"]').focus();}});
const categories=["All","Web & Business","Mobile Apps","AI & Automation","Content & Education"];
const filters=document.getElementById("filters");
function renderProjects(category){filters.innerHTML=categories.map(c=>'<button type="button" class="pill" data-category="'+c+'" aria-pressed="'+(c===category)+'">'+c+'</button>').join("");const items=projects.filter(p=>category==="All"||p.c===category);document.getElementById("projects").innerHTML=items.map(p=>'<article class="project-card"><div class="project-art" data-color="'+p.col+'"><span class="project-symbol">'+p.s+'</span><span class="project-cat">'+p.c+'</span></div><div class="project-body"><span class="stage '+(p.t==="Live"?"":"neutral")+'">'+p.t+'</span><h3>'+p.n+'</h3><p>'+p.d+'</p>'+tagList(p.tags)+(p.u?'<div class="project-links"><a href="'+p.u+'" target="_blank" rel="noopener">Visit website ↗</a></div>':'')+'</div></article>').join("");}
renderProjects("All");filters.addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(b){renderProjects(b.dataset.category);enhanceCards();[...filters.children].find(x=>x.dataset.category===b.dataset.category)?.focus();}});
document.getElementById("skills").innerHTML=skills.map(s=>'<article class="skill-card"><div class="skill-title"><span class="module-icon '+(s[5]==="blue"?"violet":s[5])+'">'+s[0]+'</span><h3>'+s[1]+'</h3></div><span class="level">'+s[2]+'</span><p>'+s[3]+'</p>'+tagList(s[4])+'</article>').join("");
const theme=document.getElementById("theme"),root=document.documentElement;
function setTheme(mode){root.dataset.theme=mode;theme.textContent=mode==="white"?"☀":"◐";theme.setAttribute("aria-label",mode==="white"?"Switch to warm white theme":"Switch to pure white theme");}
try{setTheme(localStorage.getItem("ali-orange-theme")==="warm"?"warm":"white")}catch(e){setTheme("white")}
theme.addEventListener("click",()=>{const mode=root.dataset.theme==="white"?"warm":"white";setTheme(mode);try{localStorage.setItem("ali-orange-theme",mode)}catch(e){}});
const menu=document.getElementById("menu"),nav=document.getElementById("nav");function closeMenu(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Open navigation");}
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close navigation":"Open navigation");});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});document.getElementById("year").textContent=new Date().getFullYear();

// Decorative effects never prevent access to the page; honor reduced motion.
const motion=document.getElementById("motion"),reduce=window.matchMedia("(prefers-reduced-motion: reduce)");
function setMotion(paused){root.classList.toggle("motion-paused",paused);motion.setAttribute("aria-pressed",String(paused));motion.textContent=paused?"Resume effects":"Pause effects";}
setMotion(reduce.matches);motion.addEventListener("click",()=>setMotion(!root.classList.contains("motion-paused")));
reduce.addEventListener?.("change",e=>setMotion(e.matches));
let reveal;
if("IntersectionObserver" in window && !reduce.matches){
 reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("in-view");reveal.unobserve(entry.target)}}),{threshold:0.12,rootMargin:"0px 0px -20px 0px"});
 document.querySelectorAll(".section-head,.about-grid,.timeline article,.education,.feature-grid .panel,.contact-panel").forEach(el=>{el.classList.add("reveal");reveal.observe(el)});
}
function enhanceCards(){
 document.querySelectorAll(".project-card,.skill-card").forEach((el,i)=>{
  if(el.dataset.enhanced)return;
  el.dataset.enhanced="true";el.style.setProperty("--card-delay",Math.min(i%3,2)*65+"ms");
  if(reveal){el.classList.add("reveal");reveal.observe(el)}
  el.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;const r=el.getBoundingClientRect();el.style.setProperty("--mx",e.clientX-r.left+"px");el.style.setProperty("--my",e.clientY-r.top+"px")});
 });
}
enhanceCards();
const heroVisual=document.querySelector(".orange-stage");
heroVisual.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse"||reduce.matches||root.classList.contains("motion-paused"))return;const r=heroVisual.getBoundingClientRect();heroVisual.style.setProperty("--px",((e.clientX-r.left)/r.width-.5)*12+"px");heroVisual.style.setProperty("--py",((e.clientY-r.top)/r.height-.5)*12+"px")});
heroVisual.addEventListener("pointerleave",()=>{heroVisual.style.setProperty("--px","0px");heroVisual.style.setProperty("--py","0px")});
