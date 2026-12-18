/* =====================================================================
   OurTemples — shared core (loaded on every page, after i18n.js + data.js)
   - helpers, photo loading, shared templates
   - site chrome (nav, footer, toast) injected into every page
   - language switching, scroll reveal, page boot
   Each page script (assets/js/pages/*.js) fills in `Page.init` / `Page.render`.
   ===================================================================== */

/* =====================================================================
   3. HELPERS
   ===================================================================== */
let lang = localStorage.getItem("ot_lang") || "en";
const $ = s=>document.querySelector(s);
const tr = k => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
const L = obj => obj ? (obj[lang] || obj.en) : "";
const loc = () => LOCALE[lang];

function fmtEra(e){
  if(e.a) return tr("ancient");
  const c=e.c;
  return {en:`${c?"c. ":""}${e.y} CE`, hi:`${c?"लगभग ":""}${e.y} ई.`, te:`${c?"సుమారు ":""}క్రీ.శ. ${e.y}`, ta:`${c?"சுமார் ":""}கி.பி. ${e.y}`}[lang];
}
const monthName = (m,style="long") => new Date(2026,m-1,1).toLocaleDateString(loc(),{month:style});
const toMin = s => { const [h,m]=s.split(":").map(Number); return h*60+m; };
const fmtMin = m => { m=((m%1440)+1440)%1440; return String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0"); };
function istNow(){ const p=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",hour12:false}).formatToParts(new Date());
  return (+p.find(x=>x.type==="hour").value%24)*60 + +p.find(x=>x.type==="minute").value; }
function status(t){
  const n=istNow(), R=t.hours.map(([a,b])=>[toMin(a),toMin(b)]);
  const cur=R.find(([a,b])=>n>=a&&n<b);
  if(cur){
    if(cur[0]===0&&cur[1]===1440) return {open:true,txt:`${tr("openNow")} · 24h`};
    let end=cur[1]; if(end===1440){const nx=R.find(r=>r[0]===0&&r!==cur); if(nx) end=nx[1];}
    return {open:true,txt:`${tr("openNow")} · ${tr("closesAt")} ${fmtMin(end)}`};
  }
  const st=R.map(r=>r[0]).filter(a=>a>n).sort((a,b)=>a-b);
  const next=st.length?st[0]:Math.min(...R.map(r=>r[0]));
  return {open:false,txt:`${tr("closedNow")} · ${tr("opensAt")} ${fmtMin(next)}`};
}

/* ---------- Wikimedia photo loading (runtime, CORS-enabled API) ---------- */
const API="https://en.wikipedia.org/w/api.php?format=json&origin=*&redirects=1&action=query";
const coverCache={}, galCache={};
function cover(t){
  if(t.img) return Promise.resolve(t.img);
  if(!coverCache[t.id]) coverCache[t.id] = fetch(`${API}&prop=pageimages&piprop=thumbnail&pithumbsize=1400&titles=${encodeURIComponent(t.wiki)}`)
    .then(r=>r.json()).then(j=>{const pg=Object.values(j.query?.pages||{}).find(p=>p.thumbnail);return pg?pg.thumbnail.source:null}).catch(()=>null);
  return coverCache[t.id];
}
function gallery(t){
  if(!galCache[t.id]) galCache[t.id] = fetch(`${API}&generator=images&gimlimit=60&prop=imageinfo&iiprop=url|mime&iiurlwidth=1000&titles=${encodeURIComponent(t.wiki)}`)
    .then(r=>r.json()).then(j=>Object.values(j.query?.pages||{})
      .filter(p=>p.imageinfo && /jpeg/.test(p.imageinfo[0].mime) && !/(logo|map|flag|icon|symbol|seal|emblem|locator|commons-|wiki)/i.test(p.title))
      .slice(0,12).map(p=>({src:p.imageinfo[0].thumburl||p.imageinfo[0].url, page:p.imageinfo[0].descriptionurl, title:p.title.replace(/^File:/,"").replace(/\.[a-z]+$/i,"").replace(/_/g," ")})))
    .catch(()=>[]);
  return galCache[t.id];
}
/* Data-driven art colours: data-tint="#from,#to" → --tint-from / --tint-to (consumed by .tint-* classes) */
function tint(root=document){
  root.querySelectorAll("[data-tint]").forEach(el=>{ const [a,b]=el.dataset.tint.split(","); el.style.setProperty("--tint-from",a); el.style.setProperty("--tint-to",b); });
}
/* Status pill shared by cards and the detail hero */
const statusPill = s => `<span class="status pill pill-glass ${s.open?"open":"closed"}"><span class="size-2 shrink-0 rounded-full ${s.open?"bg-success-400 ring-3 ring-success-400/30":"bg-danger-400 ring-3 ring-danger-400/30"}"></span>${s.txt}</span>`;
function hydrate(root=document){
  tint(root);
  root.querySelectorAll("img[data-cover]").forEach(img=>{
    const t=byId[img.dataset.cover]; if(!t||img.dataset.done) return; img.dataset.done=1;
    cover(t).then(u=>{ if(!u) return; img.onload=()=>img.classList.add("loaded"); img.src=u; });
  });
}

const qs = new URLSearchParams(location.search);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* Straight-line distance in km between two {lat,lng} points (haversine) */
function km(a,b){
  const r=Math.PI/180, dLat=(b.lat-a.lat)*r, dLng=(b.lng-a.lng)*r;
  const h=Math.sin(dLat/2)**2 + Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dLng/2)**2;
  return 12742*Math.asin(Math.sqrt(h));
}
const templeUrl = id => `temple.html?id=${encodeURIComponent(id)}`;
function go(id){ location.href = templeUrl(id); }
/* Text a temple can be found by (all languages + deity + region) */
const haystack = t => [...Object.values(t.name),...Object.values(t.loc),...Object.values(DEITY[t.d]),...Object.values(REGION[t.r]),t.id].join(" ").toLowerCase();

