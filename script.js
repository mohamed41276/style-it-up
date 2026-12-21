const copy = {
 fr: {
  nav_services:"Prestations",nav_gallery:"Galerie",nav_infos:"Infos",nav_contact:"Contact",hero_tag:"100% Femme · Agadir",
  hero_title:"Votre parenthèse beauté, rien qu'à vous.",hero_text:"Un salon 100% féminin à Agadir, dédié à la coiffure, aux ongles et aux soins beauté.",hero_visual:"Féminin · Agadir",image_illustration:"Image d'illustration",
  view_tariffs:"Voir les tarifs",call:"Appeler le salon",daily:"Tous les jours",univers:"univers de soins",signature:"le pack signature",
  univers_kicker:"Nos univers",univers_title:"La beauté, selon vos envies.",univers_intro:"Des prestations pour prendre soin de vous, de la tête aux ongles.",
  service_hair:"Coiffure & cheveux",service_hair_text:"Brushing, coupe, coloration et soins capillaires.",
  service_nails:"Onglerie",service_nails_text:"Manucure, pédicure, vernis permanent et nail art.",
  service_beauty:"Esthétique",service_beauty_text:"Soins visage, épilation, cils et sourcils.",
  service_japanese_manicure:"Manucure japonaise",service_japanese_manicure_text:"Une manucure douce pour des ongles naturellement brillants.",
  service_makeup:"Maquillage",service_makeup_text:"Maquillage de jour, de soirée ou de mariée.",
  service_packs:"Packs beauté",service_packs_text:"Des formules beauté à découvrir selon vos envies.",service_discover:"Découvrir les tarifs",
  experience_kicker:"L'expérience Style It Up",experience_title:"Un espace beauté dédié aux femmes.",
  experience_text:"Coiffure, onglerie, esthétique et maquillage : retrouvez vos essentiels beauté dans un seul lieu à Agadir.",
  experience_stamp:"IMAGE D'ILLUSTRATION",women_only:"100% féminin",six_univers:"6 univers de soins",daily_hours:"Tous les jours · 10h–00h",visit_us:"Préparer ma visite",
  footer_tagline:"Un espace beauté 100% féminin à Agadir.",footer_nav:"Navigation",footer_visit:"Visiter",footer_contact:"Contact",
  menu_kicker:"Prestations & tarifs",menu_title:"Chaque soin, à son tarif.",menu_intro:"Les univers de soins proposés par le salon.",
  gallery_kicker:"Le salon",gallery_title:"Quelques inspirations.",image_note:"Images d'illustration — voir les photos réelles sur Google Maps.",practical:"Infos pratiques",visit:"Venir au salon.",address:"Adresse",hours:"Horaires",
  hours_value:"Tous les jours, 10h00–00h00",phone:"Téléphone",social:"Réseaux",maps:"Itinéraire sur Google Maps",
  appointment:"Prenez rendez-vous.",appointment_text:"Par téléphone ou WhatsApp, l'équipe répond vite.",book:"Demander un rendez-vous",maps_photos:"Voir les photos sur Google Maps",
  name:"Nom complet",service:"Service",date:"Date",time:"Heure",send_whatsapp:"Envoyer sur WhatsApp"
 },
 en: {
  nav_services:"Services",nav_gallery:"Gallery",nav_infos:"Info",nav_contact:"Contact",hero_tag:"100% Women · Agadir",
  hero_title:"A beauty moment, just for you.",hero_text:"A women-only salon in Agadir for hair, nails and beauty treatments.",hero_visual:"Women only · Agadir",image_illustration:"Illustrative stock photo",
  view_tariffs:"View menu",call:"Call the salon",daily:"Every day",univers:"beauty universes",signature:"signature pack",
  univers_kicker:"Our services",univers_title:"Beauty, your way.",univers_intro:"Thoughtful care from head to fingertips.",
  service_hair:"Hair & styling",service_hair_text:"Blow-dries, cuts, colour and hair treatments.",
  service_nails:"Nail care",service_nails_text:"Manicures, pedicures, permanent polish and nail art.",
  service_beauty:"Beauty treatments",service_beauty_text:"Facials, waxing, lashes and brows.",
  service_japanese_manicure:"Japanese manicure",service_japanese_manicure_text:"A gentle manicure for naturally glossy nails.",
  service_makeup:"Makeup",service_makeup_text:"Day, evening and bridal makeup.",
  service_packs:"Beauty packages",service_packs_text:"Beauty packages to suit your needs.",service_discover:"Explore services",
  experience_kicker:"The Style It Up experience",experience_title:"A beauty space made for women.",
  experience_text:"Hair, nails, beauty treatments and makeup: find your beauty essentials in one place in Agadir.",
  experience_stamp:"STOCK PHOTO",women_only:"Women only",six_univers:"6 beauty categories",daily_hours:"Daily · 10am–midnight",visit_us:"Plan your visit",
  footer_tagline:"A women-only beauty space in Agadir.",footer_nav:"Navigation",footer_visit:"Visit us",footer_contact:"Contact",
  menu_kicker:"Services & prices",menu_title:"Every treatment, clearly priced.",menu_intro:"The beauty universes offered by the salon.",
  gallery_kicker:"The salon",gallery_title:"A few inspirations.",image_note:"Illustrative stock photos — see real salon photos on Google Maps.",practical:"Practical info",visit:"Find us.",address:"Address",hours:"Hours",
  hours_value:"Every day, 10:00–00:00",phone:"Phone",social:"Social",maps:"Directions on Google Maps",
  appointment:"Book an appointment.",appointment_text:"Call or WhatsApp; the team replies quickly.",book:"Request an appointment",maps_photos:"View salon photos on Google Maps",
  name:"Full name",service:"Service",date:"Date",time:"Time",send_whatsapp:"Send via WhatsApp"
 }
};

