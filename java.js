/* =====================================================
   EDITA AQUÍ: enlaces, vehículos, modelos y galería
   ===================================================== */
const LINKS = {
  youtube: "https://www.youtube.com/@Mr.Sekooo",
  github: "https://github.com/raymundoodir",
  discord: "https://discord.gg/5VkMySK7w"
};
const VEHICLES = [
  {name:"APEX",   color:"#22d3ee", role:"Velocidad",     desc:"Perfil enfocado en la velocidad punta para rectas largas.", stats:[92,70,62], roof:"M150 112 L215 72 L315 74 L375 112"},
  {name:"PHANTOM",color:"#c084fc", role:"Drift",         desc:"Perfil ágil para encadenar derrapes en curvas cerradas.",    stats:[74,76,93], roof:"M140 112 Q245 45 385 112"},
  {name:"CIPHER", color:"#fb7bbd", role:"Aceleración",   desc:"Perfil de salida rápida para recuperar posiciones.",         stats:[72,95,72], roof:"M175 112 L205 66 L290 66 L360 112"},
  {name:"VORTEX", color:"#fb923c", role:"Equilibrado",   desc:"Perfil balanceado para cualquier tipo de pista.",            stats:[81,81,81], roof:"M130 112 L240 62 L275 80 L400 108"}
];
const MODELS = [
  {title:"Humano básico", text:"Práctica de sculpting.", img:""},
  {title:"Vehículo 3D", text:"Espacio para un modelo.", img:""},
  {title:"Criatura 3D", text:"Espacio para un modelo.", img:""}
];
const GALLERY = [
  {title:"Ilustración 1", text:"Concepto de dinosaurio.", img:""},
  {title:"Ilustración 2", text:"Diseño de criatura.", img:""},
  {title:"Ilustración 3", text:"Boceto conceptual.", img:""}
];
const GAMES = [
  ["The Cursed Isle","Combate PVP"],
  ["Pangea Primal Age","Simulación de dinosaurios"],
  ["Mesozoic Dawn","Simulación"],
  ["Prior Extincion","Supervivencia prehistórica"]
];
/* ===================================================== */

const $ = s => document.querySelector(s);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");
$("#year").textContent = new Date().getFullYear();

document.querySelectorAll("[data-link]").forEach(a => {
  const url = LINKS[a.dataset.link];
  if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; }
  else { a.classList.add("off"); a.setAttribute("aria-disabled","true"); a.textContent += " (pronto)"; }
});

document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
  e.preventDefault();
  $(a.getAttribute("href")).scrollIntoView({behavior: calm ? "auto" : "smooth"});
}));

function drawCar(v){
  const wheel = x => `<circle cx="${x}" cy="150" r="31" fill="#070b10" stroke="${v.color}" stroke-width="5"/><circle cx="${x}" cy="150" r="9" fill="${v.color}"/>`;
  return `<path d="M15 183H505" stroke="${v.color}" stroke-width="2" stroke-dasharray="40 18" opacity=".5"/>
  <path d="${v.roof}" fill="#13242f" stroke="${v.color}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M55 150 L68 118 L150 110 L385 110 L465 128 L478 150 Z" fill="#16212d" stroke="${v.color}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M90 133H440" stroke="${v.color}" stroke-width="3"/>${wheel(135)}${wheel(398)}`;
}
function selectCar(i){
  const v = VEHICLES[i], svg = $("#car");
  $("#show").style.setProperty("--c", v.color);
  svg.innerHTML = drawCar(v);
  svg.setAttribute("aria-label", "Silueta del vehículo " + v.name);
  svg.classList.remove("in"); void svg.getBoundingClientRect(); svg.classList.add("in");
  $("#vName").textContent = v.name; $("#vRole").textContent = v.role; $("#vDesc").textContent = v.desc;
  $("#vStats").innerHTML = ["Velocidad","Aceleración","Maniobrabilidad"].map((n,k) =>
    `<div class="stat"><div><span>${n}</span><b>${v.stats[k]}</b></div><div class="bar"><i></i></div></div>`).join("");
  requestAnimationFrame(() => requestAnimationFrame(() =>
    document.querySelectorAll(".bar i").forEach((b,k) => b.style.width = v.stats[k] + "%")));
  [...$("#tabs").children].forEach((t,k) => t.setAttribute("aria-selected", k === i));
}
VEHICLES.forEach((v,i) => {
  const t = el("button","tab",v.name); t.type = "button"; t.setAttribute("role","tab");
  t.style.setProperty("--c", v.color); t.onclick = () => selectCar(i); $("#tabs").append(t);
});
selectCar(0);

function fill(box, items){
  items.forEach(item => {
    const card = el("article","card tile reveal"), pic = el(item.img ? "button" : "div","pic");
    const empty = () => { pic.textContent = "Imagen próximamente"; pic.style.display = "grid"; pic.style.placeItems = "center"; };
    if (item.img) {
      const img = el("img"); img.src = item.img; img.alt = item.title; img.loading = "lazy";
      img.onerror = () => { empty(); pic.onclick = null; };
      pic.type = "button"; pic.append(img);
      pic.onclick = () => { const z = $("#zoom img"); z.src = item.img; z.alt = item.title; $("#zoom").showModal(); };
    } else empty();
    const info = el("div","info"); info.append(el("h3","",item.title), el("p","",item.text));
    card.append(pic, info); box.append(card);
  });
}
fill($("#models"), MODELS); fill($("#gallery"), GALLERY);
$("#zoom").onclick = () => $("#zoom").close();

GAMES.forEach(([name, kind]) => {
  const c = el("div","card reveal"); c.append(el("p","kind",kind), el("h3","",name)); $("#games").append(c);
});

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(list => list.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add("seen"); io.unobserve(x.target); }
  }), {threshold: .1});
  document.querySelectorAll(".reveal").forEach(e => io.observe(e));
  const spy = new IntersectionObserver(list => list.forEach(x => {
    if (x.isIntersecting) document.querySelectorAll(".menu a").forEach(a =>
      a.classList.toggle("on", a.getAttribute("href") === "#" + x.target.id));
  }), {rootMargin: "-40% 0px -55% 0px"});
  document.querySelectorAll("header, section, footer").forEach(s => spy.observe(s));
} else document.querySelectorAll(".reveal").forEach(e => e.classList.add("seen"));

const cv = $("#stars"), cx = cv.getContext("2d"); let dots = [];
function size(){
  cv.width = cv.offsetWidth; cv.height = cv.offsetHeight;
  dots = Array.from({length: Math.min(80, cv.width / 14 | 0)}, () =>
    ({x:Math.random()*cv.width, y:Math.random()*cv.height, r:Math.random()*2+.5, s:Math.random()*.35+.08}));
  paint();
}
function paint(){
  cx.clearRect(0,0,cv.width,cv.height);
  dots.forEach((d,i) => { cx.fillStyle = i % 2 ? "#10e09a" : "#22d3ee"; cx.beginPath(); cx.arc(d.x,d.y,d.r,0,7); cx.fill(); });
}
function loop(){
  dots.forEach(d => { d.y -= d.s; if (d.y < 0) d.y = cv.height; });
  paint(); requestAnimationFrame(loop);
}
addEventListener("resize", size); size(); if (!calm) loop();
