const NAV=[["Entrées","entrees"],["Plats","plats"],["Pastas","pasta"],["Pizzas","pizza-rouge"],["Burgers","burgers"],["Sandwichs","sandwichs"],["Tacos","tacos"],["Frites","frites"],["Kids","kids"],["Healthy","healthy"],["Desserts","desserts"],["Boissons","boissons"],["Mocktails","mocktails"],["Jus","jus"],["Milkshakes","milkshakes"],["Glacés","cafe-froid"],["Chauds","cafe-chaud"],["Infos","infos"]];
// L'ordre de la page suit l'ordre des boutons ci-dessus (les pizzas sauce blanche suivent les pizzas sauce rouge).
const ORDER=NAV.map(n=>n[1]).filter(id=>id!=="infos").flatMap(id=>id==="pizza-rouge"?[id,"pizza-blanche"]:[id]);
// Photo en bannière au-dessus d'une catégorie : identifiant de section -> fichier dans images/banners/ (sans .jpg).
const BANNER={entrees:"entrees","pizza-rouge":"pizzas",burgers:"burgers",plats:"plats",frites:"frites",desserts:"desserts",mocktails:"mocktails",jus:"jus","cafe-froid":"cafes"};
// Plats mis en avant (étiquette « Signature »). À modifier librement.
const SIGNATURE=["Burrata fiesta","Le Tropical suprême","Salade Le Tropical","Camembert croquant","Bœuf Stroganov"];
// Infos affichées en bas de page : remplissez les champs voulus.
const INFO={Adresse:"",Téléphone:"",Horaires:"",Instagram:""};

const $=s=>document.querySelector(s),byId=Object.fromEntries(MENU.map(s=>[s.id,s]));
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
// Les notes de suppléments sont remplacées par des encadrés (voir BOX plus bas).
["pizza-blanche","tacos","burgers"].forEach(id=>delete byId[id].note);
// Les salades sont regroupées avec les entrées dans une seule catégorie « Entrées ».
if(byId.salades)byId.entrees.items.push(...byId.salades.items);
// Si une description contient « Supplément xxx +250 DA », le supplément s'affiche dans une pastille claire sous la description.
const desc=d=>{if(!d)return"";const m=d.match(/\s*Supplément (.+?) \+(\d+) DA\.?/);if(!m)return `<p>${esc(d)}</p>`;const r=d.replace(m[0],"").trim();return (r?`<p>${esc(r)}</p>`:"")+`<p class="xp"><span class="x"><strong>+ ${m[2]} DA</strong> Supplément ${esc(m[1])}</span></p>`};
const price=p=>p==="—"?"—":p+" <small>DA</small>";
function html(id){
  const s=byId[id],b=BANNER[id];
  const rows=s.items.map(l=>l.split("|")).map(([n,p,d])=>`<div class="row"><div><b>${esc(n)}</b>${SIGNATURE.includes(n)?'<em>Signature</em>':""}<i></i><span class="price">${price(p)}</span></div>${desc(d)}</div>`).join("");
  return `<section id="${id}"><div class="sh"><h2>${s.t}</h2></div>${b?`<figure class="banner"><img src="images/banners/${b}.jpg" alt="Photos : ${esc(s.t)}" loading="lazy"></figure>`:""}${s.note?`<p class="note">${esc(s.note)}</p>`:""}<div class="list">${rows}</div></section>`;
}
const info=Object.entries(INFO).filter(([,v])=>v).map(([k,v])=>`<li><b>${k}</b><br>${esc(v)}</li>`).join("");
$("#menu").innerHTML=ORDER.map(html).join("")+`<section id="infos"><div class="sh"><h2>Le restaurant</h2></div><div class="gal"><img src="images/facade.jpg" alt="Façade du restaurant Le Tropical" loading="lazy"><img src="images/salle-orange.jpg" alt="Salle du restaurant" loading="lazy"><img src="images/salle-lampes.jpg" alt="Salle et luminaires" loading="lazy"></div>${info?`<ul class="info">${info}</ul>`:""}</section>`;
// Encadrés de suppléments : section où l'afficher, titre, sous-titre, lignes [prix en DA, texte]. Modifiez librement.
const BOX=[
{id:"pizza-blanche",t:"Suppléments pizzas",s:"Ajoutez des ingrédients à votre pizza",r:[["50","Œuf"],["150","Champignons, câpres, camembert"],["200","Poulet, viande, thon, poulet fumé, mozzarella, miel, noix"],["250","Roquefort, chèvre, cheddar, gruyère, pesto, anchois"],["300","Crevettes"],["400","Saumon"]]},
{id:"tacos",t:"Suppléments tacos",s:"Ajoutez des ingrédients à votre tacos",r:[["50","Œuf, oignons caramélisés, cornichon, sauce maison"],["100","Sauce fromagère"],["150","Fromage, poulet fumé"],["200","Viandes, pesto, gratiné"]]},
{id:"burgers",t:"Sauce supplémentaire",c:1,r:[["350","Sauce supplémentaire pour burger"]]}];
BOX.forEach(b=>$("#"+b.id).insertAdjacentHTML("beforeend",`<div class="suppl${b.c?" center":""}"><h3>${b.t}</h3>${b.s?`<p>${b.s}</p>`:""}${b.r.map(([p,t])=>`<div class="s"><b>+ ${p} DA</b><span>${t}</span></div>`).join("")}</div>`));
$("#nav").innerHTML=NAV.map(([t,id])=>`<a href="#${id}">${t}</a>`).join("");
const alias={"pizza-blanche":"pizza-rouge"};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const id=alias[e.target.id]||e.target.id,nav=$("#nav");nav.querySelectorAll("a").forEach(a=>a.classList.toggle("on",a.hash==="#"+id));const on=nav.querySelector(".on");on&&nav.scrollTo({left:on.offsetLeft-24,behavior:"smooth"})}}),{rootMargin:"-140px 0px -70% 0px"});
document.querySelectorAll("#menu section").forEach(s=>io.observe(s));