const menus = [
 {fr:"Coiffure",en:"Hairstyling",items:[
  ["Brushing","Blow-Dry Styling","Dès 30 DH"],["Coupe + brushing","Cut + blow-dry","130 DH"],["Coiffure bouclée","Curly hairstyling","70 DH"],
  ["Coiffure","Hairstyling","70 DH"],["Bain capillaire + masque","Hair bath + mask","30 DH"],["Coloration racines","Root colouring","150 DH"],
  ["Coloration complète","Full colouring","300 DH"],["Balayage / mèches","Balayage / highlights","500 DH"],
  ["Soin cheveux","Hair treatment","200 DH"],["Soin protéiné","Protein treatment","150 DH"],["Chignon / coiffure mariée","Bridal / updo styling","150 DH"]
 ]},
 {fr:"Onglerie",en:"Nails",items:[
  ["Vernis permanent","Semi-permanent gel polish","100 DH"],["Vernis permanent + design","Gel polish with design","120 DH"],
  ["Manucure classique","Classic manicure","50 DH"],["Pédicure classique","Classic pedicure","100 DH"],["Manucure spa","Spa manicure","100 DH"],
  ["Pédicure spa","Spa pedicure","150 DH"],["Faux ongles + permanent","Nail tips + gel polish","180 DH"],["Capsule + BIAB","Capsules + BIAB","250 DH"],
  ["Gel / construction","Gel / nail extensions","300 DH"],["Dépose","Soak-off removal","40 DH"],["Nail art","Custom nail art","Dès 50 DH"]
 ]},
 {fr:"Esthétique",en:"Beauty",items:[
  ["Soin visage classique","Classic facial","200 DH"],["HydraFacial","Hydrafacial","300 DH"],["Soin visage mariée","Bridal glow facial","400 DH"],
  ["Visage","Facial waxing","70 DH"],["Duvet","Upper-lip fuzz","20 DH"],["Menton","Chin waxing","20 DH"],["Demi-bras","Half arm waxing","50 DH"],
  ["Bras complets","Full arm waxing","80 DH"],["Aisselles","Underarm waxing","30 DH"],["Demi-jambes","Half-leg waxing","60 DH"],["Jambes complètes","Full-leg waxing","100 DH"],
  ["Maillot","Bikini line waxing","100 DH"],["Corps complet","Full body waxing","350 DH"],["Sourcils","Brow shaping","20 DH"],["Extension de cils","Classic lash extensions","50 DH"],
  ["Extension cil à cil","Classic 1-to-1 lash extensions","100 DH"],["Cils permanents","Permanent lashes","300 DH"],["Sourcils + coloration","Brows + tinting","50 DH"],
  ["Pigmentation","Pigmentation","Sur devis"]
 ]},
 {fr:"Manucure japonaise",en:"Japanese Manicure",items:[
  ["Manucure japonaise","Japanese Manicure","200 DH"],["Manucure japonaise + pédicure spa","Japanese Manicure + spa pedicure","300 DH"]
 ]},
 {fr:"Maquillage",en:"Makeup",items:[
  ["Maquillage jour / invité","Soft glam / guest makeup","100 DH"],["Maquillage soirée","Party glam makeup","150 DH"],["Maquillage mariée","Bridal glam makeup","Sur devis"]
 ]},
 {fr:"Packs",en:"Packs",items:[
  ["Pack Style It Up","Style It Up Pack","430 DH"],["Pack Mariage","Wedding Pack","350 DH"],["Pack Mariée","Bridal Pack","Sur devis"]
 ]}
];