/* =====================================================================
   4. SHARED TEMPLATES (cards, tiles, festival rows, panchang)
   ===================================================================== */
/* White status chip used on cards */
const statusChip = s => `<span class="status inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-xs font-medium text-brand-900 shadow-sm"><span class="size-2 shrink-0 rounded-full ${s.open?"bg-success-400":"bg-danger-500"}"></span>${s.txt}</span>`;
/* Temple card. opts.n = number badge (nearby lists), opts.km = distance badge */
function cardHTML(t, opts={}){
  const s=status(t);
  return `<article class="card group reveal show" role="link" tabindex="0" aria-label="${L(t.name)}" onclick="go('${t.id}')">
    <div class="card-art tint-radial relative h-48 shrink-0 overflow-hidden" data-tint="${t.g[0]},${t.g[1]}">
      ${SIL[t.s]}<img class="ph group-hover:scale-105 motion-reduce:group-hover:scale-100" data-cover="${t.id}" alt="${L(t.name)}" loading="lazy">
      ${opts.n?`<span class="absolute top-3 left-3 z-10 grid size-7 place-items-center rounded-full bg-brand-700 text-xs font-bold text-white ring-2 ring-white">${opts.n}</span>`:""}
      <div class="absolute top-3 right-3 z-10">${statusChip(s)}</div>
      ${opts.km!=null?`<span class="absolute bottom-3 left-3 z-10 rounded-full bg-brand-975/80 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">≈ ${Math.round(opts.km).toLocaleString(loc())} km</span>`:""}
      <button type="button" class="fav absolute right-3 bottom-3 z-10 grid size-8 cursor-pointer place-items-center rounded-full border border-white/45 bg-black/20 text-white backdrop-blur-sm transition-colors hover:bg-black/35 [&.on]:border-white [&.on]:bg-white [&.on]:text-danger-500" aria-label="Favourite" aria-pressed="false" onclick="event.stopPropagation();this.classList.toggle('on');this.setAttribute('aria-pressed',this.classList.contains('on'))"><svg class="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.3C1 8 3.3 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.7 0 6 3.5 4.5 7.2C19.5 16.4 12 21 12 21Z"/></svg></button>
    </div>
    <div class="card-body flex flex-1 flex-col p-4 sm:p-5"><h3 class="font-sans text-[17px] leading-snug font-bold text-brand-975 group-hover:text-brand-700">${L(t.name)}</h3>
      <div class="loc mt-1.5 text-sm text-sand-600">${L(t.loc)}</div>
      <div class="mt-3 flex flex-wrap gap-1.5"><span class="rounded-full bg-gold-100 px-2.5 py-1 text-xs font-semibold text-brand-900">${DEITY[t.d].i} ${L(DEITY[t.d])}</span><span class="rounded-full bg-sand-100 px-2.5 py-1 text-xs font-medium text-sand-700">${L(REGION[t.r])}</span></div>
    </div></article>`;
}
const emptyHTML = () => `<div class="empty col-span-full rounded-2xl border border-dashed border-sand-300 bg-white/70 p-10 text-center text-sand-600">🙏 ${tr("none")}</div>`;
function renderGrid(el, list){ el.innerHTML = list.length ? list.map(cardHTML).join("") : emptyHTML(); hydrate(el); }

