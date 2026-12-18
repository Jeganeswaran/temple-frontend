/* Temple detail page — temple.html?id=<temple id> */
let galImgs=[], galIdx=0;
function renderDetail(id){
  const t=byId[id]; if(!t){location.replace("404.html");return;}
  const s=status(t), gmaps=`https://www.google.com/maps/dir/?api=1&destination=${t.lat},${t.lng}`;
  const bbox=[t.lng-.012,t.lat-.008,t.lng+.012,t.lat+.008].join(",");
  const nearby=TEMPLES.filter(x=>x.id!==t.id).map(x=>({t:x,d:km(t,x)})).sort((a,b)=>a.d-b.d).slice(0,NEARBY_COUNT);
  document.title=`${L(t.name)} – OurTemples`;
  $("#detailView").dataset.id=t.id;
  $("#detailView").innerHTML = `
  <div class="d-hero tint-radial relative flex h-[72vh] min-h-[520px] items-end overflow-hidden text-white [&_.sil]:right-[6%] [&_.sil]:left-auto [&_.sil]:h-4/5 [&_.sil]:translate-x-0" data-tint="${t.g[0]},${t.g[1]}">
    ${SIL[t.s]}<img class="ph" data-cover="${t.id}" alt="${L(t.name)}"><div class="d-shade pointer-events-none absolute inset-0 bg-linear-to-t from-brand-975 via-brand-975/55 to-brand-975/20"></div>
    <div class="page-container d-hero-in relative z-10 pb-12 sm:pb-16">
      <a class="crumb mb-5 inline-flex items-center gap-2 text-sm font-medium text-gold-200 transition hover:-translate-x-1 hover:text-gold-100" href="temples.html">← ${tr("back")}</a>
      <div class="d-badges mb-4 flex flex-wrap gap-2"><span class="pill pill-gold">${DEITY[t.d].i} ${L(DEITY[t.d])}</span><span class="pill pill-glass">${L(REGION[t.r])}</span>${statusPill(s)}</div>
      <h1 class="heading-display max-w-4xl">${L(t.name)}</h1><div class="d-loc mt-3 mb-7 text-base text-sand-200 sm:text-lg">📍 ${L(t.loc)}</div>
      <div class="d-actions flex flex-wrap gap-3">
        <a class="btn btn-primary" href="${gmaps}" target="_blank" rel="noopener">🧭 ${tr("directions")}</a>
        ${t.site?`<a class="btn btn-ghost" href="${t.site}" target="_blank" rel="noopener">🌐 ${tr("official")}</a>`:""}
        <button type="button" class="btn btn-ghost" onclick="shareLink()">🔗 ${tr("shareBtn")}</button>
      </div>
    </div>
  </div>
  <nav class="tabs sticky top-18 z-30 border-b border-sand-200 bg-sand-50/95 backdrop-blur-md" aria-label="Sections"><div class="page-container tabs-in flex gap-1 overflow-x-auto [scrollbar-width:none]">${["overview","timings","history","gallery","location"].map(k=>`<a class="tab-link" data-tab="${k}" role="button" tabindex="0">${tr(k)}</a>`).join("")}</div></nav>
  <div class="page-container d-grid grid gap-10 pt-12 pb-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12 lg:pt-16">
    <div class="min-w-0">
      <div class="d-sec reveal mb-16 lg:mb-20" id="sec-overview"><div class="kicker">${tr("overview")}</div><p class="lead my-5 border-l-[3px] border-gold-400 pl-5 font-display text-2xl leading-snug text-brand-700 sm:text-[28px] lang-indic:text-xl lang-indic:leading-relaxed sm:lang-indic:text-2xl">${L(t.desc)}</p>
        <div class="chips flex flex-wrap gap-2">${L(t.fest).split(", ").map(f=>`<span class="chip">🪔 ${f}</span>`).join("")}</div></div>
      <div class="d-sec reveal mb-16 lg:mb-20" id="sec-timings"><div class="kicker">${tr("timings")}</div><h2 class="heading-sub">${tr("todaySched")}</h2>
        <div class="status-big mb-5 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm font-medium before:size-2 before:rounded-full before:bg-current ${s.open?"open bg-success-50 text-success-700":"closed bg-danger-50 text-danger-700"}">${s.txt} (IST)</div>
        <div class="sched surface px-5 py-2 sm:px-7">${t.sched.map(([k,v])=>`<div class="srow grid grid-cols-[12px_1fr_auto] items-center gap-4 border-b border-dashed border-sand-200 py-4 text-sm last:border-0 sm:text-[15px]"><span class="dot size-2.5 rounded-full bg-saffron-500 ring-4 ring-saffron-100"></span><span>${L(SCHED[k])}</span><span class="st text-right font-semibold text-brand-700 tabular-nums">${v}</span></div>`).join("")}</div>
        <p class="note mt-4 text-sm leading-relaxed text-sand-600">ⓘ ${tr("tNote")}</p></div>
      <div class="d-sec reveal mb-16 lg:mb-20" id="sec-history"><div class="kicker">${tr("history")}</div><h2 class="heading-sub">${L(t.name)}</h2><p class="hist prose-history">${L(t.hist)}</p></div>
      <div class="d-sec reveal mb-16 lg:mb-20" id="sec-gallery"><div class="kicker">${tr("gallery")}</div><h2 class="heading-sub mb-2">${tr("gallery")}</h2><p class="sub mb-5 text-sm text-sand-600">${tr("galleryP")}</p>
        <div class="gal grid auto-rows-[140px] grid-cols-2 gap-3 sm:auto-rows-[170px] sm:grid-cols-3" id="gal"><div class="gal-msg col-span-full rounded-2xl border border-sand-200 bg-white p-8 text-center text-sand-600">⏳ ${tr("loading")}</div></div></div>
      <div class="d-sec reveal mb-16 lg:mb-20" id="sec-location"><div class="kicker">${tr("location")}</div><h2 class="heading-sub mb-2">${tr("location")}</h2><p class="sub mb-5 text-sm text-sand-600">${tr("mapP")}</p>
        <div class="map relative h-72 overflow-hidden rounded-2xl border border-sand-200 bg-sand-100 shadow-card sm:h-96"><iframe class="size-full border-0" title="${L(t.name)} – map" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${t.lat},${t.lng}"></iframe></div>
        <div class="map-bar surface mt-3 flex flex-wrap items-center justify-between gap-4 px-5 py-4"><div class="min-w-0"><b class="font-semibold text-brand-900">${L(t.name)}</b><br><small class="text-sand-600">📍 ${L(t.loc)} · ${t.lat.toFixed(4)}, ${t.lng.toFixed(4)}</small></div>
          <a class="btn btn-primary" href="${gmaps}" target="_blank" rel="noopener">🧭 ${tr("directions")}</a></div></div>
    </div>
    <aside><div class="facts reveal surface border-t-4 border-t-gold-400 p-6 sm:p-7 lg:sticky lg:top-36">
      <h3 class="mb-2 font-display text-2xl font-semibold text-brand-900 sm:text-[28px]">${tr("facts")}</h3>
      ${[["🛕",tr("deity"),L(DEITY[t.d])],["🏛️",tr("built"),fmtEra(t.era)],["📐",tr("arch"),L(ARCH[t.arch])],
         ["🌤️",tr("best"),`${monthName(t.best[0])} – ${monthName(t.best[1])}`],["✈️",tr("air"),t.air],["🚆",tr("rail"),t.rail],
         ["👘",tr("dress"),tr(t.dress)],["🪔",tr("festL"),L(t.fest)]].map(([i,k,v])=>`<div class="frow flex gap-3.5 border-b border-sand-100 py-3.5 last-of-type:border-0"><div class="fi grid size-10 shrink-0 place-items-center rounded-xl bg-saffron-50 text-lg" aria-hidden="true">${i}</div><div class="min-w-0"><small class="mb-0.5 block text-xs text-sand-600">${k}</small><b class="text-sm leading-normal font-medium text-sand-900">${v}</b></div></div>`).join("")}
      <a class="btn btn-primary mt-5 w-full" href="${gmaps}" target="_blank" rel="noopener">🧭 ${tr("directions")}</a>
    </div></aside>
  </div>
  <section class="nearby bg-sand-100 pt-16 pb-24 lg:pt-20 lg:pb-28" aria-labelledby="nearbyT"><div class="page-container">
    <h2 class="heading-bar" id="nearbyT">${tr("nearbyT")}</h2>
    <p class="mt-4 mb-6 text-sm text-sand-600">${tr("nearbyP")}</p>
    <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div class="grid content-start gap-5 sm:grid-cols-2" id="nearbyList">${nearby.map(({t:x,d},i)=>`<div data-n="${i+1}">${cardHTML(x,{n:i+1,km:d})}</div>`).join("")}</div>
      <div class="relative z-0 h-[420px] overflow-hidden rounded-3xl border border-sand-200 bg-sand-200 shadow-card lg:sticky lg:top-36 lg:h-[600px]" id="nearbyMap" role="region" aria-label="${tr("nearbyT")} – map"></div>
    </div></div></section>`;

  hydrate($("#detailView"));
  renderNearbyMap(t, nearby);
  document.querySelectorAll(".tabs a").forEach(a=>a.onclick=()=>{const el=$("#sec-"+a.dataset.tab);window.scrollTo({top:el.getBoundingClientRect().top+scrollY-150,behavior:"smooth"})});
  observe($("#detailView"));

  // gallery
  Promise.all([cover(t),gallery(t)]).then(([c,g])=>{
    if($("#gal")==null || $("#detailView").dataset.id!==t.id) return;
    galImgs = g.length?g:(c?[{src:c,page:`https://en.wikipedia.org/wiki/${t.wiki.split("|")[0]}`,title:L(t.name)}]:[]);
    $("#gal").innerHTML = galImgs.length ? galImgs.map((p,i)=>`<div class="g group relative cursor-zoom-in overflow-hidden rounded-xl bg-sand-200 first:col-span-2 first:row-span-2" role="button" tabindex="0" aria-label="${p.title}" onclick="lbOpen(${i})"><img class="size-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:group-hover:scale-100" src="${p.src}" alt="${p.title}" loading="lazy" onerror="this.parentNode.remove()"><span class="pointer-events-none absolute top-2.5 right-2.5 grid size-8 place-items-center rounded-full bg-black/45 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true">⤢</span></div>`).join("")
      : `<div class="gal-msg col-span-full rounded-2xl border border-sand-200 bg-white p-8 text-center text-sand-600">🙏 ${tr("noPhotos")}</div>`;
  });
}