let lang = localStorage.getItem("style-lang") || "fr";
let activeMenu = 0;

function t(key){ return copy[lang][key] || key; }
function applyLang(){
 document.documentElement.lang = lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
 const menuOpen=navToggle.getAttribute("aria-expanded")==="true";
 navToggle.setAttribute("aria-label",lang==="fr"?(menuOpen?"Fermer le menu":"Ouvrir le menu"):(menuOpen?"Close menu":"Open menu"));
 localStorage.setItem("style-lang",lang);
 renderMenu();
 renderBookingServices();
 renderGallery();
}

function renderMenu(){
 const tabs=document.getElementById("menu-tabs");
 tabs.innerHTML=menus.map((menu,i)=>`<button id="menu-tab-${i}" class="tab" role="tab" aria-controls="menu-panel" aria-selected="${i===activeMenu}" tabindex="${i===activeMenu?0:-1}" data-menu="${i}">${menu[lang]}</button>`).join("");
 tabs.querySelectorAll("[data-menu]").forEach(button=>button.onclick=()=>{activeMenu=Number(button.dataset.menu);renderMenu();});
 const menu=menus[activeMenu];
 let html=`<div id="menu-panel" class="panel active" role="tabpanel" aria-labelledby="menu-tab-${activeMenu}" tabindex="0">`;
 if(activeMenu===2){
   const groups=menu.items.slice(0,3), waxing=menu.items.slice(3,14), lashes=menu.items.slice(14);
   html+=renderGroup(lang==="fr"?"Soins visage":"Facials",groups)+renderGroup(lang==="fr"?"Épilation":"Waxing",waxing)+renderGroup(lang==="fr"?"Cils & sourcils":"Lashes & brows",lashes);
 } else if(activeMenu===5){
   html+=renderPack(lang==="fr"?"Pack Style It Up":"Style It Up Pack",lang==="fr"?"Manucure + pédicure + faux ongles":"Manicure + pedicure + false nails","430 DH");
   html+=renderPack(lang==="fr"?"Pack Mariage":"Wedding Pack",lang==="fr"?"Manucure + maquillage + soin visage":"Manicure + makeup + facial care","350 DH");
   html+=renderPack(lang==="fr"?"Pack Mariée":"Bridal Pack",lang==="fr"?"Soin visage + maquillage + coiffure sur demande":"Facial care + makeup + hair styling on request",lang==="fr"?"Sur devis":"On consultation");
 } else html+=menu.items.map(item=>renderRow(item)).join("");
 html+="</div>";
 document.getElementById("menu-content").innerHTML=html;
}
function renderRow(item){
 const name=lang==="fr"?item[0]:item[1];
 return `<div class="row"><div class="row-name">${name}</div><div class="price">${item[2]}</div></div>`;
}
function renderGroup(title,items){ return `<div class="group-title">${title}</div>${items.map(renderRow).join("")}`; }
function renderPack(name,desc,price){ return `<div class="pack"><div class="pack-name">${name}</div><div class="pack-desc">${desc}</div><div class="pack-price">${price}</div></div>`; }

