const $=id=>document.getElementById(id), S=SITE;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
let L="ar";try{L=localStorage.getItem("lang")||"ar"}catch(e){}
const EN=()=>L==="en"&&S.en;
const v=k=>(EN()&&S.en[k]!==undefined)?S.en[k]:S[k];
const arr=k=>S[k].map((x,i)=>Object.assign({},x,EN()&&S.en[k]?S.en[k][i]:{}));
const empty=id=>{$(id).innerHTML=""};
const root=document.documentElement;

function render(){
  root.lang=L;root.dir=L==="en"?"ltr":"rtl";
  document.title=EN()?S.en.title:"ديوان وزارة الخدمة المدنية – المنطقة الشرقية";
  document.querySelectorAll("[data-en]").forEach(n=>{if(n.dataset.ar===undefined)n.dataset.ar=n.innerHTML;n.innerHTML=EN()?n.dataset.en:n.dataset.ar});
  document.querySelectorAll("[data-en-ph]").forEach(n=>{if(n.dataset.arPh===undefined)n.dataset.arPh=n.placeholder;n.placeholder=EN()?n.dataset.enPh:n.dataset.arPh});
  $("langBtn").textContent=EN()?"ع":"EN";
  $("aboutText").textContent=v("about");$("sinceYear").textContent=S.since;
  $("dirName").textContent=v("directorName");$("dirTitle").textContent=v("directorTitle");
  $("addr").textContent=(EN()?"Address: ":"العنوان: ")+v("address");
  if(S.hours){$("hours").textContent=(EN()?"Working hours: ":"أوقات الدوام: ")+v("hours");$("hours").hidden=false}else $("hours").hidden=true;
  if(S.credit){$("credit").textContent=v("credit")}else $("credit").hidden=true;
  // timeline
  empty("timeline");v("timeline").forEach(i=>{const l=el("li");l.append(el("b",0,i.y+": "),i.t);$("timeline").append(l)});
  // departments
  empty("deptGrid");const deps=arr("departments");
  deps.forEach(d=>{const c=el("div","card");if(d.img){const i=el("img");i.src=d.img;i.alt=d.name;c.append(i)}
    c.append(el("h3",0,d.name),el("p",0,d.desc));$("deptGrid").append(c)});
  $("deptCount").textContent=deps.length;
  // news + ticker
  empty("newsGrid");empty("tkTrack");
  arr("news").forEach((n,i)=>{const c=el("div","card");const a=el("a",0,(EN()?"Read the story at ":"اقرأ الخبر في ")+n.s);a.href=n.u;a.target="_blank";a.rel="noopener";
    c.append(el("h3",0,n.t),el("p",0,(n.date?n.date+" – ":"")+n.d),a);$("newsGrid").append(c);
    if(i<4){const t=el("a",0,n.t);t.href=n.u;t.target="_blank";t.rel="noopener";$("tkTrack").append(t)}});
  // faq
  empty("faqList");v("faq").forEach(f=>{const d=el("details");d.append(el("summary",0,f.q),el("p",0,f.a));$("faqList").append(d)});
  // guides
  empty("guideList");S.guides.forEach(g=>{const d=el("details");d.append(el("summary",0,g.service));
    if(g.docs&&g.docs.length){d.append(el("h4",0,EN()?"Required documents":"الأوراق المطلوبة"));const u=el("ul");g.docs.forEach(x=>u.append(el("li",0,x)));d.append(u)}
    if(g.steps&&g.steps.length){d.append(el("h4",0,EN()?"Steps":"الخطوات"));const o=el("ol");g.steps.forEach(x=>o.append(el("li",0,x)));d.append(o)}
    $("guideList").append(d)});
  // files
  empty("fileGrid");S.files.forEach(f=>{const a=el("a","card",f.name);a.href=f.file;a.download="";$("fileGrid").append(a)});
  // org
  empty("orgTree");const tree=(items)=>{const u=el("ul");items.forEach(n=>{const li=el("li");li.append(el("b",0,n.title));if(n.name)li.append(el("span",0," – "+n.name));
    if(n.children&&n.children.length)li.append(tree(n.children));u.append(li)});return u};
  if(S.org.length)$("orgTree").append(tree(S.org));
  // gallery
  empty("galGrid");S.gallery.forEach(f=>{const i=el("img");i.src=f;i.alt=EN()?"Photo from the Office":"صورة من الديوان";i.loading="lazy";
    i.onclick=()=>{$("lb").querySelector("img").src=i.src;$("lb").hidden=false};$("galGrid").append(i)});
  // إخفاء الأقسام الفاضية
  const hide=(sec,nav,cond)=>{$(sec).hidden=!cond;if(nav){const n=$(nav);if(n)n.hidden=!cond}};
  hide("gallery","navGal",S.gallery.length>0);hide("guides","navGuides",S.guides.length>0);
  hide("org",null,S.org.length>0);hide("downloads",null,S.files.length>0);
  // عدّاد الموظفين
  const e=String(S.employees||"").trim();$("empCount").parentElement.hidden=!e;
  if(e){const n=parseInt(e.replace(/\D/g,""));$("empCount").textContent=/^\d+$/.test(e)&&!isNaN(n)?n:e}
  $("fabShare").textContent=EN()?"Share":"مشاركة";
}
$("lb").onclick=()=>$("lb").hidden=true;

