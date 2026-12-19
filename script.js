const ORDER=["entrees","salades","pasta","pizza-rouge","pizza-blanche","burgers","sandwichs","tacos","frites","plats","kids","healthy","desserts","boissons","mocktails","jus","cafe"];
const NAV=[["Entrées","entrees"],["Salades","salades"],["Pastas","pasta"],["Pizzas","pizza-rouge"],["Burgers","burgers"],["Sandwichs","sandwichs"],["Tacos","tacos"],["Frites","frites"],["Plats","plats"],["Kids","kids"],["Healthy","healthy"],["Desserts","desserts"],["Boissons","boissons"],["Mocktails","mocktails"],["Jus","jus"],["Cafés","cafe"],["Infos","infos"]];
// Photo en bannière au-dessus d'une catégorie : identifiant de section -> fichier dans images/banners/ (sans .jpg).
const BANNER={entrees:"entrees","pizza-rouge":"pizzas",burgers:"burgers",plats:"plats",frites:"frites",desserts:"desserts",mocktails:"mocktails",jus:"jus",cafe:"cafes"};
// Plats mis en avant (étiquette « Signature »). À modifier librement.
const SIGNATURE=["Burrata fiesta","Le Tropical suprême","Salade Le Tropical","Camembert croquant","Bœuf Stroganov"];
// Infos affichées en bas de page : remplissez les champs voulus.
const INFO={Adresse:"",Téléphone:"",Horaires:"",Instagram:""};

const $=s=>document.querySelector(s),byId=Object.fromEntries(MENU.map(s=>[s.id,s]));
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const price=p=>p==="—"?"—":p+" <small>DA</small>";
function html(id){
  const s=byId[id],b=BANNER[id];
  const rows=s.items.map(l=>l.split("|")).map(([n,p,d])=>`<div class="row"><div><b>${esc(n)}</b>${SIGNATURE.includes(n)?'<em>Signature</em>':""}<i></i><span class="price">${price(p)}</span></div>${d?`<p>${esc(d)}</p>`:""}</div>`).join("");
  return `<section id="${id}"><div class="sh"><h2>${s.t}</h2></div>${b?`<figure class="banner"><img src="images/banners/${b}.jpg" alt="Photos : ${esc(s.t)}" loading="lazy"></figure>`:""}${s.note?`<p class="note">${esc(s.note)}</p>`:""}<div class="list">${rows}</div></section>`;
}
const info=Object.entries(INFO).filter(([,v])=>v).map(([k,v])=>`<li><b>${k}</b><br>${esc(v)}</li>`).join("");
$("#menu").innerHTML=ORDER.map(html).join("")+`<section id="infos"><div class="sh"><h2>Le restaurant</h2></div><div class="gal"><img src="images/facade.jpg" alt="Façade du restaurant Le Tropical" loading="lazy"><img src="images/salle-orange.jpg" alt="Salle du restaurant" loading="lazy"><img src="images/salle-lampes.jpg" alt="Salle et luminaires" loading="lazy"></div>${info?`<ul class="info">${info}</ul>`:""}</section>`;
$("#nav").innerHTML=NAV.map(([t,id])=>`<a href="#${id}">${t}</a>`).join("");
const alias={"pizza-blanche":"pizza-rouge"};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const id=alias[e.target.id]||e.target.id,nav=$("#nav");nav.querySelectorAll("a").forEach(a=>a.classList.toggle("on",a.hash==="#"+id));const on=nav.querySelector(".on");on&&nav.scrollTo({left:on.offsetLeft-24,behavior:"smooth"})}}),{rootMargin:"-140px 0px -70% 0px"});
document.querySelectorAll("#menu section").forEach(s=>io.observe(s));