function deityTileHTML(k){
  const n=TEMPLES.filter(t=>t.d===k).length;
  return `<a class="deity group text-center" href="temples.html?deity=${k}"><div class="circle mx-auto grid aspect-square w-full max-w-28 place-items-center rounded-full border border-sand-200 bg-white text-3xl shadow-card transition duration-300 ease-soft group-hover:-translate-y-1 group-hover:border-saffron-300 group-hover:bg-saffron-50 group-hover:shadow-card-hover sm:text-4xl motion-reduce:group-hover:translate-y-0" aria-hidden="true">${DEITY[k].i}</div><h3 class="mt-3 font-sans text-sm font-semibold wrap-break-word text-brand-900 sm:text-base">${L(DEITY[k])}</h3><small class="mt-0.5 block text-xs text-sand-600">${n?`${n} ${tr("featuredN")}`:tr("soon")}</small></a>`;
}

const REGION_CLS="region group relative flex flex-col justify-end overflow-hidden rounded-2xl p-5 text-white sm:p-6";
const REGION_ARROW=`<div class="arrow absolute top-4 right-4 z-10 grid size-10 place-items-center rounded-full bg-white/20 backdrop-blur-sm transition-colors group-hover:bg-white group-hover:text-brand-700" aria-hidden="true">↗</div>`;
const REGION_H="relative z-10 font-display text-2xl leading-tight font-semibold sm:text-3xl lang-south:text-xl sm:lang-south:text-2xl";
function regionTilesHTML(){
  return Object.keys(REGION).map((r,i)=>{const n=TEMPLES.filter(t=>t.r===r).length;const rep=byId[REGION[r].rep];
    return `<a class="${REGION_CLS} tint-linear ${i===0?"big col-span-2 lg:row-span-2":""}" data-tint="${rep.g[0]},${rep.g[1]}" href="temples.html?region=${r}">
      <img class="ph group-hover:scale-110 motion-reduce:group-hover:scale-100" data-cover="${rep.id}" alt="" loading="lazy"><div class="pointer-events-none absolute inset-0 bg-linear-to-t from-brand-975/85 via-brand-975/25 to-brand-975/5"></div>${REGION_ARROW}<h3 class="${REGION_H} ${i===0?"lg:text-5xl lg:lang-south:text-4xl":""}">${L(REGION[r])}</h3><span class="relative z-10 mt-1 text-sm text-white/85">${n} ${tr("featuredN")}</span></a>`}).join("")
    + `<a class="${REGION_CLS} bg-brand-700" href="temples.html">${REGION_ARROW}<h3 class="${REGION_H}">${tr("allTemples")}</h3><span class="relative z-10 mt-1 text-sm text-white/85">${TEMPLES.length} ${tr("featuredN")}</span></a>`;
}