// ثابت (ما يتغير بتغيير اللغة)
const q=encodeURIComponent(S.mapQuery);
$("mapFrame").src="https://www.google.com/maps?q="+q+"&output=embed&hl=ar";
$("mapLink").href="https://www.google.com/maps/search/?api=1&query="+q;
$("phoneLink").href="tel:"+S.phone;$("phoneText").textContent=S.phoneShow;
$("mailLink").href="mailto:"+S.email;$("mailText").textContent=S.email;
$("siteLink").href=S.website;$("siteText").textContent=S.website.replace("https://","");
if(S.facebook)$("fbLink").href=S.facebook;else $("fbLink").hidden=true;
if(S.directorImg){$("dirImg").src=S.directorImg;$("dirImg").hidden=false}
$("fabCall").href="tel:"+S.phone;$("fabMap").href=$("mapLink").href;
render();

// بحث الخدمات
$("deptSearch").addEventListener("input",e=>{const t=e.target.value.trim();let n=0;
  [...$("deptGrid").children].forEach(c=>{const m=c.textContent.toLowerCase().includes(t.toLowerCase());c.hidden=!m;if(m)n++});$("noDept").hidden=n>0});
// نموذج التواصل
$("form").addEventListener("submit",e=>{e.preventDefault();
  const type=$("fType").value,ph=$("fPhone").value.trim();
  const body=$("fMsg").value+"\n\n"+$("fName").value+(ph?"\n"+ph:"");
  location.href="mailto:"+S.email+"?subject="+encodeURIComponent("["+type+"] "+$("fSubj").value)+"&body="+encodeURIComponent(body)});
// القائمة، الأعلى، المشاركة
$("menuBtn").onclick=()=>{const o=$("nav").classList.toggle("open");$("menuBtn").setAttribute("aria-expanded",o)};
$("nav").addEventListener("click",e=>{if(e.target.tagName==="A")$("nav").classList.remove("open")});
addEventListener("scroll",()=>$("toTop").hidden=scrollY<500);
$("toTop").onclick=()=>scrollTo({top:0});
$("fabShare").onclick=()=>{const u=location.href.split("#")[0];
  if(navigator.share)navigator.share({title:document.title,url:u}).catch(()=>{});
  else if(navigator.clipboard)navigator.clipboard.writeText(u).then(()=>{$("fabShare").textContent=EN()?"Copied":"تم النسخ";setTimeout(()=>$("fabShare").textContent=EN()?"Share":"مشاركة",1800)})};
// الوضع الليلي واللغة
try{if(localStorage.getItem("theme")==="dark")root.dataset.theme="dark"}catch(e){}
$("themeBtn").onclick=()=>{const d=root.dataset.theme==="dark";if(d)delete root.dataset.theme;else root.dataset.theme="dark";
  try{localStorage.setItem("theme",d?"light":"dark")}catch(e){}};
$("langBtn").onclick=()=>{L=EN()?"ar":"en";try{localStorage.setItem("lang",L)}catch(e){}render()};
// رمز QR
try{if(window.QRCode){const url=location.origin+location.pathname;new QRCode($("qr"),{text:url,width:200,height:200,colorDark:"#0c3a66",colorLight:"#ffffff"});$("qrBox").hidden=false;
  $("qrDl").onclick=()=>{const c=$("qr").querySelector("canvas"),i=$("qr").querySelector("img");const a=document.createElement("a");a.download="diwan-qr.png";a.href=c?c.toDataURL("image/png"):i.src;a.click()}}}catch(e){}
