/* Home page — light hero (search, stats, quick links, near you, panchang), temple groups,
   deities, featured temples, regions, festivals */
const FEATURED_COUNT = 6;
const NEAR_COUNT = 3;
let nearFrom = null;            // {lat,lng} once the visitor shares their location

/* Simple line icons for the quick-link cards */
const ICON = {
  search:`<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/>`,
  heritage:`<path d="M3 10 12 4l9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20h18"/>`,
  route:`<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6.5a3.5 3.5 0 0 0 0-7h-5a3.5 3.5 0 0 1 0-7H16"/>`,
  diya:`<path d="M12 3c2 2.4 2 4.6 0 6-2-1.4-2-3.6 0-6Z"/><path d="M3 13h18c-.8 3.8-4.6 6-9 6s-8.2-2.2-9-6Z"/><path d="M9 21h6"/>`
};
const QUICK = [
  {icon:"search",   t:"c1T", p:"c1P", href:"temples.html",  links:[["allTemples","temples.html"],["byDeity","deities.html"],["byRegion","regions.html"],["searchNav","temples.html#q"],["nearPlace","#near"]]},
  {icon:"heritage", t:"c2T", p:"c2P", href:"#groups",       links:[["stGroups","#groups"],["byFest","festivals.html"],["ourStory","about.html"]]},
  {icon:"route",    t:"c3T", p:"c3P", href:"#groups",       links:[["yatras","#groups"],["timingsL","temples.html"],["submit","submit.html"]]},
  {icon:"diya",     t:"c4T", p:"c4P", href:"festivals.html",links:[["panchangL","#panchang"],["festCal","festivals.html"],["upcoming","#festivals"]]}
];

const quickCardHTML = c => `<div class="flex flex-col rounded-2xl border border-sand-200 border-t-4 border-t-gold-400 bg-white p-5 shadow-card">
  <a class="group flex items-center gap-3" href="${c.href}">
    <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-700 text-gold-200"><svg class="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[c.icon]}</svg></span>
    <span class="min-w-0 flex-1"><span class="block font-sans text-lg leading-tight font-bold text-brand-975 group-hover:text-brand-700">${tr(c.t)}</span><span class="mt-0.5 block text-sm text-sand-600">${tr(c.p)}</span></span>
    <span class="text-xl text-saffron-500 transition-transform group-hover:translate-x-1" aria-hidden="true">›</span>
  </a>
  <div class="mt-4 flex flex-wrap gap-2">${c.links.map(([k,h])=>`<a class="home-chip" href="${h}">${tr(k)}</a>`).join("")}</div>
</div>`;

const statHTML = (n,k) => `<div class="px-4 first:pl-0 sm:px-5"><dt class="sr-only">${tr(k)}</dt><dd class="font-sans text-2xl leading-none font-extrabold text-brand-700 tabular-nums sm:text-[28px]">${n}</dd><dd class="mt-1 text-sm text-sand-700">${tr(k)}</dd></div>`;

function homePanchangHTML(){
  const row = [["tithi",tr("tithiV")],["nak",tr("nakV")],["sunrise","06:02"],["sunset","18:41"],["rahu","10:30 – 12:00"],["abhijit","11:56 – 12:44"]];
  return `<div class="flex flex-wrap items-start gap-4">
    <svg class="size-10 shrink-0 text-brand-700" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M8 28a12 12 0 0 1 24 0"/><path d="M20 6v5M8.5 12.5l3 3M31.5 12.5l-3 3M3 28h34M10 34h20"/></svg>
    <div class="flex-1"><h2 class="font-sans text-xl font-extrabold tracking-tight text-brand-975">${tr("panchang")}</h2>
      <div class="mt-0.5 text-sm text-saffron-700">${new Date().toLocaleDateString(loc(),{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</div></div>
    <span class="pill bg-white text-sand-600 ring-1 ring-sand-200">${tr("sample")}</span>
  </div>
  <dl class="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">${row.map(([k,v])=>`<div class="rounded-xl border border-sand-200 bg-white/80 px-4 py-3"><dt class="text-xs font-semibold tracking-wider text-sand-600 uppercase lang-indic:tracking-normal">${tr(k)}</dt><dd class="mt-1 font-semibold text-brand-900 tabular-nums">${v}</dd></div>`).join("")}</dl>
  <div class="mt-4 flex flex-wrap items-center justify-between gap-3"><p class="text-xs text-sand-600">${tr("fNote")}</p><a class="text-sm font-semibold text-brand-700 hover:text-saffron-700" href="festivals.html#panchang">${tr("festCal")} →</a></div>`;
}

