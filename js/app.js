/* Builds the whole page from window.SITE (see content/*.js). No need to edit this file for normal changes. */
(function(){
var S=window.SITE,$=function(s,r){return(r||document).querySelector(s)};
var e=function(t){return String(t==null?"":t).replace(/[&<>"']/g,function(m){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]})};
var bg=function(u){return u?' style="background-image:url(\''+e(u)+'\')"':""};
var PLUS='<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1.5a2 2 0 0 1 2 2V6h2.5a2 2 0 1 1 0 4H10v2.5a2 2 0 1 1-4 0V10H3.5a2 2 0 1 1 0-4H6V3.5a2 2 0 0 1 2-2z"/></svg>';
var CLOVER='<svg viewBox="0 0 48 48" fill="currentColor"><circle cx="24" cy="10" r="8.5"/><circle cx="24" cy="38" r="8.5"/><circle cx="10" cy="24" r="8.5"/><circle cx="38" cy="24" r="8.5"/><circle cx="24" cy="24" r="6" fill="#fff"/><circle cx="24" cy="24" r="3.5"/></svg>';
var ARROW='<svg width="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 12L12 4M5 4h7v7"/></svg>';
var btn=function(b,c,ic){return b?'<a class="btn '+(c||"")+'" href="'+e(b.href)+'">'+(ic===false?"":'<span class="dot">'+(ic||PLUS)+"</span>")+e(b.label)+"</a>":""};
var head=function(x){return(x.eyebrow?'<p class="eyebrow">'+e(x.eyebrow)+"</p>":"")+"<h2>"+e(x.title)+"</h2>"};

// theme + fonts
if(S.theme){for(var k in S.theme)document.documentElement.style.setProperty("--"+k,S.theme[k]);}
document.title=S.title||S.brand;
var h=S.hero,i=S.intro,sv=S.services,w=S.why,c=S.conditions,st=S.struggle,t=S.testimonials,b=S.blog,a=S.appointment,ct=S.contact,f=S.faq,ft=S.footer;

var html='';
// header
html+='<header class="hdr"><div class="bar"><a class="logo" href="#top">'+CLOVER.replace("<svg",'<svg style="color:var(--teal)"')+'<span>'+e(S.brand)+'</span></a>'+
'<ul class="nav" id="nav">'+S.nav.map(function(n,ix){return'<li><a href="'+e(n.href)+'"'+(ix===0?' class="on"':"")+">"+e(n.label)+"</a>"+(n.sub?'<ul class="sub">'+n.sub.map(function(s){return'<li><a href="'+e(s.href)+'">'+e(s.label)+"</a></li>"}).join("")+"</ul>":"")+"</li>"}).join("")+'</ul>'+
'<div class="acts"><a class="tel" href="tel:'+e(S.phoneHref)+'"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 4.2 2 2 0 0 1 3.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L7.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg></i><span>'+e(S.phone)+'</span></a>'+btn(S.headerCta,"")+
'<button class="burger" id="burger" aria-label="Menu" aria-expanded="false" aria-controls="nav"><span></span><span></span></button></div></div></header>';

html+='<main id="top">';
// hero
html+='<div class="heroW"><section class="hero"'+bg(h.img)+'><h1>'+e(h.title)+'</h1><div class="cta">'+btn(h.btn1,"yellow",'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3.5 12.5l9-9"/><circle cx="4.5" cy="4.5" r="1.4"/><circle cx="11.5" cy="11.5" r="1.4"/></svg>')+btn(h.btn2,"white")+'</div>'+
(h.rating?'<div class="rate"><b>'+e(h.rating.value)+'</b><div><div aria-hidden="true" style="letter-spacing:4px">★★★★★</div><small>'+e(h.rating.label)+'</small></div></div>':"")+
'<ul class="notch">'+h.perks.map(function(p){return"<li>"+CLOVER+e(p)+"</li>"}).join("")+'</ul></section></div>';
// intro
html+='<section id="about"><div class="wrap"><div class="intro rv"><div class="photo"'+bg(i.img)+'><a class="tag" href="'+e(i.btn1.href)+'"><b>'+e(i.name)+'</b>'+e(i.role)+'</a></div><div><p class="eyebrow">'+e(i.eyebrow)+'</p><h2>'+e(i.title)+'</h2><p>'+e(i.text)+'</p><div class="row">'+btn(i.btn1,"plain",false)+btn(i.btn2,"line plain",false)+'</div></div></div>'+(i.wide?'<div class="wide rv"'+bg(i.wide)+'></div>':"")+'</div></section>';
// services
html+='<section class="band" id="services"><div class="wrap"><div class="center rv">'+head(sv)+'</div><div class="cards">'+sv.items.map(function(x){return'<a class="card rv" href="'+e(x.href||"#contact")+'"><div class="im"'+bg(x.img)+'></div><div class="lab"><h5>'+e(x.title)+'</h5><p>'+e(x.text)+'</p></div></a>'}).join("")+'</div><div class="center">'+btn(sv.cta,"teal plain",false)+'</div></div></section>';
// why
html+='<section id="why"><div class="wrap"><div class="why rv"><div class="award"'+bg(w.img)+'><div class="tag"><b>'+e(w.award.title)+'</b>'+e(w.award.text)+'</div></div><div><p class="eyebrow">'+e(w.eyebrow)+'</p><h2>'+e(w.title)+'</h2><p class="lead" style="margin-top:18px">'+e(w.text)+'</p><hr><p style="margin:0">'+e(w.note)+'</p><ul class="checks">'+w.points.map(function(p){return'<li><span class="dot">'+PLUS+"</span>"+e(p)+"</li>"}).join("")+'</ul></div></div></div></section>';
// conditions
html+='<section class="cond" id="conditions"><div class="wrap rv"><p class="eyebrow">'+e(c.eyebrow)+'</p><h2>'+e(c.title)+'</h2><p class="lead" style="margin-top:16px">'+e(c.text)+'</p><div class="chips">'+c.items.map(function(x){return'<a href="'+e(x.href||"#contact")+'"><span class="dot">'+PLUS+"</span>"+e(x.label)+"</a>"}).join("")+'</div>'+btn(c.cta,"teal plain",false)+'</div></section>';
// tiles
html+='<section id="patients"><div class="wrap"><div class="tiles">'+S.tiles.map(function(x){return'<a class="tile rv '+e(x.kind||"")+'" href="'+e(x.href)+'"'+bg(x.img)+'><div>'+(x.big?'<div class="big">'+e(x.big)+"</div>":"")+'<small>'+e(x.small)+'</small></div><h4>'+e(x.title)+'</h4><span class="go">'+ARROW+"</span></a>"}).join("")+'</div></div></section>';
// struggle
html+='<section class="struggle" style="padding:90px 24px;'+(st.img?"background-image:linear-gradient(rgba(20,40,38,.55),rgba(20,40,38,.55)),url('"+e(st.img)+"')":"")+'"><h2>'+e(st.title)+'</h2><div class="chips">'+st.chips.map(function(x){return'<a href="'+e(x.href||"#contact")+'"><span class="dot">'+PLUS+"</span>"+e(x.label)+"</a>"}).join("")+'</div><div class="row"><a class="btn yellow" href="tel:'+e(S.phoneHref)+'"><span class="dot">'+PLUS+'</span>'+e(S.phone)+'</a>'+btn(st.btn,"white")+'</div></section>';
// testimonials
html+='<section class="tst" id="reviews"><div class="wrap"><div class="hd"><div>'+(t.sample?'<span class="sample">Sample content, replace with real feedback</span>':"")+'<p class="eyebrow">'+e(t.eyebrow)+'</p><h2>'+e(t.title)+'</h2></div>'+btn(t.cta,"line plain",false)+'</div><div class="tr"><div class="score"><b class="big">'+e(t.score)+'</b><div class="stars" aria-hidden="true">★★★★★</div><small>'+e(t.scoreLabel)+'</small></div><div class="slider">'+t.items.map(function(x){return'<figure class="q" style="margin:0"><div><div class="mk">“</div><p>'+e(x.text)+'</p></div><div><b>'+e(x.name)+'</b><br><span>'+e(x.tag)+'</span></div></figure>'}).join("")+'</div></div></div></section>';
// blog
html+='<section><div class="wrap"><div class="hd"><div>'+head(b)+'</div>'+btn(b.cta,"line plain",false)+'</div><div class="blog">'+b.items.map(function(x){return'<a class="post rv" href="'+e(x.href||"#")+'"><div class="im"'+bg(x.img)+'></div><small>'+e(x.cat)+'</small><h5>'+e(x.title)+'</h5></a>'}).join("")+'</div></div></section>';
// appointment
html+='<section id="contact"><div class="wrap"><div class="apt"><form class="form rv" id="form" novalidate><h2>'+e(a.title)+'</h2><p>'+e(a.text)+'</p>'+
'<div class="f"><label for="fn">Your name</label><input id="fn" required placeholder="e.g. Asha Rao" autocomplete="name"><span class="err" id="en"></span></div>'+
'<div class="f"><label for="fp">Phone number</label><input id="fp" type="tel" required placeholder="e.g. +91 98765 43210" autocomplete="tel"><span class="err" id="ep"></span></div>'+
'<div class="f"><label for="fe">Email address (optional)</label><input id="fe" type="email" placeholder="e.g. asha@email.com"></div>'+
'<div class="f"><label for="fs">Therapy</label><select id="fs"><option value="">Select</option>'+a.options.map(function(o){return"<option>"+e(o)+"</option>"}).join("")+'</select></div>'+
'<div class="f full"><label for="fm">How can we help?</label><textarea id="fm" placeholder="Type here"></textarea></div><div class="f full"><button class="btn teal plain" type="submit">'+e(a.submit)+'</button></div></form>'+
'<aside class="info rv"'+bg(ct.img)+'><div><small>Phone</small><b><a href="tel:'+e(S.phoneHref)+'">'+e(S.phone)+'</a></b></div><div><small>Address</small><b>'+e(ct.address)+'</b></div><div><small>Office hours</small><h3>'+ct.hours.map(e).join("<br>")+'</h3></div></aside></div></div></section>';
// faq
html+='<section id="faq"><div class="wrap"><div class="faq"><div class="rv">'+head(f)+'</div><div>'+f.items.map(function(x,n){return"<details"+(n===0?" open":"")+"><summary>"+e(x.q)+"</summary><p>"+e(x.a)+"</p></details>"}).join("")+'</div></div></div></section>';
html+='<div class="map">'+(S.map?'<iframe loading="lazy" title="Map" src="'+e(S.map)+'"></iframe>':"")+'</div></main>';
// footer
html+='<footer><div class="wrap"><div class="fg"><div><div class="logo" style="color:#fff">'+CLOVER+'<span>'+e(S.brand)+'</span></div><p style="opacity:.8;max-width:30ch">'+e(ft.about)+'</p></div>'+ft.columns.map(function(col){return"<div><h6>"+e(col.title)+"</h6><ul>"+col.links.map(function(l){return'<li><a href="'+e(l.href)+'">'+e(l.label)+"</a></li>"}).join("")+"</ul></div>"}).join("")+'</div><div class="fb"><span>'+e(ft.copy)+'</span><span>'+ft.legal.map(function(l){return'<a href="'+e(l.href)+'">'+e(l.label)+"</a>"}).join(" · ")+'</span></div></div></footer><a class="up" href="#top" aria-label="Back to top">'+ARROW.replace('<path d="M4 12L12 4M5 4h7v7"/>','<path d="M8 13V3M3.5 7.5L8 3l4.5 4.5"/>')+'</a>';
$("#app").innerHTML=html;

// behaviour
var bu=$("#burger"),nv=$("#nav");
bu.addEventListener("click",function(){var o=nv.classList.toggle("open");bu.setAttribute("aria-expanded",o)});
nv.addEventListener("click",function(ev){if(ev.target.closest("a"))nv.classList.remove("open")});
$("#form").addEventListener("submit",function(ev){ev.preventDefault();
 var n=$("#fn").value.trim(),p=$("#fp").value.trim();
 $("#en").textContent=n?"":"Please enter your name.";$("#ep").textContent=/^[+\d][\d\s-]{7,}$/.test(p)?"":"Please enter a valid phone number.";
 if(!n||$("#ep").textContent)return;
 var msg="Hello "+S.brand+", I would like to request an appointment.\nName: "+n+"\nPhone: "+p+"\nEmail: "+($("#fe").value||"-")+"\nTherapy: "+($("#fs").value||"Not sure")+"\nMessage: "+($("#fm").value||"-");
 window.open("https://wa.me/"+S.whatsapp+"?text="+encodeURIComponent(msg),"_blank","noopener")});
if("IntersectionObserver"in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.1});document.querySelectorAll(".rv").forEach(function(el){io.observe(el)})}else document.querySelectorAll(".rv").forEach(function(el){el.classList.add("in")});
})();
