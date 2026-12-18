/* Deities — tile index + one section of temples per deity */
Page.render = () => {
  $("#deityGrid").innerHTML = Object.keys(DEITY).map(deityTileHTML).join("");
  $("#deitySections").innerHTML = Object.keys(DEITY).filter(k=>TEMPLES.some(t=>t.d===k)).map(k=>{
    const list = TEMPLES.filter(t=>t.d===k);
    return `<section class="reveal border-t border-sand-200 py-14 first:border-0 lg:py-16" id="deity-${k}" aria-labelledby="h-${k}">
      <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div class="flex items-center gap-4"><span class="grid size-16 place-items-center rounded-full border border-sand-200 bg-white text-3xl shadow-card" aria-hidden="true">${DEITY[k].i}</span>
          <div><h2 class="heading-sub my-0" id="h-${k}">${L(DEITY[k])}</h2><p class="text-sm text-sand-600">${list.length} ${tr("featuredN")}</p></div></div>
        <a class="font-semibold text-brand-700 transition-colors hover:text-saffron-700" href="temples.html?deity=${k}">${tr("viewTemples")} →</a>
      </div>
      <div class="temple-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">${list.map(cardHTML).join("")}</div>
    </section>`;
  }).join("");
  hydrate($("#main"));
};