const groupCount = g => (g.members.length ? tr("gCount") : tr("gSoon")).replace("{a}", g.members.length).replace("{b}", g.total);
const groupTileHTML = g => `<a class="group tint-linear relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-2xl p-4 text-white shadow-card transition duration-300 ease-soft hover:-translate-y-1 hover:shadow-card-hover motion-reduce:hover:translate-y-0" data-tint="${g.g[0]},${g.g[1]}" href="temples.html?group=${g.id}">
  <img class="ph group-hover:scale-105 motion-reduce:group-hover:scale-100" data-group="${g.id}" alt="" loading="lazy">
  <div class="pointer-events-none absolute inset-0 bg-linear-to-t from-brand-975/90 via-brand-975/30 to-transparent to-65%"></div>
  <h3 class="relative font-sans text-base leading-snug font-bold sm:text-lg">${L(g.n)}</h3>
  <span class="relative mt-1 text-sm text-gold-100">${groupCount(g)}</span>
</a>`;
function loadGroupPhotos(root){
  root.querySelectorAll("img[data-group]").forEach(img=>{
    const g=groupById[img.dataset.group];
    cover({id:"group-"+g.id, wiki:g.wiki}).then(u=>{ if(!u) return; img.onload=()=>img.classList.add("loaded"); img.src=u; });
  });
}

function renderNear(){
  if(!nearFrom) return;
  const list = TEMPLES.map(t=>({t, d:km(nearFrom,t)})).sort((a,b)=>a.d-b.d).slice(0, NEAR_COUNT);
  $("#nearList").innerHTML = list.map(({t,d})=>{ const s=status(t);
    return `<a class="group flex items-center gap-3 rounded-xl border border-sand-200 bg-sand-50 p-3 transition-colors hover:border-saffron-300 hover:bg-saffron-50" href="${templeUrl(t.id)}">
      <span class="grid size-11 shrink-0 place-items-center rounded-lg bg-white text-xl shadow-card" aria-hidden="true">${DEITY[t.d].i}</span>
      <span class="min-w-0 flex-1"><span class="block truncate font-semibold text-brand-900">${L(t.name)}</span>
        <span class="mt-0.5 flex items-center gap-2 text-xs text-sand-600"><span class="size-2 rounded-full ${s.open?"bg-success-400":"bg-danger-400"}" aria-hidden="true"></span>${s.txt} · ${Math.round(d).toLocaleString(loc())} ${tr("kmAway")}</span></span>
    </a>`; }).join("");
}
function useLocation(){
  const btn=$("#locBtn");
  if(!navigator.geolocation){ toast(tr("locErr")); return; }
  btn.disabled=true; btn.textContent=tr("locBusy");
  navigator.geolocation.getCurrentPosition(
    p=>{ nearFrom={lat:p.coords.latitude, lng:p.coords.longitude}; btn.disabled=false; btn.textContent=tr("useLoc"); renderNear(); },
    ()=>{ btn.disabled=false; btn.textContent=tr("useLoc"); toast(tr("locErr")); },
    {timeout:10000, maximumAge:600000});
}

Page.init = () => {
  // Old single-page links (#/temple/<id>) → new detail page
  const m = location.hash.match(/^#\/temple\/([\w-]+)/);
  if (m) location.replace(templeUrl(m[1]));
  $("#locBtn").addEventListener("click", useLocation);
  cover(byId.brihadeeswarar).then(u=>{ if(u){ const h=$("#heroPhoto"); h.onload=()=>h.classList.add("loaded"); h.src=u; } });
};

Page.render = () => {
  const deities = Object.keys(DEITY).filter(k=>TEMPLES.some(t=>t.d===k)).length;
  $("#heroStats").innerHTML = statHTML(TEMPLES.length,"stTemples") + statHTML(deities,"stDeities") + statHTML(Object.keys(REGION).length,"stRegions") + statHTML(GROUPS.length,"stGroups");
  $("#quickCards").innerHTML = QUICK.map(quickCardHTML).join("");
  $("#panchang").innerHTML = homePanchangHTML();
  renderNear();
  $("#groupGrid").innerHTML = GROUPS.map(groupTileHTML).join("");
  loadGroupPhotos($("#groupGrid"));
  $("#deityGrid").innerHTML = Object.keys(DEITY).map(deityTileHTML).join("");
  renderGrid($("#templeGrid"), TEMPLES.slice(0, FEATURED_COUNT));
  $("#regionGrid").innerHTML = regionTilesHTML();
  $("#festList").innerHTML = sortedFests().slice(0, 4).map(festItemHTML).join("");
  hydrate($("#main"));
};

setInterval(()=>{ renderGrid($("#templeGrid"), TEMPLES.slice(0, FEATURED_COUNT)); renderNear(); }, 60000); // refresh open/closed