function festItemHTML(f){
  const d=new Date(f.date+"T00:00:00"), done=d<new Date(new Date().toDateString());
  return `<a class="fest-item group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-gold-300/60 hover:bg-white/10 sm:gap-5 sm:px-6 sm:py-5" href="${templeUrl(f.link)}"><div class="date w-16 shrink-0 rounded-xl bg-gold-300 py-2.5 text-center text-brand-950 sm:w-18"><b class="block font-display text-3xl leading-none font-bold lining-nums">${d.getDate()}</b><small class="text-[11px] font-semibold">${d.toLocaleDateString(loc(),{month:"short"})}</small></div><div class="min-w-0 flex-1"><h3 class="font-display text-xl leading-snug font-semibold sm:text-2xl lang-south:text-lg">${L(f.n)}${done?` <span class="pill ml-1 bg-white/10 align-middle font-sans text-[11px] text-sand-300">${tr("past")}</span>`:""}</h3><p class="mt-0.5 text-sm text-sand-300">${L(f.p)}</p></div><span class="hidden text-gold-300 transition-transform group-hover:translate-x-1 sm:block" aria-hidden="true">→</span></a>`;
}
/* Upcoming festivals first, concluded ones after */
function sortedFests(){ const today=new Date().toISOString().slice(0,10); return [...FESTS].sort((a,b)=>(a.date<today)-(b.date<today)||a.date.localeCompare(b.date)); }

function panchangHTML(){
  return `<h3 class="font-display text-3xl font-semibold lang-indic:text-2xl">${tr("panchang")}</h3><div class="today mt-1 text-sm text-gold-200">${new Date().toLocaleDateString(loc(),{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</div><div class="smp mt-3 mb-4 inline-flex rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] tracking-wider text-sand-300 uppercase">${tr("sample")}</div>
    ${[["tithi",tr("tithiV")],["nak",tr("nakV")],["sunrise","06:02"],["sunset","18:41"],["rahu","10:30 – 12:00"],["abhijit","11:56 – 12:44"]].map(([k,v])=>`<div class="p-row flex justify-between gap-3 border-b border-white/10 py-3 text-sm last:border-0"><span class="text-sand-300">${tr(k)}</span><span class="text-right font-medium tabular-nums">${v}</span></div>`).join("")}
    <div class="diya mt-6 flex justify-center"><svg width="110" height="90" viewBox="0 0 110 90" aria-hidden="true"><ellipse cx="55" cy="30" rx="16" ry="22" fill="#F28C28" opacity=".25" class="flame origin-bottom motion-safe:animate-flicker"/><path class="flame origin-bottom motion-safe:animate-flicker" d="M55 8 C66 24 64 40 55 46 C46 40 44 24 55 8Z" fill="url(#flameG)"/><path d="M10 52 Q55 95 100 52 Q80 60 55 60 Q30 60 10 52Z" fill="#D4A73C"/></svg></div>`;
}

/* =====================================================================
   5. SITE CHROME — nav + footer + toast, shared by every page
   ===================================================================== */
const NAV_ITEMS = [["index.html","home","home"],["temples.html","temples","temples"],["deities.html","deities","deities"],["regions.html","regions","regions"],["festivals.html","festivals","festivals"],["about.html","about","about"],["contact.html","contact","contact"]];
const PAGE = document.body.dataset.page || "";
const NAV_ACTIVE = PAGE==="temple" ? "temples" : PAGE;
const FOOT_LINK = (href,key) => `<li><a href="${href}" data-i18n="${key}"></a></li>`;