/* Nearby temples map (Leaflet + OpenStreetMap tiles) */
const NEARBY_COUNT = 6;
let nearbyMap = null;
const LF = window.L;   // Leaflet — core.js already uses the name L for its translation helper
const pinIcon = (label, cur) => LF.divIcon({className:"", iconSize:[34,34], iconAnchor:[17,17], popupAnchor:[0,-16],
  html:`<span class="grid size-[34px] place-items-center rounded-full text-sm font-bold shadow-card ring-[3px] ring-white ${cur?"bg-gold-400 text-brand-975":"bg-brand-700 text-white"}">${label}</span>`});
function renderNearbyMap(t, nearby){
  if (nearbyMap) { nearbyMap.remove(); nearbyMap = null; }
  const el = $("#nearbyMap"); if (!el || !LF) return;
  nearbyMap = LF.map(el, {scrollWheelZoom:false});
  LF.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {maxZoom:18, attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(nearbyMap);
  const here = LF.marker([t.lat,t.lng], {icon:pinIcon("★",true), zIndexOffset:1000, title:L(t.name)}).addTo(nearbyMap)
    .bindPopup(`<b>${esc(L(t.name))}</b><br>${tr("thisTemple")}`);
  const markers = nearby.map(({t:x,d},i)=>LF.marker([x.lat,x.lng], {icon:pinIcon(i+1), title:L(x.name)}).addTo(nearbyMap)
    .bindPopup(`<a href="${templeUrl(x.id)}"><b>${esc(L(x.name))}</b></a><br>≈ ${Math.round(d).toLocaleString(loc())} ${tr("kmAway")}`));
  nearbyMap.fitBounds(LF.latLngBounds([here.getLatLng(), ...markers.map(m=>m.getLatLng())]), {padding:[40,40]});
  // Hovering or focusing a card highlights its marker
  $("#nearbyList").querySelectorAll("[data-n]").forEach(c=>{
    const m = markers[c.dataset.n-1];
    c.addEventListener("mouseenter", ()=>m.openPopup());
    c.addEventListener("focusin", ()=>m.openPopup());
  });
}

/* Lightbox */
function lbOpen(i){galIdx=i;lbShow();$("#lb").classList.add("open");}
function lbShow(){const p=galImgs[galIdx];$("#lbImg").src=p.src;$("#lbCap").innerHTML=`${p.title} · <a href="${p.page}" target="_blank" rel="noopener">${tr("viewOnCommons")}</a> · ${galIdx+1}/${galImgs.length}`;}
function lbMove(d){galIdx=(galIdx+d+galImgs.length)%galImgs.length;lbShow();}
function lbClose(){$("#lb").classList.remove("open");}
document.addEventListener("keydown",e=>{if(!$("#lb").classList.contains("open"))return;if(e.key==="Escape")lbClose();if(e.key==="ArrowRight")lbMove(1);if(e.key==="ArrowLeft")lbMove(-1);});
$("#lb").addEventListener("click",e=>{if(e.target.id==="lb")lbClose();});


const templeId = qs.get("id");
Page.init = () => { if (!templeId) location.replace("temples.html"); };
Page.render = () => { if (templeId) renderDetail(templeId); };
setInterval(()=>{ const t=byId[templeId]; if(!t) return; document.querySelectorAll(".d-hero .status").forEach(el=>el.outerHTML=statusPill(status(t))); }, 60000); // refresh open/closed
