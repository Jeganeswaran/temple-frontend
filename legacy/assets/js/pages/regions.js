/* Regions — region tiles + one section of temples per region */
Page.render = () => {
  $("#regionGrid").innerHTML = regionTilesHTML();
  $("#regionSections").innerHTML = Object.keys(REGION).filter(r=>TEMPLES.some(t=>t.r===r)).map(r=>{
    const list = TEMPLES.filter(t=>t.r===r);
    return `<section class="reveal border-t border-sand-200 py-14 first:border-0 lg:py-16" id="region-${r}" aria-labelledby="h-${r}">
      <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div><div class="kicker">${list.length} ${tr("featuredN")}</div><h2 class="heading-sub mb-0" id="h-${r}">${L(REGION[r])}</h2></div>
        <a class="font-semibold text-brand-700 transition-colors hover:text-saffron-700" href="temples.html?region=${r}">${tr("viewTemples")} →</a>
      </div>
      <div class="temple-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">${list.map(cardHTML).join("")}</div>
    </section>`;
  }).join("");
  hydrate($("#main"));
};