/* ---------- "Temples" mega-menu (hover / focus / click; Esc closes) ---------- */
const MEGA_ICON = {
  temple:`<path d="M4 20h16M6 20v-8M18 20v-8M4 12l8-7 8 7"/><path d="M10 20v-4a2 2 0 0 1 4 0v4"/>`,
  deity:`<path d="M12 3c2 2.4 2 4.6 0 6-2-1.4-2-3.6 0-6Z"/><path d="M5 14h14c-.6 3-3.4 5-7 5s-6.4-2-7-5Z"/><path d="M9 21h6"/>`,
  map:`<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z"/><path d="M9 4v14M15 6v14"/>`,
  search:`<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/>`,
  pin:`<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>`,
  groups:`<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>`,
  fest:`<path d="M12 3c2 2.4 2 4.6 0 6-2-1.4-2-3.6 0-6Z"/><path d="M3 13h18c-.8 3.8-4.6 6-9 6s-8.2-2.2-9-6Z"/>`,
  clock:`<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>`,
  plus:`<circle cx="12" cy="12" r="8"/><path d="M12 8v8M8 12h8"/>`,
  sun:`<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>`,
  cal:`<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>`
};
const MEGA = [
  ["mDisc","mDiscP",[["temple","allTemples","dAll","temples.html"],["deity","byDeity","dDeity","deities.html"],["map","byRegion","dRegion","regions.html"],["search","searchNav","dSearch","temples.html#q"],["pin","nearPlace","dNear","index.html#near"]]],
  ["mExp","mExpP",[["groups","stGroups","dGroups","index.html#groups"],["fest","byFest","dFest","festivals.html"]]],
  ["mPlan","",[["clock","timingsL","dTimings","temples.html"],["plus","submit","dSubmit","submit.html"]]],
  ["mDaily","",[["sun","panchangL","dPanchang","festivals.html#panchang"],["cal","festCal","dFestCal","festivals.html"]]]
];
const megaLinkHTML = ([ic,t,d,href]) => `<a class="mega-link group/ml flex gap-3 rounded-xl p-2.5 transition-colors hover:bg-sand-50 focus-visible:bg-sand-50" href="${href}">
  <span class="grid size-9 shrink-0 place-items-center rounded-lg bg-sand-100 text-brand-700 transition-colors group-hover/ml:bg-saffron-50 group-hover/ml:text-saffron-700"><svg class="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${MEGA_ICON[ic]}</svg></span>
  <span class="min-w-0"><span class="block text-[15px] font-semibold text-brand-975 group-hover/ml:text-brand-700" data-i18n="${t}"></span><span class="mt-0.5 block text-[13px] leading-snug text-sand-600" data-i18n="${d}"></span></span></a>`;
function megaItemHTML(href,key,id){
  return `<li class="nav-drop relative" id="megaDrop">
  <div class="flex items-center gap-0.5">
    <a class="nav-link" href="${href}" data-i18n="${key}"${id===NAV_ACTIVE?' aria-current="page"':""}></a>
    <button type="button" class="drop-btn hidden size-7 cursor-pointer place-items-center rounded-full xl:grid" id="megaBtn" aria-expanded="false" aria-controls="megaPanel" data-i18n-label="mMenu">
      <svg class="size-4 transition-transform duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
    </button>
  </div>
  <div class="mega" id="megaPanel">
    <div class="w-[min(640px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-sand-200 bg-white p-3 text-left shadow-overlay">
      ${MEGA.map(([h,p,items],i)=>`<div class="${i?"mt-2 border-t border-sand-200 pt-3":""}">
        <p class="px-2.5 pb-1 text-[11px] font-bold tracking-[0.14em] text-success-700 uppercase lang-indic:tracking-normal"><span data-i18n="${h}"></span>${p?` <span class="ml-1.5 font-normal tracking-normal text-sand-600 normal-case" data-i18n="${p}"></span>`:""}</p>
        <div class="grid gap-x-2 sm:grid-cols-2">${items.map(megaLinkHTML).join("")}</div></div>`).join("")}
      <div class="mt-2 rounded-xl bg-saffron-50 px-4 py-3 text-sm" id="megaFoot"></div>
    </div>
  </div>
</li>`;
}
function renderMegaFoot(){
  const el=$("#megaFoot"); if(!el) return;
  const today=new Date().toISOString().slice(0,10), f=sortedFests().find(x=>x.date>=today);
  el.innerHTML = f
    ? `<a class="flex items-center justify-between gap-3 text-brand-900" href="${templeUrl(f.link)}"><span>🔔 ${tr("mNext")}: <b class="font-semibold">${L(f.n)}</b> · ${new Date(f.date+"T00:00:00").toLocaleDateString(loc(),{weekday:"short",day:"numeric",month:"short"})}</span><span class="shrink-0 font-semibold text-brand-700">${tr("explore")} →</span></a>`
    : `<a class="flex items-center justify-between gap-3 font-semibold text-brand-700" href="festivals.html"><span>🪔 ${tr("festCal")}</span><span>→</span></a>`;
}
function initMega(){
  const drop=$("#megaDrop"), btn=$("#megaBtn"); if(!drop) return;
  const set=open=>{ drop.classList.toggle("open",open); btn.setAttribute("aria-expanded",open); };
  btn.onclick=()=>set(!drop.classList.contains("open"));
  drop.addEventListener("mouseenter",()=>set(true));
  drop.addEventListener("mouseleave",()=>set(false));
  drop.addEventListener("focusin",()=>{ if(!drop.classList.contains("esc")) set(true); });
  drop.addEventListener("focusout",e=>{ if(!drop.contains(e.relatedTarget)) set(false); });
  drop.addEventListener("keydown",e=>{ if(e.key==="Escape" && drop.classList.contains("open")){ set(false); btn.focus(); drop.classList.add("esc"); } });
  btn.addEventListener("blur",()=>drop.classList.remove("esc"));
  document.addEventListener("click",e=>{ if(!drop.contains(e.target)) set(false); });
}