function renderBookingServices(){
 const select=document.getElementById("booking-service");
 if(!select)return;
 const options=menus.flatMap(menu=>menu.items.map(item=>lang==="fr"?item[0]:item[1]));
 select.innerHTML=`<option value="">${lang==="fr"?"Choisir":"Choose"}</option>`+options.map(option=>`<option>${option}</option>`).join("");
}

document.getElementById("lang-toggle").onclick=()=>{lang=lang==="fr"?"en":"fr";applyLang();};
const navToggle=document.getElementById("nav-toggle");
const navLinks=document.getElementById("primary-navigation");
function closeNavigation(){
 navToggle.setAttribute("aria-expanded","false");
 navToggle.setAttribute("aria-label",lang==="fr"?"Ouvrir le menu":"Open menu");
 navLinks.classList.remove("is-open");
}
navToggle.addEventListener("click",()=>{
 const isOpen=navToggle.getAttribute("aria-expanded")==="true";
 navToggle.setAttribute("aria-expanded",String(!isOpen));
 navToggle.setAttribute("aria-label",lang==="fr"?(isOpen?"Ouvrir le menu":"Fermer le menu"):(isOpen?"Open menu":"Close menu"));
 navLinks.classList.toggle("is-open",!isOpen);
});
navLinks.querySelectorAll("a").forEach(link=>link.addEventListener("click",closeNavigation));
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeNavigation();});
const modal=document.getElementById("booking-modal");
document.getElementById("open-booking").onclick=()=>modal.showModal();
document.getElementById("nav-book").onclick=()=>modal.showModal();
document.getElementById("hero-book").onclick=()=>modal.showModal();
document.getElementById("close-booking").onclick=()=>modal.close();
const dateInput=document.querySelector('input[name="date"]');
dateInput.min=new Date().toISOString().slice(0,10);
document.getElementById("booking-form").addEventListener("submit",event=>{
 event.preventDefault();
 const form=event.currentTarget;
 const data=new FormData(form);
 const text=`Bonjour STYLE IT UP,\nJe souhaite prendre rendez-vous.\nNom: ${data.get("name")}\nTéléphone: ${data.get("phone")}\nService: ${data.get("service")}\nDate: ${data.get("date")}\nHeure: ${data.get("time")}`;
 document.getElementById("form-status").textContent=lang==="fr"?"Ouverture de WhatsApp…":"Opening WhatsApp…";
 window.open(`https://wa.me/212663633000?text=${encodeURIComponent(text)}`,"_blank","noopener,noreferrer");
});

function renderGallery(){
 const grid=document.getElementById("gallery-grid");
 if(!grid)return;
 const images=[
  {fr:"Coiffure",en:"Hair styling",src:"assets/hair-styling.jpg"},
  {fr:"Onglerie",en:"Nail care",src:"assets/nail-care.jpg"},
  {fr:"Soin visage",en:"Facial care",src:"assets/facial-care.jpg"},
  {fr:"Maquillage",en:"Makeup",src:"assets/makeup.jpg"},
  {fr:"Le salon",en:"Salon interior",src:"assets/salon-interior.jpg"}
 ];
 grid.innerHTML=images.map(item=>`<figure class="gallery-item"><img src="${item.src}" alt="" loading="lazy"><figcaption>${lang==="fr"?item.fr:item.en}</figcaption></figure>`).join("");
}
document.querySelectorAll("[data-menu-target]").forEach(card=>card.addEventListener("click",()=>{
 activeMenu=Number(card.dataset.menuTarget);
 renderMenu();
}));
applyLang();
