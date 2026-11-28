const $=id=>document.getElementById(id), S=SITE;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
$("aboutText").textContent=S.about; $("sinceYear").textContent=S.since;
$("dirName").textContent=S.directorName; $("dirTitle").textContent=S.directorTitle;
$("addr").textContent="العنوان: "+S.address;
if(S.hours)$("hours").textContent="أوقات الدوام: "+S.hours; else $("hours").hidden=true;
const q=encodeURIComponent(S.mapQuery);
$("mapFrame").src="https://www.google.com/maps?q="+q+"&output=embed&hl=ar";
$("mapLink").href="https://www.google.com/maps/search/?api=1&query="+q;
$("phoneLink").href="tel:"+S.phone;$("phoneText").textContent=S.phoneShow;
$("mailLink").href="mailto:"+S.email;$("mailText").textContent=S.email;
$("siteLink").href=S.website;$("siteText").textContent=S.website.replace("https://","");
if(S.credit)$("credit").textContent=S.credit;else $("credit").hidden=true;
if(S.directorImg){$("dirImg").src=S.directorImg;$("dirImg").hidden=false}
S.timeline.forEach(i=>{const l=el("li");const b=el("b",0,i.y+": ");l.append(b,i.t);$("timeline").append(l)});
// أقسام + بحث
const g=$("deptGrid");
S.departments.forEach(d=>{const c=el("div","card");
  if(d.img){const i=el("img");i.src=d.img;i.alt=d.name;c.append(i)}
  c.append(el("h3",0,d.name),el("p",0,d.desc));g.append(c)});
$("deptSearch").addEventListener("input",e=>{const v=e.target.value.trim();let n=0;
  [...g.children].forEach(c=>{const m=c.textContent.includes(v);c.hidden=!m;if(m)n++});$("noDept").hidden=n>0});
// أخبار
S.news.forEach(n=>{const c=el("div","card");const a=el("a",0,"اقرأ الخبر في "+n.s);a.href=n.u;a.target="_blank";a.rel="noopener";
  c.append(el("h3",0,n.t),el("p",0,(n.date?n.date+" – ":"")+n.d),a);$("newsGrid").append(c)});
// معرض
if(S.gallery.length){S.gallery.forEach(f=>{const i=el("img");i.src=f;i.alt="صورة من الديوان";i.loading="lazy";
  i.onclick=()=>{$("lb").querySelector("img").src=i.src;$("lb").hidden=false};$("galGrid").append(i)});
  $("lb").onclick=()=>$("lb").hidden=true}
else{$("gallery").hidden=true;document.querySelector('a[href="#gallery"]').hidden=true}
// أسئلة
S.faq.forEach(f=>{const d=el("details");d.append(el("summary",0,f.q),el("p",0,f.a));$("faqList").append(d)});
// عدّادات
const animate=(node,to)=>{let n=0;const st=Math.max(1,Math.ceil(to/40));const t=setInterval(()=>{n=Math.min(to,n+st);node.textContent=n;if(n>=to)clearInterval(t)},30)};
const emp=parseInt(String(S.employees).replace(/\D/g,""));
if(!String(S.employees).trim())$("empCount").parentElement.hidden=true;
else if(!isNaN(emp)&&/^\d+/.test(String(S.employees)))animate($("empCount"),emp);else $("empCount").textContent=S.employees;
animate($("deptCount"),S.departments.length);
// نموذج التواصل عبر البريد
$("form").addEventListener("submit",e=>{e.preventDefault();
  location.href="mailto:"+S.email+"?subject="+encodeURIComponent($("fSubj").value)+"&body="+encodeURIComponent($("fMsg").value+"\n\n"+$("fName").value)});
// قائمة الجوال + زر الأعلى
$("menuBtn").onclick=()=>{const o=$("nav").classList.toggle("open");$("menuBtn").setAttribute("aria-expanded",o)};
$("nav").addEventListener("click",e=>{if(e.target.tagName==="A")$("nav").classList.remove("open")});
addEventListener("scroll",()=>$("toTop").hidden=scrollY<500);
$("toTop").onclick=()=>scrollTo({top:0});