function renderChrome(){
  const nav = `
<svg class="absolute size-0" aria-hidden="true">
  <defs>
    <linearGradient id="gTemple" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3D98B"/><stop offset="1" stop-color="#B9792A"/></linearGradient>
    <linearGradient id="flameG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3B0"/><stop offset=".6" stop-color="#FFB13B"/><stop offset="1" stop-color="#E5531C"/></linearGradient>
    <g id="petal"><path d="M200 40 C225 90 225 120 200 160 C175 120 175 90 200 40Z"/></g>
    <symbol id="mandala" viewBox="0 0 400 400"><g fill="none" stroke="#F3D98B" stroke-width="1">
      <circle cx="200" cy="200" r="190"/><circle cx="200" cy="200" r="160"/><circle cx="200" cy="200" r="120"/><circle cx="200" cy="200" r="70"/>
      ${[0,30,60,90,120,150,180,210,240,270,300,330].map(a=>`<use href="#petal" transform="rotate(${a} 200 200)"/>`).join("")}
    </g></symbol>
  </defs>
</svg>
<a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-gold-300 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand-950">Skip to content</a>
<nav id="nav" class="site-nav ${document.body.dataset.nav||""}" aria-label="Primary">
  <div class="page-container flex h-18 items-center justify-between gap-4">
    <a href="index.html" class="logo" aria-label="OurTemples home">
      <svg class="size-9 shrink-0" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="none" stroke="#F3D98B" stroke-width="1.5"/><path d="M20 6 L24 14 L22 14 L26 22 L23 22 L28 32 L12 32 L17 22 L14 22 L18 14 L16 14 Z" fill="#F3D98B"/></svg>
      <span class="text-white">Our<span>Temples</span></span>
    </a>
    <ul class="nav-links" id="links">
      ${NAV_ITEMS.map(([href,key,id])=>id==="temples" ? megaItemHTML(href,key,id) : `<li><a class="nav-link" href="${href}" data-i18n="${key}"${id===NAV_ACTIVE?' aria-current="page"':""}></a></li>`).join("")}
      <li class="nav-mobile mt-2 border-t border-white/10 pt-4"><a class="btn btn-primary w-full" href="submit.html">＋ <span data-i18n="add"></span></a></li>
    </ul>
    <div class="flex items-center gap-1.5 sm:gap-2.5">
      <a href="temples.html#q" class="nav-icon grid size-10 place-items-center rounded-lg text-white transition-colors hover:bg-white/10 aria-[current=page]:text-gold-200" data-i18n-label="searchNav">
        <svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      </a>
      <div class="flex rounded-full border border-gold-200/30 bg-white/10 p-0.5" id="langs" role="group" aria-label="Language">
        <button type="button" class="lang-btn" data-l="en" lang="en" aria-label="English">EN</button><button type="button" class="lang-btn" data-l="te" lang="te" aria-label="తెలుగు">తె</button><button type="button" class="lang-btn" data-l="ta" lang="ta" aria-label="தமிழ்">த</button><button type="button" class="lang-btn" data-l="hi" lang="hi" aria-label="हिन्दी">हि</button>
      </div>
      <a href="submit.html" class="btn btn-primary nav-cta hidden 2xl:inline-flex 2xl:lang-south:hidden">＋ <span data-i18n="add"></span></a>
      <span class="nav-mobile"><button type="button" class="burger nav-icon grid size-10 cursor-pointer place-items-center rounded-lg text-white transition-colors hover:bg-white/10" id="burger" aria-label="Menu" aria-controls="links" aria-expanded="false">
        <svg class="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button></span>
    </div>
  </div>
</nav>`;

  const footer = `
<footer class="bg-brand-975 pt-16 pb-8 text-sand-300 lg:pt-20">
  <div class="page-container">
    <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr] lg:gap-12">
      <div>
        <a href="index.html" class="logo">Our<span>Temples</span></a>
        <p class="mt-4 max-w-sm text-sm leading-relaxed" data-i18n="footAbout"></p>
        <div class="mt-6 flex gap-2">
          ${[["Facebook","f"],["X","𝕏"],["LinkedIn","in"],["YouTube","▶"]].map(([n,i])=>`<a href="#" aria-label="${n}" class="grid size-10 place-items-center rounded-full bg-white/5 text-sm font-semibold transition-colors hover:bg-gold-300 hover:text-brand-950">${i}</a>`).join("")}
        </div>
      </div>
      <div><h2 class="mb-4 text-xl font-semibold text-white" data-i18n="fExplore"></h2><ul class="flex flex-col gap-2.5 text-sm [&_a]:transition-colors [&_a]:hover:text-gold-200">
        ${FOOT_LINK("temples.html","temples")}${FOOT_LINK("deities.html","deities")}${FOOT_LINK("regions.html","regions")}${FOOT_LINK("festivals.html","festCal")}${FOOT_LINK("temples.html#q","searchNav")}</ul></div>
      <div><h2 class="mb-4 text-xl font-semibold text-white" data-i18n="fRes"></h2><ul class="flex flex-col gap-2.5 text-sm [&_a]:transition-colors [&_a]:hover:text-gold-200">
        ${FOOT_LINK("about.html","about")}${FOOT_LINK("contact.html","contact")}${FOOT_LINK("submit.html","submit")}${FOOT_LINK("festivals.html#panchang","panchangL")}</ul></div>
      <div>
        <h2 class="mb-4 text-xl font-semibold text-white" data-i18n="fNews"></h2>
        <p class="text-sm leading-relaxed" data-i18n="newsP"></p>
        <form class="news mt-4 flex rounded-full border border-white/10 bg-white/5 p-1 transition-colors focus-within:border-gold-300/60" id="newsForm">
          <label class="sr-only" for="newsEmail">Email</label>
          <input id="newsEmail" type="email" required class="field px-4 text-sm text-white placeholder:text-sand-400" data-i18n-ph="email" /><button class="btn btn-primary shrink-0 px-4 py-2" data-i18n="subscribe"></button>
        </form>
      </div>
    </div>
    <p class="credit mt-12 text-xs leading-relaxed text-sand-400" data-i18n="photosNote"></p>
    <div class="copy mt-6 flex flex-wrap justify-between gap-2 border-t border-white/10 pt-6 text-[13px]"><span>© 2026 OurTemples. <span data-i18n="rights"></span></span><span data-i18n="made"></span></div>
  </div>
</footer>
<div class="toast pointer-events-none invisible fixed bottom-6 left-1/2 z-[120] max-w-[calc(100vw-2rem)] -translate-x-1/2 translate-y-[calc(100%+2rem)] rounded-full bg-brand-900 px-6 py-3.5 text-center text-sm text-white opacity-0 shadow-overlay transition-all duration-300 ease-soft [&.show]:visible [&.show]:translate-y-0 [&.show]:opacity-100" id="toast" role="status" aria-live="polite"></div>`;

  document.body.insertAdjacentHTML("afterbegin", nav);
  ($("main") || document.body.lastElementChild).insertAdjacentHTML("afterend", footer);

  initMega();
  $("#burger").onclick=()=>$("#burger").setAttribute("aria-expanded",$("#links").classList.toggle("open"));
  document.querySelectorAll("#langs button").forEach(b=>b.onclick=()=>applyLang(b.dataset.l));
  $("#newsForm").onsubmit=e=>{e.preventDefault();toast(tr("subscribed"));e.target.reset();};
  window.addEventListener("scroll",()=>$("#nav").classList.toggle("scrolled",scrollY>40),{passive:true});
}

/* =====================================================================
   6. LANGUAGE, UI, BOOT
   ===================================================================== */
const Page = { init(){}, render(){} };   // overridden by the page script

function applyLang(l){
  lang=l; localStorage.setItem("ot_lang",l);
  document.documentElement.lang=l;
  document.body.classList.remove("lang-en","lang-hi","lang-te","lang-ta"); document.body.classList.add("lang-"+l);
  document.querySelectorAll("#langs button").forEach(b=>b.classList.toggle("active",b.dataset.l===l));
  document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=tr(el.dataset.i18n));
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>el.placeholder=tr(el.dataset.i18nPh));
  document.querySelectorAll("[data-i18n-label]").forEach(el=>el.setAttribute("aria-label",tr(el.dataset.i18nLabel)));
  renderMegaFoot();
  if(document.body.dataset.title) document.title=`${tr(document.body.dataset.title)} – OurTemples`;
  Page.render();
  observe();
}

/* Keyboard access for non-native clickable elements (cards, tiles, chips) */
document.addEventListener("keydown",e=>{
  if((e.key==="Enter"||e.key===" ") && e.target.matches('[role="button"],[role="link"]') && !e.target.matches("a[href],button")){ e.preventDefault(); e.target.click(); }
});

const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("show"); e.target.querySelectorAll("[data-count]").forEach(countUp); io.unobserve(e.target);} }),{threshold:.12});
function observe(root=document){root.querySelectorAll(".reveal:not(.show)").forEach(el=>io.observe(el));}
function countUp(el){ if(el.dataset.ran) return; el.dataset.ran=1; const end=+el.dataset.count, suf=el.dataset.suffix||"+"; let c=0; const st=Math.max(1,end/60);
  const tm=setInterval(()=>{c+=st; if(c>=end){c=end;clearInterval(tm)} el.textContent=Math.floor(c).toLocaleString("en-IN")+suf},20); }
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),2400);}
function shareLink(){ const u=location.href; (navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast("🔗 "+tr("copied"))).catch(()=>toast(u)); }

/* Fill a <select> with deity / region options */
const deityOptions = sel => `<option value="All">${tr("allDeities")}</option>` + Object.keys(DEITY).map(k=>`<option value="${k}" ${sel===k?"selected":""}>${L(DEITY[k])}</option>`).join("");
const regionOptions = sel => `<option value="">${tr("allRegions")}</option>` + Object.keys(REGION).map(k=>`<option value="${k}" ${sel===k?"selected":""}>${L(REGION[k])}</option>`).join("");

/* Shared form handling: client-side only for now — shows a toast and resets */
function fakeSubmit(form, msgKey){ form.addEventListener("submit",e=>{ e.preventDefault(); if(!form.reportValidity()) return; toast(tr(msgKey)); form.reset(); }); }

function boot(){ renderChrome(); Page.init(); applyLang(lang); }
document.addEventListener("DOMContentLoaded", boot);
